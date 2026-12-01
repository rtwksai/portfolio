// The garden strip of the desk home page. The page stands the drawings of the guestbook on this bed at build time, and the browser adds the visitor's own.
export const rng = (seed: number) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const f = (n: number) => n.toFixed(1);
/** Height of the ground in px, at p percent of the width. The soil is 40px high. */
const groundAt = (p: number) => 20 + 6 * Math.sin((p / 100) * Math.PI * 3.2) + 3.5 * Math.sin((p / 100) * Math.PI * 7.1 + 1);

/** The style that stands a plant on the ground: x in percent, the scale, and the period and the delay of its sway in seconds. */
export const stand = (x: number, s: number, d = 4.4, dl = 0) => `--gx:${f(x)}%;--gb:${f(groundAt(x) - 5)}px;--s:${s.toFixed(2)};--d:${f(d)}s;--dl:${f(dl)}s`;

/** The seeded bed: the outline of the soil for a viewBox of 100 by 40, a place for each of n plants, and the fireflies of the night theme. */
export function bed(n = 13) {
  const r = rng(7);
  return {
    soil: "M0 40" + Array.from({ length: 51 }, (_, i) => `L${i * 2} ${f(40 - groundAt(i * 2))}`).join("") + "L100 40Z",
    places: Array.from({ length: n }, (_, i) => {
      const x = (n > 1 ? 4 + (i * 92) / (n - 1) : 50) + (r() - 0.5) * 3, s = 0.6 + r() * 0.3, d = 3 + r() * 2.6;
      return stand(x, s, d, -r() * 5);
    }),
    flies: Array.from({ length: 6 }, () => `left:${f(5 + r() * 90)}%;top:${f(10 + r() * 50)}%;--d:${f(3 + r() * 4)}s;--dl:${f(-r() * 6)}s;--wx:${f((r() - 0.5) * 80)}px;--wy:${f((r() - 0.5) * 40)}px`),
  };
}
