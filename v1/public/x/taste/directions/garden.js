import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, ART, BASE_JS, L, fmtDate, isoWeek, code, rng, gfont, PAGES, TODAY } from "../content.js";

const PAL = {
  cream: { paper: "#f2ecd9", grid: "#dfe2cc", pane: "#faf6ea", ink: "#24211a", pencil: "#4a4536", rule: "#b8b29a", green: "#2c5230", red: "#8c2a1c", ochre: "#6e500e", soil: "#4b3828", stake: "#d9c79e", petals: ["#c0412c", "#d08a16", "#7a5296", "#2f7272", "#c96a80"] },
  sage: { paper: "#e3e8d6", grid: "#b4bfa1", pane: "#f2f4ea", ink: "#1c2419", pencil: "#3c4738", rule: "#9fa98e", green: "#22492a", red: "#7d2c1d", ochre: "#5f4810", soil: "#3f3628", stake: "#d6cba6", petals: ["#b9402d", "#c7851a", "#6d4d8c", "#2a6a6a", "#bd6176"] },
};
// Reenie Beanie has a tiny x-height, so every handwritten size is scaled by `hs`.
const TYPE = {
  "alegreya+reenie": { body: "Alegreya", hand: "Reenie Beanie", hs: 1.42, hl: 0.95, link: gfont("Alegreya:ital,wght@0,400;0,500;0,700;1,400;1,500", "Reenie+Beanie") },
  "vollkorn+kalam": { body: "Vollkorn", hand: "Kalam", hs: 0.94, hl: 1.25, link: gfont("Vollkorn:ital,wght@0,400;0,500;0,600;1,400", "Kalam:wght@300;400") },
};

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII"];
const GLOSS = { home: "first page", about: "the collector", now: "field conditions", blog: "journal", notes: "specimens", til: "observations", guestbook: "garden bed" };
const TITLE = { about: "The collector", now: "Field conditions", blog: "Journal", notes: "Specimens", til: "Observations", guestbook: "The garden bed" };
// Which notes each note links to. The count matches the links field in NOTES.
const LINKS = [[3, 1, 2], [2, 0, 3, 4, 5], [1, 0, 3, 4], [0], [2, 3], []];
const tagList = (t) => t.join(", ");

const PLANT = {
  seedling: `<svg class="plant" viewBox="0 0 32 40" aria-hidden="true"><path d="M16 37V25"/><path d="M16 26c-1-5-5-8-10-8 0 5 4 8 10 8z"/><path d="M16 25c1-6 5-9 10-9 0 5-4 9-10 9z"/><path d="M6 37.5h20" stroke-dasharray="2 2.5"/></svg>`,
  budding: `<svg class="plant" viewBox="0 0 32 40" aria-hidden="true"><path d="M16 37c0-9-1-17 0-26"/><path d="M16 30c-4-1-7-4-8-8 4 0 7 3 8 8z"/><path d="M16 24c4-1 6-4 7-8-4 0-6 3-7 8z"/><path d="M16 11c-3-2-3-6 0-8 3 2 3 6 0 8z"/><path d="M6 37.5h20" stroke-dasharray="2 2.5"/></svg>`,
  evergreen: `<svg class="plant" viewBox="0 0 32 40" aria-hidden="true"><path d="M16 37v-6"/><path d="M16 3l-6 10h3.5L8 21h4.5L5.5 31h21L19.5 21H24l-5.5-8H22z"/><path d="M6 37.5h20" stroke-dasharray="2 2.5"/></svg>`,
};

function sprig() {
  let leaves = "";
  for (let i = 0; i < 9; i++) {
    const t = 0.14 + i * 0.095, x = 30 + t * 6, y = 92 - t * 86, s = i % 2 ? 1 : -1, k = 1 - t * 0.55;
    leaves += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(s * 13 * k).toFixed(1)} -3 ${(s * 17 * k).toFixed(1)} -13q${(-s * 12 * k).toFixed(1)} 1 ${(-s * 17 * k).toFixed(1)} 13z"/>`;
  }
  return `<svg class="sprig" viewBox="0 0 60 96" aria-hidden="true"><path d="M30 94C31 66 33 34 37 4"/>${leaves}</svg>`;
}
const ARROW = `<svg class="arrow" viewBox="0 0 64 34" aria-hidden="true"><path d="M60 30C44 30 22 24 6 6"/><path d="M6 6l1.5 10M6 6l10 1"/></svg>`;

// Shared by render and the guestbook script (embedded with toString), so planted flowers match guests' flowers.
function flowerSVG(H, dx, head, ink, leaf) {
  const tx = 40 + dx;
  const ly = Math.round(H * 0.58), side = dx > 0 ? -1 : 1;
  return `<svg width="80" height="${H}" viewBox="0 0 80 ${H}" aria-hidden="true"><path d="M40 ${H}Q${40 + dx * 0.2} ${Math.round(H * 0.5)} ${tx} 34" fill="none" stroke="${ink}" stroke-width="1.4"/>` +
    `<path d="M${40 + dx * 0.1} ${ly}q${side * 16} -4 ${side * 22} -16q${-side * 16} 0 ${-side * 22} 16z" fill="${leaf}" fill-opacity=".35" stroke="${ink}" stroke-width="1.1"/>` +
    `<g transform="translate(${tx} 32)">${head}</g></svg>`;
}
function headSVG(seed, P) {
  const r = rng(seed * 7919 + 13); r();
  const n = 5 + Math.floor(r() * 4), col = P.petals[Math.floor(r() * P.petals.length)], len = 17 + r() * 8, w = 6.5 + r() * 4;
  let s = "";
  for (let i = 0; i < n; i++) s += `<ellipse cx="0" cy="${(-len / 2 - 4).toFixed(1)}" rx="${w.toFixed(1)}" ry="${(len / 2).toFixed(1)}" transform="rotate(${(i * 360 / n + r() * 10).toFixed(1)})"/>`;
  return `<g fill="${col}" fill-opacity=".6" stroke="${P.ink}" stroke-width="1.1">${s}</g><circle r="6" fill="${P.ochre}" stroke="${P.ink}" stroke-width="1.1"/>`;
}

function css(k) {
  const P = PAL[k.palette], T = TYPE[k.type];
  const ground = k.palette === "sage"
    ? `background-image:radial-gradient(circle,var(--grid) 1.1px,transparent 1.5px);background-size:22px 22px`
    : `background-image:linear-gradient(var(--grid) 1px,transparent 1px),linear-gradient(90deg,var(--grid) 1px,transparent 1px);background-size:24px 24px`;
  return `
:root{--paper:${P.paper};--grid:${P.grid};--pane:${P.pane};--ink:${P.ink};--pencil:${P.pencil};--rule:${P.rule};--green:${P.green};--red:${P.red};--ochre:${P.ochre};--soil:${P.soil};--stake:${P.stake};
--body:"${T.body}",Georgia,serif;--hand:"${T.hand}",cursive;--hs:${T.hs};--hl:${T.hl}}
*{box-sizing:border-box}
html{background:var(--paper)}
body{margin:0;color:var(--ink);font:400 18px/1.55 var(--body);background-color:var(--paper);${ground};font-variant-numeric:oldstyle-nums;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-weight:500;line-height:1.15;text-wrap:balance;margin:0}
p{text-wrap:pretty;margin:0}
a{color:var(--green);text-decoration:underline 1px;text-underline-offset:3px}
a:hover{color:var(--ink);text-decoration-thickness:2px}
button{font:inherit;color:inherit}
:focus-visible{outline:2px dashed var(--green);outline-offset:3px}
code{font:.86em/1 ui-monospace,Menlo,monospace;background:var(--pane);border:1px solid var(--rule);padding:1px 4px;border-radius:2px}
time,.num,.tab{font-variant-numeric:tabular-nums lining-nums}
.hand{font-family:var(--hand);font-weight:400;line-height:var(--hl);font-size:calc(18px*var(--hs));color:var(--pencil)}

.wrap{display:grid;grid-template-columns:236px minmax(0,1fr);min-height:100vh}
.side{position:sticky;top:0;height:100vh;padding:34px 20px 26px 30px;border-right:3px double var(--rule);display:flex;flex-direction:column;gap:18px}
.sprig{width:38px;height:62px;fill:none;stroke:var(--green);stroke-width:1.3;stroke-linejoin:round}
.sprig path:not(:first-child){fill:var(--green);fill-opacity:.12}
.who{font-size:25px;font-weight:500;line-height:1.1;margin-top:6px}
.who-sub{font-size:calc(17px*var(--hs));margin-top:2px}
.side ol{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:2px}
.side li{display:grid;grid-template-columns:34px 1fr;align-items:baseline;padding:4px 0 5px}
.side li .num{font-size:12px;letter-spacing:.06em;color:var(--pencil);font-variant-numeric:normal}
.side li a{position:relative;justify-self:start;font-size:18px;color:var(--ink);text-decoration:none}
.side li a:hover{color:var(--green);text-decoration:underline 1px;text-underline-offset:3px}
.side li .gl{grid-column:2;font-size:calc(15.5px*var(--hs));margin-top:3px}
.side li[aria-current] a{font-style:italic;color:var(--green)}
.side li[aria-current] a::after{content:"";position:absolute;inset:-5px -12px -4px -10px;border:1.6px solid var(--red);border-radius:52% 44% 56% 40%/62% 46% 58% 42%;transform:rotate(-3deg);pointer-events:none}
.side .loc{margin-top:auto;font-size:13px;color:var(--pencil);line-height:1.5}
.side .loc .hand{font-size:calc(17px*var(--hs))}

main{padding:46px 56px 72px;min-width:0}
.ph{max-width:880px;margin-bottom:34px}
.folio{font-size:calc(16px*var(--hs))}
.ph h1{font-size:46px;margin-top:4px;letter-spacing:-.01em}
.ph .sub{max-width:62ch;margin-top:10px;color:var(--pencil);font-size:17px}
.ph .sub.hand{font-size:calc(18px*var(--hs))}
.sec{font-size:calc(24px*var(--hs));color:var(--green);margin:0 0 12px}

.plate{position:relative;margin:0;padding:12px;background:var(--pane);border:1px solid var(--rule)}
.plate img{display:block;width:100%;object-fit:cover;filter:sepia(.12)}
.plate i{position:absolute;width:20px;height:20px;background:var(--ink)}
.plate .c1{top:5px;left:5px;clip-path:polygon(0 0,100% 0,0 100%)}
.plate .c2{top:5px;right:5px;clip-path:polygon(0 0,100% 0,100% 100%)}
.plate .c3{bottom:5px;left:5px;clip-path:polygon(0 0,0 100%,100% 100%)}
.plate .c4{bottom:5px;right:5px;clip-path:polygon(100% 0,100% 100%,0 100%)}
.plate figcaption{display:flex;gap:10px;align-items:baseline;padding:10px 2px 0;font-size:14px;font-style:italic;line-height:1.35;color:var(--pencil)}
.plate figcaption .hand{font-style:normal;font-size:calc(19px*var(--hs));color:var(--red);flex:none}

.stamp{display:inline-block;font:700 10.5px/1 var(--body);letter-spacing:.18em;text-transform:uppercase;padding:4px 6px 3px 8px;border:1.5px solid currentColor;border-radius:2px;transform:rotate(-4deg);font-variant-numeric:normal}
.s-seedling{color:var(--ochre)}.s-budding{color:var(--red)}.s-evergreen{color:var(--green)}
.plant{width:28px;height:35px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round;flex:none}
.plant path:not(:first-child):not(:last-child){fill:currentColor;fill-opacity:.16}

/* home */
.home{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:30px 56px;max-width:960px}
.dateline{font-size:14px;color:var(--pencil);letter-spacing:.02em}
.dateline .hand{font-size:calc(19px*var(--hs));color:var(--red);margin-right:4px}
.name{font-size:74px;font-weight:500;letter-spacing:-.02em;line-height:.95;margin:14px 0 0}
.annot{display:flex;align-items:flex-end;gap:6px;margin:2px 0 0 120px;font-size:calc(21px*var(--hs));color:var(--red)}
.arrow{width:54px;height:30px;fill:none;stroke:var(--red);stroke-width:1.4;stroke-linecap:round;flex:none;order:-1;margin-bottom:6px}
.lede{font-size:21px;line-height:1.5;max-width:34em;margin-top:20px}
.home .plate{grid-row:span 2;align-self:start;transform:rotate(1.2deg);margin-top:8px}
.home .plate img{height:372px}
.toc{list-style:none;margin:0;padding:0;border-top:1px solid var(--rule)}
.toc li{display:grid;grid-template-columns:30px 150px minmax(0,1fr);gap:14px;align-items:baseline;padding:9px 0;border-bottom:1px dotted var(--rule)}
.toc .num{font-size:12px;color:var(--pencil);font-variant-numeric:normal}
.toc a{font-size:19px;font-weight:500}
.toc p{font-size:16px;line-height:1.4;color:var(--pencil)}
.toc p i{color:var(--ink)}

/* journal */
.journal{list-style:none;margin:0;padding:0;max-width:880px;border-top:1px solid var(--rule)}
.entry{display:grid;grid-template-columns:72px 130px minmax(0,1fr);gap:20px;padding:18px 0 20px;border-bottom:1px dotted var(--rule)}
.entry .yr{font-size:calc(26px*var(--hs));color:var(--red);line-height:1}
.entry time{display:block;font-size:16px}
.entry .wk{font-size:13px;color:var(--pencil);letter-spacing:.04em}
.entry h3{font-size:23px;line-height:1.2}
.entry h3 a{color:var(--ink);text-decoration-color:var(--rule)}
.entry h3 a:hover{color:var(--green);text-decoration-color:currentColor}
.entry p{max-width:60ch;margin-top:5px;color:var(--pencil)}
.entry .meta{display:flex;gap:16px;align-items:baseline;margin-top:6px}
.entry .meta .hand{font-size:calc(17px*var(--hs));color:var(--green)}
.entry .min{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--pencil)}

/* notes: trails */
.pg-notes main{height:100vh;display:flex;flex-direction:column;padding-bottom:28px;padding-right:0}
.pg-notes .ph{margin-bottom:20px}
.trail{flex:1;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule)}
.col{flex:0 0 auto;height:100%;overflow-y:auto;background:var(--paper)}
.list{width:310px;padding:18px 18px 18px 0}
.list ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.pane{position:relative;width:440px;background:var(--pane);border-left:1px solid var(--rule)}
.pane .in{padding:22px 30px 30px}
.spines .col{position:sticky;left:calc(var(--i)*40px)}
.spines .pane .in{padding-left:58px}
.spine{display:none}
.spines .spine{display:block;position:absolute;top:0;left:0;bottom:0;width:40px;border-right:1px dotted var(--rule);overflow:hidden}
.spine span{position:absolute;top:22px;left:9px;writing-mode:vertical-rl;white-space:nowrap;font-size:calc(17px*var(--hs));color:var(--pencil);font-family:var(--hand);line-height:1}
.columns .pane{width:400px}

.tag{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 30px;gap:6px 10px;width:100%;padding:13px 14px 12px 38px;border:0;background:var(--ink);text-align:left;cursor:pointer;clip-path:polygon(18px 0,100% 0,100% 100%,18px 100%,0 calc(100% - 18px),0 18px)}
.tag::before{content:"";position:absolute;inset:1px;background:var(--pane);clip-path:polygon(17.6px 0,100% 0,100% 100%,17.6px 100%,0 calc(100% - 17.6px),0 17.6px)}
.tag>*{position:relative}
.tag::after{content:"";position:absolute;left:12px;top:50%;width:10px;height:10px;margin-top:-5px;border:1px solid var(--ink);border-radius:50%;background:var(--paper)}
.tag b{font-weight:500;font-size:17.5px;line-height:1.2}
.tag .row{grid-column:1;display:flex;gap:12px;align-items:center;font-size:13px;color:var(--pencil)}
.tag .plant{grid-row:1/3;grid-column:2;align-self:center}
.tag:hover::before{background:var(--paper)}
.tag.on{background:var(--green);transform:translateX(10px)}
.tag.on::after{background:var(--green);border-color:var(--green)}
.tag.on b{color:var(--green)}

.pane h2{font-size:29px;margin:6px 0 12px}
.pane .st{display:flex;align-items:center;gap:14px;color:var(--pencil);font-size:14px}
.pane .body{margin:18px 0 22px;font-size:18px;line-height:1.6}
.pane h3{font-size:calc(18px*var(--hs));color:var(--green);margin:18px 0 6px}
.pane ul{list-style:none;margin:0;padding:0}
.pane li{border-bottom:1px dotted var(--rule)}
.go{display:flex;gap:8px;width:100%;padding:7px 0;border:0;background:none;text-align:left;cursor:pointer;color:var(--green);font-size:17px}
.go::before{content:"\\2192";color:var(--pencil)}
.go:hover{color:var(--ink)}
.go.on{font-style:italic;color:var(--ink)}
.go.on::after{content:"open";margin-left:auto;font:400 calc(15px*var(--hs))/1 var(--hand);color:var(--red)}
.pane .none{font-size:calc(17px*var(--hs))}
.back{font-size:15px;color:var(--pencil)}
.x{position:absolute;top:12px;right:14px;width:28px;height:28px;border:1px solid var(--rule);background:var(--paper);cursor:pointer;font-size:17px;line-height:1;color:var(--pencil)}
.x:hover{color:var(--ink);border-color:var(--ink)}

/* observations */
.obs{list-style:none;margin:0;padding:0;max-width:900px;border-top:1px solid var(--rule)}
.obs li{display:grid;grid-template-columns:64px 92px 120px minmax(0,1fr);gap:18px;align-items:baseline;padding:16px 0;border-bottom:1px dotted var(--rule)}
.obs .no{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--pencil);font-variant-numeric:tabular-nums lining-nums}
.obs time{font-size:16px}
.obs .topic{justify-self:start;font-size:calc(19px*var(--hs));color:var(--green);position:relative}
.obs .topic::after{content:"";position:absolute;left:-6px;right:-8px;bottom:-1px;height:2px;background:var(--green);opacity:.35;transform:rotate(-1.5deg)}
.obs p{font-size:19px;max-width:56ch}

/* now */
.nowgrid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:48px;max-width:960px}
.fieldbox{display:grid;grid-template-columns:repeat(4,auto);border:1px solid var(--ink);margin-bottom:26px;background:var(--pane)}
.fieldbox div{padding:8px 12px 9px;border-right:1px solid var(--rule)}
.fieldbox div:last-child{border-right:0}
.fieldbox small{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--pencil)}
.fieldbox .hand{font-size:calc(20px*var(--hs));color:var(--ink)}
.cond{margin:0;border-top:1px solid var(--rule)}
.cond div{display:grid;grid-template-columns:120px minmax(0,1fr);gap:18px;align-items:baseline;padding:11px 0;border-bottom:1px dotted var(--rule)}
.cond dt{font-family:var(--hand);font-size:calc(19px*var(--hs));line-height:var(--hl);color:var(--green)}
.cond dd{margin:0;font-size:19px}
.changes{list-style:none;margin:0;padding:0}
.changes li{display:grid;grid-template-columns:22px 1fr;gap:6px;padding:8px 0;border-bottom:1px dotted var(--rule);font-size:17px}
.changes .m{font-family:var(--hand);font-size:calc(20px*var(--hs));line-height:1;color:var(--pencil)}
.changes .out span{color:var(--pencil);text-decoration:line-through 1.6px var(--red)}
.changes .add .m{color:var(--green)}
.aside-note{margin-top:22px;font-size:calc(18px*var(--hs));color:var(--red);transform:rotate(-1.5deg)}

/* about */
.aboutgrid{display:grid;grid-template-columns:minmax(0,1fr) 260px;gap:40px 52px;max-width:1000px}
.aboutgrid .lede{margin:0 0 28px;font-size:20px}
.aboutgrid .plate{align-self:start;transform:rotate(-1deg)}
.aboutgrid .plate img{height:300px}
.hab{list-style:none;margin:0 0 34px;padding:0;border-top:1px solid var(--rule)}
.hab li{display:grid;grid-template-columns:120px minmax(0,1fr);gap:18px;padding:12px 0;border-bottom:1px dotted var(--rule)}
.hab .yrs{font-family:var(--hand);font-size:calc(20px*var(--hs));line-height:var(--hl);color:var(--red)}
.hab b{font-weight:600}
.hab p{color:var(--pencil);font-size:17px}
.labels{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;grid-column:1/-1}
.label{border:1px solid var(--ink);outline:1px solid var(--ink);outline-offset:3px;margin:4px;padding:12px 16px 14px;background:var(--pane);font-size:15.5px}
.label header{display:flex;justify-content:space-between;font-size:10.5px;letter-spacing:.2em;text-transform:uppercase;padding-bottom:6px;margin-bottom:8px;border-bottom:1px solid var(--ink);color:var(--pencil)}
.label dl{display:grid;grid-template-columns:52px minmax(0,1fr);gap:3px 10px;margin:0;align-items:baseline}
.label dt{font-style:italic;color:var(--pencil);font-size:14px}
.label dd{margin:0}
.label dd.hand{font-size:calc(19px*var(--hs));color:var(--ink)}
.label .stamp{margin-left:6px}

/* guestbook */
.pg-guestbook main{padding-bottom:0;display:flex;flex-direction:column;min-height:100vh}
.gb{display:grid;grid-template-columns:auto 250px minmax(0,1fr);gap:34px;align-items:start;max-width:1000px}
.pad{position:relative;width:202px;height:202px;background:var(--pane);border:1px solid var(--rule)}
.pad::before{content:"";position:absolute;inset:34px;border:1.4px dashed var(--rule);border-radius:50%;pointer-events:none}
.pad canvas{position:absolute;inset:0;width:200px;height:200px;touch-action:none;cursor:crosshair}
.pens{display:flex;gap:8px;align-items:center;margin-top:10px}
.pen{width:22px;height:22px;border-radius:50%;border:2px solid var(--paper);outline:1px solid var(--ink);cursor:pointer;padding:0}
.pen[aria-pressed=true]{outline:2px solid var(--ink);outline-offset:1px}
.clr{margin-left:auto;border:0;background:none;color:var(--pencil);font-size:14px;cursor:pointer;text-decoration:underline 1px;text-underline-offset:3px}
.gb form{display:grid;gap:14px}
.gb label{display:grid;gap:0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--pencil)}
.gb input{font:400 calc(20px*var(--hs))/1.3 var(--hand);color:var(--ink);border:0;border-bottom:1px solid var(--ink);background:transparent;padding:4px 0;letter-spacing:0;text-transform:none}
.gb input:focus{outline:0;border-bottom:2px solid var(--green)}
.plantit{justify-self:start;padding:8px 16px;border:1.5px solid var(--ink);background:var(--pane);cursor:pointer;font-size:15px;letter-spacing:.12em;text-transform:uppercase}
.plantit:hover{background:var(--green);border-color:var(--green);color:var(--pane)}
.msg{min-height:1.2em;font-size:calc(17px*var(--hs));color:var(--red)}
.reg{list-style:none;margin:0;padding:0;border-top:1px solid var(--rule);max-height:300px;overflow-y:auto}
.reg li{display:grid;grid-template-columns:86px minmax(0,1fr) auto;gap:12px;align-items:baseline;padding:7px 0;border-bottom:1px dotted var(--rule);font-size:15.5px;line-height:1.35}
.reg .hand{font-size:calc(19px*var(--hs));color:var(--green)}
.reg time{font-size:13px;color:var(--pencil)}
.bed{position:relative;margin:auto -56px 0;height:270px;min-height:270px;overflow:visible}
.soil{position:absolute;left:0;right:0;bottom:0;height:54px;background:var(--soil)}
.soil svg{position:absolute;left:0;top:-9px;width:100%;height:10px;fill:var(--soil)}
.fl{position:absolute;bottom:42px;width:80px;margin-left:-40px;padding:0;border:0;background:none;cursor:pointer;z-index:1}
.fl svg{display:block}
.fl:hover,.fl:focus-visible{z-index:3}
.ftag{display:none;position:absolute;bottom:calc(100% - 22px);left:44px;width:230px;padding:10px 14px 11px 30px;background:var(--pane);border:1px solid var(--ink);text-align:left;font-size:15px;line-height:1.35;color:var(--ink)}
.ftag::before{content:"";position:absolute;left:10px;top:14px;width:9px;height:9px;border:1px solid var(--ink);border-radius:50%}
.fl.r .ftag{left:auto;right:44px}
.fl:hover .ftag,.fl:focus-visible .ftag{display:block}
.ftag b{display:block;font-family:var(--hand);font-weight:400;font-size:calc(20px*var(--hs));line-height:var(--hl);color:var(--green)}
.ftag time{display:block;margin-top:4px;font-size:12.5px;color:var(--pencil)}
.stake{position:absolute;left:22px;bottom:24px;width:120px;z-index:2}
.stake div{background:var(--stake);border:1px solid var(--ink);padding:5px 8px 6px;font-family:var(--hand);font-size:calc(17px*var(--hs));line-height:1.05;color:#2a2316;transform:rotate(-3deg)}
.stake i{display:block;width:8px;height:44px;margin:0 auto;background:var(--stake);border:1px solid var(--ink);border-top:0;clip-path:polygon(0 0,100% 0,100% 80%,50% 100%,0 80%)}

.advice{display:none;position:fixed;right:26px;bottom:26px;z-index:9;max-width:300px;padding:14px 18px 16px;background:var(--pane);border:1px solid var(--ink);transform:rotate(1.5deg)}
.advice .hand{display:block;font-size:calc(17px*var(--hs));color:var(--red);margin-bottom:4px}
.advice span:last-child{font-size:17px;font-style:italic}
body.idle .advice{display:block}

@media (max-width:760px){
  .wrap{display:block}
  .side{position:static;height:auto;border-right:0;border-bottom:3px double var(--rule);padding:22px 20px 16px;gap:10px}
  .sprig{display:none}
  .side ol{grid-template-columns:repeat(2,1fr);gap:0 12px}
  .side li .gl,.side .loc{display:none}
  main,.pg-notes main{padding:26px 20px 40px;height:auto}
  .home,.nowgrid,.aboutgrid,.gb{grid-template-columns:1fr;gap:28px}
  .home .plate{grid-row:auto}
  .name{font-size:52px}.annot{margin-left:30px}
  .toc li{grid-template-columns:24px 92px 1fr}
  .entry{grid-template-columns:1fr;gap:4px}
  .obs li{grid-template-columns:52px 1fr;gap:6px 12px}
  .obs p{grid-column:1/-1}
  .fieldbox{grid-template-columns:1fr 1fr}
  .labels{grid-template-columns:1fr}
  .trail{display:block;overflow:visible;border:0}
  .col,.spines .col{position:static;width:auto;height:auto;overflow:visible}
  .list{padding-right:0}
  .pane{position:relative;border:1px solid var(--rule);margin-top:16px}
  .spines .pane .in{padding-left:24px}
  .spines .spine{display:none}
  .bed{margin:24px -20px 0}
  .stake{left:14px}
}`;
}

function shell(page, k, body, script = "") {
  const T = TYPE[k.type];
  const nav = PAGES.map((p, n) => `<li${p === page ? ' aria-current="page"' : ""}><span class="num">${ROMAN[n]}.</span>${L(p, p)}<span class="gl hand">${GLOSS[p]}</span></li>`).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page === "home" ? ME.name : TITLE[page] + " · " + ME.name}</title>${T.link}<style>${css(k)}</style></head>
<body class="pg-${page}"><div class="wrap">
<aside class="side">
  <div>${sprig()}<p class="who">${ME.name}</p><p class="who-sub hand">field notebook</p></div>
  <nav aria-label="Pages"><ol>${nav}</ol></nav>
  <p class="loc">${ME.city}, 12.97° N 77.59° E<br><span class="hand"><span data-clock>--:--</span> IST</span></p>
</aside>
<main>${body}</main></div>
<aside class="advice" aria-live="polite"><span class="hand">a note to self</span><span data-advice-slot></span></aside>
${script}<script>${BASE_JS}</script></body></html>`;
}

const head = (page, sub, hand = false) => `<header class="ph"><p class="folio hand">pl. ${ROMAN[PAGES.indexOf(page)]} · ${GLOSS[page]}</p><h1>${TITLE[page]}</h1>${sub ? `<p class="sub${hand ? " hand" : ""}">${sub}</p>` : ""}</header>`;
const plate = (src, no, cap, alt) => `<figure class="plate"><img src="${src}" alt="${alt}"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i><figcaption><span class="hand">Pl. ${no}</span><span>${cap}</span></figcaption></figure>`;

function home() {
  const st = (s) => NOTES.filter((n) => n[1] === s).length;
  const rows = [
    ["about", "Five years at CRED, and five projects in the herbarium."],
    ["now", `${NOW.items[0][1]} <span class="tab">· ${fmtDate(NOW.updated)}</span>`],
    ["blog", `Latest: <i>${POSTS[0][0]}</i>, ${POSTS[0][4]} min`],
    ["notes", `${NOTES.length} specimens: ${st("evergreen")} evergreen, ${st("budding")} budding, ${st("seedling")} seedling.`],
    ["til", code(TILS[0][2])],
    ["guestbook", `${GUESTS.length} flowers in the bed. Draw one and plant it.`],
  ];
  return `<div class="home">
  <section>
    <p class="dateline"><span class="hand">${fmtDate(TODAY, "long")}</span> <span class="tab">week ${isoWeek(TODAY.toISOString().slice(0, 10)).slice(-2)} · <span data-clock>--:--</span> IST</span></p>
    <h1 class="name">${ME.name}</h1>
    <p class="annot hand">${ARROW}${ME.role}, ${ME.city}</p>
    <p class="lede">${ME.line}</p>
  </section>
  ${plate(ART.hibiscus, "I", "Hibiscus. Company school, 19th century.", "A painted hibiscus with red flowers and green leaves")}
  <section><h2 class="sec hand">in this notebook</h2><ol class="toc">${rows.map(([p, t]) => `<li><span class="num">${ROMAN[PAGES.indexOf(p)]}.</span>${L(GLOSS[p], p)}<p>${t}</p></li>`).join("")}</ol></section>
</div>`;
}

function blog() {
  let yr = "";
  const items = POSTS.map(([t, d, date, tags, min]) => {
    const y = date.slice(0, 4), show = y !== yr; yr = y;
    return `<li class="entry"><span class="yr hand">${show ? y : ""}</span><div><time datetime="${date}">${fmtDate(date).slice(0, 6)}</time><span class="wk tab">week ${isoWeek(date).slice(-2)}</span></div>
    <div><h3><a href="#">${t}</a></h3><p>${d}</p><p class="meta"><span class="hand">${tagList(tags)}</span><span class="min tab">${min} min</span></p></div></li>`;
  }).join("");
  return head("blog", "Long entries, written up after the fieldwork. Newest first.") + `<ol class="journal">${items}</ol>`;
}

function notes(k) {
  const tags = NOTES.map(([t, g, d], i) => `<li><button class="tag${i === 0 ? " on" : ""}" data-note="${i}" data-from="-1"><b>${t}</b><span class="row"><span class="stamp s-${g}">${g}</span><time datetime="${d}">${fmtDate(d).slice(0, 6)}</time></span><span class="s-${g}">${PLANT[g]}</span></button></li>`).join("");
  const data = { notes: NOTES.map(([t, g, d, tg], i) => ({ t, g, d: fmtDate(d, "long"), tg: tagList(tg), links: LINKS[i], from: LINKS.map((l, j) => (l.includes(i) ? j : -1)).filter((j) => j >= 0) })), body: NOTE_BODY, plant: PLANT };
  return head("notes", "Click a tag to open it. Follow a trail, and the next note opens to the right.") +
    `<div class="trail ${k.trails}"><div class="col list" style="--i:0"><ul>${tags}</ul></div></div>` +
    `<script>(${trailsJS})(${JSON.stringify(data)})</script>`;
}
function trailsJS(D) {
  const trail = document.querySelector(".trail");
  const pad = (n) => String(n + 1).padStart(2, "0");
  const pane = (i, depth) => {
    const n = D.notes[i];
    const links = n.links.length
      ? `<ul>${n.links.map((j) => `<li><button class="go" data-note="${j}" data-from="${depth}">${D.notes[j].t}</button></li>`).join("")}</ul>`
      : `<p class="none hand">no trails from here yet. it is still a seedling.</p>`;
    const back = n.from.length ? `<h3 class="hand">linked from</h3><p class="back">${n.from.map((j) => D.notes[j].t).join(" · ")}</p>` : "";
    return `<article class="col pane" style="--i:${depth + 1}" data-depth="${depth}"><div class="spine"><span>${n.t}</span></div><div class="in">
      <p class="folio hand">specimen ${pad(i)} · ${n.tg}</p><h2>${n.t}</h2>
      <p class="st"><span class="s-${n.g}">${D.plant[n.g]}</span><span class="stamp s-${n.g}">${n.g}</span><span>tended <time>${n.d}</time></span></p>
      <p class="body">${D.body}</p><h3 class="hand">trails from here</h3>${links}${back}</div>
      <button class="x" data-close="${depth}" aria-label="Close ${n.t}">&times;</button></article>`;
  };
  // A link is "on" when the pane right after its own pane shows the note it points to.
  const mark = () => trail.querySelectorAll("[data-note]").forEach((b) => {
    const next = trail.querySelector(`.pane[data-depth="${+b.dataset.from + 1}"]`);
    b.classList.toggle("on", !!next && next.dataset.note === b.dataset.note);
  });
  const cut = (from) => trail.querySelectorAll(".pane").forEach((p) => +p.dataset.depth > from && p.remove());
  const open = (i, from) => {
    cut(from);
    trail.insertAdjacentHTML("beforeend", pane(i, from + 1));
    trail.lastElementChild.dataset.note = i;
    mark();
    trail.scrollLeft = trail.scrollWidth;
  };
  trail.addEventListener("click", (e) => {
    const b = e.target.closest("[data-note]");
    if (b) return open(+b.dataset.note, +b.dataset.from);
    const x = e.target.closest("[data-close]");
    if (x) { cut(+x.dataset.close - 1); mark(); }
  });
  open(0, -1);
}

function til() {
  const items = TILS.map(([d, t, s], i) => `<li><span class="no">obs. ${String(TILS.length - i).padStart(2, "0")}</span><time datetime="${d}">${fmtDate(d).slice(0, 6)}</time><span class="topic hand">${t}</span><p>${code(s)}</p></li>`).join("");
  return head("til", "Small things I saw today and wrote down before they got away.") + `<ol class="obs">${items}</ol>`;
}

function now() {
  const changes = NOW.changed.map(([m, s]) => `<li class="${m === "+" ? "add" : "out"}"><span class="m">${m === "+" ? "+" : "&minus;"}</span><span>${s}</span></li>`).join("");
  return head("now") + `<div class="nowgrid"><section>
    <div class="fieldbox"><div><small>Date</small><span class="hand">${fmtDate(NOW.updated, "long")}</span></div><div><small>Week</small><span class="hand">${isoWeek(NOW.updated).slice(-2)}</span></div><div><small>Locality</small><span class="hand">${ME.city}</span></div><div><small>Now</small><span class="hand"><span data-clock>--:--</span> IST</span></div></div>
    <dl class="cond">${NOW.items.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></section>
    <section><h2 class="sec hand">since the last entry</h2><ul class="changes">${changes}</ul><p class="aside-note hand">updated ${fmtDate(NOW.updated, "relative")}</p></section></div>`;
}

function about() {
  const hab = WORK.map(([a, b, r, w, t]) => `<li><span class="yrs tab">${a}–${b}</span><div><b>${r}</b>, ${w}<p>${t}</p></div></li>`).join("");
  const labels = PROJECTS.map(([t, y, st, s, line], i) => `<article class="label"><header><span>Herbarium of S. Rithwik</span><span class="tab">No. ${String(i + 1).padStart(2, "0")}</span></header>
    <dl><dt>Name</dt><dd class="hand">${t}<span class="stamp ${s === "live" ? "s-evergreen" : s === "building" ? "s-budding" : "s-seedling"}">${s}</span></dd><dt>Year</dt><dd class="tab">${y}</dd><dt>Stack</dt><dd>${st.join(", ")}</dd><dt>Note</dt><dd>${line}</dd></dl></article>`).join("");
  return head("about") + `<div class="aboutgrid"><section><p class="lede">${ME.role}, in ${ME.city}. ${ME.line}</p>
    <h2 class="sec hand">habitat</h2><ol class="hab">${hab}</ol></section>
    ${plate(ART.coromandel, "II", "Plants of the coast of Coromandel, plate 37.", "A botanical engraving of a flowering plant")}
    <section class="labels" aria-label="Projects"><h2 class="sec hand" style="grid-column:1/-1;margin:0">collected specimens</h2>${labels}</section></div>`;
}

const SLOTS = [17, 31, 46, 61, 77];
const MORE = [24, 39, 53, 69, 85, 93, 12, 35, 57, 73, 89, 20];
function guestbook(k) {
  const P = PAL[k.palette];
  const flowers = GUESTS.map(([n, m, d, s], i) => {
    const r = rng(i * 31 + 5); r();
    const H = Math.round(130 + r() * 80), dx = Math.round((r() - 0.5) * 16);
    return `<button class="fl${SLOTS[i] > 70 ? " r" : ""}" style="left:${SLOTS[i]}%" aria-label="Flower planted by ${n}">${flowerSVG(H, dx, headSVG(i + 1, P), P.ink, P.green)}<span class="ftag"><b>${n}</b>${m}<time datetime="${d}">${fmtDate(d, "long")}${s ? " · " + s : ""}</time></span></button>`;
  }).join("");
  const reg = GUESTS.map(([n, m, d]) => `<li><span class="hand">${n}</span><span>${m}</span><time datetime="${d}">${fmtDate(d).slice(0, 6)}</time></li>`).join("");
  const pens = [P.petals[0], P.petals[1], P.petals[2], P.ink];
  const body = head("guestbook", "Draw a flower on the pad, sign it, and plant it in the bed. Hover a flower to read who planted it.") + `<div class="gb">
  <div><div class="pad"><canvas id="pad" width="400" height="400" aria-label="Drawing pad for your flower"></canvas></div>
    <div class="pens">${pens.map((c, i) => `<button class="pen" style="background:${c}" data-pen="${c}" aria-pressed="${i === 0}" aria-label="Pen colour ${i + 1}"></button>`).join("")}<button class="clr" type="button" id="clr">clear</button></div></div>
  <form id="f"><label>Your name<input name="n" maxlength="24" autocomplete="off"></label><label>A short note<input name="m" maxlength="80" autocomplete="off"></label><button class="plantit">Plant it</button><p class="msg hand" id="msg" aria-live="polite"></p></form>
  <section><h2 class="sec hand">visitors' register</h2><ol class="reg" id="reg">${reg}</ol></section></div>
  <div class="bed" id="bed"><div class="stake"><div>bed no. 1, sown by visitors</div><i></i></div>${flowers}
  <div class="soil"><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path d="M0 10V6l4-2 5 1 6-3 7 2 5-1 8 2 6-3 7 1 6 2 5-2 8 1 7-2 6 3 5-1 7 2 8-3v8z"/></svg></div></div>`;
  const data = { slots: MORE, ink: P.ink, leaf: P.green, today: fmtDate(TODAY, "long"), short: fmtDate(TODAY).slice(0, 6) };
  return shell("guestbook", k, body, `<script>const flowerSVG=${flowerSVG};(${gardenJS})(${JSON.stringify(data)})</script>`);
}
function gardenJS(D) {
  const cv = document.getElementById("pad"), x = cv.getContext("2d");
  x.scale(2, 2); x.lineCap = x.lineJoin = "round"; x.lineWidth = 3;
  let col = document.querySelector(".pen").dataset.pen, down = false, inked = false, last = null;
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 200 / r.width, (e.clientY - r.top) * 200 / r.height]; };
  const seg = (a, b) => { x.strokeStyle = col; x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(b[0] + 0.01, b[1]); x.stroke(); inked = true; };
  cv.addEventListener("pointerdown", (e) => { down = true; cv.setPointerCapture(e.pointerId); last = pt(e); seg(last, last); });
  cv.addEventListener("pointermove", (e) => { if (!down) return; const p = pt(e); seg(last, p); last = p; });
  ["pointerup", "pointercancel"].forEach((t) => cv.addEventListener(t, () => (down = false)));
  document.querySelectorAll(".pen").forEach((b) => b.addEventListener("click", () => {
    col = b.dataset.pen;
    document.querySelectorAll(".pen").forEach((o) => o.setAttribute("aria-pressed", o === b));
  }));
  const clear = () => { x.clearRect(0, 0, 200, 200); inked = false; };
  document.getElementById("clr").addEventListener("click", clear);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  document.getElementById("f").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("msg");
    if (!inked) { msg.textContent = "draw a flower on the pad first"; return; }
    const f = e.target, n = esc(f.n.value.trim() || "a visitor"), m = esc(f.m.value.trim() || "planted something");
    const left = D.slots.length ? D.slots.shift() : 3 + Math.random() * 92;
    const H = Math.round(140 + Math.random() * 70), dx = Math.round((Math.random() - 0.5) * 14);
    const img = `<image href="${cv.toDataURL()}" x="-32" y="-32" width="64" height="64"/>`;
    document.getElementById("bed").insertAdjacentHTML("beforeend", `<button class="fl${left > 70 ? " r" : ""}" style="left:${left}%" aria-label="Flower planted by ${n}">${flowerSVG(H, dx, img, D.ink, D.leaf)}<span class="ftag"><b>${n}</b>${m}<time>${D.today}</time></span></button>`);
    document.getElementById("reg").insertAdjacentHTML("afterbegin", `<li><span class="hand">${n}</span><span>${m}</span><time>${D.short}</time></li>`);
    msg.textContent = "planted. it is in the bed below.";
    f.reset(); clear();
  });
}

export default {
  id: "garden",
  name: "Field notebook",
  pitch: "A naturalist's notebook on graph paper: botanical plates, handwritten labels, notes as specimen tags you follow as trails, and a guestbook where visitors plant flowers they drew.",
  refs: ["https://rthwrms.com/garden", "https://iamrob.in/garden", "https://reading.pieterma.es/trails", "https://notes.andymatuschak.org", "https://rewildyourself.com"],
  fonts: ["Alegreya", "Reenie Beanie", "Vollkorn", "Kalam"],
  knobs: {
    palette: ["cream", "sage"],
    type: ["alegreya+reenie", "vollkorn+kalam"],
    trails: ["spines", "columns"],
  },
  render(page, k) {
    switch (page) {
      case "home": return shell(page, k, home());
      case "about": return shell(page, k, about());
      case "now": return shell(page, k, now());
      case "blog": return shell(page, k, blog());
      case "notes": return shell(page, k, notes(k));
      case "til": return shell(page, k, til());
      case "guestbook": return guestbook(k);
    }
  },
};
