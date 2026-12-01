# rtwksai.com

This repo holds the data and every version of the site. Each version is an Astro project in its own folder, and every version reads the same data. Cloudflare Workers serves each one.

| Part | Folder | Address |
|---|---|---|
| The data | `content/` | |
| Version 0, the first Astro site | `v0/` | `v0.rtwksai.com` |
| Version 1, the desk site | `v1/` | `rtwksai.com` |

A version holds only pages, layouts, styles, and its own static files. A post in `content/` shows on every version.

```sh
npm run dev            # the newest version (v1), localhost:4321  (add --background to detach)
npm run dev:v0         # localhost:4320
npm run build          # the newest version, to v1/dist/
npm run build:v0       # to v0/dist/
npm run check:v1       # astro check; check:v0 for the old site
```

A direct `astro` command needs the folder: `npx astro dev --root v1`.

## The data

`content/collections.ts` sets the fields of each collection. Each version imports it, so a version cannot change the shape of the data.

| To change | Edit |
|---|---|
| A blog post | A Markdown file in `content/log/` |
| A picture in a post | A file in `content/media/blogs/`. The post names it by its site path, `/blogs/...`. |
| A TIL entry | A Markdown file in `content/til/`, named `YYYY-MM-DD-slug.md`, with `date`, `topic`, and an optional `media` list. Media files go in `content/media/til/`. |
| The words and the photos of the home page | `content/pages/home.md`. Photo files go in `content/media/photos/`. |
| The letter of the about page | `content/pages/about.md` |
| The now page | `content/pages/now.md` |
| The project cards | `content/projects/` |
| The notes and the shelf (v0 only) | `content/notes/`, `content/shelf/` |

An empty field hides its part of the page.

`npm run media` copies `content/media/` into the `public/` folder of every version. The `dev` and `build` scripts run it first. After you add a media file, start the dev server again.

## The versions

| Folder | What it is | Its README |
|---|---|---|
| `v0/` | The site before the desk design, complete, with the guestbook and its database | `v0/README.md` |
| `v1/` | The desk design | `v1/README.md` |

- v1 sends `/colophon`, `/shelf`, and `/notes` to v0. See `v1/public/_redirects`.
- v0 stays out of search: `v0/public/_headers` sets `noindex` on every page.

To add a version:

1. Copy the newest folder to `v2/`, without `dist/`, `.astro/`, `.wrangler/`, and `node_modules/`.
2. Set `site` in `v2/astro.config.mjs`. Set `name` and the address in `v2/wrangler.jsonc`.
3. Add `dev:v2`, `build:v2`, `preview:v2`, and `check:v2` to `package.json`. Point `dev` and `build` at them.

## Deploy

Each version is one Worker.

```sh
npm run build:v1 && npx wrangler deploy --cwd v1
npm run build:v0 && npx wrangler deploy --cwd v0
```

Before the first deploy of v0, create its database. See "Deploying" in `v0/README.md`.

## Other folders

- `scripts/shoot.mjs`: screenshots of one route in both themes. Set `BASE` for a version that is not on port 4321.
- `scripts/migrate-old-posts.mjs`: the script that moved the two posts from the Next.js site.
