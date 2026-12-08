import * as React from "react";
import { cn, formatNumber, prefersReducedMotion } from "@/lib/ad";
import { Button } from "@/components/ui/button";
import { CheckboxField } from "@/components/ui/checkbox";
import { Segmented } from "@/components/ui/segmented";
import { PinnedStory } from "@/components/landing/pinned-story";
import { ScrollHighlight } from "@/components/landing/scroll-highlight";
import { HorizontalTrack } from "@/components/landing/horizontal-track";
import { Marquee } from "@/components/landing/marquee";
import { DASH_ORDERS, MARKS, MockDashboard, ProductArt, ShopMark } from "./parts";

const BEATS = [
  { id: "orders", title: "06:00  Orders land", body: "Last night's orders from four shops, already in one list." },
  { id: "stock", title: "09:00  Stock moves", body: "Every sale takes its item off the right shelf." },
  { id: "money", title: "14:00  Money matches", body: "Cash, QRIS and transfers checked against the till." },
  { id: "close", title: "21:00  The day closes", body: "One sheet per shop. Nobody stays late to count." },
];
const LIT = [3, 2, 0, -1];

export function PinnedStoryDemo({ top = "var(--ideas-top, 0px)", beatLength = "70dvh", height }: { top?: string; beatLength?: string; height?: string }) {
  return (
    <PinnedStory
      top={top}
      beatLength={beatLength}
      height={height}
      label="A day at Gudang"
      beats={BEATS}
      stage={(active, progress) => (
        <div className="w-full max-w-[760px] [container-type:inline-size]">
          <MockDashboard step={LIT[active]} fill={Math.min(1, (active + progress) / (BEATS.length - 1))} />
        </div>
      )}
    />
  );
}

const STATEMENT =
  "Five shops used to mean five notebooks, five cash drawers and one long night every Sunday. Now the counts arrive on their own, the money matches before noon, and the day is closed before dinner.";

export function ScrollHighlightDemo({ unread = 0.25, start = 0.85, end = 0.45, framed }: { unread?: number; start?: number; end?: number; framed?: boolean }) {
  return (
    <div className={cn("grid", framed ? "px-6 pb-[320px] pt-[480px]" : "py-[12dvh]")}>
      <ScrollHighlight text={STATEMENT} accent={["dinner"]} unread={unread} start={start} end={end} className="max-w-[24ch]" />
    </div>
  );
}

const WEEK = [
  { id: "mon", day: "Monday", sales: 9_420_000, peak: "11:00", bars: [20, 34, 52, 61, 48, 40, 36, 44, 30] },
  { id: "tue", day: "Tuesday", sales: 8_960_000, peak: "12:00", bars: [18, 30, 44, 66, 58, 42, 33, 38, 27] },
  { id: "wed", day: "Wednesday", sales: 10_310_000, peak: "13:00", bars: [22, 36, 50, 58, 72, 51, 40, 46, 31] },
  { id: "thu", day: "Thursday", sales: 11_080_000, peak: "17:00", bars: [24, 30, 41, 49, 52, 55, 70, 61, 38] },
  { id: "fri", day: "Friday", sales: 14_720_000, peak: "19:00", bars: [26, 33, 47, 52, 60, 64, 78, 92, 70] },
  { id: "sat", day: "Saturday", sales: 18_240_000, peak: "15:00", bars: [40, 55, 70, 84, 100, 88, 76, 72, 60] },
];

function DayPanel({ d, last }: { d: (typeof WEEK)[number]; last?: boolean }) {
  return (
    <article className={cn("grid h-full min-h-[320px] content-between gap-6 rounded-sheet p-[clamp(20px,3vw,36px)] shadow-card", last ? "bg-brand text-brand-ink" : "bg-surface text-ink")}>
      <div className="flex items-baseline justify-between gap-4">
        <h4 className="m-0 text-[length:clamp(28px,3.6vw,48px)] font-semibold leading-none tracking-[-0.04em]">{d.day}</h4>
        <span className={cn("text-body tabular-nums", last ? "opacity-80" : "text-ink-muted")}>Busiest {d.peak}</span>
      </div>
      <div className="flex h-[38%] min-h-24 items-end gap-1.5">
        {d.bars.map((b, i) => (
          <span key={`${d.id}-${i}`} className={cn("flex-1 rounded-t-[4px]", last ? "bg-brand-ink" : "bg-brand-6")} style={{ height: `${b}%`, opacity: b === Math.max(...d.bars) ? 1 : 0.45 }} />
        ))}
      </div>
      <span className="flex items-baseline gap-1.5 text-[length:clamp(28px,4vw,52px)] font-semibold leading-none tracking-[-0.04em] tabular-nums">
        <span className={cn("text-[0.36em] font-medium tracking-normal", last ? "opacity-80" : "text-ink-muted")}>Rp</span>
        {formatNumber(d.sales)}
      </span>
    </article>
  );
}

export function HorizontalTrackDemo({ hold = 0.12, gap = 16, top = "var(--ideas-top, 0px)", height }: { hold?: number; gap?: number; top?: string; height?: string }) {
  return (
    <HorizontalTrack label="A week at Kemang" top={top} height={height} hold={hold} gap={gap}>
      {WEEK.map((d, i) => (
        <DayPanel key={d.id} d={d} last={i === WEEK.length - 1} />
      ))}
    </HorizontalTrack>
  );
}

export function MarqueeDemo({ speed = 40, gap = 48, fade = 64, reverse = false, pauseOnHover = true }: { speed?: number; gap?: number; fade?: number; reverse?: boolean; pauseOnHover?: boolean }) {
  return (
    <div className="grid gap-[clamp(28px,6dvh,56px)] py-4">
      <Marquee aria-label="Shops on Gudang" speed={speed} gap={gap} fade={fade} reverse={reverse} pauseOnHover={pauseOnHover}>
        {MARKS.map((m) => (
          <ShopMark key={m.id} name={m.name} glyph={m.glyph} />
        ))}
      </Marquee>
      <div className="-mx-2 overflow-hidden py-6">
        <div className="rotate-[-2.5deg] rounded-full bg-brand py-3 text-brand-ink">
          <Marquee aria-label="What Gudang does" speed={speed * 1.4} gap={28} fade={0} reverse={!reverse} pauseOnHover={false}>
            {["Counted", "Matched", "Paid out", "Closed", "Counted", "Matched", "Paid out", "Closed"].map((w, i) => (
              <span key={`${w}-${i}`} className="flex items-center gap-7 whitespace-nowrap text-[clamp(18px,2vw,24px)] font-semibold tracking-[-0.02em]">
                {w}
                <span aria-hidden="true" className="size-2 rounded-full bg-brand-ink opacity-60" />
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}

/** One digit as a column 0–9 in a one-digit window; it rolls to its value. */
function Digit({ d, delay }: { d: number; delay: number }) {
  return (
    <span className="inline-block h-[1em] overflow-hidden align-top leading-none">
      <span className="flex flex-col transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ transform: `translateY(${-d * 10}%)`, transitionDelay: `${delay}ms` }}>
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="h-[1em]">
            {n}
          </span>
        ))}
      </span>
    </span>
  );
}

export function RollingCount() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [value, setValue] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    let seen = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return clearInterval(timer);
      if (!seen) setValue(1284);
      seen = true;
      if (!prefersReducedMotion()) timer = window.setInterval(() => !document.hidden && setValue((v) => v + 1), 3600);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, []);
  const text = formatNumber(value, { minimumIntegerDigits: 4 });
  let digit = 0;
  return (
    <div ref={ref} className="grid items-end gap-8 rounded-sheet bg-surface p-[clamp(20px,5vw,64px)] shadow-card md:grid-cols-[auto_minmax(0,1fr)] md:gap-12">
      <span aria-label={formatNumber(value)} role="img" className="flex text-[length:clamp(72px,15vw,200px)] font-semibold leading-none tracking-[-0.06em] tabular-nums text-ink">
        {[...text].map((c, i) => (c >= "0" && c <= "9" ? <Digit key={`d-${i}`} d={Number(c)} delay={digit++ * 85} /> : <span key={`s-${i}`}>{c}</span>))}
      </span>
      <p className="m-0 max-w-[22ch] pb-[0.4em] text-[length:clamp(20px,2.2vw,28px)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
        shops closed their day on Gudang last night.
      </p>
    </div>
  );
}

const KINDS = [
  { id: "cafe", title: "Cafés", art: "mug", line: "Beans by the gram, cups by the hour." },
  { id: "homeware", title: "Homeware", art: "teapot", line: "Breakables tracked from shelf to box." },
  { id: "pantry", title: "Pantry", art: "jar", line: "Expiry dates before they bite." },
  { id: "gifts", title: "Gift shops", art: "candle", line: "Bundles that count as one." },
  { id: "delis", title: "Delis", art: "bottle", line: "Oils and sauces by the bottle." },
];

export function HoverList() {
  const [on, setOn] = React.useState(KINDS[0].id);
  const [instant, setInstant] = React.useState(false);
  const active = KINDS.find((k) => k.id === on) ?? KINDS[0];
  return (
    <div className="grid items-center gap-6 rounded-sheet bg-surface p-[clamp(16px,4vw,48px)] shadow-card md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:gap-12">
      <ul data-instant={instant || undefined} className="m-0 grid list-none p-0 [&[data-instant]_button]:transition-none">
        {KINDS.map((k) => (
          <li key={k.id}>
            <button
              type="button"
              aria-pressed={k.id === on}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                setInstant(false);
                setOn(k.id);
              }}
              onFocus={() => {
                setInstant(true);
                setOn(k.id);
              }}
              onClick={() => setOn(k.id)}
              className={cn(
                "-mx-3 w-[calc(100%+24px)] rounded-card px-3 py-1 text-left text-[length:clamp(32px,5vw,64px)] font-semibold leading-[1.05] tracking-[-0.045em] outline-none transition-[color] duration-200 ease-out focus-visible:bg-fill",
                k.id === on ? "text-ink" : "text-ink-muted hover:text-ink",
              )}
            >
              {k.title}
            </button>
          </li>
        ))}
      </ul>
      <div className="grid gap-4">
        <div data-instant={instant || undefined} className="relative grid aspect-[4/3] overflow-hidden rounded-card [&[data-instant]>*]:transition-none">
          {KINDS.map((k) => (
            <ProductArt
              key={k.id}
              kind={k.art}
              className={cn("absolute inset-0 transition-[opacity,scale] duration-300 ease-out motion-reduce:transition-none", k.id === on ? "scale-100 opacity-100" : "scale-[0.98] opacity-0")}
            />
          ))}
        </div>
        <p className="m-0 text-title text-ink">{active.line}</p>
      </div>
    </div>
  );
}

const ROLES = [
  { value: "owner", label: "Owner" },
  { value: "cashier", label: "Cashier" },
  { value: "packer", label: "Packer" },
] as const;
type Role = (typeof ROLES)[number]["value"];

function CashierPanel() {
  const cart = DASH_ORDERS.slice(0, 3);
  const total = cart.reduce((s, o) => s + o.amount, 0);
  return (
    <div className="grid w-full max-w-[420px] gap-3 rounded-sheet bg-surface p-3 shadow-dialog">
      <div className="grid gap-1">
        {cart.map((o) => (
          <div key={o.id} className="flex h-12 items-center gap-3 rounded-item bg-fill px-2.5 text-body">
            <ProductArt kind={o.id} className="size-8 shrink-0 rounded-small" />
            <span className="min-w-0 flex-1 truncate text-ink">{o.name}</span>
            <span className="tabular-nums text-ink">{formatNumber(o.amount)}</span>
          </div>
        ))}
      </div>
      <div className="flex items-baseline justify-between px-2">
        <span className="text-body text-ink-muted">Total</span>
        <span className="flex items-baseline gap-1 text-number font-semibold tabular-nums text-ink">
          <span className="text-small font-medium text-ink-muted">Rp</span>
          {formatNumber(total)}
        </span>
      </div>
      <Button variant="primary" className="w-full justify-center">
        Charge Rp {formatNumber(total)}
      </Button>
    </div>
  );
}

function PackerPanel() {
  const [done, setDone] = React.useState<Record<string, boolean>>({ "GD-2290": true });
  return (
    <div className="grid w-full max-w-[420px] gap-1 rounded-sheet bg-surface p-3 shadow-dialog">
      {DASH_ORDERS.slice(0, 4).map((o) => (
        <div key={o.id} className="flex h-12 items-center gap-3 rounded-item px-2.5 text-body odd:bg-fill">
          <CheckboxField label={o.name} checked={!!done[o.id]} onCheckedChange={(v) => setDone((d) => ({ ...d, [o.id]: v === true }))} className="min-w-0 flex-1" />
          <span className="shrink-0 text-ink-muted">{o.shop}</span>
        </div>
      ))}
    </div>
  );
}

export function TabsSwap() {
  const [role, setRole] = React.useState<Role>("owner");
  return (
    <div className="grid justify-items-center gap-6 rounded-sheet bg-fill p-[clamp(16px,4vw,48px)]">
      <Segmented aria-label="Show Gudang for" value={role} onValueChange={setRole} options={ROLES.map((r) => ({ value: r.value, label: r.label }))} />
      <div className="grid h-[clamp(300px,46dvh,420px)] w-full place-items-center [container-type:inline-size]">
        {ROLES.map((r) => (
          <div
            key={r.value}
            aria-hidden={r.value !== role}
            inert={r.value !== role}
            className={cn(
              "col-start-1 row-start-1 grid w-full place-items-center transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
              r.value === role ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-1 opacity-0",
            )}
          >
            {r.value === "owner" ? <MockDashboard compact className="max-w-[560px]" /> : r.value === "cashier" ? <CashierPanel /> : <PackerPanel />}
          </div>
        ))}
      </div>
    </div>
  );
}
