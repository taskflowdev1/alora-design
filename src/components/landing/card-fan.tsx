import * as React from "react";
import { cn } from "@/lib/ad";

export interface CardFanProps {
  /** Three to seven cards, each a real item (a template, a document, a product). Left to right. */
  children: React.ReactNode;
  /** Degrees between neighbouring cards. On a narrow screen the fan closes up a little before it shrinks. */
  spread?: number;
  /** How far below the cards the fan pivots, in px: smaller is a tighter arc. */
  pivot?: number;
  /** One card's size, in px. */
  cardWidth?: number;
  cardHeight?: number;
  className?: string;
}

const CSS = `
.ad-fan-card { position: absolute; left: 50%; top: 0; transform-origin: 50% var(--ad-fan-pivot, 900px); translate: -50% 0; rotate: 0deg; opacity: 0; transition: rotate 700ms cubic-bezier(0.22, 1, 0.36, 1), translate 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease-out; transition-delay: calc(var(--i) * 70ms), 0ms, calc(var(--i) * 70ms); }
.ad-fan[data-in] .ad-fan-card { rotate: calc(var(--o) * var(--ad-fan-spread, 8deg)); opacity: 1; }
.ad-fan[data-in] .ad-fan-card:focus-within { translate: -50% -28px; z-index: 50 !important; transition-delay: 0ms; }
@media (hover: hover) and (pointer: fine) { .ad-fan[data-in] .ad-fan-card:hover { translate: -50% -28px; z-index: 50 !important; transition-delay: 0ms; } }
.ad-fan[data-settled] .ad-fan-card { transition-delay: 0ms; }
@media (prefers-reduced-motion: reduce) {
  .ad-fan-card { transition: opacity 200ms ease-out; transition-delay: 0ms; rotate: calc(var(--o) * var(--ad-fan-spread, 8deg)); }
  .ad-fan[data-in] .ad-fan-card:is(:hover, :focus-within) { translate: -50% 0; }
}`;

/**
 * A hand of cards fanned on an arc: they spread out of a pile when the fan comes into view, and the card under the
 * pointer (or keyboard focus) rises out of the hand. For a collection of distinct, real things, never blank
 * rectangles. Reduced motion shows the fan already spread.
 */
export function CardFan({ children, spread = 10, pivot = 1100, cardWidth = 220, cardHeight = 290, className }: CardFanProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const cards = React.Children.toArray(children);
  const mid = (cards.length - 1) / 2;
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const show = () => {
      el.setAttribute("data-in", "");
      timer = window.setTimeout(() => el.setAttribute("data-settled", ""), 700 + cards.length * 70);
    };
    if (typeof IntersectionObserver === "undefined") return void show();
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        show();
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [cards.length]);
  const span = React.useCallback(
    (deg: number) => {
      const a = (Math.abs(mid) * deg * Math.PI) / 180;
      return Math.ceil(2 * (Math.sin(a) * pivot + (Math.cos(a) * cardWidth) / 2 + Math.sin(a) * cardHeight)) + 8;
    },
    [mid, pivot, cardWidth, cardHeight],
  );
  const [fit, setFit] = React.useState({ spread, scale: 1 });
  const boxRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const measure = () => {
      const room = box.clientWidth;
      let s = spread;
      while (s - 0.25 >= spread / 3 && span(s) * 0.72 > room) s -= 0.25;
      setFit({ spread: s, scale: Math.min(1, room / span(s)) });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [spread, span]);
  const width = span(fit.spread);
  const outer = (Math.abs(mid) * fit.spread * Math.PI) / 180;
  const height = Math.ceil(Math.max(cardHeight, pivot + (cardHeight - pivot) * Math.cos(outer) + (Math.sin(outer) * cardWidth) / 2)) + 40;
  const scale = fit.scale;
  return (
    <div ref={boxRef} className={cn("relative w-full min-w-0", className)} style={{ height: height * scale }}>
      <div
        ref={ref}
        className="ad-fan absolute left-1/2 top-0 origin-top"
        style={{ width, height, transform: `translateX(-50%) scale(${scale})`, "--ad-fan-pivot": `${pivot}px`, "--ad-fan-spread": `${fit.spread}deg` } as React.CSSProperties}
      >
        <style href="ad-card-fan" precedence="default">
          {CSS}
        </style>
        {cards.map((card, i) => (
          <div
            key={React.isValidElement(card) && card.key != null ? card.key : `fan-${i}`}
            className="ad-fan-card grid"
            style={{ width: cardWidth, height: cardHeight, zIndex: i + 1, "--i": i, "--o": i - mid } as React.CSSProperties}
          >
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}
