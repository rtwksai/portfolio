import { ME, POSTS, NOTES, TILS, WORK, PROJECTS, NOW, GUESTS, BASE_JS, L, fmtDate, code, rng, gfont, PAGES, TODAY } from "../content.js";

const PAL = {
  oak: { wood: "#a36c3b", woodD: "#5e3a1b", woodL: "#c08a56", desk: "#2b3a2e", deskT: "#efe7d2", card: "#f6efdc", ink: "#1e1a15", red: "#a3271b", rule: "#b3c8d7", stamp: "#5a2a96", brass: "#caa651", brassD: "#7a5d21", manila: "#ecdcb0", pen: "#1d3468", slip: "#f3dcd5" },
  walnut: { wood: "#5d3c26", woodD: "#2c1a0d", woodL: "#7a5439", desk: "#3f2320", deskT: "#f1e8d6", card: "#f4eedf", ink: "#1d1915", red: "#9f2a1d", rule: "#b7c9d4", stamp: "#53288c", brass: "#c4a04e", brassD: "#6f531c", manila: "#e9d8ad", pen: "#1b3160", slip: "#f2dad3" },
};
const TYPE = {
  "courier+cormorant": { card: "Courier Prime", label: "Cormorant SC", lw: 700, cw: 700, link: gfont("Courier+Prime:ital,wght@0,400;0,700;1,400", "Cormorant+SC:wght@500;700", "Stardos+Stencil:wght@400;700", "Cedarville+Cursive") },
  "elite+oldstandard": { card: "Special Elite", label: "Old Standard TT", lw: 700, cw: 400, link: gfont("Special+Elite", "Old+Standard+TT:wght@400;700", "Stardos+Stencil:wght@400;700", "Cedarville+Cursive") },
};

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
// Dewey classes: real ones where a real one fits (529.7 is chronology, 641.877 is coffee).
const DEWEY = { "distributed-systems": "004.36", clocks: "529.7", payments: "332.178", linux: "005.432", containers: "005.432", reliability: "620.004", java: "005.133", forensics: "363.25", reading: "016.004", life: "641.877", apis: "005.3", postgres: "005.756", css: "006.74", git: "005.14", kafka: "004.62" };
const TOPIC = { ...DEWEY, life: "641.5" };
const LINKS = [[3, 1, 2], [2, 0, 3, 4, 5], [1, 0, 3, 4], [0], [2, 3], []];
const cutter = (t) => "R624" + t.replace(/^(the|a|an)\s+/i, "")[0].toLowerCase();
const stampDate = (iso) => fmtDate(iso).toUpperCase();
const subj = (t) => t.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
const esc = (s) => s.replace(/</g, "\\u003c");

let r0 = rng(46);
const tilt = (max) => ((r0() - 0.5) * 2 * max).toFixed(2);

// Seeded noise filters give the stamp ink uneven coverage and soft edges; three seeds so stamps differ.
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${[3, 11, 23].map((s, i) => `<filter id="ink${i}" x="-8%" y="-15%" width="116%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="2" seed="${s}" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency=".95" seed="${s + 1}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.3 1.6" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>`).join("")}</svg>`;

function grain(dark) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='700' height='260'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.0025 0.11' numOctaves='3' seed='8'/><feColorMatrix values='0 0 0 0 ${dark ? 0.05 : 0.22} 0 0 0 0 ${dark ? 0.02 : 0.11} 0 0 0 0 0 0 0 0 1.1 -0.38'/></filter><rect width='100%' height='100%' filter='url(%23g)'/></svg>`;
  return `url("data:image/svg+xml,${svg.replace(/</g, "%3C").replace(/>/g, "%3E").replace(/#/g, "%23").replace(/"/g, "'")}")`;
}

function css(k) {
  const P = PAL[k.palette], T = TYPE[k.type];
  return `
:root{--wood:${P.wood};--woodD:${P.woodD};--woodL:${P.woodL};--desk:${P.desk};--deskT:${P.deskT};--card:${P.card};--ink:${P.ink};--red:${P.red};--rule:${P.rule};--stamp:${P.stamp};--brass:${P.brass};--brassD:${P.brassD};--manila:${P.manila};--pen:${P.pen};--slip:${P.slip};
--type:"${T.card}","Courier New",monospace;--label:"${T.label}",Georgia,serif;--stampf:"Stardos Stencil","Courier New",monospace;--grain:${grain(k.palette === "walnut")}}
*{box-sizing:border-box}
html{background:var(--desk)}
body{margin:0;color:var(--ink);background:var(--desk);font:400 15px/24px var(--type);font-variant-numeric:tabular-nums;-webkit-font-smoothing:antialiased}
p{margin:0;text-wrap:pretty}
h1,h2,h3{margin:0;font:inherit;text-wrap:balance}
a{color:inherit}
button,input{font:inherit;color:inherit}
:focus-visible{outline:2px dashed var(--red);outline-offset:3px}
code{font:${T.cw} 1em/1 var(--type);background:none;border-bottom:1px dotted currentColor}
.wood{background:var(--grain),var(--wood);background-size:700px 260px,auto}

/* rail of drawers on inner pages */
.rail{display:flex;gap:14px;align-items:stretch;padding:14px 24px 16px;border-bottom:6px solid var(--woodD);box-shadow:inset 0 -1px 0 var(--woodL)}
.plaque{display:flex;flex-direction:column;justify-content:center;flex:none;width:168px;padding:6px 12px;background:var(--brass);border:1px solid var(--brassD);box-shadow:inset 0 0 0 3px var(--brass),inset 0 0 0 4px var(--brassD);text-decoration:none;color:#21170a}
.plaque b{font:${T.lw} 17px/1.1 var(--label);letter-spacing:.06em}
.plaque span{font-size:12px;line-height:17px;white-space:nowrap}
.mini{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;flex:1}
.dr{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;height:74px;text-decoration:none;color:var(--ink);box-shadow:inset 0 0 0 1px var(--woodD),inset 2px 2px 0 var(--woodL),inset -2px -2px 0 var(--woodD)}
.holder{display:block;padding:4px;background:var(--brass);border:1px solid var(--brassD);box-shadow:inset 0 0 0 1px #fff3}
.lab{display:block;background:var(--card);text-align:center;font:${T.lw} 13px/1 var(--label);letter-spacing:.12em;text-transform:uppercase;padding:6px 8px 5px;min-width:86px}
.pull{display:block;width:44px;height:12px;background:var(--brass);border:1px solid var(--brassD);border-top-width:3px;border-radius:0 0 22px 22px}
.dr:hover .lab{background:#fffaf0}
.dr[aria-current]{transform:translateY(5px);box-shadow:inset 0 0 0 1px var(--woodD),inset 2px 2px 0 var(--woodL),inset -2px -2px 0 var(--woodD),0 -5px 0 #0008}
.dr[aria-current] .lab{color:var(--red)}
.dr[aria-current]::after{content:"OUT";position:absolute;top:5px;right:6px;font:${T.cw} 10px/1 var(--type);color:var(--card);letter-spacing:.1em;background:var(--red);padding:2px 4px}

/* index cards */
main{padding:0 24px 64px}
.inner{max-width:1180px;margin:0 auto}
.card{position:relative;display:grid;grid-template-columns:var(--callw,86px) minmax(0,1fr);grid-template-rows:48px auto;align-content:start;aspect-ratio:5/3;padding:0 26px 34px 18px;color:var(--ink);
background:linear-gradient(var(--red),var(--red)) 0 45px/100% 2px no-repeat,linear-gradient(var(--card),var(--card)) 0 0/100% 48px no-repeat,linear-gradient(transparent 23px,var(--rule) 23px) 0 0/100% 24px,var(--card);
box-shadow:0 1px 0 #0003,3px 4px 0 #0004;transform:rotate(var(--r,0deg))}
.card::after{content:"";position:absolute;left:50%;bottom:9px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:var(--desk);box-shadow:inset 1px 1px 0 #0005}
.call{grid-row:1/3;padding-top:14px;font-weight:${T.cw};white-space:nowrap}
.call span{display:block}
.call span:first-child{height:34px}
.hd{padding-top:14px;padding-right:118px;color:var(--red);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bd{grid-column:2}
.bd p{text-indent:-2ch;padding-left:2ch}
.bd .ti{text-indent:2ch;padding-left:0}
.bd .gap{margin-top:24px}
.bd a{text-decoration:underline 1px;text-underline-offset:4px;text-decoration-color:var(--red)}
.bd a:hover{color:var(--red)}
.card > .stamp{position:absolute;top:9px;right:16px}

.stamp{display:inline-block;position:relative;font:400 15px/1 var(--stampf);letter-spacing:.06em;color:var(--stamp);border:2px solid currentColor;padding:5px 9px 4px;white-space:nowrap;transform:rotate(var(--sr,-3deg));filter:url(#ink0);text-transform:uppercase}
.stamp::before{content:"";position:absolute;inset:2px;border:1px solid currentColor}
.stamp.f1{filter:url(#ink1)}.stamp.f2{filter:url(#ink2)}
.stamp.small{font-size:13.5px;padding:5px 8px 3px}

.guide{position:relative;margin:56px 0 26px;height:40px;background:var(--manila);box-shadow:3px 4px 0 #0004}
.guide .tab{position:absolute;bottom:100%;left:var(--tx,0);padding:7px 20px 3px;background:var(--manila);font:${T.lw} 15px/1 var(--label);letter-spacing:.16em;text-transform:uppercase}
.guide p{padding:8px 20px;font-size:14px}
.deskt{color:var(--deskT);font-size:14px}

.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px 34px}
.grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px 26px;--callw:76px}
.shelf{width:100%;border-collapse:collapse}
.shelf td{padding:0;height:24px;white-space:nowrap}
.shelf td:nth-child(2){overflow:hidden;text-overflow:ellipsis;max-width:0;padding-right:12px}
.shelf td:first-child,.shelf th:first-child{width:84px}.shelf td:last-child{width:58px;text-align:right}
.shelf th{font:inherit;text-align:left;color:var(--red);height:24px;padding:0;white-space:nowrap}
.shelf th:last-child{text-align:right}

/* home: desk and cabinet */
.home{display:grid;grid-template-columns:500px minmax(0,1fr);gap:44px;align-items:start;max-width:1240px;margin:0 auto;padding:34px 28px 40px}
.home .card.author{aspect-ratio:auto}
.peekcap{margin:26px 0 12px;display:flex;gap:14px;align-items:baseline;white-space:nowrap}
.peekcap b{font:${T.lw} 15px/1 var(--label);letter-spacing:.14em;text-transform:uppercase;color:var(--deskT)}
#peek .card{aspect-ratio:auto;min-height:264px}
.cab{padding:20px 20px 0;box-shadow:inset 0 0 0 1px var(--woodD),inset 3px 3px 0 var(--woodL),4px 6px 0 #0005}
.crown{display:flex;justify-content:center;margin-bottom:18px}
.crown div{padding:9px 30px 8px;background:var(--brass);border:1px solid var(--brassD);box-shadow:inset 0 0 0 3px var(--brass),inset 0 0 0 4px var(--brassD);text-align:center;color:#21170a}
.crown h1{font:${T.lw} 32px/1.05 var(--label);letter-spacing:.08em}
.crown p{font:400 12px/18px var(--type);letter-spacing:.16em;text-transform:uppercase}
.drawers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.drawer{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;height:172px;text-decoration:none;color:var(--ink);box-shadow:inset 0 0 0 1px var(--woodD),inset 3px 3px 0 var(--woodL),inset -3px -3px 0 var(--woodD)}
.drawer .holder{padding:5px}
.drawer .lab{min-width:132px;padding:7px 10px 6px;font-size:16px}
.drawer .lab small{display:block;margin-top:5px;font:400 11px/1 var(--type);letter-spacing:.04em;text-transform:none;color:var(--ink)}
.drawer .pull{width:62px;height:17px;border-radius:0 0 31px 31px}
.drawer .no{position:absolute;left:12px;top:10px;width:24px;height:24px;border-radius:50%;background:var(--brass);border:1px solid var(--brassD);font:${T.lw} 11px/22px var(--label);text-align:center;color:#21170a}
.drawer:hover,.drawer:focus-visible{z-index:1;transform:translateY(3px) scale(1.02);box-shadow:inset 0 0 0 1px var(--woodD),inset 3px 3px 0 var(--woodL),inset -3px -3px 0 var(--woodD),0 -6px 0 #000a;transition:transform 90ms}
.drawer:hover .lab,.drawer:focus-visible .lab{background:#fffaf0}
.drawer.empty{pointer-events:none}
.drawer.empty .lab{color:transparent}
.plinth{height:26px;margin:20px -20px 0;border-top:4px solid var(--woodD);box-shadow:inset 0 1px 0 var(--woodL)}

/* now: date due slip */
.nowgrid{display:grid;grid-template-columns:440px minmax(0,600px);gap:40px;align-items:start}
.slip{background:var(--manila);padding:18px 22px 26px;box-shadow:3px 4px 0 #0004;transform:rotate(-.6deg)}
.slip h2{font:${T.lw} 30px/1 var(--label);letter-spacing:.22em;text-align:center;padding:4px 0 12px;border-bottom:2px solid var(--ink)}
.slip table{width:100%;border-collapse:collapse}
.slip th{font:${T.lw} 11px/1 var(--label);letter-spacing:.16em;text-transform:uppercase;text-align:left;padding:8px 8px;border-bottom:1px solid var(--ink)}
.slip td{height:62px;padding:6px 8px;border-bottom:1px solid var(--ink);vertical-align:middle;line-height:20px}
.slip td:first-child{width:150px;border-right:1px solid var(--ink)}
.slip small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--red);line-height:16px}

/* guestbook */
.gbgrid{display:grid;grid-template-columns:540px minmax(0,1fr);gap:48px;align-items:start}
.bookcard{position:relative;background:var(--manila);padding:16px 22px 120px;box-shadow:3px 4px 0 #0004;transform:rotate(-.4deg)}
.bc-head{display:grid;grid-template-columns:150px 1fr;gap:2px 12px;padding-bottom:10px;border-bottom:2px solid var(--ink)}
.bc-head small{font:${T.lw} 10.5px/24px var(--label);letter-spacing:.16em;text-transform:uppercase}
.bc{width:100%;border-collapse:collapse}
.bc th{font:${T.lw} 10.5px/1 var(--label);letter-spacing:.16em;text-transform:uppercase;text-align:left;padding:9px 10px;border-bottom:1px solid var(--ink)}
.bc td{height:58px;padding:4px 10px;border-bottom:1px solid var(--ink);vertical-align:middle}
.bc td:first-child{width:150px;border-right:1px solid var(--ink)}
.bc .name{display:block;font:400 21px/26px "Cedarville Cursive",cursive;color:var(--pen)}
.bc .rem{display:block;font-size:12.5px;line-height:16px}
.bc tr.next td:first-child::before{content:"\\25B8";color:var(--red);margin-right:6px}
.pocket{position:relative;margin:-104px 14px 0;height:150px;padding:26px 24px;background:var(--manila);border-top:1px solid #0003;box-shadow:0 -1px 0 #fff6 inset,3px 4px 0 #0004;text-align:center;filter:brightness(.96)}
.pocket b{display:block;font:${T.lw} 20px/1 var(--label);letter-spacing:.24em}
.pocket span{display:block;margin-top:10px;font-size:13px;line-height:20px}
.pocket i{display:block;width:84px;margin:10px auto 0;border-top:1px solid var(--ink)}
.req label{display:block}
.req input{display:block;width:100%;height:24px;border:0;background:none;padding:0;border-bottom:1px solid var(--ink);margin-bottom:24px}
.req input:focus{outline:0;border-bottom:2px solid var(--red)}
.stampbtn{display:inline-block;margin-top:0;padding:8px 22px 7px;font:700 19px/1 var(--stampf);letter-spacing:.14em;color:var(--stamp);background:none;border:3px double var(--stamp);cursor:pointer;transform:rotate(-1.5deg)}
.stampbtn:hover{background:var(--stamp);color:var(--card);border-color:var(--card);outline:2px solid var(--stamp)}
.howto{margin-top:20px;max-width:46ch}

.advice{display:none;position:fixed;right:28px;bottom:28px;z-index:9;width:300px;padding:14px 18px 18px;background:var(--slip);color:var(--ink);box-shadow:3px 4px 0 #0005;transform:rotate(1.4deg)}
.advice b{display:block;color:var(--red);letter-spacing:.08em;font-weight:${T.cw}}
.advice .stamp{position:absolute;right:12px;top:-12px;background:var(--slip)}
body.idle .advice{display:block}

@media (max-width:760px){
  .rail{flex-direction:column;padding:12px}
  .plaque{width:auto}
  .mini{grid-template-columns:repeat(4,1fr);gap:8px}
  .lab{min-width:0;font-size:11px;padding:5px 4px}
  main{padding:0 14px 48px}
  .grid2,.grid3,.nowgrid,.gbgrid,.home{grid-template-columns:minmax(0,1fr)}
  .peekcap{flex-wrap:wrap;white-space:normal;gap:4px 12px}
  .guide{height:auto;min-height:40px}
  .bc-head{grid-template-columns:96px 1fr}
  .slip td:first-child{width:118px}
  .home{padding:20px 14px}
  .cab{order:-1}
  .card{aspect-ratio:auto;--callw:64px;padding-right:16px}
  .hd{padding-right:0}
  .card > .stamp{position:static;grid-column:2;justify-self:start;margin:4px 0 8px}
  .drawers{grid-template-columns:repeat(2,1fr)}
  .drawer .lab{min-width:110px}
  .bookcard{padding:14px 12px 110px}
  .bc td:first-child{width:118px}
  .crown h1{font-size:24px}
}`;
}

const card = ({ call = [], hd = "", stamp = "", body, cls = "", style = "" }) =>
  `<article class="card ${cls}" style="--r:${tilt(0.5)}deg;${style}"><div class="call">${call.map((c) => `<span>${c}</span>`).join("")}</div><h3 class="hd">${hd}</h3>${stamp ? `<span class="stamp small f${Math.floor(r0() * 3)}" style="--sr:${tilt(5)}deg">${stamp}</span>` : ""}<div class="bd">${body}</div></article>`;

const drawerInner = (p, big) => {
  const RANGE = {
    home: "General · A–Z", about: "Author · Ri", now: "Current · " + fmtDate(NOW.updated).slice(0, 3) + " " + NOW.updated.slice(0, 4),
    blog: range(POSTS.map((x) => x[0])), notes: range(NOTES.map((x) => x[0])), til: range(TILS.map((x) => x[1])), guestbook: "Borrowers · " + GUESTS.length,
  };
  return `<span class="holder"><span class="lab">${p}${big ? `<small>${RANGE[p]}</small>` : ""}</span></span><span class="pull"></span>`;
};
function range(list) {
  const s = [...list].sort((a, b) => a.localeCompare(b));
  const cut = (x) => x.slice(0, 3);
  return `${cut(s[0])} – ${cut(s[s.length - 1])}`;
}

function shell(page, k, body, script = "") {
  const T = TYPE[k.type];
  const rail = page === "home" ? "" : `<header class="rail wood">${L(`<b>S. Rithwik</b><span>card catalogue</span><span><span data-clock>--:--</span> IST</span>`, "home", 'class="plaque"')}
  <nav class="mini" aria-label="Drawers">${PAGES.map((p) => L(drawerInner(p), p, `class="dr wood"${p === page ? ' aria-current="page"' : ""}`)).join("")}</nav></header>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page === "home" ? ME.name + ", card catalogue" : page + " · " + ME.name}</title>${T.link}<style>${css(k)}</style></head>
<body class="pg-${page}">${DEFS}${rail}${page === "home" ? body : `<main><div class="inner">${body}</div></main>`}
<aside class="advice" aria-live="polite"><span class="stamp small f1" style="--sr:4deg">Reminder</span><b>NOTICE TO READERS.</b><span data-advice-slot></span></aside>
${script}<script>${BASE_JS}</script></body></html>`;
}

const guide = (label, line, tx = "0px") => `<div class="guide" style="--tx:${tx}"><h1 class="tab">${label}</h1><p>${line}</p></div>`;

function postCard([t, d, date, tags, min]) {
  return card({
    call: [DEWEY[tags[0]], cutter(t)], hd: subj(tags[0]) + ".", stamp: stampDate(date),
    body: `<p>Rithwik, Sai.</p><p class="ti"><a href="#">${t}</a> / Sai Rithwik. — Bengaluru : rtwksai.com, ${date.slice(0, 4)}.</p><p class="ti">${min} min.</p><p class="ti">${d}</p><p class="ti">${tags.map((x, i) => `${i + 1}. ${subj(x)}.`).join(" ")} I. Title.</p>`,
  });
}
function noteCard(i) {
  const [t, g, date, tags] = NOTES[i];
  const see = LINKS[i].length ? `See also: ${LINKS[i].map((j) => NOTES[j][0]).join("; ")}.` : "No see-also references yet.";
  return card({ call: [DEWEY[tags[0]], cutter(t)], hd: subj(tags[0]) + ".", stamp: stampDate(date), body: `<p><a href="#">${t}</a>.</p><p class="ti">${subj(g)}. Rev. ${fmtDate(date, "long")}.</p><p class="ti">${see}</p>`, style: "aspect-ratio:auto;min-height:216px" });
}
function tilCard([d, topic, s], i) {
  return card({ call: [TOPIC[topic], "T" + String(TILS.length - i).padStart(3, "0")], hd: topic + ".", stamp: stampDate(d), body: `<p class="ti">${code(s)}</p>` });
}

function home() {
  const authorBody = `<p>Rithwik, Sai.</p><p class="ti">${ME.role}, ${ME.city}.</p><p class="ti">${ME.line}</p><p class="ti">1. Payments. 2. Distributed systems. I. rtwksai.com. <span data-clock>--:--</span> IST.</p>`;
  const author = card({ call: ["920", "R624"], hd: "Main entry.", stamp: stampDate(TODAY.toISOString().slice(0, 10)), body: authorBody, cls: "author" });
  const g = GUESTS[0];
  const PEEK = {
    home: card({ call: ["000", "R624"], hd: "General.", body: `<p class="ti">This catalogue has ${PAGES.length} drawers, one for each part of the site.</p><p class="ti gap">Pull a drawer to read its first card. Click it to open the drawer.</p>` }),
    about: card({ call: ["920", "R624"], hd: "Author.", body: `<p class="ti">${WORK[0][0]}–${WORK[0][1]}. ${WORK[0][2]}, ${WORK[0][3]}.</p><p class="ti">${WORK[0][4]}</p><p class="ti gap">${PROJECTS.length} projects. Latest: ${PROJECTS[0][0]}.</p>` }),
    now: card({ call: ["058", "R624n"], hd: "Current.", stamp: stampDate(NOW.updated), body: NOW.items.slice(0, 4).map(([a, b]) => `<p>${a}: ${b}</p>`).join("") }),
    blog: postCard(POSTS[0]),
    notes: noteCard(0),
    til: tilCard(TILS[0], 0),
    guestbook: card({ call: ["028.1", "R624g"], hd: "Borrowers.", stamp: stampDate(g[2]), body: `<p class="ti">Last borrowed by ${g[0]}: “${g[1]}”</p><p class="ti gap">${GUESTS.length} borrowers so far. Your name goes on the next line.</p>` }),
    mail: card({ call: ["383", "R624"], hd: "Enquiries.", body: `<p class="ti">Write to ${ME.email}.</p>` }),
  };
  const drawers = PAGES.map((p, i) => L(drawerInner(p, true) + `<span class="no">${ROMAN[i]}</span>`, p, `class="drawer wood" data-peek="${p}"`)).join("") +
    `<a href="#" class="drawer wood" data-peek="mail"><span class="holder"><span class="lab">write<small>${ME.email}</small></span></span><span class="pull"></span><span class="no">VIII</span></a>` +
    `<div class="drawer wood empty" aria-hidden="true"><span class="holder"><span class="lab">&nbsp;<small>&nbsp;</small></span></span><span class="pull"></span></div>`;
  const body = `<div class="home"><section>${author}
    <p class="peekcap"><b id="peekname">Drawer IV · blog</b><span class="deskt">first card · point at a drawer to pull it</span></p><div id="peek">${PEEK.blog}</div></section>
    <section class="cab wood"><div class="crown"><div><h1>${ME.name}</h1><p>card catalogue · ${ME.city}</p></div></div><div class="drawers">${drawers}</div><div class="plinth wood"></div></section></div>`;
  const names = Object.fromEntries([...PAGES.map((p, i) => [p, `Drawer ${ROMAN[i]} · ${p}`]), ["mail", "Drawer VIII · write"]]);
  return { body, script: `<script>(${peekJS})(${esc(JSON.stringify({ cards: PEEK, names }))})</script>` };
}
function peekJS(D) {
  const slot = document.getElementById("peek"), name = document.getElementById("peekname");
  const show = (e) => {
    const p = e.currentTarget.dataset.peek;
    slot.innerHTML = D.cards[p];
    name.textContent = D.names[p];
  };
  document.querySelectorAll("[data-peek]").forEach((d) => { d.addEventListener("pointerenter", show); d.addEventListener("focus", show); });
}

function blog() {
  const shelf = card({
    call: ["016", "R624"], hd: "Shelf list.",
    body: `<table class="shelf"><tr><th>Class</th><th>Title</th><th>Min.</th></tr>${POSTS.map(([t, , , tags, m]) => `<tr><td>${DEWEY[tags[0]]}</td><td>${t}</td><td>${m}</td></tr>`).join("")}</table>`,
  });
  return guide("Drawer IV · blog", `${POSTS.length} cards, filed newest first. Each card is one essay.`) + `<div class="grid2">${shelf}${POSTS.map(postCard).join("")}</div>`;
}

function notes() {
  const stages = [["evergreen", "0px"], ["budding", "calc(50% - 56px)"], ["seedling", "calc(100% - 118px)"]];
  const groups = stages.map(([s, tx]) => `<section><div class="guide" style="margin-top:44px;--tx:${tx}"><h2 class="tab">${s}</h2><p>${NOTES.filter((n) => n[1] === s).length} cards</p></div><div style="display:grid;gap:22px;--callw:74px">${NOTES.map((n, i) => (n[1] === s ? noteCard(i) : "")).join("")}</div></section>`).join("");
  return guide("Drawer V · notes", "Notes grow. Each guide card holds the notes at one stage: seedling, budding, or evergreen.") + `<div class="grid3" style="align-items:start">${groups}</div>`;
}

function til() {
  return guide("Drawer VI · til", "Today I learned. One fact on each card, stamped on the day I learned it.") + `<div class="grid3">${TILS.map(tilCard).join("")}</div>`;
}

function now() {
  const rows = NOW.items.map(([a, b]) => `<tr><td><span class="stamp f${Math.floor(r0() * 3)}" style="--sr:${tilt(6)}deg;margin-left:${Math.round(r0() * 12)}px">${stampDate(NOW.updated)}</span></td><td><small>${a}</small>${b}</td></tr>`).join("");
  const circ = card({
    call: ["058", "R624n"], hd: "Circulation record.", style: "aspect-ratio:auto",
    body: NOW.changed.map(([m, s]) => `<p class="ti">${m === "+" ? "Issued" : "Returned"}: ${s}.</p>`).join("") + `<p class="ti gap">Record updated ${fmtDate(NOW.updated, "long")}, ${fmtDate(NOW.updated, "relative")}.</p>`,
  });
  return guide("Drawer III · now", "What is on loan to me at the moment.") +
    `<div class="nowgrid"><div class="slip"><h2>DATE DUE</h2><table><tr><th>Stamped</th><th>Item</th></tr>${rows}</table></div><div>${circ}</div></div>`;
}

function about() {
  const author = card({ call: ["920", "R624"], hd: "Rithwik, Sai.", style: "aspect-ratio:auto", body: `<p>Rithwik, Sai.</p><p class="ti">${ME.role}. — ${ME.city}.</p><p class="ti gap">${ME.line}</p><p class="ti gap">1. Payments. 2. Distributed systems. 3. Reliability.</p>` });
  const work = card({ call: ["331.7", "R624"], hd: "Employment and study.", style: "aspect-ratio:auto", body: WORK.map(([a, b, r, w, t]) => `<p>${a}–${b}. ${r}, ${w}.</p><p class="ti">${t}</p>`).join("") });
  const projects = PROJECTS.map(([t, y, st, s, line]) => card({ call: [String(y), cutter(t)], hd: st[0] + ".", stamp: s, body: `<p><a href="#">${t}</a>.</p><p class="ti">${line}</p><p class="ti">${st.join(", ")}.</p>`, style: "aspect-ratio:auto;min-height:216px" })).join("");
  return guide("Drawer II · about", "The author card, the employment card, and one card for each project.") +
    `<div class="grid2">${author}${work}</div>` + guide("Projects", `${PROJECTS.length} cards. The stamp shows the status.`, "0px") + `<div class="grid3">${projects}</div>`;
}

function guestbook(k) {
  const rows = [...GUESTS].reverse().map(([n, m, d], i) => `<tr><td><span class="stamp f${i % 3}" style="--sr:${tilt(7)}deg;margin-left:${Math.round(r0() * 14)}px">${stampDate(d)}</span></td><td><span class="name">${n}</span><span class="rem">${m}</span></td></tr>`).join("");
  const empty = Array.from({ length: 4 }, (_, i) => `<tr${i === 0 ? ' class="next"' : ""}><td></td><td></td></tr>`).join("");
  const form = card({
    call: ["028.1", "R624g"], hd: "Borrower's request.", style: "aspect-ratio:auto",
    body: `<form class="req" id="f"><label for="n">Borrower's name:</label><input id="n" name="n" maxlength="24" autocomplete="off"><label for="m">Remarks:</label><input id="m" name="m" maxlength="70" autocomplete="off"><button class="stampbtn">STAMP</button></form>`,
  });
  const body = guide("Drawer VII · guestbook", "Sign the borrower's card. Your stamp goes on the next free line.") + `<div class="gbgrid">
  <div><div class="bookcard"><div class="bc-head"><small>Call no.</small><span>028.1 R624g</span><small>Author</small><span>Rithwik, Sai</span><small>Title</small><span>rtwksai.com: the guestbook</span></div>
  <table class="bc"><tr><th>Date due</th><th>Borrower's name</th></tr><tbody id="rows">${rows}${empty}</tbody></table></div>
  <div class="pocket"><b>RTWKSAI.COM</b><span>Please do not remove the card from this pocket.</span><i></i></div></div>
  <div>${form}<p class="howto deskt">Type your name and press STAMP. The date stamp lands on the next line of the card, in purple ink, a little crooked, as stamps are.</p></div></div>`;
  const data = { date: stampDate(TODAY.toISOString().slice(0, 10)) };
  return shell("guestbook", k, body, `<script>(${stampJS})(${JSON.stringify(data)})</script>`);
}
function stampJS(D) {
  const f = document.getElementById("f"), rows = document.getElementById("rows");
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = esc(f.n.value.trim());
    if (!n) { f.n.focus(); return; }
    const m = esc(f.m.value.trim());
    let row = rows.querySelector("tr.next") || rows.insertAdjacentHTML("beforeend", "<tr><td></td><td></td></tr>") || rows.lastElementChild;
    const tilt = ((Math.random() - 0.5) * 14).toFixed(1), off = Math.round(Math.random() * 16), ink = Math.floor(Math.random() * 3);
    row.cells[0].innerHTML = `<span class="stamp f${ink}" style="--sr:${tilt}deg;margin-left:${off}px;opacity:${(0.82 + Math.random() * 0.16).toFixed(2)}">${D.date}</span>`;
    row.cells[1].innerHTML = `<span class="name">${n}</span>${m ? `<span class="rem">${m}</span>` : ""}`;
    row.classList.remove("next");
    if (!row.nextElementSibling) rows.insertAdjacentHTML("beforeend", "<tr><td></td><td></td></tr>");
    row.nextElementSibling.classList.add("next");
    f.reset();
  });
}

export default {
  id: "catalogue",
  name: "Card catalogue",
  pitch: "A library card catalogue: home is a wooden cabinet whose drawers you pull to read the first card, every page is typewritten index cards with call numbers and purple date stamps, and guests stamp the borrower's card.",
  refs: ["https://b-ark.ca/", "https://lev.lc/now", "https://jennfrank.bearblog.dev/"],
  fonts: ["Courier Prime", "Cormorant SC", "Special Elite", "Old Standard TT", "Stardos Stencil", "Cedarville Cursive"],
  knobs: {
    palette: ["oak", "walnut"],
    type: ["courier+cormorant", "elite+oldstandard"],
  },
  render(page, k) {
    r0 = rng(46);
    switch (page) {
      case "home": { const h = home(); return shell(page, k, h.body, h.script); }
      case "about": return shell(page, k, about());
      case "now": return shell(page, k, now());
      case "blog": return shell(page, k, blog());
      case "notes": return shell(page, k, notes());
      case "til": return shell(page, k, til());
      case "guestbook": return guestbook(k);
    }
  },
};
