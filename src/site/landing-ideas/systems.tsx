import * as React from "react";
import { ArrowRight } from "react-feather";
import { Button } from "@/components/ui/button";
import { FitWord } from "./heroes";

type Palette = { id: string; name: string; bg: string; ink: string; muted: string; accent: string; onAccent: string; card: string; ground?: string };

const PALETTES: Palette[] = [
  { id: "paper", name: "Ink on warm paper", bg: "#f3eee4", ink: "#1e1a15", muted: "#756858", accent: "#b4441c", onAccent: "#fff8f0", card: "#fbf8f2" }, // grey-ok
  { id: "signal", name: "Near-black, one signal", bg: "#0e0e0d", ink: "#f2f1eb", muted: "#8b8a84", accent: "#d4ff3a", onAccent: "#0e0e0d", card: "#1b1b19" }, // grey-ok
  { id: "concrete", name: "Concrete, one hot accent", bg: "#e8e8e5", ink: "#151515", muted: "#676764", accent: "#ff4f1f", onAccent: "#151515", card: "#f6f6f4" }, // grey-ok
  { id: "flood", name: "Brand colour flood", bg: "#2447d6", ink: "#ffffff", muted: "#c3ceff", accent: "#ffd23f", onAccent: "#13235f", card: "#1b37aa" }, // grey-ok
  { id: "earth", name: "Earth tones", bg: "#e6decd", ink: "#2a281f", muted: "#645f4f", accent: "#56683a", onAccent: "#f4f1e6", card: "#f2ece0" }, // grey-ok
  { id: "sky", name: "Light that is a gradient", bg: "#dfe9ff", ink: "#0f2140", muted: "#2c3d5e", accent: "#0f2140", onAccent: "#ffffff", card: "#ffffff", ground: "linear-gradient(180deg, #8fb6ff 0%, #dfe9ff 55%, #f7e9dc 100%)" }, // grey-ok
];

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2 text-small">
      <span className="size-4 shrink-0 rounded-full shadow-card" style={{ background: color }} />
      <span className="truncate tabular-nums opacity-80">{label}</span>
    </span>
  );
}

function PaletteCard({ p }: { p: Palette }) {
  return (
    <figure className="m-0 grid min-w-0 gap-5 overflow-hidden rounded-sheet p-5 shadow-card" style={{ background: p.ground ?? p.bg, color: p.ink }}>
      <figcaption className="text-body font-medium" style={{ color: p.muted }}>
        {p.name}
      </figcaption>
      <p className="m-0 text-[clamp(26px,2.6vw,34px)] font-semibold leading-[1.02] tracking-[-0.04em]">
        Close the day
        <br />
        <span style={{ color: p.muted }}>before dinner.</span>
      </p>
      <div className="flex items-center gap-2">
        <span className="inline-flex h-control items-center gap-1.5 rounded-control px-3.5 text-body font-medium" style={{ background: p.accent, color: p.onAccent }}>
          Try Gudang
          <ArrowRight size={16} />
        </span>
        <span className="inline-flex h-control items-center rounded-control px-3.5 text-body font-medium" style={{ background: p.card }}>
          Watch a day
        </span>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 rounded-card p-3" style={{ background: p.card }}>
        <Swatch color={p.bg} label={`Ground ${p.bg}`} />
        <Swatch color={p.ink} label={`Ink ${p.ink}`} />
        <Swatch color={p.accent} label={`Accent ${p.accent}`} />
        <Swatch color={p.muted} label={`Muted ${p.muted}`} />
      </div>
    </figure>
  );
}

function AccentWorld() {
  const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  return (
    <figure className="m-0 grid min-w-0 gap-5 overflow-hidden rounded-sheet bg-brand-8 p-5 text-brand-1 shadow-card sm:col-span-2 lg:col-span-3">
      <figcaption className="text-body font-medium text-brand-3">One hue for everything: this site's accent, live</figcaption>
      <div className="grid items-end gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <p className="m-0 text-[clamp(30px,3.6vw,48px)] font-semibold leading-[1.02] tracking-[-0.04em]">
          Every shade
          <br />
          <span className="text-brand-4">from one colour.</span>
        </p>
        <div className="grid gap-1.5">
          <div className="grid h-16 grid-cols-9 overflow-hidden rounded-item shadow-card">
            {steps.map((n) => (
              <span key={n} style={{ background: `var(--ad-brand-${n})` }} />
            ))}
          </div>
          <div className="grid grid-cols-9 text-center text-small tabular-nums text-brand-3">
            {steps.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}

export function ColourSystems() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {PALETTES.map((p) => (
        <PaletteCard key={p.id} p={p} />
      ))}
      <AccentWorld />
    </div>
  );
}

function useSeen<T extends HTMLElement>() {
  const ref = React.useRef<T>(null);
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

function Highlighted() {
  const [ref, seen] = useSeen<HTMLParagraphElement>();
  return (
    <p ref={ref} className="m-0 text-[clamp(30px,3.4vw,46px)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
      Close the day{" "}
      <span className="relative inline-block">
        <span
          aria-hidden="true"
          className="absolute inset-x-[-0.12em] bottom-[0.04em] top-[0.4em] origin-left -skew-x-6 rounded-small bg-brand-soft transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `scaleX(${seen ? 1 : 0})` }}
        />
        <span className="relative">before dinner.</span>
      </span>
    </p>
  );
}

function Circled() {
  const [ref, seen] = useSeen<HTMLParagraphElement>();
  return (
    <p ref={ref} className="m-0 text-[clamp(30px,3.4vw,46px)] font-semibold leading-[1.12] tracking-[-0.035em] text-ink">
      One sheet per shop,{" "}
      <span className="relative inline-block">
        signed
        <svg aria-hidden="true" viewBox="0 0 200 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-[-0.32em_-0.4em] size-[calc(100%+0.8em)] overflow-visible text-brand">
          <path
            d="M18 46 C12 18 92 6 156 14 C198 20 196 58 142 68 C88 78 22 70 14 48 C10 34 40 22 72 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            className="transition-[stroke-dashoffset] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ strokeDashoffset: seen ? 0 : 1 }}
          />
        </svg>
      </span>{" "}
      by nine.
    </p>
  );
}

const SPECIMENS: { id: string; name: string; second?: boolean; render: () => React.ReactNode }[] = [
  {
    id: "giant",
    name: "Giant tight grotesk",
    render: () => <p className="m-0 text-[clamp(64px,9vw,128px)] font-bold leading-[0.82] tracking-[-0.07em] text-ink">Counted.</p>,
  },
  {
    id: "two-tone",
    name: "Two-tone statement",
    render: () => (
      <p className="m-0 text-[clamp(30px,3.4vw,46px)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">
        Stock moves. <span className="text-ink-muted">Your numbers move with it, shop by shop, sale by sale.</span>
      </p>
    ),
  },
  { id: "highlight", name: "Highlighter mark", render: () => <Highlighted /> },
  { id: "circle", name: "Hand-drawn mark", render: () => <Circled /> },
  {
    id: "serif",
    name: "Serif display, sans body",
    second: true,
    render: () => (
      <div className="grid gap-3">
        <p className="m-0 text-[clamp(36px,4vw,56px)] font-normal leading-[1] tracking-[-0.02em] text-ink" style={{ fontFamily: "ui-serif, Georgia, 'Times New Roman', serif" }}>The quiet shop.</p>
        <p className="m-0 max-w-[36ch] text-body leading-[1.5] text-ink-muted">Counts that arrive on their own, money that matches, a day that closes before dinner.</p>
      </div>
    ),
  },
  {
    id: "mono",
    name: "Mono as the interface voice",
    second: true,
    render: () => (
      <div className="grid gap-3">
        <span className="text-small tracking-[0.04em] text-ink-muted" style={{ fontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace" }}>KEMANG / 21:14 / CLOSED</span>
        <p className="m-0 text-[clamp(30px,3.4vw,46px)] font-semibold leading-[1.04] tracking-[-0.04em] text-ink">Rp 16.195.000 counted.</p>
      </div>
    ),
  },
];

export function TypePairings() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {SPECIMENS.map((s) => (
        <figure key={s.id} data-specimen={s.id} className="m-0 grid min-h-[240px] content-between gap-8 rounded-sheet bg-surface p-[clamp(20px,3vw,32px)] shadow-card">
          <figcaption className="flex items-center justify-between gap-3 text-body text-ink-muted">
            <span className="font-medium text-ink">{s.name}</span>
            {s.second && <span className="rounded-full bg-fill px-bubble-sm py-0.5 text-small">Second voice</span>}
          </figcaption>
          <div className="min-w-0">{s.render()}</div>
        </figure>
      ))}
    </div>
  );
}

export function ClosingWordmark() {
  return (
    <footer className="relative grid gap-10 overflow-hidden rounded-sheet bg-surface px-[clamp(20px,4vw,48px)] pt-[clamp(32px,6dvh,64px)] shadow-card [container-type:inline-size]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <p className="m-0 max-w-[14ch] text-[length:clamp(36px,6cqw,80px)] font-semibold leading-[0.95] tracking-[-0.05em] text-ink">Close the day before dinner.</p>
        <Button variant="primary">
          Try Gudang
          <ArrowRight />
        </Button>
      </div>
      <div className="-mx-[clamp(8px,1.6vw,20px)] text-fill-strong">
        <FitWord className="translate-y-[8%]">gudang</FitWord>
      </div>
    </footer>
  );
}
