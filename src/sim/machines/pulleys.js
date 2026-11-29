// Pulley machines. Mechanical advantage = number of supporting strands.
import { range, fmt } from '../common.js';
import { createLiftNode } from '../lift.js';
import { GRAV, niceCeil, liftVerdict, forceVerdict, combine, liftReason, chooseConfig, ramp, stallFail } from './shared.js';

const lerp = (a, b, t) => a + (b - a) * t;

// Ideal block-and-tackle dynamics: a falling counterweight E drives a load W
// through n supporting strands. Returns acceleration of the load (m/s^2).
export const PULLEY_JAM_CM = 40;
export function tackleAccel(n, E, W) { return GRAV * (n * E - W) / (W + n * n * E); }

// ---------------------------------------------------------- block and tackle
export const tackle = {
  type: 'tackle', family: 'pulley', title: 'Block And Tackle', subtitle: 'Choose The Strands',
  blurb: 'A counterweight falls and pulls the rope. More supporting strands make the effort easier, but the carrier rises a shorter distance.',
  width: 3.4, carrierX: 2.45,
  variables: () => [{ key: 'strands', label: 'Supporting Strands', help: 'Rope strands that hold up the moving pulley block', options: [1, 2, 3, 4, 5, 6], unit: '' }],
  generate(rng, cargo) {
    const W = cargo.weight, cands = [];
    for (const de of [120, 150, 180, 240]) for (const n of [2, 3, 4, 5, 6]) {
      const rise = de / n;
      if (Math.abs(rise - Math.round(rise)) > 1e-9 || rise < 30 || rise > 130) continue;
      cands.push({ effortDrop: de, effortWeight: niceCeil(W / n * lerp(1.2, 1.45, rng.next())), targetCm: rise, answer: { strands: n } });
    }
    return chooseConfig(tackle, cargo, rng.shuffle(cands));
  },
  numbers(cfg, s, cargo) {
    const n = s.strands, W = cargo.weight;
    return { ma: n, W, need: W / n, have: cfg.effortWeight, effortDist: cfg.effortDrop, rise: cfg.effortDrop / n };
  },
  predict(cfg, s, cargo) {
    const n = tackle.numbers(cfg, s, cargo);
    const f = forceVerdict(n.have, n.need);
    if (f === 'fail') return { verdict: 'fail', code: 'stall', reason: `Needs more than ${fmt(n.need, 1)} N but the counterweight is ${n.have} N.`, ...n };
    return { verdict: combine(f, liftVerdict(n.rise, cfg.targetCm)), code: 'lift', reason: liftReason(n.rise, cfg.targetCm), ...n };
  },
  explain(cfg, s, cargo) {
    const n = tackle.numbers(cfg, s, cargo);
    return {
      ma: { expr: `Number of supporting strands`, value: String(n.ma) },
      rows: [
        { term: 'effort-force', label: 'Effort Force Needed', expr: `{load|Load} ÷ MA = {load|${n.W} N} ÷ ${n.ma}`, value: `{effort|${fmt(n.need, 1)} N}`, given: `{effort|Counterweight: ${n.have} N}`, ok: n.have > n.need },
        { term: 'load-distance', label: 'Load Distance (Lift)', expr: `{effort|Effort Distance} ÷ MA = {effort|${n.effortDist} cm} ÷ ${n.ma}`, value: `{load|${fmt(n.rise, 1)} cm}`, given: `Doorway: ${cfg.targetCm} cm up`, ok: liftVerdict(n.rise, cfg.targetCm) === 'pass' },
      ],
    };
  },
  build(cfg, s, cargo, ox, oy, opts = {}) {
    // The moving block jams against the top pulley ("two-blocked") 40 cm above the doorway.
    const n = s.strands, E = cfg.effortWeight, W = cargo.weight, travel = Math.min(cfg.effortDrop / 100 / n, (cfg.targetCm + PULLEY_JAM_CM) / 100);
    let x = 0, v = 0, t = 0;
    if (opts.init?.x != null) { x = Math.min(travel, Math.max(0, opts.init.x)); v = x > 0 && x < travel ? opts.init.v ?? 0 : 0; }
    const drive = {
      step(dt, loaded) {
        t += dt;
        const a = tackleAccel(n, E, loaded ? W : 0);
        if (x === 0 && v === 0 && a <= 0) return t > 1.3 ? { lift: 0, fail: stallFail(`${n} strand${n > 1 ? 's' : ''} × ${E} N = ${n * E} N of lifting force, which is not more than the ${W} N load.`) } : { lift: 0 };
        v += a * dt; x += v * dt;
        if (x < 0) { x = 0; v = 0; }
        if (x >= travel) { x = travel; const iv = v; v = 0; return { lift: x, done: true, impactSpeed: iv }; }
        return { lift: x };
      },
      visual: () => ({ weightDrop: x * n, strands: n }),
      state: () => ({ x, v }),
      initialLift: () => x,
    };
    const node = createLiftNode({ ox, oy, cx: tackle.carrierX, targetCm: cfg.targetCm, drive, hold: opts.hold, startRunning: opts.hold });
    node.mech = { strands: n, effortDrop: cfg.effortDrop / 100, maxRise: (cfg.targetCm + PULLEY_JAM_CM) / 100 };
    return node;
  },
};

// ------------------------------------------------------ counterweight elevator
// Fixed strands; the student chooses the counterweight. Too little and nothing
// moves. Too much and the car speeds past the safety limit: the overspeed
// governor grabs the rail and stops the car below the doorway.
export const GOVERNOR_SPEED = 1.0; // m/s
export function elevatorTopSpeed(n, E, W, travelM) { return Math.sqrt(Math.max(0, 2 * tackleAccel(n, E, W) * travelM)); }
export function governorStop(n, E, W, travelM) {
  const a = tackleAccel(n, E, W);
  if (a <= 0) return 0;
  return Math.min(travelM, GOVERNOR_SPEED * GOVERNOR_SPEED / (2 * a));
}

export const elevator = {
  type: 'elevator', family: 'pulley', title: 'Sandbag Elevator', subtitle: 'Choose The Effort Force',
  blurb: 'Fill the bucket with sandbags: enough to lift the load, but not so much that the car speeds past 1 m/s and trips the safety brake.',
  width: 3.4, carrierX: 2.45,
  variables: () => [{ key: 'bags', role: 'effort', label: 'Sandbags In The Bucket', help: 'Each sandbag adds weight to the effort bucket', options: range(0, 12), unit: '' }],
  generate(rng, cargo) {
    const W = cargo.weight, cands = [];
    const bagSizes = W <= 12 ? [0.5, 1, 2] : W <= 24 ? [1, 2, 3, 4] : [2, 4, 5, 6, 8];
    for (const n of [2, 3, 4]) for (const H of [60, 70, 80, 90, 100]) for (const bag of bagSizes) for (const bucket of [1, 2, 3, 4, 5].filter((b) => b < W / n * 0.5)) {
      const need = W / n;
      const kMin = Math.floor((need - bucket) / bag) + 1;
      if (kMin < 2 || kMin > 10) continue;
      cands.push({ strands: n, targetCm: H, bagWeight: bag, bucketWeight: bucket });
    }
    return chooseConfig(elevator, cargo, rng.shuffle(cands));
  },
  numbers(cfg, s, cargo) {
    const n = cfg.strands, W = cargo.weight, E = cfg.bucketWeight + s.bags * cfg.bagWeight, H = cfg.targetCm / 100;
    return { ma: n, W, E, need: W / n, have: E, topSpeed: elevatorTopSpeed(n, E, W, H), stopCm: governorStop(n, E, W, H) * 100, effortDist: n * cfg.targetCm, rise: cfg.targetCm };
  },
  predict(cfg, s, cargo) {
    const n = elevator.numbers(cfg, s, cargo);
    const f = forceVerdict(n.E, n.need);
    if (f === 'fail') return { verdict: 'fail', code: 'stall', reason: `${n.E} N is not more than the ${fmt(n.need, 1)} N needed.`, ...n };
    if (n.topSpeed > GOVERNOR_SPEED) return { verdict: combine(f, liftVerdict(n.stopCm, cfg.targetCm)), code: 'governor', reason: `${n.E} N is so much more than the ${fmt(n.need, 1)} N needed that the car passes 1 m/s and the safety brake stops it at ${fmt(n.stopCm, 1)} cm.`, ...n };
    return { verdict: f, code: 'lift', reason: `${n.E} N is a little more than the ${fmt(n.need, 1)} N needed.`, ...n };
  },
  explain(cfg, s, cargo) {
    const n = elevator.numbers(cfg, s, cargo);
    return {
      ma: { expr: `Number of supporting strands`, value: String(n.ma) },
      rows: [
        { term: 'effort-force', label: 'Effort Force Needed', expr: `{load|Load} ÷ MA = {load|${n.W} N} ÷ ${n.ma}`, value: `more than {effort|${fmt(n.need, 1)} N}`, given: `{effort|Bucket ${cfg.bucketWeight} N + ${s.bags} × ${cfg.bagWeight} N = ${fmt(n.E, 1)} N}`, ok: n.E > n.need },
        { term: 'effort-distance', label: 'Top Speed', expr: `Safety brake trips above 1 m/s`, value: `${fmt(n.topSpeed, 2)} m/s`, given: n.E > n.need ? (n.topSpeed > GOVERNOR_SPEED ? 'Too fast: lighten the bucket' : 'Safe speed') : 'Not moving', ok: n.E > n.need && n.topSpeed <= GOVERNOR_SPEED },
        { term: 'effort-distance', label: 'Effort Distance', expr: `{load|Load Distance} × MA = {load|${cfg.targetCm} cm} × ${n.ma}`, value: `{effort|${n.effortDist} cm}`, given: 'The bucket falls this far' },
      ],
    };
  },
  build(cfg, s, cargo, ox, oy, opts = {}) {
    const n = cfg.strands, E = cfg.bucketWeight + s.bags * cfg.bagWeight, W = cargo.weight, travel = cfg.targetCm / 100;
    let x = 0, v = 0, t = 0, tripped = false;
    if (opts.init?.x != null) { x = Math.min(travel, Math.max(0, opts.init.x)); v = x > 0 && x < travel ? opts.init.v ?? 0 : 0; }
    const drive = {
      step(dt, loaded) {
        t += dt;
        if (tripped && opts.hold) return { lift: x, done: true }; // the safety brake holds the car
        const a = tackleAccel(n, E, loaded ? W : 0);
        if (x === 0 && v === 0 && a <= 0) return t > 1.3 ? { lift: 0, fail: stallFail(`${n} strands × ${fmt(E, 1)} N = ${fmt(n * E, 1)} N of lifting force, which is not more than the ${W} N load.`) } : { lift: 0 };
        v += a * dt; x += v * dt;
        if (x < 0) { x = 0; v = 0; }
        if (v > GOVERNOR_SPEED && x < travel) { tripped = true; const iv = v; v = 0; return { lift: x, done: true, impactSpeed: iv }; }
        if (x >= travel) { x = travel; const iv = v; v = 0; return { lift: x, done: true, impactSpeed: iv }; }
        return { lift: x };
      },
      visual: () => ({ weightDrop: x * n, strands: n, bags: s.bags, speed: v, tripped }),
      state: () => ({ x, v }),
      initialLift: () => x,
    };
    const node = createLiftNode({ ox, oy, cx: elevator.carrierX, targetCm: cfg.targetCm, drive, hold: opts.hold, startRunning: opts.hold });
    node.mech = { strands: n, bags: s.bags };
    const base = node.missReason;
    node.missReason = () => tripped ? { code: 'governor', text: `Too much effort! The car went faster than 1 m/s, so the safety brake grabbed it ${Math.round((travel - x) * 100)} cm below the doorway.` } : base();
    return node;
  },
};

// ------------------------------------------------------------ motor hoist
export const hoist = {
  type: 'hoist', family: 'pulley', title: 'Motor Hoist', subtitle: 'Strands And Rope Length',
  blurb: 'A winch motor has a limited pull. Pick enough strands for the motor to lift the load, then reel in just enough rope.',
  width: 3.4, carrierX: 2.45,
  variables: () => [
    { key: 'strands', label: 'Supporting Strands', help: 'Rope strands that hold up the moving pulley block', options: [1, 2, 3, 4, 5, 6], unit: '' },
    { key: 'rope', role: 'effort', label: 'Rope Reeled In', help: 'How much rope the winch pulls in (the effort distance)', options: range(20, 400, 10), unit: 'cm' },
  ],
  generate(rng, cargo) {
    const W = cargo.weight, cands = [];
    for (const nMin of [2, 3, 4]) for (const H of [40, 50, 60, 70, 80, 90]) {
      const F = niceCeil(W / (nMin - lerp(0.25, 0.45, rng.next())));
      if ((nMin - 1) * F >= W * 0.97 || nMin * F < W * 1.06) continue;
      if (nMin * H > 400) continue;
      cands.push({ motorForce: F, targetCm: H, answer: { strands: nMin, rope: nMin * H } });
    }
    return chooseConfig(hoist, cargo, rng.shuffle(cands), { allowEdges: true });
  },
  numbers(cfg, s, cargo) {
    const n = s.strands, W = cargo.weight;
    return { ma: n, W, need: W / n, have: cfg.motorForce, effortDist: s.rope, rise: s.rope / n };
  },
  predict(cfg, s, cargo) {
    const n = hoist.numbers(cfg, s, cargo);
    const f = forceVerdict(n.have, n.need);
    if (f === 'fail') return { verdict: 'fail', code: 'stall', reason: `Needs ${fmt(n.need, 1)} N but the motor pulls only ${n.have} N.`, ...n };
    return { verdict: combine(f, liftVerdict(n.rise, cfg.targetCm)), code: 'lift', reason: liftReason(n.rise, cfg.targetCm), ...n };
  },
  explain(cfg, s, cargo) {
    const n = hoist.numbers(cfg, s, cargo);
    return {
      ma: { expr: `Number of supporting strands`, value: String(n.ma) },
      rows: [
        { term: 'effort-force', label: 'Effort Force Needed', expr: `{load|Load} ÷ MA = {load|${n.W} N} ÷ ${n.ma}`, value: `{effort|${fmt(n.need, 1)} N}`, given: `{effort|Motor strength: ${n.have} N}`, ok: n.have > n.need },
        { term: 'load-distance', label: 'Load Distance (Lift)', expr: `{effort|Effort Distance} ÷ MA = {effort|${n.effortDist} cm} ÷ ${n.ma}`, value: `{load|${fmt(n.rise, 1)} cm}`, given: `Doorway: ${cfg.targetCm} cm up`, ok: liftVerdict(n.rise, cfg.targetCm) === 'pass' },
      ],
    };
  },
  build(cfg, s, cargo, ox, oy) {
    const n = s.strands, ropeM = Math.min(s.rope / 100, n * (cfg.targetCm + PULLEY_JAM_CM) / 100); // the block jams at the top pulley
    const strong = cfg.motorForce * n > cargo.weight;
    let reeled = 0, t = 0;
    const drive = {
      step(dt, loaded) {
        t += dt;
        if (loaded && !strong) return t > 1.3 ? { lift: 0, fail: stallFail(`The ${cfg.motorForce} N motor stalls: ${n} strand${n > 1 ? 's' : ''} only share the ${cargo.weight} N load ${n} way${n > 1 ? 's' : ''}.`) } : { lift: 0 };
        reeled = Math.min(ropeM, reeled + 0.55 * ramp(t) * dt);
        return reeled >= ropeM ? { lift: reeled / n, done: true } : { lift: reeled / n };
      },
      visual: () => ({ reeled, strands: n, strain: !strong ? Math.sin(t * 40) * 0.004 : 0 }),
    };
    const node = createLiftNode({ ox, oy, cx: hoist.carrierX, targetCm: cfg.targetCm, drive });
    node.mech = { strands: n, maxRise: (cfg.targetCm + PULLEY_JAM_CM) / 100 };
    return node;
  },
};
