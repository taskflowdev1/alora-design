import assets from "./assets.generated.json";
import { parseConfig, tokensCss, tokensJson, type Config } from "../src/lib/config.js";
import { checklistMarkdown, RULES } from "../src/lib/encyclopedia.js";
import { componentItem, kitMarkdown, libItem, registryIndex, tailwindCss, themeItem } from "../src/lib/kit.js";
import { REGISTRY_ITEMS } from "../src/lib/registry.js";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

function send(status: number, type: string, body: string, filename?: string) {
  const headers = new Headers({
    "Content-Type": `${type}; charset=utf-8`,
    "Access-Control-Allow-Origin": "*",
    "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
  });
  if (filename) headers.set("Content-Disposition", `inline; filename="${filename}"`);
  return new Response(body, { status, headers });
}

function registry(rawName: string, config: Config) {
  const name = rawName.replace(/\.json$/, "");
  let body: unknown;
  if (name === "theme") body = themeItem(config, assets);
  else if (name === "ad") body = libItem(assets);
  else if (name === "registry" || name === "index") body = registryIndex(config);
  else {
    const item = REGISTRY_ITEMS.find((i) => i.name === name);
    if (!item) return send(404, "application/json", JSON.stringify({ error: `No component called "${name}"` }));
    body = componentItem(item, config, assets);
  }
  return send(200, "application/json", JSON.stringify(body, null, 2));
}

function tokens(format: string | null, config: Config) {
  if (format === "json") return send(200, "application/json", JSON.stringify(tokensJson(config), null, 2), "tokens.json");
  if (format === "tailwind") return send(200, "text/css", tailwindCss(config, assets), "alora-design.css");
  return send(200, "text/css", tokensCss(config), "tokens.css");
}

export default {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    const params = url.searchParams;
    const config = parseConfig(params);
    const path = url.pathname;
    const item = /^\/r\/(.+)\.json$/.exec(path);
    if (item) return registry(decodeURIComponent(item[1]), config);
    if (path === "/api/r") return registry(params.get("name") ?? "", config);
    if (path === "/tokens.css") return tokens("css", config);
    if (path === "/tokens.json") return tokens("json", config);
    if (path === "/tailwind.css") return tokens("tailwind", config);
    if (path === "/api/tokens") return tokens(params.get("format"), config);
    if (path === "/api/kit") return send(200, "text/markdown", kitMarkdown(config, RULES));
    if (path === "/ui-checklist.md" || path === "/api/checklist") return send(200, "text/markdown", checklistMarkdown());
    if (path.startsWith("/api/")) return send(404, "application/json", JSON.stringify({ error: "Not found" }));
    if (path.startsWith("/assets/")) return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
    return env.ASSETS.fetch(new Request(new URL("/", url), request));
  },
};
