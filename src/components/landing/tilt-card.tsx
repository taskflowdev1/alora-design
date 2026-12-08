import * as React from "react";
import { cn } from "@/lib/ad";

export interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** lift: rises a few px on hover (any clickable card). tilt: also leans toward the pointer (cards that are objects). */
  effect?: "lift" | "tilt";
  /** Hover rise, in px. */
  lift?: number;
  /** tilt: the largest lean, in degrees. */
  tilt?: number;
  /** tilt: a soft light that follows the pointer across the face. */
  glare?: boolean;
}

const CSS = `
.ad-tilt { --ad-tilt-x: 0deg; --ad-tilt-y: 0deg; --ad-tilt-lift: 0px; transform: perspective(700px) translateY(var(--ad-tilt-lift)) rotateX(var(--ad-tilt-x)) rotateY(var(--ad-tilt-y)); transition: transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1), box-shadow 260ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.ad-tilt[data-tracking] { transition: transform 80ms linear, box-shadow 260ms cubic-bezier(0.2, 0.8, 0.2, 1); }
@media (hover: hover) and (pointer: fine) { .ad-tilt:hover { --ad-tilt-lift: calc(var(--ad-tilt-up, 4px) * -1); box-shadow: var(--ad-shadow-raised); } }
.ad-tilt:active { scale: 0.98; transition: transform 260ms cubic-bezier(0.2, 0.8, 0.2, 1), scale 150ms ease-out; }
.ad-tilt-glare { opacity: 0; transition: opacity 260ms ease-out; background: radial-gradient(50% 50% at var(--ad-tilt-gx, 50%) var(--ad-tilt-gy, 50%), color-mix(in oklab, white 34%, transparent), transparent 70%); mix-blend-mode: soft-light; }
.ad-tilt[data-tracking] .ad-tilt-glare { opacity: 1; }
@media (prefers-reduced-motion: reduce) { .ad-tilt, .ad-tilt[data-tracking] { transform: none; transition: box-shadow 200ms ease-out; } .ad-tilt:active { scale: none; } .ad-tilt-glare { display: none; } }`;

/**
 * A card that answers the pointer: it lifts a few px on hover and shrinks a touch while pressed; with
 * `effect="tilt"` it also leans toward the pointer in 3D with a soft glare, easing back when the pointer leaves.
 * Tilt only for cards that are objects (a membership card, a product, a specimen), never text-heavy ones. Touch
 * gets the press only; reduced motion keeps it flat.
 */
export function TiltCard({ effect = "lift", lift = 4, tilt = 8, glare = true, className, style, children, onPointerMove, onPointerLeave, ...props }: TiltCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const frame = React.useRef(0);
  React.useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    const el = ref.current;
    if (effect !== "tilt" || !el || e.pointerType !== "mouse") return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const b = el.getBoundingClientRect();
      const x = (clientX - b.left) / b.width;
      const y = (clientY - b.top) / b.height;
      el.setAttribute("data-tracking", "");
      el.style.setProperty("--ad-tilt-x", `${((0.5 - y) * tilt).toFixed(2)}deg`);
      el.style.setProperty("--ad-tilt-y", `${((x - 0.5) * tilt * 1.4).toFixed(2)}deg`);
      el.style.setProperty("--ad-tilt-gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--ad-tilt-gy", `${(y * 100).toFixed(1)}%`);
    });
  };
  const leave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    const el = ref.current;
    cancelAnimationFrame(frame.current);
    if (!el) return;
    el.removeAttribute("data-tracking");
    el.style.setProperty("--ad-tilt-x", "0deg");
    el.style.setProperty("--ad-tilt-y", "0deg");
  };
  return (
    <div
      ref={ref}
      className={cn("ad-tilt relative isolate", className)}
      style={{ "--ad-tilt-up": `${lift}px`, ...style } as React.CSSProperties}
      onPointerMove={move}
      onPointerLeave={leave}
      {...props}
    >
      <style href="ad-tilt-card" precedence="default">
        {CSS}
      </style>
      {children}
      {effect === "tilt" && glare && <div aria-hidden="true" className="ad-tilt-glare pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />}
    </div>
  );
}
