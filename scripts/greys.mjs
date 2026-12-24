import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { REPO, loadLib } from "./lib/load-lib.mjs";

const DEFINITIONS = new Set(["src/lib/config.ts", "src/lib/color.ts"]);
const BRAND_ART = new Set(["src/components/ui/marketplace-mark.tsx", "src/components/ui/language-picker.tsx"]);

function files() {
  const out = [];
  const walk = (d) => {
    for (const n of readdirSync(d)) {
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(tsx?|css)$/.test(n)) out.push(p);
    }
  };
  walk(join(REPO, "src"));
  return out.map((p) => ({ rel: relative(REPO, p), text: readFileSync(p, "utf8") }));
}

const hexRgb = (h) => {
  let x = h.replace("#", "");
  if (x.length === 3 || x.length === 4) x = [...x].map((c) => c + c).join("");
  const n = parseInt(x.slice(0, 6), 16);
  const a = x.length === 8 ? parseInt(x.slice(6), 16) / 255 : 1;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
};
const toHex = ([r, g, b]) => "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
const parseColor = (v) => {
  v = String(v).trim();
  if (/^#[0-9a-f]{3,8}$/i.test(v)) return hexRgb(v);
  const m = v.match(/^rgba?\(([^)]*)\)$/i);
  if (m) {
    const [r, g, b, a = "1"] = m[1].split(/[\s,/]+/).filter(Boolean);
    return [+r, +g, +b, a.endsWith("%") ? parseFloat(a) / 100 : +a];
  }
  return null;
};

const PREFIX = "(?:bg|text|fill|stroke|border|ring|outline|from|via|to|decoration|caret|accent|divide|placeholder)";
const PALETTE = new RegExp(`(?<![\\w-])${PREFIX}-(?:black|white|gray|grey|neutral|zinc|slate|stone)(?:-\\d+)?(?:/[\\d.]+)?(?![\\w-])`, "g");
const HEX = /#[0-9a-fA-F]{3,8}\b/g;
const FUNC = /(?<![a-zA-Z])(?:rgba?|hsla?)\([^)]*\)/g;
const exempt = (lines, i) => /grey-ok/.test(lines[i]) || (i > 0 && /grey-ok/.test(lines[i - 1])) || /mask/.test(lines[i]);

/** Grey token names: whatever the tokens hold as a neutral colour. */
function greyTokens(lib, t) {
  const names = new Set();
  for (const map of [t.light, t.dark]) {
    for (const [k, v] of Object.entries(map)) {
      if (!k.startsWith("--ad-") || /shadow|overlay/.test(k)) continue;
      const c = parseColor(v);
      if (!c) continue;
      if (lib.hexToOklch(toHex(c)).c < 0.004) names.add(k.slice(5));
    }
  }
  return [...names].sort((a, b) => b.length - a.length);
}

const isNeutral = (lib, rgb) => lib.hexToOklch(toHex(rgb)).c < 0.03;

async function check() {
  const lib = await loadLib(["config", "color"]);
  const fail = [];
  if (!lib.greyRamp) fail.push("src/lib/config.ts: no greyRamp (the grey ramp is missing)");
  for (const tone of lib.greyRamp ? ["neutral", "cool", "warm"] : []) {
    for (const theme of ["light", "dark"]) {
      const ramp = lib.greyRamp(tone, theme === "dark");
      const steps = Object.values(ramp);
      if (new Set(steps).size > 6) fail.push(`${tone}/${theme}: ${new Set(steps).size} ramp steps (max 6)`);
      const ls = Object.entries(ramp).map(([k, h]) => [k, lib.hexToOklch(h).l]).sort((a, b) => a[1] - b[1]);
      ls.forEach(([k, l], i) => {
        if (!i) return;
        const [pk, pl] = ls[i - 1];
        if (l - pl < 0.025 && !(new Set([k, pk]).has("page") && new Set([k, pk]).has("surface")))
          fail.push(`${tone}/${theme}: ramp steps ${pk} ${pl.toFixed(3)} and ${k} ${l.toFixed(3)} are near-duplicates`);
      });
      const t = lib.tokens({ ...lib.DEFAULTS, tone, theme });
      const neutralNames = greyTokens(lib, lib.tokens({ ...lib.DEFAULTS, theme }));
      const map = t[theme];
      const island = new Set(Object.values(lib.greyRamp(tone, true)));
      const allowed = new Set([...steps, "#ffffff"]);
      for (const k of neutralNames) {
        const v = map[`--ad-${k}`];
        if (!v) continue;
        const ok = k.startsWith("side") ? island.has(v) : allowed.has(v);
        if (!ok) fail.push(`${tone}/${theme}: --ad-${k} = ${v} is not a ramp step`);
      }
    }
  }
  const t = lib.tokens(lib.DEFAULTS);
  const names = greyTokens(lib, t);
  const alpha = new RegExp(`(?<![\\w-])${PREFIX}-(?:${names.join("|")})/[\\d.]+(?![\\w-])`, "g");
  const mix = new RegExp(`color-mix\\([^;]*var\\(--ad-(?:${names.join("|")})\\)`);
  for (const f of files()) {
    if (DEFINITIONS.has(f.rel) || BRAND_ART.has(f.rel)) continue;
    const lines = f.text.split("\n");
    lines.forEach((line, i) => {
      if (exempt(lines, i)) return;
      const at = `${f.rel}:${i + 1}`;
      for (const m of line.matchAll(PALETTE)) fail.push(`${at}: palette grey "${m[0]}" (use a ramp token)`);
      for (const m of line.matchAll(alpha)) fail.push(`${at}: "${m[0]}" makes an off-ramp grey (use a ramp step)`);
      if (mix.test(line)) fail.push(`${at}: color-mix on a grey token makes an off-ramp grey`);
      for (const m of [...line.matchAll(HEX), ...line.matchAll(FUNC)]) {
        const c = parseColor(m[0]);
        if (c && isNeutral(lib, c)) fail.push(`${at}: raw grey ${m[0]} (use a ramp token)`);
      }
    });
  }
  if (fail.length) {
    console.error(`GREYS FAIL (${fail.length})\n` + fail.map((x) => `  ${x}`).join("\n"));
    process.exit(1);
  }
  console.log("greys ok: one ramp per theme, every grey on it");
}

await check();
