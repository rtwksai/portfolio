# rtwksai.com

Astro builds every page to static HTML. Cloudflare Workers serves it.

```sh
npm run dev            # localhost:4321  (add --background to detach)
npm run check          # astro check
npm run build
node src/lib/feeds.ts  # a check of the run numbers and the graph scale
```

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

## Write content

| To change | Edit |
|---|---|
| A blog post | A Markdown file in `src/content/log/` |
| A TIL entry | A Markdown file in `src/content/til/`, named `YYYY-MM-DD-slug.md`, with `date`, `topic`, and an optional `media` list. Media files go in `public/til/`. |
| The words and the photos of the home page | `src/content/pages/home.md` |
| The letter of the about page | `src/content/pages/about.md` |
| The now page | `src/content/pages/now.md` |
| The project cards of the about page | `src/content/projects/` |

An empty field hides its part of the page.

## Off the clock

`src/lib/feeds.ts` reads the feeds at build time. A source with no keys shows as an empty part.

- Films: the public Letterboxd diary. It needs no key.
- Songs: `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` in `.env`.
- Runs: `STRAVA_CLIENT_ID`, `STRAVA_CLIENT_SECRET`, `STRAVA_REFRESH_TOKEN` in `.env`.

## Fonts

The font files are in `public/fonts/`, and `src/styles/desk.css` names them. No page loads a font from another site.

| Family | Use | Licence |
|---|---|---|
| Bricolage Grotesque | Text and headings | SIL Open Font License 1.1 |
| Iosevka Charon Mono | Labels and code | SIL Open Font License 1.1 |
| Shantell Sans | Handwritten notes | SIL Open Font License 1.1 |
| Departure Mono | The two displays | SIL Open Font License 1.1 |

The first three come from Google Fonts, as the Latin, extended Latin, and symbol ranges.

## Not built yet

- The guestbook keeps each entry in the browser of the visitor. `wrangler.jsonc` names a D1 database for the shared book.
- No page publishes a TIL entry from a phone.

## Other folders

- `archive/old-site/`: the pages of the site before this design, with their README. To restore a page, move it back to the same path under `src/pages/`.
- `src/pages/x/mix/`: a saved copy of an earlier design. Do not edit it.
- `src/pages/x/off/`: mock pages of the "off the clock" section.
