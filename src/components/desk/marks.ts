// Marks of the desk guestbook: the tray of ready-made drawings, the guests that come with the page, and the visitor's own marks.
// The guestbook page and the garden strip of the home page share it. It runs at build time and in the browser.

/** The inks of the tray. Each ink has a second colour for a small part, such as the middle of a flower. */
export const INKS: Record<string, string> = { red: "sun", blue: "sun", sun: "red", pink: "blue", leaf: "pink" };

const G = "var(--leaf)", PEN = 'stroke="var(--ink)" stroke-linecap="round" stroke-linejoin="round"', C2 = 'fill="var(--c2,var(--sun))"';
const stem = (d: string, w = 3.2) => `<path d="${d}" fill="none" stroke="${G}" stroke-width="${w}" stroke-linecap="round"/>`;
const leaf = (x: number, y: number, d: number, w = 16) => `<path d="M${x} ${y}q${d * w * 0.5} ${-w * 0.9} ${d * w} ${-w * 0.35}q${-d * w * 0.35} ${w * 0.75} ${-d * w} ${w * 0.35}z" fill="${G}"/>`;
const ring = (n: number, shape: string, cx: number, cy: number) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${(i * 360) / n} ${cx} ${cy})">${shape}</g>`).join("");
// A clear box takes the pointer, so a thin stem is not the only thing to hit.
const hit = (x: number, y: number, w: number, h: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0000"/>`;

type Art = { name: string; w: number; h: number; /** Width of the view in the bed. A wider view makes the drawing smaller. */ bw?: number; d: string };
/** The tray. A drawing stands on the bottom edge of its box. currentColor is the ink that the visitor picks. */
export const ART: Record<string, Art> = {
  daisy: { name: "daisy", w: 80, h: 150, d: hit(16, 12, 56, 138) + stem("M40 150Q35 96 44 44") + leaf(38.3, 118, 1) + leaf(38.5, 96, -1)
    + ring(8, '<ellipse cx="44" cy="28" rx="6" ry="14"/>', 44, 42) + `<circle cx="44" cy="42" r="7" ${C2}/>` },
  tulip: { name: "tulip", w: 80, h: 132, d: hit(20, 18, 40, 114) + stem("M40 132Q43 90 39 50") + `<path d="M40 130C31 112 24 96 22 76c11 9 17 28 18 54zM41 130c8-13 14-26 15-42-10 9-14 25-15 42z" fill="${G}"/>`
    + '<path d="M28 46c-3-14 2-22 4-26l7 9 7-9c2 4 7 12 4 26-5 8-17 8-22 0z"/>' },
  rose: { name: "rose", w: 80, h: 142, d: hit(18, 18, 44, 124) + stem("M40 142Q45 96 40 58") + leaf(42, 115, 1) + leaf(42.5, 94, -1)
    + '<circle cx="40" cy="40" r="20"/><g fill="none" stroke="var(--sheet)" stroke-opacity=".6" stroke-width="1.6"><circle cx="41" cy="41" r="6"/><circle cx="39" cy="40" r="11"/><circle cx="41" cy="39" r="16"/></g>' },
  tall: { name: "tall flower", w: 80, h: 180, d: hit(6, 8, 68, 172) + stem("M40 180Q47 112 40 52") + leaf(43, 140, 1, 20) + leaf(43.5, 108, -1, 20)
    + ring(12, '<ellipse cx="40" cy="22" rx="5" ry="13"/>', 40, 44) + '<circle cx="40" cy="44" r="13" fill="var(--kraft2)"/><circle cx="40" cy="44" r="7.5" fill="none" stroke="var(--ink)" stroke-opacity=".3" stroke-width="2.2" stroke-dasharray=".1 4.6" stroke-linecap="round"/>' },
  bells: { name: "bellflower", w: 80, h: 142, d: hit(14, 30, 58, 112) + stem("M34 142Q26 52 62 36") + leaf(32.5, 122, 1) + leaf(32.5, 106, -1) + stem("M46.7 48.6q4 1 4.5 5M37 70.5q7 0 9 6", 2)
    + '<path d="M62 37c-6 1-8 6-8 13l4-2.5 4 3 4-3 4 2.5c0-7-2-12-8-13zM51 53c-6 1-8 6-8 13l4-2.5 4 3 4-3 4 2.5c0-7-2-12-8-13zM46 76c-6 1-8 6-8 13l4-2.5 4 3 4-3 4 2.5c0-7-2-12-8-13z"/>' },
  berry: { name: "berries", w: 80, h: 122, d: hit(18, 22, 48, 100) + stem("M40 122Q37 84 42 54") + leaf(38.9, 100, 1) + leaf(39.1, 82, -1) + stem("M42 54L29 40M42 54L44 33M42 54L57 43", 2)
    + '<circle cx="28" cy="38" r="7"/><circle cx="44" cy="30" r="7"/><circle cx="58" cy="41" r="7"/>' },
  cactus: { name: "cactus", w: 80, h: 100, bw: 92, d: hit(10, 14, 60, 86) + stem("M30 74h-7q-7 0-7-7V54M50 64h7q7 0 7-7V46", 10) + `<path d="M29 100V42a11 11 0 0 1 22 0v58z" fill="${G}"/>`
    + '<path d="M36 50v5M45 60v5M37 74v5M45 86v5M16 60v4M64 52v4" stroke="var(--sheet)" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>'
    + ring(5, '<circle cx="40" cy="20.5" r="4.6"/>', 40, 26) + `<circle cx="40" cy="26" r="3.2" ${C2}/>` },
  shroom: { name: "mushrooms", w: 80, h: 76, bw: 104, d: hit(4, 12, 72, 64) + '<path d="M27 76c1-10 1-20-1-28h16c-2 8-2 18-1 28zM62 76c0-5 0-8-1-11h8c-1 3-1 6-1 11z" fill="var(--kraft)"/>'
    + '<path d="M6 50C6 28 19 13 34 13s28 15 28 37c-8 4-48 4-56 0zM55 66c0-8 4-12 10-12s10 4 10 12c-4 2-16 2-20 0z"/>'
    + '<g fill="var(--sheet)" fill-opacity=".85"><circle cx="22" cy="36" r="5"/><circle cx="38" cy="25" r="4"/><circle cx="49" cy="39" r="4"/><circle cx="33" cy="43" r="2.5"/><circle cx="64" cy="60" r="2"/></g>' },
  reeds: { name: "reeds", w: 80, h: 164, d: hit(10, 16, 60, 148) + `<path d="M37 164C32 134 22 112 10 100c13 6 23 30 29 64zM43 164c5-30 15-52 27-64-13 6-23 30-29 64z" fill="${G}"/>`
    + stem("M40 164Q41 90 39 16M31 164Q28 104 23 46M49 164Q53 112 58 58", 2.6)
    + '<rect x="35" y="26" width="9.5" height="30" rx="4.75"/><rect x="19.5" y="54" width="9" height="26" rx="4.5" transform="rotate(-5 24 67)"/><rect x="52" y="66" width="9" height="26" rx="4.5" transform="rotate(5 56.5 79)"/>' },
  tree: { name: "small tree", w: 80, h: 152, bw: 74, d: hit(6, 22, 68, 130) + '<path d="M35 152c2-18 2-38 0-58h10c-2 20-2 40 0 58z" fill="var(--kraft2)"/>'
    + `<g fill="${G}"><circle cx="40" cy="52" r="26"/><circle cx="22" cy="68" r="16"/><circle cx="58" cy="68" r="16"/><circle cx="27" cy="38" r="15"/><circle cx="54" cy="38" r="15"/><circle cx="40" cy="82" r="14"/></g>`
    + '<circle cx="28" cy="52" r="5"/><circle cx="47" cy="40" r="5"/><circle cx="57" cy="66" r="5"/><circle cx="39" cy="72" r="5"/><circle cx="21" cy="73" r="5"/>' },
  carrot: { name: "carrot", w: 80, h: 66, bw: 118, d: hit(22, 4, 36, 62) + `<path d="M40 52C31 42 25 28 27 12c8 9 13 24 13 40zM40 52c9-10 15-24 13-40-8 9-13 24-13 40zM40 52c-5-15-5-31 0-46 5 15 5 31 0 46z" fill="${G}"/>`
    + '<path d="M27 66c0-10 5-17 13-17s13 7 13 17z"/><path d="M33 58h6M42 62h6" stroke="var(--sheet)" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/>' },
  snail: { name: "snail", w: 96, h: 62, bw: 132, d: hit(6, 8, 86, 54) + `<path d="M22 58c-8 0-12-5-12-12 0-8 3-18 9-18 5 0 7 5 7 11 0 5 3 8 8 8h44c8 0 12 4 12 11z" fill="var(--sheet)" stroke-width="3" ${PEN}/>`
    + `<circle cx="54" cy="32" r="19" stroke-width="3" ${PEN}/><path d="M51 32a4 4 0 0 1 8 0a8 8 0 0 1-16 0a12 12 0 0 1 24 0M16 29l-4-12M22 29l3-12M13.5 45q3 2 6 0" fill="none" stroke-width="2.4" ${PEN}/>`
    + '<g fill="var(--ink)"><circle cx="12" cy="16" r="2.6"/><circle cx="25" cy="16" r="2.6"/></g>' },
  bird: { name: "bird", w: 80, h: 78, bw: 116, d: hit(2, 14, 74, 64) + `<path d="M34 58v16M46 58v16M29 75h9M41 75h9" fill="none" stroke-width="3" ${PEN}/><path d="M58 40l16-9-3 17z" stroke-width="3" ${PEN}/>`
    + `<path d="M12 40c0-14 11-24 25-24s25 10 25 23c0 13-11 22-26 22S12 53 12 40z" stroke-width="3" ${PEN}/><path d="M34 40c7-6 17-5 21 1-5 9-15 9-21-1z" fill="var(--sheet)" fill-opacity=".35" stroke-width="2.4" ${PEN}/>`
    + `<path d="M14 34L3 38l11 5z" ${C2} stroke-width="2.4" ${PEN}/><circle class="open" cx="25" cy="33" r="2.4" fill="var(--ink)"/><path class="shut" d="M22 33q3 2.5 6 0" fill="none" stroke-width="2.2" ${PEN}/>` },
  frog: { name: "frog", w: 88, h: 58, bw: 126, d: hit(4, 12, 80, 46) + `<path d="M6 56h16M66 56h16" stroke-width="3" ${PEN}/><path d="M10 56c-2-20 12-32 34-32s36 12 34 32z" stroke-width="3" ${PEN}/>`
    + `<g fill="var(--sheet)" stroke-width="3" ${PEN}><circle cx="28" cy="22" r="9"/><circle cx="60" cy="22" r="9"/></g><g class="open" fill="var(--ink)"><circle cx="29" cy="22" r="3"/><circle cx="59" cy="22" r="3"/></g>`
    + `<path class="shut" d="M22 23q6 4 12 0M54 23q6 4 12 0" fill="none" stroke-width="2.4" ${PEN}/><path d="M32 43q12 7 24 0" fill="none" stroke-width="2.6" ${PEN}/>` },
};

/** One drawing of the tray as SVG markup. `tight` fits the view to the drawing, for the tray. Without an ink it takes the colour around it. */
export function artSVG(id: string, ink?: string, tight = false) {
  const a = ART[id], W = tight ? a.w : (a.bw ?? a.w);
  return `<svg viewBox="${(a.w - W) / 2} 0 ${W} ${a.h}" preserveAspectRatio="xMidYMax meet" fill="currentColor" aria-hidden="true"${ink ? ` style="color:var(--${ink});--c2:var(--${INKS[ink]})"` : ""}>${a.d}</svg>`;
}

// The stand-in for a scan that has no picture. The cat has two pairs of eyes, and the theme shows one pair.
export const DOODLE = '<svg viewBox="0 0 96 84" fill="none" stroke="var(--blue)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="10" y="6" width="76" height="76" fill="#0000" stroke="none"/>'
  + '<path d="M72 54c12-4 16-14 10-23M30 60v20M46 61v19M64 60v20M38.5 37.5Q43 36 48 36c17 0 25 10 23 24H24q-1.5-7 0-15M14 23L13 8l10 9M29 16l9-8-1 15M24 35q2 2.5 4 0"/><circle cx="26" cy="31" r="14"/>'
  + '<path class="open" d="M21 30v.5M31 30v.5"/><path class="shut" d="M19 30q2 2 4 0M29 30q2 2 4 0" stroke-width="2.2"/></svg>';

/** The most letters of a name and of a note, and the most marks that one browser keeps. The form and the storage check share them. */
export const LIMITS = { name: 24, msg: 280, keep: 60 };

type Base = { name: string; msg: string; at: number; seed?: number };
/** A scan without `src` shows the stand-in doodle. */
export type Mark = Base & ({ kind: "pick"; art: string; ink: string } | { kind: "scan"; src?: string; w?: number; h?: number });

/** The guests that come with the page, newest first. The list is empty until the guestbook has a database. */
export const GUESTS: Mark[] = [];

/** The drawing of a mark from the tray, or the stand-in doodle. */
export const drawing = (m: Mark) => (m.kind === "pick" ? artSVG(m.art, m.ink) : DOODLE);

/* ── the visitor's own marks ── */
// ponytail: marks live in localStorage. The real site stores them in D1 behind /api/guestbook, and a scan waits for approval.
const KEY = "desk-marks";
const str = (v: unknown, max: number): v is string => typeof v === "string" && v.length <= max;
const px = (v: unknown) => Number.isInteger(v) && (v as number) > 0 && (v as number) <= 320;
// Storage is not trusted. A name and a note have a most length, a drawing and an ink must be in the tray, and a scan must be a small PNG data URL.
const ok = (m: any): m is Mark => !!m && str(m.name, LIMITS.name) && str(m.msg, LIMITS.msg) && Number.isFinite(m.at)
  && (m.kind === "pick" ? Object.hasOwn(ART, m.art) && Object.hasOwn(INKS, m.ink)
    : m.kind === "scan" && str(m.src, 4e5) && m.src.startsWith("data:image/png;base64,") && px(m.w) && px(m.h));

/** The newest marks that this browser holds: six for the strip of the home page, and more when the register asks. */
export function readMarks(keep = 6): Mark[] {
  let v: unknown;
  try { v = JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch {}
  return (Array.isArray(v) ? v : []).filter(ok).slice(-Math.min(keep, LIMITS.keep));
}
/** Returns false when the browser has no room for the marks. */
export function saveMarks(marks: Mark[]) {
  try { localStorage.setItem(KEY, JSON.stringify(marks)); return true; } catch { return false; }
}
