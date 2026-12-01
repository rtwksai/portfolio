// Shared sample content for every design direction, so a pair differs in design, never in copy.
export const TODAY = new Date("2026-11-11");
export const PAGES = ["home", "about", "now", "blog", "notes", "til", "guestbook"];
export const NAV = PAGES;

export const ME = {
  name: "Sai Rithwik", short: "rithwik", handle: "rtwksai", city: "Bengaluru",
  role: "Backend engineer at CRED",
  line: "I build payment systems that move money later: mandates, schedules, and retries. I write about clocks, containers, and the things that fail between a promise to pay and the debit.",
  email: "hi@rtwksai.com",
};

// [title, description, date, tags, minutes]
export const POSTS = [
  ["Causality and clocks in a dynamic distributed setting", "Lamport and vector clocks break when actors come and go. Interval tree clocks do not.", "2026-10-02", ["distributed-systems", "clocks"], 14],
  ["What a mandate promises", "A mandate is a promise to move money later. Everything interesting happens before the debit.", "2026-06-18", ["payments"], 9],
  ["Unpacking containers", "Build a container from namespaces, cgroups, and chroot before you reach for Docker.", "2025-12-07", ["linux", "containers"], 21],
  ["Retries are a load test you did not schedule", "Backoff, jitter, and the friends you DoS without it.", "2025-08-30", ["reliability"], 7],
  ["Reading a circuit breaker's mind", "Why a 4xx must never trip the breaker, and how resilience4j lies to you.", "2025-03-11", ["java", "reliability"], 11],
  ["Notes from a forensics CTF", "Three images, one deleted partition, and a very patient hex editor.", "2024-11-21", ["forensics"], 16],
];
// [title, growth, updated, tags, links to other notes]
export const NOTES = [
  ["Interval tree clocks", "evergreen", "2026-10-30", ["clocks"], 3],
  ["Idempotency keys", "budding", "2026-10-12", ["payments", "apis"], 5],
  ["Backoff with jitter", "evergreen", "2026-09-28", ["reliability"], 4],
  ["Reading list: distributed systems", "seedling", "2026-11-04", ["reading"], 1],
  ["Why cgroups v2", "budding", "2026-08-15", ["linux"], 2],
  ["Bengaluru filter coffee ratios", "seedling", "2026-11-09", ["life"], 0],
];
export const NOTE_BODY = "An interval tree clock gives each actor a slice of the interval [0, 1). To fork, an actor splits its slice in two. To join, two actors merge their slices. So the clock grows and shrinks with the system, and no central registry of ids is necessary.";
// [date, topic, text with `code`]
export const TILS = [
  ["2026-11-10", "postgres", "`SELECT ... FOR UPDATE SKIP LOCKED` turns a table into a work queue."],
  ["2026-11-06", "css", "`text-wrap: pretty` fixes orphans without a single &amp;nbsp;."],
  ["2026-11-02", "git", "`git worktree add` beats stashing when you switch context."],
  ["2026-10-27", "kafka", "A poison pill blocks its whole partition, not only itself."],
  ["2026-10-21", "java", "`@TimeLimiter` wraps exceptions in `CompletionException`. Unwrap first."],
  ["2026-10-15", "life", "Idli batter ferments faster near the fridge's warm back."],
];
// [from, to, role, where, what]
export const WORK = [
  ["2021", "now", "Backend engineer", "CRED", "Automated payments: mandates, scheduling, retries."],
  ["2020", "2021", "Intern", "Research lab", "Vaccine surveillance models. Covintel."],
  ["2018", "2022", "B.Tech, CS", "University", "Verilog MIPS processor, CTFs, too many hackathons."],
];
// [title, year, stack, status, one line]
export const PROJECTS = [
  ["alert-hub", 2026, ["Go", "VictoriaMetrics"], "building", "A generator and web UI for alert rules, so alerting stops being copied YAML."],
  ["rtwksai.com", 2026, ["Astro", "Workers", "D1"], "live", "This site. A guestbook you can draw on."],
  ["CovIntel", 2021, ["Python", "ML"], "archived", "Vaccine surveillance: predicts new cases and the time to herd immunity."],
  ["MIPS processor", 2020, ["Verilog"], "archived", "A 32-bit non-pipelined MIPS simulator. New operations drop in without datapath changes."],
  ["Codeforces notifier", 2021, ["Python"], "archived", "A Discord bot that tells you about the next contest."],
];
// [label, value]
export const NOW = {
  updated: "2026-11-04",
  items: [
    ["work", "Retry budgets for mandate debits. Many spreadsheets."],
    ["building", "alert-hub, a UI for alert rules."],
    ["reading", "Four Thousand Weeks, slowly, on the metro."],
    ["listening", "Prateek Kuhad, on loop."],
    ["learning", "Kafka internals: how a partition really fails."],
    ["drinking", "Filter coffee, 1:2.5."],
  ],
  changed: [["-", "reading: Designing Data-Intensive Applications"], ["+", "reading: Four Thousand Weeks"], ["-", "building: a container runtime"], ["+", "building: alert-hub"]],
};
// [name, message, date, site]
export const GUESTS = [
  ["mira", "found you through the monospace web list. the clocks post was lovely", "2026-11-08", "mira.page"],
  ["tejas", "hi from pune! the guestbook is the best page", "2026-11-03", ""],
  ["anon", "your retries post saved my on-call week", "2026-10-29", ""],
  ["k", "drew you a cat. it has three legs, by choice", "2026-10-20", "k.neocities.org"],
  ["ishaan", "bookmarked. waiting for the forensics part two", "2026-10-11", ""],
];
export const ADVICE = [
  "Go outside. The page will still be here.",
  "The bug is in the part you were sure about.",
  "Write it down before you understand it, not after.",
  "A retry without a backoff is a denial-of-service attack on your friends.",
  "Delete it. You can always get it back from git.",
  "Drink some water.",
  "The clock on the other machine is wrong. Plan accordingly.",
];

// Public-domain art. Wikimedia hot-links are fine for mockups; the real site self-hosts what wins.
const WM = (p) => `https://upload.wikimedia.org/wikipedia/commons/${p}`;
export const ART = {
  gour: WM("2/28/Ruins_at_the_Antient_City_of_Gour_formerly_on_the_Banks_of_the_River_Ganges%3B_an_aquatint_by_Thomas_Daniell%2C_1795.jpg"),
  ganges: WM("thumb/d/dc/William_Daniell_-_The_Banks_of_the_Ganges_-_Google_Art_Project.jpg/1920px-William_Daniell_-_The_Banks_of_the_Ganges_-_Google_Art_Project.jpg"),
  manickpur: WM("8/82/William_Daniell_-_Manickpur_on_the_Ganges_-_B1975.4.1989_-_Yale_Center_for_British_Art.jpg"),
  benares: WM("1/1c/Sreedhur_Moonshee%27s_Ghat_and_Rana_Muhul_Benares_by_James_Prinsep_1832.jpg"),
  hibiscus: WM("thumb/5/57/Hibiscus._Company_school%2C_19th_cent._BKB_3%28I%29_12045.JPG/1280px-Hibiscus._Company_school%2C_19th_cent._BKB_3%28I%29_12045.JPG"),
  coromandel: WM("thumb/9/9a/Plants_of_the_coast_of_Coromandel_%28Plate_37%29_BHL280130.jpg/1920px-Plants_of_the_coast_of_Coromandel_%28Plate_37%29_BHL280130.jpg"),
  chameleon: WM("a/a3/Ustad_Mansur_Chameleon.jpg"),
};
export const LOCAL_FACES = `
@font-face{font-family:"Basteleur";src:url(/fonts/Basteleur-Bold.woff2) format("woff2");font-weight:700}
@font-face{font-family:"Sligoil";src:url(/fonts/SligoilVF.woff2) format("woff2-variations");font-weight:90 120}
@font-face{font-family:"Departure Mono";src:url(/fonts/DepartureMono-Regular.woff2) format("woff2")}
@font-face{font-family:"jgs7";src:url(/fonts/jgs7.woff2) format("woff2")}`;
export const gfont = (...families) => `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => "family=" + f).join("&")}&display=swap">`;
export const fontshare = (...slugs) => `<link rel="stylesheet" href="https://api.fontshare.com/v2/css?${slugs.map((s) => "f[]=" + s).join("&")}&display=swap">`;

export function fmtDate(iso, style = "short") {
  const d = new Date(iso);
  const M = d.toLocaleString("en", { month: "short", timeZone: "UTC" });
  const day = d.getUTCDate();
  switch (style) {
    case "iso": return iso;
    case "short": return `${M} ${String(day).padStart(2, "0")} ${d.getUTCFullYear()}`;
    case "long": return d.toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
    case "dmy": return `${String(day).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
    case "relative": {
      const days = Math.round((TODAY - d) / 864e5);
      if (days < 1) return "today";
      if (days < 14) return `${days} days ago`;
      if (days < 60) return `${Math.round(days / 7)} weeks ago`;
      if (days < 730) return `${Math.round(days / 30)} months ago`;
      return `${Math.round(days / 365)} years ago`;
    }
  }
}
export const isoWeek = (iso) => {
  const d = new Date(iso);
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  const y = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  return `${t.getUTCFullYear()}-W${String(Math.ceil(((t - y) / 864e5 + 1) / 7)).padStart(2, "0")}`;
};
export const code = (s) => s.replace(/`([^`]+)`/g, "<code>$1</code>");
// A link to another page of the mockup. BASE_JS turns the click into a page change in the chooser.
export const L = (label, p = label, attrs = "") => `<a href="#" data-p="${p}"${attrs ? " " + attrs : ""}>${label}</a>`;
export const rng = (seed) => () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);

// Put `<script>${BASE_JS}</script>` at the end of every document.
// - Nav: clicks on a[data-p] change the page in the chooser; other links do nothing.
// - Idle: after 8 s with no input, <body> gets class "idle" and data-advice holds one ADVICE line.
//   (The real site waits 60 s.) Style your advice element from body.idle; fill it from data-advice.
export const BASE_JS = `
document.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();if(a.dataset.p)parent.postMessage({taste:"page",page:a.dataset.p},"*")});
(()=>{const A=${JSON.stringify(ADVICE)};let t;const arm=()=>{clearTimeout(t);document.body.classList.remove("idle");t=setTimeout(()=>{document.body.dataset.advice=A[(Math.random()*A.length)|0];document.querySelectorAll("[data-advice-slot]").forEach(n=>n.textContent=document.body.dataset.advice);document.body.classList.add("idle")},8000)};["pointermove","keydown","scroll","pointerdown"].forEach(ev=>addEventListener(ev,arm,{passive:true}));arm()})();
const ck=document.querySelectorAll("[data-clock]");if(ck.length){const t=()=>ck.forEach(n=>n.textContent=new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit"}));t();setInterval(t,3e4)}
`;
