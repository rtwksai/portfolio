// End-to-end guestbook check: draw with a real pointer, place a sticker, submit,
// then repeat with JavaScript disabled. Run against a dev server.
//   node scripts/test-guestbook.mjs
import { chromium } from "playwright";

const BASE = process.env.BASE ?? "http://localhost:4320";
const browser = await chromium.launch({ channel: "chrome" });
let failures = 0;
const check = (label, pass, extra = "") => {
  console.log(`${pass ? "ok  " : "FAIL"} ${label}${extra ? ` — ${extra}` : ""}`);
  if (!pass) failures++;
};

// ── with JS: draw two strokes, place a sticker, undo it, place again, submit ──
{
  const page = await browser.newPage({ colorScheme: "light" });
  await page.goto(`${BASE}/guestbook`, { waitUntil: "networkidle" });

  const scribble = page.locator("#scribble");
  check("scribble pad revealed when JS runs", await scribble.isVisible());
  check("hint visible on an empty pad", await page.locator(".scribble__hint").isVisible());

  const pad = page.locator("#pad");
  const box = await pad.boundingBox();
  // a deliberate zigzag, drawn as a human would
  const draw = async (pts) => {
    await page.mouse.move(box.x + pts[0][0], box.y + pts[0][1]);
    await page.mouse.down();
    for (const [x, y] of pts.slice(1)) await page.mouse.move(box.x + x, box.y + y, { steps: 8 });
    await page.mouse.up();
  };
  await draw([
    [40, 100],
    [90, 40],
    [140, 110],
    [190, 30],
  ]);
  await draw([
    [240, 40],
    [300, 110],
  ]);

  const strokes = JSON.parse((await page.locator("#strokes").inputValue()) || "[]");
  check("two strokes captured", strokes.length === 2, `got ${strokes.length}`);
  check(
    "stroke points land inside the canvas box",
    strokes.flat().every((n) => Number.isInteger(n) && n >= 0 && n <= 400),
  );
  check("hint hidden once drawn", !(await page.locator(".scribble__hint").isVisible()));

  await page.locator('[data-sticker="4"]').click();
  check(
    "sticker button reports pressed",
    (await page.locator('[data-sticker="4"]').getAttribute("aria-pressed")) === "true",
  );
  await pad.click({ position: { x: 340, y: 30 } });
  check("sticker placed", JSON.parse(await page.locator("#stickers").inputValue()).length === 1);
  check(
    "sticker button released after placing",
    (await page.locator('[data-sticker="4"]').getAttribute("aria-pressed")) === "false",
  );

  await page.locator("#undo").click();
  check("undo removes the sticker first", (await page.locator("#stickers").inputValue()) === "");
  await page.locator('[data-sticker="6"]').click();
  await pad.click({ position: { x: 300, y: 120 } });

  await page.fill("#name", "Playwright");
  await page.fill("#message", "drew this with a mouse");
  await page.selectOption("#card_style", "shade");
  await page.click(".submit");
  await page.waitForURL(/guestbook\?ok=1/, { timeout: 15000 }).catch(() => {});
  check("submit redirected to ?ok=1", /ok=1/.test(page.url()), page.url());

  const card = page.locator(".card", { hasText: "drew this with a mouse" }).first();
  check("entry appears on the wall", await card.isVisible());
  check("drawing rendered as SVG polylines", (await card.locator("polyline").count()) === 2);
  check("sticker rendered", (await card.locator(".card__sticker").count()) === 1);
  await page.close();
}

// ── without JS: the pad must be hidden and the plain form must still work ──
{
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/guestbook`);
  check("pad stays hidden without JS", !(await page.locator("#scribble").isVisible()));
  check("existing entries still readable without JS", (await page.locator(".card").count()) > 0);

  await page.fill("#name", "NoScript");
  await page.fill("#message", "posted with javascript off");
  await page.click(".submit");
  await page.waitForURL(/guestbook/, { timeout: 15000 }).catch(() => {});
  check("no-JS submit accepted", /ok=1/.test(page.url()), page.url());
  check(
    "no-JS entry rendered",
    await page.locator(".card", { hasText: "posted with javascript off" }).first().isVisible(),
  );
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} failure(s)` : "\nall good");
process.exit(failures ? 1 : 0);
