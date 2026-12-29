import * as React from "react";
import { cn } from "@/lib/ad";

export interface StripItem {
  id: string;
  /** Read sideways on the closed strip and as the open card's title. */
  title: string;
  /** What the open card shows: a picture, a number, a short list. */
  content: React.ReactNode;
}

export interface StripCardsProps {
  items: StripItem[];
  /** The id open at first. */
  defaultOpen?: string;
  /** The row's height, in px. */
  height?: number;
  "aria-label"?: string;
  className?: string;
}

const CSS = `
.ad-strip { flex: 0 0 64px; transition: flex-grow 300ms cubic-bezier(0.19, 1, 0.22, 1), flex-basis 300ms cubic-bezier(0.19, 1, 0.22, 1), background-color 200ms ease-out; }
.ad-strip[data-open] { flex: 6 1 0; }
.ad-strip-label { writing-mode: vertical-rl; rotate: 180deg; transition: opacity 150ms ease-out; }
.ad-strip[data-open] .ad-strip-label { opacity: 0; }
.ad-strip:has(.ad-strip-label:focus-visible) { background-color: var(--ad-fill-strong); transition-duration: 0ms; }
.ad-strip-body { opacity: 0; transition: opacity 200ms ease-out; }
.ad-strip[data-open] .ad-strip-body { opacity: 1; transition-delay: 120ms; }
@media (max-width: 639px) {
  .ad-strips { flex-direction: column; height: auto !important; }
  .ad-strip, .ad-strip[data-open] { flex: none; display: grid; grid-template-rows: auto 0fr; transition: grid-template-rows 300ms cubic-bezier(0.19, 1, 0.22, 1), background-color 200ms ease-out; }
  .ad-strip[data-open] { grid-template-rows: auto 1fr; }
  .ad-strip-label { writing-mode: horizontal-tb; rotate: none; }
  .ad-strip[data-open] .ad-strip-label { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .ad-strip, .ad-strip[data-open], .ad-strip-body, .ad-strip-label { transition: none; } }`;

/**
 * A row of tall cards where all but one are folded into slim strips with their title read sideways. Pointing at a
 * strip (or clicking, tapping, or moving focus to it) opens it into the wide card. For four to eight categories that
 * each need one picture. On a phone it becomes a vertical accordion.
 */
export function StripCards({ items, defaultOpen, height = 380, className, ...aria }: StripCardsProps) {
  const [open, setOpen] = React.useState(defaultOpen ?? items[0]?.id);
  const fine = React.useRef(false);
  React.useEffect(() => {
    fine.current = window.matchMedia?.("(hover: hover) and (pointer: fine) and (min-width: 640px)").matches ?? false;
  }, []);
  return (
    <div role="group" aria-label={aria["aria-label"]} className={cn("ad-strips flex w-full gap-2", className)} style={{ height }}>
      <style href="ad-strip-cards" precedence="default">
        {CSS}
      </style>
      {items.map((item) => {
        const on = item.id === open;
        return (
          <div
            key={item.id}
            data-open={on || undefined}
            onPointerEnter={() => fine.current && setOpen(item.id)}
            className={cn("ad-strip relative min-w-0 overflow-hidden rounded-card", on ? "bg-surface shadow-card" : "bg-fill hover:bg-fill-strong")}
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(item.id)}
              onFocus={() => setOpen(item.id)}
              className={cn(
                "ad-strip-label flex w-full items-center justify-between rounded-[inherit] px-5 py-5 text-left text-title font-semibold text-ink outline-none",
                "sm:absolute sm:inset-0 sm:px-0 sm:py-6",
                on ? "sm:pointer-events-none" : "sm:z-10",
              )}
            >
              <span className="truncate">{item.title}</span>
            </button>
            <div inert={!on} aria-hidden={!on || undefined} className="ad-strip-body min-h-0 overflow-hidden sm:absolute sm:inset-0">
              <div className="grid h-full content-start gap-4 p-5 sm:min-w-[320px] sm:p-6">
                <h3 aria-hidden="true" className="m-0 hidden text-heading font-semibold text-ink sm:block">
                  {item.title}
                </h3>
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
