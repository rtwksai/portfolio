import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
// Astro 7 deprecated re-exporting zod from astro:content; import it directly.
import { z } from "zod";

/**
 * The shape of the site's data. Each UI imports this file (the main site in src/, the old site in v0/),
 * so every UI reads the same files with the same fields.
 * `dir` is the path from the root of that UI to this folder.
 */
export function collectionsAt(dir: string) {
  const md = (name: string, pattern = "**/*.md") => glob({ pattern, base: `${dir}/${name}` });
  return {
    /** Long-form posts. Dated, finished, RSS'd. */
    log: defineCollection({
      loader: md("log"),
      schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        tags: z.array(z.string()).default([]),
        draft: z.boolean().default(false),
      }),
    }),

    /** The garden. Undated on purpose, edited freely, allowed to be wrong. */
    notes: defineCollection({
      loader: md("notes"),
      schema: z.object({
        title: z.string(),
        growth: z.enum(["seedling", "budding", "evergreen"]).default("seedling"),
        updated: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
      }),
    }),

    /** One collection, three kinds — books, links worth keeping, buttons on the wall. */
    shelf: defineCollection({
      loader: md("shelf"),
      schema: z.object({
        kind: z.enum(["book", "link", "button"]),
        title: z.string(),
        by: z.string().optional(),
        url: z.string().url().optional(),
        image: z.string().optional(), // buttons: 88x31, a site path to a file in content/media/
        finished: z.coerce.date().optional(),
        note: z.string().optional(),
      }),
    }),

    projects: defineCollection({
      loader: md("projects"),
      schema: z.object({
        title: z.string(),
        year: z.number(),
        stack: z.array(z.string()).default([]),
        url: z.string().url().optional(),
        repo: z.string().url().optional(),
        status: z.enum(["live", "archived", "shelved"]).default("archived"),
      }),
    }),

    /** Lines the idle card picks from. One file, one line per list item. */
    advice: defineCollection({
      loader: md("advice"),
      schema: z.object({ lines: z.array(z.string()) }),
    }),

    /** Today-I-learned entries. One small fact in each file: a date, a topic, and a line or two. */
    til: defineCollection({
      loader: md("til"),
      schema: z.object({
        date: z.coerce.date(),
        topic: z.string(),
        // `src` is a site path such as /til/tape.jpg, and the file is in content/media/til/. The page picks <img>, <video>, or <audio> from the file extension.
        media: z.array(z.object({ src: z.string(), alt: z.string().default("") })).default([]),
      }),
    }),

    /** The words of the home page (home.md), the letter of the about page (about.md), and the now page (now.md). An empty field hides its part of the page. */
    pages: defineCollection({
      loader: md("pages", "*.md"),
      schema: z.object({
        hello: z.string().nullish().transform((v) => v ?? ""),
        now: z.string().nullish().transform((v) => v ?? ""),
        curious: z.array(z.string()).nullish().transform((v) => v ?? []),
        photos: z.array(z.object({ src: z.string(), name: z.string().default("") })).nullish().transform((v) => v ?? []),
        status: z.string().nullish().transform((v) => v ?? ""),
        updated: z.coerce.date().optional(),
      }),
    }),
  };
}
