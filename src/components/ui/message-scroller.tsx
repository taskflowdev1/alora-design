import * as React from "react";
import { ArrowDown } from "react-feather";
import { cn, prefersReducedMotion } from "@/lib/ad";
import { useEdgeFade } from "@/lib/ad-hooks";
import { Button } from "@/components/ui/button";

export interface MessageScrollerProps {
  children: React.ReactNode;
  /** Change this when a message arrives (its count or id): pinned to the bottom, the list follows it. */
  watch?: unknown;
  className?: string;
}

/**
 * A conversation's scroll area: it starts at the latest message, follows new ones while you're at the bottom, and
 * stays put when you've scrolled up to read, showing a "Latest" button instead. Short threads sit at the bottom.
 * The scrollbar gets its own lane past the content's right edge: the scroll box reaches 12 px (at most the card
 * padding) into the parent's padding and pads itself back, so no bar, overlay (macOS) or classic, sits on a message.
 */
export function MessageScroller({ children, watch, className }: MessageScrollerProps) {
  const box = React.useRef<HTMLDivElement>(null);
  const latest = React.useRef<HTMLDivElement>(null);
  const pinned = React.useRef(true);
  const [away, setAway] = React.useState(false);
  useEdgeFade(box);
  const toBottom = (smooth?: boolean) =>
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: smooth && !prefersReducedMotion() ? "smooth" : "instant" });
  React.useLayoutEffect(() => {
    if (pinned.current) toBottom();
    else setAway(true);
  }, [watch]);
  return (
    <div className={cn("relative flex min-h-0 flex-col", className)}>
      <div
        ref={box}
        tabIndex={0}
        role="region"
        aria-label="Messages"
        onScroll={(e) => {
          const el = e.currentTarget;
          const atEnd = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
          pinned.current = atEnd;
          if (atEnd && latest.current?.contains(document.activeElement)) el.focus({ preventScroll: true });
          setAway(!atEnd);
        }}
        className="-me-[min(12px,var(--ad-pad))] flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain rounded-card pe-[min(12px,var(--ad-pad))] focus-visible:bg-fill"
      >
        <div className="mt-auto grid gap-5 py-1">{children}</div>
      </div>
      <div ref={latest} className={cn("pointer-events-none absolute inset-x-0 bottom-2 flex justify-center transition-[opacity,translate,visibility] duration-[220ms] ease-ad", away ? "opacity-100" : "invisible translate-y-1 opacity-0")}>
        <Button size="sm" tabIndex={away ? 0 : -1} className={cn("shadow-raised", away && "pointer-events-auto")} onClick={() => toBottom(true)}>
          <ArrowDown />
          Latest
        </Button>
      </div>
    </div>
  );
}
