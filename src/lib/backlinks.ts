import { getCollection } from "astro:content";

/** Who links here? Scans every note's raw body for /notes/<id> hrefs and inverts it.
 *  ponytail: linear scan over a handful of notes, at build time. If the garden ever
 *  gets to hundreds of notes, build the map once and cache it. */
export async function backlinksFor(id: string) {
  const notes = await getCollection("notes");
  return notes
    .filter((n) => n.id !== id && new RegExp(`/notes/${id}\\b`).test(n.body ?? ""))
    .map((n) => ({ id: n.id, title: n.data.title }));
}
