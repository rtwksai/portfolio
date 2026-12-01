// Screenshot both themes at a few widths. Dev-only helper.
//   node scripts/shoot.mjs [path] [outdir]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const path = process.argv[2] ?? "/";
const out = process.argv[3] ?? "shots";
const base = process.env.BASE ?? "http://localhost:4321";
const slug = path.replace(/\W+/g, "_").replace(/^_|_$/g, "") || "home";

mkdirSync(out, { recursive: true });
// ponytail: use the Chrome that's already installed instead of downloading
// Playwright's own build. Swap to chromium.launch() if you ever need a pinned one.
const browser = await chromium.launch({ channel: "chrome" });
for (const [theme, colorScheme] of [
  ["paper", "light"],
  ["night", "dark"],
]) {
  // 420 catches the single-column collapse; 820 is the two-column layout.
  for (const width of [820, 420]) {
    const page = await browser.newPage({ colorScheme, viewport: { width, height: 1100 } });
    await page.addStyleTag({ content: "astro-dev-toolbar { display: none !important }" }).catch(() => {});
    await page.goto(base + path, { waitUntil: "networkidle" });
    await page.addStyleTag({ content: "astro-dev-toolbar { display: none !important }" });
    await page.screenshot({ path: `${out}/${slug}-${theme}-${width}.png`, fullPage: true });
    await page.close();
  }
}
await browser.close();
console.log(`wrote ${out}/${slug}-{paper,night}-{820,420}.png`);
