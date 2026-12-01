import { PARAMS, MOTION_BUDGET, isRelevant, costOf } from "./params.js";

// Every value of every param has a Bradley-Terry strength θ (logit units).
// A pair differs in k params; your choice is credit for all k, split by 1/√k.
export const ETA = 0.6;
const σ = (x) => 1 / (1 + Math.exp(-x));
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
export const pick = (xs) => xs[(Math.random() * xs.length) | 0];
export const clone = (x) => JSON.parse(JSON.stringify(x));
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);

export function fresh() {
  const S = { theta: {}, n: {}, history: [], pool: { love: [], nope: [] } };
  migrate(S);
  // Fixed random designs: the pool W is measured against until you love some.
  S.baseline = Array.from({ length: 24 }, () => Object.fromEntries(PARAMS.map((p) => [p.key, pick(p.values)])));
  return S;
}
// Params added after a save start at zero instead of breaking the load.
export function migrate(S) {
  for (const p of PARAMS) for (const v of p.values) {
    S.theta[p.key] ??= {}; S.n[p.key] ??= {};
    S.theta[p.key][v] ??= 0; S.n[p.key][v] ??= 0;
  }
  return S;
}

function sampleValue(S, p, temp, exclude) {
  let best, bestScore = -Infinity;
  for (const v of p.values) {
    if (v === exclude) continue;
    const s = S.theta[p.key][v] + temp * gauss() / Math.sqrt(1 + S.n[p.key][v]);
    if (s > bestScore) { bestScore = s; best = v; }
  }
  return best;
}
function withinBudget(S, g) {
  // Repair instead of resample: drop the most expensive choice to its best free value.
  for (let i = 0; costOf(g) > MOTION_BUDGET && i < 5; i++) {
    const p = PARAMS.filter((p) => p.cost?.[g[p.key]]).sort((a, b) => b.cost[g[b.key]] - a.cost[g[a.key]])[0];
    g[p.key] = p.values.filter((v) => !p.cost[v]).sort((a, b) => S.theta[p.key][b] - S.theta[p.key][a])[0];
  }
  return g;
}
export const sampleDesign = (S, temp) => withinBudget(S, Object.fromEntries(PARAMS.map((p) => [p.key, sampleValue(S, p, temp)])));
export const champion = (S) => withinBudget(S, Object.fromEntries(PARAMS.map((p) => [p.key, sampleValue(S, p, 0)])));

// Two different directions share no knobs, so the choice is only evidence about the direction.
export function relevantDiff(a, b, page) {
  if (a.direction !== b.direction) return PARAMS.filter((p) => p.key === "direction");
  return PARAMS.filter((p) => a[p.key] !== b[p.key] && (isRelevant(p, a, page) || isRelevant(p, b, page)));
}

export function makePair(S, page, temp) {
  const A = sampleDesign(S, temp);
  // Every 4th round, a loved design is the opponent: the reference-pool check.
  if (S.history.length % 4 === 3 && S.pool.love.length) return { A, B: clone(pick(S.pool.love)), kind: "reference" };
  // Phase 1: until one direction leads clearly, every pair is two whole directions.
  const dir = PARAMS.find((p) => p.key === "direction");
  if (!isSettled(S, dir)) {
    const B = clone(A); B.direction = sampleValue(S, dir, temp * 1.5 + 0.5, A.direction);
    return { A, B, kind: "direction" };
  }
  // Phase 2: refine the knobs of the leading direction, with a rival direction now and then.
  const cands = PARAMS.filter((p) => isRelevant(p, A, page) && p.values.length > 1);
  const k = Math.random() < 0.5 ? 1 : Math.random() < 0.6 ? 2 : 3;
  // Prefer params you have judged least: that is where one choice teaches the most.
  const w = cands.map((p) => 1 / Math.sqrt(1 + sum(S.n[p.key])));
  const chosen = new Set();
  while (chosen.size < Math.min(k, cands.length)) {
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    chosen.add(cands[w.findIndex((x) => (r -= x) < 0)]);
  }
  for (let tries = 0; tries < 10; tries++) {
    const B = clone(A);
    for (const p of chosen) B[p.key] = sampleValue(S, p, temp * 1.5 + 0.5, A[p.key]);
    withinBudget(S, B);
    if (relevantDiff(A, B, page).length) return { A, B, kind: `${chosen.size}-param` };
  }
  return { A, B: sampleDesign(S, temp + 1), kind: "full" };
}

// y: 1 = A wins, 0 = B wins, 0.5 = tie.
export function update(S, A, B, y, page) {
  const diff = relevantDiff(A, B, page);
  const s = 1 / Math.sqrt(diff.length || 1);
  for (const p of diff) {
    const t = S.theta[p.key], a = A[p.key], b = B[p.key];
    const d = ETA * s * (y - σ(t[a] - t[b]));
    t[a] += d; t[b] -= d; S.n[p.key][a]++; S.n[p.key][b]++;
  }
  return diff;
}
// "Both bad", love, nope: no relative signal, so move every visible value a little.
export function nudge(S, gs, page, amount) {
  const vals = new Set();
  for (const g of gs) for (const p of PARAMS) if (isRelevant(p, g, page)) vals.add(p.key + "\u0000" + g[p.key]);
  for (const kv of vals) {
    const [k, v] = kv.split("\u0000");
    S.theta[k][v] += amount / Math.sqrt(vals.size); S.n[k][v] += 0.25;
  }
}

// Same shape as the paint-with-code rubric:
// gates (0.05 + 0.05) · preference model P (0.30) · pairwise win rate W vs reference pool (0.60)
const score = (S, g) => PARAMS.reduce((s, p) => s + (!p.relevant || p.relevant(g) ? S.theta[p.key][g[p.key]] : 0), 0);
const same = (a, b) => PARAMS.every((p) => a[p.key] === b[p.key]);
export function reward(S, g) {
  const budget = costOf(g) <= MOTION_BUDGET ? 1 : 0;
  const notNoped = S.pool.nope.some((x) => same(x, g)) ? 0 : 1;
  // Scale by √params: a raw sum over ~29 θs pins σ at 1 and the reward stops telling designs apart.
  const k = Math.sqrt(PARAMS.length), sg = score(S, g);
  const P = σ(sg / k);
  const refs = [...S.pool.love, ...S.baseline];
  const W = refs.reduce((s, r) => s + σ((sg - score(S, r)) / k), 0) / refs.length;
  const gates = 0.05 * budget + 0.05 * notNoped;
  const R = budget && notNoped ? gates + 0.3 * P + 0.6 * W : gates;
  return { R, budget, notNoped, P, W, refs: refs.length };
}

export function isSettled(S, p) {
  const vs = [...p.values].sort((a, b) => S.theta[p.key][b] - S.theta[p.key][a]);
  return S.theta[p.key][vs[0]] - S.theta[p.key][vs[1]] > 0.8 && S.n[p.key][vs[0]] >= 4;
}
export const judged = (S, key) => sum(S.n[key]);
