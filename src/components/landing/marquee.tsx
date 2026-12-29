import * as React from "react";
import { cn } from "@/lib/ad";

export interface MarqueeProps {
  /** The items, in order. They repeat as often as the width needs. */
  children: React.ReactNode;
  /** Pixels per second. Logos and chips read at 40–65; a wall of quotes or cards at 15–30. */
  speed?: number;
  /** Runs right to left by default; true runs it the other way (alternate rows). */
  reverse?: boolean;
  /** Space between items, in px. */
  gap?: number;
  /** How far the edges fade, in px. 0 cuts hard. */
  fade?: number;
  /** Stops while the pointer is over it. */
  pauseOnHover?: boolean;
  /** Name for assistive tech; the repeats are hidden from it. */
  "aria-label"?: string;
  className?: string;
}

const CSS = `
.ad-marquee-track { animation: ad-marquee var(--ad-marquee-t, 40s) linear infinite; }
.ad-marquee[data-reverse] .ad-marquee-track { animation-direction: reverse; }
.ad-marquee[data-offscreen] .ad-marquee-track { animation-play-state: paused; }
@media (hover: hover) and (pointer: fine) { .ad-marquee[data-hover-pause]:hover .ad-marquee-track { animation-play-state: paused; } }
@keyframes ad-marquee { to { transform: translate3d(calc(var(--ad-marquee-w, 0px) * -1), 0, 0); } }
@media (prefers-reduced-motion: reduce) {
  .ad-marquee { overflow-x: auto; scrollbar-width: none; }
  .ad-marquee::-webkit-scrollbar { display: none; }
  .ad-marquee-track { animation: none; }
  .ad-marquee-copy { display: none; }
}`;

/**
 * A band that slides one row of items sideways forever: logos, chips, a line of words or example cards. Speed is set
 * in px per second, so it reads the same at any length; the edges fade and it pauses off screen. Reduced motion
 * stops it and lets the row scroll by hand.
 */
export function Marquee({ children, speed = 40, reverse = false, gap = 48, fade = 64, pauseOnHover = true, className, ...aria }: MarqueeProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const setRef = React.useRef<HTMLDivElement>(null);
  const [copies, setCopies] = React.useState(1);
  React.useEffect(() => {
    const el = ref.current;
    const set = setRef.current;
    if (!el || !set) return;
    const measure = () => {
      const w = set.getBoundingClientRect().width;
      if (!w) return;
      el.style.setProperty("--ad-marquee-w", `${w}px`);
      el.style.setProperty("--ad-marquee-t", `${(w / Math.max(1, speed)).toFixed(2)}s`);
      setCopies(Math.max(1, Math.ceil(el.clientWidth / w)));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(set);
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => el.toggleAttribute("data-offscreen", !e.isIntersecting));
    io?.observe(el);
    return () => {
      ro.disconnect();
      io?.disconnect();
    };
  }, [gap, speed]);
  const mask = fade ? `linear-gradient(90deg, transparent, black ${fade}px, black calc(100% - ${fade}px), transparent)` : undefined;
  const row = "flex shrink-0 items-center";
  return (
    <div
      ref={ref}
      role="group"
      aria-label={aria["aria-label"]}
      data-reverse={reverse || undefined}
      data-hover-pause={pauseOnHover || undefined}
      className={cn("ad-marquee relative w-full min-w-0 overflow-hidden", className)}
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    >
      <style href="ad-marquee" precedence="default">
        {CSS}
      </style>
      <div className="ad-marquee-track flex w-max">
        <div ref={setRef} className={row} style={{ gap, paddingRight: gap }}>
          {children}
        </div>
        {Array.from({ length: copies }, (_, n) => (
          <div key={`copy-${n}`} aria-hidden="true" inert className={cn(row, "ad-marquee-copy")} style={{ gap, paddingRight: gap }}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
