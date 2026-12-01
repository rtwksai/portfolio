# rtwksai.com

This repo holds the data and two sites that read it. Astro builds each site to static HTML, and Cloudflare Workers serves it.

| Part | Folder | Address |
|---|---|---|
| The data | `content/` | |
| The main site | `src/`, `public/` | `rtwksai.com` |
| The old site | `v0/` | `v0.rtwksai.com` |

A site holds only pages, layouts, and styles. A post in `content/` shows on both sites.

```sh
npm run dev            # the main site, localhost:4321  (add --background to detach)
npm run dev:v0         # the old site, localhost:4320
npm run build          # the main site, to dist/
npm run build:v0       # the old site, to v0/dist/
npm run check          # astro check
node src/lib/feeds.ts  # a check of the run numbers and the graph scale
```

## The data

`content/collections.ts` sets the fields of each collection. Each site imports it, so a site cannot change the shape of the data.

| To change | Edit |
|---|---|
| A blog post | A Markdown file in `content/log/` |
| A picture in a post | A file in `content/media/blogs/`. The post names it by its site path, `/blogs/...`. |
| A TIL entry | A Markdown file in `content/til/`, named `YYYY-MM-DD-slug.md`, with `date`, `topic`, and an optional `media` list. Media files go in `content/media/til/`. |
| The words and the photos of the home page | `content/pages/home.md` |
| The letter of the about page | `content/pages/about.md` |
| The now page | `content/pages/now.md` |
| The project cards | `content/projects/` |
| The notes and the shelf (old site only) | `content/notes/`, `content/shelf/` |

An empty field hides its part of the page.

`npm run media` copies `content/media/` into the `public/` folder of each site. The `dev` and `build` scripts run it first. After you add a media file, start the dev server again.

## Pages of the main site

| Route | File |
|---|---|
| `/` | `src/pages/index.astro` |
| `/blog`, `/blog/<slug>` | `src/pages/blog/` |
| `/til` | `src/pages/til.astro` |
| `/now` | `src/pages/now.astro` |
| `/about` | `src/pages/about.astro` |
| `/guestbook` | `src/pages/guestbook.astro` |

The frame of every page is `src/layouts/Desk.astro`. The shared styles are in `src/styles/desk.css`.

## The old site

`v0/` is the site before the desk design, complete: home, log, notes, projects, shelf, colophon, now, and the guestbook with its database. `v0/README.md` describes its design, its guestbook, and its first deploy.

- It is its own Worker, `rtwksai-v0`, with its own config in `v0/wrangler.jsonc`.
- It stays out of search: `v0/public/_headers` sets `noindex` on every page.
- The main site sends `/colophon`, `/shelf`, and `/notes` to it. See `public/_redirects`.
- Its now page has its own text in `v0/src/pages/now.md`.

## Deploy

Each site is one Worker.

```sh
npm run build && npx wrangler deploy
npm run build:v0 && npx wrangler deploy --cwd v0
```

Before the first deploy of the old site, create its database. See "Deploying" in `v0/README.md`.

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

The first three come from Google Fonts, as the Latin, extended Latin, and symbol ranges. The old site has its own four fonts in `v0/public/fonts/`.

## Not built yet

- The guestbook of the main site keeps each entry in the browser of the visitor. Only the old site has a database.
- No page publishes a TIL entry from a phone.

## Other folders

- `src/pages/x/mix/`: a saved copy of an earlier design. Do not edit it.
- `src/pages/x/off/`: mock pages of the "off the clock" section.
- `public/x/`: the taste chooser and the static mock board.
