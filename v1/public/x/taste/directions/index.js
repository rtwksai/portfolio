// The design directions. Each module default-exports { id, name, pitch, refs, fonts, knobs, render(page, k) }.
export const IDS = ["almanac", "ghat-night", "manual", "receipt", "desktop", "zine", "essay", "index", "garden", "catalogue"];
// index.js is this registry, so the "index" direction lives in swiss.js.
const FILE = { index: "swiss" };

// allSettled: one broken direction must not take the board or the chooser down with it.
export async function loadDirections() {
  const mods = await Promise.allSettled(IDS.map((id) => import(`./${FILE[id] ?? id}.js`)));
  const out = {};
  mods.forEach((m, i) => (m.status === "fulfilled" ? (out[IDS[i]] = m.value.default) : console.warn(IDS[i], m.reason)));
  return out;
}
export const defaults = (d) => Object.fromEntries(Object.entries(d.knobs).map(([k, v]) => [k, v[0]]));
