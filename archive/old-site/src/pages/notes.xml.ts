import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

// Separate feed: notes get edited constantly and shouldn't spam the log's subscribers.
export async function GET(context: APIContext) {
  const notes = (await getCollection("notes")).sort(
    (a, b) => (b.data.updated?.valueOf() ?? 0) - (a.data.updated?.valueOf() ?? 0),
  );

  return rss({
    title: "rtwksai — notes",
    description: "Half-grown notes. Edited freely, allowed to be wrong.",
    site: context.site!,
    items: notes.map((n) => ({
      title: n.data.title,
      description: `${n.data.growth} · ${n.data.tags.join(", ")}`,
      pubDate: n.data.updated,
      link: `/notes/${n.id}/`,
    })),
    customData: "<language>en</language>",
  });
}
