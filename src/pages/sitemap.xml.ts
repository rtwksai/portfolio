import { getCollection } from "astro:content";
import type { APIContext } from "astro";

/** The pages that a search engine can list. The mock pages under /x/ are not in it. */
export async function GET({ site }: APIContext) {
  const posts = await getCollection("log", (p) => !p.data.draft);
  const urls = [
    ...["", "blog/", "til/", "now/", "about/", "guestbook/"].map((path) => ({ path, day: "" })),
    ...posts.map((p) => ({ path: `blog/${p.id}/`, day: p.data.date.toISOString().slice(0, 10) })),
  ];
  const rows = urls.map((u) => `<url><loc>${new URL(u.path, site).href}</loc>${u.day && `<lastmod>${u.day}</lastmod>`}</url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rows}</urlset>`, { headers: { "Content-Type": "application/xml" } });
}
