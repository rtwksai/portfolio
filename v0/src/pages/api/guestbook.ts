import type { APIContext } from "astro";
import { env } from "cloudflare:workers";
import { LIMITS, hashIp, validate } from "../../lib/guestbook";

export const prerender = false;

/** Ordinary form POST — no JSON, no fetch, no client transport code. The canvas
 *  writes its stroke data into a hidden input, so JS enhances the *input* and
 *  never the submit path. One code path, works with JS off. */
export async function POST({ request, clientAddress, redirect }: APIContext) {
  const db = env.DB as D1Database | undefined;
  if (!db) return back(redirect, "Guestbook is offline — no database bound.");

  const form = await request.formData();
  const get = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v : undefined;
  };

  // Honeypot: a field hidden from people, irresistible to naive bots.
  if (get("website_url")) return redirect("/guestbook?ok=1", 303);

  const turnstileError = await verifyTurnstile(get("cf-turnstile-response"), clientAddress);
  if (turnstileError) return back(redirect, turnstileError);

  const result = validate({
    name: get("name"),
    url: get("url"),
    message: get("message"),
    strokes: get("strokes"),
    stickers: get("stickers"),
    card_style: get("card_style"),
  });
  if ("error" in result) return back(redirect, result.error);

  // Secrets are set with `wrangler secret put`, so they are not in the generated Env.
  const secrets = env as unknown as { GUESTBOOK_SALT?: string; TURNSTILE_SECRET?: string };
  const salt = secrets.GUESTBOOK_SALT ?? "dev-salt";
  const ip_hash = await hashIp(clientAddress ?? "0.0.0.0", salt);

  const dayAgo = Date.now() - 86_400_000;
  const { results } = await db
    .prepare("SELECT COUNT(*) AS n FROM entries WHERE ip_hash = ? AND created_at > ?")
    .bind(ip_hash, dayAgo)
    .all<{ n: number }>();
  if ((results?.[0]?.n ?? 0) >= LIMITS.perDay)
    return back(redirect, `That's ${LIMITS.perDay} today. Come back tomorrow.`);

  const v = result.value;
  const inserted = await db
    .prepare(
      `INSERT INTO entries (name, url, message, strokes, stickers, card_style, created_at, ip_hash)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?) RETURNING id`,
    )
    .bind(v.name, v.url, v.message, v.strokes, v.stickers, v.card_style, Date.now(), ip_hash)
    .first<{ id: number }>();

  return redirect(`/guestbook?ok=1#entry-${inserted?.id ?? ""}`, 303);
}

/** Bounce back to the form with the reason, so the no-JS path can show it. */
function back(redirect: APIContext["redirect"], error: string) {
  return redirect(`/guestbook?error=${encodeURIComponent(error)}#sign`, 303);
}

/** Only enforced once TURNSTILE_SECRET exists, so local dev needs no keys. */
async function verifyTurnstile(token: string | undefined, ip: string | undefined) {
  const secret = (env as unknown as { TURNSTILE_SECRET?: string }).TURNSTILE_SECRET;
  if (!secret) return null;
  if (!token) return "Captcha missing — try again.";

  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success ? null : "Captcha didn't check out — try again.";
  } catch {
    // Don't lose someone's message because Cloudflare had a bad second.
    return null;
  }
}
