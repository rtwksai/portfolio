/** Root of the mix pages. Set it to "" when the pages move to the site root. */
export const BASE = "/x/mix";

// ponytail: two public lookups stand in for the owner's Spotify and Letterboxd feeds. Swap them when the accounts are wired.
const seen = new Map<string, Promise<string | undefined>>();
function lookup(url: string, pick: (d: any) => string | undefined) {
  if (!seen.has(url)) {
    const req = fetch(url, { headers: { "User-Agent": "personal-site-build/1.0" }, signal: AbortSignal.timeout(4000) });
    // An offline build must not fail: the caller draws a placeholder when this is undefined.
    seen.set(url, req.then((r) => r.json()).then(pick).catch(() => undefined));
  }
  return seen.get(url)!;
}

/** Cover art for a track, from the iTunes search API. */
export const cover = (term: string) =>
  lookup(`https://itunes.apple.com/search?limit=1&country=in&entity=song&term=${encodeURIComponent(term)}`, (d) =>
    d.results?.[0]?.artworkUrl100?.replace("100x100", "600x600"),
  );

/** Poster for a film, from the summary of its English Wikipedia article (for example "Past_Lives_(film)"). */
export const poster = (article: string) =>
  lookup(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(article)}`, (d) => d.thumbnail?.source);
