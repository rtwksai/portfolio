# rtwksai.com

Astro → Cloudflare Workers. Static by default, one on-demand route for the guestbook.

```sh
npm run dev            # localhost:4321  (add --background to detach)
npm run check          # astro check
npm run build
npm run shoot /log     # screenshots a route in both themes at 820px and 420px
```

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

## Notes

- `npm audit` flags `undici` via `miniflare`/`wrangler`. That's the local dev emulator chain; the
  deployed Worker runs on Cloudflare's runtime. Not worth force-bumping the adapter.
- `astro.config.mjs` validates redirect targets against real routes, so `/blog → /log` can only be
  enabled once `/log/[...slug]` exists.
