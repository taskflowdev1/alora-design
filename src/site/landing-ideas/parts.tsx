import * as React from "react";
import { ArrowRight, BarChart2, Box, Home, Settings, ShoppingBag, Truck } from "react-feather";
import { cn, formatNumber } from "@/lib/ad";
import { findItem, itemPath } from "@/lib/registry";
import { Button } from "@/components/ui/button";
import { SLink } from "../config";
import { DAFOE_PHOTOS } from "../data";

/** One pattern on /landing: its letter and name, the live piece, then when to use it and how it goes wrong. */
export function Idea({ letter, title, item, recipe, children }: { letter: string; title: string; item?: string; recipe?: { when: string; wrong: string }; children: React.ReactNode }) {
  const it = item ? findItem(item) : undefined;
  const r = recipe ?? it?.recipe;
  const id = `idea-${letter.toLowerCase()}`;
  return (
    <section data-idea={letter} aria-labelledby={id} className="grid scroll-mt-20 grid-cols-[minmax(0,1fr)] gap-5 py-[clamp(40px,7dvh,72px)]">
      <div className="flex min-h-control items-center gap-3">
        <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-fill text-title font-semibold tabular-nums text-ink">
          {letter}
        </span>
        <h3 id={id} className="m-0 min-w-0 flex-1 truncate text-[length:clamp(20px,2.2vw,26px)] font-semibold tracking-[-0.02em] text-ink">
          {title}
        </h3>
        {it && (
          <Button asChild size="sm" variant="secondary" className="shrink-0">
            <SLink to={itemPath(it)} aria-label={`${it.title}: install`}>
              Install
              <ArrowRight />
            </SLink>
          </Button>
        )}
      </div>
      <div className="grid min-w-0">{children}</div>
      {r && (
        <div className="grid gap-x-10 gap-y-2 text-body leading-[1.5] text-ink-muted md:grid-cols-2">
          <p className="m-0 max-w-[60ch]">
            <span className="font-medium text-ink">Use it when </span>
            {lower(r.when)}
          </p>
          <p className="m-0 max-w-[60ch]">
            <span className="font-medium text-ink">It goes wrong with </span>
            {lower(r.wrong)}
          </p>
        </div>
      )}
    </section>
  );
}

const lower = (s: string) => s[0].toLowerCase() + s.slice(1);

/** A chapter of /landing: one big heading, then its patterns. */
export function Chapter({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`chapter-${id}`} data-chapter={id} className="pt-[clamp(40px,8dvh,96px)]">
      <h2 id={`chapter-${id}`} className="m-0 text-[length:clamp(40px,6.4vw,88px)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Gudang, the made-up product every pattern sells: a shelf of three boxes. */
function GudangMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} className={className}>
      <rect x="3" y="13" width="8" height="8" rx="2.4" fill="currentColor" />
      <rect x="13" y="13" width="8" height="8" rx="2.4" fill="currentColor" opacity=".55" />
      <rect x="8" y="3" width="8" height="8" rx="2.4" fill="currentColor" opacity=".8" />
    </svg>
  );
}

export function Gudang({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 font-semibold tracking-[-0.02em]", className)} style={{ fontSize: size }}>
      <GudangMark size={size * 1.1} />
      gudang
    </span>
  );
}

const RAIL = [Home, ShoppingBag, Box, Truck, BarChart2, Settings];
const BARS = [42, 58, 51, 66, 61, 74, 69, 83, 77, 92, 88, 100];
export const DASH_ORDERS = [
  { id: "GD-2291", name: "Goldfish print", pose: 0, shop: "Kemang", status: "Packed", amount: 185000 },
  { id: "GD-2290", name: "Tightrope print", pose: 4, shop: "Dago", status: "Paid", amount: 240000 },
  { id: "GD-2288", name: "Red wall print", pose: 2, shop: "Senopati", status: "Shipped", amount: 129000 },
  { id: "GD-2287", name: "Turtleneck print", pose: 7, shop: "Darmo", status: "Paid", amount: 96000 },
  { id: "GD-2285", name: "Crouch print", pose: 5, shop: "Kemang", status: "Packed", amount: 310000 },
];

/**
 * Gudang's app in a window, sized for a landing: the dark rail, today's sales with slim bars, two counts and the
 * latest orders. `step` lights one part (used by the pinned story), `fill` grows the sales figure with a beat.
 */
export function MockDashboard({ step = -1, fill = 1, compact, className }: { step?: number; fill?: number; compact?: boolean; className?: string }) {
  const sales = Math.round(31_480_000 + 16_760_000 * fill);
  const lit = (n: number) => (step < 0 || step === n ? "opacity-100" : "opacity-45");
  return (
    <div
      role="img"
      aria-label="Gudang, today: sales, orders and the latest orders"
      className={cn("flex w-full gap-2.5 rounded-sheet bg-surface p-2.5 text-left shadow-dialog", className)}
    >
      <div className="hidden w-12 shrink-0 flex-col items-center gap-1 rounded-card bg-side py-3 text-side-muted sm:flex">
        <GudangMark size={20} className="mb-3 text-side-ink" />
        {RAIL.map((Icon, i) => (
          <span key={Icon.displayName ?? i} className={cn("grid size-8 place-items-center rounded-control", i === 0 && "bg-side-fill-strong text-side-ink")}>
            <Icon size={16} />
          </span>
        ))}
      </div>
      <div className="grid min-w-0 flex-1 content-start gap-3 rounded-card bg-page p-[clamp(12px,2.4cqw,20px)]">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate text-title font-semibold text-ink">Today</span>
          <span className="flex shrink-0 rounded-control bg-track p-nest text-small">
            <span className="rounded-item bg-sel px-bubble-sm py-1 font-medium text-ink shadow-sel">Day</span>
            <span className="px-bubble-sm py-1 text-ink-muted">Week</span>
            <span className="px-bubble-sm py-1 text-ink-muted max-sm:hidden">Month</span>
          </span>
        </div>
        <div className={cn("grid gap-3", compact ? "grid-cols-1" : "sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]")}>
          <div className={cn("grid gap-3 rounded-card bg-surface p-4 shadow-card transition-opacity duration-300", lit(0))}>
            <span className="text-body text-ink-muted">Sales</span>
            <span className="flex items-baseline gap-1.5 whitespace-nowrap font-semibold tabular-nums leading-none tracking-[-0.035em] text-ink" style={{ fontSize: "clamp(22px, 4cqw, 36px)" }}>
              <span className="text-[0.4em] font-medium tracking-normal text-ink-muted">Rp</span>
              {formatNumber(sales)}
            </span>
            <div className="flex h-16 items-end gap-[3px]">
              {BARS.map((h, i) => (
                <span
                  key={`bar-${h}-${i}`}
                  className="flex-1 rounded-t-[3px] bg-brand-6 transition-[height] duration-300 ease-out"
                  style={{ height: `${Math.max(6, h * (i < Math.round(fill * BARS.length) ? 1 : 0.35))}%`, opacity: i === BARS.length - 1 ? 1 : 0.55 }}
                />
              ))}
            </div>
          </div>
          <div className={cn("grid gap-3", compact && "hidden")}>
            <div className={cn("flex items-center justify-between rounded-card bg-surface px-4 py-3 shadow-card transition-opacity duration-300", lit(1))}>
              <span className="text-body text-ink-muted">Orders</span>
              <span className="text-number font-semibold tabular-nums text-ink">{Math.round(212 + 100 * fill)}</span>
            </div>
            <div className={cn("flex items-center justify-between rounded-card bg-surface px-4 py-3 shadow-card transition-opacity duration-300", lit(2))}>
              <span className="text-body text-ink-muted">To ship</span>
              <span className="text-number font-semibold tabular-nums text-ink">{Math.max(0, Math.round(40 - 22 * fill))}</span>
            </div>
          </div>
        </div>
        <div className={cn("grid gap-1 rounded-card bg-surface p-1.5 shadow-card transition-opacity duration-300", lit(3))}>
          {DASH_ORDERS.slice(0, compact ? 3 : 4).map((o) => (
            <div key={o.id} className="flex h-10 items-center gap-3 rounded-item px-2.5 text-body">
              <Pose n={o.pose} decorative className="size-7 shrink-0 rounded-small" />
              <span className="min-w-0 flex-1 truncate text-ink">{o.name}</span>
              <span className="hidden w-20 truncate text-ink-muted sm:block">{o.shop}</span>
              <span className="hidden w-20 items-center gap-1.5 text-ink sm:flex">
                <span className={cn("size-1.5 rounded-full", o.status === "Paid" ? "bg-ink-muted" : "bg-brand")} />
                {o.status}
              </span>
              <span className="shrink-0 tabular-nums text-ink">{formatNumber(o.amount)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The eight Dafoe portraits the components page uses, with a short name and line each. */
export const POSES = [
  { id: "goldfish", title: "Goldfish", line: "The cover, a goldfish in his mouth." },
  { id: "ceiling", title: "Upside down", line: "Standing on the ceiling of a room." },
  { id: "red-wall", title: "Red wall", line: "Face, hand and feet through a red wall." },
  { id: "chair", title: "Under the chair", line: "Folded upside down beneath a chair." },
  { id: "tightrope", title: "Tightrope", line: "One leg up on a tightrope." },
  { id: "crouch", title: "Crouch", line: "Crouched low, grinning." },
  { id: "arms-out", title: "Arms out", line: "In black, arms out, legs crossed." },
  { id: "turtleneck", title: "Turtleneck", line: "A stare over a black turtleneck." },
].map((p, i) => ({ ...p, ...DAFOE_PHOTOS[i] }));

/** One of the portraits, cropped to its box. `decorative` drops the alt when a name sits beside it. */
export function Pose({ n, decorative, eager, className, style }: { n: number; decorative?: boolean; eager?: boolean; className?: string; style?: React.CSSProperties }) {
  const p = POSES[((n % POSES.length) + POSES.length) % POSES.length];
  return (
    <img
      src={p.src}
      alt={decorative ? "" : p.alt}
      width={800}
      height={1000}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
      className={cn("block bg-fill object-cover", className)}
      style={style}
    />
  );
}

/** Made-up shops for logo bands: a small drawn glyph and a name, never a real brand. */
export const MARKS = [
  { id: "teduh", name: "Teduh", glyph: "roof" },
  { id: "ombak", name: "Ombak", glyph: "wave" },
  { id: "lumbung", name: "Lumbung", glyph: "grain" },
  { id: "pasar-pagi", name: "Pasar Pagi", glyph: "sun" },
  { id: "rantai", name: "rantai", glyph: "ring" },
  { id: "kiln", name: "KILN", glyph: "arch" },
  { id: "sawah", name: "Sawah & Co", glyph: "leaf" },
  { id: "darmo", name: "Kopi Darmo", glyph: "dots" },
] as const;

function Glyph({ kind }: { kind: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" className="shrink-0">
      {kind === "roof" && <path d="M3 12 L12 4 L21 12 M6 10 V20 H18 V10" {...p} />}
      {kind === "wave" && <path d="M2 14 q5 -6 10 0 t10 0 M2 19 q5 -6 10 0 t10 0" {...p} />}
      {kind === "grain" && <path d="M12 21 V5 M12 9 q-5 -1 -6 -5 M12 9 q5 -1 6 -5 M12 14 q-5 -1 -6 -5 M12 14 q5 -1 6 -5" {...p} />}
      {kind === "sun" && <path d="M4 17 a8 8 0 0 1 16 0 Z M2 21 H22" {...p} fill="currentColor" />}
      {kind === "ring" && <circle cx="12" cy="12" r="7" {...p} strokeWidth={4} />}
      {kind === "arch" && <path d="M5 21 V11 a7 7 0 0 1 14 0 V21 Z" {...p} fill="currentColor" stroke="none" />}
      {kind === "leaf" && <path d="M5 19 C5 9 11 4 20 4 C20 13 15 19 5 19 Z M5 19 L13 11" {...p} />}
      {kind === "dots" && (
        <g fill="currentColor">
          <circle cx="7" cy="7" r="2.6" />
          <circle cx="17" cy="7" r="2.6" />
          <circle cx="7" cy="17" r="2.6" />
          <circle cx="17" cy="17" r="2.6" />
        </g>
      )}
    </svg>
  );
}

export function ShopMark({ name, glyph, className }: { name: string; glyph: string; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[19px] font-semibold tracking-[-0.03em] text-ink-muted", className)}>
      <Glyph kind={glyph} />
      {name}
    </span>
  );
}

/** A printed end-of-day sheet: shop, totals as soft rows, a stamp. */
export function DaySheet({ shop = "Kemang", stamp = "Closed 21:14", className }: { shop?: string; stamp?: string; className?: string }) {
  const rows = [
    ["Cash", 4_120_000],
    ["QRIS", 9_860_000],
    ["Transfer", 2_400_000],
    ["Refunds", -185_000],
  ] as const;
  const total = rows.reduce((s, [, v]) => s + v, 0);
  return (
    <div className={cn("grid content-start gap-4 rounded-card bg-surface p-5 text-left shadow-dialog", className)}>
      <div className="flex items-center justify-between gap-3">
        <Gudang size={15} className="text-ink" />
        <span className="rounded-full bg-brand-soft px-bubble-sm py-1 text-small font-medium text-brand-soft-ink">{stamp}</span>
      </div>
      <div className="grid gap-1">
        <span className="text-title font-semibold text-ink">{shop}, 7 Dec 2026</span>
      </div>
      <div className="grid gap-1">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between rounded-item bg-fill px-3 py-2 text-body">
            <span className="text-ink-muted">{k}</span>
            <span className="tabular-nums text-ink">{formatNumber(v)}</span>
          </div>
        ))}
      </div>
      <div className="flex items-baseline justify-between px-1">
        <span className="text-body text-ink-muted">Counted</span>
        <span className="flex items-baseline gap-1 text-number font-semibold tabular-nums text-ink">
          <span className="text-small font-medium text-ink-muted">Rp</span>
          {formatNumber(total)}
        </span>
      </div>
    </div>
  );
}
