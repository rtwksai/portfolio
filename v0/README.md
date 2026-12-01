# rtwksai.com, version 0

This folder is the site before the desk design, complete. Its address is `v0.rtwksai.com`. It is its own Astro project and its own
Worker (`rtwksai-v0`). It has only pages, layouts, and styles: the posts, notes, shelf, and projects
come from `content/` at the repo root, the same folder that every version reads.

Astro → Cloudflare Workers. Static by default, one on-demand route for the guestbook.

```sh
npm run dev:v0               # localhost:4320
npm run build:v0             # to v0/dist/
npm run check:v0             # astro check
```

Run the `npm` commands from any folder. Run the `wrangler` commands below from inside `v0/`.

## The design language

Read `src/styles/tokens.css` first — that's the whole system. Two rules matter:

**1. Structure is drawn with type, not CSS boxes.** `Frame`, `Rule` and `Fig` render real jgs7
glyphs. jgs7 only interlocks when `font-size == line-height` at a multiple of **14px**. Break that
and the lines stop joining.

**2. One grid, shared natively.** jgs7 at 14px and Departure Mono at 11px both have a **7px**
advance, so `--col: 7px` is the horizontal unit for both. `--unit: 14px` is the vertical half-unit
(one jgs7 line); `--line: 28px` is one prose line. Every vertical measure is a multiple of 14.

Known glyph quirk: in jgs7 the thin blocks (`▁ ▂ ▃`) do **not** span the full 7px cell, so they tile
with gaps and read as a dashed hairline. `─`, `▄`, `█`, `░` and `▒` tile solid. Use those.

Sligoil's weight axis is **90–120**, not 400–700. Asking for `400` clamps to the top of the range
and renders bold. Always use `--w-regular` / `--w-medium` / `--w-bold`.

Faces (all SIL OFL 1.1, self-hosted in `public/fonts`): jgs7 (Adel Faure), Departure Mono (Helena
Zhang), Sligoil (Ariel Martín Pérez), Basteleur (Keussel).

## Components

`Frame` `Rule` `Fig` `StatusRow` `Meta` `ThemeToggle` `Footer`. That's the inventory — pages compose
these rather than adding to them.

## One-off interactive pages

`src/pages/x/<slug>.astro` on the `Bare` layout: no grid frame, colocated JS, free to break every
rule above. That's where visualisations and experiments go. Add a framework island only on the page
that needs it, never globally.

## Guestbook

One on-demand route (`/guestbook`) plus one API route, backed by D1. Everything else stays static.

```sh
npx wrangler d1 create rtwksai          # once; put the id in wrangler.jsonc
npx wrangler d1 execute rtwksai --local  --file=schema.sql
npx wrangler d1 execute rtwksai --remote --file=schema.sql
cp .dev.vars.example .dev.vars           # then set GUESTBOOK_SALT
node scripts/test-guestbook.mjs          # 17 checks, incl. the JS-disabled path
```

How it works, and why:

- **It's a plain form POST.** No JSON, no fetch. The canvas writes stroke data into a hidden
  input, so JS enhances the *input* and never the submit path — one server code path, and the
  whole thing works with JS off.
- **Drawings are stroke coordinates**, not images: stored as `[[x,y,x,y,…],…]`, rendered as SVG
  polylines with `stroke: currentColor` so they re-colour with the theme. No bucket, no uploads.
- **Stickers are glyphs** from the prose face. jgs7's symbols are 7x8px pixel art that reads as
  noise, so the sticker set deliberately uses Sligoil.
- **Spam**: honeypot field, 3 entries/day per hashed IP, Turnstile when `TURNSTILE_SECRET` is set
  (skipped when absent, so local dev needs no keys). The raw IP is never stored.
- **`database_id` keys the local store.** Change it and miniflare silently starts a *new* empty
  database — re-run the schema if the table vanishes.
- Astro's CSRF origin check rejects POSTs with no `Origin` header, so `curl` needs
  `-H "Origin: http://localhost:4320"`.

## Deploying

Needs a Cloudflare login. Everything up to this point is verified locally; these are the only
steps left.

```sh
npx wrangler login
npx wrangler d1 create rtwksai              # copy the id into wrangler.jsonc
npx wrangler d1 execute rtwksai --remote --file=schema.sql
npx wrangler secret put GUESTBOOK_SALT      # any long random string
npm run build:v0 && npx wrangler deploy     # → v0.rtwksai.com
```

`wrangler.jsonc` names `v0.rtwksai.com` as a custom domain, so the deploy also makes the DNS record.
The zone `rtwksai.com` must be in the same Cloudflare account.

Turnstile is optional and off until you add keys:

```sh
# dashboard → Turnstile → add site → copy both keys
echo 'PUBLIC_TURNSTILE_SITE_KEY=0x...' >> .env
npx wrangler secret put TURNSTILE_SECRET
```

`npx wrangler deploy --dry-run` validates the whole thing offline — no login needed. The adapter
writes `dist/server/wrangler.json` at build time, which is why the root `wrangler.jsonc` doesn't
need `main` or `assets`.

## Verifying

```sh
npx astro check                   # from inside v0/
node scripts/a11y.mjs             # axe over every route, both themes
node scripts/test-guestbook.mjs   # draws with a real pointer, then repeats with JS off
```

`_redirects` is a Cloudflare static-asset feature, so `/blog/*` 404s under `astro dev` and only
works from `astro preview` or a deploy. Verify it with `npx astro preview` on the built output.

## Notes

- `npm audit` flags `undici` via `miniflare`/`wrangler`. That's the local dev emulator chain; the
  deployed Worker runs on Cloudflare's runtime. Not worth force-bumping the adapter.
- `astro.config.mjs` validates redirect targets against real routes, so `/blog → /log` can only be
  enabled once `/log/[...slug]` exists.
- `wrangler.jsonc` must NOT set `main` or `assets` — both break `astro dev`, because the Cloudflare
  vite plugin supplies them itself.
- `vite.optimizeDeps.exclude` in the config is load-bearing: without it, adding a page mid-session
  makes every route 500 with a stale `deps_ssr/astro_compiler-runtime.js`.
