import * as React from "react";
import { cn } from "@/lib/ad";

export interface HorizontalTrackProps {
  /** Four to six panels that are naturally sideways: a timeline, a line-up, a walk through a day. */
  children: React.ReactNode;
  /** Where the pinned screen sticks, below a sticky header (CSS length). */
  top?: string;
  /** The pinned screen's height (CSS length). */
  height?: string;
  /** One panel's width (CSS length; cqw is the section's width). Leave part of the next panel showing at the edge. */
  panelWidth?: string;
  /** Space between panels, in px. */
  gap?: number;
  /** Share of the scroll held still before and after the slide, 0–0.3. */
  hold?: number;
  /** Name for the region and its progress bar. */
  label?: string;
  className?: string;
}

function scrollRoot(el: HTMLElement) {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}

function useMatch(query: string) {
  const subscribe = React.useCallback(
    (change: () => void) => {
      const m = window.matchMedia?.(query);
      m?.addEventListener("change", change);
      return () => m?.removeEventListener("change", change);
    },
    [query],
  );
  return React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia?.(query).matches ?? false,
    () => false,
  );
}

/**
 * A pinned section whose panels slide sideways while you scroll down: the screen holds, the row of panels moves left,
 * and a slim bar shows how far along you are. It holds still a moment before and after the slide. On phones and with
 * reduced motion it is a plain row you swipe or scroll, snapping to each panel.
 */
export function HorizontalTrack({ children, top = "0px", height, panelWidth = "min(78cqw, 560px)", gap = 16, hold = 0.12, label = "Track", className }: HorizontalTrackProps) {
  const ref = React.useRef<HTMLElement>(null);
  const pinRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const plain = useMatch("(max-width: 639px), (prefers-reduced-motion: reduce)");
  const [travel, setTravel] = React.useState(0);
  const pinHeight = height ?? `calc(100dvh - ${top})`;
  React.useEffect(() => {
    const el = ref.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (plain || !el || !pin || !track || typeof IntersectionObserver === "undefined") return;
    const root = scrollRoot(el);
    const target: HTMLElement | Window = root ?? window;
    let distance = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const viewTop = (root ? root.getBoundingClientRect().top : 0) + parseFloat(getComputedStyle(pin).top || "0");
      const p = Math.min(1, Math.max(0, (viewTop - box.top) / Math.max(1, box.height - pin.offsetHeight)));
      const q = Math.min(1, Math.max(0, (p - hold) / Math.max(0.01, 1 - 2 * hold)));
      const eased = (1 - Math.cos(Math.PI * q)) / 2;
      track.style.transform = `translate3d(${(-eased * distance).toFixed(1)}px, 0, 0)`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      barRef.current?.parentElement?.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    };
    const measure = () => {
      distance = Math.max(0, track.scrollWidth - pin.clientWidth);
      setTravel(distance);
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(pin);
    ro.observe(track);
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
    return () => {
      ro.disconnect();
      io.disconnect();
      target.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      track.style.transform = "";
    };
  }, [plain, hold]);
  const panels = React.Children.toArray(children).map((child, i) => (
    <div key={React.isValidElement(child) && child.key != null ? child.key : `panel-${i}`} className="grid shrink-0 snap-start" style={{ width: panelWidth }}>
      {child}
    </div>
  ));
  if (plain)
    return (
      <section aria-label={label} className={cn("relative [container-type:inline-size]", className)}>
        <div
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ gap, maskImage: "linear-gradient(90deg, black calc(100% - 32px), transparent)", WebkitMaskImage: "linear-gradient(90deg, black calc(100% - 32px), transparent)" }}
        >
          {panels}
        </div>
      </section>
    );
  return (
    <section ref={ref} aria-label={label} className={cn("relative", className)} style={{ height: `calc(${pinHeight} + ${Math.round(travel * (1 + 2 * hold))}px)` }}>
      <div ref={pinRef} className="sticky grid grid-rows-[minmax(0,1fr)_auto] gap-5 overflow-clip py-4 [container-type:inline-size]" style={{ top, height: pinHeight }}>
        <div className="flex min-h-0 items-center">
          <div ref={trackRef} className="flex h-full max-h-[620px] w-max will-change-transform" style={{ gap }}>
            {panels}
          </div>
        </div>
        <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} className="h-1 overflow-hidden rounded-full bg-fill-strong">
          <div ref={barRef} className="h-full origin-left scale-x-0 rounded-full bg-ink" />
        </div>
      </div>
    </section>
  );
}
