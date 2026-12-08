import * as React from "react";
import { ArrowRight, BarChart2, Box, Home, Settings, ShoppingBag, Truck } from "react-feather";
import { cn, formatNumber } from "@/lib/ad";
import { findItem, itemPath } from "@/lib/registry";
import { Button } from "@/components/ui/button";
import { SLink } from "../config";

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
export function GudangMark({ size = 20, className }: { size?: number; className?: string }) {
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
  { id: "GD-2291", name: "Gelas kopi tanah liat", shop: "Kemang", status: "Packed", amount: 185000 },
  { id: "GD-2290", name: "Tote kanvas", shop: "Dago", status: "Paid", amount: 240000 },
  { id: "GD-2288", name: "Lilin aromaterapi", shop: "Senopati", status: "Shipped", amount: 129000 },
  { id: "GD-2287", name: "Toples kaca 1L", shop: "Darmo", status: "Paid", amount: 96000 },
  { id: "GD-2285", name: "Teko keramik", shop: "Kemang", status: "Packed", amount: 310000 },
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
              <ProductArt kind={o.id} className="size-7 shrink-0 rounded-small" />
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

const ART = ["mug", "bottle", "jar", "tote", "candle", "teapot"] as const;
export type ArtKind = (typeof ART)[number];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** A product drawn in shades of the accent on a soft ground: a mug, bottle, jar, tote, candle or teapot. */
export function ProductArt({ kind, className }: { kind: ArtKind | string; className?: string }) {
  const k: ArtKind = (ART as readonly string[]).includes(kind) ? (kind as ArtKind) : ART[hash(kind) % ART.length];
  const gid = React.useId();
  return (
    <span aria-hidden="true" className={cn("relative block overflow-hidden bg-brand-soft", className)}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id={`${gid}-b`} x1="0" x2="1">
            <stop offset="0" stopColor="var(--ad-brand-7)" />
            <stop offset=".55" stopColor="var(--ad-brand-5)" />
            <stop offset="1" stopColor="var(--ad-brand-8)" />
          </linearGradient>
        </defs>
        <ellipse cx="50" cy="86" rx="30" ry="5" fill="var(--ad-brand-soft-ink)" opacity=".16" />
        {k === "mug" && (
          <g>
            <path d="M66 42 h6 a10 10 0 0 1 0 20 h-6" fill="none" stroke="var(--ad-brand-7)" strokeWidth="6" />
            <rect x="28" y="34" width="40" height="52" rx="9" fill={`url(#${gid}-b)`} />
            <ellipse cx="48" cy="36" rx="20" ry="4" fill="var(--ad-brand-8)" />
          </g>
        )}
        {k === "bottle" && (
          <g>
            <rect x="44" y="14" width="12" height="14" rx="3" fill="var(--ad-brand-8)" />
            <path d="M40 30 q10 -6 20 0 l4 10 v40 a6 6 0 0 1 -6 6 h-16 a6 6 0 0 1 -6 -6 v-40 z" fill={`url(#${gid}-b)`} />
            <rect x="40" y="52" width="20" height="16" rx="3" fill="var(--ad-brand-2)" opacity=".9" />
          </g>
        )}
        {k === "jar" && (
          <g>
            <rect x="34" y="24" width="32" height="10" rx="3" fill="var(--ad-brand-8)" />
            <rect x="28" y="32" width="44" height="54" rx="12" fill={`url(#${gid}-b)`} opacity=".9" />
            <rect x="36" y="44" width="6" height="30" rx="3" fill="var(--ad-brand-2)" opacity=".5" />
          </g>
        )}
        {k === "tote" && (
          <g>
            <path d="M38 40 v-8 a12 12 0 0 1 24 0 v8" fill="none" stroke="var(--ad-brand-8)" strokeWidth="4" />
            <path d="M26 40 h48 l-4 46 h-40 z" fill={`url(#${gid}-b)`} />
          </g>
        )}
        {k === "candle" && (
          <g>
            <path d="M50 16 q6 8 0 14 q-6 -6 0 -14" fill="var(--ad-brand-4)" />
            <rect x="48.5" y="28" width="3" height="8" rx="1.5" fill="var(--ad-brand-9)" />
            <rect x="32" y="36" width="36" height="50" rx="8" fill={`url(#${gid}-b)`} />
            <ellipse cx="50" cy="38" rx="18" ry="3.5" fill="var(--ad-brand-3)" />
          </g>
        )}
        {k === "teapot" && (
          <g>
            <path d="M28 54 q-12 -4 -14 -14" fill="none" stroke="var(--ad-brand-7)" strokeWidth="5" strokeLinecap="round" />
            <path d="M72 50 a9 9 0 0 1 0 18" fill="none" stroke="var(--ad-brand-7)" strokeWidth="5" />
            <ellipse cx="50" cy="62" rx="24" ry="24" fill={`url(#${gid}-b)`} />
            <rect x="44" y="34" width="12" height="6" rx="3" fill="var(--ad-brand-8)" />
          </g>
        )}
      </svg>
    </span>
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
