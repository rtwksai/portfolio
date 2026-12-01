// Checks for /x/taste: every variant renders, and the learner recovers a hidden taste.
// node scripts/taste-check.mjs
import assert from "node:assert/strict";
import { PARAMS, PAGES, D, isRelevant, render } from "../public/x/taste/params.js";
import { IDS } from "../public/x/taste/directions/index.js";
import * as L from "../public/x/taste/learn.js";

// 1. Every direction loads, and every knob value renders on every page.
assert.deepEqual(Object.keys(D), IDS, "a direction failed to load");
for (const p of PARAMS) for (const v of p.values) for (const page of PAGES) {
  const g = { ...L.champion(L.fresh()), [p.key]: v };
  if (p.key !== "direction") g.direction = p.key.split(".")[0];
  const html = render(g, page);
  assert.ok(!html.includes("undefined"), `${p.key}=${v} on ${page} leaks "undefined"`);
  assert.ok(html.includes('taste:"page"'), `${p.key}=${v} on ${page} has no BASE_JS`);
}

// 2. A simulated visitor with a hidden utility per value picks with logistic noise.
const truth = Object.fromEntries(PARAMS.map((p) => [p.key, Object.fromEntries(p.values.map((v) => [v, Math.random() * 3]))]));
const util = (g, page) => PARAMS.reduce((s, p) => s + (isRelevant(p, g, page) ? truth[p.key][g[p.key]] : 0), 0);
const S = L.fresh();
const ROUNDS = 200;
for (let i = 0; i < ROUNDS; i++) {
  const page = PAGES[i % PAGES.length];
  const { A, B } = L.makePair(S, page, 1);
  const pA = 1 / (1 + Math.exp(-(util(A, page) - util(B, page))));
  L.update(S, A, B, Math.random() < pA ? 1 : 0, page);
  S.history.push({});
}
const champ = L.champion(S);
// Regret = utility of the best design that can exist, minus this design's. Knobs of other directions do not count.
const bestOf = (dir) => truth.direction[dir] + PARAMS.filter((p) => p.key.startsWith(dir + ".")).reduce((s, p) => s + Math.max(...Object.values(truth[p.key])), 0);
const best = Math.max(...IDS.map(bestOf));
const regret = (g) => best - util(g, "home");
const randoms = Array.from({ length: 50 }, () => L.sampleDesign(L.fresh(), 5));
const avg = (f) => randoms.reduce((s, g) => s + f(g), 0) / randoms.length;
console.log(`after ${ROUNDS} choices: champion regret ${regret(champ).toFixed(1)}, random ${avg(regret).toFixed(1)}`);
console.log(`reward: champion ${L.reward(S, champ).R.toFixed(3)}, random ${avg((g) => L.reward(S, g).R).toFixed(3)}`);
assert.ok(regret(champ) < 0.65 * avg(regret), "champion should be much closer to the hidden taste than a random design");
assert.ok(L.reward(S, champ).R > avg((g) => L.reward(S, g).R), "the reward should rank the champion above a random design");
console.log("ok");
