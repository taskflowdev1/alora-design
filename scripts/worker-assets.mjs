import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(import.meta.dirname, "..");
const read = (p) => readFileSync(join(root, p), "utf8");
const sources = { "ad.ts": read("src/lib/ad.ts"), "ad-hooks.ts": read("src/lib/ad-hooks.ts") };
for (const dir of ["ui", "ai", "backgrounds", "landing", "mobile"])
  for (const f of readdirSync(join(root, "src/components", dir)).sort())
    if (f.endsWith(".tsx")) sources[dir === "ui" ? f : `${dir}/${f}`] = read(`src/components/${dir}/${f}`);
const assets = { themeCss: read("src/styles/theme.css"), baseCss: read("src/styles/base.css"), sources };
writeFileSync(join(root, "worker/assets.generated.json"), JSON.stringify(assets));
