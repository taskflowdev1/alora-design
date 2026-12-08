import * as React from "react";
import { cn } from "@/lib/ad";

export interface DealInProps {
  /** The cards. Each child is dealt in its own turn, in reading order. */
  children: React.ReactNode;
  /** Time between one card and the next, in ms. The whole deal is capped at 600 ms so the last card is never late. */
  stagger?: number;
  /** How far each card rises, in px. */
  rise?: number;
  /** One card's entrance, in ms. */
  duration?: number;
  /** Cards tip up from lying back (a 3D deal) instead of rising flat. */
  tip?: boolean;
  /** Change this to deal again (a replay button outside the piece). */
  replay?: number;
  /** Layout classes for the wrapper (a grid or a row). */
  className?: string;
}

const CSS = `
.ad-deal-card { opacity: 0; transform: translateY(var(--ad-deal-rise, 16px)); transition: opacity calc(var(--ad-deal-d, 500ms) * 0.8) ease-out, transform var(--ad-deal-d, 500ms) cubic-bezier(0.22, 1, 0.36, 1); transition-delay: min(calc(var(--i) * var(--ad-deal-s, 85ms)), 600ms); }
.ad-deal[data-tip] { perspective: 1500px; }
.ad-deal[data-tip] .ad-deal-card { transform: rotateX(50deg); transform-origin: 50% 100%; transition-duration: 250ms, calc(var(--ad-deal-d, 500ms) * 1.6); transition-timing-function: ease-out, cubic-bezier(0.19, 1, 0.22, 1); }
.ad-deal[data-in] .ad-deal-card { opacity: 1; transform: none; }
.ad-deal[data-reset] .ad-deal-card { transition: none; }
@media (prefers-reduced-motion: reduce) {
  .ad-deal-card, .ad-deal[data-tip] .ad-deal-card { transform: none; transition: opacity 200ms ease-out; transition-delay: 0ms; }
}`;

/**
 * Cards dealt in with a stagger when the group comes into view: each rises a little and fades in, a beat after the
 * one before, on a strong ease-out. `tip` deals them up from lying back instead. Plays once (change `replay` to deal
 * again); reduced motion fades them in together.
 */
export function DealIn({ children, stagger = 85, rise = 16, duration = 500, tip = false, replay = 0, className }: DealInProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.removeAttribute("data-in");
    el.setAttribute("data-reset", "");
    void el.offsetHeight;
    el.removeAttribute("data-reset");
    if (typeof IntersectionObserver === "undefined") return void el.setAttribute("data-in", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-in", "");
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [replay]);
  return (
    <div
      ref={ref}
      data-tip={tip || undefined}
      className={cn("ad-deal", className)}
      style={{ "--ad-deal-s": `${stagger}ms`, "--ad-deal-rise": `${rise}px`, "--ad-deal-d": `${duration}ms` } as React.CSSProperties}
    >
      <style href="ad-deal-in" precedence="default">
        {CSS}
      </style>
      {React.Children.toArray(children).map((child, i) => (
        <div key={React.isValidElement(child) && child.key != null ? child.key : `deal-${i}`} className="ad-deal-card grid" style={{ "--i": i } as React.CSSProperties}>
          {child}
        </div>
      ))}
    </div>
  );
}
