import type { Item } from "./registry";

const landing = (item: Omit<Item, "group" | "dir">): Item => ({ group: "Landing", dir: "landing", ...item });

export const ITEMS: Item[] = [
  landing({
    name: "scene-hero",
    title: "Scene hero",
    files: ["scene-hero.tsx"],
    export: "SceneHero",
    kind: "Heroes",
    stage: "bleed",
    recipe: {
      when: "The product is abstract (books, stock, ops) and needs a mood. One place, one window, a headline of five words or fewer.",
      wrong: "Glass cards floating on the scene instead of the real app sitting in it, or a busy sky that fights the headline.",
    },
    params: [
      { key: "title", label: "Headline", type: "text", default: "Close the day before dinner." },
      { key: "time", label: "Time", type: "select", options: ["day", "dusk"], default: "day" },
      { key: "rise", label: "Rise on scroll", type: "range", min: 0, max: 160, default: 72, unit: "px" },
      { key: "horizon", label: "Window top", type: "range", min: 0.4, max: 0.72, step: 0.01, default: 0.56 },
      { key: "mist", label: "Mist", type: "toggle", default: true },
      { key: "photo", label: "Photo instead of ridges", type: "toggle", default: true },
    ],
    usage: `import { SceneHero } from "@/components/ui/scene-hero";

<SceneHero
  title="Close the day before dinner."
  image="/photos/your-place.webp"
  actions={<><Button variant="primary">Try it</Button><Button>Watch a day</Button></>}
>
  <YourAppWindow />
</SceneHero>`,
  }),
  landing({
    name: "giant-headline",
    title: "Giant headline",
    files: ["giant-headline.tsx"],
    export: "GiantHeadline",
    kind: "Heroes",
    stage: "inline",
    recipe: {
      when: "The copy is sharp and the product is hard to picture. A sentence with a turn, two to four short lines.",
      wrong: "A generic claim set huge, or an eyebrow, a subtitle and small print crowding around it so the scale stops working.",
    },
    params: [
      { key: "lines", label: "Lines (this page splits them at /)", type: "text", default: "Stock moves. / Your numbers / move with it." },
      { key: "mutedFrom", label: "Grey from line", type: "range", min: 0, max: 4, default: 1 },
      { key: "stagger", label: "Stagger", type: "range", min: 40, max: 200, default: 85, unit: "ms" },
      { key: "duration", label: "Rise", type: "range", min: 300, max: 1400, step: 50, default: 900, unit: "ms" },
    ],
    usage: `import { GiantHeadline } from "@/components/ui/giant-headline";

<GiantHeadline as="h1" lines={["Stock moves.", "Your numbers", "move with it."]} mutedFrom={1} />`,
  }),
  landing({
    name: "marquee",
    title: "Marquee",
    files: ["marquee.tsx"],
    export: "Marquee",
    kind: "Scroll",
    stage: "inline",
    recipe: {
      when: "The band has something to say, or there really are many items (sources, partners, example outputs). One per page.",
      wrong: "A fast grey logo ticker under the hero as the only proof, or three marquees on one page.",
    },
    params: [
      { key: "speed", label: "Speed", type: "range", min: 10, max: 120, default: 40, unit: "px/s" },
      { key: "gap", label: "Gap", type: "range", min: 16, max: 96, default: 48, unit: "px" },
      { key: "fade", label: "Edge fade", type: "range", min: 0, max: 160, default: 64, unit: "px" },
      { key: "reverse", label: "Reverse", type: "toggle", default: false },
      { key: "pauseOnHover", label: "Pause on hover", type: "toggle", default: true },
    ],
    usage: `import { Marquee } from "@/components/ui/marquee";

<Marquee aria-label="Shops on Gudang" speed={40}>
  {shops.map((s) => <ShopMark key={s.id} {...s} />)}
</Marquee>`,
  }),
  landing({
    name: "card-stack",
    title: "Card stack",
    files: ["card-stack.tsx"],
    export: "CardStack",
    kind: "Cards",
    stage: "scroll",
    recipe: {
      when: "You have three to six steps or offers where order matters and each deserves a screen. Give every card real content and its own shade.",
      wrong: "Short identical cards, so nothing visibly stacks, or seven-plus cards that trap the reader for ten screens.",
    },
    params: [
      { key: "mode", label: "Covered card", type: "select", options: ["stack", "tumble"], default: "stack" },
      { key: "step", label: "Peek", type: "range", min: 0, max: 32, default: 16, unit: "px" },
      { key: "depth", label: "Shrink", type: "range", min: 0, max: 0.15, step: 0.01, default: 0.05 },
    ],
    usage: `import { CardStack } from "@/components/ui/card-stack";

<CardStack top="72px" step={16}>
  {steps.map((s) => <StepCard key={s.id} {...s} className="min-h-[70dvh]" />)}
</CardStack>`,
  }),
  landing({
    name: "deal-in",
    title: "Deal in",
    files: ["deal-in.tsx"],
    export: "DealIn",
    kind: "Cards",
    stage: "inline",
    recipe: {
      when: "A grid is worth reading card by card: products, features with real UI, reviews. Keep it to the one group that matters.",
      wrong: "Every block on the page fading up the same way, or a slow stagger that leaves the last card arriving seconds late.",
    },
    params: [
      { key: "stagger", label: "Stagger", type: "range", min: 40, max: 200, default: 85, unit: "ms" },
      { key: "rise", label: "Rise", type: "range", min: 0, max: 48, default: 16, unit: "px" },
      { key: "duration", label: "Duration", type: "range", min: 200, max: 1200, step: 50, default: 500, unit: "ms" },
      { key: "tip", label: "Tip up in 3D", type: "toggle", default: false },
    ],
    usage: `import { DealIn } from "@/components/ui/deal-in";

<DealIn className="grid grid-cols-3 gap-4">
  {products.map((p) => <ProductCard key={p.id} {...p} />)}
</DealIn>`,
  }),
  landing({
    name: "tilt-card",
    title: "Tilt card",
    files: ["tilt-card.tsx"],
    export: "TiltCard",
    kind: "Cards",
    stage: "inline",
    recipe: {
      when: "A card is clickable (lift), or is an object such as a membership card, a product or a specimen (tilt).",
      wrong: "Tilting text-heavy cards, a big lift with a shadow bloom, or hover motion on cards you can't click.",
    },
    params: [
      { key: "effect", label: "Effect", type: "select", options: ["tilt", "lift"], default: "tilt" },
      { key: "lift", label: "Lift", type: "range", min: 0, max: 8, default: 4, unit: "px" },
      { key: "tilt", label: "Lean", type: "range", min: 0, max: 20, default: 8, unit: "°" },
      { key: "glare", label: "Glare", type: "toggle", default: true },
    ],
    usage: `import { TiltCard } from "@/components/ui/tilt-card";

<TiltCard effect="tilt" className="rounded-card bg-surface shadow-card">
  <MemberCard />
</TiltCard>`,
  }),
  landing({
    name: "card-fan",
    title: "Card fan",
    files: ["card-fan.tsx"],
    export: "CardFan",
    kind: "Cards",
    stage: "inline",
    recipe: {
      when: "You are showing a collection of distinct, real things (templates, documents, a team). Three to seven cards with something on each.",
      wrong: "Blank tilted rectangles as decoration, the same picture on every card, or angles so steep the text can't be read.",
    },
    params: [
      { key: "spread", label: "Spread", type: "range", min: 2, max: 16, default: 10, unit: "°" },
      { key: "pivot", label: "Arc", type: "range", min: 400, max: 2000, step: 50, default: 1100, unit: "px" },
    ],
    usage: `import { CardFan } from "@/components/ui/card-fan";

<CardFan cardWidth={200} cardHeight={260}>
  {templates.map((t) => <TemplateCard key={t.id} {...t} />)}
</CardFan>`,
  }),
  landing({
    name: "strip-cards",
    title: "Strip cards",
    files: ["strip-cards.tsx"],
    export: "StripCards",
    kind: "Cards",
    stage: "inline",
    recipe: {
      when: "You have four to eight categories that each need one picture, and no room for a grid.",
      wrong: "Strips with no readable label, so people hover blind, or strips that open by themselves while someone reads.",
    },
    params: [{ key: "height", label: "Height", type: "range", min: 260, max: 520, default: 380, unit: "px" }],
    usage: `import { StripCards } from "@/components/ui/strip-cards";

<StripCards aria-label="Shops" items={shops.map((s) => ({ id: s.id, title: s.name, content: <ShopSummary {...s} /> }))} />`,
  }),
  landing({
    name: "pinned-story",
    title: "Pinned story",
    files: ["pinned-story.tsx"],
    export: "PinnedStory",
    kind: "Scroll",
    stage: "scroll",
    recipe: {
      when: "You are telling a process or a day in the life with one strong stage (the app, an object) and three to six beats of one line each.",
      wrong: "Pinning a screenshot that never changes while paragraphs scroll by, or more than a screen of scrolling per beat.",
    },
    usage: `import { PinnedStory } from "@/components/ui/pinned-story";

<PinnedStory
  top="72px"
  beats={[{ id: "open", title: "06:00 Orders land" }, { id: "close", title: "21:00 The day closes" }]}
  stage={(active, progress) => <AppWindow step={active} progress={progress} />}
/>`,
  }),
  landing({
    name: "scroll-highlight",
    title: "Scroll highlight",
    files: ["scroll-highlight.tsx"],
    export: "ScrollHighlight",
    kind: "Scroll",
    stage: "scroll",
    recipe: {
      when: "You have one sharp statement of 25–60 words for after the hero, and the copy is genuinely good.",
      wrong: "Long generic copy, unread words so faint a still screenshot is blank, or the only idea on an otherwise template page.",
    },
    params: [
      { key: "unread", label: "Unread", type: "range", min: 0.1, max: 0.6, step: 0.01, default: 0.25 },
      { key: "start", label: "Starts at", type: "range", min: 0.5, max: 1, step: 0.01, default: 0.85 },
      { key: "end", label: "Ends at", type: "range", min: 0.1, max: 0.7, step: 0.01, default: 0.45 },
    ],
    usage: `import { ScrollHighlight } from "@/components/ui/scroll-highlight";

<ScrollHighlight accent={["dinner"]} text="Five shops used to mean five notebooks…" />`,
  }),
  landing({
    name: "horizontal-track",
    title: "Horizontal track",
    files: ["horizontal-track.tsx"],
    export: "HorizontalTrack",
    kind: "Scroll",
    stage: "scroll",
    recipe: {
      when: "The content is naturally sideways: a timeline, a week, a line-up. Four to six panels, the next one peeking in.",
      wrong: "A sideways strip of ordinary feature cards just because, or a track so long people scroll five screens for three cards.",
    },
    params: [
      { key: "hold", label: "Hold", type: "range", min: 0, max: 0.3, step: 0.01, default: 0.12 },
      { key: "gap", label: "Gap", type: "range", min: 8, max: 48, default: 16, unit: "px" },
    ],
    usage: `import { HorizontalTrack } from "@/components/ui/horizontal-track";

<HorizontalTrack top="72px" label="A week">
  {days.map((d) => <DayPanel key={d.id} {...d} />)}
</HorizontalTrack>`,
  }),
];
