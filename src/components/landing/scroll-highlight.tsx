import * as React from "react";
import { cn } from "@/lib/ad";

export interface ScrollHighlightProps {
  /** One statement of 25–60 words. */
  text: string;
  /** Words (as written in the text) that fill in the accent instead of the ink. Keep it to one. */
  accent?: string[];
  /** How faint a word is before it is read, 0–1. */
  unread?: number;
  /** Where filling starts: the paragraph's top at this share of the screen's height. */
  start?: number;
  /** Where filling ends: the paragraph's bottom at this share of the screen's height. */
  end?: number;
  /** The element. */
  as?: "p" | "h2";
  className?: string;
}

const CSS = `
.ad-hl-word { opacity: calc(var(--ad-hl-unread, 0.25) + (1 - var(--ad-hl-unread, 0.25)) * var(--f, 0)); }
@media (prefers-reduced-motion: reduce) { .ad-hl-word { opacity: 1; } }`;

function scrollRoot(el: HTMLElement) {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}

/**
 * A statement paragraph that fills in word by word as you scroll through it: faint words turn solid in reading
 * order, scrubbed by the scroll position. For one short, sharp statement after a hero, never body copy. Reduced
 * motion shows it fully read.
 */
export function ScrollHighlight({ text, accent = [], unread = 0.25, start = 0.85, end = 0.45, as: Tag = "p", className }: ScrollHighlightProps) {
  const ref = React.useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  const words = React.useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const spans = [...el.querySelectorAll<HTMLElement>(".ad-hl-word")];
    const last = new Array<number>(spans.length).fill(-1);
    const root = scrollRoot(el);
    const target: HTMLElement | Window = root ?? window;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const view = root ? root.getBoundingClientRect() : { top: 0, height: window.innerHeight };
      const from = view.top + view.height * start;
      const to = view.top + view.height * end;
      const travel = from - (to - box.height);
      const p = Math.min(1, Math.max(0, (from - box.top) / Math.max(1, travel)));
      const x = p * spans.length;
      spans.forEach((s, i) => {
        const f = Math.round(Math.min(1, Math.max(0, x - i)) * 50) / 50;
        if (f === last[i]) return;
        last[i] = f;
        s.style.setProperty("--f", String(f));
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
      { root, rootMargin: "20% 0px" },
    );
    io.observe(el);
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [words, start, end]);
  const marked = new Set(accent.map((w) => w.toLowerCase()));
  return (
    <Tag
      ref={ref}
      className={cn("m-0 text-[length:clamp(26px,3.6vw,48px)] font-semibold leading-[1.18] tracking-[-0.025em] text-ink", className)}
      style={{ "--ad-hl-unread": unread } as React.CSSProperties}
    >
      <style href="ad-scroll-highlight" precedence="default">
        {CSS}
      </style>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <React.Fragment key={`${i}-${w}`}>
          <span aria-hidden="true" className={cn("ad-hl-word", marked.has(w.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, "")) && "text-brand")}>
            {w}
          </span>{" "}
        </React.Fragment>
      ))}
    </Tag>
  );
}
