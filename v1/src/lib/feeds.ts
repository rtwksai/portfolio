/* The feeds of the "off the clock" section on the desk home page: films, listening, and running.
   Each one runs at build time and never fails the build. A source that is not available gives an empty part, not made-up data.
   The mocks at /x/off/lab pass true, and get a sample when the source is not available. */

export type Film = { title: string; year: string; rating?: number; watched: string; rewatch: boolean; like: boolean; link: string; poster?: string; note: string; spoilers: boolean };
export type Song = { title: string; artist: string; art?: string };
export type Listening = { songs: Song[]; artists: string[]; sample: boolean };
/** One activity, in the shape of the Strava activity list: metres, seconds, and ISO dates. */
export type Run = { distance: number; moving_time: number; start_date: string; start_date_local: string; sport_type: string };
export type Running = ReturnType<typeof progress> & { sample: boolean };

const NO_KEYS = new Error("no keys");
const keys = (...names: string[]) => {
  const v = names.map((n) => globalThis.process?.env?.[n]);
  if (!v.every(Boolean)) throw NO_KEYS;
  return v as string[];
};

async function call(url: string, auth?: string, body?: URLSearchParams) {
  const r = await fetch(url, { method: body ? "POST" : "GET", body, headers: { "User-Agent": "personal-site-build/1.0", ...(auth && { Authorization: auth }) }, signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error(`${new URL(url).host} answered ${r.status}`);
  return r;
}
const json = (...a: Parameters<typeof call>) => call(...a).then((r) => r.json());

// One promise for each source, so that a dev reload does not fetch again.
function feed<T>(name: string, load: () => Promise<T>, none: () => T, sample: () => Promise<T>) {
  let live: Promise<T> | undefined, mock: Promise<T> | undefined;
  return (orSample = false) =>
    orSample
      ? (mock ??= load().catch(sample))
      : (live ??= load().catch((e) => {
          if (e !== NO_KEYS) console.warn(`[feeds] ${name}: ${e?.message ?? e}. the page shows this part empty.`);
          return none();
        }));
}

/* ── films: the public Letterboxd diary of the owner ── */

const ENT: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s: string) => s.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (m, e: string) => (e[0] !== "#" ? (ENT[e] ?? m) : String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1))));

function diary(xml: string): Film[] {
  const films: Film[] = [];
  for (const [, item] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const get = (t: string) => item.match(new RegExp(`<${t}>([\\s\\S]*?)</${t}>`))?.[1].trim();
    const html = get("description")?.replace(/^<!\[CDATA\[|\]\]>$/g, "") ?? "";
    const poster = html.match(/<img src="([^"]+)"/)?.[1], watched = get("letterboxd:watchedDate");
    // A list or another kind of entry has no watched date or no poster.
    if (!watched || !poster) continue;
    const paras = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => m[1].trim()).filter((p) => !p.startsWith("<img"));
    const flag = (p: string) => /^<em>this review may contain spoilers/i.test(p);
    // Letterboxd writes "Watched on <day>." when the entry has no review.
    const note = paras.filter((p) => !flag(p) && !/^Watched on \w+ \w+ \d+, \d{4}\.$/.test(p)).map((p) => decode(p.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, "")).trim());
    const rating = get("letterboxd:memberRating");
    films.push({
      title: decode(get("letterboxd:filmTitle") ?? ""),
      year: get("letterboxd:filmYear") ?? "",
      rating: rating ? +rating : undefined,
      watched,
      rewatch: get("letterboxd:rewatch") === "Yes",
      like: get("letterboxd:memberLike") === "Yes",
      link: get("link") ?? "https://letterboxd.com/rthwk/",
      poster: decode(poster),
      note: note.filter(Boolean).join("\n\n"),
      spoilers: paras.some(flag),
    });
  }
  // The feed is in the order of the log. The diary is in the order of the watch.
  return films.sort((a, b) => b.watched.localeCompare(a.watched));
}

export const films = feed(
  "letterboxd",
  async () => {
    const list = diary(await (await call("https://letterboxd.com/rthwk/rss/")).text());
    if (!list.length) throw new Error("the diary has no films");
    return list;
  },
  (): Film[] => [],
  async () => {
    const { poster } = await import("./desk");
    // sample: the three films and the notes of the desk mock, with posters from Wikipedia.
    const list = [
      { title: "Past Lives", year: "2023", watched: "2026-11-20", rewatch: true, like: true, note: "again. i have opinions about the last scene.", page: "Past_Lives_(film)" },
      { title: "Aftersun", year: "2022", watched: "2026-11-08", rewatch: false, like: false, note: "", page: "Aftersun" },
      { title: "Perfect Days", year: "2023", watched: "2026-11-01", rewatch: false, like: true, note: "row c, alone, on purpose.", page: "Perfect_Days" },
    ];
    return Promise.all(list.map(async ({ page, ...f }) => ({ ...f, link: "https://letterboxd.com/rthwk/", poster: await poster(page), spoilers: false })));
  },
);

/* ── listening: Spotify ── */

export const listening = feed(
  "spotify",
  async () => {
    const [id, secret, refresh] = keys("SPOTIFY_CLIENT_ID", "SPOTIFY_CLIENT_SECRET", "SPOTIFY_REFRESH_TOKEN");
    // https://developer.spotify.com/documentation/web-api/tutorials/refreshing-tokens
    const { access_token } = await json("https://accounts.spotify.com/api/token", `Basic ${btoa(`${id}:${secret}`)}`, new URLSearchParams({ grant_type: "refresh_token", refresh_token: refresh }));
    const auth = `Bearer ${access_token}`;
    // Scopes: user-read-recently-played and user-top-read.
    const [recent, top] = await Promise.all([
      json("https://api.spotify.com/v1/me/player/recently-played?limit=30", auth),
      json("https://api.spotify.com/v1/me/top/artists?limit=5&time_range=short_term", auth),
    ]);
    // A song on repeat shows once.
    const songs = new Map<string, Song>();
    for (const { track: t } of recent.items) songs.has(t.id) || songs.set(t.id, { title: t.name, artist: t.artists.map((a: { name: string }) => a.name).join(", "), art: t.album.images[0]?.url });
    if (!songs.size || !top.items.length) throw new Error("the account has no recent songs or no top artists");
    return { songs: [...songs.values()].slice(0, 5), artists: top.items.map((a: { name: string }) => a.name), sample: false };
  },
  (): Listening => ({ songs: [], artists: [], sample: false }),
  async () => {
    // Imported on use, so that `node src/lib/feeds.ts` runs the check at the end without Vite.
    const { cover } = await import("./desk");
    // sample: one song by each artist that the owner named. The songs and their order are placeholders.
    const list = [["namastute", "seedhe maut"], ["middle child", "j. cole"], ["kinne aaye kinne gaye", "prabh deep"], ["goosebumps", "travis scott"], ["doorman", "slowthai"]];
    const songs = await Promise.all(list.map(async ([title, artist]) => ({ title, artist, art: await cover(`${artist} ${title}`) })));
    return { songs, artists: list.map(([, a]) => a), sample: true };
  },
);

/* ── running: Strava ── */

const DAY = 864e5, WEEK = 7 * DAY;
// The local date of a run, at midnight UTC. Strava writes the local time with a Z.
const dayOf = (iso: string) => Date.parse(iso.slice(0, 10));
/** The Monday that starts the first of the last 12 weeks. */
const firstMonday = (today: string) => dayOf(today) - ((new Date(dayOf(today)).getUTCDay() + 6) % 7) * DAY - 11 * WEEK;
/** The first day of the month that is `back` months before today, at midnight UTC. */
const monthStart = (today: string, back: number) => Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1 - back, 1);
/** The runs to read: all of this year, and all of the last 12 months. The 12 weeks are inside the 12 months. */
const since = (today: string) => Math.min(Date.parse(`${today.slice(0, 4)}-01-01`), monthStart(today, 11));
const today = () => new Date().toISOString().slice(0, 10);

/** Turns a list of runs into what the page shows: the distance of each of the last 12 weeks and of each of the last 12 months, the latest run, and the totals of the year. */
export function progress(list: Run[], today: string) {
  const runs = list.filter((r) => r.distance > 0), start = firstMonday(today), year = today.slice(0, 4);
  const weeks = Array.from({ length: 12 }, (_, i) => ({ from: new Date(start + i * WEEK).toISOString().slice(0, 10), km: 0 }));
  // The last month in the list is the month of today, so its distance is not final.
  const months = Array.from({ length: 12 }, (_, i) => ({ month: new Date(monthStart(today, 11 - i)).toISOString().slice(0, 7), km: 0 }));
  const total = { runs: 0, km: 0, hours: 0 };
  let last: Run | undefined;
  for (const r of runs) {
    const w = Math.floor((dayOf(r.start_date_local) - start) / WEEK), m = months.find((x) => r.start_date_local.startsWith(x.month));
    if (w >= 0 && w < 12) weeks[w].km += r.distance / 1000;
    if (m) m.km += r.distance / 1000;
    if (r.start_date_local.startsWith(year)) total.runs++, (total.km += r.distance / 1000), (total.hours += r.moving_time / 3600);
    if (!last || r.start_date > last.start_date) last = r;
  }
  return {
    year,
    weeks: weeks.map((w) => ({ ...w, km: Math.round(w.km * 10) / 10 })),
    months: months.map((m) => ({ ...m, km: Math.round(m.km) })),
    total: { runs: total.runs, km: Math.round(total.km), hours: Math.round(total.hours) },
    // pace is in seconds for each kilometre.
    last: last && { km: Math.round(last.distance / 100) / 10, pace: Math.round(last.moving_time / (last.distance / 1000)), day: last.start_date_local.slice(0, 10) },
  };
}

async function strava(): Promise<Run[]> {
  const [id, secret, refresh] = keys("STRAVA_CLIENT_ID", "STRAVA_CLIENT_SECRET", "STRAVA_REFRESH_TOKEN");
  // https://developers.strava.com/docs/authentication/#refreshingexpiredaccesstokens
  const { access_token } = await json("https://www.strava.com/oauth/token", undefined, new URLSearchParams({ client_id: id, client_secret: secret, grant_type: "refresh_token", refresh_token: refresh }));
  const after = Math.floor(since(today()) / 1000), runs: Run[] = [];
  // ponytail: five pages of 200 hold more than a year of daily runs. Scope: activity:read.
  for (let page = 1; page <= 5; page++) {
    const list: Run[] = await json(`https://www.strava.com/api/v3/athlete/activities?after=${after}&per_page=200&page=${page}`, `Bearer ${access_token}`);
    runs.push(...list.filter((a) => a.sport_type.endsWith("Run")));
    if (list.length < 200) break;
  }
  return runs;
}

// sample: made-up runs, three a week over the last 12 months, with a few weeks short of one.
function pretend(today: string): Run[] {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, runs: Run[] = [];
  for (let t = since(today); t <= dayOf(today); t += DAY) {
    const wd = new Date(t).getUTCDay(), long = wd === 0;
    if (![0, 2, 4].includes(wd) || rnd() < 0.15) continue;
    const km = long ? 11 + rnd() * 7 : 5 + rnd() * 3.5, at = new Date(t + 6.5 * 36e5).toISOString().replace(".000", "");
    runs.push({ distance: Math.round(km * 1000), moving_time: Math.round(km * (long ? 352 : 328) + rnd() * 300), start_date: at, start_date_local: at, sport_type: "Run" });
  }
  return runs.reverse();
}

export const running = feed<Running>(
  "strava",
  async () => ({ ...progress(await strava(), today()), sample: false }),
  () => ({ ...progress([], today()), sample: false }),
  async () => ({ ...progress(pretend(today()), today()), sample: true }),
);

/** A round top for the scale of a graph, and its marks from 0: at most four marks for a month under 3000 km. */
export function scale(peak: number) {
  const step = [10, 20, 25, 40, 50, 100, 200, 250, 500].find((s) => peak <= s * 3) ?? 1000;
  const top = Math.max(1, Math.ceil(peak / step)) * step;
  return { top, marks: Array.from({ length: top / step + 1 }, (_, k) => k * step) };
}

// A check of progress() and scale(). Run it with: node src/lib/feeds.ts
if (import.meta.main) {
  const run = (day: string, km: number, min: number): Run => ({ distance: km * 1000, moving_time: min * 60, start_date: `${day}T06:00:00Z`, start_date_local: `${day}T06:00:00Z`, sport_type: "Run" });
  const p = progress([run("2026-11-30", 10, 55), run("2026-11-24", 5, 30), run("2025-12-29", 8, 44), run("2026-09-06", 21.1, 120), run("2026-11-25", 0, 20)], "2026-11-30");
  const got = JSON.stringify([p.weeks[0], p.weeks[10], p.weeks[11], p.months[0], p.months[9], p.months[11], p.total, p.last]);
  const want = JSON.stringify([{ from: "2026-09-14", km: 0 }, { from: "2026-11-23", km: 5 }, { from: "2026-11-30", km: 10 },
    { month: "2025-12", km: 8 }, { month: "2026-09", km: 21 }, { month: "2026-11", km: 15 }, { runs: 3, km: 36, hours: 3 }, { km: 10, pace: 330, day: "2026-11-30" }]);
  console.log(got === want ? "progress: ok" : `progress: wrong\n got  ${got}\n want ${want}`);
  if (got !== want) process.exitCode = 1;
  const tops = JSON.stringify([114, 61, 0, 30, 250].map((k) => scale(k).marks)), ok = "[[0,40,80,120],[0,25,50,75],[0,10],[0,10,20,30],[0,100,200,300]]";
  console.log(tops === ok ? "scale: ok" : `scale: wrong\n got  ${tops}\n want ${ok}`);
  if (tops !== ok) process.exitCode = 1;
}
