import * as React from "react";
import { ArrowLeft, ArrowRight, Check, RotateCcw } from "react-feather";
import { cn, formatNumber } from "@/lib/ad";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { CardStack } from "@/components/landing/card-stack";
import { DealIn } from "@/components/landing/deal-in";
import { TiltCard } from "@/components/landing/tilt-card";
import { SLink } from "../config";
import { CardFan } from "@/components/landing/card-fan";
import { StripCards } from "@/components/landing/strip-cards";
import { Marquee } from "@/components/landing/marquee";
import { DaySheet, Gudang, GudangMark, ProductArt } from "./parts";

const STEPS = [
  { id: "count", n: "01", title: "Count", line: "Every shelf, every shop, before 07:00.", ground: "bg-brand-2", ink: "text-brand-9", rows: ["Kemang 412 items", "Dago 388 items", "Senopati 297 items"] },
  { id: "match", n: "02", title: "Match", line: "Sales against stock, line by line.", ground: "bg-brand-4", ink: "text-brand-9", rows: ["Teko keramik 2 short", "Tote kanvas matched", "Toples kaca matched"] },
  { id: "pay", n: "03", title: "Pay out", line: "Each shop's takings, settled by noon.", ground: "bg-brand-6", ink: "text-brand-1", rows: ["Kemang Rp 14.120.000", "Dago Rp 9.860.000", "Senopati Rp 7.400.000"] },
  { id: "close", n: "04", title: "Close", line: "One sheet per shop, signed at 21:00.", ground: "bg-brand-8", ink: "text-brand-1", rows: ["Kemang closed 21:14", "Dago closed 21:02", "Senopati closed 20:58"] },
];

function StepCard({ step, tall }: { step: (typeof STEPS)[number]; tall?: boolean }) {
  return (
    <article className={cn("grid gap-6 rounded-sheet p-[clamp(20px,4vw,48px)] md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] md:items-end", step.ground, step.ink, tall ? "min-h-[min(60dvh,560px)]" : "min-h-[360px]")}>
      <div className="grid content-between gap-8 self-stretch">
        <span className="text-[length:clamp(56px,9vw,120px)] font-semibold leading-[0.8] tracking-[-0.06em] tabular-nums opacity-90">{step.n}</span>
        <div className="grid gap-2">
          <h4 className="m-0 text-[length:clamp(32px,4.6vw,56px)] font-semibold leading-none tracking-[-0.04em]">{step.title}</h4>
          <p className="m-0 max-w-[24ch] text-[length:clamp(17px,1.6vw,21px)] leading-[1.35] opacity-85">{step.line}</p>
        </div>
      </div>
      <div className="grid gap-1 rounded-card bg-surface p-2 text-ink shadow-dialog">
        {step.rows.map((r) => (
          <div key={r} className="flex h-12 items-center gap-3 rounded-item px-3 text-[15px] odd:bg-fill">
            <Check size={16} className="shrink-0 text-ink-muted" />
            <span className="truncate">{r}</span>
          </div>
        ))}
      </div>
    </article>
  );
}

export function CardStackDemo({ mode = "stack", step = 16, depth = 0.05, top = "var(--ideas-top, 0px)", tall = true }: { mode?: "stack" | "tumble"; step?: number; depth?: number; top?: string; tall?: boolean }) {
  const steps = mode === "tumble" ? STEPS.slice(0, 3) : STEPS;
  return (
    <CardStack top={top} step={step} depth={depth} mode={mode} className="pb-[12dvh]">
      {steps.map((s) => (
        <StepCard key={s.id} step={s} tall={tall} />
      ))}
    </CardStack>
  );
}

const PRODUCTS = [
  { id: "mug", name: "Gelas kopi tanah liat", price: 85000, stock: 42 },
  { id: "teapot", name: "Teko keramik", price: 310000, stock: 6 },
  { id: "jar", name: "Toples kaca 1L", price: 96000, stock: 120 },
  { id: "candle", name: "Lilin aromaterapi", price: 129000, stock: 18 },
  { id: "tote", name: "Tote kanvas", price: 240000, stock: 33 },
  { id: "bottle", name: "Botol minyak zaitun", price: 175000, stock: 0 },
];

function ProductCard({ p }: { p: (typeof PRODUCTS)[number] }) {
  return (
    <div className="grid gap-3 rounded-card bg-surface p-2 shadow-card">
      <ProductArt kind={p.id} className="aspect-square w-full rounded-item" />
      <div className="grid gap-0.5 px-2 pb-2">
        <span className="truncate text-body font-medium text-ink">{p.name}</span>
        <span className="flex items-baseline justify-between gap-2 text-body">
          <span className="tabular-nums text-ink">Rp {formatNumber(p.price)}</span>
          <span className="flex items-center gap-1.5 text-ink-muted tabular-nums">
            <span className={cn("size-1.5 rounded-full", p.stock ? "bg-ink-muted" : "bg-brand")} />
            {p.stock ? `${p.stock} left` : "Sold out"}
          </span>
        </span>
      </div>
    </div>
  );
}

export function DealInDemo({ stagger = 85, rise = 16, duration = 500, tip = false }: { stagger?: number; rise?: number; duration?: number; tip?: boolean }) {
  const [replay, setReplay] = React.useState(0);
  return (
    <div className="grid gap-4">
      <DealIn replay={replay} stagger={stagger} rise={rise} duration={duration} tip={tip} className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
        {PRODUCTS.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </DealIn>
      <div className="flex justify-end">
        <Button size="sm" variant="ghost" onClick={() => setReplay((n) => n + 1)}>
          <RotateCcw />
          Deal again
        </Button>
      </div>
    </div>
  );
}

function MemberCard() {
  return (
    <div className="relative grid aspect-[1.586] w-full content-between overflow-hidden rounded-[inherit] p-5 text-brand-1" style={{ background: "linear-gradient(135deg, var(--ad-brand-8), var(--ad-brand-6) 55%, var(--ad-brand-9))" }}>
      <div aria-hidden="true" className="absolute -right-10 -top-16 size-56 rounded-full bg-brand-5 opacity-40" />
      <div aria-hidden="true" className="absolute -bottom-20 -left-10 size-56 rounded-full bg-brand-9 opacity-50" />
      <div className="relative flex items-center justify-between">
        <Gudang size={16} />
        <span className="text-small font-medium opacity-80">Member</span>
      </div>
      <div className="relative grid gap-1">
        <span className="text-small opacity-75">Points</span>
        <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] tabular-nums">12.480</span>
      </div>
      <div className="relative flex items-end justify-between text-body">
        <span className="font-medium">Sari Wulandari</span>
        <span className="tabular-nums opacity-80">since 2023</span>
      </div>
    </div>
  );
}

export function TiltDemo({ effect = "tilt", lift = 4, tilt = 8, glare = true, solo }: { effect?: "lift" | "tilt"; lift?: number; tilt?: number; glare?: boolean; solo?: boolean }) {
  const member = (
    <TiltCard effect={effect} lift={lift} tilt={tilt} glare={glare} className="w-full max-w-[400px] rounded-sheet shadow-dialog">
      <MemberCard />
    </TiltCard>
  );
  if (solo) return <div className="grid w-full place-items-center py-6">{member}</div>;
  return (
    <div className="grid items-center gap-8 rounded-sheet bg-surface p-[clamp(20px,4vw,48px)] shadow-card md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="grid place-items-center py-4">{member}</div>
      <div className="grid gap-3">
        {PRODUCTS.slice(0, 3).map((p) => (
          <TiltCard key={p.id} effect="lift" lift={lift} className="rounded-card bg-page">
            <SLink to="/landing/tilt-card" className="flex items-center gap-4 rounded-card p-2.5 pr-4 outline-none transition-colors duration-[160ms] focus-visible:bg-fill">
              <ProductArt kind={p.id} className="size-14 shrink-0 rounded-item" />
              <span className="min-w-0 flex-1 truncate text-title font-medium text-ink">{p.name}</span>
              <ArrowRight size={16} className="shrink-0 text-ink-muted" />
            </SLink>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

const DOCS = [
  { id: "invoice", title: "Invoice", lines: ["Teko keramik", "Tote kanvas", "Toples kaca"] },
  { id: "receipt", title: "Receipt", lines: ["Gelas kopi", "Lilin", "Total"] },
  { id: "label", title: "Shipping label", lines: ["Kemang → Bandung", "2,4 kg", "Fragile"] },
  { id: "price", title: "Price tag", lines: ["Rp 85.000", "Gelas kopi", "GD-0142"] },
  { id: "slip", title: "Packing slip", lines: ["6 items", "Order GD-2291", "Gift wrap"] },
];

function DocCard({ doc, i }: { doc: (typeof DOCS)[number]; i: number }) {
  return (
    <div className="grid h-full content-start gap-3 rounded-card bg-surface p-4 text-left shadow-dialog">
      <div className="flex items-center justify-between">
        <GudangMark size={16} className="text-brand" />
        <span className="text-small tabular-nums text-ink-muted">0{i + 1}</span>
      </div>
      <span className="text-title font-semibold text-ink">{doc.title}</span>
      <div className="grid gap-1">
        {doc.lines.map((l, n) => (
          <span key={l} className={cn("rounded-item px-2.5 py-1.5 text-small", n === 0 ? "bg-brand-soft text-brand-soft-ink" : "bg-fill text-ink-muted")}>
            {l}
          </span>
        ))}
      </div>
      <div className="mt-2 grid gap-1.5" aria-hidden="true">
        {[86, 64, 72].map((w) => (
          <span key={w} className="h-2 rounded-full bg-fill" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

export function CardFanDemo({ spread = 10, pivot = 1100 }: { spread?: number; pivot?: number }) {
  return (
    <div className="grid justify-items-center overflow-hidden rounded-sheet bg-fill px-4 pb-0 pt-8">
      <CardFan spread={spread} pivot={pivot} cardWidth={210} cardHeight={280} className="translate-y-8">
        {DOCS.map((d, i) => (
          <DocCard key={d.id} doc={d} i={i} />
        ))}
      </CardFan>
    </div>
  );
}

const SHOP_STRIPS = [
  { id: "kemang", title: "Kemang", sales: 14_120_000, bars: [40, 62, 55, 80, 72, 96] },
  { id: "senopati", title: "Senopati", sales: 7_400_000, bars: [30, 44, 40, 52, 61, 58] },
  { id: "dago", title: "Dago", sales: 9_860_000, bars: [48, 50, 66, 59, 70, 82] },
  { id: "darmo", title: "Darmo", sales: 5_240_000, bars: [22, 30, 38, 34, 41, 47] },
  { id: "bintaro", title: "Bintaro", sales: 6_980_000, bars: [36, 31, 45, 52, 49, 63] },
];

export function StripDemo({ height = 380 }: { height?: number }) {
  return (
    <StripCards
      aria-label="Shops"
      height={height}
      items={SHOP_STRIPS.map((s) => ({
        id: s.id,
        title: s.title,
        content: (
          <div className="grid gap-5">
            <span className="flex items-baseline gap-1.5 text-[length:clamp(28px,3.4vw,40px)] font-semibold leading-none tracking-[-0.035em] tabular-nums text-ink">
              <span className="text-[0.4em] font-medium tracking-normal text-ink-muted">Rp</span>
              {formatNumber(s.sales)}
            </span>
            <div className="flex h-28 items-end gap-1.5">
              {s.bars.map((b, n) => (
                <span key={`${s.id}-${n}`} className="flex-1 rounded-t-[4px] bg-brand-6" style={{ height: `${b}%`, opacity: n === s.bars.length - 1 ? 1 : 0.5 }} />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-body">
              <span className="flex items-center justify-between rounded-item bg-fill px-3 py-2">
                <span className="text-ink-muted">Orders</span>
                <span className="tabular-nums text-ink">{Math.round(s.sales / 46_000)}</span>
              </span>
              <span className="flex items-center justify-between rounded-item bg-fill px-3 py-2">
                <span className="text-ink-muted">To ship</span>
                <span className="tabular-nums text-ink">{Math.round(s.sales / 900_000)}</span>
              </span>
            </div>
          </div>
        ),
      }))}
    />
  );
}

const USES = [
  { id: "cafe", title: "Cafés", line: "Beans by the gram, cups by the hour.", art: "mug" },
  { id: "homeware", title: "Homeware", line: "Breakables tracked from shelf to box.", art: "teapot" },
  { id: "pantry", title: "Pantry", line: "Expiry dates before they bite.", art: "jar" },
  { id: "gifts", title: "Gift shops", line: "Bundles that count as one.", art: "candle" },
  { id: "fashion", title: "Bags and goods", line: "Colours and sizes, one row each.", art: "tote" },
  { id: "deli", title: "Delis", line: "Oils and sauces by the bottle.", art: "bottle" },
];

export function CardRail() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [edge, setEdge] = React.useState({ start: true, end: false });
  const sync = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
  };
  React.useEffect(sync, []);
  const go = (dir: 1 | -1) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    <div className="grid gap-4">
      <div className="flex items-center justify-end gap-1.5">
        <Tooltip content={edge.start ? "At the start" : "Previous"}>
          <span className="inline-flex">
            <Button icon variant="secondary" aria-label="Previous" disabled={edge.start} onClick={() => go(-1)}>
              <ArrowLeft />
            </Button>
          </span>
        </Tooltip>
        <Tooltip content={edge.end ? "At the end" : "Next"}>
          <span className="inline-flex">
            <Button icon variant="secondary" aria-label="Next" disabled={edge.end} onClick={() => go(1)}>
              <ArrowRight />
            </Button>
          </span>
        </Tooltip>
      </div>
      <div
        ref={ref}
        onScroll={sync}
        className="-mr-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 pr-4 [scrollbar-width:none] sm:-mr-6 sm:pr-6 [&::-webkit-scrollbar]:hidden"
      >
        {USES.map((u) => (
          <div key={u.id} className="grid w-[clamp(220px,28vw,320px)] shrink-0 snap-start gap-3 rounded-card bg-surface p-2 shadow-card">
            <ProductArt kind={u.art} className="aspect-[4/5] w-full rounded-item" />
            <div className="grid gap-1 px-2 pb-2">
              <span className="text-title font-semibold text-ink">{u.title}</span>
              <span className="text-body text-ink-muted">{u.line}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DriftingBelt() {
  return (
    <div className="grid gap-[clamp(28px,5dvh,48px)] overflow-hidden rounded-sheet bg-surface py-[clamp(32px,6dvh,64px)] shadow-card">
      <p className="m-0 px-[clamp(20px,4vw,48px)] text-[length:clamp(32px,5vw,64px)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
        Twelve shops closed
        <br />
        <span className="text-ink-muted">while you read this.</span>
      </p>
      <Marquee aria-label="Day sheets from Gudang shops" speed={28} gap={20} fade={96}>
        {["Kemang", "Dago", "Senopati", "Darmo", "Bintaro", "Bekasi"].map((shop, i) => (
          <DaySheet key={shop} shop={shop} stamp={`Closed ${["21:14", "21:02", "20:58", "21:30", "20:45", "21:11"][i]}`} className={cn("w-[280px] shrink-0 shadow-card", i % 2 ? "rotate-[2deg]" : "rotate-[-2deg]")} />
        ))}
      </Marquee>
    </div>
  );
}

