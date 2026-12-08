import * as React from "react";
import { ArrowRight, Play } from "react-feather";
import { cn, prefersReducedMotion } from "@/lib/ad";
import { Button } from "@/components/ui/button";
import { SceneHero } from "@/components/landing/scene-hero";
import { GiantHeadline } from "@/components/landing/giant-headline";
import { DaySheet, MockDashboard, Pose, POSES } from "./parts";

export function SceneHeroDemo({ title = "Close the day before dinner.", time = "day", rise = 72, horizon = 0.56, mist = true, photo = true, height }: { title?: string; time?: "day" | "dusk"; rise?: number; horizon?: number; mist?: boolean; photo?: boolean; height?: string }) {
  return (
    <SceneHero
      as="h2"
      title={title}
      time={time}
      rise={rise}
      horizon={horizon}
      mist={mist}
      image={photo ? POSES[1].src : undefined}
      imagePosition="50% 14%"
      height={height}
      actions={
        <>
          <Button variant="primary">Try Gudang</Button>
          <Button variant="strong">
            <Play />
            Watch a day
          </Button>
        </>
      }
    >
      <MockDashboard />
    </SceneHero>
  );
}

export function GiantHeadlineDemo({ lines: text = "Stock moves. / Your numbers / move with it.", mutedFrom = 1, stagger = 85, duration = 900 }: { lines?: string; mutedFrom?: number; stagger?: number; duration?: number }) {
  const lines = text
    .split("/")
    .map((l) => l.trim())
    .filter(Boolean);
  return (
    <div className="[container-type:inline-size]">
      <GiantHeadline lines={lines} mutedFrom={mutedFrom} stagger={stagger} duration={duration} />
    </div>
  );
}

/** Fits one word to the box's width: measured once at 100 px, then scaled. */
export function FitWord({ children, className }: { children: string; className?: string }) {
  const box = React.useRef<HTMLDivElement>(null);
  const word = React.useRef<HTMLSpanElement>(null);
  const [size, setSize] = React.useState(0);
  React.useLayoutEffect(() => {
    const b = box.current;
    const w = word.current;
    if (!b || !w) return;
    const fit = () => setSize((100 * b.clientWidth) / Math.max(1, w.getBoundingClientRect().width));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(b);
    ro.observe(w);
    void document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, [children]);
  return (
    <div ref={box} className={cn("relative w-full", className)}>
      <span ref={word} aria-hidden="true" className="invisible absolute whitespace-nowrap font-semibold tracking-[-0.06em]" style={{ fontSize: 100 }}>
        {children}
      </span>
      <span className="block whitespace-nowrap font-semibold leading-[0.74] tracking-[-0.06em]" style={{ fontSize: size || undefined, visibility: size ? undefined : "hidden" }}>
        {children}
      </span>
    </div>
  );
}

export function WordmarkBleed() {
  return (
    <div className="relative isolate grid h-[clamp(420px,64dvh,620px)] grid-rows-[auto_1fr] overflow-hidden rounded-sheet bg-brand px-[clamp(16px,3vw,28px)] pt-[clamp(16px,3vw,28px)] text-brand-ink">
      <div className="flex items-center justify-between gap-4 text-body">
        <span className="font-medium">For shops with more than one door.</span>
        <Button size="sm" className="bg-brand-ink text-brand hover:bg-brand-1">
          Open Gudang
        </Button>
      </div>
      <div className="relative self-end">
        <div className="pointer-events-none absolute bottom-[30%] right-[7%] z-10 w-[min(260px,44%)] rotate-[-4deg] max-sm:bottom-[42%]">
          <Pose n={0} eager className="aspect-[4/5] w-full rounded-card shadow-dialog" />
        </div>
        <FitWord className="translate-y-[6%] text-brand-2">gudang</FitWord>
      </div>
    </div>
  );
}

const SHOPS = ["Kemang", "Senopati", "Dago", "Darmo"];

/** The shop's name in a pill, cycling every 2.5 s with a short slide; the pill's width follows the word. */
function CyclingShop() {
  const [i, setI] = React.useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const [w, setW] = React.useState<number>();
  React.useEffect(() => {
    if (prefersReducedMotion()) return;
    let on = true;
    const io = new IntersectionObserver(([e]) => (on = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    const t = window.setInterval(() => on && !document.hidden && setI((n) => (n + 1) % SHOPS.length), 2500);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);
  React.useLayoutEffect(() => {
    const el = ref.current?.querySelector<HTMLElement>(`[data-word="${SHOPS[i]}"]`);
    if (el) setW(el.offsetWidth);
  }, [i]);
  return (
    <span
      ref={ref}
      className="relative mx-[0.12em] inline-grid h-[0.86em] overflow-hidden rounded-full bg-brand px-[0.32em] align-[-0.06em] text-brand-ink transition-[width] duration-300 ease-out"
      style={{ width: w ? `calc(${w}px + 0.64em)` : undefined }}
    >
      {SHOPS.map((s, n) => (
        <span
          key={s}
          data-word={s}
          aria-hidden={n !== i}
          className="col-start-1 row-start-1 self-center whitespace-nowrap text-[0.72em] leading-none transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none"
          style={{ transform: `translateY(${n === i ? 0 : n === (i + SHOPS.length - 1) % SHOPS.length ? -110 : 110}%)`, opacity: n === i ? 1 : 0 }}
        >
          {s}
        </span>
      ))}
    </span>
  );
}

export function InlineObjectsHeadline() {
  return (
    <div className="grid justify-items-start gap-8 [container-type:inline-size]">
      <p className="m-0 text-[length:clamp(36px,7.4cqw,104px)] font-semibold leading-[1.1] tracking-[-0.045em] text-ink">
        Know every print
        <Pose n={0} decorative className="mx-[0.14em] inline-block h-[0.86em] w-[1.3em] rounded-full align-[-0.1em] [object-position:50%_32%]" />
        <br className="max-sm:hidden" /> in
        <CyclingShop />
        by
        <span className="mx-[0.12em] inline-flex h-[0.86em] items-center gap-[0.22em] rounded-full bg-fill px-[0.34em] align-[-0.06em] tabular-nums">
          <span className="size-[0.22em] rounded-full bg-brand" />
          <span className="text-[0.62em] tracking-[-0.02em]">07:00</span>
        </span>
        .
      </p>
      <Button variant="primary">
        Count my shops
        <ArrowRight />
      </Button>
    </div>
  );
}

function scrollProgress(el: HTMLElement) {
  const b = el.getBoundingClientRect();
  return Math.min(1, Math.max(0, (innerHeight - b.top) / (innerHeight + b.height)));
}

export function ProofRising() {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty("--p", scrollProgress(el).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? (addEventListener("scroll", onScroll, { passive: true }), onScroll()) : removeEventListener("scroll", onScroll)));
    io.observe(el);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={ref} className="relative isolate grid h-[clamp(520px,78dvh,720px)] justify-items-center overflow-hidden rounded-sheet bg-surface px-4 pt-[clamp(40px,8dvh,80px)] text-center shadow-card [--p:0.5] [container-type:inline-size]">
      <p className="m-0 max-w-[12ch] text-[length:clamp(40px,8.6cqw,112px)] font-semibold leading-[0.92] tracking-[-0.05em] text-ink">Your shop closes itself.</p>
      <div className="mt-7 flex gap-2">
        <Button variant="primary">Try Gudang</Button>
        <Button>See a sheet</Button>
      </div>
      <div className="absolute left-1/2 top-[58%] w-[min(420px,84%)]" style={{ transform: "translate3d(-50%, calc((0.5 - var(--p)) * 160px), 0)" }}>
        <div aria-hidden="true" className="absolute inset-0 translate-x-[14px] translate-y-[-14px] rotate-[3deg] rounded-card bg-fill-strong" />
        <div aria-hidden="true" className="absolute inset-0 translate-x-[-10px] translate-y-[-6px] rotate-[-1deg] rounded-card bg-fill" />
        <DaySheet className="relative rotate-[-2deg]" />
      </div>
    </div>
  );
}
