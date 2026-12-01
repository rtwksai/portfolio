// axe pass over every route, in both themes.
//   node scripts/a11y.mjs
import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";

const BASE = process.env.BASE ?? "http://localhost:4321";
const ROUTES = [
  "/",
  "/log",
  "/log/dynamic_clocks",
  "/notes",
  "/notes/interval-tree-clocks",
  "/projects",
  "/shelf",
  "/now",
  "/guestbook",
  "/colophon",
];

const browser = await chromium.launch({ channel: "chrome" });
let total = 0;

for (const colorScheme of ["light", "dark"]) {
  // axe requires a real context, not browser.newPage()
  const ctx = await browser.newContext({ colorScheme, viewport: { width: 820, height: 900 } });
  for (const route of ROUTES) {
    const page = await ctx.newPage();
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      // the dev toolbar is not part of the site
      .exclude("astro-dev-toolbar")
      .analyze();
    if (violations.length) {
      total += violations.length;
      console.log(`\n${colorScheme} ${route}`);
      for (const v of violations) {
        console.log(`  [${v.impact}] ${v.id}: ${v.help}`);
        for (const n of v.nodes.slice(0, 3)) console.log(`      ${n.target.join(" ")}`);
      }
    }
    await page.close();
  }
  await ctx.close();
}

await browser.close();
console.log(total ? `\n${total} violation group(s)` : "\nno violations in either theme");
process.exit(total ? 1 : 0);
