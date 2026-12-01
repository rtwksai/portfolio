import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
// Astro 7 deprecated re-exporting zod from astro:content; import it directly.
import { z } from "zod";

/** Long-form posts. Dated, finished, RSS'd. */
const log = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/log" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

/** The garden. Undated on purpose, edited freely, allowed to be wrong. */
const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    growth: z.enum(["seedling", "budding", "evergreen"]).default("seedling"),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

/** One collection, three kinds — books, links worth keeping, buttons on the wall. */
const shelf = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/shelf" }),
  schema: z.object({
    kind: z.enum(["book", "link", "button"]),
    title: z.string(),
    by: z.string().optional(),
    url: z.string().url().optional(),
    image: z.string().optional(), // buttons: 88x31 in /public
    finished: z.coerce.date().optional(),
    note: z.string().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    year: z.number(),
    stack: z.array(z.string()).default([]),
    url: z.string().url().optional(),
    repo: z.string().url().optional(),
    status: z.enum(["live", "archived", "shelved"]).default("archived"),
  }),
});

/** Lines the idle card picks from. One file, one line per list item. */
const advice = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/advice" }),
  schema: z.object({ lines: z.array(z.string()) }),
});

/** Today-I-learned entries. One small fact in each file: a date, a topic, and a line or two. */
const til = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/til" }),
  schema: z.object({
    date: z.coerce.date(),
    topic: z.string(),
    // Files live in public/til/. The page picks <img>, <video>, or <audio> from the file extension.
    media: z.array(z.object({ src: z.string(), alt: z.string().default("") })).default([]),
  }),
});

/** The words of the home page (home.md), the letter of the about page (about.md), and the now page (now.md). An empty field hides its part of the page. */
const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/pages" }),
  schema: z.object({
    hello: z.string().nullish().transform((v) => v ?? ""),
    now: z.string().nullish().transform((v) => v ?? ""),
    curious: z.array(z.string()).nullish().transform((v) => v ?? []),
    photos: z.array(z.object({ src: z.string(), name: z.string().default("") })).nullish().transform((v) => v ?? []),
    status: z.string().nullish().transform((v) => v ?? ""),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { log, notes, shelf, projects, advice, til, pages };
