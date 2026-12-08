import type * as React from "react";
import { GiantHeadlineDemo, SceneHeroDemo } from "./heroes";
import { CardFanDemo, CardStackDemo, DealInDemo, StripDemo, TiltDemo } from "./cards";
import { HorizontalTrackDemo, MarqueeDemo, PinnedStoryDemo, ScrollHighlightDemo } from "./scroll";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Values = Record<string, any>;

const SCREEN = "560px";

const LANDING_DEMOS: Record<string, (v: Values) => React.ReactNode> = {
  "scene-hero": (v) => <SceneHeroDemo {...v} height="clamp(480px, 70dvh, 640px)" />,
  "giant-headline": (v) => <GiantHeadlineDemo key={JSON.stringify(v)} {...v} />,
  marquee: (v) => <MarqueeDemo {...v} />,
  "card-stack": (v) => <CardStackDemo {...v} top="0px" tall={false} />,
  "deal-in": (v) => <DealInDemo {...v} />,
  "tilt-card": (v) => <TiltDemo {...v} solo />,
  "card-fan": (v) => <CardFanDemo {...v} />,
  "strip-cards": (v) => <StripDemo {...v} />,
  "pinned-story": () => <PinnedStoryDemo top="0px" height={SCREEN} beatLength="420px" />,
  "scroll-highlight": (v) => <ScrollHighlightDemo {...v} framed />,
  "horizontal-track": (v) => <HorizontalTrackDemo {...v} top="0px" height={SCREEN} />,
};

/** A Landing item on its own page, fed by its sliders. Scroll pieces get a screen of their own to scroll in. */
export function LandingDemo({ name, values }: { name: string; values: Values }) {
  return LANDING_DEMOS[name]?.(values) ?? null;
}
