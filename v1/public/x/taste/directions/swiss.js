import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, PAGES, ART, TODAY, BASE_JS, L, fmtDate, isoWeek, code, gfont, fontshare } from "../content.js";

// c = the one strong colour, used as a ground; on = text on it; ct = the same hue dark enough for text on the paper.
const PAL = {
  orange: { bg: "#efeee9", ink: "#111111", mu: "#4a4a47", c: "#ff4f00", on: "#111111", ct: "#b33500", faint: "#cfccc4", blend: "multiply" },
  klein: { bg: "#e4e6e9", ink: "#111111", mu: "#45484d", c: "#002fa7", on: "#ffffff", ct: "#002fa7", faint: "#c4c8ce", blend: "screen" },
  green: { bg: "#efeee9", ink: "#111111", mu: "#4a4a47", c: "#1fd16a", on: "#111111", ct: "#087337", faint: "#cfccc4", blend: "multiply" },
};
const TYPE = {
  cabinet: { link: fontshare("cabinet-grotesk@400,500,700,800") + gfont("Spline+Sans+Mono:wght@400;500"), sans: '"Cabinet Grotesk"', mono: '"Spline Sans Mono"', track: "-.045em", fit: .2195 },
  schibsted: { link: gfont("Schibsted+Grotesk:wght@400..900", "Azeret+Mono:wght@400;500"), sans: '"Schibsted Grotesk"', mono: '"Azeret Mono"', track: "-.055em", fit: .1965 },
};
const LABEL = { home: "Index", about: "About", now: "Now", blog: "Blog", notes: "Notes", til: "TIL", guestbook: "Guestbook" };
const nn = (i) => String(i).padStart(2, "0");
const dmy = (iso) => fmtDate(iso, "dmy");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const col = (c, html, cls = "") => `<div class="${cls}" style="--c:${c}">${html}</div>`;
const tpl = (id, html) => `<template id="${id}">${html}</template>`;

function css(k) {
  const p = PAL[k.palette], t = TYPE[k.type];
  return `
:root{--bg:${p.bg};--ink:${p.ink};--mu:${p.mu};--k:${p.c};--on:${p.on};--ct:${p.ct};--faint:${p.faint};--sans:${t.sans},"Helvetica Neue",Arial,sans-serif;--mono:${t.mono},ui-monospace,Menlo,monospace;--tr:${t.track}}
*{box-sizing:border-box}
html{background:var(--bg)}
body{margin:0;color:var(--ink);font:400 17px/1.38 var(--sans);-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}
::selection{background:var(--k);color:var(--on)}
a{color:inherit;text-decoration:none}
p{margin:0;text-wrap:pretty}
h1,h2,h3{margin:0;font-weight:800;text-wrap:balance}
code{font:.82em/1 var(--mono);background:var(--faint);padding:.12em .3em}
.wrap{padding:0 32px}
.g{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:20px}
.g>*{grid-column:var(--c);min-width:0}
.m{font:500 11px/1.4 var(--mono);letter-spacing:.02em;text-transform:uppercase}
.mu{color:var(--mu)}
.ct{color:var(--ct)}
.r{text-align:right}
.sq{display:inline-block;width:.62em;height:.62em;background:var(--k);margin-right:.5em;vertical-align:-.02em}

.hd{padding:18px 0 14px;border-bottom:1px solid var(--ink);align-items:start}
.hd .nm{font-weight:800;font-size:19px;letter-spacing:-.02em;display:block;line-height:1.1}
.nav{display:grid;grid-template-columns:repeat(7,1fr);column-gap:4px}
.nav a{display:block;padding:3px 6px 4px;font-weight:500;font-size:16px;line-height:1.15}
.nav a .m{display:block;color:var(--mu)}
.nav a:hover{box-shadow:inset 0 -2px var(--ink)}
.nav a[aria-current]{background:var(--k);color:var(--on)}
.nav a[aria-current] .m{color:inherit}

.ttl{padding:34px 0 22px;align-items:end;border-bottom:1px solid var(--ink)}
.big{font-weight:800;font-size:172px;line-height:.8;letter-spacing:var(--tr);margin-left:-.04em}
.ttl .num{color:var(--ct);text-align:right;margin-right:-.02em}
.meta{padding-top:12px}
.lead{font-weight:500;font-size:34px;line-height:1.1;letter-spacing:-.022em;text-wrap:balance}

.hero{padding:26px 0 30px;row-gap:24px;container-type:inline-size}
.hero h1{font-size:calc(100cqw * ${t.fit});line-height:.79}
.hero .lead{font-size:30px}
.week{background:var(--k);color:var(--on);padding:12px 14px 14px;display:flex;flex-direction:column;justify-content:space-between;min-height:150px}
.week b{font-weight:800;font-size:104px;line-height:.78;letter-spacing:var(--tr);margin:6px 0 10px -.04em}

.th{padding:8px 0;border-top:1px solid var(--ink);color:var(--mu)}
.row{padding:12px 0 11px;border-top:1px solid var(--ink);align-items:baseline;cursor:pointer}
.row:last-child{border-bottom:1px solid var(--ink)}
.row:hover,.row:focus-visible{background:var(--k);color:var(--on);box-shadow:-12px 0 0 var(--k),12px 0 0 var(--k);outline:none}
.row:hover .mu,.row:hover .ct,.row:hover .n,.row:focus-visible .mu,.row:focus-visible .ct,.row:focus-visible .n{color:inherit}
.row:hover .sq{background:var(--on)}
.n{font-weight:400;font-size:40px;line-height:1;letter-spacing:-.04em;color:var(--ct)}
.pg{font-weight:800;font-size:40px;line-height:1;letter-spacing:-.035em}
.it{font-size:19px;line-height:1.25;font-weight:500}
.t{font-weight:700;font-size:28px;line-height:1.05;letter-spacing:-.025em;text-wrap:balance}

.sh{padding:9px 0 34px;border-top:1px solid var(--ink);margin-top:56px}
.sh .m:first-child{font-weight:500}
.sec{margin-top:56px}

#pv{position:fixed;left:0;top:0;z-index:20;width:320px;background:var(--bg);border:1px solid var(--ink);pointer-events:none;display:none}
#pv .ph{display:flex;justify-content:space-between;padding:6px 10px;border-bottom:1px solid var(--ink);background:var(--ink);color:var(--bg)}
#pv .pb{padding:12px 12px 14px}
#pv .pq{font-weight:500;font-size:22px;line-height:1.15;letter-spacing:-.02em}
#pv .pn{font-weight:800;font-size:88px;line-height:.8;letter-spacing:var(--tr);color:var(--ct);margin:14px 0 0 -.04em}
#pv .pn small{font:500 11px var(--mono);letter-spacing:0;text-transform:uppercase;color:var(--mu);margin-left:.5em}
#pv ul{list-style:none;margin:0;padding:0}
#pv li{display:grid;grid-template-columns:78px 1fr;gap:8px;padding:4px 0;border-top:1px solid var(--faint);font-size:14px;line-height:1.25}
#pv li:first-child{border-top:0}
.duo{background:var(--k);height:170px;overflow:hidden}
.duo img{display:block;width:100%;height:100%;object-fit:cover;object-position:35% 22%;filter:grayscale(1) contrast(1.7) brightness(1.08);mix-blend-mode:${p.blend}}
.bars div{display:grid;grid-template-columns:78px 1fr 20px;gap:8px;align-items:center;padding:3px 0}
.bars i{display:block;height:12px;background:var(--k)}

.stage{border-top:1px solid var(--ink);padding-top:10px}
.meter{display:flex;gap:3px;margin:4px 0 14px}
.meter i{width:22px;height:22px;border:1px solid var(--ink)}
.meter i.f{background:var(--k);border-color:var(--k)}
.stage h2{font-size:52px;line-height:.9;letter-spacing:-.04em;margin-bottom:6px;text-transform:capitalize}
.note{padding:12px 0;border-top:1px solid var(--faint)}
.note:first-of-type{border-top:1px solid var(--ink);margin-top:22px}
.note b{display:block;font-weight:700;font-size:22px;line-height:1.1;letter-spacing:-.02em;margin-bottom:4px}
.body{font-weight:500;font-size:30px;line-height:1.14;letter-spacing:-.02em;text-wrap:pretty}

.day{font-weight:800;font-size:64px;line-height:.82;letter-spacing:var(--tr)}
.til .tx{font-weight:500;font-size:26px;line-height:1.16;letter-spacing:-.02em}
.til{padding:16px 0 14px}

.nowv{font-weight:600;font-size:40px;line-height:1.02;letter-spacing:-.03em;text-wrap:balance}
.sign{font-weight:800;font-size:48px;line-height:.8;display:block;margin-bottom:10px;color:var(--ct)}
.chg{border-top:1px solid var(--ink);padding-top:10px}

.cred{background:var(--k);color:var(--on);margin:34px -12px 0;padding:22px 12px 26px}
.cred .names{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));column-gap:20px;row-gap:22px;margin:22px 0 30px}
.cred .who{outline:none;cursor:default;display:block}
.cred .who b{display:block;font-weight:800;font-size:84px;line-height:.84;letter-spacing:var(--tr);text-transform:uppercase;overflow-wrap:anywhere}
.cred .who:hover b,.cred .who:focus b{text-decoration:underline;text-decoration-thickness:5px;text-underline-offset:8px}
.cred .who.new b{font-style:italic}
.cred .pre{font-weight:800;font-size:30px;letter-spacing:-.03em;line-height:1}
.billing{font-weight:500;font-size:13px;line-height:1.2;letter-spacing:.12em;text-transform:uppercase;border-top:2px solid currentColor;padding-top:10px;text-wrap:balance}
.roll{margin-top:30px;border-top:1px solid var(--ink)}
.roll .who{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:20px;align-items:baseline;padding:14px 0;border-bottom:1px solid var(--faint);outline:none;cursor:default}
.roll .who span{grid-column:1/7;text-align:right}
.roll .who b{grid-column:7/13;font-weight:800;font-size:60px;line-height:.9;letter-spacing:var(--tr)}
.roll .who:hover b,.roll .who:focus b{color:var(--ct)}
.roll .who.new b{color:var(--ct)}
.roll .head{text-align:center;padding:26px 0 18px}
.roll .head .pre{font-weight:800;font-size:44px;letter-spacing:-.03em}
.add{margin-top:40px;padding:14px 0 18px;border-top:1px solid var(--ink);border-bottom:1px solid var(--ink);align-items:end}
.add input{width:100%;font:inherit;color:var(--ink);background:transparent;border:0;border-bottom:2px solid var(--ink);border-radius:0;padding:4px 0;outline:none}
.add input:focus{border-bottom-color:var(--ct)}
.add input::placeholder{color:var(--mu)}
.add .nmi{font-weight:800;font-size:44px;letter-spacing:-.035em;line-height:1}
.add .msg{font-size:19px}
.add button{width:100%;font:500 12px/1 var(--mono);text-transform:uppercase;letter-spacing:.04em;background:var(--ink);color:var(--bg);border:0;padding:16px 10px;cursor:pointer}
.add button:hover,.add button:focus-visible{background:var(--k);color:var(--on);outline:none}

.ft{margin-top:72px;padding:12px 0 22px;border-top:1px solid var(--ink)}

.advice{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--k);color:var(--on);padding:16px 32px 20px;align-items:baseline;display:none}
.advice p{font-weight:800;font-size:40px;line-height:1;letter-spacing:-.035em}
body.idle .advice{display:grid}

@media (max-width:760px){
  .wrap{padding:0 18px}
  .g{grid-template-columns:minmax(0,1fr);row-gap:6px}
  .g>*{grid-column:1/-1 !important}
  .nav{grid-template-columns:repeat(4,1fr);row-gap:4px;margin-top:10px}
  .big{font-size:76px}
  .ttl .num{text-align:left}
  .lead{font-size:26px}
  .n,.pg{font-size:30px}
  .r{text-align:left}
  .cred .names{grid-template-columns:1fr}
  .cred .who b{font-size:52px}
  .roll .who{grid-template-columns:1fr}
  .roll .who span,.roll .who b{grid-column:1;text-align:left}
  .roll .who b{font-size:42px}
  .nowv,.body{font-size:26px}
  .advice{padding:12px 18px 16px}
  .advice p{font-size:26px}
  #pv{display:none !important}
}`;
}

function shell(page, k, body) {
  const t = TYPE[k.type];
  const nav = PAGES.map((p, i) => L(`<span class="m">${nn(i + 1)}</span>${LABEL[p]}`, p, p === page ? 'aria-current="page"' : "")).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${LABEL[page]} · ${ME.name}</title>${t.link}<style>${css(k)}</style></head>
<body><div class="wrap">
<header class="hd g">${col("1/4", `${L(ME.name, "home", 'class="nm"')}<span class="m mu">${ME.role}</span>`)}${col("4/12", nav, "nav")}${col("12/13", `BLR<br><span data-clock>--:--</span> IST`, "m r")}</header>
${body}
<footer class="ft g m">${col("1/4", `${ME.handle}.com`)}${col("4/7", `<a href="#">${ME.email}</a>`)}${col("7/10", `${ME.city}, <span data-clock>--:--</span> IST`)}${col("10/13", `Index 01&ndash;${nn(PAGES.length)}`, "r")}</footer>
</div>
<div id="pv"></div>
<div class="advice g">${col("1/4", "Unsolicited advice", "m")}<p style="--c:4/13" data-advice-slot></p></div>
<script>${JS}</script>
<script>${BASE_JS}</script></body></html>`;
}

// Preview follows the pointer with no fade. The credits re-flow when a name is added.
const JS = `
const pv=document.getElementById("pv");
const move=e=>{const w=pv.offsetWidth,h=pv.offsetHeight;let x=e.clientX+22,y=e.clientY+22;if(x+w>innerWidth-10)x=e.clientX-w-22;if(y+h>innerHeight-10)y=Math.max(10,innerHeight-h-10);pv.style.transform="translate("+x+"px,"+y+"px)"};
const bind=r=>{r.addEventListener("pointerenter",e=>{const t=document.getElementById(r.dataset.pv);if(!t)return;pv.innerHTML=t.innerHTML;pv.style.display="block";move(e)});r.addEventListener("pointermove",move);r.addEventListener("pointerleave",()=>{pv.style.display="none"})};
document.querySelectorAll("[data-pv]").forEach(bind);
const form=document.getElementById("add");
if(form){
  const box=document.getElementById("names"),bill=document.getElementById("bill"),mode=box.dataset.mode,G=JSON.parse(document.getElementById("guests").textContent);
  const clean=s=>s.replace(/[<>&"]/g,"").trim();
  const draw=()=>{
    const list=G.slice().sort((a,b)=>a.n.localeCompare(b.n));
    box.innerHTML=list.map(g=>mode==="roll"
      ?'<div class="who'+(g.me?" new":"")+'" tabindex="0" data-pv="'+g.id+'"><span class="m mu">Guest, '+g.d+(g.s?" · "+g.s:"")+'</span><b>'+g.n+'</b></div>'
      :'<div class="who'+(g.me?" new":"")+'" tabindex="0" data-pv="'+g.id+'"><b>'+g.n+'</b><span class="m">'+g.d+(g.s?" · "+g.s:"")+'</span></div>').join("");
    box.querySelectorAll("[data-pv]").forEach(bind);
    if(bill)bill.textContent=bill.dataset.pre+list.map(g=>g.n).join(", ")+bill.dataset.post;
    const c=document.getElementById("count");if(c)c.textContent=String(G.length).padStart(2,"0");
  };
  form.addEventListener("submit",e=>{e.preventDefault();
    const n=clean(form.n.value).slice(0,24);if(!n){form.n.focus();return}
    const m=clean(form.m.value).slice(0,140)||"(no message)";
    const id="pv-g"+G.length;
    const t=document.createElement("template");t.id=id;
    t.innerHTML='<div class="ph m"><span>'+n+'</span><span>'+form.dataset.today+'</span></div><div class="pb"><p class="pq"></p></div>';
    t.content.querySelector(".pq").textContent="\\u201c"+m+"\\u201d";
    document.body.appendChild(t);
    G.push({n:n,d:form.dataset.today,s:"",id:id,me:1});form.reset();draw()});
}`;

function title(page, meta) {
  const i = PAGES.indexOf(page) + 1;
  return `<section class="ttl g"><h1 class="big" style="--c:1/10">${LABEL[page]}</h1><div class="big num" style="--c:10/13">${nn(i)}</div>${meta.map(([c, h]) => col(c, h, "m meta")).join("")}</section>`;
}
const pvBox = (head, right, body) => `<div class="ph m"><span>${head}</span><span>${right}</span></div><div class="pb">${body}</div>`;

const BODY = {
  home() {
    const latestNote = [...NOTES].sort((a, b) => b[2].localeCompare(a[2]))[0];
    const stages = ["seedling", "budding", "evergreen"].map((s) => [s, NOTES.filter((n) => n[1] === s).length]);
    const wk = isoWeek(TODAY.toISOString().slice(0, 10));
    const rows = [
      ["about", `${WORK[0][2]}, ${WORK[0][3]}`, `Since ${WORK[0][0]}`,
        pvBox("About", "Plate", `<div class="duo"><img src="${ART.chameleon}" alt=""></div><p class="m mu" style="margin:8px 0 10px">Ustad Mansur, Chameleon</p><ul>${WORK.map((w) => `<li><span class="m">${w[0]}&ndash;${w[1]}</span><span>${w[2]}, ${w[3]}</span></li>`).join("")}</ul>`)],
      ["now", NOW.items[0][1], dmy(NOW.updated),
        pvBox("Now", dmy(NOW.updated), `<ul>${NOW.items.map(([l, v]) => `<li><span class="m mu">${l}</span><span>${v}</span></li>`).join("")}</ul>`)],
      ["blog", POSTS[0][0], dmy(POSTS[0][2]),
        pvBox("Latest post", POSTS[0][3].join(" · "), `<p class="pq">${POSTS[0][1]}</p><p class="pn">${POSTS[0][4]}<small>min read</small></p>`)],
      ["notes", `${latestNote[0]} <span class="m mu">(${latestNote[1]})</span>`, dmy(latestNote[2]),
        pvBox("Notes by stage", `${NOTES.length} notes`, `<div class="bars">${stages.map(([s, c]) => `<div><span class="m">${s}</span><i style="width:${(c / NOTES.length) * 100 * 2}%"></i><span class="m r">${c}</span></div>`).join("")}</div>`)],
      ["til", code(TILS[0][2]), dmy(TILS[0][0]),
        pvBox("TIL", TILS[0][1], `<p class="pq">${code(TILS[0][2])}</p><p class="m mu" style="margin-top:12px">${TILS.length} entries, newest first</p>`)],
      ["guestbook", `“${GUESTS[0][1]}” <span class="m mu">${GUESTS[0][0]}</span>`, dmy(GUESTS[0][2]),
        pvBox("The credits", `${GUESTS.length} names`, `<p class="pq">${GUESTS.map((g) => g[0]).sort().join(", ")}</p>`)],
    ];
    return `<section class="hero g">
<h1 class="big" style="--c:1/13">${ME.name}</h1>
${col("1/4", `The index of ${ME.handle}.com<br>${ME.city}, India<br><a href="#">${ME.email}</a>`, "m")}
<p class="lead" style="--c:4/10">${ME.line}</p>
<div class="week" style="--c:10/13"><span class="m">ISO week</span><b>${+wk.slice(6)}</b><span class="m">${wk.slice(0, 4)} &middot; <span data-clock>--:--</span> IST</span></div>
</section>
<section>
<div class="th g m">${col("1/2", "No.")}${col("2/5", "Page")}${col("5/11", "Latest")}${col("11/13", "Date", "r")}</div>
${rows.map(([p, latest, date, pv], i) => L(`${col("1/2", nn(i + 2), "n")}${col("2/5", LABEL[p], "pg")}${col("5/11", latest, "it")}${col("11/13", date, "m r")}`, p, `class="row g" data-pv="pv-${p}"`)).join("")}
</section>
${rows.map(([p, , , pv]) => tpl(`pv-${p}`, pv)).join("")}`;
  },

  about() {
    return `${title("about", [["1/4", "Work and projects"], ["4/10", `${WORK.length} roles &middot; ${PROJECTS.length} projects`], ["10/13", `<span class="r" style="display:block">${ME.city}</span>`]])}
<section class="g" style="padding-top:30px">${col("1/4", `${ME.name}<br>${ME.city}<br><a href="#">${ME.email}</a>`, "m mu")}<p class="lead" style="--c:4/13;font-size:40px">${ME.line}</p></section>
<div class="sh g m">${col("1/4", "Work")}${col("4/13", `${WORK.length} entries, newest first`, "mu")}</div>
${WORK.map((w) => `<div class="row g" style="cursor:default">${col("1/4", `${w[0]}&ndash;${w[1]}`, "pg")}${col("4/7", w[2], "t")}${col("7/9", w[3], "it")}${col("9/13", w[4], "it mu")}</div>`).join("")}
<div class="sh g m">${col("1/4", "Projects")}${col("4/13", "Hover a row for details", "mu")}</div>
${PROJECTS.map((p, i) => `<div class="row g" data-pv="pv-p${i}" tabindex="0">${col("1/2", nn(i + 1), "n")}${col("2/5", p[0], "t")}${col("5/10", p[4], "it")}${col("10/12", p[2].join(", "), "m")}${col("12/13", `${p[3] === "archived" ? "" : '<span class="sq"></span>'}${p[3]}<br>${p[1]}`, "m r")}</div>`).join("")}
${PROJECTS.map((p, i) => tpl(`pv-p${i}`, pvBox(p[0], p[3], `<p class="pq">${p[4]}</p><p class="m mu" style="margin-top:12px">${p[2].join(" + ")}</p><p class="pn">${p[1]}</p>`))).join("")}`;
  },

  now() {
    return `${title("now", [["1/4", `Updated ${dmy(NOW.updated)}`], ["4/10", `${NOW.items.length} things that have my attention`], ["10/13", `<span class="r" style="display:block">${ME.city}</span>`]])}
<section style="margin-top:30px">
${NOW.items.map(([l, v], i) => `<div class="row g" style="cursor:default">${col("1/2", nn(i + 1), "n")}${col("2/4", l, "m")}${col("4/13", v, "nowv")}</div>`).join("")}
</section>
<div class="sh g m">${col("1/4", "Changed")}${col("4/13", "Since the last update", "mu")}</div>
<section class="g" style="row-gap:20px">${NOW.changed.map(([s, v]) => col("span 3", `<span class="sign">${s === "+" ? "+" : "&minus;"}</span><span class="it${s === "-" ? " mu" : ""}">${s === "-" ? `<s>${v}</s>` : v}</span>`, "chg")).join("")}</section>`;
  },

  blog() {
    const mins = POSTS.reduce((a, p) => a + p[4], 0);
    return `${title("blog", [["1/4", `${POSTS.length} posts`], ["4/10", `${mins} minutes of reading, ${POSTS.at(-1)[2].slice(0, 4)}&ndash;${POSTS[0][2].slice(0, 4)}`], ["10/13", `<span class="r" style="display:block">Hover a row to preview</span>`]])}
<section style="margin-top:30px">
<div class="th g m">${col("1/2", "No.")}${col("2/4", "Date")}${col("4/10", "Title")}${col("10/12", "Tags")}${col("12/13", "Min", "r")}</div>
${POSTS.map((p, i) => L(`${col("1/2", nn(POSTS.length - i), "n")}${col("2/4", dmy(p[2]), "m")}${col("4/10", p[0], "t")}${col("10/12", p[3].join("<br>"), "m mu")}${col("12/13", p[4], "pg r")}`, "blog", `class="row g" data-pv="pv-b${i}"`)).join("")}
</section>
${POSTS.map((p, i) => tpl(`pv-b${i}`, pvBox(`No. ${nn(POSTS.length - i)}`, dmy(p[2]), `<p class="pq">${p[1]}</p><p class="pn">${p[4]}<small>min read</small></p>`))).join("")}`;
  },

  notes() {
    const st = ["seedling", "budding", "evergreen"];
    const f = NOTES.find((n) => n[1] === "evergreen");
    return `${title("notes", [["1/4", `${NOTES.length} notes`], ["4/10", "Three stages of growth: seedling, budding, evergreen"], ["10/13", `<span class="r" style="display:block">A digital garden</span>`]])}
<section class="g" style="margin-top:30px">${st.map((s, i) => {
      const ns = NOTES.filter((n) => n[1] === s);
      return col(`${1 + i * 4}/${5 + i * 4}`, `<div class="meter">${[0, 1, 2].map((j) => `<i class="${j <= i ? "f" : ""}"></i>`).join("")}</div><span class="m mu">Stage ${i + 1} of 3 &middot; ${ns.length} notes</span><h2>${s}</h2>
${ns.map((n) => `<div class="note">${L(`<b>${n[0]}</b>`, "notes")}<span class="m mu">${dmy(n[2])} &middot; ${n[4]} ${n[4] === 1 ? "link" : "links"} &middot; ${n[3].join(", ")}</span></div>`).join("")}`, "stage");
    }).join("")}</section>
<div class="sh g m">${col("1/4", "Open note")}${col("4/13", `${f[0]} &middot; ${f[1]} &middot; ${dmy(f[2])}`, "mu")}</div>
<section class="g">${col("1/4", `<span class="sq"></span>${f[1]}<br>${f[4]} links<br>${f[3].join(", ")}`, "m")}<p class="body" style="--c:4/12">${NOTE_BODY}</p></section>`;
  },

  til() {
    return `${title("til", [["1/4", "Today I learned"], ["4/10", `${TILS.length} entries since ${dmy(TILS.at(-1)[0])}`], ["10/13", `<span class="r" style="display:block">Newest first</span>`]])}
<section style="margin-top:30px">
${TILS.map((t) => {
      const d = new Date(t[0]);
      return `<div class="row til g" style="cursor:default">${col("1/2", String(d.getUTCDate()).padStart(2, "0"), "day")}${col("2/3", `${fmtDate(t[0]).slice(0, 3)}<br>${t[0].slice(0, 4)}`, "m")}${col("3/5", `<span class="sq"></span>${t[1]}`, "m")}${col("5/13", code(t[2]), "tx")}</div>`;
    }).join("")}
</section>`;
  },

  guestbook(k) {
    const today = dmy(TODAY.toISOString().slice(0, 10));
    const G = GUESTS.map((g, i) => ({ n: g[0], d: dmy(g[2]), s: g[3], id: `pv-g${i}` }));
    const list = [...G].sort((a, b) => a.n.localeCompare(b.n));
    const roll = k.credits === "roll";
    const who = (g) => roll
      ? `<div class="who" tabindex="0" data-pv="${g.id}"><span class="m mu">Guest, ${g.d}${g.s ? ` · ${g.s}` : ""}</span><b>${g.n}</b></div>`
      : `<div class="who" tabindex="0" data-pv="${g.id}"><b>${g.n}</b><span class="m">${g.d}${g.s ? ` · ${g.s}` : ""}</span></div>`;
    const pre = `A ${ME.handle}.com production · Starring `, post = ` · Filmed in ${ME.city}, ${TODAY.getUTCFullYear()}`;
    const credits = roll
      ? `<section class="roll"><div class="head"><span class="m mu">In alphabetical order</span><p class="pre">The guests of ${ME.handle}.com</p></div><div id="names" data-mode="roll">${list.map(who).join("")}</div></section>`
      : `<section class="cred"><div class="g">${col("1/7", `<p class="m">${ME.handle}.com presents</p><p class="pre">The guests, in alphabetical order</p>`)}${col("7/13", `<span id="count">${nn(G.length)}</span> names`, "m r")}</div>
<div class="names" id="names" data-mode="poster">${list.map(who).join("")}</div>
<p class="billing" id="bill" data-pre="${esc(pre)}" data-post="${esc(post)}">${pre}${list.map((g) => g.n).join(", ")}${post}</p></section>`;
    return `${title("guestbook", [["1/4", `${GUESTS.length} guests so far`], ["4/10", "Sign, and the credits re-flow"], ["10/13", `<span class="r" style="display:block">Hover a name to read</span>`]])}
${credits}
<form class="add g" id="add" autocomplete="off" data-today="${today}">${col("1/4", "Add your name<br>to the credits", "m")}${col("4/8", `<input class="nmi" name="n" maxlength="24" placeholder="Your name" aria-label="Your name" required>`)}${col("8/11", `<input class="msg" name="m" maxlength="140" placeholder="A short message" aria-label="A short message">`)}${col("11/13", `<button>Roll credits</button>`)}</form>
<script type="application/json" id="guests">${JSON.stringify(G)}</script>
${GUESTS.map((g, i) => tpl(`pv-g${i}`, pvBox(g[0], dmy(g[2]), `<p class="pq">“${g[1]}”</p>${g[3] ? `<p class="m mu" style="margin-top:12px">${g[3]}</p>` : ""}`))).join("")}`;
  },
};

export default {
  id: "index",
  name: "Swiss index",
  pitch: "A strict 12-column grid, big grotesk type, and one strong colour: the whole site reads as an index, which suits an engineer who thinks in tables and schedules.",
  refs: ["https://iamrob.in/work", "https://www.pramit.gg/", "https://paavandesign.com/", "https://ritualdust.com/works"],
  fonts: ["Cabinet Grotesk", "Spline Sans Mono", "Schibsted Grotesk", "Azeret Mono"],
  knobs: {
    palette: ["orange", "klein", "green"],
    type: ["cabinet", "schibsted"],
    credits: ["poster", "roll"],
  },
  render(page, k) {
    return shell(page, k, BODY[page](k));
  },
};
