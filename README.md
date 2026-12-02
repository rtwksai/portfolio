# rtwksai.com

This repo holds the data and every version of the site. Each version is a project in its own folder.

| Part | Folder | Framework | Address |
|---|---|---|---|
| The data | `content/` | | |
| Version 0, the first portfolio | `v0/` | Next.js 11, React 17 | `v0.rtwksai.com` |
| Version 1, the desk site | `v1/` | Astro 7 | `rtwksai.com` |

```sh
npm install                       # the packages of v1 and of the root scripts
npm install --prefix v0           # the packages of v0
npm run dev                       # the newest version (v1), localhost:4321
npm run dev:v0                    # localhost:4320
npm run build                     # the newest version, to v1/dist/
npm run build:v0                  # to v0/.next/
npm run check:v1                  # astro check
```

A direct `astro` command needs the folder: `npx astro dev --root v1`.

## Packages

- `v1` is an npm workspace of the root, so the root lock file holds its packages.
- `v0` is not a workspace. Next.js 11 and React 17 conflict with the packages of `v1`, so `v0` keeps its own `package.json`, lock file, and `node_modules/`.
- The `dev` and `build` scripts of `v0` set `--openssl-legacy-provider`. Webpack in Next.js 11 uses a hash that Node.js 17 and later block without it.

## The data

`content/collections.ts` sets the fields of each collection. Each Astro version imports it, so a version cannot change the shape of the data.

| To change | Edit |
|---|---|
| A blog post | A Markdown file in `content/log/` |
| A picture in a post | A file in `content/media/blogs/`. The post names it by its site path, `/blogs/...`. |
| A TIL entry | A Markdown file in `content/til/`, named `YYYY-MM-DD-slug.md`, with `date`, `topic`, and an optional `media` list. Media files go in `content/media/til/`. |
| The words and the photos of the home page | `content/pages/home.md`. Photo files go in `content/media/photos/`. |
| The letter of the about page | `content/pages/about.md` |
| The now page | `content/pages/now.md` |
| The project cards | `content/projects/` |

An empty field hides its part of the page.

The `dev` and `build` scripts of `v1` copy `content/media/` into `v1/public/` first. After you add a media file, start the dev server again.

## The versions

| Folder | What it is | Its README |
|---|---|---|
| `v0/` | The Next.js portfolio, imported from `github.com/rtwksai/portfolio` with its history. Its posts are in `v0/data/blog/`, and it does not read `content/`. | `v0/README.md` |
| `v1/` | The desk design | `v1/README.md` |

To add a version, put the project in `v2/`. Then add `dev:v2` and `build:v2` to the root `package.json`, and point `dev` and `build` at them. An Astro version can import `content/collections.ts`. A version in another framework reads the Markdown in `content/` with a front-matter parser.

## Deploy

Today `v1` deploys to Cloudflare Workers:

```sh
npm run build && npx wrangler deploy --cwd v1
```

`v0` has no deploy setup in this repo yet.

## Other folders

- `scripts/shoot.mjs`: screenshots of one route in both themes. Set `BASE` for a version that is not on port 4321.
- `scripts/migrate-old-posts.mjs`: the script that moved two posts from the Next.js site to `content/log/`.
