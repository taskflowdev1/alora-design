import * as React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Search as SearchIcon } from "react-feather";
import { cn } from "@/lib/ad";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterButton, FilterChecks } from "@/components/ui/filter-button";
import { PageHeader, PageSearch } from "@/components/ui/toolbar";
import { Tooltip } from "@/components/ui/tooltip";
import SITES from "../landing-sites.json";

type Site = (typeof SITES)[number];
type Group = "hero" | "motion" | "colour" | "type";

const LABELS: Record<Group, Record<string, string>> = {
  hero: {
    "giant-type": "Giant type",
    "full-bleed-photo": "Full-bleed photo",
    illustration: "Illustration",
    "product-in-scene": "Product in a scene",
    "minimal-text": "Minimal text",
    "product-ui": "Product UI",
    "3d-webgl": "3D and WebGL",
    collage: "Collage",
    "abstract-graphic": "Abstract graphic",
    "full-bleed-video": "Full-bleed video",
    "split-text-media": "Text beside media",
    "interactive-demo": "Interactive demo",
    "character-mascot": "Mascot",
    "data-viz": "Data viz",
  },
  motion: {
    "reveal-on-scroll": "Reveal on scroll",
    "pinned-storytelling": "Pinned story",
    parallax: "Parallax",
    "scroll-scrub-video": "Scrubbed video",
    "webgl-scene": "WebGL scene",
    marquee: "Marquee",
    "text-highlight-on-scroll": "Text fills in",
    "horizontal-scroll": "Sideways scroll",
    "card-stack": "Card stack",
    counter: "Counter",
    "cursor-effects": "Cursor effects",
    static: "Still",
  },
  colour: { light: "Light", dark: "Dark", mixed: "Light and dark", "color-blocked": "Colour blocks" },
  type: {
    "mono-accent": "Mono accent",
    grotesk: "Grotesk",
    "serif+sans": "Serif and sans",
    "neo-grotesk-tight": "Tight neo-grotesk",
    "serif-display": "Serif display",
    condensed: "Condensed",
    "geometric-sans": "Geometric sans",
    "variable-expressive": "Expressive variable",
    "handwritten-accent": "Handwritten accent",
    system: "System",
  },
};

const GROUPS: { key: Group; label: string }[] = [
  { key: "hero", label: "Hero" },
  { key: "motion", label: "Motion" },
  { key: "colour", label: "Colour" },
  { key: "type", label: "Type" },
];

const label = (g: Group, v: string) => LABELS[g][v] ?? v;

const OPTIONS = Object.fromEntries(
  GROUPS.map(({ key }) => {
    const counts = new Map<string, number>();
    for (const s of SITES) for (const v of s[key]) counts.set(v, (counts.get(v) ?? 0) + 1);
    return [key, [...counts].sort((a, b) => b[1] - a[1]).map(([value]) => ({ value, label: label(key, value) }))];
  }),
) as Record<Group, { value: string; label: string }[]>;

const QUIET_MOTION = new Set(["reveal-on-scroll", "static"]);

/** The tags a card shows: its first hero type, the motion that stands out (reveals are everywhere), its first type style. */
function cardTags(s: Site) {
  const motion = s.motion.find((m) => !QUIET_MOTION.has(m));
  return [label("hero", s.hero[0]), motion && label("motion", motion), s.type[0] && label("type", s.type[0])].filter(Boolean) as string[];
}

const FIRST = 60;
const NO_FILTERS: Record<Group, string[]> = { hero: [], motion: [], colour: [], type: [] };

const media = (s: Site, file: string) => `/sites/${s.domain}/${file}`;

/**
 * The top of /landing: the landing pages from the study that scored 7 or more, best first. Filters by hero, motion,
 * colour and type; a card opens the site's scroll frames and phone shot.
 */
export function LandingSites() {
  const [q, setQ] = React.useState("");
  const [filters, setFilters] = React.useState(NO_FILTERS);
  const [all, setAll] = React.useState(false);
  const [open, setOpen] = React.useState<string | null>(null);
  const count = GROUPS.filter(({ key }) => filters[key].length).length;
  const shown = React.useMemo(() => {
    const words = q.trim().toLowerCase();
    return SITES.filter(
      (s) =>
        (!words || `${s.domain} ${s.name} ${s.signature}`.toLowerCase().includes(words)) &&
        GROUPS.every(({ key }) => !filters[key].length || filters[key].some((v) => (s[key] as string[]).includes(v))),
    );
  }, [q, filters]);
  const narrowed = !!q.trim() || count > 0;
  const list = all || narrowed ? shown : shown.slice(0, FIRST);
  const at = open ? list.findIndex((s) => s.domain === open) : -1;
  return (
    <section aria-label="Landing pages" className="grid gap-[clamp(20px,3dvh,28px)]">
      <PageHeader title="Landing">
        <PageSearch value={q} onValueChange={setQ} placeholder="Search sites" />
        <FilterButton count={count} onClear={() => setFilters(NO_FILTERS)} done={`Show ${shown.length} sites`}>
          {GROUPS.map(({ key, label: name }) => (
            <FilterChecks key={key} label={name} value={filters[key]} onValueChange={(v) => setFilters((f) => ({ ...f, [key]: v }))} options={OPTIONS[key]} />
          ))}
        </FilterButton>
      </PageHeader>
      {list.length ? (
        <ul data-sites className="m-0 grid list-none grid-cols-1 gap-x-5 gap-y-7 p-0 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {list.map((s, i) => (
            <SiteCard key={s.domain} site={s} eager={i < 6} onOpen={() => setOpen(s.domain)} />
          ))}
        </ul>
      ) : (
        <EmptyState icon={SearchIcon} title="No sites match" />
      )}
      {!all && !narrowed && shown.length > FIRST && (
        <div className="flex justify-center">
          <Button onClick={() => setAll(true)}>Show all {shown.length}</Button>
        </div>
      )}
      <SiteDialog site={at >= 0 ? list[at] : undefined} onClose={() => setOpen(null)} onStep={(d) => at >= 0 && setOpen(list[(at + d + list.length) % list.length].domain)} />
    </section>
  );
}

function SiteCard({ site: s, eager, onOpen }: { site: Site; eager?: boolean; onOpen: () => void }) {
  return (
    <li data-site={s.domain} className="relative grid min-w-0 gap-3">
      <button
        type="button"
        onClick={onOpen}
        aria-label={s.domain}
        className="relative block aspect-[8/5] cursor-pointer overflow-hidden rounded-card bg-fill shadow-card outline-none ad-press after:pointer-events-none after:absolute after:inset-0 after:content-[''] focus-visible:after:bg-fill-strong"
      >
        <img src={media(s, "hero.webp")} alt="" width={720} height={450} loading={eager ? "eager" : "lazy"} decoding="async" draggable={false} className="size-full object-cover object-top" />
      </button>
      <div className="grid min-w-0 gap-1.5 px-0.5">
        <div className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" onClick={onOpen} className="min-w-0 cursor-pointer truncate text-title font-semibold tracking-[-0.01em] text-ink hover:text-ink-muted">
            {s.domain}
          </span>
          <Tooltip content="Open the live site">
            <a
              href={s.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open ${s.domain}`}
              className="relative -my-1 ml-auto grid size-7 shrink-0 place-items-center rounded-control text-ink-muted outline-none ad-press after:absolute after:-inset-0.5 hover:bg-fill hover:text-ink focus-visible:bg-fill"
            >
              <ArrowUpRight size={16} />
            </a>
          </Tooltip>
        </div>
        <ul aria-label="Tags" className="m-0 flex list-none flex-wrap gap-1 p-0">
          {cardTags(s).map((t) => (
            <li key={t} className="whitespace-nowrap rounded-full bg-fill px-bubble-sm py-0.5 text-small text-ink-muted">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

function SiteDialog({ site: s, onClose, onStep }: { site?: Site; onClose: () => void; onStep: (d: 1 | -1) => void }) {
  const body = React.useRef<HTMLDivElement>(null);
  const last = React.useRef(s);
  if (s) last.current = s;
  const v = s ?? last.current;
  const step = React.useRef(onStep);
  React.useEffect(() => {
    step.current = onStep;
  });
  const domain = s?.domain;
  React.useEffect(() => {
    if (domain) body.current?.scrollTo({ top: 0 });
  }, [domain]);
  const isOpen = !!s;
  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "ArrowRight") step.current(1);
      if (e.key === "ArrowLeft") step.current(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [isOpen]);
  if (!v) return null;
  const frames = Array.from({ length: v.frames }, (_, i) => `f${i + 1}.webp`);
  return (
    <Dialog
      open={!!s}
      onOpenChange={(o) => !o && onClose()}
      title={<span className="block max-w-[calc(100vw-128px)] truncate">{v.domain}</span>}
      className="max-h-[calc(100dvh-32px)] w-[min(1180px,calc(100vw-32px))] grid-rows-[auto_minmax(0,1fr)_auto]"
      footer={
        <>
          <Tooltip content="Previous site">
            <Button icon variant="ghost" aria-label="Previous site" onClick={() => onStep(-1)} className="mr-auto">
              <ArrowLeft />
            </Button>
          </Tooltip>
          <Tooltip content="Next site">
            <Button icon variant="ghost" aria-label="Next site" onClick={() => onStep(1)}>
              <ArrowRight />
            </Button>
          </Tooltip>
          <Button asChild variant="primary">
            <a href={v.url} target="_blank" rel="noreferrer noopener">
              Open site
              <ArrowUpRight />
            </a>
          </Button>
        </>
      }
    >
      <div ref={body} data-site-frames className="-mx-pad min-h-0 overflow-y-auto overscroll-contain px-pad">
        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(180px,240px)]">
          <div className="grid gap-3">
            {["hero.webp", ...frames].map((f, i) => (
              <img
                key={`${v.domain}-${f}`}
                src={media(v, i ? f : "hero.webp")}
                alt={i ? `${v.domain}, scroll frame ${i}` : `${v.domain}: ${v.signature}`}
                width={i ? 1040 : 720}
                height={i ? 650 : 450}
                decoding="async"
                className="w-full rounded-card bg-fill shadow-card"
              />
            ))}
          </div>
          {v.mobile > 0 && (
            <img
              key={`${v.domain}-m`}
              src={media(v, "m.webp")}
              alt={`${v.domain} on a phone`}
              width={420}
              height={v.mobile}
              decoding="async"
              className={cn("w-full rounded-card bg-fill shadow-card md:sticky md:top-0", "max-md:mx-auto max-md:max-w-[240px]")}
            />
          )}
        </div>
      </div>
    </Dialog>
  );
}
