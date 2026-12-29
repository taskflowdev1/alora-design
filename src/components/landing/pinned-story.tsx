import * as React from "react";
import { cn } from "@/lib/ad";

export interface StoryBeat {
  id: string;
  /** One short line per beat. */
  title: string;
  /** At most one sentence under it. */
  body?: string;
}

export interface PinnedStoryProps {
  /** Three to six beats, in order. */
  beats: StoryBeat[];
  /** The stage that stays put while the beats change: draw it for the active beat (and its 0–1 progress to scrub with). */
  stage: (active: number, progress: number) => React.ReactNode;
  /** Where the pinned screen sticks, below a sticky header (CSS length). */
  top?: string;
  /** Scroll distance per beat (CSS length). About one screen keeps every beat a visible change. */
  beatLength?: string;
  /** The pinned screen's height (CSS length). */
  height?: string;
  /** Name for the progress ticks. */
  label?: string;
  className?: string;
}

const CSS = `
.ad-beat { transition: opacity 360ms cubic-bezier(0.22, 1, 0.36, 1), transform 360ms cubic-bezier(0.22, 1, 0.36, 1), filter 360ms cubic-bezier(0.22, 1, 0.36, 1); }
.ad-beat[data-state="after"] { opacity: 0; transform: translateY(28px); filter: blur(6px); }
.ad-beat[data-state="before"] { opacity: 0; transform: translateY(-24px); filter: blur(6px); }
.ad-story-tick { transition: background-color 300ms ease-out; }
@media (prefers-reduced-motion: reduce) {
  .ad-beat, .ad-beat[data-state] { transform: none; filter: none; transition: opacity 200ms ease-out; }
}`;

function scrollRoot(el: HTMLElement) {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}

/**
 * A pinned storytelling section: the screen holds still while you scroll through its beats. One stage (a product
 * window, an object) stays in place and changes once per beat; the beat's line rises in beside it and the ticks show
 * where you are. Scrubbed by scroll position, never timed. Reduced motion swaps the lines without movement.
 */
export function PinnedStory({ beats, stage, top = "0px", beatLength = "90svh", height, label = "Progress", className }: PinnedStoryProps) {
  const ref = React.useRef<HTMLElement>(null);
  const pinRef = React.useRef<HTMLDivElement>(null);
  const [state, setState] = React.useState({ active: 0, progress: 0 });
  const n = beats.length;
  React.useEffect(() => {
    const el = ref.current;
    const pin = pinRef.current;
    if (!el || !pin || typeof IntersectionObserver === "undefined") return;
    const root = scrollRoot(el);
    const target: HTMLElement | Window = root ?? window;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const viewTop = (root ? root.getBoundingClientRect().top : 0) + parseFloat(getComputedStyle(pin).top || "0");
      const travel = Math.max(1, box.height - pin.offsetHeight);
      const p = Math.min(0.9999, Math.max(0, (viewTop - box.top) / travel));
      const active = Math.floor(p * n);
      const progress = p * n - active;
      setState((s) => (s.active === active && Math.abs(s.progress - progress) < 0.004 ? s : { active, progress }));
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
  }, [n]);
  const pinHeight = height ?? `calc(100svh - ${top})`;
  return (
    <section ref={ref} className={cn("relative", className)} style={{ height: `calc(${pinHeight} + ${n} * ${beatLength})` }}>
      <style href="ad-pinned-story" precedence="default">
        {CSS}
      </style>
      <div
        ref={pinRef}
        className="sticky grid grid-rows-[minmax(0,1fr)_auto] gap-6 overflow-hidden py-4 lg:grid-cols-[minmax(0,0.36fr)_minmax(0,0.64fr)] lg:grid-rows-1 lg:items-center lg:gap-12"
        style={{ top, height: pinHeight }}
      >
        <div className="order-2 grid gap-5 lg:order-1">
          <div role="progressbar" aria-label={label} aria-valuemin={1} aria-valuemax={n} aria-valuenow={state.active + 1} aria-valuetext={`${state.active + 1} of ${n}`} className="flex gap-1.5">
            {beats.map((b, i) => (
              <span key={b.id} className={cn("ad-story-tick h-1 flex-1 rounded-full", i <= state.active ? "bg-ink" : "bg-fill-strong")} />
            ))}
          </div>
          <ol className="sr-only">
            {beats.map((b) => (
              <li key={b.id}>
                {b.title}
                {b.body && `. ${b.body}`}
              </li>
            ))}
          </ol>
          <div aria-hidden="true" className="grid">
            {beats.map((b, i) => (
              <div
                key={b.id}
                data-state={i < state.active ? "before" : i > state.active ? "after" : "active"}
                className="ad-beat col-start-1 row-start-1 grid content-start gap-3"
              >
                <p className="m-0 text-balance text-[length:clamp(26px,3.2vw,44px)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">{b.title}</p>
                {b.body && <p className="m-0 max-w-[40ch] text-pretty text-[15px] leading-[1.5] text-ink-muted">{b.body}</p>}
              </div>
            ))}
          </div>
        </div>
        <div className="order-1 grid min-h-0 place-items-center lg:order-2 lg:h-full">{stage(state.active, state.progress)}</div>
      </div>
    </section>
  );
}
