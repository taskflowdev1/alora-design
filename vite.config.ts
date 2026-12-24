import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

const commit = (process.env.WORKERS_CI_COMMIT_SHA ?? process.env.ALORA_COMMIT ?? "local").slice(0, 7);

/** Which page file a path opens (first match wins). Same routes as `src/site/routes.tsx`. */
const PAGES = [
  ["^/mobile/app(/|$)", "mobile-app-page.tsx"],
  ["^/mobile/screens/?$", "mobile-screens-page.tsx"],
  ["^/mobile/?$", "mobile-page.tsx"],
  ["^/(components|gallery|mobile)(/|$)", "gallery.tsx"],
  ["^/landing/?$", "landing-ideas.tsx"],
  ["^/(ai|backgrounds|landing)(/|$)", "collections.tsx"],
  ["^/examples(/|$)", "examples/index.tsx"],
  ["^/encyclopedia/?$", "encyclopedia.tsx"],
  ["^/harness/?$", "harness.tsx"],
  ["^/export/?$", "export.tsx"],
];

/** Opening a page directly fetches its files along with the main script instead of after it. */
const preloadPages: Plugin = {
  name: "preload-pages",
  apply: "build",
  transformIndexHtml: {
    order: "post",
    handler(html, { bundle = {} }) {
      const chunks = Object.values(bundle).filter((c) => c.type === "chunk");
      const closure = (file: string, seen = new Set<string>()) => {
        if (seen.has(file)) return seen;
        seen.add(file);
        for (const next of chunks.find((c) => c.fileName === file)?.imports ?? []) closure(next, seen);
        return seen;
      };
      const entry = closure(chunks.find((c) => c.isEntry)!.fileName);
      const files: string[] = [];
      const pages = PAGES.map(([path, source]) => {
        const chunk = chunks.find((c) => c.facadeModuleId?.endsWith(`/src/site/${source}`));
        if (!chunk) throw new Error(`preload-pages: no file of its own for src/site/${source}`);
        const own = [...closure(chunk.fileName)].filter((f) => !entry.has(f));
        for (const f of own) if (!files.includes(f)) files.push(f);
        return [path, own.map((f) => files.indexOf(f))];
      });
      const names = files.map((f) => f.replace(/^assets\/(.*)\.js$/, "$1"));
      const script = `{const f=${JSON.stringify(names)},p=${JSON.stringify(pages)}.find(([r])=>new RegExp(r).test(location.pathname));for(const i of p?p[1]:[])document.head.append(Object.assign(document.createElement("link"),{rel:"modulepreload",crossOrigin:"",href:"/assets/"+f[i]+".js"}))}`;
      return html.replace('<script type="module"', (tag) => `<script>${script}</script>\n    ${tag}`);
    },
  },
};

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    preloadPages,
    { name: "build-meta", transformIndexHtml: (html) => html.replace("</head>", `  <meta name="build" content="${commit}" />\n  </head>`) },
  ],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: { port: Number(process.env.PORT) || 5190, strictPort: true },
  build: { chunkSizeWarningLimit: 900 },
  preview: { port: Number(process.env.PORT) || 5191, strictPort: true },
});
