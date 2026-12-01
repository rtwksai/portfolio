import { ME, POSTS, NOTES, NOTE_BODY, TILS, WORK, PROJECTS, NOW, GUESTS, BASE_JS, L, fmtDate, code, gfont, LOCAL_FACES } from "../content.js";

// Pixel art from a grid of characters. Each character is a key in `pal`; "." is transparent.
// Runs of one colour merge into one rect, so a sprite stays a few dozen elements.
const pix = (rows, pal, s = 1, attrs = "") => {
  const w = Math.max(...rows.map((r) => r.length));
  let out = "";
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; ) {
      const c = row[x];
      let n = 1;
      while (row[x + n] === c) n++;
      if (pal[c]) out += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${pal[c]}"/>`;
      x += n;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${rows.length}" width="${w * s}" height="${rows.length * s}" shape-rendering="crispEdges"${attrs ? " " + attrs : ""}>${out}</svg>`;
};
const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

const K = { k: "#111", w: "#fff", l: "#dcdcdc", g: "#9a9a9a", d: "#555" };
const C = { ...K, a: "#58a55c", o: "#f08a24", b: "#bfe3f2", u: "#4a8fd9", p: "#f27fb2", y: "#f5d33b", e: "#4c9a3f", n: "#8a5a2b", s: "#e6d6a8", r: "#d9534f" };

const ARROW = [
  "k..........",
  "kk.........",
  "kwk........",
  "kwwk.......",
  "kwwwk......",
  "kwwwwk.....",
  "kwwwwwk....",
  "kwwwwwwk...",
  "kwwwwwwwk..",
  "kwwwwwwwwk.",
  "kwwwwwkkkkk",
  "kwwkwwk....",
  "kwk.kwwk...",
  "kk..kwwk...",
  "k....kwwk..",
  ".....kwwk..",
  "......kk...",
];
const HAND = [
  "....kk..........",
  "...kwwk.........",
  "...kwwk.........",
  "...kwwk.........",
  "...kwwkkk.......",
  "...kwwkwwkkk....",
  "...kwwkwwkwwkk..",
  "kk.kwwkwwkwwkwk.",
  "kwkkwwwwwwwwkwk.",
  "kwwkwwwwwwwwwwk.",
  ".kwkwwwwwwwwwwk.",
  "..kwwwwwwwwwwwk.",
  "..kwwwwwwwwwwk..",
  "...kwwwwwwwwwk..",
  "....kwwwwwwwk...",
  "....kkkkkkkkk...",
];

const ICONS = {
  home: [
    "................",
    "................",
    "................",
    "kkkkkkkkkkkkkkkk",
    "kwwwwwwwwwwwwwgk",
    "kwllllllllllllgk",
    "kwllllllllllllgk",
    "kwllllllllllllgk",
    "kwllllllllllllgk",
    "kwlgggggggllalgk",
    "kwllllllllllllgk",
    "kggggggggggggggk",
    "kkkkkkkkkkkkkkkk",
    ".kk..........kk.",
    "................",
    "................",
  ],
  about: [
    "..kkkkkkkkk.....",
    "..kwwwwwwwkk....",
    "..kwwwwwwwkwk...",
    "..kwwwwwwwkkkk..",
    "..kwwwwkkkwwwk..",
    "..kwwwkoookwwk..",
    "..kwwwkookkwwk..",
    "..kwwwkoookwwk..",
    "..kwwwwkkkwwwk..",
    "..kwwkkuuukkwk..",
    "..kwkuuuuuuukk..",
    "..kwkuuuuuuukk..",
    "..kwwwwwwwwwwk..",
    "..kwggggggggwk..",
    "..kwwwwwwwwwwk..",
    "..kkkkkkkkkkkk..",
  ],
  now: [
    "................",
    ".kk...kkkk...kk.",
    "kddkkkwwwwkkkddk",
    "kddkwwwwkwwwkddk",
    ".kkwwwwwkwwwwkk.",
    "..kwwwwwkwwwwk..",
    ".kwwwwwwkwwwwwk.",
    ".kwwwwwwkkkkwwk.",
    ".kwwwwwwwwwwwwk.",
    ".kwwwwwwwwwwwwk.",
    "..kwwwwwwwwwwk..",
    "..kwwwwwwwwwwk..",
    "...kkwwwwwwkk...",
    "....kkkkkkkk....",
    "...kk......kk...",
    "................",
  ],
  blog: [
    "..kkkkkkkkk.....",
    "..kwwwwwwwkk....",
    "..kwggggwwkwk...",
    "..kwwwwwwwkkkk..",
    "..kwggggggwwwk..",
    "..kwwwwwwwwwwk..",
    "..kwggggggggwk..",
    "..kwwwwwwwwwwk..",
    "..kwggggggggwk..",
    "..kwwwwwwwwwwk..",
    "..kwgggggwwwwk..",
    "..kwwwwwwwwwwk..",
    "..kwggggggggwk..",
    "..kwwwwwwwwwwk..",
    "..kkkkkkkkkkkk..",
    "................",
  ],
  notes: [
    "................",
    ".......kk.......",
    "......keek......",
    "..kk..keek..kk..",
    ".keek..kk..keek.",
    ".keeek.kk.keeek.",
    "..keeekkkkeeek..",
    "...kkkk.kkkkk...",
    ".......kk.......",
    "..kkkkkkkkkkkk..",
    "..knnnnnnnnnnk..",
    "...knnnnnnnnk...",
    "...knnnnnnnnk...",
    "....knnnnnnk....",
    "....kkkkkkkk....",
    "................",
  ],
  til: [
    ".....kkkkk......",
    "....kyyyyyk.....",
    "...kyywyyyyk....",
    "..kyywyyyyyyk...",
    "..kyywyyyyyyk...",
    "..kyyyyyyyyyk...",
    "..kyyyyyyyyyk...",
    "...kyyyyyyyk....",
    "....kyyyyyk.....",
    ".....kkkkk......",
    ".....klllk......",
    ".....kgggk......",
    ".....klllk......",
    "......kkk.......",
    "................",
    "................",
  ],
  guestbook: [
    "................",
    "...kkkkkkkkkk...",
    "....kwwwwwwk....",
    "..kkbbbbbbbbkk..",
    ".kbbbbbbbbbbbbk.",
    "kbbbbbbbbbbbbbbk",
    "kbbokbbboookbbbk",
    "kbbookbookwokbbk",
    "kbbbokbooooobbbk",
    "kbbbbbbbbbbbbbbk",
    "kbbbbbbbbbbbbbbk",
    ".kbsssssssssssk.",
    "..kkssssssssk...",
    "....kkkkkkkk....",
    "................",
    "................",
  ],
};
const ICON_LABEL = { home: "rithwik HD", about: "about", now: "now", blog: "blog", notes: "notes", til: "til", guestbook: "guestbook" };

const HAPPY = [
  ".kkkkkkkkkkkk.",
  "kllllllllllllk",
  "klkkkkkkkkkklk",
  "klkwwwwwwwwklk",
  "klkwwkwwkwwklk",
  "klkwwkwwkwwklk",
  "klkwwwwkwwwklk",
  "klkwwwkkwwwklk",
  "klkwkwwwwkwklk",
  "klkwwkkkkwwklk",
  "klkwwwwwwwwklk",
  "klkkkkkkkkkklk",
  "kllllllllllllk",
  "kllgglllllllk.",
  "kllllllllllllk",
  "kkkkkkkkkkkkkk",
  ".kllllllllllk.",
  ".kkkkkkkkkkkk.",
];
const CUP = [
  "..k.k...",
  ".k.k....",
  "........",
  "kkkkkkk.",
  "kwwwwwkk",
  "kwwwwwk.k",
  "kwwwwwkk",
  ".kwwwk..",
  "kkkkkkkk",
];
const TAPE = [
  "kkkkkkkkkkkkkkkk",
  "klllllllllllllgk",
  "klkkkkkkkkkkklgk",
  "klkwwwwwwwwwklgk",
  "klkwkkwwwkkwklgk",
  "klkwkkwwwkkwklgk",
  "klkwwwwwwwwwklgk",
  "klkkkkkkkkkkklgk",
  "kllggllllggllggk",
  "kkkkkkkkkkkkkkkk",
];
const STAGE = {
  seedling: ["..........", "..kk..kk..", ".keek.keek", ".keeekkeek", "..kkkeekk.", "....kek...", "....kek...", "..kkkkkkk.", ".knnnnnnnk", "..kkkkkkk."],
  budding: ["....kkk...", "...kpppk..", "...kpppk..", "..k.kek.k.", ".keekekeek", "..keeekek.", "....kek...", "..kkkkkkk.", ".knnnnnnnk", "..kkkkkkk."],
  evergreen: ["....kk....", "...keek...", "..keeeek..", "...keek...", "..keeeek..", ".keeeeeek.", "..keeeek..", ".keeeeeek.", "kkkkkkkkkk", "....nn...."],
};

// Guests' creatures. Each faces right, as the pad asks.
const CREATURES = [
  ["......kkkkk.....", "k...kkoooookk...", "kk.kooooooooook.", "kokoooooooookwok", "kooooooooooookkk", "kokoooooooooook.", "kk.kooooooooook.", "k...kkoooookk...", "......kkkkk....."],
  ["...kkkk...", "k.kuuuukk.", "kkuuuuuwkk", "kkuuuuuuuk", "k.kuuuukk.", "...kkkk..."],
  ["...kkkkkk...", ".kkppppppkk.", "kpppwkppwkpk", "kppppppppppk", "kkkkkkkkkkkk", ".k.k.k.k.k..", "k..k..k.k...", ".k.k.k..k...", "k...k...k..."],
  ["..........k..k..", "..........kkkk..", "k.........kgkgk.", "kk.kkkkkkkkggggk", ".kggggggggggggk.", "..kgggggggggggk.", "..kggggggggggk..", "..kgk..kgk.kgk..", "..kk...kk..kk..."],
  ["...k..k..k...", "....kkkkk....", ".kkyyyyyyykk.", "..kyyyyykwyk.", "kkyyyyyyyyyyk", "..kyyyyyyyyk.", ".kkyyyyyyykk.", "....kkkkk....", "...k..k..k..."],
];
const SEAWEED = ["..k..", ".kek.", ".kek.", "kek..", "kek..", ".kek.", ".kek.", "..kek", "..kek", ".kek.", ".kek.", "kek.."];

const PALETTES = {
  sage: { wall: "#a3b8a5", pat: "#93ab97", hi: "#cfe3c8", acc: "#2e5e3a", tile: ["........", "..x.....", ".x.x....", "..x.....", "........", "......x.", ".....x.x", "......x."] },
  blueberry: { wall: "#8f99cc", pat: "#828cc2", hi: "#ccccff", acc: "#2d3a8c", tile: ["x.......", "........", "........", "........", "....x...", "........", "........", "........"] },
  clay: { wall: "#cba690", pat: "#bf9a84", hi: "#f3d6c4", acc: "#8a3415", tile: ["x.......", ".x.....x", "..x...x.", "...x.x..", "....x...", "........", "........", "........"] },
};
const TYPES = {
  "pixelify+atkinson": {
    links: gfont("Pixelify+Sans:wght@400..700", "Atkinson+Hyperlegible+Next:ital,wght@0,200..800;1,200..800"),
    ui: '"Pixelify Sans", monospace', tx: '"Atkinson Hyperlegible Next", system-ui, sans-serif', mono: '"Departure Mono", monospace',
    h1: "54px", body: "16px", lede: "19px", uiw: 500,
  },
  "departure+sometype": {
    links: gfont("Sometype+Mono:ital,wght@0,400..700;1,400..700"),
    ui: '"Departure Mono", monospace', tx: '"Sometype Mono", monospace', mono: '"Departure Mono", monospace',
    h1: "44px", body: "15px", lede: "17px", uiw: 400,
  },
};

const css = (k) => {
  const P = PALETTES[k.palette], T = TYPES[k.type];
  const tile = pix(P.tile, { x: P.pat }, 3);
  return `${LOCAL_FACES}
*{box-sizing:border-box}
:root{--wall:${P.wall};--hi:${P.hi};--acc:${P.acc};--ui:${T.ui};--tx:${T.tx};--mono:${T.mono};--plat:#dddddd}
html,body{margin:0;height:100%}
body{background:var(--wall) ${uri(tile)};color:#111;font:${T.body}/1.55 var(--tx);cursor:${uri(pix(ARROW, K, 2))} 0 0,default;overflow:hidden;-webkit-font-smoothing:antialiased}
a,button,.fish,.sw,canvas,label.pick{cursor:${uri(pix(HAND, K, 2))} 8 0,pointer}
a{color:var(--acc);text-decoration:underline;text-underline-offset:2px;text-decoration-thickness:1px}
a:hover{background:var(--hi)}
code{font:.92em var(--mono);background:#efefef;padding:0 .25em;border:1px solid #d4d4d4}
h1,h2,h3{text-wrap:balance;margin:0}
p{text-wrap:pretty}

.menubar{position:fixed;inset:0 0 auto 0;height:22px;background:#e8e8e8;border-bottom:1px solid #111;display:flex;align-items:center;gap:18px;padding:0 14px;font:${T.uiw} 13px/22px var(--ui);z-index:9999}
.menubar svg{display:block}
.menubar .app{font-weight:700}
.menubar .sp{flex:1}
.menubar .ck{font-variant-numeric:tabular-nums}

.icons{position:absolute;top:36px;right:14px;width:96px;display:flex;flex-direction:column;gap:6px;margin:0;padding:0;list-style:none}
.icons a{display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px 0;text-decoration:none;color:#111}
.icons a:hover{background:none}
.icons a svg{display:block}
.icons a span{font:${T.uiw} 12px/1.2 var(--ui);background:#fff;padding:1px 4px}
.icons a:hover span{outline:1px dotted #111}
.icons a.on svg{filter:brightness(.55)}
.icons a.on span{background:#111;color:#fff}

.win{position:absolute;background:var(--plat);border:1px solid #111;box-shadow:inset 1px 1px #fff,inset -1px -1px #8a8a8a,2px 2px 0 rgba(0,0,0,.28);display:flex;flex-direction:column;min-width:200px;max-height:calc(100vh - 60px)}
.bar{height:22px;flex:none;display:flex;align-items:center;gap:6px;padding:0 6px;user-select:none;touch-action:none}
.win.active .bar{background:repeating-linear-gradient(#dddddd 0 1px,#9a9a9a 1px 2px) 0 5px/100% 12px no-repeat}
.bar .t{margin:0 auto;padding:0 8px;background:var(--plat);font:${T.uiw} 13px/22px var(--ui);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#777}
.win.active .bar .t{color:#111}
.box{flex:none;width:13px;height:13px;border:1px solid #111;background:var(--plat);box-shadow:inset 1px 1px #fff,inset -1px -1px #888;padding:0;display:block;text-decoration:none}
.box:hover{background:#bbb}
.box.shade{background:linear-gradient(#111,#111) 1px 5px/9px 1px no-repeat,var(--plat)}
.win:not(.active) .box{visibility:hidden}
.status{flex:none;font:12px/18px var(--ui);padding:0 10px 3px;display:flex;justify-content:space-between;color:#333;font-variant-numeric:tabular-nums}
.pane{flex:1;min-height:0;margin:0 5px 5px;background:#fff;border:1px solid;border-color:#7a7a7a #fff #fff #7a7a7a;outline:1px solid #111;outline-offset:-2px;overflow:auto}
.win.shaded{height:auto!important}
.win.shaded>:not(.bar){display:none}
.win.dragging{opacity:.92}
.pane::-webkit-scrollbar{width:16px}
.pane::-webkit-scrollbar-track{background:#cfcfcf;box-shadow:inset 1px 0 #888}
.pane::-webkit-scrollbar-thumb{background:var(--hi);border:1px solid #111;box-shadow:inset 1px 1px #fff,inset -1px -1px rgba(0,0,0,.25)}

.doc{padding:26px 30px 30px}
.doc p{max-width:64ch}
.label{font:${T.uiw} 12px/1 var(--ui);text-transform:uppercase;letter-spacing:.08em;color:#444;margin:28px 0 8px}
.lede{font-size:${T.lede};line-height:1.5;margin:14px 0 0}
.me{display:flex;gap:20px;align-items:flex-end}
.me h1{font:${T.uiw === 500 ? 600 : 400} ${T.h1}/1 var(--ui);letter-spacing:-.01em}
.me .role{font:${T.uiw} 15px/1.3 var(--ui);margin-top:8px;color:#333}

table.list{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
.list th{font:${T.uiw} 12px/20px var(--ui);text-align:left;font-weight:${T.uiw};background:var(--plat);border-bottom:1px solid #111;border-right:1px solid #9a9a9a;padding:0 8px;position:sticky;top:0;box-shadow:inset 1px 1px #fff;z-index:1}
.list th.sorted{background:#c4c4c4}
.list td{padding:7px 8px;border-bottom:1px solid #ececec;vertical-align:top}
.list td.sorted{background:#f4f4f4}
.list tr.sel td{background:var(--hi)}
.list td.n{white-space:nowrap;text-align:right}
.list td.d{white-space:nowrap;color:#333}
.list .ic{width:28px;padding-right:0}
.list .ic svg{display:block;margin-top:2px}
.list b{font-weight:700}
.list .sub{display:block;color:#444;font-size:.93em;margin-top:2px}
.tag{display:inline-flex;align-items:center;gap:4px;font:12px/1.2 var(--ui);color:#333;margin-right:8px;white-space:nowrap}
.tag::before{content:"";width:8px;height:8px;border:1px solid #111;background:var(--hi)}

.note{background:#fff69a;border-color:#111}
.note .bar{background:#f2e566!important}
.note .bar .t{background:none}
.note .pane{background:#fff9b8;border:0;outline:0;margin:0}
.note dl{margin:0;padding:12px 14px 14px;font-size:14px;line-height:1.4}
.note dt{font:${T.uiw} 11px/1 var(--ui);text-transform:uppercase;letter-spacing:.08em;color:#5a4f00;margin-top:10px}
.note dt:first-child{margin-top:0}
.note dd{margin:3px 0 0}
.note .more{display:block;margin-top:12px;font:${T.uiw} 13px var(--ui)}

.player .pane{display:flex;gap:14px;align-items:center;padding:12px 14px}
.player .who b{display:block;font:${T.uiw === 500 ? 600 : 400} 16px/1.2 var(--ui)}
.player .who span{font-size:13px;color:#444}
.btn{font:${T.uiw} 13px/1 var(--ui);color:#111;background:var(--plat);border:1px solid #111;border-radius:4px;padding:5px 12px;box-shadow:inset 1px 1px #fff,inset -1px -1px #8a8a8a}
.btn:hover{background:#cacaca}
.btn:active{background:#9a9a9a;box-shadow:inset 1px 1px #666}
.btn.def{outline:2px solid #111;outline-offset:1px}
.player .btn{margin-left:auto;min-width:64px}

.alert{position:absolute;left:50%;top:30%;transform:translateX(-50%);width:420px;display:none;z-index:9998}
body.idle .alert{display:flex}
.alert .in{display:flex;gap:16px;padding:16px 18px 14px;margin:0 5px 5px;border:1px solid #9a9a9a;background:var(--plat)}
.alert p{margin:0 0 12px;font-size:1.05em}
.alert .btn{float:right}

.timeline{margin:6px 0 0;padding:0;list-style:none;font-variant-numeric:tabular-nums}
.timeline li{display:grid;grid-template-columns:150px 1fr;gap:12px;align-items:center;padding:6px 0;border-bottom:1px solid #ececec}
.timeline .who{font-size:.95em;line-height:1.3}
.timeline .who b{display:block}
.timeline .track{position:relative;height:16px;border:1px solid #111;background:#f4f4f4}
.timeline .fill{position:absolute;top:0;bottom:0;background:var(--hi);border-right:1px solid #111;border-left:1px solid #111}
.timeline .what{grid-column:2;font-size:.93em;color:#333;margin-top:-4px}
.years{display:flex;justify-content:space-between;margin-left:162px;font:11px var(--ui);color:#555}

.now dl{margin:0;display:grid;grid-template-columns:110px 1fr;gap:10px 18px}
.now dt{font:${T.uiw} 13px/1.5 var(--ui);text-align:right;color:#444}
.now dd{margin:0}
.diff{font:14px/1.7 var(--mono);margin:0;padding:10px 14px;background:#f6f6f6;border:1px solid #d4d4d4}
.diff .m{color:#8a1c1c;text-decoration:line-through;text-decoration-thickness:1px}
.diff .p{color:#1d5a26}

.preview{margin:0;padding:18px 22px;border-top:1px solid #111;background:#fafafa}
.preview h3{font:${T.uiw === 500 ? 600 : 400} 18px/1.2 var(--ui)}
.preview .meta{font:12px var(--ui);color:#444;margin:4px 0 8px}
.preview p{margin:0;max-width:66ch}

.tank{position:relative;height:360px;background:#dff1f3;border-bottom:1px solid #111;overflow:hidden}
.tank .floor{position:absolute;left:0;right:0;bottom:0;height:26px;background:#e6d6a8 radial-gradient(#c9b47c 1px,transparent 1.5px) 0 0/9px 7px;border-top:1px solid #b9a26a}
.tank .weed{position:absolute;bottom:20px}
.fish{position:absolute;padding:0;border:0;background:none;display:block;line-height:0}
.fish:focus{outline:none}
.fish:focus-visible .face{outline:1px dotted #111;outline-offset:3px}
.fish .face{display:block}
.fish img{image-rendering:pixelated;display:block}
.balloon{display:none;position:absolute;bottom:calc(100% + 12px);left:0;width:230px;padding:9px 12px;background:#ffffe4;border:1px solid #111;border-radius:12px;line-height:1.35;font-size:14px;text-align:left;color:#111;z-index:3}
.balloon.below{bottom:auto;top:calc(100% + 12px)}
.balloon::after{content:"";position:absolute;left:var(--tail,24px);bottom:-7px;width:12px;height:12px;background:#ffffe4;border:1px solid #111;border-width:0 1px 1px 0;transform:translateX(-50%) rotate(45deg)}
.balloon.below::after{bottom:auto;top:-7px;border-width:1px 0 0 1px}
.balloon b{display:block;font:${T.uiw === 500 ? 600 : 400} 14px var(--ui)}
.balloon small{display:block;margin-top:4px;font:11px var(--ui);color:#555}
.fish:hover .balloon,.fish:focus .balloon{display:block}
.fish:hover,.fish:focus{z-index:4}
@keyframes swim{0%{left:12px}50%{left:calc(100% - var(--w) - 12px)}100%{left:12px}}
@keyframes face{0%,49.9%{transform:none}50%,100%{transform:scaleX(-1)}}
@media (prefers-reduced-motion:no-preference){
  .fish{animation:swim var(--dur) linear var(--del) infinite}
  .fish .face{animation:face var(--dur) linear var(--del) infinite}
  .fish:hover,.fish:hover .face,.fish:focus,.fish:focus .face{animation-play-state:paused}
}
.log td.msg{width:100%}
tr.fresh td{background:var(--hi)}

.draw .pane{padding:14px 16px 16px}
.draw p.hint{margin:0 0 10px;font-size:14px}
#pad{display:block;border:1px solid #111;background:#fff;touch-action:none;width:100%;height:auto;image-rendering:pixelated}
.tools{display:flex;gap:4px;align-items:center;margin:10px 0 14px;flex-wrap:wrap}
.sw{width:20px;height:20px;border:1px solid #111;padding:0;box-shadow:inset 1px 1px rgba(255,255,255,.5)}
.sw[aria-pressed="true"]{outline:2px solid #111;outline-offset:1px}
.sw.erase{background:#fff linear-gradient(45deg,transparent 45%,#d9534f 45% 55%,transparent 55%)}
.tools .btn{margin-left:auto}
.draw label{display:block;font:${T.uiw} 12px/1 var(--ui);margin:0 0 4px}
.draw input{width:100%;font:15px/1.3 var(--tx);padding:5px 7px;border:1px solid;border-color:#555 #fff #fff #555;outline:1px solid #111;outline-offset:-2px;margin-bottom:12px;background:#fff;color:#111}
.draw input:focus{outline:2px solid var(--acc);outline-offset:0}
.draw .row{display:flex;align-items:center;gap:10px;margin-top:4px}
.draw .msg{font:12px/1.3 var(--ui);color:#333;flex:1}

@media (max-width:760px){
  body{overflow:auto;height:auto}
  .desk{padding:30px 10px 20px}
  .icons{position:static;width:auto;display:grid;grid-template-columns:repeat(7,1fr);gap:0;margin-bottom:14px}
  .icons a span{font-size:10px;padding:1px 2px}
  .win{position:relative!important;left:auto!important;top:auto!important;width:auto!important;height:auto!important;max-height:none;margin-bottom:14px;min-width:0}
  .pane{max-height:none}
  .doc{padding:18px 16px 22px}
  .me h1{font-size:36px}
  .alert{position:fixed;width:auto;left:10px;right:10px;transform:none}
  .timeline li{grid-template-columns:1fr}
  .timeline .what{grid-column:1}
  .years{display:none}
  .now dl{grid-template-columns:1fr;gap:2px}
  .now dt{text-align:left;margin-top:10px}
  .list .hide-s{display:none}
  .menubar .city{display:none}
  .tank{height:300px}
}`;
};

const TITLES = { home: "Read Me", about: "About Sai Rithwik", now: "now — SimpleText", blog: "blog", notes: "notes", til: "til", guestbook: "Fish Tank" };

const win = (id, title, body, { x, y, w, h, cls = "", status = "", main = false } = {}) => `
<section class="win ${cls}" data-win="${id}" style="left:${x}px;top:${y}px;width:${w}px${h ? `;height:${h}px` : ""}" aria-label="${title}">
  <div class="bar">${main ? L("", "home", 'class="box" aria-label="close, go home" title="close"') : '<button class="box close" aria-label="close" title="close"></button>'}<span class="t">${title}</span><button class="box shade" aria-label="collapse" title="collapse"></button></div>
  ${status ? `<div class="status">${status}</div>` : ""}
  <div class="pane">${body}</div>
</section>`;

const stickies = () => win("note", "Stickies", `<dl>
  ${NOW.items.slice(0, 3).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}
  <dt>updated</dt><dd>${fmtDate(NOW.updated, "short")}</dd>
  ${L("all of now →", "now", 'class="more"')}
</dl>`, { x: 800, y: 64, w: 250, cls: "note" });

const player = () => {
  const [artist, how] = NOW.items.find(([a]) => a === "listening")[1].replace(/\.$/, "").split(", ");
  return win("player", "Now playing", `${pix(TAPE, C, 3, 'aria-hidden="true"')}<div class="who"><b>${artist}</b><span>${how}</span></div><button class="btn" data-play aria-pressed="true">pause</button>`, { x: 860, y: 400, w: 290, cls: "player" });
};

const alertBox = () => `<section class="win alert active" role="status" aria-live="polite"><div class="bar"><span class="t">Unsolicited advice</span></div><div class="in">${pix(HAPPY, K, 2, 'aria-hidden="true"')}<div><p data-advice-slot></p><button class="btn def">OK</button></div></div></section>`;

const latest = {
  blog: [POSTS[0][0], POSTS[0][2]],
  notes: [...NOTES].sort((a, b) => b[2].localeCompare(a[2])).map((n) => [`${n[0]} <span class="tag">${n[1]}</span>`, n[2]])[0],
  til: [code(TILS[0][2]), TILS[0][0]],
  now: [NOW.items[0][1], NOW.updated],
  guestbook: [`${GUESTS[0][0]}: “${GUESTS[0][1]}”`, GUESTS[0][2]],
  about: [`${WORK[0][2]}, ${WORK[0][3]}, since ${WORK[0][0]}`, ""],
};

const home = () => win("main", TITLES.home, `<div class="doc">
  <div class="me">${pix(HAPPY, K, 4, 'aria-hidden="true"')}<div><h1>${ME.name}</h1><div class="role">${ME.role} · ${ME.city}</div></div></div>
  <p class="lede">${ME.line}</p>
  <h2 class="label">On this disk</h2>
  <table class="list"><thead><tr><th></th><th>Name</th><th>Latest</th><th class="sorted hide-s">Modified</th></tr></thead><tbody>
  ${["blog", "notes", "til", "now", "about", "guestbook"].map((p) => `<tr><td class="ic">${pix(ICONS[p], C, 1)}</td><td>${L(p)}</td><td>${latest[p][0]}</td><td class="d sorted hide-s">${latest[p][1] ? fmtDate(latest[p][1]) : "—"}</td></tr>`).join("")}
  </tbody></table>
  <p style="margin:22px 0 0">Write to <a href="mailto:${ME.email}">${ME.email}</a>, or leave a fish in the ${L("tank", "guestbook")}.</p>
</div>`, { x: 48, y: 46, w: 690, h: 700, main: true }) + stickies() + player();

const about = () => {
  const span = [2018, 2026];
  const pc = (y) => ((y - span[0]) / (span[1] - span[0])) * 100;
  return win("main", TITLES.about, `<div class="doc">
  <div class="me">${pix(ICONS.about, C, 4, 'aria-hidden="true"')}<div><h1>${ME.name}</h1><div class="role">${ME.role} · ${ME.city}</div></div></div>
  <p class="lede">${ME.line}</p>
  <h2 class="label">Work, by year</h2>
  <ul class="timeline">${WORK.map(([a, b, role, where, what]) => {
    const to = b === "now" ? span[1] : +b;
    return `<li><div class="who"><b>${role}</b>${where}</div><div class="track" title="${a}–${b}"><div class="fill" style="left:${pc(+a)}%;width:${pc(to) - pc(+a)}%"></div></div><div class="what">${a}–${b}. ${what}</div></li>`;
  }).join("")}</ul>
  <div class="years"><span>2018</span><span>2020</span><span>2022</span><span>2024</span><span>2026</span></div>
  <h2 class="label">Projects</h2>
  <table class="list sel-rows"><thead><tr><th>Name</th><th class="sorted">Year</th><th class="hide-s">Kind</th><th>Status</th></tr></thead><tbody>
  ${PROJECTS.map(([t, y, stack, st, line]) => `<tr><td><b>${t}</b><span class="sub">${line}</span></td><td class="d sorted">${y}</td><td class="hide-s">${stack.join(", ")}</td><td class="d">${st}</td></tr>`).join("")}
  </tbody></table>
</div>`, { x: 48, y: 46, w: 690, h: 700, main: true, status: `<span>${WORK.length} jobs, ${PROJECTS.length} projects</span><span>since 2018</span>` }) + stickies() + player();
};

const now = () => win("main", TITLES.now, `<div class="doc now">
  <h1 style="font:inherit;font-family:var(--ui);font-size:28px;line-height:1.1;margin-bottom:6px">What I am doing now</h1>
  <p style="margin:0 0 22px;color:#444">Updated ${fmtDate(NOW.updated, "long")}, in ${ME.city}.</p>
  <dl>${NOW.items.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>
  <h2 class="label">Changed since last time</h2>
  <pre class="diff">${NOW.changed.map(([s, t]) => `<span class="${s === "-" ? "m" : "p"}">${s} ${t}</span>`).join("\n")}</pre>
</div>`, { x: 48, y: 46, w: 690, main: true }) + player();

const blog = () => {
  const mins = POSTS.reduce((n, p) => n + p[4], 0);
  return win("main", TITLES.blog, `<table class="list sel-rows"><thead><tr><th></th><th>Name</th><th class="sorted">Date</th><th>Size</th></tr></thead><tbody>
  ${POSTS.map(([t, d, date, tags, m]) => `<tr><td class="ic">${pix(ICONS.blog, C, 1)}</td><td><b>${t}</b><span class="sub">${d}</span><span class="sub">${tags.map((x) => `<span class="tag">${x}</span>`).join("")}</span></td><td class="d sorted">${fmtDate(date)}</td><td class="n">${m} min</td></tr>`).join("")}
  </tbody></table>`, { x: 48, y: 46, w: 690, h: 700, main: true, status: `<span>${POSTS.length} items</span><span>${mins} min of reading</span>` }) + stickies() + player();
};

const notes = () => {
  const order = ["evergreen", "budding", "seedling"];
  const rows = order.flatMap((s) => NOTES.filter((n) => n[1] === s));
  return win("main", TITLES.notes, `<table class="list sel-rows"><thead><tr><th></th><th>Name</th><th>Stage</th><th class="sorted hide-s">Updated</th><th class="hide-s">Links</th></tr></thead><tbody>
  ${rows.map(([t, s, u, tags, n], i) => `<tr${i === 0 ? ' class="sel"' : ""}><td class="ic">${pix(STAGE[s], C, 2)}</td><td><b>${t}</b><span class="sub">${tags.map((x) => `<span class="tag">${x}</span>`).join("")}</span></td><td class="d">${s}</td><td class="d sorted hide-s">${fmtDate(u)}</td><td class="n hide-s">${n}</td></tr>`).join("")}
  </tbody></table>
  <div class="preview"><h3>${NOTES[0][0]}</h3><div class="meta">${NOTES[0][1]} · updated ${fmtDate(NOTES[0][2])} · ${NOTES[0][4]} links</div><p>${NOTE_BODY}</p></div>`,
  { x: 48, y: 46, w: 690, h: 700, main: true, status: `<span>${NOTES.length} notes</span><span>${order.map((s) => `${NOTES.filter((n) => n[1] === s).length} ${s}`).join(", ")}</span>` }) + stickies() + player();
};

const til = () => win("main", TITLES.til, `<table class="list sel-rows"><thead><tr><th class="sorted">Date</th><th>Topic</th><th>Learned</th></tr></thead><tbody>
  ${TILS.map(([d, t, x]) => `<tr><td class="d sorted">${fmtDate(d)}</td><td class="d"><span class="tag">${t}</span></td><td>${code(x)}</td></tr>`).join("")}
  </tbody></table>`, { x: 48, y: 46, w: 690, main: true, status: `<span>${TILS.length} items</span><span>newest first</span>` }) + stickies() + player();

const guestbook = (k) => {
  const r = (i) => [0.9, 1.4, 0.8, 1.2, 1.6][i];
  const sprite = (rows) => `<img alt="" width="${rows[0].length * 4}" height="${rows.length * 4}" src="data:image/svg+xml,${encodeURIComponent(pix(rows, C, 1))}">`;
  const tops = [70, 150, 40, 230, 120];
  const lefts = [8, 55, 70, 25, 40];
  const fish = GUESTS.map(([name, msg, date, site], i) => {
    const rows = CREATURES[i];
    const w = rows[0].length * 4;
    return `<button class="fish" style="top:${tops[i]}px;left:${lefts[i]}%;--w:${w}px;--dur:${Math.round(260 * r(i))}s;--del:-${Math.round(260 * r(i) * (i * 0.21 + 0.05))}s" aria-label="${name}: ${msg}">
      <span class="face">${sprite(rows)}</span>
      <span class="balloon${tops[i] < 110 ? " below" : ""}"><b>${name}</b>${msg}<small>${fmtDate(date)}${site ? " · " + site : ""}</small></span></button>`;
  }).join("");
  const tank = `<div class="tank" id="tank">
    <span class="weed" style="left:9%">${pix(SEAWEED, C, 4)}</span><span class="weed" style="left:12%;bottom:14px">${pix(SEAWEED.slice(3), C, 4)}</span><span class="weed" style="left:84%">${pix(SEAWEED.slice(2), C, 4)}</span>
    ${fish}<div class="floor"></div></div>
  <table class="list log"><thead><tr><th class="sorted hide-s">Date</th><th>Name</th><th>Message</th></tr></thead><tbody id="log">
  ${GUESTS.map(([n, m, d, s]) => `<tr><td class="d sorted hide-s">${fmtDate(d)}</td><td class="d"><b>${n}</b>${s ? `<span class="sub">${s}</span>` : ""}</td><td class="msg">${m}</td></tr>`).join("")}
  </tbody></table>`;
  const pixels = k.pad === "pixels";
  const draw = `<p class="hint">Draw a creature. Face it right, please. ${pixels ? "Click or drag to fill squares." : "Drag to draw."}</p>
  <canvas id="pad" width="${pixels ? 224 : 448}" height="${pixels ? 168 : 336}" aria-label="drawing pad"></canvas>
  <div class="tools">${["#111111", "#f08a24", "#4a8fd9", "#f27fb2", "#4c9a3f", "#f5d33b"].map((c, i) => `<button type="button" class="sw" data-c="${c}" style="background:${c}" aria-label="colour ${c}" aria-pressed="${i === 0}"></button>`).join("")}<button type="button" class="sw erase" data-c="erase" aria-label="eraser" aria-pressed="false"></button><button type="button" class="btn" id="clear">Clear</button></div>
  <form id="sign" autocomplete="off">
    <label for="gname">Name</label><input id="gname" maxlength="24" placeholder="anon">
    <label for="gmsg">Message</label><input id="gmsg" maxlength="80" placeholder="say hi">
    <div class="row"><span class="msg" id="say" role="status"></span><button class="btn def" type="submit">Release</button></div>
  </form>`;
  return win("main", TITLES.guestbook, tank, { x: 48, y: 46, w: 790, h: 700, main: true, status: `<span id="count">${GUESTS.length} creatures</span><span>hover one to read it</span>` }) +
    win("draw", "New creature", draw, { x: 866, y: 64, w: 296, cls: "draw" });
};

const BODY = { home, about, now, blog, notes, til, guestbook };

// Runs in the page. Serialised with toString(), so it must not use outer variables.
function deskClient() {
  const KEY = "taste-desktop:";
  const narrow = () => matchMedia("(max-width:760px)").matches;
  const get = (k) => { try { return JSON.parse(sessionStorage.getItem(KEY + k)); } catch (e) { return null; } };
  const set = (k, v) => { try { sessionStorage.setItem(KEY + k, JSON.stringify(v)); } catch (e) { /* storage can be off */ } };
  const wins = [...document.querySelectorAll(".win:not(.alert)")];
  let z = 10;
  const focus = (w) => { wins.forEach((o) => o.classList.toggle("active", o === w)); w.style.zIndex = ++z; };
  wins.forEach((w) => {
    const id = w.dataset.win + (document.body.dataset.page === "guestbook" ? ":gb" : "");
    const p = get("pos:" + id);
    if (p && !narrow()) { w.style.left = p[0] + "px"; w.style.top = p[1] + "px"; }
    if (get("shade:" + w.dataset.win)) w.classList.add("shaded");
    w.addEventListener("pointerdown", () => focus(w));
    const bar = w.querySelector(".bar");
    const shade = () => set("shade:" + w.dataset.win, w.classList.toggle("shaded"));
    bar.addEventListener("dblclick", (e) => { if (!e.target.closest("a,button")) shade(); });
    w.querySelector(".shade").addEventListener("click", shade);
    const close = w.querySelector("button.close");
    if (close) close.addEventListener("click", () => (w.hidden = true));
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || narrow() || e.target.closest("a,button")) return;
      e.preventDefault();
      const dx = e.clientX - w.offsetLeft, dy = e.clientY - w.offsetTop;
      w.classList.add("dragging");
      const move = (ev) => {
        w.style.left = Math.max(60 - w.offsetWidth, Math.min(innerWidth - 60, ev.clientX - dx)) + "px";
        w.style.top = Math.max(22, Math.min(innerHeight - 24, ev.clientY - dy)) + "px";
      };
      const up = () => {
        removeEventListener("pointermove", move);
        removeEventListener("pointerup", up);
        w.classList.remove("dragging");
        set("pos:" + id, [w.offsetLeft, w.offsetTop]);
      };
      addEventListener("pointermove", move);
      addEventListener("pointerup", up);
    });
  });
  const main = document.querySelector('[data-win="main"]');
  if (main) focus(main);

  document.querySelectorAll(".sel-rows tbody").forEach((tb) => tb.addEventListener("click", (e) => {
    const tr = e.target.closest("tr");
    if (!tr) return;
    tb.querySelectorAll("tr.sel").forEach((o) => o.classList.remove("sel"));
    tr.classList.add("sel");
  }));
  const play = document.querySelector("[data-play]");
  if (play) play.addEventListener("click", () => {
    const on = play.getAttribute("aria-pressed") !== "true";
    play.setAttribute("aria-pressed", on);
    play.textContent = on ? "pause" : "play";
    play.parentNode.querySelector(".who span").textContent = on ? "on loop" : "paused";
  });
}

function tankClient() {
  const cv = document.getElementById("pad");
  if (!cv) return;
  const cx = cv.getContext("2d");
  const pixels = cv.width === 224;
  const COLS = 16, ROWS = 12, CELL = 14, PX = 4;
  let color = "#111111", cells = new Array(COLS * ROWS).fill(null), last = null, inked = false;
  const sws = document.querySelectorAll(".sw");
  sws.forEach((b) => b.addEventListener("click", () => { color = b.dataset.c; sws.forEach((o) => o.setAttribute("aria-pressed", o === b)); }));
  const paintGrid = () => {
    cx.clearRect(0, 0, cv.width, cv.height);
    cells.forEach((c, i) => { if (c) { cx.fillStyle = c; cx.fillRect((i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL, CELL); } });
    cx.fillStyle = "rgba(0,0,0,.12)";
    for (let x = 1; x < COLS; x++) cx.fillRect(x * CELL, 0, 1, cv.height);
    for (let y = 1; y < ROWS; y++) cx.fillRect(0, y * CELL, cv.width, 1);
  };
  if (pixels) paintGrid();
  const at = (e) => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  const paint = (e) => {
    const [x, y] = at(e);
    if (pixels) {
      // Fill every cell between the last pointer sample and this one, so a fast drag leaves no gaps.
      const c1 = [Math.floor(x / CELL), Math.floor(y / CELL)], c0 = last || c1;
      const n = Math.max(Math.abs(c1[0] - c0[0]), Math.abs(c1[1] - c0[1]), 1);
      for (let i = 0; i <= n; i++) {
        const gx = Math.round(c0[0] + (c1[0] - c0[0]) * i / n), gy = Math.round(c0[1] + (c1[1] - c0[1]) * i / n);
        if (gx >= 0 && gy >= 0 && gx < COLS && gy < ROWS) cells[gy * COLS + gx] = color === "erase" ? null : color;
      }
      last = c1;
      paintGrid();
    } else {
      cx.globalCompositeOperation = color === "erase" ? "destination-out" : "source-over";
      cx.strokeStyle = color; cx.lineWidth = color === "erase" ? 22 : 7; cx.lineCap = cx.lineJoin = "round";
      cx.beginPath(); cx.moveTo(...(last || [x, y])); cx.lineTo(x + 0.01, y); cx.stroke();
      last = [x, y];
    }
    inked = true;
  };
  let down = false;
  cv.addEventListener("pointerdown", (e) => { e.preventDefault(); down = true; last = null; paint(e); });
  addEventListener("pointermove", (e) => { if (down) paint(e); });
  addEventListener("pointerup", () => { down = false; last = null; });
  document.getElementById("clear").addEventListener("click", () => {
    cells.fill(null); inked = false;
    if (pixels) paintGrid(); else cx.clearRect(0, 0, cv.width, cv.height);
  });

  // Crop the drawing to its ink so a small creature does not carry a big empty box.
  const sprite = () => {
    const out = document.createElement("canvas"), o = out.getContext("2d");
    if (pixels) {
      const on = cells.map((c, i) => (c ? i : -1)).filter((i) => i >= 0);
      if (!on.length) return null;
      const xs = on.map((i) => i % COLS), ys = on.map((i) => Math.floor(i / COLS));
      const x0 = Math.min(...xs), y0 = Math.min(...ys);
      out.width = Math.max(...xs) - x0 + 1; out.height = Math.max(...ys) - y0 + 1;
      on.forEach((i) => { o.fillStyle = cells[i]; o.fillRect(i % COLS - x0, Math.floor(i / COLS) - y0, 1, 1); });
      return { src: out.toDataURL(), w: out.width * PX, h: out.height * PX };
    }
    const d = cx.getImageData(0, 0, cv.width, cv.height).data;
    let x0 = cv.width, y0 = cv.height, x1 = -1, y1 = -1;
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (d[(y * cv.width + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return null;
    out.width = x1 - x0 + 1; out.height = y1 - y0 + 1;
    o.drawImage(cv, -x0, -y0);
    const s = Math.min(0.5, 110 / out.width);
    return { src: out.toDataURL(), w: Math.round(out.width * s), h: Math.round(out.height * s) };
  };

  const tank = document.getElementById("tank");
  const balloonFit = (f) => {
    const b = f.querySelector(".balloon"), t = tank.getBoundingClientRect(), r = f.getBoundingClientRect();
    const left = Math.max(t.left + 8, Math.min(t.right - 238, r.left + r.width / 2 - 115)) - r.left;
    b.style.left = left + "px";
    b.style.setProperty("--tail", (r.width / 2 - left) + "px");
  };
  const wire = (f) => { f.addEventListener("pointerenter", () => balloonFit(f)); f.addEventListener("focus", () => balloonFit(f)); };
  tank.querySelectorAll(".fish").forEach(wire);

  const say = document.getElementById("say");
  document.getElementById("sign").addEventListener("submit", (e) => {
    e.preventDefault();
    const sp = inked && sprite();
    if (!sp) { say.textContent = "Draw something first."; return; }
    const name = document.getElementById("gname").value.trim() || "anon";
    const msg = document.getElementById("gmsg").value.trim() || "hello";
    const date = new Date().toLocaleDateString("en", { month: "short", day: "2-digit", year: "numeric" }).replace(",", "");
    const top = 40 + Math.round(Math.random() * Math.max(10, tank.clientHeight - 110 - sp.h));
    const f = document.createElement("button");
    f.className = "fish";
    f.setAttribute("aria-label", name + ": " + msg);
    f.style.cssText = "top:" + top + "px;left:12px;--w:" + sp.w + "px;--dur:300s;--del:0s";
    f.innerHTML = '<span class="face"><img alt=""></span><span class="balloon"><b></b><span></span><small></small></span>';
    const img = f.querySelector("img");
    img.src = sp.src; img.width = sp.w; img.height = sp.h;
    if (!pixels) img.style.imageRendering = "auto";
    const b = f.querySelector(".balloon");
    if (top < 110) b.classList.add("below");
    b.querySelector("b").textContent = name;
    b.querySelector("span").textContent = msg;
    b.querySelector("small").textContent = date + " · just now";
    tank.insertBefore(f, tank.querySelector(".floor"));
    wire(f);
    const tr = document.createElement("tr");
    tr.className = "fresh";
    tr.innerHTML = '<td class="d sorted hide-s"></td><td class="d"><b></b></td><td class="msg"></td>';
    tr.children[0].textContent = date;
    tr.children[1].firstChild.textContent = name;
    tr.children[2].textContent = msg;
    document.getElementById("log").prepend(tr);
    const n = tank.querySelectorAll(".fish").length;
    document.getElementById("count").textContent = n + " creatures";
    say.textContent = name + " is in the tank.";
    document.getElementById("clear").click();
    document.getElementById("gmsg").value = "";
  });
}

const shell = (page, k, body) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${TITLES[page]} · ${ME.handle}</title>
${TYPES[k.type].links}
<style>${css(k)}</style></head>
<body data-page="${page}">
<header class="menubar">${pix(CUP, K, 2, 'aria-label="filter coffee"')}<span class="app">${ME.short}</span><span>${page === "home" ? "Finder" : page}</span><span class="sp"></span><span class="city">${ME.city}</span><span class="ck">IST <span data-clock>--:--</span></span></header>
<div class="desk">
<nav aria-label="pages"><ul class="icons">${Object.keys(ICONS).map((p) => `<li>${L(`${pix(ICONS[p], C, 2, 'aria-hidden="true"')}<span>${ICON_LABEL[p]}</span>`, p, p === page ? 'class="on" aria-current="page"' : "")}</li>`).join("")}</ul></nav>
<main>${body}</main>
${alertBox()}
</div>
<script>(${deskClient})();(${tankClient})();</script>
<script>${BASE_JS}</script>
</body></html>`;

export default {
  id: "desktop",
  name: "Little desktop",
  pitch: "A small, homely Mac OS 9 Platinum desktop: drag the window that holds the page, read the sticky note, and leave a drawn creature in the fish tank.",
  refs: ["https://garfriend.me/", "https://dimden.dev/", "https://lazybones.neocities.org/", "https://drawafish.com/"],
  fonts: ["Pixelify Sans", "Atkinson Hyperlegible Next", "Departure Mono", "Sometype Mono"],
  knobs: {
    palette: ["sage", "blueberry", "clay"],
    type: ["pixelify+atkinson", "departure+sometype"],
    pad: ["pixels", "pen"],
  },
  render(page, k) {
    return shell(page, k, BODY[page](k));
  },
};
