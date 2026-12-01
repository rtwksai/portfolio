// The garden strip of the home page, drawn at build time. plantSVG is the one of the desk mock.
const rng = (seed: number) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const f = (n: number) => n.toFixed(1);
const groundAt = (p: number) => 17 + 5 * Math.sin((p / 100) * Math.PI * 3.2) + 3 * Math.sin((p / 100) * Math.PI * 7.1 + 1);

function plantSVG(seed: number) {
  const r = rng(seed), INK = ["var(--red)", "var(--blue)", "var(--sun)", "var(--pink)"], c = INK[(r() * 4) | 0], c2 = INK[(r() * 4) | 0];
  const h = 70 + r() * 78, lean = (r() - 0.5) * 26, tx = 40 + lean, ty = 168 - h, mx = 40 - lean * 0.4, my = 168 - h * 0.55;
  const q = (t: number, a: number, b: number, z: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * z;
  let s = `<path d="M40 168Q${f(mx)} ${f(my)} ${f(tx)} ${f(ty)}" fill="none" stroke="var(--leaf)" stroke-width="3.2" stroke-linecap="round"/>`;
  for (let i = 0, n = 1 + ((r() * 2) | 0); i < n; i++) {
    const t = 0.22 + r() * 0.42, d = i % 2 ? 1 : -1, w = 12 + r() * 8;
    s += `<path d="M${f(q(t, 40, mx, tx))} ${f(q(t, 168, my, ty))}q${f(d * w * 0.5)} ${f(-w * 0.9)} ${f(d * w)} ${f(-w * 0.35)}q${f(-d * w * 0.35)} ${f(w * 0.75)} ${f(-d * w)} ${f(w * 0.35)}z" fill="var(--leaf)"/>`;
  }
  const kind = (r() * 4) | 0;
  if (kind === 0) {
    const n = 6 + ((r() * 3) | 0), pr = 9 + r() * 4;
    for (let i = 0; i < n; i++) s += `<ellipse cx="${f(tx)}" cy="${f(ty - pr)}" rx="${f(pr * 0.42)}" ry="${f(pr)}" fill="${c}" transform="rotate(${f((i / n) * 360 + r() * 8)} ${f(tx)} ${f(ty)})"/>`;
    s += `<circle cx="${f(tx)}" cy="${f(ty)}" r="${f(pr * 0.45)}" fill="${c2 === c ? "var(--ink)" : c2}"/>`;
  } else if (kind === 1) {
    s += `<path d="M${f(tx - 11)} ${f(ty - 4)}c-3-14 2-22 4-26l7 9 7-9c2 4 7 12 4 26-5 8-17 8-22 0z" fill="${c}"/>`;
  } else if (kind === 2) {
    const R = 12 + r() * 5;
    s += `<circle cx="${f(tx)}" cy="${f(ty - R * 0.6)}" r="${f(R)}" fill="${c}"/>`;
    for (let i = 0; i < 3; i++) s += `<circle cx="${f(tx + (r() - 0.5) * 6)}" cy="${f(ty - R * 0.6 + (r() - 0.5) * 6)}" r="${f(R * (0.3 + i * 0.2))}" fill="none" stroke="var(--paper)" stroke-opacity=".6" stroke-width="1.4"/>`;
  } else {
    for (let i = 0; i < 3; i++) {
      const a = (i - 1) * 0.9, x = tx + Math.sin(a) * 13, y = ty - 6 - Math.cos(a) * 11;
      s += `<path d="M${f(tx)} ${f(ty)}L${f(x)} ${f(y)}" stroke="var(--leaf)" stroke-width="2" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(5 + r() * 2)}" fill="${c}"/>`;
    }
  }
  return `<svg viewBox="0 0 80 170">${s}</svg>`;
}

const r = rng(7), N = 13;
/** The outline of the soil, for a viewBox of 100 by 34. */
export const soil = "M0 34" + Array.from({ length: 51 }, (_, i) => `L${i * 2} ${f(34 - groundAt(i * 2))}`).join("") + "L100 34Z";
/** Seeded plants: a style string that places one, and its drawing. */
export const plants = Array.from({ length: N }, (_, i) => {
  const x = 4 + (i * 92) / (N - 1) + (r() - 0.5) * 3;
  return { style: `--gx:${f(x)}%;--gb:${f(groundAt(x) - 5)}px;--s:${(0.56 + r() * 0.26).toFixed(2)};--d:${f(3 + r() * 2.6)}s;--dl:${f(-r() * 5)}s`, svg: plantSVG(11 + i * 97) };
});
/** Fireflies for the night theme. */
export const flies = Array.from({ length: 6 }, () => `left:${f(5 + r() * 90)}%;top:${f(14 + r() * 50)}%;--d:${f(3 + r() * 4)}s;--dl:${f(-r() * 6)}s;--wx:${f((r() - 0.5) * 80)}px;--wy:${f((r() - 0.5) * 36)}px`);
