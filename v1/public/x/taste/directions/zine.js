import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, ART, BASE_JS, L, fmtDate, isoWeek, code, rng, gfont, TODAY } from "../content.js";

const INK = "#141414";
const PAPER = "#f3f0e8";
const SPOTS = {
  pink: { spot: "#ff6fae", on: INK, mark: "#ffa6cf" },
  blue: { spot: "#2f5bd3", on: PAPER, mark: "#adc4ff" },
  green: { spot: "#4fd46c", on: INK, mark: "#a6eeb2" },
};
const TYPES = {
  "bagel+atkinson": {
    links: gfont("Bagel+Fat+One", "Special+Elite", "Atkinson+Hyperlegible+Next:ital,wght@0,400..800;1,400..800", "Caveat+Brush", "Rubik+Mono+One"),
    display: '"Bagel Fat One", sans-serif', body: '"Atkinson Hyperlegible Next", system-ui, sans-serif', type: '"Special Elite", monospace', hand: '"Caveat Brush", cursive',
    mix: ["'Bagel Fat One'", "'Special Elite'", "'Atkinson Hyperlegible Next'"], mixStyle: ["", "text-transform:uppercase", "font-weight:800;font-style:italic"],
    size: "18px", lh: 1.6, hand1: "23px",
  },
  "dela+courier": {
    links: gfont("Dela+Gothic+One", "Courier+Prime:ital,wght@0,400;0,700;1,400", "Permanent+Marker", "Special+Elite", "Rubik+Mono+One"),
    display: '"Dela Gothic One", sans-serif', body: '"Courier Prime", monospace', type: '"Courier Prime", monospace', hand: '"Permanent Marker", cursive',
    mix: ["'Dela Gothic One'", "'Courier Prime'", "'Permanent Marker'"], mixStyle: ["", "font-weight:700;text-transform:uppercase", ""],
    size: "17.5px", lh: 1.6, hand1: "19px",
  },
};

const f = (n) => Math.round(n * 10) / 10;
const pt = (p) => `${f(p[0])},${f(p[1])}`;
// Closed Catmull-Rom through the points, as cubic Béziers: a wobbly hand-cut outline.
const smooth = (p) => {
  const n = p.length;
  let d = `M${pt(p[0])}`;
  for (let i = 0; i < n; i++) {
    const [p0, p1, p2, p3] = [p[(i - 1 + n) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]];
    d += `C${pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6])} ${pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6])} ${pt(p2)}`;
  }
  return d + "Z";
};
const poly = (p) => `M${p.map(pt).join("L")}Z`;

const shapePath = (shape, w, h, seed) => {
  const r = rng(seed), j = (a) => (r() - 0.5) * 2 * a;
  const cx = w / 2, cy = h / 2, m = 8;
  if (shape === "circle") {
    return smooth(Array.from({ length: 20 }, (_, i) => {
      const t = (i / 20) * Math.PI * 2, k = 1 + j(0.022);
      return [cx + Math.cos(t) * (cx - m) * k, cy + Math.sin(t) * (cy - m) * k];
    }));
  }
  if (shape === "star") {
    return poly(Array.from({ length: 26 }, (_, i) => {
      const t = (i / 26) * Math.PI * 2 - Math.PI / 2, k = (i % 2 ? 0.78 : 1) + j(0.035);
      return [cx + Math.cos(t) * (cx - m) * k, cy + Math.sin(t) * (cy - m) * k];
    }));
  }
  if (shape === "ticket") {
    const q = () => j(1.5), n = 13;
    return `M${pt([m + q(), m + q()])}L${pt([w - m + q(), m + q()])}L${f(w - m)},${f(cy - n)}A${n} ${n} 0 0 0 ${f(w - m)},${f(cy + n)}L${pt([w - m + q(), h - m + q()])}L${pt([m + q(), h - m + q()])}L${m},${f(cy + n)}A${n} ${n} 0 0 0 ${m},${f(cy - n)}Z`;
  }
  // tape: a label strip with torn zigzag ends
  const p = [];
  const teeth = Math.max(3, Math.round((h - 2 * m) / 11));
  for (let i = 0; i <= teeth; i++) p.push([w - m - (i % 2 ? 9 : 0) + j(1.5), m + ((h - 2 * m) * i) / teeth]);
  for (let i = teeth; i >= 0; i--) p.push([m + (i % 2 ? 9 : 0) + j(1.5), m + ((h - 2 * m) * i) / teeth]);
  return poly(p);
};

const FILLS = { spot: "var(--spot)", white: "#fffef9", kraft: "#d4bb93", ink: INK };
const stickerSVG = (shape, w, h, fill, seed) => {
  const d = shapePath(shape, w, h, seed);
  const perf = shape === "ticket" ? `<path d="M${f(w * 0.27)},${14} V${h - 14}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="3 5" fill="none"/>` : "";
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">
<path d="${d}" fill="#fffdf7" stroke="rgba(20,20,20,.28)" stroke-width="12" stroke-linejoin="round"/>
<path d="${d}" fill="#fffdf7" stroke="#fffdf7" stroke-width="10" stroke-linejoin="round"/>
<path d="${d}" fill="${FILLS[fill]}" transform="translate(2.4 1.8)"/>
<path d="${d}" fill="none" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>${perf}</svg>`;
};

// [shape, fill, w, h, x, y, rotation, html]
const sticker = ([shape, fill, w, h, x, y, rot, html], id, seed) =>
  `<div class="stk s-${shape} f-${fill}" data-id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;--r:${rot}deg">${stickerSVG(shape, w, h, fill, seed)}<div class="tx">${html}</div></div>`;

const STICKERS = {
  home: [
    ["star", "spot", 150, 150, 760, 126, -10, "hi!"],
    ["circle", "white", 160, 160, 1000, 560, 8, `IST<br><b data-clock>--:--</b><br>${ME.city}`],
    ["ticket", "kraft", 230, 100, 790, 660, -4, "filter coffee, 1:2.5"],
  ],
  about: [
    ["circle", "spot", 150, 150, 990, 150, 9, "CRED<br>since 2021"],
    ["star", "white", 170, 170, 800, 420, -8, `${PROJECTS.length} projects`],
    ["tape", "ink", 250, 70, 880, 660, 3, "Go · Python · Java"],
  ],
  now: [
    ["circle", "spot", 160, 160, 840, 160, -7, "Prateek Kuhad, on loop"],
    ["ticket", "kraft", 220, 96, 920, 420, 5, "coffee 1:2.5"],
    ["star", "white", 160, 160, 830, 560, 10, `updated<br><b>${isoWeek(NOW.updated).slice(5)}</b>`],
  ],
  blog: [
    ["star", "spot", 130, 130, 640, 150, 12, "new!"],
    ["circle", "white", 170, 170, 930, 330, -6, `${POSTS.reduce((n, p) => n + p[4], 0)} minutes of reading`],
    ["tape", "ink", 220, 66, 860, 600, -3, `${POSTS.length} posts`],
  ],
  notes: [
    ["circle", "white", 170, 170, 830, 150, -8, "seedling: just planted"],
    ["circle", "spot", 170, 170, 1000, 330, 6, "budding: growing"],
    ["ticket", "kraft", 240, 100, 840, 540, -3, "evergreen: mostly done"],
  ],
  til: [
    ["star", "spot", 150, 150, 860, 140, -9, "TIL"],
    ["ticket", "kraft", 230, 96, 900, 380, 4, `${TILS.length} since ${fmtDate(TILS.at(-1)[0]).slice(0, 6)}`],
    ["circle", "white", 160, 160, 820, 560, 7, "SKIP LOCKED!"],
  ],
};

// A piece of cut paper for each letter (letters: true) or each word.
const PAPERS = ["ink", "spot", "white", "news", "kraft"];
const ransom = (text, seed, T, letters = false) => {
  const r = rng(seed);
  let prev = "";
  const parts = letters ? text.split(/(\s)/).flatMap((w) => (w === " " ? [" "] : [...w])) : text.split(" ");
  const out = parts.map((p, i) => {
    if (p === " ") return '<span class="gap"></span>';
    let paper;
    do paper = PAPERS[Math.floor(r() * PAPERS.length)]; while (paper === prev);
    prev = paper;
    const face = Math.floor(r() * 3);
    const c = () => f(r() * 7);
    const clip = `polygon(${c()}% ${c()}%,${f(100 - c())}% ${c()}%,${f(100 - c() / 2)}% ${f(100 - c())}%,${c()}% ${f(100 - c() / 2)}%)`;
    const cs = letters ? (r() > 0.55 ? "text-transform:lowercase;" : "text-transform:uppercase;") : "";
    return `<span class="cut p-${paper}" style="font-family:${T.mix[face]};${T.mixStyle[face]};${cs}--r:${f((r() - 0.5) * 8)}deg;--y:${f((r() - 0.5) * 10)}px;clip-path:${clip}">${p}</span>`;
  });
  const html = letters ? out.join("").split('<span class="gap"></span>').map((w) => `<span class="word">${w}</span>`).join('<span class="gap"></span>') : out.join("");
  return `<span class="ransom${letters ? " letters" : ""}" aria-hidden="true">${html}</span>`;
};
const dymo = (text, seed) => {
  const r = rng(seed);
  return `<span class="dymo-h" aria-hidden="true">${text.split(" ").map((w, i) => `<span class="dy ${i % 3 === 1 ? "dy-spot" : ""}" style="--r:${f((r() - 0.5) * 5)}deg;--y:${f((r() - 0.5) * 8)}px">${w}</span>`).join("")}</span>`;
};
const heading = (text, k, seed, letters) => `<h1 class="title" aria-label="${text}">${k.headings === "ransom" ? ransom(text, seed, TYPES[k.type], letters) : dymo(text, seed)}</h1>`;

const wave = (() => {
  const r = rng(7);
  let d = "M0,6";
  for (let x = 0; x <= 240; x += 12) d += ` Q${x + 6},${f(2 + r() * 2)} ${x + 12},${f(5 + r() * 2)}`;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="12"><path d="${d}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/></svg>`)}")`;
})();
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`)}")`;

const GLYPH = {
  seedling: `<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M14 26V14" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 15C9 15 5 12 5 7c5 0 9 3 9 8zM14 13c0-5 4-8 9-8 0 5-4 8-9 8z" fill="var(--mark)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  budding: `<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M14 26V9" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 20c-4 0-7-2-8-6 4 0 7 2 8 6zM14 17c4 0 7-2 8-6-4 0-7 2-8 6z" fill="var(--mark)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 10c-3-1-3-6 0-8 3 2 3 7 0 8z" fill="var(--spot)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  evergreen: `<svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true"><path d="M14 2 6 12h4l-6 8h7v5h6v-5h7l-6-8h4z" fill="var(--mark)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
};

const css = (k) => {
  const S = SPOTS[k.spot], T = TYPES[k.type];
  return `
*{box-sizing:border-box}
:root{--ink:${INK};--paper:${PAPER};--spot:${S.spot};--on:${S.on};--mark:${S.mark};--display:${T.display};--body:${T.body};--type:${T.type};--hand:${T.hand};--mute:#4a463f}
html{background:var(--paper)}
body{margin:0;color:var(--ink);font:${T.size}/${T.lh} var(--body);-webkit-font-smoothing:antialiased}
body::after{content:"";position:fixed;inset:0;background:${GRAIN};opacity:.13;mix-blend-mode:multiply;pointer-events:none;z-index:900}
a{color:inherit;text-decoration:underline;text-decoration-color:var(--spot);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--mark)}
mark{background:linear-gradient(transparent 52%,var(--mark) 52% 92%,transparent 92%);color:inherit;padding:0 .1em}
code{font:.88em var(--type);background:#fffef9;border:1px solid #bdb6a6;padding:.05em .3em}
p{text-wrap:pretty}
h1,h2,h3{text-wrap:balance}
.page{position:relative;width:1180px;margin:0 auto;padding:26px 0 90px;min-height:100vh}

.mast{display:flex;align-items:flex-start;justify-content:space-between;gap:30px;margin-bottom:34px}
.stamp{display:flex;align-items:center;gap:14px;font:14px/1.35 var(--type);color:var(--mute)}
.stamp b{display:inline-block;background:var(--ink);color:var(--paper);font:400 22px/1 var(--display);padding:7px 10px 6px;transform:rotate(-3deg);text-decoration:none}
.stamp a{text-decoration:none}
.stamp a:hover{background:none}
.stamp .ck{font-variant-numeric:tabular-nums}
.tapes{display:flex;flex-wrap:wrap;gap:6px 4px;justify-content:flex-end;max-width:760px}
.tapes a{display:block;font:15px/1 var(--type);padding:9px 16px 8px;background:rgba(222,210,176,.82);text-decoration:none;transform:rotate(var(--r));clip-path:polygon(0 8%,4% 0,9% 10%,14% 0,100% 4%,97% 50%,100% 100%,92% 90%,86% 100%,0 96%,3% 50%)}
.tapes a:hover{background:var(--mark)}
.tapes a.on{background:var(--spot);color:var(--on)}

.title{margin:0 0 8px;line-height:1;font-weight:400}
.ransom{display:inline-flex;flex-wrap:wrap;align-items:center;gap:6px 2px;font-size:72px;line-height:1}
.ransom.letters{font-size:84px;width:760px}
.word{display:inline-flex;gap:2px;white-space:nowrap}
.cut{display:inline-block;padding:.08em .16em .02em;transform:translateY(var(--y)) rotate(var(--r))}
.gap{width:.32em}
.p-ink{background:var(--ink);color:var(--paper)}
.p-spot{background:var(--spot);color:var(--on)}
.p-white{background:#fffef9;color:var(--ink)}
.p-news{background:#d9d4c7 repeating-linear-gradient(transparent 0 6px,rgba(20,20,20,.07) 6px 7px);color:var(--ink)}
.p-kraft{background:#d4bb93;color:var(--ink)}
.dymo-h{display:inline-flex;flex-wrap:wrap;gap:12px 10px;align-items:center}
.dy{display:inline-block;font:400 40px/1 "Rubik Mono One",monospace;text-transform:uppercase;letter-spacing:.08em;background:var(--ink);color:#f7f5ef;padding:12px 26px 10px;transform:translateY(var(--y)) rotate(var(--r));text-shadow:0 1px 0 rgba(0,0,0,.7),0 -1px 0 rgba(255,255,255,.35);clip-path:polygon(0 0,100% 0,96% 50%,100% 100%,0 100%,4% 50%)}
.dy-spot{background:var(--spot);color:var(--on);text-shadow:0 1px 0 rgba(0,0,0,.25),0 -1px 0 rgba(255,255,255,.35)}

.main{width:680px;position:relative;z-index:2}
.kicker{font:15px/1.4 var(--type);color:var(--mute);margin:14px 0 0;font-variant-numeric:tabular-nums}
.lede{font-size:24px;line-height:1.45;margin:22px 0 0;max-width:30em}
.prose{max-width:64ch}
.sec{font:400 13px/1 var(--type);text-transform:uppercase;letter-spacing:.14em;margin:46px 0 14px;display:flex;align-items:center;gap:12px}
.sec::after{content:"";flex:1;height:12px;background:${wave} repeat-x left center}

.toc{list-style:none;margin:0;padding:0}
.toc li{display:grid;grid-template-columns:62px 1fr;align-items:baseline;padding:12px 0;background:${wave} repeat-x left bottom}
.toc .pg{font:15px var(--type);color:var(--mute);font-variant-numeric:tabular-nums}
.toc .nm{font:400 28px/1.1 var(--display)}
.toc .nm a{text-decoration-thickness:4px}
.toc .la{grid-column:2;color:var(--mute);font-size:.95em;margin-top:4px}

.taped{position:relative}
.taped::before,.taped::after{content:"";position:absolute;width:96px;height:26px;background:rgba(222,210,176,.8);top:-12px;left:-18px;transform:rotate(-28deg);z-index:2}
.taped::after{left:auto;right:-18px;transform:rotate(24deg)}
.taped.one::after{display:none}
.taped.one::before{left:50%;margin-left:-48px;top:-13px;transform:rotate(var(--t,-4deg))}
.xerox{position:absolute;left:790px;top:200px;width:350px;margin:0;transform:rotate(2deg);z-index:1}
.xerox .im{background:var(--mark);padding:12px;border:1px solid rgba(20,20,20,.25)}
.xerox img{display:block;width:100%;height:auto;aspect-ratio:1500/1193;filter:grayscale(1) contrast(1.7) brightness(1.08);mix-blend-mode:multiply}
.xerox figcaption{font:14px/1.4 var(--type);margin-top:10px;color:var(--mute)}

.post{padding:22px 0 26px}
.post+.post{background:${wave} repeat-x left top}
.post .meta{font:14px/1 var(--type);color:var(--mute);font-variant-numeric:tabular-nums;display:flex;gap:14px}
.post h2{font:800 27px/1.2 var(--body);margin:10px 0 6px;letter-spacing:-.01em}
.post p{margin:0 0 10px;max-width:60ch}
.lbl{display:inline-block;font:13px/1 var(--type);padding:5px 8px 4px;background:#d4bb93;margin:0 6px 0 0;transform:rotate(var(--r,0deg))}

.slip{background:#fffef9;padding:26px 30px;border:1px solid rgba(20,20,20,.18);transform:rotate(var(--r,-.6deg));margin:8px 0}
.now dl{margin:0;display:grid;grid-template-columns:120px 1fr;gap:12px 20px}
.now dt{font:15px/1.6 var(--type);color:var(--mute)}
.now dd{margin:0}
.changed{list-style:none;margin:0;padding:0;font-size:1.05em}
.changed li{padding:4px 0}
.changed .m{text-decoration:line-through;text-decoration-thickness:2px;text-decoration-color:var(--ink);color:var(--mute)}
.changed .p{font:${T.hand1}/1.3 var(--hand)}
.changed .p::before{content:"+ ";font-family:var(--type)}

.work{list-style:none;margin:0;padding:0}
.work li{display:grid;grid-template-columns:120px 1fr;gap:4px 20px;padding:14px 0;background:${wave} repeat-x left bottom}
.work .yr{font:15px/1.6 var(--type);color:var(--mute);font-variant-numeric:tabular-nums}
.work b{font-weight:800}
.work p{margin:2px 0 0;grid-column:2}
.projects{display:grid;grid-template-columns:1fr 1fr;gap:26px 22px;margin-top:10px}
.proj{background:#fffef9;padding:22px 20px 18px;border:1px solid rgba(20,20,20,.18);transform:rotate(var(--r))}
.proj h3{font:800 21px/1.2 var(--body);margin:0 0 6px}
.proj p{margin:0 0 12px;font-size:.95em}
.proj .st{float:right;margin:-4px -4px 8px 12px;font:13px/1 var(--type);text-transform:uppercase;letter-spacing:.1em;border:2px solid var(--ink);padding:4px 6px 3px;transform:rotate(-7deg)}
.proj .st.live,.proj .st.building{background:var(--spot);color:var(--on);border-color:var(--ink)}
.proj .stack{font:13px var(--type);color:var(--mute)}

.stage{margin:0 0 30px}
.stage h2{display:flex;align-items:center;gap:10px;font:400 26px/1 var(--display);margin:0 0 6px}
.stage h2 small{font:14px var(--type);color:var(--mute)}
.note{display:grid;grid-template-columns:1fr auto;gap:2px 20px;padding:12px 0;background:${wave} repeat-x left bottom}
.note b{font-weight:800;font-size:1.08em}
.note .u{font:14px/1.7 var(--type);color:var(--mute);font-variant-numeric:tabular-nums;text-align:right}
.note .tg{font:14px var(--type);color:var(--mute)}
.note .ex{grid-column:1/-1;margin:12px 0 4px;--r:.5deg}
.note .ex p{margin:0}

.til{list-style:none;margin:0;padding:0}
.til li{display:grid;grid-template-columns:130px 1fr;gap:6px 24px;padding:16px 0;background:${wave} repeat-x left bottom;align-items:start}
.til .tp{justify-self:start;font:400 13px/1 "Rubik Mono One",monospace;text-transform:uppercase;letter-spacing:.1em;background:var(--ink);color:#f7f5ef;padding:7px 12px 6px;clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,6% 50%);text-shadow:0 1px 0 #000,0 -1px 0 rgba(255,255,255,.35)}
.til .dt{display:block;font:13px var(--type);color:var(--mute);margin-top:8px;font-variant-numeric:tabular-nums}
.til p{margin:0;font-size:1.12em}

.stickers{position:absolute;inset:0;pointer-events:none;z-index:5}
.stk{position:absolute;pointer-events:auto;cursor:grab;user-select:none;touch-action:none;transform:translate(var(--dx,0),var(--dy,0)) rotate(var(--r));filter:drop-shadow(1px 2px 0 rgba(20,20,20,.14))}
.stk svg{position:absolute;inset:0;display:block}
.stk .tx{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:18% 16%;font:${T.hand1}/1.08 var(--hand);color:var(--ink)}
.stk.s-ticket .tx{padding:10px 18px 10px 32%}
.stk.s-tape .tx{padding:8px 26px}
.stk.s-star .tx{padding:26%}
.stk.f-spot .tx{color:var(--on)}
.stk.f-ink .tx{color:#f7f5ef}
.stk .tx b{font:400 1.4em/1 var(--display);font-variant-numeric:tabular-nums}
.stk.lift{cursor:grabbing;filter:drop-shadow(3px 6px 0 rgba(20,20,20,.18))}
.stk .who{display:block;margin-top:6px;font:12px/1.2 var(--type);color:inherit}

.gb{display:grid;grid-template-columns:330px 1fr;gap:34px;margin-top:20px}
.tray{position:relative;z-index:6}
.tray p{margin:0 0 14px;font-size:.98em}
.shapes{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 16px;padding:0;border:0}
.shapes legend,.tray label{font:13px/1 var(--type);text-transform:uppercase;letter-spacing:.12em;margin-bottom:8px;display:block}
.shapes label{margin:0;text-transform:none;letter-spacing:0;display:flex;flex-direction:column;align-items:center;gap:4px;padding:6px 2px;cursor:pointer;font-size:12px;border:1.5px solid transparent}
.shapes input{position:absolute;opacity:0}
.shapes label:has(input:checked){border-color:var(--ink);background:#fffef9}
.shapes label:has(input:focus-visible){outline:2px solid var(--spot)}
.shapes svg{width:56px;height:40px}
.tray textarea,.tray input[type=text]{width:100%;font:inherit;font-size:16px;padding:8px 10px;border:1.5px solid var(--ink);background:#fffef9;color:var(--ink);margin-bottom:14px;resize:none}
.tray textarea:focus,.tray input:focus{outline:3px solid var(--mark);outline-offset:0}
.sheet{position:relative;height:236px;border:1.5px dashed var(--ink);background:#fffef9;display:flex;align-items:center;justify-content:center;margin-bottom:12px}
.sheet .stk{position:relative;left:auto;top:auto}
.sheet .hint{position:absolute;left:10px;bottom:8px;font:12px var(--type);color:var(--mute)}
.btn{font:15px/1 var(--type);background:var(--ink);color:var(--paper);border:0;padding:11px 16px 10px;cursor:pointer}
.btn:hover{background:var(--spot);color:var(--on)}
.btn:focus-visible{outline:3px solid var(--spot);outline-offset:2px}
.wall{position:relative;height:580px;background:#e6e1d5;border:2px solid var(--ink);overflow:visible}
.wall .lbl-w{position:absolute;left:12px;top:10px;font:13px var(--type);text-transform:uppercase;letter-spacing:.12em;color:var(--mute)}
.say{font:14px var(--type);color:var(--mute);margin-left:10px}

.advice{position:fixed;left:26px;bottom:24px;z-index:950;display:none;max-width:560px;flex-wrap:wrap;align-items:center;gap:6px 4px}
body.idle .advice{display:flex}
.advice .lb{flex:0 0 100%;font:13px var(--type);text-transform:uppercase;letter-spacing:.12em}
.advice .lb span{background:var(--paper);padding:2px 6px}
.advice .w{display:inline-block;font-size:26px;line-height:1;padding:.12em .2em .06em;transform:rotate(var(--r))}

@media (max-width:760px){
  .page{width:auto;padding:16px 16px 60px}
  .mast{flex-direction:column;gap:16px;margin-bottom:24px}
  .tapes{justify-content:flex-start}
  .tapes a{font-size:14px;padding:8px 11px 7px}
  .main{width:auto}
  .ransom{font-size:46px}
  .ransom.letters{font-size:50px;width:auto}
  .dy{font-size:26px;padding:9px 18px 8px}
  .lede{font-size:20px}
  .xerox{position:relative;left:auto;top:auto;width:auto;margin:36px 10px 10px}
  .stickers{position:static;display:flex;flex-wrap:wrap;gap:16px;justify-content:center;margin-top:40px}
  .stk{position:relative;left:auto!important;top:auto!important}
  .projects{grid-template-columns:1fr}
  .work li,.til li,.now dl{grid-template-columns:1fr}
  .work p{grid-column:1}
  .gb{grid-template-columns:1fr}
  .wall{height:auto;min-height:300px;display:flex;flex-wrap:wrap;gap:14px;padding:40px 10px 20px;justify-content:center}
  .wall .stk{position:relative}
  .advice{left:12px;right:12px}
}`;
};

const latest = () => {
  const newest = [...NOTES].sort((a, b) => b[2].localeCompare(a[2]))[0];
  return {
    about: `${WORK[0][2]} at ${WORK[0][3]} since ${WORK[0][0]}, and ${PROJECTS.length} projects.`,
    now: NOW.items[0][1],
    blog: POSTS[0][0],
    notes: `${newest[0]} (${newest[1]})`,
    til: code(TILS[0][2]),
    guestbook: `${GUESTS.length} stickers on the wall. Add one.`,
  };
};
const markLine = (s) => s.replace("payment systems", "<mark>payment systems</mark>").replace("clocks, containers,", "<mark>clocks, containers,</mark>");

const home = (k) => {
  const la = latest();
  return `<div class="main">
  ${heading(ME.name, k, 11, true)}
  <p class="kicker">${ME.role} · ${ME.city}</p>
  <p class="lede">${markLine(ME.line)}</p>
  <h2 class="sec">In this issue</h2>
  <ol class="toc">${["about", "now", "blog", "notes", "til", "guestbook"].map((p, i) => `<li><span class="pg">p.${String(i + 2).padStart(2, "0")}</span><span class="nm">${L(p)}</span><span class="la">${la[p]}</span></li>`).join("")}</ol>
</div>
<figure class="xerox taped"><div class="im"><img src="${ART.chameleon}" alt="A chameleon on a branch, painted by Ustad Mansur" loading="lazy"></div><figcaption>Ustad Mansur, <i>Chameleon</i>, c. 1612. Photocopied.</figcaption></figure>`;
};

const about = (k) => `<div class="main">
  ${heading("about me", k, 21)}
  <p class="kicker">${ME.role} · ${ME.city}</p>
  <p class="lede prose" style="font-size:21px">${markLine(ME.line)}</p>
  <h2 class="sec">Work</h2>
  <ol class="work">${WORK.map(([a, b, role, where, what]) => `<li><span class="yr">${a}–${b}</span><span><b>${role}</b>, ${where}</span><p>${what}</p></li>`).join("")}</ol>
  <h2 class="sec">Projects</h2>
  <div class="projects">${PROJECTS.map(([t, y, stack, st, line], i) => `<div class="proj taped one" style="--r:${[-1.2, 0.9, 0.6, -0.8, 1.1][i]}deg;--t:${[-4, 3, 5, -3, 2][i]}deg"><span class="st ${st}">${st}</span><h3>${t}</h3><p>${line}</p><div class="stack">${y} · ${stack.join(", ")}</div></div>`).join("")}</div>
</div>`;

const now = (k) => `<div class="main now">
  ${heading("now", k, 31)}
  <p class="kicker">Updated ${fmtDate(NOW.updated, "long")} · week ${isoWeek(NOW.updated)} · ${ME.city}</p>
  <div class="slip taped" style="margin-top:34px"><dl>${NOW.items.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></div>
  <h2 class="sec">Changed since last time</h2>
  <ul class="changed">${NOW.changed.map(([s, t]) => `<li class="${s === "-" ? "m" : "p"}">${t}</li>`).join("")}</ul>
</div>`;

const blog = (k) => `<div class="main">
  ${heading("the blog", k, 41)}
  <p class="kicker">${POSTS.length} posts, newest first.</p>
  <div style="margin-top:22px">${POSTS.map(([t, d, date, tags, m], i) => `<article class="post">
    <div class="meta"><time datetime="${date}">${fmtDate(date)}</time><span>${m} min</span></div>
    <h2>${t}</h2><p>${d}</p>
    <div>${tags.map((x, j) => `<span class="lbl" style="--r:${((i + j) % 3) - 1}deg">${x}</span>`).join("")}</div></article>`).join("")}</div>
</div>`;

const notes = (k) => `<div class="main">
  ${heading("notes garden", k, 51)}
  <p class="kicker">Notes grow in public: seedling, then budding, then evergreen.</p>
  <div style="margin-top:34px">${["evergreen", "budding", "seedling"].map((s) => {
    const list = NOTES.filter((n) => n[1] === s);
    return `<section class="stage"><h2>${GLYPH[s]}${s} <small>${list.length}</small></h2>${list.map(([t, , u, tags, n]) => `<div class="note"><span><b>${t}</b><br><span class="tg">${tags.map((x) => "#" + x).join(" ")} · ${n} links</span></span><span class="u">${fmtDate(u)}</span>${t === NOTES[0][0] ? `<div class="ex slip taped one"><p>${NOTE_BODY}</p></div>` : ""}</div>`).join("")}</section>`;
  }).join("")}</div>
</div>`;

const til = (k) => `<div class="main">
  ${heading("today I learned", k, 61)}
  <p class="kicker">Small things, written down the day they happened.</p>
  <ol class="til" style="margin-top:26px">${TILS.map(([d, t, x]) => `<li><span><span class="tp">${t}</span><time class="dt" datetime="${d}">${fmtDate(d)}</time></span><p>${code(x)}</p></li>`).join("")}</ol>
</div>`;

// The guestbook wall. Guests' stickers: [shape, fill, w, h, left %, top %, rotation].
const WALL = [
  ["ticket", "kraft", 300, 132, 4, 8, -4],
  ["circle", "spot", 200, 200, 52, 5, 7],
  ["star", "white", 230, 230, 73, 38, -8],
  ["tape", "ink", 330, 96, 8, 48, 3],
  ["circle", "white", 210, 210, 36, 58, -5],
];
const NEW = { circle: ["white", 200, 200], star: ["spot", 220, 220], ticket: ["kraft", 300, 128], tape: ["ink", 320, 92] };
const wallSticker = ([shape, fill, w, h, x, y, rot], [name, msg, date, site], i) =>
  `<div class="stk s-${shape} f-${fill}" style="left:${x}%;top:${y}%;width:${w}px;height:${h}px;--r:${rot}deg">${stickerSVG(shape, w, h, fill, 90 + i)}<div class="tx">${msg}<span class="who">${name} · ${fmtDate(date)}${site ? " · " + site : ""}</span></div></div>`;

const guestbook = (k) => {
  const shapes = Object.entries(NEW).map(([s, [fill, w, h]], i) => `<label><input type="radio" name="shape" value="${s}"${i === 0 ? " checked" : ""}>${stickerSVG(s, w, h, fill, 7).replace("<svg ", '<svg preserveAspectRatio="xMidYMid meet" ')}${s}</label>`).join("");
  return `<div class="main" style="width:auto">
  ${heading("sticker wall", k, 71)}
  <p class="kicker">The guestbook. Make a sticker and put it on the wall.</p>
  <div class="gb">
    <form class="tray" id="tray" autocomplete="off">
      <fieldset class="shapes"><legend>1. Shape</legend>${shapes}</fieldset>
      <label for="msg">2. Message</label><textarea id="msg" rows="2" maxlength="70" placeholder="say something nice"></textarea>
      <label for="who">3. Your name</label><input type="text" id="who" maxlength="20" placeholder="anon">
      <label>4. Drag it onto the wall</label>
      <div class="sheet" id="sheet"><span class="hint">or press the button</span></div>
      <button class="btn" type="submit">Stick it on the wall</button><span class="say" id="say" role="status"></span>
    </form>
    <div class="wall" id="wall"><span class="lbl-w">the wall · <span id="count">${GUESTS.length}</span> stickers</span>${GUESTS.map((g, i) => wallSticker(WALL[i], g, i)).join("")}</div>
  </div>
</div>`;
};

const BODY = { home, about, now, blog, notes, til, guestbook };

// Runs in the page. Serialised with toString(), so it must not use outer variables.
function zineClient(NEWS) {
  const page = document.body.dataset.page;
  const KEY = "taste-zine:" + page + ":";
  const get = (k) => { try { return JSON.parse(sessionStorage.getItem(KEY + k)); } catch (e) { return null; } };
  const set = (k, v) => { try { sessionStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* storage can be off */ } };
  let z = 20;
  const place = (el, dx, dy) => { el.dx = dx; el.dy = dy; el.style.setProperty("--dx", dx + "px"); el.style.setProperty("--dy", dy + "px"); };
  const draggable = (el, done) => {
    el.dx = el.dx || 0; el.dy = el.dy || 0;
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const sx = e.clientX - el.dx, sy = e.clientY - el.dy;
      el.style.zIndex = ++z;
      el.classList.add("lift");
      const move = (ev) => place(el, ev.clientX - sx, ev.clientY - sy);
      const up = (ev) => {
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
        el.classList.remove("lift");
        if (done) done(el, ev);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
    });
  };
  document.querySelectorAll(".stickers .stk").forEach((el) => {
    const p = get(el.dataset.id);
    if (p) place(el, p[0], p[1]);
    draggable(el, () => set(el.dataset.id, [el.dx, el.dy]));
  });
  const wall = document.getElementById("wall");
  if (wall) wall.querySelectorAll(".stk").forEach((el) => draggable(el));

  // Advice arrives as plain text in the slot; cut it into words like a ransom note.
  const slot = document.querySelector("[data-advice-slot]"), words = document.querySelector(".advice .ws");
  const papers = ["p-ink", "p-spot", "p-white", "p-kraft", "p-news"];
  new MutationObserver(() => {
    words.innerHTML = "";
    slot.textContent.split(" ").forEach((w, i) => {
      const s = document.createElement("span");
      s.className = "w " + papers[(i * 3 + w.length) % papers.length];
      s.style.setProperty("--r", (((i * 37) % 9) - 4) + "deg");
      s.style.fontFamily = ["var(--display)", "var(--type)", "var(--hand)"][(i + w.length) % 3];
      s.textContent = w;
      words.appendChild(s);
    });
  }).observe(slot, { childList: true, characterData: true, subtree: true });

  if (!wall) return;
  const sheet = document.getElementById("sheet"), msg = document.getElementById("msg"), who = document.getElementById("who"), say = document.getElementById("say");
  const today = new Date().toLocaleDateString("en", { month: "short", day: "2-digit", year: "numeric" }).replace(",", "");
  let preview;
  const shape = () => document.querySelector('input[name="shape"]:checked').value;
  const fill = () => {
    if (!preview) return;
    const t = preview.querySelector(".tx");
    t.firstChild.textContent = msg.value.trim() || "say something nice";
    t.querySelector(".who").textContent = (who.value.trim() || "anon") + " · " + today;
  };
  const fresh = () => {
    const n = NEWS[shape()];
    preview = document.createElement("div");
    preview.className = "stk s-" + shape() + " f-" + n.fill;
    preview.style.cssText = "width:" + n.w + "px;height:" + n.h + "px;--r:" + (Math.random() * 8 - 4).toFixed(1) + "deg";
    preview.innerHTML = n.svg + '<div class="tx"><span></span><span class="who"></span></div>';
    sheet.querySelector(".stk") && sheet.querySelector(".stk").remove();
    sheet.prepend(preview);
    fill();
    draggable(preview, drop);
  };
  // Drop on the wall: the sticker leaves the tray and stays where it landed.
  const stick = (el, x, y) => {
    const w = wall.getBoundingClientRect(), n = NEWS[el.className.match(/s-(\w+)/)[1]];
    x = Math.max(w.left + 6, Math.min(w.right - n.w - 6, x));
    y = Math.max(w.top + 26, Math.min(w.bottom - n.h - 6, y));
    place(el, 0, 0);
    el.style.left = ((x - w.left) / w.width * 100).toFixed(2) + "%";
    el.style.top = ((y - w.top) / w.height * 100).toFixed(2) + "%";
    wall.appendChild(el);
    el.replaceWith(el.cloneNode(true));
    draggable(wall.lastElementChild);
    wall.lastElementChild.style.zIndex = ++z;
    say.textContent = "Stuck. Thank you!";
    document.getElementById("count").textContent = wall.querySelectorAll(".stk").length;
    msg.value = "";
    fresh();
  };
  const drop = (el) => {
    const r = el.getBoundingClientRect(), w = wall.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (cx > w.left && cx < w.right && cy > w.top && cy < w.bottom) {
      const n = NEWS[el.className.match(/s-(\w+)/)[1]];
      stick(el, cx - n.w / 2, cy - n.h / 2);
    } else place(el, 0, 0);
  };
  document.querySelectorAll('input[name="shape"]').forEach((r) => r.addEventListener("change", fresh));
  msg.addEventListener("input", fill);
  who.addEventListener("input", fill);
  document.getElementById("tray").addEventListener("submit", (e) => {
    e.preventDefault();
    const w = wall.getBoundingClientRect(), n = NEWS[shape()];
    stick(preview, w.left + Math.random() * Math.max(10, w.width - n.w - 20) + 10, w.top + Math.random() * Math.max(10, w.height - n.h - 40) + 30);
  });
  fresh();
}

const shell = (page, k, body) => {
  const T = TYPES[k.type];
  const news = Object.fromEntries(Object.entries(NEW).map(([s, [fill, w, h]], i) => [s, { fill, w, h, svg: stickerSVG(s, w, h, fill, 300 + i) }]));
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page} · ${ME.handle}</title>
${T.links}
<style>${css(k)}</style></head>
<body data-page="${page}">
<div class="page">
<header class="mast">
  <div class="stamp">${L(`<b>${ME.handle}</b>`, "home", 'aria-label="home"')}<span>issue ${isoWeek(TODAY.toISOString().slice(0, 10))} · ${ME.city}<br><span class="ck">IST <span data-clock>--:--</span></span> · free, take one</span></div>
  <nav class="tapes" aria-label="pages">${["home", "about", "now", "blog", "notes", "til", "guestbook"].map((p, i) => L(p, p, `style="--r:${[-2, 1.5, -1, 2, -1.5, 1, -2.5][i]}deg"${p === page ? ' class="on" aria-current="page"' : ""}`)).join("")}</nav>
</header>
${body}
${STICKERS[page] ? `<div class="stickers">${STICKERS[page].map((s, i) => sticker(s, "s" + i, 40 + i * 7 + page.length)).join("")}</div>` : ""}
</div>
<div class="advice" aria-live="polite"><span class="lb"><span>unsolicited advice</span></span><span class="ws" style="display:contents"></span><span data-advice-slot hidden></span></div>
<script>(${zineClient})(${JSON.stringify(news)});</script>
<script>${BASE_JS}</script>
</body></html>`;
};

export default {
  id: "zine",
  name: "Photocopied zine",
  pitch: "A cut-and-paste photocopied zine in black ink and one spot colour: ransom-note headings, stickers you can peel and move, and a guestbook that is a sticker wall.",
  refs: ["https://ohhelloana.blog/", "https://owltastic.com/", "https://raphaelameaume.com/"],
  fonts: ["Bagel Fat One", "Atkinson Hyperlegible Next", "Special Elite", "Caveat Brush", "Dela Gothic One", "Courier Prime", "Permanent Marker", "Rubik Mono One"],
  knobs: {
    spot: ["pink", "blue", "green"],
    type: ["bagel+atkinson", "dela+courier"],
    headings: ["ransom", "dymo"],
  },
  render(page, k) {
    return shell(page, k, BODY[page](k));
  },
};
