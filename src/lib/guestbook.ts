/** Shared between the form, the API route and the render path. One source of
 *  truth for limits, so the client can't offer something the server rejects. */

export const LIMITS = {
  name: 40,
  url: 200,
  message: 500,
  strokeBytes: 8 * 1024,
  points: 4000,
  stickers: 12,
  perDay: 3,
} as const;

/** The canvas coordinate space. Drawings are stored in these units and scale
 *  with the card, so a scribble drawn on a phone still fits on a desktop. */
export const CANVAS = { w: 400, h: 160 } as const;

/** Stickers are glyphs, not images — themeable, weightless, no upload path.
 *  Set in the PROSE face, not jgs7: jgs7's symbols are 7x8px pixel art that reads
 *  as noise at any size, while Sligoil draws these as clean outlines and covers
 *  every one of them. Index into this array is what gets stored. */
export const STICKERS = ["☺", "♥", "♦", "♣", "♠", "★", "◆", "●", "○", "▲", "♫", "■"] as const;

export const CARD_STYLES = ["plain", "ruled", "grid", "shade"] as const;
export type CardStyle = (typeof CARD_STYLES)[number];

export type Sticker = { s: number; x: number; y: number; r: number };
/** One stroke is a flat [x,y,x,y,…] run, which is roughly half the JSON of
 *  an array of {x,y} objects. */
export type Stroke = number[];

export interface Entry {
  id: number;
  name: string;
  url: string | null;
  message: string | null;
  strokes: Stroke[];
  stickers: Sticker[];
  card_style: CardStyle;
  created_at: number;
}

/** Rows come back from D1 with strokes/stickers as JSON text. */
export function parseRow(row: Record<string, unknown>): Entry {
  return {
    id: Number(row.id),
    name: String(row.name),
    url: (row.url as string) || null,
    message: (row.message as string) || null,
    strokes: safeJson<Stroke[]>(row.strokes as string, []),
    stickers: safeJson<Sticker[]>(row.stickers as string, []),
    card_style: (CARD_STYLES as readonly string[]).includes(row.card_style as string)
      ? (row.card_style as CardStyle)
      : "plain",
    created_at: Number(row.created_at),
  };
}

function safeJson<T>(s: string | null, fallback: T): T {
  if (!s) return fallback;
  try {
    return JSON.parse(s) as T;
  } catch {
    return fallback;
  }
}

export type Validated = {
  name: string;
  url: string | null;
  message: string | null;
  strokes: string | null;
  stickers: string | null;
  card_style: CardStyle;
};

/** Server-side validation. Returns an error string, or the row to insert.
 *  Everything is treated as hostile: this is an open form on the public web. */
export function validate(form: {
  name?: string;
  url?: string;
  message?: string;
  strokes?: string;
  stickers?: string;
  card_style?: string;
}): { error: string } | { value: Validated } {
  const name = (form.name ?? "").trim();
  if (!name) return { error: "A name, or something like one." };
  if (name.length > LIMITS.name) return { error: `Name over ${LIMITS.name} characters.` };

  const message = (form.message ?? "").trim();
  if (message.length > LIMITS.message)
    return { error: `Message over ${LIMITS.message} characters.` };

  let url: string | null = (form.url ?? "").trim() || null;
  if (url) {
    if (url.length > LIMITS.url) return { error: `URL over ${LIMITS.url} characters.` };
    if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
    try {
      const u = new URL(url);
      // No javascript:, no data:, no file: — parsed, not regexed.
      if (u.protocol !== "http:" && u.protocol !== "https:") return { error: "Links only." };
      url = u.toString();
    } catch {
      return { error: "That URL doesn't parse." };
    }
  }

  // Strokes: shape-check every number rather than trusting the client's JSON.
  let strokes: string | null = null;
  if (form.strokes) {
    if (form.strokes.length > LIMITS.strokeBytes) return { error: "Drawing too big." };
    let raw: unknown;
    try {
      raw = JSON.parse(form.strokes);
    } catch {
      return { error: "Drawing didn't parse." };
    }
    if (!Array.isArray(raw)) return { error: "Drawing didn't parse." };
    let count = 0;
    const clean: Stroke[] = [];
    for (const s of raw) {
      if (!Array.isArray(s) || s.length < 2 || s.length % 2 !== 0) continue;
      const pts = s.map(Number);
      if (pts.some((n) => !Number.isFinite(n))) return { error: "Drawing didn't parse." };
      count += pts.length / 2;
      if (count > LIMITS.points) return { error: "Drawing too detailed." };
      clean.push(
        pts.map((n, i) => clamp(Math.round(n), 0, i % 2 === 0 ? CANVAS.w : CANVAS.h)),
      );
    }
    strokes = clean.length ? JSON.stringify(clean) : null;
  }

  let stickers: string | null = null;
  if (form.stickers) {
    let raw: unknown;
    try {
      raw = JSON.parse(form.stickers);
    } catch {
      return { error: "Stickers didn't parse." };
    }
    if (!Array.isArray(raw)) return { error: "Stickers didn't parse." };
    const clean: Sticker[] = raw.slice(0, LIMITS.stickers).flatMap((s: any) => {
      const idx = Number(s?.s);
      if (!Number.isInteger(idx) || idx < 0 || idx >= STICKERS.length) return [];
      return [
        {
          s: idx,
          x: clamp(Math.round(Number(s.x) || 0), 0, CANVAS.w),
          y: clamp(Math.round(Number(s.y) || 0), 0, CANVAS.h),
          r: clamp(Math.round(Number(s.r) || 0), -30, 30),
        },
      ];
    });
    stickers = clean.length ? JSON.stringify(clean) : null;
  }

  if (!message && !strokes && !stickers)
    return { error: "Leave something — a word, a scribble, a sticker." };

  const card_style = (CARD_STYLES as readonly string[]).includes(form.card_style ?? "")
    ? (form.card_style as CardStyle)
    : "plain";

  return { value: { name, url, message: message || null, strokes, stickers, card_style } };
}

function clamp(n: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, n));
}

/** Rate limiting needs to distinguish visitors without storing who they are. */
export async function hashIp(ip: string, salt: string) {
  const data = new TextEncoder().encode(`${ip}${salt}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
