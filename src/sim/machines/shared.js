import { LIFT_WINDOW_CM, fmt, fractionText, allSettings } from '../common.js';

export const GRAV = 9.8;

// Round up to a friendly classroom number.
export function niceCeil(x) {
  if (x <= 20) return Math.ceil(x - 1e-9);
  if (x <= 100) return Math.ceil(x / 2 - 1e-9) * 2;
  if (x <= 400) return Math.ceil(x / 5 - 1e-9) * 5;
  return Math.ceil(x / 10 - 1e-9) * 10;
}

// pass / fail / edge (too close to call; tests skip these)
export function liftVerdict(liftCm, targetCm) {
  const d = Math.abs(liftCm - targetCm);
  if (d <= LIFT_WINDOW_CM - 1.5) return 'pass';
  if (d >= LIFT_WINDOW_CM + 1.5) return 'fail';
  return 'edge';
}
export function forceVerdict(have, need) {
  if (have >= need * 1.04) return 'pass';
  if (have <= need) return 'fail';
  return 'edge';
}
export function combine(...vs) { return vs.includes('fail') ? 'fail' : vs.includes('edge') ? 'edge' : 'pass'; }

export function liftReason(liftCm, targetCm) {
  if (liftCm < targetCm - LIFT_WINDOW_CM) return `Lifts ${fmt(liftCm, 1)} cm, but the doorway is ${targetCm} cm up (too low).`;
  if (liftCm > targetCm + LIFT_WINDOW_CM) return `Lifts ${fmt(liftCm, 1)} cm, but the doorway is ${targetCm} cm up (too high).`;
  return `Lifts ${fmt(liftCm, 1)} cm to the ${targetCm} cm doorway.`;
}

// Try candidate configs (already shuffled) until one has a clear answer and no near-misses.
export function chooseConfig(machine, cargo, candidates, { allowEdges = false } = {}) {
  for (const cfg of candidates) {
    const combos = allSettings(machine.variables(cfg));
    let pass = 0, edge = 0;
    for (const s of combos) {
      const v = machine.predict(cfg, s, cargo).verdict;
      if (v === 'pass') pass++; else if (v === 'edge') edge++;
    }
    if (pass > 0 && (allowEdges || edge === 0)) return cfg;
  }
  throw new Error(`No valid ${machine.type} configuration for ${cargo.id}`);
}

export function defaultsFor(machine, cfg, cargo) {
  // Start every machine on a setting that does NOT already work.
  const combos = allSettings(machine.variables(cfg));
  const middle = combos[Math.floor(combos.length / 2)];
  const candidates = [middle, ...combos];
  return candidates.find((s) => machine.predict(cfg, s, cargo).verdict === 'fail') ?? middle;
}

export { fmt, fractionText };

// Stall helper used by motor and weight drives.
export function stallFail(text) { return { code: 'stall', text }; }

// Smooth start for motors (0..1 over `time` seconds)
export const ramp = (t, time = 0.25) => Math.min(1, t / time);
