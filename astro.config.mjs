// @ts-check
import { defineConfig } from "astro/config";
import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: "https://rtwksai.com",
  adapter: cloudflare(),
  // Static by default. Only /guestbook and /api/guestbook opt out, via
  // `export const prerender = false` in those files.
  output: "static",
  // Old-URL redirects live in public/_redirects, not here: Astro's generated
  // rule appends /index.html to the destination. See that file.
  markdown: {
    // css-variables lets code inherit the site palette instead of importing a
    // theme full of blues and purples. Mapped in base.css.
    shikiConfig: { theme: "css-variables", wrap: false },
  },
});
