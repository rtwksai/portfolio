import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, ART, TODAY, PAGES, BASE_JS, L, fmtDate, isoWeek, code, rng, gfont } from "../content.js";

const PAL = {
  kagaz: { paper: "#f3e9d1", paper2: "#e8d9b6", ink: "#1b2150", soft: "#3b4170", red: "#a5281a", faint: "#1b215030" },
  haldi: { paper: "#efd98f", paper2: "#e2c56c", ink: "#1a1611", soft: "#3a3227", red: "#981d12", faint: "#1a161130" },
};
const TYPE = {
  "rozha+spectral": {
    display: '"Rozha One"', dn: '"Tiro Devanagari Hindi"', body: '"Spectral"', sc: '"Spectral SC"', size: 18, lh: 1.6, scw: 600,
    link: gfont("Rozha+One", "Tiro+Devanagari+Hindi", "Spectral:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400", "Spectral+SC:wght@500;600", "Kalam:wght@300;400"),
  },
  "yatra+gentium": {
    display: '"Yatra One"', dn: '"Yatra One"', body: '"Gentium Book Plus"', sc: '"Cormorant SC"', size: 18, lh: 1.55, scw: 700,
    link: gfont("Yatra+One", "Gentium+Book+Plus:ital,wght@0,400;0,700;1,400;1,700", "Cormorant+SC:wght@600;700", "Kalam:wght@300;400"),
  },
};
const PLATES = {
  benares: { src: ART.benares, cap: "Sreedhur Moonshee’s Ghat and Rana Mahal, Benares.", by: "James Prinsep, 1832", pos: "50% 60%" },
  ganges: { src: ART.ganges, cap: "The Banks of the Ganges.", by: "William Daniell, aquatint", pos: "50% 55%" },
};

const DN = "०१२३४५६७८९";
const deva = (n) => String(n).replace(/\d/g, (d) => DN[d]);
const LABEL = { home: "Front page", about: "About", now: "Now", blog: "Blog", notes: "Notes", til: "TIL", guestbook: "Guestbook" };
const iso = (d) => d.toISOString().slice(0, 10);
const TODAY_ISO = iso(TODAY);
const WEEK = isoWeek(TODAY_ISO);
const longDay = (s) => new Date(s).toLocaleDateString("en", { weekday: "long", timeZone: "UTC" });
const shortDay = (s) => new Date(s).toLocaleDateString("en", { weekday: "short", timeZone: "UTC" });

// Paper fibre: a low-opacity turbulence tile, so the ground reads as kagaz and not as a flat fill.
const FIBRE = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="f"><feTurbulence type="fractalNoise" baseFrequency=".9 .35" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .1  0 0 0 .5 0"/></filter><rect width="240" height="240" filter="url(#f)" opacity=".18"/></svg>')}")`;

function css(k) {
  const p = PAL[k.palette], t = TYPE[k.type];
  return `
:root{--paper:${p.paper};--paper2:${p.paper2};--ink:${p.ink};--soft:${p.soft};--red:${p.red};--faint:${p.faint};
--display:${t.display},serif;--dn:${t.dn},${t.display},serif;--body:${t.body},Georgia,serif;--sc:${t.sc},${t.body},serif;--hand:"Kalam",cursive}
*{box-sizing:border-box}
html{background:var(--paper)}
body{margin:0;color:var(--ink);background:var(--paper) ${FIBRE};font:400 ${t.size}px/${t.lh} var(--body);font-kerning:normal;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration-thickness:1px;text-underline-offset:.2em;text-decoration-color:color-mix(in srgb,currentColor 45%,transparent)}
a:hover{color:var(--red)}
a:focus-visible,button:focus-visible,input:focus-visible{outline:2px solid var(--red);outline-offset:2px}
p{text-wrap:pretty;margin:0 0 .8em}
h1,h2,h3{font-weight:400;text-wrap:balance;margin:0}
code{font:500 .86em/1 ui-monospace,"SF Mono",Menlo,monospace;color:var(--red)}
.sc{font-family:var(--sc);font-weight:${t.scw};letter-spacing:.06em;text-transform:lowercase;font-variant:small-caps}
.num,time,.tab{font-variant-numeric:tabular-nums lining-nums}
.wrap{max-width:1180px;margin:0 auto;padding:0 44px}

/* running head */
.run{display:grid;grid-template-columns:auto 1fr auto;align-items:baseline;gap:28px;padding:18px 0 10px}
.run .ti{font-family:var(--display);font-size:22px;color:var(--red);line-height:1;text-decoration:none}
.run nav{display:flex;justify-content:center;gap:4px 18px;flex-wrap:wrap;font-size:15px}
.run nav a{text-decoration:none;padding:1px 7px 2px;border:1px solid transparent}
.run nav a i{font:normal 15px/1 var(--display);color:var(--red);margin-right:5px}
.run nav a.on{border-color:var(--red);color:var(--red)}
.run .clk{font-size:15px;color:var(--soft)}
.oxford{border-top:3px solid var(--ink);border-bottom:1px solid var(--ink);height:6px}
.hair{border:0;border-top:1px solid var(--ink);margin:0}
.flowers{color:var(--red);font-size:13px;letter-spacing:.42em;white-space:nowrap;overflow:hidden;text-align:center;line-height:1;padding:7px 0 5px;user-select:none}
.orn{display:flex;align-items:center;gap:14px;color:var(--red);font-family:var(--display);font-size:20px;line-height:1;margin:28px 0}
.orn::before,.orn::after{content:"";flex:1;border-top:1px solid var(--ink)}

/* front page */
.top3{display:grid;grid-template-columns:1fr auto 1fr;align-items:baseline;padding:14px 0 0;font-size:15px;color:var(--soft)}
.top3 :nth-child(2){font-family:var(--display);color:var(--red);font-size:19px}
.top3 :last-child{text-align:right}
.mast h1{font-family:var(--display);color:var(--red);font-size:132px;line-height:.98;text-align:center;letter-spacing:-.012em;padding:6px 0 2px}
.mast .sub{text-align:center;font-size:21px;margin:0 0 14px}
.front{display:grid;grid-template-columns:262px 1fr 318px;gap:0;margin-top:22px}
.front>*{padding:0 26px}
.front>*:first-child{padding-left:0}
.front>*:last-child{padding-right:0}
.front>*+*{border-left:1px solid var(--ink)}
.today{border:3px double var(--red);padding:12px 16px 14px;text-align:center}
.today h2{color:var(--red);font-size:17px}
.today .dd{font-family:var(--display);color:var(--red);font-size:86px;line-height:.95;margin-top:2px}
.today .mm{font-size:17px;margin-bottom:10px}
.today dl{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:0;padding-top:9px;border-top:1px solid var(--ink);text-align:left;font-size:16px}
.today dt{color:var(--soft)}
.today dd{margin:0;text-align:right}
.nowline{margin-top:18px;font-size:16px;line-height:1.5}
.nowline b{display:block;color:var(--red);font-weight:inherit}
.lede{font-size:22px;line-height:1.48;margin-bottom:6px}
.lede::first-letter{font-family:var(--display);color:var(--red);float:left;font-size:72px;line-height:.8;padding:6px 10px 0 0}
.h2{font-size:17px;color:var(--red);display:flex;justify-content:space-between;border-bottom:1px solid var(--ink);padding-bottom:3px;margin:20px 0 4px}
.toc{list-style:none;margin:0;padding:0}
.toc li{display:grid;grid-template-columns:38px 1fr auto;align-items:baseline;gap:0 4px;padding:6px 0 7px;border-bottom:1px solid var(--faint)}
.toc .dn{font-family:var(--display);color:var(--red);font-size:24px;line-height:1}
.toc .t{display:flex;align-items:baseline;gap:8px;min-width:0}
.toc .t a{font-size:21px;text-decoration:none;white-space:nowrap}
.toc .t a:hover{text-decoration:underline}
.toc .t em code{color:inherit;font-size:.84em}
.toc .t em{font-size:15px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.toc .t::after{content:"";flex:1;min-width:18px;border-bottom:2px dotted var(--soft);transform:translateY(-5px)}
.toc .pg{font-size:16px;width:2.2em;text-align:right}
.plate{margin:0}
.plate .mount{background:var(--paper2);padding:9px;border:1px solid var(--ink);box-shadow:3px 3px 0 var(--faint);transform:rotate(.5deg)}
.plate .mount::before{content:"";display:block;height:5px;margin:-9px -9px 9px;background:repeating-linear-gradient(90deg,var(--faint) 0 3px,transparent 3px 7px)}
.plate img{display:block;width:100%;aspect-ratio:4/3.3;object-fit:cover;filter:sepia(.18) saturate(.9) contrast(1.02)}
.plate figcaption{font-size:15px;line-height:1.45;margin-top:12px}
.plate figcaption b{font-weight:inherit;color:var(--red)}
.plate figcaption span{color:var(--soft);font-style:italic}

/* the year in weeks */
.year{margin:10px 0 0}
.year .h2{margin-top:0}
.yr{display:grid;grid-template-columns:54px repeat(53,1fr);align-items:center}
.yr:first-of-type{margin-top:8px}
.yr .m{grid-row:1}
.yr .y{font-size:16px;color:var(--soft)}
.yr .m{font-size:13px;color:var(--soft);font-style:italic;white-space:nowrap}
.wk{height:22px;display:grid;place-items:center;text-decoration:none;position:relative}
.wk::before{content:"";width:3px;height:3px;border-radius:50%;background:var(--ink);opacity:.45}
.wk.fut::before{opacity:.15}
.wk.post::before{width:9px;height:9px;border-radius:0;background:var(--red);opacity:1;transform:rotate(45deg)}
.wk.note::before{width:9px;height:9px;background:none;border:1.5px solid var(--ink);opacity:1}
.wk.til::before{width:7px;height:7px;background:var(--red);opacity:1}
.wk.here{outline:1.5px solid var(--red);outline-offset:-1px}
a.wk:hover,a.wk:focus-visible{background:var(--paper2);outline:1px solid var(--ink)}
.readout{display:flex;gap:14px;align-items:baseline;margin-top:10px;font-size:16px;min-height:1.6em}
.readout b{color:var(--red);font-weight:inherit}
.key{display:flex;gap:18px;font-size:15px;color:var(--soft)}
.key i{display:inline-block;margin-right:6px;vertical-align:1px}
.key .p{width:8px;height:8px;background:var(--red);transform:rotate(45deg)}
.key .n{width:8px;height:8px;border:1.5px solid var(--ink);border-radius:50%}
.key .t{width:6px;height:6px;background:var(--red);border-radius:50%}

/* inner pages: marginal numeral | main | side column */
.page{display:grid;grid-template-columns:170px minmax(0,660px) 1fr;grid-template-rows:auto auto 1fr;gap:0 44px;padding-top:34px}
.mg{text-align:right}
.mg .big{font-family:var(--display);color:var(--red);font-size:112px;line-height:.85;display:block}
.mg .sc{font-size:16px;color:var(--soft)}
.head h1{font-family:var(--display);font-size:64px;line-height:1;color:var(--ink)}
.head .stand{font-size:21px;font-style:italic;color:var(--soft);margin:10px 0 0;max-width:34em}
.head{padding-bottom:18px;border-bottom:3px double var(--ink);margin-bottom:22px;align-self:start}
.side{font-size:16px;line-height:1.5;padding-top:10px;grid-column:3;grid-row:1/4;align-self:start}
.side.short{grid-row:1}
.side p{margin:0 0 18px}
.side h3{font-size:16px;color:var(--red);border-bottom:1px solid var(--ink);padding-bottom:3px;margin:0 0 8px}
.side ul{list-style:none;margin:0 0 22px;padding:0}
.side li{display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid var(--faint);padding:3px 0}
.sub2{font-size:17px;color:var(--red);border-bottom:1px solid var(--ink);padding-bottom:3px;margin:30px 0 10px;display:flex;justify-content:space-between}
.sub2:first-child{margin-top:0}

/* about */
.dropcap::first-letter{font-family:var(--display);color:var(--red);float:left;font-size:68px;line-height:.8;padding:6px 10px 0 0}
.work{display:grid;grid-template-columns:116px 1fr;gap:0 22px}
.work>div{padding:9px 0;border-bottom:1px solid var(--faint)}
.work .yrs{color:var(--red);font-size:17px}
.work b{font-weight:600}
.work i{display:block;color:var(--soft)}
.proj{list-style:none;margin:0;padding:0;counter-reset:p}
.proj li{display:grid;grid-template-columns:48px 1fr auto;gap:0 10px;padding:10px 0 11px;border-bottom:1px solid var(--faint)}
.proj .no{font-family:var(--display);color:var(--red);font-size:22px;line-height:1.2}
.proj h3{font-size:21px;display:inline}
.proj .yr2{color:var(--soft);margin-left:8px}
.proj p{margin:2px 0 0;font-size:17px}
.proj .stk{font-size:15px;color:var(--soft)}
.st{font-size:14px;padding:0 7px 1px;border:1px solid currentColor;align-self:start;margin-top:5px;white-space:nowrap}
.st.live{background:var(--red);color:var(--paper);border-color:var(--red)}
.st.building{color:var(--red)}
.st.archived{border-style:dashed;color:var(--soft)}

/* now */
.now{display:grid;grid-template-columns:130px 1fr;margin:0}
.now dt,.now dd{padding:10px 0;border-bottom:1px solid var(--faint);margin:0}
.now dt{color:var(--red);font-size:17px}
.now dd{font-size:21px;line-height:1.4}
.errata{list-style:none;margin:0;padding:0;font-size:18px}
.errata li{display:grid;grid-template-columns:28px 1fr;padding:4px 0}
.errata .m{color:var(--soft)}
.errata .m+span{text-decoration:line-through;text-decoration-thickness:1px;color:var(--soft)}
.errata .p{color:var(--red);font-family:var(--display)}

/* blog: contents with leaders */
.yearhd{font-family:var(--display);color:var(--red);font-size:26px;text-align:center;margin:26px 0 6px;display:flex;align-items:center;gap:16px}
.yearhd::before,.yearhd::after{content:"";flex:1;border-top:1px solid var(--ink)}
.yearhd:first-child{margin-top:0}
.cont{list-style:none;margin:0;padding:0}
.cont li{display:grid;grid-template-columns:40px 1fr;gap:0 6px;padding:10px 0 12px;border-bottom:1px solid var(--faint)}
.cont .no{font-family:var(--display);color:var(--red);font-size:20px;line-height:1.35}
.cont .ln{display:flex;align-items:baseline;gap:8px}
.cont .ln a{font-size:22px;line-height:1.3;text-decoration:none}
.cont .ln a:hover{text-decoration:underline}
.cont .ln::after{content:"";flex:1;min-width:24px;border-bottom:2px dotted var(--soft);order:1;transform:translateY(-6px)}
.cont .pg{order:2;font-size:20px;color:var(--red);white-space:nowrap}
.cont .pg small{font-size:14px;color:var(--soft);margin-left:2px}
.cont .ds{font-style:italic;color:var(--soft);margin:2px 0 3px;font-size:17px;max-width:36em}
.cont .mt{font-size:15px;color:var(--soft)}

/* notes: phases of the moon */
.legend{display:flex;gap:22px;font-size:16px;margin-bottom:18px;color:var(--soft)}
.legend span{display:flex;align-items:center;gap:7px}
.ph{flex:none;color:var(--red)}
.notes{list-style:none;margin:0;padding:0}
.notes li{display:grid;grid-template-columns:34px 1fr auto;gap:0 10px;padding:10px 0 11px;border-bottom:1px solid var(--faint);align-items:start}
.notes .ph{margin-top:6px}
.notes h3{font-size:21px;line-height:1.3}
.notes .mt{font-size:15px;color:var(--soft)}
.notes .stg{font-size:15px;color:var(--red);white-space:nowrap;margin-top:4px}
.notes .open{grid-column:2/4;margin-top:8px;padding:12px 16px;border-left:3px double var(--red);background:var(--paper2);font-size:18px}
.notes .open p{margin:0}

/* til: almanac day entries */
.days{display:grid;grid-template-columns:1fr 1fr;column-gap:0;border-top:1px solid var(--ink)}
.day{display:grid;grid-template-columns:64px 1fr;gap:0 14px;padding:14px 20px 16px 0;border-bottom:1px solid var(--faint)}
.day:nth-child(even){padding:14px 0 16px 20px;border-left:1px solid var(--ink)}
.day .d{text-align:center;border-right:1px solid var(--faint);padding-right:12px}
.day .d b{display:block;font:400 40px/1 var(--display);color:var(--red)}
.day .d span{font-size:14px;color:var(--soft);display:block;line-height:1.3}
.day .tp{font-size:16px;color:var(--red)}
.day p{margin:2px 0 0;font-size:18px;line-height:1.5}

/* guestbook: bahi-khata */
.gb{grid-column:2/4}
.ledger{--row:48px;border:1px solid var(--ink);border-top:0;background:var(--paper)}
/* the red cloth binding of a bahi-khata, with a line of stitches */
.ledger::before{content:"";display:block;height:14px;background:var(--red) linear-gradient(90deg,var(--paper) 50%,transparent 0) 0 6px/12px 1.5px repeat-x}
.lrow{display:grid;grid-template-columns:52px 104px 136px 1fr 176px;min-height:var(--row);border-bottom:1px solid var(--faint)}
.lrow:last-child{border-bottom:0}
.lrow>*{padding:0 12px;display:flex;align-items:center;border-left:1px solid var(--red);min-width:0}
.lrow>*:first-child{border-left:0;justify-content:center}
.lrow>*:nth-child(2){border-left:3px double var(--red)}
.lrow>*:nth-child(5){border-left:3px double var(--red)}
.lhead{min-height:38px;border-bottom:1.5px solid var(--red)}
.lhead>*{font-size:15px;color:var(--red)}
.ent{color:var(--red);font:400 18px/1.3 var(--hand)}
.ent .num{font:400 18px/1 var(--display)}
.ent .dt{font-size:16px}
.ent .msg{padding-top:6px;padding-bottom:6px}
.ent .who small{font-size:14px;margin-left:6px;opacity:.85}
.ent .sig{padding:2px 8px;color:var(--red)}
.ent .sig img{height:40px;width:auto;max-width:100%}
.newrow{background:var(--paper2)}
.newrow input{font:400 19px/1.2 var(--hand);color:var(--red);background:transparent;border:0;border-bottom:1px dashed var(--red);width:100%;padding:4px 0}
.newrow input::placeholder{color:var(--soft);opacity:1}
.pad{position:relative;width:100%;height:42px;border:1px dashed var(--red);background:var(--paper)}
.pad canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair}
.pad span{position:absolute;left:8px;top:10px;font-size:14px;color:var(--soft);pointer-events:none;font-style:italic}
.pad.inked span{display:none}
.lfoot{display:flex;align-items:center;gap:16px;margin-top:14px;font-size:16px}
.btn{white-space:nowrap;font:inherit;font-size:17px;color:var(--paper);background:var(--red);border:1px solid var(--red);padding:5px 16px 6px;cursor:pointer}
.btn:hover{background:var(--ink);border-color:var(--ink)}
.btn.q{background:transparent;color:var(--red)}
.btn.q:hover{color:var(--ink);border-color:var(--ink);background:transparent}
.lfoot .note{color:var(--soft);font-style:italic;flex:1;line-height:1.4}

/* colophon */
.colo{margin-top:46px;padding-bottom:30px}
.colo .in{display:flex;justify-content:space-between;gap:20px;padding-top:10px;font-size:15px;color:var(--soft)}

/* idle: an errata slip tucked into the page */
.advice{display:none;position:fixed;right:34px;bottom:30px;width:300px;background:var(--paper);border:3px double var(--red);padding:12px 16px 14px;transform:rotate(-1.2deg);box-shadow:4px 4px 0 var(--faint);z-index:9}
.advice b{display:block;font-size:15px;color:var(--red);border-bottom:1px solid var(--red);padding-bottom:3px;margin-bottom:6px}
.advice span{font-size:19px;line-height:1.4;font-style:italic}
body.idle .advice{display:block}

@media (max-width:760px){
  body{font-size:17px}
  .wrap{padding:0 18px}
  .run{grid-template-columns:1fr auto;gap:8px}
  .run nav{grid-column:1/-1;grid-row:2;justify-content:flex-start;gap:2px 6px}
  .top3{grid-template-columns:1fr;text-align:center}
  .top3 :last-child{text-align:center}
  .mast h1{font-size:62px}
  .mast .sub{font-size:17px}
  .front,.page{grid-template-columns:minmax(0,1fr);gap:20px}
  .page>div:empty{display:none}
  .lfoot{flex-wrap:wrap}
  .side{grid-column:auto;grid-row:auto;order:2}
  .front>*{padding:0!important;border:0!important}
  .yr{grid-template-columns:40px repeat(53,1fr)}
  .yr .m{font-size:10px}
  .wk{height:16px}
  .mg{text-align:left;display:flex;align-items:baseline;gap:12px}
  .mg .big{font-size:56px}
  .head h1{font-size:44px}
  .days{grid-template-columns:1fr}
  .day,.day:nth-child(even){padding:12px 0;border-left:0}
  .gb{grid-column:auto}
  .lrow{grid-template-columns:40px 1fr;padding:6px 0}
  .lrow>*{border-left:0!important;padding:2px 8px}
  .lrow>*:nth-child(2),.lrow>*:nth-child(5){grid-column:2}
  .lrow>*:nth-child(3),.lrow>*:nth-child(4){grid-column:2}
  .lrow>*:first-child{grid-row:span 4;align-items:flex-start}
  .lhead{display:none}
  .ent,.newrow{border-bottom:1px solid var(--faint)}
  .advice{left:18px;right:18px;width:auto}
}
/* Rozha draws its Devanagari digits as Latin ones, so the numerals get a face with real Devanagari figures. */
.dv,.run nav a i,.toc .dn,.mg .big,.proj .no,.cont .no,.yearhd,.ent .num,#nextno{font-family:var(--dn)!important}`;
}

function nav(page) {
  return PAGES.map((p, i) => L(`<i>${deva(i)}</i>${LABEL[p]}`, p, p === page ? 'class="on" aria-current="page"' : "")).join("");
}

function shell(page, k, body) {
  const t = TYPE[k.type];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${LABEL[page]} · rtwksai almanac</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
${t.link}<style>${css(k)}</style></head>
<body class="pg-${page}"><div class="wrap">
<header class="run">${L("॥ rtwksai ॥", "home", 'class="ti"')}<nav aria-label="Sections">${nav(page)}</nav><span class="clk num"><span data-clock>--:--</span> IST</span></header>
<div class="oxford"></div>
${body}
<footer class="colo"><div class="oxford"></div><div class="in"><span>Printed in two colours at ${ME.city}.</span><span><a href="mailto:${ME.email}">${ME.email}</a></span><span class="num">${WEEK} · ${fmtDate(TODAY_ISO, "long")}</span></div></footer>
</div>
<aside class="advice" aria-live="polite"><b class="sc">Counsel for the hour</b><span data-advice-slot></span></aside>
<script>${BASE_JS}</script></body></html>`;
}

// Inner-page head: the section numeral in the margin, title and standfirst in the main column.
function head(page, title, stand) {
  const i = PAGES.indexOf(page);
  return `<div class="mg"><span class="big">${deva(i)}</span><span class="sc">section ${i}</span></div>
<div class="head"><h1>${title}</h1>${stand ? `<p class="stand">${stand}</p>` : ""}</div>`;
}

const moon = (stage, s = 16) => {
  const r = 7, c = 8;
  const fill = stage === "evergreen" ? `<circle cx="${c}" cy="${c}" r="${r}" fill="currentColor"/>`
    : stage === "budding" ? `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}Z" fill="currentColor"/>`
    : `<path d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A5.2 ${r} 0 0 0 ${c} ${c - r}Z" fill="currentColor"/>`;
  return `<svg class="ph" width="${s}" height="${s}" viewBox="0 0 16 16" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="currentColor" stroke-width="1.2"/>${fill}</svg>`;
};
const PHASE = { seedling: "new moon", budding: "half moon", evergreen: "full moon" };

function home(k) {
  const pl = PLATES[k.plate];
  const counts = (s) => NOTES.filter((n) => n[1] === s).length;
  const toc = [
    ["about", `${WORK.length} posts held, ${PROJECTS.length} projects`, PROJECTS.length],
    ["now", NOW.items[0][1], NOW.items.length],
    ["blog", POSTS[0][0], POSTS.length],
    ["notes", `${counts("evergreen")} full, ${counts("budding")} half, ${counts("seedling")} new`, NOTES.length],
    ["til", code(TILS[0][2]), TILS.length],
    ["guestbook", `The ledger. Yours is line ${GUESTS.length + 1}.`, GUESTS.length],
  ];
  return `<div class="top3"><span class="num">Vol. ${TODAY.getUTCFullYear()} · No. ${+WEEK.slice(-2)}</span><span lang="hi">॥ साई ऋत्विक ॥</span><span>${ME.city} edition</span></div>
<section class="mast"><h1>${ME.name}</h1><p class="sub sc">${ME.role.toLowerCase()} &nbsp;·&nbsp; ${ME.city.toLowerCase()}</p></section>
<div class="oxford"></div>
<div class="flowers" aria-hidden="true">${"✤ ◆ ".repeat(70)}</div>
<div class="hair"></div>
<div class="front">
  <aside>
    <div class="today"><h2 class="sc">today</h2>
      <div class="dd num">${TODAY.getUTCDate()}</div>
      <div class="mm">${longDay(TODAY_ISO)}<br>${TODAY.toLocaleDateString("en", { month: "long", year: "numeric", timeZone: "UTC" })}</div>
      <dl><dt>Week</dt><dd class="num">${WEEK}</dd><dt>Time</dt><dd class="num"><span data-clock>--:--</span> IST</dd><dt>Place</dt><dd>${ME.city}</dd></dl>
    </div>
    <p class="nowline"><b class="sc">at work this week</b>${NOW.items[0][1]} ${L('More in § <span class="dv">२</span>', "now")}.</p>
  </aside>
  <main>
    <p class="lede">${ME.line}</p>
    <h2 class="h2 sc"><span>contents</span><span>entries</span></h2>
    <ol class="toc">${toc.map(([p, d, n]) => `<li><span class="dn">${deva(PAGES.indexOf(p))}</span><span class="t">${L(LABEL[p], p)}<em>${d}</em></span><span class="pg num">${String(n).padStart(2, "0")}</span></li>`).join("")}</ol>
  </main>
  <figure class="plate"><div class="mount"><img src="${pl.src}" alt="${pl.cap} ${pl.by}" style="object-position:${pl.pos}"></div>
    <figcaption><b class="sc">plate i.</b> ${pl.cap} <span>${pl.by}.</span></figcaption></figure>
</div>
${yearTable()}`;
}

// The toy: three years as a panchang-style table of weeks. Each mark links to the page that holds the entry.
function yearTable() {
  const by = {};
  const add = (d, kind, title, p) => (by[isoWeek(d)] ||= []).push({ kind, title, d, p });
  POSTS.forEach(([t, , d]) => add(d, "post", t, "blog"));
  NOTES.forEach(([t, , d]) => add(d, "note", t, "notes"));
  TILS.forEach(([d, tp, t]) => add(d, "til", tp + ": " + t.replace(/`/g, ""), "til"));
  const nowY = +WEEK.slice(0, 4), nowW = +WEEK.slice(-2);
  const years = [nowY - 2, nowY - 1, nowY];
  const kindName = { post: "Post", note: "Note", til: "Learned" };
  const months = Array.from({ length: 12 }, (_, m) => {
    const d = new Date(Date.UTC(nowY, m, 4));
    const w = +isoWeek(iso(d)).slice(-2);
    return `<span class="m" style="grid-column:${w + 1}">${d.toLocaleString("en", { month: "short", timeZone: "UTC" })}</span>`;
  }).join("");
  const rows = years.map((y) => {
    let cells = `<div class="yr"><span class="y num">${y}</span>`;
    for (let w = 1; w <= 53; w++) {
      const key = `${y}-W${String(w).padStart(2, "0")}`;
      const it = by[key];
      const here = y === nowY && w === nowW ? " here" : "";
      if (it) {
        const top = it.find((x) => x.kind === "post") || it.find((x) => x.kind === "note") || it[0];
        const info = it.map((x) => `${kindName[x.kind]}: ${x.title} (${fmtDate(x.d)})`).join("  ·  ");
        cells += `<a href="#" class="wk ${top.kind}${here}" data-p="${top.p}" data-wk="${key}" data-info="${info.replace(/"/g, "&quot;").replace(/</g, "&lt;")}" aria-label="${key}: ${info.replace(/"/g, "&quot;")}"></a>`;
      } else {
        const fut = y > nowY || (y === nowY && w > nowW) || (w === 53 && !isoWeek(`${y}-12-28`).endsWith("53")) ? " fut" : "";
        cells += `<span class="wk${fut}${here}"${here ? ' title="This week"' : ""}></span>`;
      }
    }
    return cells + "</div>";
  }).join("");
  return `<div class="orn" aria-hidden="true">॥ ✤ ॥</div>
<section class="year"><h2 class="h2 sc"><span>the years, week by week</span><span class="key"><span><i class="p"></i>post</span><span><i class="n"></i>note</span><span><i class="t"></i>learned</span></span></h2>
<div class="yr"><span></span>${months}</div>${rows}
<p class="readout" id="readout"><b class="num" id="ro-k">${WEEK}</b><span id="ro-t">This week is boxed in red. Point at a mark to read what was written that week.</span></p></section>
<script>(()=>{const k=document.getElementById("ro-k"),t=document.getElementById("ro-t");const show=e=>{const a=e.target.closest("a.wk");if(!a)return;k.textContent=a.dataset.wk;t.textContent=a.dataset.info};document.addEventListener("pointerover",show);document.addEventListener("focusin",show)})();</script>`;
}

function about() {
  return `<div class="page">${head("about", "About the compiler", `${ME.role}, in ${ME.city}.`)}
<aside class="side"><h3 class="sc">particulars</h3><ul>
<li><span>Name</span><span>${ME.name}</span></li><li><span>Handle</span><span>${ME.handle}</span></li><li><span>City</span><span>${ME.city}</span></li><li><span>Write to</span><a href="mailto:${ME.email}">${ME.email}</a></li></ul>
<h3 class="sc">elsewhere here</h3><ul><li>${L("Now", "now")}<span class="num">${fmtDate(NOW.updated)}</span></li><li>${L("Blog", "blog")}<span class="num">${POSTS.length} posts</span></li><li>${L("Guestbook", "guestbook")}<span class="num">${GUESTS.length} names</span></li></ul></aside>
<div></div>
<div>
<p class="dropcap" style="font-size:21px;line-height:1.5">${ME.line}</p>
<h2 class="sub2 sc"><span>i. service</span><span>years</span></h2>
<div class="work">${WORK.map(([a, b, role, where, what]) => `<div class="yrs num">${a}–${b}</div><div><b>${role}</b>, ${where}<i>${what}</i></div>`).join("")}</div>
<h2 class="sub2 sc"><span>ii. works</span><span>status</span></h2>
<ol class="proj">${PROJECTS.map(([t, y, stack, st, line], i) => `<li><span class="no">${deva(i + 1)}</span><div><h3>${t}</h3><span class="yr2 num">${y}</span><p>${line}</p><span class="stk sc">${stack.join(" · ").toLowerCase()}</span></div><span class="st sc ${st}">${st}</span></li>`).join("")}</ol>
</div></div>`;
}

function now() {
  const days = Math.round((TODAY - new Date(NOW.updated)) / 864e5);
  return `<div class="page">${head("now", "Now", `What occupies the compiler this season. Corrected to ${fmtDate(NOW.updated, "long")}.`)}
<aside class="side"><h3 class="sc">this edition</h3><ul><li><span>Corrected</span><span class="num">${fmtDate(NOW.updated)}</span></li><li><span>Week</span><span class="num">${isoWeek(NOW.updated)}</span></li><li><span>Age</span><span class="num">${days} days</span></li></ul></aside>
<div></div>
<div><dl class="now">${NOW.items.map(([a, b]) => `<dt class="sc">${a}</dt><dd>${b}</dd>`).join("")}</dl>
<h2 class="sub2 sc"><span>corrigenda since the last edition</span><span></span></h2>
<ul class="errata">${NOW.changed.map(([s, t]) => `<li><span class="${s === "+" ? "p" : "m"}">${s === "+" ? "+" : "−"}</span><span>${t}</span></li>`).join("")}</ul></div></div>`;
}

function blog() {
  const years = [...new Set(POSTS.map((p) => p[2].slice(0, 4)))];
  const tags = {};
  POSTS.forEach((p) => p[3].forEach((t) => (tags[t] = (tags[t] || 0) + 1)));
  let n = 0;
  return `<div class="page">${head("blog", "Contents of the blog", `${POSTS.length} essays. The page number is the reading time, in minutes.`)}
<aside class="side"><h3 class="sc">index of subjects</h3><ul>${Object.entries(tags).sort((a, b) => b[1] - a[1]).map(([t, c]) => `<li><span>${t}</span><span class="num">${c}</span></li>`).join("")}</ul>
<h3 class="sc">total</h3><ul><li><span>Reading</span><span class="num">${POSTS.reduce((a, p) => a + p[4], 0)} min</span></li></ul></aside>
<div></div>
<div>${years.map((y) => `<h2 class="yearhd num">${deva(y)}</h2><ol class="cont">${POSTS.filter((p) => p[2].startsWith(y)).map(([t, d, date, tg, m]) => `<li><span class="no">${deva(++n)}.</span><div><div class="ln"><a href="#">${t}</a><span class="pg num">${m}<small>min</small></span></div><p class="ds">${d}</p><div class="mt num">${fmtDate(date, "long")} · <span class="sc">${tg.join(", ")}</span></div></div></li>`).join("")}</ol>`).join("")}</div></div>`;
}

function notes() {
  const stages = ["seedling", "budding", "evergreen"];
  return `<div class="page">${head("notes", "Notes, by phase", "A garden of notes. Like the moon, each one waxes: new as a seedling, half as it buds, full when evergreen.")}
<aside class="side"><h3 class="sc">phases</h3><ul>${stages.map((s) => `<li><span style="display:flex;gap:8px;align-items:center">${moon(s, 14)}${s}</span><span class="num">${NOTES.filter((n) => n[1] === s).length}</span></li>`).join("")}</ul>
<h3 class="sc">latest tended</h3><ul><li><span>${[...NOTES].sort((a, b) => b[2].localeCompare(a[2]))[0][0]}</span></li></ul></aside>
<div></div>
<div><div class="legend">${stages.map((s) => `<span>${moon(s)}${s}, ${PHASE[s]}</span>`).join("")}</div>
<ol class="notes">${NOTES.map(([t, st, d, tg, ln], i) => `<li>${moon(st, 18)}<div><h3>${i === 0 ? t : `<a href="#">${t}</a>`}</h3><div class="mt num">Tended ${fmtDate(d)} · <span class="sc">${tg.join(", ")}</span> · ${ln} link${ln === 1 ? "" : "s"}</div></div><span class="stg sc">${st}</span>${i === 0 ? `<div class="open"><p>${NOTE_BODY}</p></div>` : ""}</li>`).join("")}</ol></div></div>`;
}

function til() {
  const topics = [...new Set(TILS.map((t) => t[1]))];
  return `<div class="page">${head("til", "Today I learned", "Short entries, one to a day, in the manner of an almanac.")}
<aside class="side short"><h3 class="sc">topics</h3><p>${topics.join(" · ")}</p><h3 class="sc">latest</h3><p class="num">${fmtDate(TILS[0][0], "long")}</p></aside>
<div></div>
<div class="days" style="grid-column:2/4">${TILS.map(([d, tp, t]) => `<article class="day"><div class="d num"><b>${new Date(d).getUTCDate()}</b><span>${fmtDate(d).slice(0, 3)}</span><span class="sc">${shortDay(d).toLowerCase()}</span></div><div><div class="tp sc">${tp}</div><p>${code(t)}</p></div></article>`).join("")}</div></div>`;
}

function scribble(name, w = 170, h = 40) {
  const r = rng([...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 17));
  let x = 10, d = `M${x} ${h * 0.62}`;
  const steps = 4 + Math.min(name.length, 6) + Math.floor(r() * 3);
  for (let i = 0; i < steps && x < w - 34; i++) {
    const nx = x + 9 + r() * 11, ny = h * 0.3 + r() * h * 0.45;
    d += ` Q${(x + nx) / 2 | 0} ${(r() < 0.5 ? 3 + r() * 7 : h - 5 - r() * 5) | 0} ${nx | 0} ${ny | 0}`;
    x = nx;
  }
  d += ` M8 ${h - 7} Q${(x / 2) | 0} ${h - 1} ${(x + 14) | 0} ${h - 12}`;
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function guestbook() {
  const rows = [...GUESTS].reverse();
  const head2 = `<div class="lrow lhead sc"><span>no.</span><span>date</span><span>name</span><span>remarks</span><span>signature</span></div>`;
  const ent = rows.map(([n, m, d, site], i) => `<div class="lrow ent"><span class="num">${deva(i + 1)}</span><span class="dt num">${fmtDate(d, "dmy")}</span><span class="who">${n}${site ? `<small>${site}</small>` : ""}</span><span class="msg">${m}</span><span class="sig">${scribble(n)}</span></div>`).join("");
  return `<div class="page">${head("guestbook", "The bahi-khata", "A ledger of visitors. Each guest signs on the next ruled line, in red ink, and the line is numbered and dated.")}
<aside class="side short"><h3 class="sc">this ledger</h3><ul><li><span>Opened</span><span class="num">${fmtDate(rows[0][2])}</span></li><li><span>Lines used</span><span class="num" id="used">${rows.length}</span></li></ul></aside>
<div></div>
<div class="gb">
<div class="ledger" id="ledger">${head2}${ent}
<form class="lrow newrow" id="sign" autocomplete="off"><span class="num ent" id="nextno" style="color:var(--red);font:400 18px/1 var(--display)">${deva(rows.length + 1)}</span><span class="ent dt num" style="font-size:16px">${fmtDate(TODAY_ISO, "dmy")}</span><span><input name="n" maxlength="24" placeholder="your name" aria-label="Your name" required></span><span><input name="m" maxlength="90" placeholder="a line of remarks" aria-label="Remarks" required></span><span><div class="pad" id="pad"><canvas aria-label="Signature pad"></canvas><span>sign here</span></div></span></form>
</div>
<div class="lfoot"><button class="btn" form="sign" type="submit">Enter in the ledger</button><button class="btn q" type="button" id="clr">Clear signature</button><span class="note" id="gbnote">Write your name and a line on row <span class="dv">${deva(rows.length + 1)}</span>, sign in the box, and enter it. The ink is red and does not erase.</span></div>
</div></div>
<script>(()=>{
const DN=${JSON.stringify(DN)},dv=n=>String(n).replace(/\\d/g,d=>DN[d]);
const f=document.getElementById("sign"),pad=document.getElementById("pad"),cv=pad.querySelector("canvas"),cx=cv.getContext("2d");
const red=getComputedStyle(document.documentElement).getPropertyValue("--red").trim();
let used=${rows.length},inked=false,down=false,last=null;
const fit=()=>{const r=cv.getBoundingClientRect(),s=devicePixelRatio||1;cv.width=r.width*s;cv.height=r.height*s;cx.setTransform(s,0,0,s,0,0);cx.lineWidth=1.6;cx.lineCap="round";cx.lineJoin="round";cx.strokeStyle=red;inked=false;pad.classList.remove("inked")};
fit();
const at=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener("pointerdown",e=>{down=true;last=at(e);cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(!down)return;const p=at(e);cx.beginPath();cx.moveTo(last[0],last[1]);cx.lineTo(p[0],p[1]);cx.stroke();last=p;if(!inked){inked=true;pad.classList.add("inked")}});
["pointerup","pointercancel"].forEach(t=>cv.addEventListener(t,()=>down=false));
document.getElementById("clr").onclick=()=>{cx.clearRect(0,0,cv.width,cv.height);inked=false;pad.classList.remove("inked")};
const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n};
f.addEventListener("submit",e=>{e.preventDefault();const n=f.n.value.trim(),m=f.m.value.trim();const note=document.getElementById("gbnote");
if(!n||!m){note.textContent="A name and a line are both needed.";return}
used++;const row=el("div","lrow ent");row.append(el("span","num",dv(used)),el("span","dt num",${JSON.stringify(fmtDate(TODAY_ISO, "dmy"))}),el("span","who",n),el("span","msg",m));
const sg=el("span","sig");if(inked){const im=new Image();im.src=cv.toDataURL();im.alt="Signature of "+n;sg.append(im)}else sg.append(el("span","",n));row.append(sg);
f.before(row);document.getElementById("nextno").textContent=dv(used+1);document.getElementById("used").textContent=used;
f.reset();document.getElementById("clr").click();note.textContent="Entered on line "+used+". Thank you.";});
})();</script>`;
}

const BODY = { home, about, now, blog, notes, til, guestbook };

export default {
  id: "almanac",
  name: "Ghat almanac",
  pitch: "A two-colour letterpress panchang in vermilion and indigo on kagaz: the site as an almanac of a payments engineer who writes about clocks, with a bahi-khata ledger for a guestbook.",
  refs: ["https://en.wikipedia.org/wiki/Panchangam", "https://en.wikipedia.org/wiki/Bahi_khata", "https://the-monospace-web.netlify.app/", "https://reading.pieterma.es/"],
  fonts: ["Rozha One", "Spectral", "Spectral SC", "Yatra One", "Gentium Book Plus", "Cormorant SC", "Kalam"],
  knobs: {
    palette: ["kagaz", "haldi"],
    type: ["rozha+spectral", "yatra+gentium"],
    plate: ["benares", "ganges"],
  },
  render(page, k) {
    return shell(page, k, (BODY[page] || home)(k));
  },
};
