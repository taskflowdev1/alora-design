import { Chapter, Idea } from "./landing-ideas/parts";
import { GiantHeadlineDemo, InlineObjectsHeadline, ProofRising, SceneHeroDemo, WordmarkBleed } from "./landing-ideas/heroes";
import { CardFanDemo, CardRail, CardStackDemo, DealInDemo, DriftingBelt, StripDemo, TiltDemo } from "./landing-ideas/cards";
import { HorizontalTrackDemo, HoverList, MarqueeDemo, PinnedStoryDemo, RollingCount, ScrollHighlightDemo, TabsSwap } from "./landing-ideas/scroll";
import { ClosingWordmark, ColourSystems, TypePairings } from "./landing-ideas/systems";
import { LandingSites } from "./landing-ideas/sites";

const R = {
  wordmark: {
    when: "The name is short and worth looking at huge. Almost nothing else above the fold, one real object overlapping the letters.",
    wrong: "A default sans name stretched full width with a glow, or buttons and badges crowding the word so the scale is lost.",
  },
  inline: {
    when: "The product is made of nouns (shops, times, people). One to three inline objects that finish the sentence's meaning.",
    wrong: "Decorative faces or stock photos dropped between words, or more than three objects in one line.",
  },
  proof: {
    when: "The output is a thing (a sheet, a receipt, a phone screen). A dare of a headline, the object rising from the fold.",
    wrong: "A generic dashboard under a glow in the same spot: that's the template, not the pattern.",
  },
  tumble: {
    when: "You have three to five big steps, each a moment. Big numerals, real UI on each card, scrubbed by scroll so the reader sets the pace.",
    wrong: "Random tilts on a long list until it feels like a broken carousel, or small text that tips away before it's read.",
  },
  rail: {
    when: "You have five or more peers (use cases, templates) where people should sense there's more without a grid. The cut card is the cue.",
    wrong: "Exactly three cards that fit the box, dots and autoplay: a static grid hiding content.",
  },
  belt: {
    when: "The outputs are the proof (sheets, slides, photos). Six or more distinct cards, drifting slowly at 24–34 px a second.",
    wrong: "Generic screenshots racing past at logo speed, or stock photos that have nothing to do with the product.",
  },
  rolling: {
    when: "One number carries the argument and is really measured or live. One number per screen, paired with one line.",
    wrong: "A row of 99.9% / 10k+ / 24/7 counters ticking up for nothing, replaying every time you scroll past.",
  },
  hoverList: {
    when: "You have a list of names with one picture each: kinds of shop, clients, a team. Five to ten big rows.",
    wrong: "A picture that follows the cursor and covers the list, or twenty rows where the target is hard to find.",
  },
  tabs: {
    when: "The product has three to five roles or modes that each have a real screen. One to three words per tab, right on the demo.",
    wrong: "Tabs swapping near-identical screenshots, or auto-advancing faster than anyone can read.",
  },
  colour: {
    when: "The page needs a palette: one system, black, white and one accent with its shades. A flood or a dark chapter only once, on purpose.",
    wrong: "Beige plus a random second and third accent, or the accent leaking onto icons, badges and backgrounds until it stops meaning click.",
  },
  type: {
    when: "The page needs a voice: one sans family, set tight and big. A second voice (serif or mono) only when it's the concept's signature and approved.",
    wrong: "Italic accent words, a serif headline with no reason, default type at loose tracking, or three faces fighting.",
  },
  closing: {
    when: "The page ends: echo the hero's promise word for word and let the wordmark sit huge and quiet at the bottom.",
    wrong: "A new slogan at the end, a link farm, or a wordmark with a gradient and glow.",
  },
};

/**
 * /landing: first the best landing pages from the study as a filterable grid, then the most borrowable patterns,
 * rebuilt with our own brand (Gudang), the Dafoe portraits and our tokens. One pattern per screen, lettered for
 * critique; the reusable ones install like /ai and /backgrounds.
 */
export function LandingIdeasPage() {
  return (
    <main className="mx-auto w-full max-w-[1280px] px-4 pb-16 pt-2 [--ideas-top:12px] sm:px-6 md:[--ideas-top:116px] lg:[--ideas-top:76px]">
      <LandingSites />
      <Chapter id="heroes" title="Heroes">
        <Idea letter="A" title="Product in a scene" item="scene-hero">
          <SceneHeroDemo />
        </Idea>
        <Idea letter="B" title="Giant statement" item="giant-headline">
          <GiantHeadlineDemo />
        </Idea>
        <Idea letter="C" title="Wordmark edge to edge" recipe={R.wordmark}>
          <WordmarkBleed />
        </Idea>
        <Idea letter="D" title="Things inside the headline" recipe={R.inline}>
          <InlineObjectsHeadline />
        </Idea>
        <Idea letter="E" title="Proof rising from the fold" recipe={R.proof}>
          <ProofRising />
        </Idea>
      </Chapter>
      <Chapter id="cards" title="Cards">
        <Idea letter="F" title="Sticky card stack" item="card-stack">
          <CardStackDemo />
        </Idea>
        <Idea letter="G" title="Covered card tumbles back" recipe={R.tumble}>
          <CardStackDemo mode="tumble" />
        </Idea>
        <Idea letter="H" title="Dealt in with a stagger" item="deal-in">
          <DealInDemo />
        </Idea>
        <Idea letter="I" title="Lift and tilt" item="tilt-card">
          <TiltDemo />
        </Idea>
        <Idea letter="J" title="Fanned hand of cards" item="card-fan">
          <CardFanDemo />
        </Idea>
        <Idea letter="K" title="Strips that open" item="strip-cards">
          <StripDemo />
        </Idea>
        <Idea letter="L" title="Rail cut off at the edge" recipe={R.rail}>
          <CardRail />
        </Idea>
        <Idea letter="M" title="Cards on a drifting belt" recipe={R.belt}>
          <DriftingBelt />
        </Idea>
      </Chapter>
      <Chapter id="scroll" title="Scroll">
        <Idea letter="N" title="Pinned story" item="pinned-story">
          <PinnedStoryDemo />
        </Idea>
        <Idea letter="O" title="Text that fills as you read" item="scroll-highlight">
          <ScrollHighlightDemo />
        </Idea>
        <Idea letter="P" title="Sideways while you scroll down" item="horizontal-track">
          <HorizontalTrackDemo />
        </Idea>
        <Idea letter="Q" title="Marquee" item="marquee">
          <MarqueeDemo />
        </Idea>
        <Idea letter="R" title="One number, rolling" recipe={R.rolling}>
          <RollingCount />
        </Idea>
        <Idea letter="S" title="Big list, swapping picture" recipe={R.hoverList}>
          <HoverList />
        </Idea>
        <Idea letter="T" title="Tabs that swap a live demo" recipe={R.tabs}>
          <TabsSwap />
        </Idea>
      </Chapter>
      <Chapter id="colour" title="Colour">
        <Idea letter="U" title="Colour systems" recipe={R.colour}>
          <ColourSystems />
        </Idea>
      </Chapter>
      <Chapter id="type" title="Type">
        <Idea letter="V" title="Type pairings" recipe={R.type}>
          <TypePairings />
        </Idea>
      </Chapter>
      <Chapter id="closing" title="Closing">
        <Idea letter="W" title="Echo the promise, wordmark last" recipe={R.closing}>
          <ClosingWordmark />
        </Idea>
      </Chapter>
    </main>
  );
}
