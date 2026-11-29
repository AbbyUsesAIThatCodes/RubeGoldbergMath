// Level definitions and per-student puzzle generation.
import { MACHINES } from './machines/index.js';
import { CARGO, rngFrom, hashString, allSettings } from './common.js';
import { defaultsFor } from './machines/shared.js';

export const LEVELS = {
  tutorial: {
    id: 'tutorial', mode: 'learn', title: 'Getting Started', subtitle: 'Tutorial',
    blurb: 'Meet one lever, one pulley, and one gear machine. The coach walks you through each one.',
    nodes: ['seesaw', 'tackle', 'rack'],
  },
  level1: {
    id: 'level1', mode: 'challenge', title: 'The Barnyard Express', subtitle: 'Level 1',
    blurb: 'Four machines: a lever, a pulley, and two gear puzzles.',
    nodes: ['seesaw', 'holes', 'tackle', 'wheel'],
  },
  level2: {
    id: 'level2', mode: 'challenge', title: 'The Clocktower Climb', subtitle: 'Level 2',
    blurb: 'Six machines. Meet second- and third-class levers, a motor hoist, and rack-and-pinion gears.',
    nodes: ['flipper', 'holes', 'rack', 'wheel', 'wheelbarrow', 'hoist'],
  },
  level3: {
    id: 'level3', mode: 'challenge', title: 'The Grand Contraption', subtitle: 'Level 3',
    blurb: 'Thirteen machines in one long chain reaction. Every kind of lever, pulley, and gear puzzle.',
    nodes: ['seesaw', 'holes', 'elevator', 'wheel', 'flipper', 'rack2', 'holes', 'hoist', 'wheel', 'wheelbarrow', 'tackle', 'holes', 'rack'],
  },
};
export const CHALLENGE_ORDER = ['level1', 'level2', 'level3'];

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
