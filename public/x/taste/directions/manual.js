import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, BASE_JS, L, fmtDate, isoWeek, code, gfont, LOCAL_FACES } from "../content.js";

const SEC = { home: 0, about: 1, now: 2, blog: 3, notes: 4, til: 5, guestbook: 6 };
const KEY = { home: "h", about: "a", now: "o", blog: "b", notes: "n", til: "t", guestbook: "g" };
const TITLE = { home: "Home", about: "About", now: "Now", blog: "Blog", notes: "Notes", til: "Today I learned", guestbook: "Guestbook" };
const COUNT = { home: "", about: WORK.length + PROJECTS.length, now: NOW.items.length, blog: POSTS.length, notes: NOTES.length, til: TILS.length, guestbook: GUESTS.length };
const STAGE = { seedling: ".", budding: "o", evergreen: "@" };
const GLYPHS = " .oO@#";
const MINUTES = POSTS.reduce((a, p) => a + p[4], 0);

const PALETTES = {
  paper: { bg: "#f1eee5", ink: "#16140f", mu: "#4a463e", rule: "#16140f", faint: "#16140f14", acc: "#a8300a", accInk: "#f1eee5" },
  blueprint: { bg: "#12294d", ink: "#e9eef6", mu: "#aab8cf", rule: "#c9d5e8", faint: "#e9eef614", acc: "#ffd24a", accInk: "#12294d" },
  phosphor: { bg: "#0d120e", ink: "#d4ddcb", mu: "#a0ab97", rule: "#6f7a68", faint: "#d4ddcb12", acc: "#f4a93a", accInk: "#0d120e" },
};

// Each size gives 1ch = 9px (Plex advances 0.6em, Departure 7/11em), so the grid does not move with the knob.
const TYPES = {
  plex: { link: gfont("IBM+Plex+Mono:ital,wght@0,400;0,600;1,400"), body: '"IBM Plex Mono"', fs: 15, lh: 22, bold: 600 },
  departure: { link: "", body: '"Departure Mono"', fs: 14.143, lh: 22, bold: 400 },
};

// "[a]bout" with the key letter marked; the brackets count as grid characters.
const keyed = (p) => {
  const i = p.indexOf(KEY[p]);
  return `${p.slice(0, i)}<span class="k">[${KEY[p]}]</span>${p.slice(i + 1)}`;
};

function toc(page) {
  const rows = Object.keys(SEC).map((p) => {
    const n = String(COUNT[p]);
    const used = 3 + p.length + 2 + (n ? n.length + 2 : 0);
    const dots = n ? `<span class="ld"> ${".".repeat(Math.max(1, 24 - used))} ${n}</span>` : "";
    return L(`${SEC[p]}  ${keyed(p)}${dots}`, p, `class="toc-row"${p === page ? ' aria-current="page"' : ""}`);
  }).join("");
  return `<nav class="toc" aria-label="Contents">
    <p class="lab">Contents</p>
    ${rows}
    <p class="lab gap">Keys</p>
    <p class="mu">Press the letter in <span class="k">[ ]</span> to open a page.</p>
    <p class="mu"><span class="k">[.]</span> shows the grid.</p>
  </nav>`;
}

// Draw the site map on a character canvas. Lines merge into the right junction glyph.
function siteMap() {
  const W = 76, H = 18, U = 1, D = 2, LF = 4, R = 8;
  const G = { 1: "│", 2: "│", 3: "│", 4: "─", 8: "─", 12: "─", 10: "┌", 6: "┐", 9: "└", 5: "┘", 11: "├", 7: "┤", 14: "┬", 13: "┴", 15: "┼" };
  const cell = Array.from({ length: H }, () => Array.from({ length: W }, () => ({ m: 0, ch: "", o: "", k: false })));
  const seg = (x1, y1, x2, y2) => {
    if (y1 === y2) for (let x = Math.min(x1, x2); x <= Math.max(x1, x2); x++) {
      if (x > Math.min(x1, x2)) cell[y1][x].m |= LF;
      if (x < Math.max(x1, x2)) cell[y1][x].m |= R;
    }
    else for (let y = Math.min(y1, y2); y <= Math.max(y1, y2); y++) {
      if (y > Math.min(y1, y2)) cell[y][x1].m |= U;
      if (y < Math.max(y1, y2)) cell[y][x1].m |= D;
    }
  };
  const write = (x, y, s) => {
    let k = false;
    for (const ch of s) {
      if (ch === "[") k = true;
      Object.assign(cell[y][x++], { ch, k });
      if (ch === "]") k = false;
    }
  };
  const box = (x, y, w, h, p, lines) => {
    seg(x, y, x + w - 1, y); seg(x, y + h - 1, x + w - 1, y + h - 1);
    seg(x, y, x, y + h - 1); seg(x + w - 1, y, x + w - 1, y + h - 1);
    for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) cell[yy][xx].o = p;
    lines.forEach((t, i) => write(x + 2, y + 1 + i, t));
    return x + Math.floor(w / 2);
  };
  const hc = box(25, 0, 24, 4, "home", [`${SEC.home}  [h]ome`, "   you are here"]);
  const xs = [0, 26, 52];
  const rowA = [
    ["about", "   work history", `   ${PROJECTS.length} projects`],
    ["now", "   status report", `   upd ${fmtDate(NOW.updated)}`],
    ["blog", "   long-form", `   ${POSTS.length} posts, ${MINUTES} min`],
  ];
  const rowB = [
    ["notes", "   digital garden", "   3 growth stages"],
    ["til", "   today I learned", `   ${TILS.length} entries`],
    ["guestbook", "   ascii canvas", `   ${GUESTS.length} signatures`],
  ];
  const label = (p) => `${SEC[p]}  ${p.replace(KEY[p], `[${KEY[p]}]`)}`;
  seg(hc, 3, hc, 5);
  const ca = rowA.map(([p, ...l], i) => box(xs[i], 6, 22, 5, p, [label(p), ...l]));
  const cb = rowB.map(([p, ...l], i) => box(xs[i], 13, 22, 5, p, [label(p), ...l]));
  seg(ca[0], 5, W - 1, 5); seg(W - 1, 5, W - 1, 12); seg(cb[0], 12, W - 1, 12);
  ca.forEach((x) => seg(x, 5, x, 6));
  cb.forEach((x) => seg(x, 12, x, 13));

  return cell.map((row) => {
    let out = "", run = null, buf = "";
    const flush = () => {
      if (!buf) return;
      out += run ? `<a href="#" data-p="${run}" data-b="${run}" tabindex="-1">${buf}</a>` : buf;
      buf = "";
    };
    for (const c of row) {
      if (c.o !== run) { flush(); run = c.o; }
      // Line cells are drawn with CSS so the strokes join across line-height; the glyph stays for copy-paste.
      if (!c.ch && c.m) buf += `<i class="j" data-m="${c.m}">${G[c.m]}</i>`;
      else buf += c.k ? `<span class="k">${c.ch}</span>` : c.ch || " ";
    }
    flush();
    return out.replace(/<\/span><span class="k">/g, "");
  }).join("\n");
}

const MASK = { "│": 3, "─": 12, "┌": 10, "┐": 6, "└": 9, "┘": 5, "├": 11, "┤": 7, "┬": 14, "┴": 13, "┼": 15 };
const strokes = (s) => s.replace(/[│─┌┐└┘├┤┬┴┼]/g, (c) => `<i class="j" data-m="${MASK[c]}">${c}</i>`);

const h1 = (page, title = TITLE[page]) => `<h1><span class="n">${SEC[page]}</span>${title}</h1>`;
const h2 = (n, t) => `<h2><span class="n">${n}</span><span>${t}</span></h2>`;
const box = (n, t, body, cls = "") => `<section class="box ${cls}"><p class="lab"><span class="n">${n}</span> ${t}</p>${body}</section>`;
const kv = (rows) => `<dl class="kv">${rows.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
const advisory = `<section class="box adv" aria-live="polite"><p class="lab"><span class="n">!</span> Advisory</p><p data-advice-slot></p></section>`;

const newest = [...NOTES].sort((a, b) => (a[2] < b[2] ? 1 : -1));

const PAGES_BODY = {
  home: () => `
    <h1 class="who">${ME.name}</h1>
    <p class="lede">${ME.role}. ${ME.city}.</p>
    <p class="prose">${ME.line}</p>
    ${h2("0.1", "Site map")}
    <figure class="map">
      <pre aria-hidden="true">${siteMap()}</pre>
      <figcaption>Fig. 0.1  Each page is a box. Click a box, or press its key.</figcaption>
    </figure>
    ${h2("0.2", "Latest entries")}
    <table>
      <thead><tr><th>§</th><th class="grow">Entry</th><th>Date</th></tr></thead>
      <tbody>
        <tr><td>${L("3", "blog")}</td><td>${L(POSTS[0][0], "blog")}</td><td class="num">${fmtDate(POSTS[0][2])}</td></tr>
        <tr><td>${L("4", "notes")}</td><td>${L(newest[0][0], "notes")} <span class="mu">[${STAGE[newest[0][1]]}] ${newest[0][1]}</span></td><td class="num">${fmtDate(newest[0][2])}</td></tr>
        <tr><td>${L("5", "til")}</td><td>${code(TILS[0][2])}</td><td class="num">${fmtDate(TILS[0][0])}</td></tr>
        <tr><td>${L("6", "guestbook")}</td><td>${GUESTS[0][0]}: ${GUESTS[0][1]}</td><td class="num">${fmtDate(GUESTS[0][2])}</td></tr>
      </tbody>
    </table>`,

  about: () => `
    ${h1("about")}
    <p class="prose">${ME.line}</p>
    ${h2("1.1", "Service record")}
    <table>
      <thead><tr><th>From</th><th>To</th><th>Role</th><th class="grow">Detail</th></tr></thead>
      <tbody>${WORK.map(([a, b, role, where, what]) => `<tr><td class="num">${a}</td><td class="num">${b}</td><td class="nw"><b>${role}</b><br><span class="mu">${where}</span></td><td>${what}</td></tr>`).join("")}</tbody>
    </table>
    ${h2("1.2", "Projects")}
    <table>
      <thead><tr><th>Name</th><th class="hm">Year</th><th class="grow">Description</th><th>State</th></tr></thead>
      <tbody>${PROJECTS.map(([t, y, stack, st, line]) => `<tr><td class="nw"><b>${t}</b></td><td class="num hm">${y}</td><td>${line}<br><span class="mu">${stack.join(" · ")}</span></td><td><span class="st st-${st}">${st}</span></td></tr>`).join("")}</tbody>
    </table>`,

  now: () => {
    const days = Math.round((new Date("2026-11-11") - new Date(NOW.updated)) / 864e5);
    return `
    ${h1("now")}
    <p class="lede">Status as of ${fmtDate(NOW.updated, "long")}, ${days} days ago.</p>
    ${h2("2.1", "Current state")}
    <table>
      <thead><tr><th>Item</th><th class="grow">State</th></tr></thead>
      <tbody>${NOW.items.map(([a, b]) => `<tr><td class="nw mu">${a}</td><td>${b}</td></tr>`).join("")}</tbody>
    </table>
    ${h2("2.2", "Changes since the last revision")}
    <section class="box diffbox"><pre class="diff"><span class="mu">--- a/now</span>
<span class="mu">+++ b/now  ${NOW.updated}</span>
${NOW.changed.map(([s, t]) => `<span class="${s === "+" ? "add" : "del"}">${s} ${t}</span>`).join("\n")}</pre></section>`;
  },

  blog: () => `
    ${h1("blog")}
    <p class="lede">${POSTS.length} entries, ${MINUTES} minutes of reading. Newest first.</p>
    ${h2("3.1", "Index")}
    <table class="idx rows">
      <thead><tr><th>Date</th><th class="grow">Title</th><th class="r">Min</th></tr></thead>
      <tbody>${POSTS.map(([t, d, date, tags, m]) => `<tr><td class="num mu">${fmtDate(date)}</td><td>${L(t, "blog", 'class="ttl"')}<br>${d} <span class="mu">${tags.map((x) => "#" + x).join(" ")}</span></td><td class="num r">${m}</td></tr>`).join("")}</tbody>
      <tfoot><tr><td></td><td class="mu">Total</td><td class="num r">${MINUTES}</td></tr></tfoot>
    </table>`,

  notes: () => {
    const order = ["evergreen", "budding", "seedling"];
    const tree = ["garden/"];
    order.forEach((s, si) => {
      const list = NOTES.filter((n) => n[1] === s);
      const last = si === order.length - 1;
      tree.push(`${last ? "└" : "├"}── <span class="ac">[${STAGE[s]}]</span> ${s}/`);
      list.forEach((n, i) => {
        const end = i === list.length - 1;
        const name = n[0].length > 36 ? n[0].slice(0, 35) + "…" : n[0];
        const pad = " ".repeat(Math.max(1, 38 - name.length));
        tree.push(`${last ? " " : "│"}   ${end ? "└" : "├"}── ${L(name, "notes")}${pad}<span class="mu">${n[2]}  ${n[4]} link${n[4] === 1 ? "" : "s"}</span>`);
      });
    });
    return `
    ${h1("notes")}
    <p class="lede">A digital garden. Notes start as seedlings and grow.</p>
    ${h2("4.1", "Tree")}
    <pre class="tree">${strokes(tree.join("\n"))}</pre>
    ${h2("4.2", `Excerpt: ${NOTES[0][0]}`)}
    <p class="stamp"><span class="ac">[${STAGE[NOTES[0][1]]}] ${NOTES[0][1]}</span>  updated ${fmtDate(NOTES[0][2])}  ${NOTES[0][4]} links</p>
    <p class="prose">${NOTE_BODY}</p>`;
  },

  til: () => `
    ${h1("til")}
    <p class="lede">Short entries. One thing, one line.</p>
    ${h2("5.1", "Log")}
    <table class="rows log">
      <thead><tr><th>Date</th><th>Wk</th><th>Topic</th><th class="grow">Entry</th></tr></thead>
      <tbody>${TILS.map(([d, t, x]) => `<tr><td class="num">${d}</td><td class="num mu">${isoWeek(d).slice(6)}</td><td class="ac nw">${t}</td><td>${code(x)}</td></tr>`).join("")}</tbody>
    </table>`,

  guestbook: (k) => `
    ${h1("guestbook")}
    <p class="lede">Draw on the canvas, then sign the register.</p>
    ${h2("6.1", "Canvas, 48 × 14")}
    <form class="draw" id="sign" autocomplete="off">
      <div class="cvbox"><div class="cv" id="cv" role="img" aria-label="ASCII drawing canvas"></div></div>
      <div class="tools">
        ${k.brush === "palette"
          ? `<p class="lab">Glyph</p><p class="pal" id="pal">${[...GLYPHS].map((g, i) => `<button type="button" data-g="${i}"${i === 4 ? ' aria-pressed="true"' : ""}>${g === " " ? "sp" : g}</button>`).join("")}</p>`
          : `<p class="lab">Cycle</p><p class="seq">sp . o O @ #</p>`}
        <label><span>Name</span><input id="nm" maxlength="20" required placeholder="your name"></label>
        <label><span>Message</span><input id="msg" maxlength="72" placeholder="one line"></label>
        <p class="btns"><button type="submit">Sign</button><button type="button" id="clr">Clear</button></p>
      </div>
    </form>
    ${h2("6.2", "Register")}
    <ol class="reg" id="reg">${GUESTS.map((g, i) => entry(GUESTS.length - i, g, DRAWINGS[g[0]])).join("")}</ol>`,
};

function entry(n, [name, msg, date, site], art) {
  const pic = art ? art.map((r) => r.padEnd(24).slice(0, 24)).join("\n") : "\n\n\n     (no drawing)\n\n\n";
  return `<li><pre class="pv">${pic}</pre><div><p><span class="ac">#${String(n).padStart(3, "0")}</span>  <b>${name}</b>  <span class="mu num">${fmtDate(date)}</span>${site ? `  <span class="mu">${site}</span>` : ""}</p><p>${msg}</p></div></li>`;
}

// 24 × 7 previews, drawn with the canvas glyphs only.
const DRAWINGS = {
  mira: [
    "        .oOOOOo.",
    "      oO    .   Oo",
    "     O      .     O",
    "     O      @oooo O",
    "     O            O",
    "      oO        Oo",
    "        .oOOOOo.",
  ],
  tejas: [
    "",
    "             .oo.",
    "   .o.     .oOOOOo.",
    "  oOOOo. .oOOOOOOOOo.",
    " oOOOOOOOOOOOOOOOOOOOOo.",
    "oOOOOOOOOOOOOOOOOOOOOOOO",
    "########################",
  ],
  k: [
    "   O.  .O",
    "   OOooOO",
    "   O@ @OO",
    "   OO.OOOoooooooo.",
    "    OOOOOOOOOOOOOOO  o",
    "    OOOOOOOOOOOOOOOooO",
    "     O    O       O",
  ],
  ishaan: [
    "         ######",
    "         ######",
    "         ######",
    "         ######",
    "         ##..##",
    "         #.  .#",
    "         .    .",
  ],
};

// One background per junction mask: U=1 D=2 L=4 R=8, centred on the 1ch × 1 line cell.
function jRules() {
  const seg = {
    1: ["calc(.5ch - var(--b)/2) 0", "var(--b) calc(var(--lh)/2 + var(--b))"],
    2: ["calc(.5ch - var(--b)/2) calc(var(--lh)/2)", "var(--b) calc(var(--lh)/2)"],
    4: ["0 calc(var(--lh)/2)", "calc(.5ch + var(--b)/2) var(--b)"],
    8: ["calc(.5ch - var(--b)/2) calc(var(--lh)/2)", "calc(.5ch + var(--b)/2) var(--b)"],
  };
  let out = "";
  for (let m = 1; m < 16; m++) {
    const parts = [1, 2, 4, 8].filter((b) => m & b);
    out += `.j[data-m="${m}"]{background-image:${parts.map(() => "linear-gradient(var(--ln),var(--ln))").join(",")};background-position:${parts.map((b) => seg[b][0]).join(",")};background-size:${parts.map((b) => seg[b][1]).join(",")}}\n`;
  }
  return out;
}

function css(k) {
  const c = PALETTES[k.palette], t = TYPES[k.type];
  return `${LOCAL_FACES}
:root{--bg:${c.bg};--ink:${c.ink};--mu:${c.mu};--rule:${c.rule};--faint:${c.faint};--acc:${c.acc};--acc-ink:${c.accInk};
  --ln:var(--rule);--fs:${t.fs}px;--lh:${t.lh}px;--b:1px;--bold:${t.bold};color-scheme:${k.palette === "paper" ? "light" : "dark"}}
*{box-sizing:border-box;margin:0;padding:0}
html{background:var(--bg);color:var(--ink)}
body{position:relative;min-height:100vh;font:400 var(--fs)/var(--lh) ${t.body},ui-monospace,monospace;font-synthesis:none;
  font-variant-numeric:tabular-nums;font-variant-ligatures:none;padding:var(--lh) 2ch calc(var(--lh)*3);-webkit-font-smoothing:antialiased}
::selection{background:var(--acc);color:var(--acc-ink)}
a{color:inherit;text-decoration:underline;text-decoration-thickness:var(--b);text-underline-offset:3px}
a:hover{background:var(--acc);color:var(--acc-ink);text-decoration:none}
a:focus-visible,button:focus-visible,input:focus-visible{outline:var(--b) solid var(--acc);outline-offset:0}
b,strong,th,.lab,h1,h2{font-weight:var(--bold)}
.mu{color:var(--mu)} .ac,.n{color:var(--acc)} .num{font-variant-numeric:tabular-nums}
.k{color:var(--acc)}
p{margin-bottom:var(--lh)}
code{font:inherit;color:var(--acc)}
code::before,code::after{content:"\`";color:var(--mu)}

/* Masthead: one table row that sits on the grid. */
.mast{margin-bottom:var(--lh)}
table{border-collapse:separate;border-spacing:0;margin:calc(var(--lh)/2) .5ch;width:calc(100% - 1ch);
  border-top:var(--b) solid var(--rule);border-left:var(--b) solid var(--rule);margin-bottom:calc(var(--lh)*1.5 - var(--b))}
th,td{text-align:left;vertical-align:top;padding:calc(var(--lh)/2 - var(--b)) calc(1.5ch - var(--b)) calc(var(--lh)/2) 1.5ch;
  border-right:var(--b) solid var(--rule);border-bottom:var(--b) solid var(--rule)}
th,.num,.nw,.mast td{white-space:nowrap}
.grow{width:100%}
td{text-wrap:pretty}
.r{text-align:right}
th{text-transform:uppercase;color:var(--mu)}
.mast table{margin-bottom:calc(var(--lh)/2 - var(--b))}
.mast td{color:var(--mu)} .mast td:first-child{color:var(--ink);width:100%} .mast td b{color:var(--acc)}

.cols{display:grid;grid-template-columns:24ch 76ch 32ch;column-gap:3ch;align-items:start}
.toc,.side{position:sticky;top:var(--lh)}
.lab{text-transform:uppercase;margin-bottom:0}
.lab.gap{margin-top:var(--lh)}
.toc .lab{border-bottom:var(--b) solid var(--rule);margin-bottom:calc(var(--lh)/2);padding-bottom:calc(var(--lh)/2 - var(--b))}
.toc-row{display:block;text-decoration:none;white-space:pre}
.toc-row[aria-current]{background:var(--ink);color:var(--bg)}
.toc-row[aria-current] .k{color:inherit}
.toc-row:hover .k{color:inherit}
.toc-row.press{background:var(--acc);color:var(--acc-ink)}
.toc p.mu{margin:0}

h1{font-size:calc(var(--fs)*2);line-height:calc(var(--lh)*2);text-transform:uppercase;margin-bottom:var(--lh);text-wrap:balance;letter-spacing:0}
h1 .n{margin-right:1ch}
h1.who{margin-bottom:0}
h2{display:flex;gap:1ch;text-transform:uppercase;margin:var(--lh) 0}
h2::after{content:"";flex:1;align-self:flex-start;margin-top:calc(var(--lh)/2);border-top:var(--b) solid var(--rule)}
.lede{color:var(--mu)}
.prose{max-width:68ch;text-wrap:pretty}

.box{border:var(--b) solid var(--rule);margin:calc(var(--lh)/2) .5ch calc(var(--lh)*1.5);padding:calc(var(--lh)/2 - var(--b)) calc(1.5ch - var(--b))}
.box p:last-child,.box dl:last-child{margin-bottom:0}
.box .lab{margin-bottom:var(--lh)}
.adv{display:none;border-color:var(--acc)}
body.idle .adv{display:block}
.adv .lab{color:var(--acc)}
.kv{display:grid;grid-template-columns:8ch 1fr}
.kv dd{overflow-wrap:anywhere}
.kv dt{color:var(--mu)}

figure{margin:0 0 var(--lh)}
pre{font:inherit;white-space:pre;margin-bottom:var(--lh);overflow-x:auto}
figcaption{color:var(--mu)}
.map a{text-decoration:none}
${Object.keys(SEC).map((p) => `.map:has(a[data-b="${p}"]:hover) a[data-b="${p}"]`).join(",")}{background:var(--acc);color:var(--acc-ink)}
${Object.keys(SEC).map((p) => `.map:has(a[data-b="${p}"]:hover) a[data-b="${p}"] .k`).join(",")}{color:inherit}
.map a[data-b="home"]{color:var(--acc);--ln:var(--acc)}
.j{display:inline-block;width:1ch;height:var(--lh);vertical-align:top;color:transparent;font-style:normal;background-repeat:no-repeat}
${jRules()}
${Object.keys(SEC).map((p) => `.map:has(a[data-b="${p}"]:hover) a[data-b="${p}"] .j`).join(",")}{--ln:var(--acc-ink)}

.st{text-transform:uppercase}
.st::before{content:"["} .st::after{content:"]"}
.st-live,.st-building{color:var(--acc)} .st-archived{color:var(--mu)}
.idx .ttl{font-weight:var(--bold)}
table.rows{border-left:0;margin-left:0;width:100%}
.rows th,.rows td{border-right:0;padding-left:0;padding-right:2ch}
.rows th:last-child,.rows td:last-child{padding-right:0}
.rows tfoot td{border-bottom:0}

.diffbox pre{margin:0}
.diff .del{color:var(--mu);text-decoration:line-through;text-decoration-thickness:var(--b)}
.diff .add{color:var(--acc)}
.stamp{color:var(--mu)}


.draw{display:grid;grid-template-columns:50ch 24ch;column-gap:2ch;margin-bottom:var(--lh)}
.tools label{display:block}
.tools label span{display:block;text-transform:uppercase;color:var(--mu)}
.btns{display:flex;gap:2ch}
.btns button{flex:1}
.cvbox{border:var(--b) solid var(--rule);margin:calc(var(--lh)/2) .5ch;padding:calc(var(--lh)/2 - var(--b)) calc(.5ch - var(--b))}
.cv{display:grid;grid-template-columns:repeat(48,1ch);grid-auto-rows:var(--lh);cursor:crosshair;touch-action:none;user-select:none;
  background-image:linear-gradient(var(--faint) var(--b),transparent var(--b)),linear-gradient(90deg,var(--faint) var(--b),transparent var(--b));
  background-size:4ch calc(var(--lh)*2)}
.cv span{display:block;text-align:center;white-space:pre}
.cv span.hv{background:var(--acc);color:var(--acc-ink)}
.tools .lab{margin-bottom:0}
.tools p{margin-bottom:0}
.tools .pal,.tools .seq{margin-bottom:var(--lh)}
.seq{color:var(--acc);white-space:pre}
button{font:inherit;color:var(--ink);background:none;border:var(--b) solid var(--rule);cursor:pointer;
  height:calc(var(--lh)*2);margin:calc(var(--lh)/2) 0;padding:0 calc(1ch - var(--b));text-transform:uppercase;vertical-align:top}
button:hover,button[aria-pressed="true"]{background:var(--acc);color:var(--acc-ink);border-color:var(--acc)}
.pal{display:flex;gap:1ch;margin:0}
.pal button{width:3ch;padding:0;text-transform:none}
input{font:inherit;color:var(--ink);background:var(--bg);border:var(--b) solid var(--rule);width:100%;
  height:calc(var(--lh)*2);margin:calc(var(--lh)/2) 0;padding:0 calc(1ch - var(--b));border-radius:0;outline:none}
input:focus{border-color:var(--acc)}
input::placeholder{color:var(--mu);opacity:1}
.reg{list-style:none}
.reg li{display:grid;grid-template-columns:26ch 1fr;column-gap:2ch;margin-bottom:var(--lh)}
.reg li p{margin:0}
.reg li > div{padding-top:var(--lh)}
.pv{border:var(--b) solid var(--rule);margin:calc(var(--lh)/2) 0 calc(var(--lh)/2) .5ch;padding:calc(var(--lh)/2 - var(--b)) calc(.5ch - var(--b));width:25ch;color:var(--ink);overflow:hidden}
.reg li.new .pv{border-color:var(--acc)}

.status{position:fixed;left:0;right:0;bottom:0;height:var(--lh);background:var(--ink);color:var(--bg);display:flex;justify-content:space-between;padding:0 2ch;white-space:pre;overflow:hidden}
.status b{background:var(--acc);color:var(--acc-ink);padding:0 1ch;font-weight:var(--bold)}
.status span:last-child{color:var(--bg)}

body.grid::after{content:"";position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(var(--acc) var(--b),transparent var(--b)),linear-gradient(90deg,var(--faint) var(--b),transparent var(--b));
  background-size:1ch var(--lh);opacity:.35}

@media (max-width:1240px){.cols{grid-template-columns:24ch minmax(0,76ch)}.side{grid-column:2;position:static}}
@media (max-width:760px){
  :root{--fs:13px;--lh:20px}
  body{padding:var(--lh) 1ch calc(var(--lh)*3)}
  .cols{display:block}
  .toc{position:static;margin-bottom:var(--lh)}
  .toc .lab.gap,.toc p.mu{display:none}
  .toc-row{display:inline-block;margin-right:2ch}
  .toc .ld,.status span:last-child{display:none}
  .mast td:not(:first-child):not(:nth-child(4)){display:none}
  .map{overflow-x:auto}
  .draw,.reg li{grid-template-columns:1fr}
  .cvbox{font-size:calc((100vw - 40px) / 30.5);justify-self:start}
  .log td:nth-child(2),.log th:nth-child(2){display:none}
  td,th,td.nw{white-space:normal}
  .hm{display:none}
  th,td{padding-left:1ch;padding-right:calc(1ch - var(--b))}
  h1{font-size:calc(var(--fs)*1.6)}
}`;
}

function side(page, k) {
  const tags = {};
  POSTS.forEach((p) => p[3].forEach((t) => (tags[t] = (tags[t] || 0) + 1)));
  const topics = {};
  TILS.forEach((t) => (topics[t[1]] = (topics[t[1]] || 0) + 1));
  const n = SEC[page];
  const parts = {
    home: box(`${n}.A`, "Specifications", kv([["name", ME.name], ["role", ME.role], ["base", ME.city], ["handle", ME.handle], ["mail", `<a href="#">${ME.email}</a>`]])) +
      box(`${n}.B`, "Operation", `<p>Press the letter in <span class="k">[ ]</span> on any page to open it. Click the page first.</p>`),
    about: box(`${n}.A`, "Contact", kv([["mail", `<a href="#">${ME.email}</a>`], ["handle", ME.handle], ["base", ME.city]])),
    now: box(`${n}.A`, "Revision", kv([["date", NOW.updated], ["week", isoWeek(NOW.updated)], ["items", NOW.items.length]])),
    blog: box(`${n}.A`, "Tags", kv(Object.entries(tags).sort((a, b) => b[1] - a[1]).map(([t, c]) => [String(c).padStart(2, " "), "#" + t]))),
    notes: box(`${n}.A`, "Growth stages", kv(["seedling", "budding", "evergreen"].map((s) => [`<span class="ac">[${STAGE[s]}]</span>`, `${s} <span class="mu">${NOTES.filter((x) => x[1] === s).length}</span>`]))),
    til: box(`${n}.A`, "Log", kv([["entries", TILS.length], ["topics", Object.keys(topics).length], ["latest", TILS[0][0]], ["first", TILS[TILS.length - 1][0]]])),
    guestbook: box(`${n}.A`, "Density scale", `<pre class="seq" style="margin:0">sp . o O @ #</pre><p class="mu">light to dark</p>`) +
      box(`${n}.B`, "Operation", k.brush === "palette"
        ? `<p>Pick a glyph, then drag across the canvas. Keys 1 to 6 pick a glyph. A right-drag erases.</p>`
        : `<p>Click a cell to move it one step up the scale. Drag over cells to darken them. A click on # clears the cell.</p>`) +
      box(`${n}.C`, "Sign", `<p>Type a name and press SIGN. The drawing joins the register at half size.</p>`),
  };
  return `<aside class="side">${parts[page]}${advisory}</aside>`;
}

function shell(page, k, body) {
  const t = TYPES[k.type];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${TITLE[page]} · ${ME.handle} field manual</title>${t.link}<style>${css(k)}</style></head>
<body data-page="${page}">
<header class="mast"><table><tr>
  <td><b>${ME.handle.toUpperCase()}</b> / FIELD MANUAL FM-01</td><td>REV ${NOW.updated}</td><td>${ME.city.toUpperCase()} <span data-clock>--:--</span> IST</td><td>§${SEC[page]} OF 6</td>
</tr></table></header>
<div class="cols">${toc(page)}<main>${body}</main>${side(page, k)}</div>
<footer class="status"><span><b>FM-01</b> §${SEC[page]} ${TITLE[page].toUpperCase()}  rtwksai.com/${page === "home" ? "" : page}</span><span>${Object.values(KEY).join(" ")} go  . grid  <span data-clock>--:--</span> IST</span></footer>
<script>${keysJS()}${page === "guestbook" ? guestJS(k) : ""}</script>
<script>${BASE_JS}</script>
</body></html>`;
}

function keysJS() {
  const map = Object.fromEntries(Object.entries(KEY).map(([p, key]) => [key, p]));
  return `
const KEYS=${JSON.stringify(map)};
addEventListener("keydown",e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.target.closest("input,textarea,select"))return;
  const k=e.key.toLowerCase();
  if(k==="."){document.body.classList.toggle("grid");return}
  const p=KEYS[k];if(!p)return;
  document.querySelectorAll('.toc-row[data-p="'+p+'"]').forEach(a=>a.classList.add("press"));
  parent.postMessage({taste:"page",page:p},"*");
});`;
}

function guestJS(k) {
  return `
(()=>{const W=48,H=14,G=${JSON.stringify(GLYPHS)},MODE=${JSON.stringify(k.brush)};
const cv=document.getElementById("cv");let cells=new Array(W*H).fill(0),brush=4,paint=null,last=-1,hv=-1;
cv.innerHTML=Array.from({length:W*H},()=>"<span> </span>").join("");
const sp=cv.children;
const at=e=>{const r=cv.getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*W),y=Math.floor((e.clientY-r.top)/r.height*H);return x<0||y<0||x>=W||y>=H?-1:y*W+x};
const set=(i,g)=>{cells[i]=g;sp[i].textContent=G[g]};
// In cycle mode a drag darkens each cell it crosses by one step and stops at "#"; a click wraps back to blank.
const ink=(i,g)=>set(i,g==="up"?Math.min(cells[i]+1,G.length-1):g);
const line=(a,b,g)=>{let x0=a%W,y0=(a/W)|0;const x1=b%W,y1=(b/W)|0,dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let er=dx+dy,first=true;
  for(;;){if(!first)ink(y0*W+x0,g);first=false;if(x0===x1&&y0===y1)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx}if(e2<=dx){er+=dx;y0+=sy}}};
cv.addEventListener("contextmenu",e=>e.preventDefault());
cv.addEventListener("pointerdown",e=>{const i=at(e);if(i<0)return;cv.setPointerCapture(e.pointerId);
  if(MODE==="cycle"){paint="up";set(i,(cells[i]+1)%G.length)}else{paint=e.button===2?0:brush;set(i,paint)}last=i});
cv.addEventListener("pointermove",e=>{const i=at(e);if(hv!==i){if(hv>=0)sp[hv].classList.remove("hv");hv=i;if(i>=0)sp[i].classList.add("hv")}
  if(paint===null||i<0||i===last)return;line(last,i,paint);last=i});
const up=()=>{paint=null;last=-1};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
cv.addEventListener("pointerleave",()=>{if(hv>=0)sp[hv].classList.remove("hv");hv=-1});
const pal=document.getElementById("pal");
const pick=i=>{brush=i;pal&&pal.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.g==i))};
pal&&pal.addEventListener("click",e=>{const b=e.target.closest("button");if(b)pick(+b.dataset.g)});
addEventListener("keydown",e=>{if(MODE==="palette"&&!e.target.closest("input")&&e.key>="1"&&e.key<="6")pick(+e.key-1)});
document.getElementById("clr").onclick=()=>cells.forEach((_,i)=>set(i,0));
// Each preview cell keeps the densest glyph of its 2 × 2 block, so thin lines survive the downsample.
const preview=()=>{const rows=[];for(let y=0;y<H;y+=2){let s="";for(let x=0;x<W;x+=2)s+=G[Math.max(cells[y*W+x],cells[y*W+x+1],cells[(y+1)*W+x],cells[(y+1)*W+x+1])];rows.push(s)}return rows.join("\\n")};
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const reg=document.getElementById("reg");let n=${GUESTS.length};
document.getElementById("sign").addEventListener("submit",e=>{e.preventDefault();
  const nm=document.getElementById("nm"),msg=document.getElementById("msg");if(!nm.value.trim())return;
  const d=new Date().toLocaleDateString("en-US",{timeZone:"Asia/Kolkata",month:"short",day:"2-digit",year:"numeric"}).replace(",","");
  const blank=cells.every(c=>c===0);
  const li=document.createElement("li");li.className="new";n++;
  li.innerHTML='<pre class="pv">'+(blank?"\\n\\n\\n     (no drawing)\\n\\n\\n":preview())+'</pre><div><p><span class="ac">#'+String(n).padStart(3,"0")+'</span>  <b>'+esc(nm.value.trim())+'</b>  <span class="mu num">'+d+'</span></p><p>'+esc(msg.value.trim()||"—")+'</p></div>';
  reg.prepend(li);nm.value="";msg.value="";cells.forEach((_,i)=>set(i,0));li.scrollIntoView({block:"nearest"});
});})();`;
}

export default {
  id: "manual",
  name: "Field manual",
  pitch: "A technical field manual on a strict character grid, with numbered sections, box-drawn tables, and a keyboard to drive it: documentation as a personal site, for an engineer who writes about clocks and retries.",
  refs: ["https://owickstrom.github.io/the-monospace-web/", "https://radiant.computer/", "https://b-ark.ca/"],
  fonts: ["IBM Plex Mono", "Departure Mono"],
  knobs: {
    palette: ["paper", "blueprint", "phosphor"],
    type: ["plex", "departure"],
    brush: ["cycle", "palette"],
  },
  render(page, k) {
    return shell(page, k, PAGES_BODY[page](k));
  },
};
