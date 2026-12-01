import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, BASE_JS, L, fmtDate, isoWeek, code, gfont, rng } from "../content.js";

const ORDER = ["home", "about", "now", "blog", "notes", "til", "guestbook"];
const TODAY_ISO = "2026-11-11";
const MINUTES = POSTS.reduce((a, p) => a + p[4], 0);
const STAGES = ["seedling", "budding", "evergreen"];
const LINE = {
  home: ["you are here", "—"],
  about: ["work history, projects", `${WORK.length} jobs`],
  now: ["what I am doing now", `${NOW.items.length} items`],
  blog: ["long-form writing", `${POSTS.length} posts`],
  notes: ["digital garden", `${NOTES.length} notes`],
  til: ["today I learned", `${TILS.length} coupons`],
  guestbook: ["sign the spike", `${GUESTS.length} stubs`],
};

const PALETTES = {
  counter: { desk: "#cdc7bb", deskInk: "#2a2824", paper: "#fbf8f0", ink: "#1f1e1b", mu: "#4d4a44", red: "#b3261e", metal: "#6f7377", metalHi: "#a9adb1" },
  night: { desk: "#1d1e20", deskInk: "#d9dad6", paper: "#eef1ec", ink: "#1a1c1b", mu: "#454947", red: "#ad241c", metal: "#7c8186", metalHi: "#b8bcc0" },
};

// Martian Mono's width axis stands in for a thermal printer's double-width mode.
const TYPES = {
  martian: {
    link: gfont("Martian+Mono:wdth,wght@75..112.5,100..800", "Libre+Barcode+39+Text"),
    body: '"Martian Mono"', fs: 12, lh: 1.55, sm: 10.5, big: 25, bodyVar: '"wdth" 87.5', bigVar: '"wdth" 112.5', w: 420, bigW: 800, bold: 700, stroke: "0",
  },
  dotgothic: {
    link: gfont("DotGothic16", "Libre+Barcode+39+Text"),
    body: '"DotGothic16"', fs: 14, lh: 1.45, sm: 12, big: 32, bodyVar: "normal", bigVar: "normal", w: 420, bigW: 400, bold: 400, stroke: ".5px",
  },
};

const up = (s) => s.toUpperCase();
const dmy = (iso) => fmtDate(iso, "dmy");
const sep = (ch = "-") => `<div class="sep" aria-hidden="true" data-ch="${ch}"></div>`;
const row = (a, b, cls = "") => `<div class="row ${cls}"><span>${a}</span><span>${b}</span></div>`;
const bar = (s) => `<p class="bc" aria-label="barcode ${s}">*${up(s)}*</p>`;

function edge(page, kind) {
  if (kind === "zigzag") return "";
  // A tear: a polygon with a deterministic jitter along both edges.
  const r = rng(ORDER.indexOf(page) * 97 + 11);
  const top = [], bot = [];
  for (let x = 0; x <= 100; x += 1.5) top.push(`${x.toFixed(1)}% ${(r() * 3.5).toFixed(1)}px`);
  for (let x = 100; x >= 0; x -= 1.5) bot.push(`${x.toFixed(1)}% calc(100% - ${(r() * 6).toFixed(1)}px)`);
  return `.paper{clip-path:polygon(${[...top, ...bot].join(",")})}`;
}

function css(k, page) {
  const c = PALETTES[k.palette], t = TYPES[k.type];
  return `
:root{--desk:${c.desk};--desk-ink:${c.deskInk};--paper:${c.paper};--ink:${c.ink};--mu:${c.mu};--red:${c.red};--metal:${c.metal};--metal-hi:${c.metalHi};
  --w:${t.w}px;--fs:${t.fs}px;--sm:${t.sm}px;--big:${t.big}px;--bold:${t.bold}}
*{box-sizing:border-box;margin:0;padding:0}
html{background:var(--desk);color:var(--ink)}
body{min-height:100vh;font:400 var(--fs)/${t.lh} ${t.body},ui-monospace,monospace;font-variation-settings:${t.bodyVar};
  font-variant-numeric:tabular-nums;font-synthesis:none;-webkit-font-smoothing:antialiased;padding:56px 24px 96px}
::selection{background:var(--ink);color:var(--paper)}
a{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:2px}
a:hover{background:var(--ink);color:var(--paper);text-decoration:none}
a:focus-visible,button:focus-visible,input:focus-visible,textarea:focus-visible,.stub:focus-visible{outline:2px solid var(--red);outline-offset:2px}
b{font-weight:var(--bold)}
/* DotGothic16 has one weight, so bold text gets a thin stroke instead of synthesised bold. */
b,.store,.who,.title,.head,.li .n,.row.tot,.thanks,.dept-h,button{-webkit-text-stroke:${t.stroke} currentColor}
code{font:inherit}
code::before,code::after{content:"\`"}

.table{display:grid;justify-content:center;align-items:start;gap:88px;grid-template-columns:var(--w)}
.table.two{grid-template-columns:var(--w) 440px}
/* The shadow sits on the wrapper because the mask or clip on the paper would cut it off. */
.slip{filter:drop-shadow(0 1px 1px rgb(0 0 0 / .16)) drop-shadow(0 12px 16px rgb(0 0 0 / .14))}
.paper{background:var(--paper);padding:34px 28px 40px;width:var(--w);
  -webkit-mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/12px 51% repeat-x,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/12px 51% repeat-x;
  mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/12px 51% repeat-x,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/12px 51% repeat-x}
${k.edge === "torn" ? ".paper{-webkit-mask:none;mask:none}" : ""}
${edge(page, k.edge)}

.c{text-align:center}
.store{font-size:var(--big);line-height:1.1;font-weight:${t.bigW};font-variation-settings:${t.bigVar};text-align:center;letter-spacing:-.01em}
.who{text-align:center;font-weight:var(--bold);margin-top:10px}
.mu{color:var(--mu)}
.sm{font-size:var(--sm)}
.red{color:var(--red)}
.sep{height:calc(var(--fs)*${t.lh});overflow:hidden;white-space:nowrap;color:var(--mu);user-select:none}
.sep::before{content:attr(data-ch);display:block}
${["-", "=", "*", "."].map((ch) => `.sep[data-ch="${ch}"]::before{content:"${(ch + (ch === "*" ? " " : "")).repeat(ch === "*" ? 40 : 80)}"}`).join("")}
.row{display:flex;justify-content:space-between;gap:2ch;align-items:baseline}
.row>span:last-child{text-align:right;white-space:nowrap}
.row.tot{font-weight:var(--bold);font-size:calc(var(--fs)*1.25);font-variation-settings:${t.bigVar}}
.head{font-weight:var(--bold);letter-spacing:.06em}
.lede{text-wrap:pretty;margin:8px 0 2px;text-align:center}

nav.dept{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 1.2ch;margin:2px 0}
nav.dept a{text-decoration:none;padding:0 .4ch}
nav.dept a:hover{background:none;text-decoration:underline}
nav.dept a[aria-current]{background:var(--ink);color:var(--paper)}

.items{margin:4px 0}
.li{display:grid;grid-template-columns:3.5ch 1fr auto;column-gap:1.2ch;padding:5px 0}
.li .q{color:var(--mu)}
.li .n{font-weight:var(--bold)}
.li .n a{text-decoration-style:dotted;text-underline-offset:3px}
.li .a{text-align:right;white-space:nowrap}
.li .d{grid-column:2/4;color:var(--mu);font-size:var(--sm);text-wrap:pretty}
.li.unseen .q{color:var(--red)}
.prim .d{color:var(--ink);font-size:var(--fs)}
.prim .n{font-size:var(--sm);letter-spacing:.06em}
.cols{display:grid;grid-template-columns:3.5ch 1fr auto;column-gap:1.2ch;color:var(--mu);font-size:var(--sm)}
.cols span:last-child{text-align:right}
.title{font-size:calc(var(--fs)*1.35);font-weight:var(--bold);font-variation-settings:${t.bigVar};text-align:center;margin:6px 0 0;letter-spacing:.02em}
.inv{display:inline-block;background:var(--ink);color:var(--paper);padding:0 1ch}
.void .n,.void .d{text-decoration:line-through}
.void .q{color:var(--red)}

.bc{font-family:"Libre Barcode 39 Text",cursive;font-size:44px;line-height:1;text-align:center;margin:14px 0 4px;letter-spacing:0;white-space:nowrap;overflow:hidden;font-variation-settings:normal}
.thanks{text-align:center;font-weight:var(--bold);letter-spacing:.12em;margin-top:4px}
.stamp{display:inline-block;border:2px solid var(--red);color:var(--red);padding:2px 10px;font-weight:var(--bold);letter-spacing:.14em;transform:rotate(-6deg);margin:10px auto 0;font-size:calc(var(--fs)*1.1)}
.center{text-align:center}

.meter{display:inline-flex;gap:2px;vertical-align:middle;margin-right:.6ch}
.meter i{width:7px;height:7px;border:1px solid var(--ink)}
.meter i.on{background:var(--ink)}
.dept-h{font-weight:var(--bold);letter-spacing:.06em;margin-top:6px}

.coupons{margin:6px -28px 0}
.coupon{padding:12px 28px 14px}
/* Perforation: punched holes that show the desk through the paper. */
.cut{height:14px;margin:0;padding:0 28px;font-size:var(--sm);line-height:1;color:var(--mu);display:flex;align-items:center;
  background:radial-gradient(circle,var(--desk) 1.7px,#0000 2.2px) 4px 50%/9px 9px repeat-x}
.cut span{background:var(--paper);padding-right:.6ch}
.coupon .kind{display:flex;justify-content:space-between;font-size:var(--sm);letter-spacing:.08em}
.coupon .kind b{background:var(--ink);color:var(--paper);padding:0 .6ch;font-weight:var(--bold)}
.coupon p.t{font-size:calc(var(--fs)*1.08);margin:8px 0 6px;text-wrap:pretty}
.coupon .bc{font-size:30px;margin:6px 0 0;text-align:left}

form.print{display:grid;gap:10px;margin:6px 0}
form.print label{display:grid;gap:2px;font-size:var(--sm);letter-spacing:.06em;color:var(--mu)}
input,textarea{font:inherit;font-size:var(--fs);color:var(--ink);background:transparent;border:0;border-bottom:1px dashed var(--ink);padding:3px 0;border-radius:0;outline:none;width:100%;resize:none}
input:focus,textarea:focus{border-bottom-style:solid}
input::placeholder,textarea::placeholder{color:var(--mu);opacity:1}
button{font:inherit;font-weight:var(--bold);letter-spacing:.14em;color:var(--paper);background:var(--ink);border:0;padding:9px 0;cursor:pointer;width:100%}
button:hover{background:var(--red)}
button:active{transform:translateY(1px)}

.spike{position:relative;height:330px;margin-top:90px}
.base{position:absolute;left:50%;top:90px;width:216px;height:216px;margin:-108px 0 0 -108px;border-radius:50%;background:var(--metal);box-shadow:0 10px 18px rgb(0 0 0 / .22)}
.base::after{content:"";position:absolute;inset:14px;border-radius:50%;background:var(--metal-hi);box-shadow:inset 0 0 0 1px var(--metal)}
.stub{position:absolute;left:50%;top:90px;width:160px;margin:-22px 0 0 -80px;transform-origin:80px 22px;cursor:default;outline-offset:0}
.stub .paper{width:160px;min-height:190px;padding:40px 14px 22px;display:flex;flex-direction:column;font-size:var(--sm);
  -webkit-mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/10px 51% repeat-x,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/10px 51% repeat-x;
  mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/10px 51% repeat-x,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/10px 51% repeat-x}
.stub .paper{clip-path:none}
.stub .m{font-size:var(--fs);margin:8px 0 10px;text-wrap:pretty;flex:1}
.stub .row{flex-wrap:wrap;gap:0 1ch}
.stub .hole{position:absolute;left:74px;top:16px;width:12px;height:12px;border-radius:50%;background:var(--desk)}
.stub{cursor:pointer;transition:transform .12s ease-out}
.stub:hover,.stub:focus-visible{z-index:98!important}
.stub.front{z-index:99!important}
.nail{position:absolute;left:50%;top:90px;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--metal);border:2px solid var(--metal-hi);z-index:100;pointer-events:none}
.hint{color:var(--desk-ink);font-size:var(--sm);text-align:center;letter-spacing:.04em}
.stub.new .paper{outline:0}
.stub.new .no{color:var(--red)}

.advice{position:fixed;left:40px;bottom:44px;width:220px;transform:rotate(-4deg);display:none;z-index:200}
.advice .paper{width:220px;padding:22px 16px 20px;font-size:var(--sm);
  -webkit-mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/10px 51% repeat-x,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/10px 51% repeat-x;
  mask:conic-gradient(from 135deg at top,#0000,#000 1deg 89deg,#0000 90deg) top/10px 51% repeat-x,conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) bottom/10px 51% repeat-x;clip-path:none}
.advice p[data-advice-slot]{font-size:var(--fs);margin-top:6px;text-wrap:pretty}
body.idle .advice{display:block}

@media (max-width:720px){
  body{padding:24px 10px 72px}
  :root{--w:min(400px,calc(100vw - 20px))}
  .table,.table.two{grid-template-columns:var(--w);gap:40px}
  .paper{padding:30px 18px 36px}
  .coupons{margin-left:-18px;margin-right:-18px}
  .coupon,.cut{padding-left:18px;padding-right:18px}
  .spike{height:560px;width:var(--w)}
  .advice{left:12px;right:12px;bottom:12px;width:auto;transform:none}
  .advice .paper{width:100%}
}`;
}

function header(page) {
  const no = String(ORDER.indexOf(page) + 1).padStart(4, "0");
  return `
    <p class="store">${up(ME.handle)}.COM</p>
    <p class="who">${up(ME.name)}</p>
    <p class="c sm">${up(ME.role)}</p>
    <p class="c sm">${up(ME.city)} · <span data-clock>--:--</span> IST</p>
    ${sep("=")}
    <nav class="dept" aria-label="Pages">${ORDER.map((p) => L(up(p), p, p === page ? 'aria-current="page"' : "")).join("")}</nav>
    ${sep("=")}
    ${row(`RCPT ${no}`, dmy(TODAY_ISO), "sm")}
    ${row(`TILL 01 · ${up(page)}`, `WK ${isoWeek(TODAY_ISO).slice(6)}`, "sm")}
    ${sep()}`;
}

function footer(page) {
  return `
    ${sep()}
    <p class="thanks">THANK YOU FOR VISITING</p>
    ${bar(page === "guestbook" ? "guests" : page)}
    <p class="c sm">${ME.email} · please come again</p>`;
}

const PAGES_BODY = {
  home: () => `
    <p class="lede">${ME.line}</p>
    ${sep()}
    <p class="title">ONE VISIT</p>
    <p class="c sm mu">customer copy</p>
    <div class="cols"><span>QTY</span><span>ITEM</span><span>IN STOCK</span></div>
    ${sep(".")}
    <div class="items">${ORDER.map((p) => `
      <div class="li" data-page="${p}"><span class="q" data-qty="${p}">${p === "home" ? 1 : 0}</span><span class="n">${L(up(p), p)}</span><span class="a">${LINE[p][1]}</span><span class="d">${LINE[p][0]}</span></div>`).join("")}
    </div>
    ${sep()}
    ${row("PAGES IN STORE", ORDER.length)}
    ${row("PAGES SEEN", `<span id="seen">1</span>`)}
    ${row("STILL TO SEE", `<span id="left">${ORDER.length - 1}</span>`)}
    ${sep()}
    ${row("TOTAL DUE", "INR 0.00", "tot")}
    <p class="sm mu" id="next">Unseen items are marked in red. Your visits are counted on this device only.</p>
    <p class="center"><span class="stamp">PAID ${dmy(TODAY_ISO)}</span></p>`,

  about: () => `
    <p class="title">EMPLOYMENT RECEIPT</p>
    <p class="c sm mu">${ME.role}</p>
    ${sep()}
    <p class="head">SERVICE RECORD</p>
    <div class="items">${WORK.map(([a, b, role, where, what]) => `
      <div class="li"><span class="q">1 x</span><span class="n">${up(role)}</span><span class="a">${a}–${up(b)}</span><span class="d">${where}. ${what}</span></div>`).join("")}
    </div>
    ${sep()}
    <p class="head">PROJECTS</p>
    <div class="items">${PROJECTS.map(([t, y, stack, st, line]) => `
      <div class="li"><span class="q">1 x</span><span class="n">${up(t)}</span><span class="a ${st === "archived" ? "mu" : "red"}">${up(st)}</span><span class="d">${line}<br>${y} · ${stack.join(" · ")}</span></div>`).join("")}
    </div>
    ${sep()}
    ${row("JOBS", WORK.length)}
    ${row("PROJECTS", PROJECTS.length)}
    ${row("LIVE OR BUILDING", PROJECTS.filter((p) => p[3] !== "archived").length)}
    ${sep()}
    ${row("CONTACT", `<a href="#">${ME.email}</a>`)}
    ${row("HANDLE", ME.handle)}`,

  now: () => `
    <p class="title">NOW</p>
    <p class="c sm mu">itemised, updated ${dmy(NOW.updated)}</p>
    ${sep()}
    <div class="items prim">${NOW.items.map(([a, b]) => `
      <div class="li"><span class="q">1 x</span><span class="n">${up(a)}</span><span class="a"></span><span class="d">${b}</span></div>`).join("")}
    </div>
    ${sep()}
    <p class="head">CORRECTIONS</p>
    <div class="items">${NOW.changed.map(([s, t]) => `
      <div class="li ${s === "-" ? "void" : ""}"><span class="q">${s === "-" ? "VOID" : "ADD"}</span><span class="n">${up(t.split(":")[0])}</span><span class="a">${s === "-" ? "-1" : "+1"}</span><span class="d">${t.split(": ")[1]}</span></div>`).join("")}
    </div>
    ${sep()}
    ${row("ITEMS", NOW.items.length, "tot")}
    ${row("LAST UPDATED", fmtDate(NOW.updated, "relative"), "sm")}`,

  blog: () => `
    <p class="title">ITEMISED BILL</p>
    <p class="c sm mu">priced in minutes of reading</p>
    ${sep()}
    <div class="cols"><span>NO</span><span>ITEM</span><span>MIN</span></div>
    ${sep(".")}
    <div class="items">${POSTS.map(([t, d, date, tags, m], i) => `
      <div class="li"><span class="q">${String(i + 1).padStart(2, "0")}</span><span class="n">${L(up(t), "blog")}</span><span class="a">${m}.00</span><span class="d">${dmy(date)} · ${d}<br>${tags.map((x) => "#" + x).join(" ")}</span></div>`).join("")}
    </div>
    ${sep()}
    ${row("ITEMS", POSTS.length)}
    ${row("SUBTOTAL", `${MINUTES}.00`)}
    ${row("TAX", "0.00")}
    ${sep()}
    ${row("TOTAL", `${Math.floor(MINUTES / 60)} H ${MINUTES % 60} MIN`, "tot")}`,

  notes: () => `
    <p class="title">STOCK REPORT</p>
    <p class="c sm mu">a digital garden, by growth stage</p>
    ${sep()}
    ${[...STAGES].reverse().map((st) => {
      const si = STAGES.indexOf(st), list = NOTES.filter((n) => n[1] === st);
      return `<div class="row dept-h"><span><span class="meter">${STAGES.map((_, j) => `<i class="${j <= si ? "on" : ""}"></i>`).join("")}</span>${up(st)}</span><span>${list.length}</span></div>
      <div class="items">${list.map(([t, g, d, tags, links]) => `
        <div class="li"><span class="q">1 x</span><span class="n">${L(up(t), "notes")}</span><span class="a sm">${links} LINK${links === 1 ? "" : "S"}</span><span class="d">updated ${dmy(d)} · ${tags.map((x) => "#" + x).join(" ")}</span></div>`).join("")}
      </div>`;
    }).join(sep("."))}
    ${sep()}
    <p class="head">ITEM DETAIL · ${up(NOTES[0][0])}</p>
    <p class="sm mu">${NOTES[0][1]} · ${NOTES[0][4]} links</p>
    <p style="margin-top:6px;text-wrap:pretty">${NOTE_BODY}</p>`,

  til: () => `
    <p class="title">COUPONS</p>
    <p class="c sm mu">today I learned. one fact each</p>
    <div class="coupons">${TILS.map(([d, t, s], i) => `
      ${i ? `<div class="cut" aria-hidden="true"><span>8&lt;</span></div>` : ""}
      <div class="coupon"><p class="kind"><b>${up(t)}</b><span>${dmy(d)} · ${isoWeek(d).slice(5)}</span></p><p class="t">${code(s)}</p>${bar(t)}</div>`).join("")}
    </div>`,

  guestbook: () => `
    <p class="title">GUEST REGISTER</p>
    <p class="c sm mu">print a stub. it goes on the spike</p>
    ${sep()}
    <form class="print" id="print" autocomplete="off">
      <label>NAME<input id="nm" maxlength="18" required placeholder="your name"></label>
      <label>MESSAGE<textarea id="msg" rows="3" maxlength="90" placeholder="say something kind"></textarea></label>
      <button type="submit">PRINT</button>
    </form>
    ${sep()}
    <div class="items" id="ledger">${GUESTS.map(([n, m, d], i) => `
      <div class="li"><span class="q">${String(GUESTS.length - i).padStart(3, "0")}</span><span class="n">${up(n)}</span><span class="a">${dmy(d).slice(0, 5)}</span></div>`).join("")}
    </div>
    ${sep()}
    ${row("STUBS ON SPIKE", `<span id="count">${GUESTS.length}</span>`, "tot")}`,
};

// Stubs turn freely on the nail, so the stack fans out like a hand of cards: newest straight down, older ones further out.
const fanAngle = (depth, total) => {
  if (!depth) return -2;
  const step = Math.min(30, 170 / Math.max(1, total - 1));
  const k = Math.ceil(depth / 2);
  return (depth % 2 ? -1 : 1) * Math.min(80, k * step) + ((depth * 7) % 5) - 2;
};

function stub([name, msg, date, site], n, i, total) {
  const a = fanAngle(total - 1 - i, total).toFixed(1);
  return `<div class="stub slip" tabindex="0" role="button" aria-label="Stub from ${name}" data-a="${a}" style="transform:rotate(${a}deg);z-index:${i + 1}">
    <div class="paper"><span class="hole"></span>
      <div class="row"><b class="no">#${String(n).padStart(3, "0")}</b><span>${dmy(date)}</span></div>
      <p class="m">${msg}</p>
      <div class="row"><b>${up(name)}</b><span>${site || ""}</span></div>
    </div></div>`;
}

function spike() {
  const list = [...GUESTS].reverse();
  return `<div><div class="spike" id="spike"><div class="base"></div>
    ${list.map((g, i) => stub(g, i + 1, i, list.length)).join("")}
    <div class="nail"></div></div>
    <p class="hint">click a stub to swing it round the nail</p></div>`;
}

function shell(page, k, body) {
  const t = TYPES[k.type];
  const two = page === "guestbook";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page} · ${ME.handle}.com receipt</title>${t.link}<style>${css(k, page)}</style></head>
<body data-page="${page}">
<main class="table${two ? " two" : ""}">
  <div class="slip"><article class="paper">${header(page)}${body}${footer(page)}</article></div>
  ${two ? spike() : ""}
</main>
<aside class="advice slip" aria-live="polite"><div class="paper"><p class="head sm">UNSOLICITED ADVICE</p>${sep()}<p data-advice-slot></p><p class="sm mu" style="margin-top:8px">no charge</p></div></aside>
<script>${visitsJS(page)}${two ? guestJS() : ""}</script>
<script>${BASE_JS}</script>
</body></html>`;
}

// Count page views on this device, so the home receipt lists what the visitor has not seen yet.
function visitsJS(page) {
  return `
(()=>{let v={};try{v=JSON.parse(localStorage.getItem("rcpt-visits")||"{}")}catch(e){}
v[${JSON.stringify(page)}]=(v[${JSON.stringify(page)}]||0)+1;try{localStorage.setItem("rcpt-visits",JSON.stringify(v))}catch(e){}
const q=document.querySelectorAll("[data-qty]");if(!q.length)return;let seen=0;
q.forEach(n=>{const c=v[n.dataset.qty]||0;n.textContent=c;n.closest(".li").classList.toggle("unseen",!c);if(c)seen++});
document.getElementById("seen").textContent=seen;document.getElementById("left").textContent=q.length-seen;})();`;
}

function guestJS() {
  return `
(()=>{const f=document.getElementById("print"),sp=document.getElementById("spike"),led=document.getElementById("ledger"),cnt=document.getElementById("count");
// A click swings one stub upright on top of the pile; the previous one falls back to its place in the fan.
const swing=el=>{sp.querySelectorAll(".stub.front").forEach(s=>{s.classList.remove("front");s.style.transform="rotate("+s.dataset.a+"deg)"});
  if(el){el.classList.add("front");el.style.transform="rotate(-1deg)"}};
sp.addEventListener("click",e=>{const el=e.target.closest(".stub");swing(el&&!el.classList.contains("front")?el:null)});
sp.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("stub")){e.preventDefault();e.target.click()}});
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
f.addEventListener("submit",e=>{e.preventDefault();const nm=document.getElementById("nm"),msg=document.getElementById("msg");
  const name=nm.value.trim();if(!name)return;
  const stubs=sp.querySelectorAll(".stub"),n=stubs.length+1;
  const d=new Date().toLocaleDateString("en-GB",{timeZone:"Asia/Kolkata",day:"2-digit",month:"2-digit",year:"numeric"}).replace(/\\//g,".");
  const fan=${fanAngle.toString()};
  stubs.forEach((s,i)=>{s.dataset.a=fan(n-1-i,n).toFixed(1);s.classList.remove("front");s.style.transform="rotate("+s.dataset.a+"deg)"});
  const el=document.createElement("div");el.className="stub slip new";el.tabIndex=0;el.style.zIndex=n;el.dataset.a=fan(0,n);el.setAttribute("role","button");el.style.transform="rotate("+el.dataset.a+"deg)";
  el.innerHTML='<div class="paper"><span class="hole"></span><div class="row"><b class="no">#'+String(n).padStart(3,"0")+'</b><span>'+d+'</span></div><p class="m">'+esc(msg.value.trim()||"(no message)")+'</p><div class="row"><b>'+esc(name.toUpperCase())+'</b><span>just now</span></div></div>';
  sp.insertBefore(el,sp.querySelector(".nail"));
  const li=document.createElement("div");li.className="li";li.innerHTML='<span class="q red">'+String(n).padStart(3,"0")+'</span><span class="n">'+esc(name.toUpperCase())+'</span><span class="a">'+d.slice(0,5)+'</span>';
  led.prepend(li);cnt.textContent=n;nm.value="";msg.value="";
});})();`;
}

export default {
  id: "receipt",
  name: "Till receipt",
  pitch: "Every page is a thermal-paper receipt on a plain desk: line items, voids, coupons, and a barcode. It suits someone who builds payment systems and thinks about the moment a debit prints.",
  refs: ["https://sams-receipt.vercel.app/"],
  fonts: ["Martian Mono", "DotGothic16", "Libre Barcode 39 Text"],
  knobs: {
    palette: ["counter", "night"],
    type: ["martian", "dotgothic"],
    edge: ["zigzag", "torn"],
  },
  render(page, k) {
    return shell(page, k, PAGES_BODY[page](k));
  },
};
