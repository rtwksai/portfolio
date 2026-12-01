// The search space: first which direction, then that direction's own knobs.
// A knob is relevant only while its direction is the one on screen.
import { loadDirections } from "./directions/index.js";
export { PAGES } from "./content.js";

export const D = await loadDirections();
// Directions keep motion out by construction (see the build brief), so the motion gate never trips.
export const MOTION_BUDGET = 2;

export const PARAMS = [
  { key: "direction", values: Object.keys(D) },
  ...Object.values(D).flatMap((d) =>
    Object.entries(d.knobs).map(([knob, values]) => ({ key: `${d.id}.${knob}`, values, relevant: (g) => g.direction === d.id }))),
];

export const isRelevant = (p, g, page) =>
  (!p.scope || p.scope === page) && (!p.relevant || p.relevant(g));

export const costOf = (g) =>
  PARAMS.reduce((s, p) => s + (p.cost?.[g[p.key]] ?? 0), 0);

const knobsOf = (g) => Object.fromEntries(Object.keys(D[g.direction].knobs).map((k) => [k, g[`${g.direction}.${k}`]]));
export const render = (g, page) => D[g.direction].render(page, knobsOf(g));
