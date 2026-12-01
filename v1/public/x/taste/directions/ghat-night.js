import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, ART, TODAY, PAGES, BASE_JS, L, fmtDate, isoWeek, code, rng, gfont, fontshare } from "../content.js";

const PAL = {
  indigo: { bg: "#0b0e1a", bg2: "#11152a", fg: "#ebe3d0", mute: "#b3ab98", lamp: "#f0a848", hi: "#ffd68f", line: "#262c4a", water: "#0d1328", bank: "#171c38", deep: "#141a3a", clay: "#8f4c27", rim: "#c0703f" },
  teal: { bg: "#0a1412", bg2: "#0f1d1a", fg: "#e8e4d4", mute: "#a9b0a2", lamp: "#f2b04e", hi: "#ffd98f", line: "#20352f", water: "#0c1a17", bank: "#142823", deep: "#10251f", clay: "#8a4a26", rim: "#bb6d3c" },
};
const TYPE = {
  "fraunces+hanken": {
    display: '"Fraunces"', body: '"Fraunces"', small: '"Hanken Grotesk"', dw: 300, bw: 380, size: 19, lh: 1.62,
    dvs: '"SOFT" 100, "WONK" 0', bvs: '"SOFT" 50, "WONK" 0',
    link: gfont("Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..600,0..100,0..1;1,9..144,300..600,0..100,0..1", "Hanken+Grotesk:wght@400;500;600"),
  },
  "gloock+newsreader": {
    display: '"Gloock"', body: '"Newsreader"', small: '"Satoshi"', dw: 400, bw: 400, size: 19, lh: 1.6,
    dvs: "normal", bvs: "normal",
    link: gfont("Gloock", "Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600") + fontshare("satoshi@400,500,700"),
  },
};
const LABEL = { home: "Home", about: "About", now: "Now", blog: "Blog", notes: "Notes", til: "TIL", guestbook: "Guestbook" };
const TODAY_ISO = TODAY.toISOString().slice(0, 10);

// Flame states, used for growth stages and project status. One drawing at four strengths.
function flame(state, h = 22) {
  const w = Math.round(h * 0.64);
  const body = {
    lit: `<path d="M7 21C2.5 18 3 11.5 7.4 3C11 10.5 12 17.5 7 21Z" fill="var(--lamp)"/><path d="M7 20C5.4 18.6 5.6 15.4 7.2 12.6C8.7 15.4 8.9 18.6 7 20Z" fill="var(--hi)"/>`,
    low: `<path d="M7 21C4.2 19.2 4.6 15.6 7.2 11C9.6 15.4 10 19 7 21Z" fill="var(--lamp)"/>`,
    spark: `<circle cx="7" cy="18.5" r="2.1" fill="var(--lamp)"/>`,
    out: `<path d="M7 21C2.5 18 3 11.5 7.4 3C11 10.5 12 17.5 7 21Z" fill="none" stroke="var(--mute)" stroke-width="1"/>`,
  }[state];
  return `<svg class="fl" width="${w}" height="${h}" viewBox="0 0 14 22" aria-hidden="true">${body}</svg>`;
}
const STAGE = { seedling: "spark", budding: "low", evergreen: "lit" };
const STATUS = { live: "lit", building: "low", archived: "out" };

// A clay diya with its flame at the spout, and its reflection on the water.
const DIYA = `<svg class="diya" width="68" height="66" viewBox="0 0 60 58" aria-hidden="true">
<path d="M6 25Q11 36 23 36Q34 36 38 28L46 22.5Q41 24.4 37 24.4L8.5 24.4Q6 24.4 6 25Z" fill="var(--clay)"/>
<path d="M8 24.6H37" stroke="var(--rim)" stroke-width="1.2" stroke-linecap="round"/>
<path d="M45 22C40.6 19 41.4 13.4 44.6 7.4C47.6 13 48.8 18.6 45 22Z" fill="var(--lamp)"/>
<path d="M45 21C43.6 19.6 43.9 17 45 14.6C46.2 17 46.4 19.6 45 21Z" fill="var(--hi)"/>
<g stroke="var(--lamp)" stroke-linecap="round" opacity=".55"><path d="M37 42H51" stroke-width="1.6"/><path d="M39.5 46.5H48.5" stroke-width="1.3"/><path d="M41.5 51H46.5"/><path d="M14 40H32" stroke="var(--clay)" stroke-width="1.4"/></g></svg>`;

function css(k) {
  const p = PAL[k.palette], t = TYPE[k.type];
  return `
:root{color-scheme:dark;--bg:${p.bg};--bg2:${p.bg2};--fg:${p.fg};--mute:${p.mute};--lamp:${p.lamp};--hi:${p.hi};--line:${p.line};--water:${p.water};--bank:${p.bank};--deep:${p.deep};--clay:${p.clay};--rim:${p.rim};
--display:${t.display},Georgia,serif;--body:${t.body},Georgia,serif;--small:${t.small},system-ui,sans-serif}
*{box-sizing:border-box}
html{background:var(--bg)}
body{margin:0;background:var(--bg);color:var(--fg);font:${t.bw} ${t.size}px/${t.lh} var(--body);font-variation-settings:${t.bvs};font-optical-sizing:auto;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:underline;text-decoration-color:var(--line);text-decoration-thickness:1px;text-underline-offset:.24em}
a:hover{color:var(--lamp);text-decoration-color:var(--lamp)}
:focus-visible{outline:1.5px solid var(--lamp);outline-offset:3px}
p{margin:0 0 1em;text-wrap:pretty}
h1,h2,h3{margin:0;font-weight:${t.dw};text-wrap:balance}
code{font:450 .82em/1 ui-monospace,"SF Mono",Menlo,monospace;color:var(--hi);background:var(--bg2);padding:.12em .36em;border-radius:2px}
.small,.eyebrow,nav,.meta{font-family:var(--small)}
.eyebrow{font-size:12.5px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--mute);margin:0 0 14px}
.num,time{font-variant-numeric:tabular-nums}
.wrap{max-width:1192px;margin:0 auto;padding:0 48px}

.top{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:36px;height:72px;border-bottom:1px solid var(--line)}
.mark{font:italic ${t.dw} 24px/1 var(--display);font-variation-settings:${t.dvs};text-decoration:none;color:var(--fg)}
.top nav{display:flex;justify-content:center;gap:28px;font-size:12.5px;font-weight:500;letter-spacing:.15em;text-transform:uppercase}
.top nav a{text-decoration:none;color:var(--mute);display:flex;align-items:center;gap:7px;height:72px}
.top nav a:hover{color:var(--fg)}
.top nav a .fl{display:none}
.top nav a.on{color:var(--lamp)}
.top nav a.on .fl{display:block}
.clk{font:500 13px/1 var(--small);color:var(--mute);letter-spacing:.04em}
.clk b{color:var(--fg);font-weight:500}

/* home */
.home{display:grid;grid-template-columns:600px 1fr;min-height:calc(100vh - 73px)}
.intro{padding:52px 56px 40px 0}
.intro h1{font:${t.dw} 84px/1 var(--display);font-variation-settings:${t.dvs};letter-spacing:-.015em;margin-bottom:22px}
.intro .lead{font-size:20.5px;line-height:1.55;max-width:31em}
.steps{list-style:none;margin:30px 0 0;padding:0;border-top:1px solid var(--line)}
.steps li{display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:baseline;padding:11px 0 12px;border-bottom:1px solid var(--line)}
.steps a{font:${t.dw} 22px/1.2 var(--display);font-variation-settings:${t.dvs};text-decoration:none}
.steps span{font:400 14.5px/1.45 var(--small);color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.steps span code{font-size:.9em}
.river{position:relative;margin-right:calc(-48px - max(0px, (100vw - 1192px) / 2));border-left:1px solid var(--line);background:var(--bg);touch-action:none;cursor:none;overflow:hidden}
.frame{position:absolute;inset:0;overflow:hidden;background:color-mix(in srgb,var(--lamp) 80%,var(--bg))}
.river.arch{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:36px 0 28px;cursor:default}
.river.arch .frame{position:relative;inset:auto;width:420px;height:540px;border-radius:210px 210px 0 0;cursor:none;--r:150px;outline:1px solid var(--line);outline-offset:12px}
/* duotone: grey image multiplied onto lamp amber, then lightened with the river indigo */
.frame img{position:absolute;inset:-1px;width:calc(100% + 2px);height:calc(100% + 2px);object-fit:cover;object-position:50% 72%;filter:grayscale(1) contrast(1.15) brightness(1.05);mix-blend-mode:multiply}
.frame .tone{position:absolute;inset:0;background:var(--deep);mix-blend-mode:lighten}
.frame .night{position:absolute;inset:0;background:var(--bg);opacity:.93;pointer-events:none;
-webkit-mask-image:radial-gradient(circle var(--r,210px) at var(--x) var(--y),transparent 0 22%,rgba(0,0,0,.5) 58%,#000 100%);mask-image:radial-gradient(circle var(--r,210px) at var(--x) var(--y),transparent 0 22%,rgba(0,0,0,.5) 58%,#000 100%)}
.frame .find{position:absolute;z-index:1;font:500 12px/1.3 var(--small);letter-spacing:.06em;color:var(--hi);background:var(--bg);padding:6px 9px 7px;text-decoration:none;max-width:210px;border-left:2px solid var(--lamp)}
.frame .find:hover{color:var(--fg)}
.frame .find{cursor:pointer}
.frame .find em{display:block;font:italic 400 14.5px/1.3 var(--body);letter-spacing:0;color:var(--fg);margin-top:2px}
.frame .night{z-index:2}
.cap{position:absolute;left:0;bottom:0;z-index:3;background:var(--bg);padding:12px 22px 14px;font:400 13px/1.5 var(--small);color:var(--mute);max-width:440px;border-top:1px solid var(--line);border-right:1px solid var(--line)}
.cap b{display:block;font-weight:500;color:var(--fg)}
.arch .cap{position:static;border:0;background:none;text-align:center;padding:16px 0 0;max-width:420px}

/* inner pages */
.page{padding-top:56px;padding-bottom:40px}
.ph{display:grid;grid-template-columns:1fr 300px;gap:80px;align-items:end;padding-bottom:28px;border-bottom:1px solid var(--line);margin-bottom:34px}
.ph h1{font:${t.dw} 72px/1 var(--display);font-variation-settings:${t.dvs};letter-spacing:-.012em}
.ph .stand{font-size:19px;color:var(--mute);margin:0;font-style:italic}
.cols{display:grid;grid-template-columns:minmax(0,680px) 300px;gap:80px;justify-content:space-between}
.aside{font:400 14.5px/1.55 var(--small);color:var(--mute)}
.aside h3{font:500 12.5px/1 var(--small);letter-spacing:.16em;text-transform:uppercase;color:var(--lamp);margin:0 0 12px}
.aside p{margin:0 0 26px}
.aside ul{list-style:none;padding:0;margin:0 0 28px}
.aside li{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-bottom:1px solid var(--line)}
.aside li b{font-weight:500;color:var(--fg)}
.aside .fl{vertical-align:-4px;margin-right:8px}
.h2{font:500 12.5px/1 var(--small);letter-spacing:.16em;text-transform:uppercase;color:var(--lamp);margin:44px 0 6px;padding-bottom:12px;border-bottom:1px solid var(--line)}
.h2:first-child{margin-top:0}
.lead2{font-size:23px;line-height:1.5;margin-bottom:8px}

.rows{list-style:none;margin:0;padding:0}
.rows>li{display:grid;grid-template-columns:118px 1fr auto;gap:0 22px;padding:16px 0 17px;border-bottom:1px solid var(--line);align-items:baseline}
.rows .d{font:500 13px/1.6 var(--small);color:var(--mute);letter-spacing:.03em}
.rows h3{font:${t.dw} 24px/1.25 var(--display);font-variation-settings:${t.dvs}}
.rows h3 a{text-decoration:none}
.rows h3 a:hover{text-decoration:underline}
.rows p{margin:5px 0 0;color:var(--mute);font-size:17px;line-height:1.5}
.rows .meta{font-size:13px;color:var(--mute);letter-spacing:.03em;margin-top:6px}
.rows .r{font:500 13px/1.6 var(--small);color:var(--lamp);white-space:nowrap}
.rows .fl{margin-top:2px}
.rows .st{display:flex;gap:8px;align-items:flex-end;color:var(--mute)}
.duo{position:relative;margin:0 0 28px;height:190px;overflow:hidden;background:color-mix(in srgb,var(--lamp) 80%,var(--bg))}
.duo img{position:absolute;inset:-1px;width:calc(100% + 2px);height:calc(100% + 2px);object-fit:cover;filter:grayscale(1) contrast(1.15);mix-blend-mode:multiply}
.duo .tone{position:absolute;inset:0;background:var(--deep);mix-blend-mode:lighten}
.duo+figcaption{margin:-18px 0 28px;font-size:13px}
.yr{font:${t.dw} 30px/1 var(--display);font-variation-settings:${t.dvs};color:var(--mute);margin:40px 0 4px}
.yr:first-child{margin-top:0}

.now{display:grid;grid-template-columns:140px 1fr;margin:0}
.now dt,.now dd{margin:0;padding:15px 0;border-bottom:1px solid var(--line)}
.now dt{font:500 12.5px/2 var(--small);letter-spacing:.16em;text-transform:uppercase;color:var(--mute)}
.now dd{font-size:22px;line-height:1.45}
.log{list-style:none;margin:0;padding:0;font:400 15px/1.5 var(--small)}
.log li{display:grid;grid-template-columns:24px 1fr;padding:6px 0;color:var(--mute)}
.log .p{color:var(--lamp)}
.log .m+span{text-decoration:line-through;text-decoration-color:var(--mute)}

.legend{display:flex;gap:26px;font:400 14px/1 var(--small);color:var(--mute);margin:0 0 6px}
.legend span{display:flex;gap:8px;align-items:flex-end}
.reader{align-self:start;background:var(--bg2);border-top:2px solid var(--lamp);padding:26px 30px 30px}
.reader h2{font:${t.dw} 34px/1.15 var(--display);font-variation-settings:${t.dvs};margin:6px 0 14px}
.reader p{font-size:19px;line-height:1.65;color:var(--fg)}
.reader .meta{font-size:13px;color:var(--mute);letter-spacing:.03em}
.cols.even{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px}
.rows.notes>li{grid-template-columns:22px 1fr auto}
.rows.notes>li.open h3{color:var(--lamp)}

.wk{display:flex;justify-content:space-between;font:500 12.5px/1 var(--small);letter-spacing:.16em;text-transform:uppercase;color:var(--lamp);margin:38px 0 0;padding-bottom:12px;border-bottom:1px solid var(--line)}
.wk:first-child{margin-top:0}
.wk span{color:var(--mute);letter-spacing:.04em;text-transform:none}
.tils{list-style:none;margin:0;padding:0}
.tils li{display:grid;grid-template-columns:118px 100px 1fr;gap:0 22px;padding:14px 0;border-bottom:1px solid var(--line);align-items:baseline}
.tils .d{font:500 13px/1.6 var(--small);color:var(--mute)}
.tils .t{font:500 12.5px/1.6 var(--small);letter-spacing:.1em;text-transform:uppercase;color:var(--lamp)}
.tils p{margin:0;font-size:19px;line-height:1.5}

/* guestbook: lamps on the river */
.gbhead{display:grid;grid-template-columns:1fr 460px;gap:64px;align-items:end;padding-bottom:26px}
.gbhead h1{font:${t.dw} 72px/1 var(--display);font-variation-settings:${t.dvs}}
.gbhead .stand{font-size:19px;color:var(--mute);font-style:italic;margin:14px 0 0;max-width:30em}
form.lampf{display:grid;grid-template-columns:150px 1fr;gap:10px 12px}
.lampf label{font:500 12px/1 var(--small);letter-spacing:.14em;text-transform:uppercase;color:var(--mute);align-self:center}
.lampf input{font:400 17px/1.3 var(--body);color:var(--fg);background:var(--bg2);border:1px solid var(--line);padding:9px 12px;width:100%;border-radius:0}
.lampf input:focus{border-color:var(--lamp);outline:0}
.lampf input::placeholder{color:var(--mute);opacity:1}
.lampf .hint{grid-column:1/-1;font:400 14px/1.4 var(--small);color:var(--mute);margin:2px 0 0;display:flex;gap:8px;align-items:center}
.lampf .hint.warn{color:var(--lamp)}
.water{position:relative;height:470px;background:var(--water);border:1px solid var(--line);cursor:crosshair;overflow:hidden}
.water.ready{cursor:copy}
.water .bank{position:absolute;left:0;right:0;top:0;width:100%;height:120px;display:block;pointer-events:none}
.water .ripples{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.lamp{position:absolute;transform:translate(-50%,-50%);background:none;border:0;padding:0;margin:0;cursor:pointer;color:inherit;font:inherit;z-index:1;line-height:0}
.lamp .diya{display:block;position:relative}
/* the pool of light around the flame */
.lamp::before{content:"";position:absolute;left:51px;top:18px;width:84px;height:84px;margin:-42px 0 0 -42px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--lamp) 30%,transparent),color-mix(in srgb,var(--lamp) 8%,transparent) 45%,transparent 70%);pointer-events:none}
.lamp:hover,.lamp:focus,.lamp.open{z-index:5}
.lamp .msg{display:none;position:absolute;bottom:calc(100% - 2px);left:50%;transform:translateX(-36%);width:250px;text-align:left;background:var(--bg2);border:1px solid var(--line);border-top:2px solid var(--lamp);padding:11px 14px 13px;line-height:1.4;cursor:default}
.lamp:hover .msg,.lamp:focus .msg,.lamp.open .msg{display:block}
.msg b{display:block;font:italic ${t.dw} 19px/1.2 var(--display);font-variation-settings:${t.dvs};color:var(--fg)}
.msg i{display:block;font:normal 500 12px/1.5 var(--small);color:var(--mute);letter-spacing:.04em;margin:2px 0 7px}
.msg span{display:block;font:400 16px/1.45 var(--body);color:var(--fg)}
.msg u{display:block;text-decoration:none;font:500 12px/1.5 var(--small);color:var(--lamp);margin-top:6px}
.water .tell{position:absolute;right:0;bottom:0;background:var(--bg);border-top:1px solid var(--line);border-left:1px solid var(--line);padding:9px 16px;font:400 13px/1.4 var(--small);color:var(--mute);pointer-events:none}
@media (prefers-reduced-motion:no-preference){
  .lamp{animation:drift var(--d,70s) ease-in-out infinite alternate}
  .lamp:hover,.lamp:focus,.lamp.open{animation-play-state:paused}
}
@keyframes drift{from{transform:translate(-50%,-50%)}to{transform:translate(calc(-50% + var(--dx,16px)),calc(-50% + var(--dy,3px)))}}
.register{display:grid;grid-template-columns:1fr 1fr;gap:0 64px;list-style:none;margin:0;padding:0}
.register li{display:grid;grid-template-columns:110px 1fr;gap:0 18px;padding:12px 0;border-bottom:1px solid var(--line);align-items:baseline}
.register .d{font:500 13px/1.6 var(--small);color:var(--mute)}
.register b{font:italic ${t.dw} 19px/1.3 var(--display);font-variation-settings:${t.dvs};margin-right:8px}
.register span{font-size:17px;color:var(--mute)}

.foot{display:flex;justify-content:space-between;align-items:center;gap:24px;border-top:1px solid var(--line);margin-top:56px;padding:20px 0 28px;font:400 13px/1.4 var(--small);color:var(--mute)}
.foot svg{flex:none}
.pg-home .foot{margin-top:0}

/* idle: someone on the steps leaves a word of advice */
.advice{display:none;position:fixed;left:32px;bottom:28px;z-index:20;max-width:380px;background:var(--bg2);border:1px solid var(--line);border-left:2px solid var(--lamp);padding:12px 18px 13px 12px;gap:10px;align-items:center}
.advice .fl{flex:none}
.advice span{font-style:italic;font-size:18px;line-height:1.4;color:var(--fg)}
body.idle .advice{display:flex}

@media (max-width:760px){
  body{font-size:17.5px}
  .wrap{padding:0 20px}
  .top{grid-template-columns:1fr auto;height:auto;padding:16px 0 0;gap:6px 12px}
  .top nav{grid-column:1/-1;grid-row:2;justify-content:flex-start;flex-wrap:wrap;gap:0 14px}
  .top nav a{height:40px}
  .home{grid-template-columns:1fr;min-height:0}
  .intro{padding:34px 0 30px}
  .intro h1{font-size:54px}
  .steps li{grid-template-columns:1fr;gap:2px}
  .river{margin:0 -20px;border-left:0;border-top:1px solid var(--line)}
  .river .frame{position:relative;height:380px}
  .river .cap{position:static;border:0;max-width:none}
  .river.arch .frame{width:300px;height:360px;border-radius:150px 150px 0 0}
  .ph,.cols,.cols.even,.gbhead{grid-template-columns:1fr;gap:28px}
  .ph h1,.gbhead h1{font-size:50px}
  .rows>li{grid-template-columns:1fr auto}
  .rows>li .d{grid-column:1/-1}
  .rows.notes>li{grid-template-columns:22px 1fr}
  .rows.notes>li .r{grid-column:2}
  .tils li{grid-template-columns:1fr auto}
  .tils p{grid-column:1/-1;margin-top:4px}
  form.lampf{grid-template-columns:1fr}
  .water{height:420px}
  .register{grid-template-columns:1fr}
  .now{grid-template-columns:1fr}
  .now dt{padding-bottom:0;border:0}
  .advice{left:12px;right:12px;max-width:none}
}`;
}

function shell(page, k, body) {
  const t = TYPE[k.type];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${LABEL[page]} · rtwksai at night</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${t.link}<style>${css(k)}</style></head>
<body class="pg-${page}">
<div class="wrap">
<header class="top">${L("rtwksai", "home", 'class="mark"')}
<nav aria-label="Pages">${PAGES.map((p) => L(`${flame("lit", 13)}${LABEL[p]}`, p, p === page ? 'class="on" aria-current="page"' : "")).join("")}</nav>
<span class="clk">${ME.city} <b class="num" data-clock>--:--</b> IST</span></header>
${body}
<footer class="foot"><span><a href="mailto:${ME.email}">${ME.email}</a></span>
<svg width="120" height="14" viewBox="0 0 120 14" aria-hidden="true"><path d="M0 4H120" stroke="var(--line)"/><path d="M54 8H66M57 11.5H63" stroke="var(--lamp)" stroke-linecap="round" opacity=".6"/></svg>
<span>${ME.name}, ${ME.city}</span></footer>
</div>
<aside class="advice" aria-live="polite">${flame("lit", 22)}<span data-advice-slot></span></aside>
<script>${BASE_JS}</script></body></html>`;
}

function ph(page, title, stand) {
  const i = PAGES.indexOf(page) + 1;
  return `<header class="ph"><div><p class="eyebrow num">${String(i).padStart(2, "0")} / ${String(PAGES.length).padStart(2, "0")}</p><h1>${title}</h1></div><p class="stand">${stand}</p></header>`;
}

function home(k) {
  const steps = [
    ["about", `${WORK.length} roles, ${PROJECTS.length} projects`],
    ["now", NOW.items[0][1]],
    ["blog", POSTS[0][0]],
    ["notes", `${NOTES[0][0]}, and ${NOTES.length - 1} more`],
    ["til", code(TILS[0][2])],
    ["guestbook", `${GUESTS.length} lamps on the river. Leave one.`],
  ];
  // Three things on the steps that only the lamp shows.
  const finds = [
    ["blog", "the latest post", POSTS[0][0], 14, 58],
    ["notes", "an evergreen note", NOTES[0][0], 56, 30],
    ["guestbook", "down by the water", "the guestbook", 62, 76],
  ];
  return `<div class="home">
<section class="intro">
<p class="eyebrow">${ME.role}</p>
<h1>${ME.name}</h1>
<p class="lead">${ME.line}</p>
<ul class="steps">${steps.map(([p, d]) => `<li>${L(LABEL[p], p)}<span>${d}</span></li>`).join("")}</ul>
</section>
<section class="river${k.view === "arch" ? " arch" : ""}" id="river" aria-label="An aquatint of the ghats at Benares, lit by your pointer">
<div class="frame" id="frame" style="--x:58%;--y:64%">
<img src="${ART.benares}" alt="">
<div class="tone"></div>
${finds.map(([p, a, b, x, y]) => L(`${a}<em>${b}</em>`, p, `class="find" style="left:${x}%;top:${y}%"`)).join("")}
<div class="night"></div>
</div>
<p class="cap"><b>Sreedhur Moonshee’s Ghat, Benares. James Prinsep, 1832.</b>Move the lamp over the river. Three things wait on the steps.</p>
</section></div>
<script>(()=>{const f=document.getElementById("frame");
f.addEventListener("pointermove",e=>{const b=f.getBoundingClientRect();f.style.setProperty("--x",(e.clientX-b.left)+"px");f.style.setProperty("--y",(e.clientY-b.top)+"px")});})();</script>`;
}

function about() {
  return `<main class="page">${ph("about", "About", `${ME.role}, in ${ME.city}.`)}
<div class="cols"><div>
<p class="lead2">${ME.line}</p>
<h2 class="h2">Work</h2>
<ul class="rows">${WORK.map(([a, b, role, where, what]) => `<li><span class="d num">${a} – ${b}</span><div><h3>${role}, ${where}</h3><p>${what}</p></div><span></span></li>`).join("")}</ul>
<h2 class="h2">Projects</h2>
<ul class="rows">${PROJECTS.map(([t, y, stack, st, line]) => `<li><span class="d num">${y}</span><div><h3>${t}</h3><p>${line}</p><div class="meta">${stack.join(" · ")}</div></div><span class="r st">${flame(STATUS[st], 18)}${st}</span></li>`).join("")}</ul>
</div>
<aside class="aside"><figure style="margin:0"><div class="duo"><img src="${ART.ganges}" alt="The banks of the Ganges, an aquatint by William Daniell, in indigo and amber"><div class="tone"></div></div><figcaption>The Banks of the Ganges. William Daniell.</figcaption></figure><h3>Write</h3><p><a href="mailto:${ME.email}">${ME.email}</a><br>${ME.handle}, most places.</p>
<h3>The lamps</h3><ul>${Object.entries(STATUS).map(([s, f]) => `<li><span>${flame(f, 18)}${s}</span><b class="num">${PROJECTS.filter((p) => p[3] === s).length}</b></li>`).join("")}</ul>
<h3>Also</h3><ul><li>${L("Now", "now")}<span class="num">${fmtDate(NOW.updated)}</span></li><li>${L("Blog", "blog")}<span class="num">${POSTS.length} posts</span></li></ul></aside></div></main>`;
}

function now() {
  return `<main class="page">${ph("now", "Now", `Updated ${fmtDate(NOW.updated, "long")}, ${fmtDate(NOW.updated, "relative")}.`)}
<div class="cols"><div><dl class="now">${NOW.items.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></div>
<aside class="aside"><h3>Since last time</h3><ul class="log">${NOW.changed.map(([s, t]) => `<li><span class="${s === "+" ? "p" : "m"}">${s === "+" ? "+" : "−"}</span><span>${t}</span></li>`).join("")}</ul>
<h3>Week</h3><p class="num">${isoWeek(NOW.updated)}</p></aside></div></main>`;
}

function blog() {
  const years = [...new Set(POSTS.map((p) => p[2].slice(0, 4)))];
  const tags = {};
  POSTS.forEach((p) => p[3].forEach((t) => (tags[t] = (tags[t] || 0) + 1)));
  return `<main class="page">${ph("blog", "Blog", `${POSTS.length} posts, ${POSTS.reduce((a, p) => a + p[4], 0)} minutes of reading in all.`)}
<div class="cols"><div>${years.map((y) => `<h2 class="yr num">${y}</h2><ul class="rows">${POSTS.filter((p) => p[2].startsWith(y)).map(([t, d, date, tg, m]) => `<li><time class="d num">${fmtDate(date)}</time><div><h3><a href="#">${t}</a></h3><p>${d}</p><div class="meta">${tg.join(" · ")}</div></div><span class="r num">${m} min</span></li>`).join("")}</ul>`).join("")}</div>
<aside class="aside"><h3>Subjects</h3><ul>${Object.entries(tags).sort((a, b) => b[1] - a[1]).map(([t, c]) => `<li><span>${t}</span><b class="num">${c}</b></li>`).join("")}</ul></aside></div></main>`;
}

function notes() {
  const [t0, s0, d0, tg0, l0] = NOTES[0];
  return `<main class="page">${ph("notes", "Notes", "A garden kept by lamplight. A note starts as a spark and burns brighter as it grows.")}
<div class="legend">${Object.entries(STAGE).map(([s, f]) => `<span>${flame(f, 18)}${s}</span>`).join("")}</div>
<div class="cols even"><ul class="rows notes">${NOTES.map(([t, s, d, tg, ln], i) => `<li class="${i === 0 ? "open" : ""}">${flame(STAGE[s], 20)}<div><h3>${i === 0 ? t : `<a href="#">${t}</a>`}</h3><div class="meta num">${fmtDate(d)} · ${tg.join(", ")} · ${ln} link${ln === 1 ? "" : "s"}</div></div><span class="r">${s}</span></li>`).join("")}</ul>
<article class="reader"><p class="eyebrow" style="color:var(--lamp);display:flex;gap:8px;align-items:flex-end">${flame(STAGE[s0], 16)}${s0}</p><h2>${t0}</h2><p>${NOTE_BODY}</p><div class="meta num">Tended ${fmtDate(d0, "long")} · ${tg0.join(", ")} · ${l0} linked notes</div></article></div></main>`;
}

// Monday to Sunday of the ISO week that holds this date.
function weekRange(iso) {
  const d = new Date(iso), mon = new Date(d - ((d.getUTCDay() + 6) % 7) * 864e5), sun = new Date(+mon + 6 * 864e5);
  const f = (x) => x.toLocaleDateString("en", { month: "short", day: "2-digit", timeZone: "UTC" });
  return `${f(mon)} – ${f(sun)}`;
}

function til() {
  const weeks = [...new Set(TILS.map((t) => isoWeek(t[0])))];
  return `<main class="page">${ph("til", "Today I learned", `${TILS.length} short entries, newest first, by week.`)}
<div class="cols"><div>${weeks.map((w) => {
    const items = TILS.filter((t) => isoWeek(t[0]) === w);
    return `<h2 class="wk"><span style="color:var(--lamp);letter-spacing:.16em;text-transform:uppercase">Week ${+w.slice(-2)}</span><span class="num">${weekRange(items[0][0])}</span></h2><ul class="tils">${items.map(([d, tp, t]) => `<li><time class="d num">${fmtDate(d)}</time><span class="t">${tp}</span><p>${code(t)}</p></li>`).join("")}</ul>`;
  }).join("")}</div>
<aside class="aside"><h3>Topics</h3><ul>${[...new Set(TILS.map((t) => t[1]))].map((t) => `<li><span>${t}</span><b class="num">${TILS.filter((x) => x[1] === t).length}</b></li>`).join("")}</ul></aside></div></main>`;
}

// The far bank: ghat steps, a few pavilions, and some lit windows. Drawn once, wide.
function bank() {
  const r = rng(11);
  let bld = "", win = "";
  let x = 0;
  while (x < 1000) {
    const w = 40 + r() * 70, h = 30 + r() * 60, top = 92 - h;
    bld += `<rect x="${x.toFixed(0)}" y="${top.toFixed(0)}" width="${w.toFixed(0)}" height="${(h + 4).toFixed(0)}"/>`;
    if (r() < 0.45) bld += `<path d="M${(x + w / 2 - 12).toFixed(0)} ${top.toFixed(0)}Q${(x + w / 2).toFixed(0)} ${(top - 22).toFixed(0)} ${(x + w / 2 + 12).toFixed(0)} ${top.toFixed(0)}Z"/>`;
    if (r() < 0.5) win += `<rect x="${(x + 8 + r() * (w - 20)).toFixed(0)}" y="${(top + 8 + r() * (h - 24)).toFixed(0)}" width="3" height="5"/>`;
    x += w + r() * 8;
  }
  const steps = [0, 1, 2, 3].map((i) => `<rect x="0" y="${94 + i * 6}" width="1000" height="3" opacity="${0.8 - i * 0.16}"/>`).join("");
  return `<svg class="bank" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><g fill="var(--bank)">${bld}${steps}</g><g fill="var(--lamp)" opacity=".7">${win}</g></svg>`;
}

function ripples() {
  const r = rng(29);
  return `<svg class="ripples" viewBox="0 0 1000 470" preserveAspectRatio="none" aria-hidden="true"><g stroke="var(--line)" stroke-linecap="round">${Array.from({ length: 46 }, () => {
    const y = 130 + r() * 330, x = r() * 980, w = 14 + r() * 70;
    return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}h${w.toFixed(0)}"/>`;
  }).join("")}</g></svg>`;
}

const lampHTML = (n, m, d, site, x, y, dx, dur) =>
  `<button type="button" class="lamp" style="left:${x}%;top:${y}%;--dx:${dx}px;--d:${dur}s" aria-label="Lamp left by ${n}">${DIYA}<span class="msg"><b>${n}</b><i class="num">${fmtDate(d, "long")}</i><span>${m}</span>${site ? `<u>${site}</u>` : ""}</span></button>`;

function guestbook() {
  const r = rng(7);
  const spots = [[22, 52], [44, 70], [63, 46], [80, 66], [33, 82]];
  const lamps = GUESTS.map(([n, m, d, s], i) => lampHTML(n, m, d, s, spots[i][0], spots[i][1], (8 + r() * 18).toFixed(0) * (r() < 0.5 ? -1 : 1), (60 + r() * 50).toFixed(0))).join("");
  return `<main class="page">
<div class="gbhead"><div><p class="eyebrow num">07 / 07</p><h1>Lamps on the river</h1><p class="stand">Each guest sets a diya on the water. Point at a lamp to read what they left.</p></div>
<form class="lampf" id="lampf" autocomplete="off"><label for="ln">Your name</label><input id="ln" name="n" maxlength="24" placeholder="your name"><label for="lm">Your message</label><input id="lm" name="m" maxlength="120" placeholder="a few words for the river"><p class="hint" id="hint">${flame("low", 16)}<span>Write a message, then click the water where your lamp should go.</span></p></form></div>
<div class="water" id="water">${bank()}${ripples()}${lamps}<span class="tell" id="count">${GUESTS.length} lamps on the water</span></div>
<h2 class="h2" style="margin-top:48px">The register</h2>
<ul class="register" id="register">${GUESTS.map(([n, m, d]) => `<li><time class="d num">${fmtDate(d)}</time><div><b>${n}</b><span>${m}</span></div></li>`).join("")}</ul>
</main>
<script>(()=>{
const w=document.getElementById("water"),f=document.getElementById("lampf"),hint=document.getElementById("hint").lastElementChild,reg=document.getElementById("register"),cnt=document.getElementById("count");
const DIYA=${JSON.stringify(DIYA)},TODAY=${JSON.stringify(fmtDate(TODAY_ISO, "long"))},SHORT=${JSON.stringify(fmtDate(TODAY_ISO))};
let n=${GUESTS.length};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const close=()=>w.querySelectorAll(".lamp.open").forEach(l=>l.classList.remove("open"));
f.addEventListener("input",()=>{w.classList.toggle("ready",!!f.m.value.trim());hint.parentElement.classList.remove("warn")});
const place=(x,y)=>{const m=f.m.value.trim(),who=f.n.value.trim()||"a visitor";
if(!m){hint.textContent="Write a message first. The lamp needs something to carry.";hint.parentElement.classList.add("warn");f.m.focus();return}
const b=el("button","lamp");b.type="button";b.style.left=x+"%";b.style.top=y+"%";b.style.setProperty("--dx",(Math.random()<.5?-1:1)*(8+Math.random()*16)+"px");b.style.setProperty("--d",(60+Math.random()*50)+"s");b.setAttribute("aria-label","Lamp left by "+who);
b.innerHTML=DIYA;const s=el("span","msg");s.append(el("b","",who),el("i","num",TODAY),el("span","",m));b.append(s);
close();w.append(b);b.classList.add("open");b.focus({preventScroll:true});
const li=el("li");li.append(el("time","d num",SHORT));const dv=el("div");dv.append(el("b","",who),el("span","",m));li.append(dv);reg.prepend(li);
cnt.textContent=(++n)+" lamps on the water";f.reset();w.classList.remove("ready");hint.textContent="Your lamp is on the water. Point at it to read it again.";};
w.addEventListener("click",e=>{const l=e.target.closest(".lamp");if(l){close();l.classList.add("open");l.focus({preventScroll:true});return}
const r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
if(y<30){hint.textContent="That is the far bank. Set the lamp on the water.";return}
place(Math.min(95,Math.max(5,x)).toFixed(1),Math.min(92,y).toFixed(1))});
f.addEventListener("submit",e=>{e.preventDefault();place((12+Math.random()*76).toFixed(1),(40+Math.random()*48).toFixed(1))});
document.addEventListener("pointerdown",e=>{if(!e.target.closest(".lamp"))close()});
})();</script>`;
}

const BODY = { home, about, now, blog, notes, til, guestbook };

export default {
  id: "ghat-night",
  name: "Ghat at night",
  pitch: "The river at Benares after dark: indigo-black ground, one warm lamp, an aquatint that only shows where you hold the light, and a guestbook of diyas set on the water.",
  refs: ["https://sweetfish.site/", "https://reading.pieterma.es/", "https://commons.wikimedia.org/wiki/File:Sreedhur_Moonshee%27s_Ghat_and_Rana_Muhul_Benares_by_James_Prinsep_1832.jpg"],
  fonts: ["Fraunces", "Hanken Grotesk", "Gloock", "Newsreader", "Satoshi"],
  knobs: {
    palette: ["indigo", "teal"],
    type: ["fraunces+hanken", "gloock+newsreader"],
    view: ["river", "arch"],
  },
  render(page, k) {
    return shell(page, k, (BODY[page] || home)(k));
  },
};
