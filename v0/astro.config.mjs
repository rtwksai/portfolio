// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

// The old site. Its root is this folder: run it with `--root v0` from the repo root.
// It has its own pages, layouts, and styles, and it reads the shared content/ folder.
export default defineConfig({
  site: "https://v0.rtwksai.com",
  adapter: cloudflare(),
  // Static by default. Only /guestbook and /api/guestbook opt out, via
  // `export const prerender = false` in those files.
  output: "static",
  // Old-URL redirects live in public/_redirects, not here: Astro's generated
  // rule appends /index.html to the destination. See that file.
  vite: {
    // Same fix as the main site: without it, a re-optimization under the running worker gives a 500 on every route.
    optimizeDeps: { exclude: ["astro/compiler-runtime"] },
  },
  markdown: {
    // css-variables lets code inherit the site palette instead of importing a
    // theme full of blues and purples. Mapped in base.css.
    shikiConfig: { theme: "css-variables", wrap: false },
  },
});
