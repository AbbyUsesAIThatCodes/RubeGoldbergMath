// Level definitions and per-student puzzle generation.
import { MACHINES } from './machines/index.js';
import { CARGO, rngFrom, hashString, allSettings } from './common.js';
import { defaultsFor } from './machines/shared.js';
import { CONTENT } from '../content/index.js';

// Titles, blurbs, and the machines in each level come from content/content.json.
export const LEVELS = Object.fromEntries(Object.entries(CONTENT.levels).map(([id, L]) => [id, { id, ...L }]));
export const CHALLENGE_ORDER = CONTENT.challengeOrder;

export function freePlayLevel(type) {
  const m = MACHINES[type];
  return { id: `free-${type}`, mode: 'free', title: m.title, subtitle: 'Free Play', blurb: m.blurb, nodes: [type] };
}

export function levelById(id) {
  if (LEVELS[id]) return LEVELS[id];
  if (id.startsWith('free-')) return freePlayLevel(id.slice(5));
  throw new Error(`Unknown level ${id}`);
}

// Each student session gets its own numbers: seed + level + passenger + position.
export function generateConfigs(level, cargoId, seed, variant = 0) {
  const cargo = CARGO[cargoId];
  return level.nodes.map((type, i) => {
    const rng = rngFrom(hashString(`${seed}|${level.id}|${cargoId}|${i}|${type}|${variant}`));
    return MACHINES[type].generate(rng, cargo);
  });
}

export function defaultSettings(level, cargoId, configs) {
  const cargo = CARGO[cargoId];
  return level.nodes.map((type, i) => defaultsFor(MACHINES[type], configs[i], cargo));
}

export function answerSettings(level, configs, cargoId) {
  return level.nodes.map((type, i) => (configs[i].answer ? { ...configs[i].answer } : solve(type, configs[i], cargoId)[0]));
}

// Find any passing settings by brute force (used for tests and elevator answers).
export function solve(type, cfg, cargoId) {
  const m = MACHINES[type];
  return allSettings(m.variables(cfg)).filter((s) => m.predict(cfg, s, CARGO[cargoId]).verdict === 'pass');
}
