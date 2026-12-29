import * as React from "react";
import { cn } from "@/lib/ad";

export interface SceneHeroProps {
  /** The headline, set big in the sky. */
  title: React.ReactNode;
  /** Buttons under the headline. */
  actions?: React.ReactNode;
  /** The product: a real app window, rising out of the valley and cropped by the bottom edge. */
  children?: React.ReactNode;
  /** Day is a pale sky with dark type; dusk a deep sky with light type. Both are drawn in shades of the accent. */
  time?: "day" | "dusk";
  /** How far the window climbs while the hero scrolls away, in px. 0 keeps it still. */
  rise?: number;
  /** Where the window's top edge sits, as a share of the hero's height. */
  horizon?: number;
  /** Mist drifts slowly across the valley. */
  mist?: boolean;
  /** A photo for the place instead of the drawn ridges: it fills the hero, drifts on scroll and fades to the sky behind the headline. */
  image?: string;
  /** Which part of the photo stays in view when it is cropped (CSS object-position). */
  imagePosition?: string;
  /** The hero's height (CSS length). */
  height?: string;
  /** The headline's element. */
  as?: "h1" | "h2";
  className?: string;
}

const W = 1600;
const H = 900;

function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Pt = [number, number];

function heights(seed: number, n: number, base: number, amp: number, valley: number) {
  const r = random(seed);
  return Array.from({ length: n + 1 }, (_, i): Pt => {
    const x = (i * W) / n;
    const edge = Math.abs(x / W - 0.5) * 2;
    const lift = 1 - valley + valley * edge ** 1.6;
    return [x, base - amp * lift * (0.45 + 0.55 * r())];
  });
}

function smooth(pts: Pt[]) {
  let d = `M0 ${H} L0 ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const [p1, p2] = [pts[i], pts[i + 1]];
    const p3 = pts[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d} L${W} ${H} Z`;
}

function at(pts: Pt[], x: number) {
  const i = Math.min(pts.length - 2, Math.max(0, Math.floor((x / W) * (pts.length - 1))));
  const [a, b] = [pts[i], pts[i + 1]];
  return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]);
}

function pines(seed: number, pts: Pt[]) {
  const r = random(seed);
  let d = "";
  for (let x = -10; x < W + 10; x += 9 + r() * 16) {
    const edge = Math.abs(x / W - 0.5) * 2;
    if (edge < 0.42 && r() > 0.12) continue;
    const h = (26 + r() * 54) * (0.55 + edge * 0.7);
    const w = h * (0.28 + r() * 0.08);
    const y = at(pts, Math.min(W, Math.max(0, x))) + 6;
    d += `M${(x - w / 2).toFixed(1)} ${y.toFixed(1)} L${x.toFixed(1)} ${(y - h).toFixed(1)} L${(x + w / 2).toFixed(1)} ${y.toFixed(1)} Z`;
  }
  return d;
}

const FAR = heights(11, 7, 610, 250, 0.2);
const MID = heights(29, 9, 700, 190, 0.45);
const NEAR = heights(53, 12, 905, 260, 0.92);
const PATHS = { far: smooth(FAR), mid: smooth(MID), near: smooth(NEAR), pines: pines(71, NEAR) };

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const CSS = `
.ad-scene { container-type: inline-size; --ad-scene-p: 0; }
.ad-scene[data-time="day"] {
  --ad-scene-sky: color-mix(in oklab, var(--ad-brand) 46%, white);
  --ad-scene-low: color-mix(in oklab, var(--ad-brand) 10%, white);
  --ad-scene-glow: color-mix(in oklab, var(--ad-brand) 4%, white);
  --ad-scene-far: color-mix(in oklab, color-mix(in oklab, var(--ad-brand) 30%, white) 92%, black);
  --ad-scene-mid: color-mix(in oklab, color-mix(in oklab, var(--ad-brand) 55%, white) 80%, black);
  --ad-scene-near: color-mix(in oklab, var(--ad-brand) 42%, black);
  --ad-scene-ink: color-mix(in oklab, var(--ad-brand) 22%, black);
  --ad-scene-mist: white;
}
.ad-scene[data-time="dusk"] {
  --ad-scene-sky: color-mix(in oklab, var(--ad-brand) 30%, black);
  --ad-scene-low: color-mix(in oklab, var(--ad-brand) 62%, white);
  --ad-scene-glow: color-mix(in oklab, var(--ad-brand) 30%, white);
  --ad-scene-far: color-mix(in oklab, var(--ad-brand) 62%, black);
  --ad-scene-mid: color-mix(in oklab, var(--ad-brand) 40%, black);
  --ad-scene-near: color-mix(in oklab, var(--ad-brand) 16%, black);
  --ad-scene-ink: white;
  --ad-scene-mist: color-mix(in oklab, var(--ad-brand) 40%, white);
}
.ad-scene-sky { background: radial-gradient(60% 46% at 50% 64%, var(--ad-scene-glow), transparent 70%), linear-gradient(to bottom, var(--ad-scene-sky), var(--ad-scene-low) 66%); }
.ad-scene-layer { transform: translate3d(0, calc(var(--ad-scene-p) * var(--ad-scene-depth) * 1%), 0); will-change: transform; }
.ad-scene-window { transform: translate3d(-50%, calc(var(--ad-scene-p) * var(--ad-scene-rise) * -1px), 0); }
.ad-scene-rise { animation: ad-scene-rise 900ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both; }
.ad-scene-title { animation: ad-scene-title 700ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.ad-scene-mist { animation: ad-scene-drift 46s ease-in-out infinite alternate; }
.ad-scene-mist[data-slow] { animation-duration: 64s; animation-direction: alternate-reverse; }
.ad-scene[data-offscreen] .ad-scene-mist { animation-play-state: paused; }
@keyframes ad-scene-rise { from { opacity: 0; transform: translateY(48px); } }
@keyframes ad-scene-title { from { opacity: 0; transform: translateY(16px); } }
@keyframes ad-scene-drift { from { transform: translateX(-6%); } to { transform: translateX(6%); } }
@media (prefers-reduced-motion: reduce) {
  .ad-scene-layer { transform: none; }
  .ad-scene-window { transform: translate3d(-50%, 0, 0); }
  .ad-scene-rise, .ad-scene-mist { animation: none; }
  .ad-scene-title { animation: ad-scene-fade 200ms ease-out both; }
}
@keyframes ad-scene-fade { from { opacity: 0; } }`;

function scrollRoot(el: HTMLElement) {
  for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) if (/auto|scroll/.test(getComputedStyle(p).overflowY)) return p;
  return null;
}

/**
 * A landing hero where the product sits in a place: a sky, layered ridges in shades of the accent and a valley the
 * app window rises out of, cropped by the bottom edge, with the nearest ridge and its pines in front of it. While the
 * hero scrolls away the ridges drift at different depths and the window climbs. Drawn in SVG, or pass `image` to set the
 * window in a photo instead.
 * Mist pauses off screen; reduced motion keeps everything still.
 */
export function SceneHero({ title, actions, children, time = "day", rise = 72, horizon = 0.56, mist = true, image, imagePosition = "50% 50%", height = "clamp(560px, 92svh, 880px)", as: Heading = "h1", className }: SceneHeroProps) {
  const ref = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const root = scrollRoot(el);
    const target: HTMLElement | Window = root ?? window;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const top = root ? root.getBoundingClientRect().top : 0;
      const p = Math.min(1, Math.max(0, (top - box.top) / box.height));
      el.style.setProperty("--ad-scene-p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        el.toggleAttribute("data-offscreen", !e.isIntersecting);
        if (e.isIntersecting) {
          target.addEventListener("scroll", onScroll, { passive: true });
          onScroll();
        } else target.removeEventListener("scroll", onScroll);
      },
      { root },
    );
    io.observe(el);
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      target.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <section
      ref={ref}
      data-time={time}
      className={cn("ad-scene ad-scene-sky relative isolate w-full overflow-hidden rounded-sheet", className)}
      style={{ height, "--ad-scene-rise": rise } as React.CSSProperties}
    >
      <style href="ad-scene-hero" precedence="default">
        {CSS}
      </style>
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            decoding="async"
            draggable={false}
            className="ad-scene-layer pointer-events-none absolute inset-x-0 -top-[12%] h-[112%] w-full object-cover"
            style={{ objectPosition: imagePosition, "--ad-scene-depth": 10 } as React.CSSProperties}
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[62%]" style={{ background: "linear-gradient(to bottom, color-mix(in oklab, var(--ad-scene-low) 88%, transparent) 0%, color-mix(in oklab, var(--ad-scene-low) 84%, transparent) 20%, color-mix(in oklab, var(--ad-scene-low) 74%, transparent) 40%, color-mix(in oklab, var(--ad-scene-low) 54%, transparent) 58%, color-mix(in oklab, var(--ad-scene-low) 30%, transparent) 75%, color-mix(in oklab, var(--ad-scene-low) 10%, transparent) 90%, transparent 100%)" }} />
        </>
      ) : (
        <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="ad-scene-layer pointer-events-none absolute inset-0 size-full" style={{ "--ad-scene-depth": 22 } as React.CSSProperties}>
          <path d={PATHS.far} fill="var(--ad-scene-far)" />
        </svg>
      )}
      {mist && (
        <div aria-hidden="true" className="ad-scene-layer pointer-events-none absolute inset-x-[-10%] top-[52%] h-[22%]" style={{ "--ad-scene-depth": 18 } as React.CSSProperties}>
          <div className="ad-scene-mist size-full opacity-60" style={{ background: "radial-gradient(40% 50% at 30% 50%, var(--ad-scene-mist), transparent 70%), radial-gradient(36% 46% at 74% 56%, var(--ad-scene-mist), transparent 70%)" }} />
        </div>
      )}
      {!image && (
        <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="ad-scene-layer pointer-events-none absolute inset-0 size-full" style={{ "--ad-scene-depth": 12 } as React.CSSProperties}>
          <path d={PATHS.mid} fill="var(--ad-scene-mid)" />
        </svg>
      )}
      <div className="relative z-10 mx-auto grid max-w-[min(92%,980px)] justify-items-center gap-[clamp(20px,3.4cqw,36px)] pt-[clamp(48px,9cqw,112px)] text-center">
        <Heading className="ad-scene-title m-0 text-balance text-[length:clamp(36px,7.2cqw,104px)] font-semibold leading-[0.98] tracking-[-0.045em]" style={{ color: "var(--ad-scene-ink)" }}>
          {title}
        </Heading>
        {actions && <div className="ad-scene-title flex flex-wrap justify-center gap-2 [animation-delay:90ms]">{actions}</div>}
      </div>
      {children && (
        <div className="ad-scene-window absolute left-1/2 z-10 w-[min(92%,1080px)] sm:w-[min(78%,1080px)]" style={{ top: `${horizon * 100}%` }}>
          <div className="ad-scene-rise">{children}</div>
        </div>
      )}
      {mist && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-[-10%] bottom-[4%] z-20 h-[20%]">
          <div data-slow className="ad-scene-mist size-full opacity-40" style={{ background: "radial-gradient(30% 50% at 12% 60%, var(--ad-scene-mist), transparent 70%), radial-gradient(30% 50% at 90% 50%, var(--ad-scene-mist), transparent 70%)" }} />
        </div>
      )}
      {!image && (
        <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute inset-0 z-20 size-full">
          <path d={PATHS.near} fill="var(--ad-scene-near)" />
          <path d={PATHS.pines} fill="var(--ad-scene-near)" />
        </svg>
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
    </section>
  );
}
