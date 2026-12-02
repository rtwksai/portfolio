# rtwksai.com, version 1

This folder is the desk design. It is its own Astro project and its own Worker (`rtwksai`). It has only pages, layouts, and styles: the posts, TIL entries, projects, and page text come from `content/` at the repo root.

```sh
npm run dev:v1               # localhost:4321
npm run build:v1             # to v1/dist/
npm run check:v1             # astro check
node v1/src/lib/feeds.ts     # a check of the run numbers and the graph scale
node v1/scripts/taste-check.mjs   # a check of the taste chooser under /x/taste
```

Run the commands from the repo root. Inside `v1/`, `npm run dev`, `npm run build`, and `npm run check` do the same.

## Pages

| Route | File |
|---|---|
| `/` | `src/pages/index.astro` |
| `/blog`, `/blog/<slug>` | `src/pages/blog/` |
| `/til` | `src/pages/til.astro` |
| `/now` | `src/pages/now.astro` |
| `/about` | `src/pages/about.astro` |
| `/guestbook` | `src/pages/guestbook.astro` |

The frame of every page is `src/layouts/Desk.astro`. The shared styles are in `src/styles/desk.css`.

## Off the clock

`src/lib/feeds.ts` reads the feeds at build time. A source with no keys shows as an empty part.

- Films: the public Letterboxd diary. It needs no key.
- Songs: `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` in `v1/.env`.
- Runs: `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, `STRAVA_REFRESH_TOKEN` in `v1/.env`.

## Fonts

The font files are in `public/fonts/`, and `src/styles/desk.css` names them. No page loads a font from another site.

| Family | Use | Licence |
|---|---|---|
| Bricolage Grotesque | Text and headings | SIL Open Font License 1.1 |
| Iosevka Charon Mono | Labels and code | SIL Open Font License 1.1 |
| Shantell Sans | Handwritten notes | SIL Open Font License 1.1 |
| Departure Mono | The two displays | SIL Open Font License 1.1 |

The first three come from Google Fonts, as the Latin, extended Latin, and symbol ranges. Four fonts of an earlier Astro design are here too, because the static mocks under `public/x/` use them.

## Not built yet

- The guestbook keeps each entry in the browser of the visitor. It has no database.
- No page publishes a TIL entry from a phone.

## Other folders

- `src/pages/x/mix/`: a saved copy of an earlier design. Do not edit it.
- `src/pages/x/off/`: mock pages of the "off the clock" section.
- `public/x/`: the taste chooser and the static mock board.
