// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

const isVercel = Boolean(process.env.VERCEL);

// The desk site. Its root is this folder: run it with `--root v1` from the repo root.
// It has its own pages, layouts, and styles, and it reads the shared content/ folder.
export default defineConfig({
  site: process.env.SITE_URL ?? (isVercel ? "https://v1.rtwksai.com" : "https://rtwksai.com"),
  ...(isVercel ? {} : { adapter: cloudflare() }),
  // Static. No route renders on demand now. A server route opts out with
  // `export const prerender = false` in its file.
  output: "static",
  // Old-URL redirects live in public/_redirects, not here: Astro's generated
  // rule appends /index.html to the destination. See that file.
  vite: {
    // The Cloudflare dev runtime holds references to Vite's pre-bundled SSR deps.
    // When a new page or a config change triggers re-optimization, the old
    // deps_ssr files vanish under the running worker and every route 500s with
    // "file does not exist ... .vite/deps_ssr/astro_compiler-runtime.js".
    // Keeping the compiler runtime out of the optimizer avoids the whole dance.
    optimizeDeps: { exclude: ["astro/compiler-runtime"] },
  },
  markdown: {
    // css-variables lets code inherit the site palette instead of importing a
    // theme full of blues and purples. Mapped in base.css.
    shikiConfig: { theme: "css-variables", wrap: false },
  },
});
