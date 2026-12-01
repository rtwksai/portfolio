import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, PAGES, BASE_JS, L, fmtDate, isoWeek, code, rng, gfont, fontshare } from "../content.js";

const PAL = {
  paper: { bg: "#f6f2e9", ink: "#1c1a17", mu: "#4a453d", acc: "#9e2a1c", rule: "#d8cfbd", hi: "#ebe4d4" },
  night: { bg: "#171512", ink: "#e8e2d4", mu: "#b3ab9a", acc: "#e3a15a", rule: "#3b362e", hi: "#24211c" },
};
const TYPE = {
  newsreader: {
    link: gfont("Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..700", "Hanken+Grotesk:wght@400..600", "Spline+Sans+Mono:wght@400"),
    serif: '"Newsreader", Georgia, serif', sans: '"Hanken Grotesk", system-ui, sans-serif', size: 20, lh: 1.56, intro: 350,
  },
  gambetta: {
    link: fontshare("gambetta@400,401,500,501,600") + gfont("Instrument+Sans:wght@400..600", "Spline+Sans+Mono:wght@400"),
    serif: '"Gambetta", Georgia, serif', sans: '"Instrument Sans", system-ui, sans-serif', size: 19, lh: 1.62, intro: 400,
  },
};
const LABEL = { home: "Home", about: "About", now: "Now", blog: "Writing", notes: "Notes", til: "TIL", guestbook: "Guestbook" };

// One word from each guest's own message; the guestbook asks each visitor for exactly one.
const WORD = { mira: "lovely", tejas: "hi", anon: "saved", k: "cat", ishaan: "waiting" };
const wordOf = (g) => WORD[g[0]] || g[1].split(/\s+/).sort((a, b) => b.length - a.length)[0].replace(/[^\w-]/g, "");

const esc = (s) => String(s).replace(/&(?!\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const day = (iso) => fmtDate(iso).slice(0, 6);
const sn = (html) => `<span class="snr"></span><span class="sn">${html}</span>`;
const mn = (html, cls = "") => `<span class="mn ${cls}">${html}</span>`;
const ADVICE = mn(`<span class="lab">Unsolicited advice</span><span data-advice-slot></span>`, "advice");
const mark = (stage) => {
  const fill = { seedling: "none", budding: "url(#half)", evergreen: "currentColor" }[stage];
  return `<svg class="mark ${stage}" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="3.6" fill="${fill}" stroke="currentColor" stroke-width="1.1"/></svg>`;
};

// Everything dated on the site, so the margin can say what else happened in a post's week.
const DATED = [
  ...POSTS.map((p) => ({ kind: "Essay", title: p[0], date: p[2] })),
  ...NOTES.map((n) => ({ kind: "Note", title: n[0], date: n[2], extra: n[1] })),
  ...TILS.map((t) => ({ kind: "TIL", title: code(t[2]), date: t[0], extra: t[1] })),
];
function weekPanel(post, i) {
  const w = isoWeek(post[2]);
  const d = new Date(post[2]);
  const mon = new Date(d); mon.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  const sun = new Date(mon); sun.setUTCDate(mon.getUTCDate() + 6);
  const iso = (x) => x.toISOString().slice(0, 10);
  const others = DATED.filter((x) => x.title !== post[0]);
  const same = others.filter((x) => isoWeek(x.date) === w);
  const item = (x) => `<li><span class="lab">${x.kind}${x.extra ? ` · ${x.extra}` : ""}</span><br>${x.title} <span class="dt">${day(x.date)}</span></li>`;
  let body;
  if (same.length) body = `<ul>${same.map(item).join("")}</ul>`;
  else {
    const near = others.reduce((a, b) => (Math.abs(new Date(b.date) - d) < Math.abs(new Date(a.date) - d) ? b : a));
    const n = Math.round((new Date(near.date) - d) / 864e5);
    body = `<p>A quiet week otherwise. The nearest entry is ${Math.abs(n)} days ${n > 0 ? "later" : "earlier"}:</p><ul>${item(near)}</ul>`;
  }
  return `<template id="wk${i}"><span class="lab">Week ${+w.slice(6)} of ${w.slice(0, 4)}</span><span class="range">${day(iso(mon))} to ${day(iso(sun))}</span>${body}</template>`;
}

function css(k) {
  const p = PAL[k.palette], t = TYPE[k.type];
  return `
:root{--bg:${p.bg};--ink:${p.ink};--mu:${p.mu};--acc:${p.acc};--rule:${p.rule};--hi:${p.hi};--serif:${t.serif};--sans:${t.sans};--mono:"Spline Sans Mono",ui-monospace,Menlo,monospace;color-scheme:${k.palette === "night" ? "dark" : "light"}}
*{box-sizing:border-box}
html{background:var(--bg)}
body{margin:0;color:var(--ink);font:400 ${t.size}px/${t.lh} var(--serif);font-optical-sizing:auto;font-kerning:normal;-webkit-font-smoothing:antialiased;counter-reset:sn}
::selection{background:var(--acc);color:var(--bg)}
.page{position:relative;width:960px;margin:0 auto;padding:52px 0 88px}
.col{width:640px}
p,li{text-wrap:pretty}
.intro,.lede,.poem,.say,h1,h2,h3{hyphens:manual}
h1,h2,h3{text-wrap:balance;font-weight:400}
a{color:inherit;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.2em;text-decoration-color:color-mix(in srgb,var(--ink) 32%,transparent);transition:color .12s,text-decoration-color .12s}
a:hover,a:focus-visible{color:var(--acc);text-decoration-color:var(--acc);outline:none}
code{font:.8em/1 var(--mono);background:var(--hi);padding:.12em .32em;border-radius:2px;white-space:nowrap}
.lab{font:600 11px/1.5 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--mu);font-style:normal}
time,.dt,.num{font-variant-numeric:tabular-nums lining-nums}

.top{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid var(--rule);padding-bottom:14px;margin-bottom:76px}
.top .me{font-style:italic;font-size:21px;text-decoration:none;letter-spacing:-.005em}
.top .me span{font-style:normal;color:var(--mu);font-size:15px;margin-left:.6em}
nav{display:flex;flex-wrap:wrap;gap:0 24px}
nav a{font:500 11.5px/1 var(--sans);letter-spacing:.13em;text-transform:uppercase;text-decoration:none;color:var(--mu);padding-bottom:4px}
nav a[aria-current]{color:var(--ink);box-shadow:inset 0 -1px var(--acc)}

h1{font-size:46px;line-height:1.08;letter-spacing:-.012em;margin:0 0 .35em;font-variation-settings:"opsz" 72}
.lede{font-size:22px;line-height:1.45;font-style:italic;color:var(--mu);margin:0 0 2.4em}
h2{font:600 11px/1.5 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--mu);margin:3.4em 0 1.1em}
p{margin:0 0 1em}
.intro{font-size:34px;line-height:1.3;font-weight:${t.intro};letter-spacing:-.006em;margin:0 0 .75em;font-variation-settings:"opsz" 48}
.intro em{font-style:italic}

.snr{counter-increment:sn}
.snr::after{content:counter(sn);font:600 11px/0 var(--sans);vertical-align:super;color:var(--acc);margin-left:.08em}
.sn,.mn{float:right;clear:right;width:236px;margin:.35em -320px 1em 0;font:400 15px/1.48 var(--serif);color:var(--mu);letter-spacing:0;text-transform:none;text-wrap:pretty}
.sn::before{content:counter(sn);font:600 11px/1 var(--sans);color:var(--acc);margin-right:.5em}
.mn .lab{display:block;margin-bottom:.15em}
.advice{color:var(--ink);font-style:italic}
.advice .lab{color:var(--acc);font-style:normal}
.mg{position:absolute;left:720px;width:236px;font-size:15px;line-height:1.48;color:var(--mu)}
.mg .lab{display:block}
.mg .range{display:block;font-style:italic;margin-bottom:.6em}
.mg ul{list-style:none;margin:0;padding:0}
.mg li{margin:0 0 .5em;color:var(--ink)}
.mg li .lab{color:var(--acc);margin-right:.2em;display:inline}
.mg .dt{color:var(--mu);white-space:nowrap}
.mg .who{display:block;font-size:24px;line-height:1.2;color:var(--ink);margin:.1em 0 .2em}
.mg p{margin:0 0 .5em}
.mg code{white-space:normal}

.list{list-style:none;padding:0;margin:0}
.list li{display:grid;grid-template-columns:6.6em 1fr;column-gap:1em;align-items:baseline;padding:.6em 0 .65em;border-top:1px solid var(--rule)}
.list li:last-child{border-bottom:1px solid var(--rule)}
.list time{font:500 11.5px/1.5 var(--sans);letter-spacing:.09em;text-transform:uppercase;color:var(--mu);cursor:default;outline:none;justify-self:start}
.list time[tabindex]{border-bottom:1px dotted color-mix(in srgb,var(--mu) 60%,transparent)}
.list li.on time{color:var(--acc);border-bottom-color:var(--acc)}
.list .t{font-size:21px;line-height:1.3}
.list .min{font:500 11px/1 var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--mu);margin-left:.6em;white-space:nowrap}
.list .ds{grid-column:2;margin:.15em 0 0;font-style:italic;color:var(--mu);font-size:17px;line-height:1.45}
.list .tags{margin-left:.9em;color:var(--mu);opacity:.85}
.year{font:400 15px/1 var(--serif);font-style:italic;color:var(--mu);margin:2.6em 0 .7em;letter-spacing:0;text-transform:none}
.more{margin-top:1.4em;font-size:17px}

.mark{width:.62em;height:.62em;vertical-align:.06em;margin-right:.55em;color:var(--acc)}
.mark.seedling{color:var(--mu)}
.stage{font-style:italic;color:var(--mu);font-size:16px;margin-left:.4em}
.feature{border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);padding:1.6em 0 .6em;margin:0 0 1em}
.feature h3{font-size:30px;line-height:1.15;margin:.25em 0 .5em;font-style:italic;font-variation-settings:"opsz" 48}
.feature p{font-size:21px}
.feature p::first-letter{float:left;font-size:3.6em;line-height:.82;margin:.06em .08em 0 0;color:var(--acc);font-style:normal;font-variation-settings:"opsz" 72}

.til{margin:0;padding:.75em 0;border-top:1px solid var(--rule)}
.til:last-of-type{border-bottom:1px solid var(--rule)}
.til .lab{color:var(--acc);margin-right:.7em}
.til .mn{margin-top:.25em}
.til .mn time{font:500 11.5px/1.5 var(--sans);letter-spacing:.09em;text-transform:uppercase}

dl.now{margin:0}
dl.now div{display:grid;grid-template-columns:7.4em 1fr;column-gap:1em;align-items:baseline;padding:.65em 0;border-top:1px solid var(--rule)}
dl.now div:last-child{border-bottom:1px solid var(--rule)}
dl.now dt{font:600 11px/1.5 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}
dl.now dd{margin:0;font-size:22px;line-height:1.38}
.diff{display:block;margin-top:.3em}
.diff del{text-decoration-thickness:1px;color:var(--mu)}
.diff ins{text-decoration:none;color:var(--ink)}
.diff b{font:600 11px var(--sans);color:var(--acc);display:inline-block;width:1em}

.entry{margin:0 0 1.15em}
.entry b{font-weight:600}
.entry i{font-style:italic}

.poem{font-size:58px;line-height:1.22;letter-spacing:-.015em;margin:.5em 0 .7em;font-variation-settings:"opsz" 72;text-wrap:pretty}
.poem .w{cursor:default;outline:none;border-radius:1px;transition:color .1s}
.poem .w:hover,.poem .w:focus,.poem .w.on{color:var(--acc)}
.poem .w.new{box-shadow:inset 0 -2px var(--acc)}
.poem.verse{font-size:44px;line-height:1.3;font-style:italic}
.poem.verse .w{display:block;width:max-content}
.poem.verse .stop{display:none}
.poem::first-letter{text-transform:uppercase}
.say{font-size:22px;line-height:2.1;margin:1.4em 0 .6em}
.say input{font:inherit;font-style:italic;color:var(--ink);background:transparent;border:0;border-bottom:1px solid var(--ink);width:7.5em;padding:0 .1em;border-radius:0;outline:none}
.say input:focus{border-bottom-color:var(--acc)}
.say input::placeholder{color:var(--mu);opacity:.8}
.say button{font:600 11px/1 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--ink);background:transparent;border:1px solid var(--ink);padding:.75em 1.1em;margin-left:.5em;cursor:pointer;vertical-align:.2em;transition:color .12s,border-color .12s}
.say button:hover,.say button:focus-visible{color:var(--acc);border-color:var(--acc);outline:none}
.say .note{display:block;font-size:15px;line-height:1.4;font-style:italic;color:var(--mu)}

.foot{display:flex;justify-content:space-between;border-top:1px solid var(--rule);margin-top:96px;padding-top:14px}
.foot,.foot a{font:500 11px/1.5 var(--sans);letter-spacing:.13em;text-transform:uppercase;color:var(--mu)}

@media (max-width:760px){
  body{font-size:18px}
  .page{width:auto;padding:28px 22px 64px}
  .col{width:auto}
  .top{display:block;margin-bottom:44px}
  nav{margin-top:14px;gap:12px 16px}
  h1{font-size:36px}
  .intro{font-size:26px}
  .poem{font-size:30px}
  code{white-space:normal}
  .sn,.mn{float:none;display:block;width:auto;margin:.5em 0 .8em;padding-left:12px;border-left:1px solid var(--rule)}
  .mg{position:static;width:auto;margin-top:1.4em;padding-left:12px;border-left:1px solid var(--acc)}
  .list li,dl.now div{grid-template-columns:1fr}
  .list .ds{grid-column:1}
  .foot{display:block;line-height:2}
}
body:not(.idle) .advice{display:none}`;
}

function shell(page, k, body) {
  const t = TYPE[k.type];
  const nav = PAGES.map((p) => L(LABEL[p], p, p === page ? 'aria-current="page"' : "")).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${LABEL[page]} · ${ME.name}</title>${t.link}<style>${css(k)}</style></head>
<body><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="half" x1="0" x2="1"><stop offset=".5" stop-color="currentColor"/><stop offset=".5" stop-color="transparent"/></linearGradient></defs></svg>
<div class="page">
<header class="top">${L(`${ME.name}<span>${ME.city}</span>`, "home", 'class="me"')}<nav>${nav}</nav></header>
${body}
<footer class="foot"><span>${ME.name}, ${ME.city}</span><span><span data-clock>--:--</span> IST</span><a href="#">${ME.email}</a></footer>
</div>
<script>${JS}</script>
<script>${BASE_JS}</script></body></html>`;
}

// Page-local behaviour: the week margin, and the one-word guestbook.
const JS = `
const page=document.querySelector(".page");
const place=(panel,el)=>{panel.style.top=(el.getBoundingClientRect().top-page.getBoundingClientRect().top)+"px"};
const wk=document.getElementById("wk");
if(wk){const l=document.querySelector(".list");if(l)place(wk,l);document.querySelectorAll("time[data-wk]").forEach(el=>{const show=()=>{document.querySelectorAll(".list li.on").forEach(n=>n.classList.remove("on"));el.closest("li").classList.add("on");wk.innerHTML=document.getElementById(el.dataset.wk).innerHTML;place(wk,el)};el.addEventListener("pointerenter",show);el.addEventListener("focus",show)})}
const gw=document.getElementById("gw"),poem=document.getElementById("poem");
if(poem){
  const show=w=>{poem.querySelectorAll(".on").forEach(n=>n.classList.remove("on"));w.classList.add("on");gw.innerHTML='<span class="lab">'+w.dataset.when+'</span><i class="who">'+w.dataset.name+'</i>'+(w.dataset.site?'<br><a href="#">'+w.dataset.site+'</a>':"")+'<br>left the word \\u201c'+w.textContent+'\\u201d';place(gw,w)};
  poem.addEventListener("pointerover",e=>{const w=e.target.closest(".w");if(w)show(w)});
  poem.addEventListener("focusin",e=>{const w=e.target.closest(".w");if(w)show(w)});
  const f=document.getElementById("say"),note=document.getElementById("note"),count=document.getElementById("count");
  const clean=s=>s.replace(/[<>&"]/g,"");
  f.addEventListener("submit",e=>{e.preventDefault();
    const raw=f.w.value.trim(),parts=raw.split(/\\s+/),word=clean(parts[0]||"").slice(0,24);
    if(!word){note.textContent="Your word is empty. Write one word.";f.w.focus();return}
    const s=document.createElement("span");s.className="w new";s.tabIndex=0;s.textContent=word;
    s.dataset.name=clean(f.n.value.trim())||"a visitor";s.dataset.when="Just now";s.dataset.site="";
    if(poem.classList.contains("verse"))s.style.paddingLeft=(Math.floor(Math.random()*7)*1.4)+"em";
    const stop=poem.querySelector(".stop");poem.insertBefore(document.createTextNode(" "),stop);poem.insertBefore(s,stop);
    count.textContent=poem.querySelectorAll(".w").length;document.getElementById("names").textContent+=", "+s.dataset.name;
    note.textContent=parts.length>1?"One word only, so the poem kept \\u201c"+word+"\\u201d.":"Your word is now part of the paragraph.";
    f.reset();show(s)});
  const ws=poem.querySelectorAll(".w");if(ws.length)show(ws[ws.length-1]);
}`;

const intro = () => {
  const [first, ...rest] = ME.line.split(". ");
  return [first + ".", rest.join(". ")];
};

function postList(posts, offset = 0, desc = true) {
  return `<ol class="list">${posts.map((p, i) => `<li><time tabindex="0" data-wk="wk${i + offset}" datetime="${p[2]}">${fmtDate(p[2])}</time><span>${L(p[0], "blog", 'class="t"')}<span class="min">${p[4]} min</span></span>${desc ? `<p class="ds">${p[1]}</p>` : ""}</li>`).join("")}</ol>`;
}

const BODY = {
  home(k) {
    const [a, b] = intro();
    const recent = POSTS.slice(0, 4);
    return `<main class="col">
<p class="intro">I am ${ME.name}, a backend engineer at ${L("CRED", "about")} in ${ME.city}.${sn(`It is <span data-clock>--:--</span> in ${ME.city} now.`)} ${a}${ADVICE}</p>
<p>${b} The ${L("notes", "notes")} grow from seedling to evergreen, the ${L("TIL", "til")} page keeps the small things, and the ${L("now", "now")} page says what has my attention. The ${L("guestbook", "guestbook")} asks you for one word.</p>
<h2>Recent writing</h2>
<div id="wk" class="mg" style="top:0"><span class="lab">The same week</span><i>Hover a date to see what else happened that week.</i></div>
${postList(recent, 0, false)}
${recent.map(weekPanel).join("")}
<p class="more">${L(`All ${POSTS.length} essays`, "blog")}, from ${POSTS.at(-1)[2].slice(0, 4)} to ${POSTS[0][2].slice(0, 4)}.</p>
</main>`;
  },

  about() {
    const [a, b] = intro();
    return `<main class="col">
<h1>About${ADVICE}</h1>
<p class="lede">${ME.role}, in ${ME.city}.</p>
<p>${a} ${b}</p>
<h2>Work</h2>
${WORK.map((w) => `<p class="entry">${mn(`<span class="num">${w[0]}&ndash;${w[1]}</span>`)}<b>${w[2]}</b>, ${w[3]}. ${w[4]}</p>`).join("")}
<h2>Projects</h2>
${PROJECTS.map((p) => `<p class="entry">${mn(`<span class="lab">${p[3]}</span><span class="num">${p[1]}</span>, ${p[2].join(", ")}`)}<i>${p[0]}</i>. ${p[4]}</p>`).join("")}
<h2>Write to me</h2>
<p>The address is <a href="#">${ME.email}</a>.</p>
</main>`;
  },

  now() {
    return `<main class="col">
<h1>Now${ADVICE}</h1>
<p class="lede">What has my attention, as of ${fmtDate(NOW.updated, "long")}.${sn(`<span class="lab">Since the last update</span>${NOW.changed.map(([s, v]) => `<span class="diff"><b>${s === "+" ? "+" : "&minus;"}</b>${s === "+" ? `<ins>${v}</ins>` : `<del>${v}</del>`}</span>`).join("")}`)}</p>
<dl class="now">${NOW.items.map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join("")}</dl>
</main>`;
  },

  blog() {
    const years = [...new Set(POSTS.map((p) => p[2].slice(0, 4)))];
    let i = 0;
    return `<main class="col">
<h1>Writing${ADVICE}</h1>
<p class="lede">${POSTS.length} essays on clocks, payments, containers, and failure. ${sn("Hover a date, or focus it, and this margin shows what else I wrote that week.")}</p>
<div id="wk" class="mg" style="top:0"></div>
${years.map((y) => {
      const ps = POSTS.filter((p) => p[2].startsWith(y));
      const html = `<h2 class="year">${y}</h2>${postList(ps, i)}`;
      i += ps.length;
      return html;
    }).join("")}
${POSTS.map(weekPanel).join("")}
</main>`;
  },

  notes() {
    const order = ["evergreen", "budding", "seedling"];
    const what = { evergreen: "Settled. Still tended.", budding: "Taking shape. Expect edits.", seedling: "A first thought, planted." };
    const f = NOTES[0];
    return `<main class="col">
<h1>Notes${ADVICE}</h1>
<p class="lede">A garden of notes. Each one grows from seedling to budding to evergreen.</p>
<section class="feature"><span class="lab">${mark(f[1])}${f[1]}, tended ${fmtDate(f[2])}</span>
<h3>${f[0]}</h3>
<p>${NOTE_BODY}${sn(`${f[4]} links to other notes. Tagged ${f[3].join(", ")}.`)}</p></section>
${order.map((s) => {
      const ns = NOTES.filter((n) => n[1] === s);
      return `<h2>${mark(s)}${s} <span class="num">&middot; ${ns.length}</span>${mn(`<i>${what[s]}</i>`)}</h2>
<ul class="list">${ns.map((n) => `<li><time datetime="${n[2]}">${fmtDate(n[2])}</time><span>${L(n[0], "notes", 'class="t"')}<span class="min">${n[4]} ${n[4] === 1 ? "link" : "links"}</span><span class="lab tags">${n[3].join(" · ")}</span></span></li>`).join("")}</ul>`;
    }).join("")}
</main>`;
  },

  til() {
    return `<main class="col">
<h1>Today I learned${ADVICE}</h1>
<p class="lede">Small things, written down the day I found them.</p>
${TILS.map((t) => `<p class="til">${mn(`<time datetime="${t[0]}">${fmtDate(t[0])}</time>`)}<span class="lab">${t[1]}</span>${code(t[2])}</p>`).join("")}
</main>`;
  },

  guestbook(k) {
    const guests = [...GUESTS].reverse();
    const r = rng(11);
    const verse = k.poem === "verse";
    const words = guests.map((g) => {
      const pad = verse ? ` style="padding-left:${Math.floor(r() * 7) * 1.4}em"` : "";
      return `<span class="w" tabindex="0" data-name="${esc(g[0])}" data-when="${fmtDate(g[2])}" data-site="${esc(g[3])}"${pad}>${wordOf(g)}</span>`;
    }).join(" ");
    return `<main class="col">
<h1>Guestbook${ADVICE}</h1>
<p class="lede">Leave one word. Every word joins the same ${verse ? "poem" : "paragraph"}, in the order it came.${sn("Hover a word, or focus it, to see who left it.")}</p>
<div id="gw" class="mg" style="top:0"></div>
<p class="poem${verse ? " verse" : ""}" id="poem">${words}<span class="stop">.</span></p>
<p class="lab"><span id="count" class="num">${guests.length}</span> words so far, from <span id="names">${guests.map((g) => g[0]).join(", ")}</span>.</p>
<form id="say" class="say" autocomplete="off">My word is <input name="w" maxlength="40" placeholder="one word" aria-label="Your word" required>, and my name is <input name="n" maxlength="24" placeholder="your name" aria-label="Your name">.<button>Add the word</button><span class="note" id="note" aria-live="polite"></span></form>
</main>`;
  },
};

export default {
  id: "essay",
  name: "Quiet essayist",
  pitch: "One column of serif type with a wide margin for sidenotes: a site that reads like a well-set essay, for an engineer who writes long about clocks and money.",
  refs: ["https://sweetfish.site/", "https://arne.me/", "https://lucumr.pocoo.org/", "https://benjamincongdon.me/", "https://edwardtufte.github.io/tufte-css/"],
  fonts: ["Newsreader", "Hanken Grotesk", "Gambetta", "Instrument Sans"],
  knobs: {
    palette: ["paper", "night"],
    type: ["newsreader", "gambetta"],
    poem: ["prose", "verse"],
  },
  render(page, k) {
    return shell(page, k, BODY[page](k));
  },
};
