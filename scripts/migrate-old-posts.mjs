// One-shot migration off the old Next.js + Chakra site. Disposable — delete once
// the two posts read correctly. Run: node scripts/migrate-old-posts.mjs
import TurndownService from "turndown";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const SRC = process.argv[2]; // dir holding post1.html / post2.html
const POSTS = [
  {
    file: "post1.html",
    slug: "dynamic_clocks",
    title: "Causality and clocks in a dynamic distributed setting",
    date: "2022-02-13",
    description:
      "Lamport and vector clocks don't scale in a dynamic setting because of the actor burst problem. Interval Tree Clocks do.",
    tags: ["distributed-systems", "clocks"],
  },
  {
    file: "post2.html",
    slug: "building_custom_containers",
    title: "Unpacking containers: a 101 to building your own isolated environments",
    date: "2022-12-07",
    description:
      "What isolation actually is, by building a container from namespaces, cgroups and chroot rather than reaching for Docker.",
    tags: ["containers", "linux"],
  },
];

const td = new TurndownService({
  headingStyle: "atx",
  codeBlockStyle: "fenced",
  bulletListMarker: "-",
  emDelimiter: "_",
});
// Chakra rendered headings as <div> inside <hN>; unwrap so turndown sees the text.
td.addRule("unwrapDivs", {
  filter: ["div"],
  replacement: (content) => content,
});

mkdirSync("src/content/log", { recursive: true });

for (const p of POSTS) {
  let html = readFileSync(`${SRC}/${p.file}`, "utf8");
  const article = html.match(/<article[^>]*>([\s\S]*?)<\/article>/)?.[1];
  if (!article) throw new Error(`no <article> in ${p.file}`);

  let body = article
    .replace(/<style[\s\S]*?<\/style>/g, "") // emotion dumps stylesheets inline
    .replace(/<a[^>]*aria-label="anchor"[^>]*>#<\/a>/g, "")
    .replace(/<h1[\s\S]*?<\/h1>/, "") // title lives in frontmatter now
    .replace(/<img[^>]*src="data:[^"]*"[^>]*>/g, "") // next/image placeholder shims
    // /_next/image?url=%2Fblogs%2Fx%2Ff1.png&w=1920&q=75  ->  /blogs/x/f1.png
    .replace(/\/_next\/image\?url=([^"&]+)(&amp;|&)[^"]*/g, (_, u) => decodeURIComponent(u));

  let md = td.turndown(body).trim();
  // The byline survived as a stray line; drop everything before the first heading.
  md = md.replace(/^[\s\S]*?(?=^#{2,3} )/m, "");

  const fm = [
    "---",
    `title: "${p.title.replace(/"/g, '\\"')}"`,
    `description: "${p.description.replace(/"/g, '\\"')}"`,
    `date: ${p.date}`,
    `tags: [${p.tags.map((t) => `"${t}"`).join(", ")}]`,
    "---",
    "",
  ].join("\n");

  writeFileSync(`src/content/log/${p.slug}.md`, fm + md + "\n");
  console.log(`${p.slug}.md — ${md.length} chars, ${md.split("\n").length} lines`);
}
