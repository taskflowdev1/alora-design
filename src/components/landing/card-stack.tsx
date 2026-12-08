import * as React from "react";
import { cn } from "@/lib/ad";

export interface CardStackProps {
  /** The cards, in order. Each is a full card (its own background, radius and height); give them 60–90% of the screen. */
  children: React.ReactNode;
  /** Where the first card sticks, below a sticky header (CSS length). */
  top?: string;
  /** How much lower each next card stops, in px, so the covered ones peek out above. */
  step?: number;
  /** stack: a covered card shrinks and dims a little. tumble: it tips back in 3D, shrinks and fades as the next lands. */
  mode?: "stack" | "tumble";
  /** stack mode: how much a covered card shrinks (0.05 = to 95%). */
  depth?: number;
  className?: string;
}

const CSS = `
.ad-stack-card { position: sticky; top: calc(var(--ad-stack-top, 0px) + var(--i) * var(--ad-stack-step, 16px)); }
.ad-stack-inner { transform-origin: 50% 0; will-change: transform; }
.ad-stack[data-mode="tumble"] .ad-stack-card { perspective: 1200px; }
@media (prefers-reduced-motion: reduce) { .ad-stack-inner { transform: none !important; filter: none !important; opacity: 1 !important; } }`;

function scrollRoot(el: HTMLElement) {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}

/**
 * Sticky cards that stack as you scroll: each next card slides up over the last and stops a step lower, so the deck
 * reads as dealt. Covered cards shrink and dim (stack) or tip back and fade (tumble), scrubbed by the scroll, never
 * timed. Pure position: sticky underneath, so it keeps working without script; reduced motion drops the scrub.
 */
export function CardStack({ children, top = "0px", step = 16, mode = "stack", depth = 0.05, className }: CardStackProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const cards = React.Children.toArray(children);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const root = scrollRoot(el);
    const target: HTMLElement | Window = root ?? window;
    const tilt = Array.from({ length: cards.length }, (_, i) => ((i * 7919) % 11) - 5);
    let frame = 0;
    const update = () => {
      frame = 0;
      const outer = [...el.querySelectorAll<HTMLElement>(":scope > .ad-stack-card")];
      const inner = outer.map((o) => o.firstElementChild as HTMLElement);
      const rects = outer.map((o) => o.getBoundingClientRect());
      rects.forEach((a, i) => {
        const b = rects[i + 1];
        if (!b) return;
        const p = Math.min(1, Math.max(0, 1 - (b.top - a.top - step) / Math.max(1, a.height)));
        const s = inner[i].style;
        if (mode === "tumble") {
          s.transform = `rotateX(${(40 * p).toFixed(2)}deg) rotateZ(${(tilt[i] * p).toFixed(2)}deg) scale(${(1 - 0.3 * p).toFixed(4)})`;
          s.opacity = String(Math.min(1, Math.max(0, (1 - p) / 0.4)).toFixed(3));
        } else {
          s.transform = `scale(${(1 - depth * p).toFixed(4)})`;
          s.filter = p > 0.001 ? `brightness(${(1 - 0.18 * p).toFixed(3)})` : "";
        }
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          target.addEventListener("scroll", onScroll, { passive: true });
          onScroll();
        } else target.removeEventListener("scroll", onScroll);
      },
      { root },
    );
    io.observe(el);
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [cards.length, depth, mode, step]);
  return (
    <div ref={ref} data-mode={mode} className={cn("ad-stack grid gap-6", className)} style={{ "--ad-stack-top": top, "--ad-stack-step": `${step}px` } as React.CSSProperties}>
      <style href="ad-card-stack" precedence="default">
        {CSS}
      </style>
      {cards.map((card, i) => (
        <div key={React.isValidElement(card) && card.key != null ? card.key : `card-${i}`} className="ad-stack-card" style={{ "--i": i, zIndex: i + 1 } as React.CSSProperties}>
          <div className="ad-stack-inner">{card}</div>
        </div>
      ))}
    </div>
  );
}
