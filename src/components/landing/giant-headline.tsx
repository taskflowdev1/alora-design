import * as React from "react";
import { cn } from "@/lib/ad";

export interface GiantHeadlineProps {
  /** One string per line. Keep it to two to four short lines. */
  lines: string[];
  /** Lines from this index on are set in the muted ink: the two-tone statement. Leave out for one tone. */
  mutedFrom?: number;
  /** Font size (CSS length). Clamp it to the container for a fluid headline. */
  size?: string;
  /** Gap between line starts, in ms. */
  stagger?: number;
  /** One line's rise, in ms. */
  duration?: number;
  align?: "start" | "center";
  /** The heading element. */
  as?: "h1" | "h2" | "p";
  className?: string;
}

const CSS = `
.ad-giant-line { display: block; overflow: hidden; padding-bottom: 0.08em; margin-bottom: -0.08em; }
.ad-giant-line > span { display: inline-block; transform: translateY(104%); transition: transform var(--ad-giant-d, 900ms) cubic-bezier(0.22, 1, 0.36, 1); transition-delay: calc(var(--i) * var(--ad-giant-s, 85ms)); }
.ad-giant[data-in] .ad-giant-line > span { transform: none; }
@media (prefers-reduced-motion: reduce) {
  .ad-giant-line > span { transform: none; opacity: 0; transition: opacity 200ms ease-out; transition-delay: 0ms; }
  .ad-giant[data-in] .ad-giant-line > span { opacity: 1; }
}`;

/**
 * A statement set huge and tight: each line rises out of its own mask when the headline comes into view, one after
 * another. Give it a sentence with a turn; lines from `mutedFrom` on go grey for a two-tone statement. Plays once;
 * reduced motion fades it in.
 */
export function GiantHeadline({ lines, mutedFrom, size = "clamp(48px, 11cqw, 200px)", stagger = 85, duration = 900, align = "start", as: Tag = "h2", className }: GiantHeadlineProps) {
  const ref = React.useRef<HTMLHeadingElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return void el.setAttribute("data-in", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-in", "");
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={cn("ad-giant m-0 font-semibold leading-[0.92] tracking-[-0.05em] text-ink", align === "center" && "text-center", className)}
      style={{ fontSize: size, "--ad-giant-s": `${stagger}ms`, "--ad-giant-d": `${duration}ms` } as React.CSSProperties}
    >
      <style href="ad-giant-headline" precedence="default">
        {CSS}
      </style>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={`${i}-${line}`} aria-hidden="true" className={cn("ad-giant-line", mutedFrom !== undefined && i >= mutedFrom && "text-ink-muted")}>
          <span style={{ "--i": i } as React.CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
