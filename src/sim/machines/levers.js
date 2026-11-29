// Lever machines: one for each lever class. Each lifts a carrier to a doorway.
import { range, fmt, fractionText } from '../common.js';
import { createLiftNode, LIFT } from '../lift.js';
import { GRAV, niceCeil, liftVerdict, forceVerdict, combine, liftReason, chooseConfig, ramp, stallFail } from './shared.js';

const lerp = (a, b, t) => a + (b - a) * t;

// ---------------------------------------------------------------- first class
export const seesaw = {
  type: 'seesaw', family: 'lever', title: 'Seesaw Lift', subtitle: 'First-Class Lever',
  blurb: 'A hanging effort weight pushes one end of the beam down. The other end lifts the carrier. Slide the fulcrum to trade force for distance.',
  width: 4.3, carrierX: 3.55,
  beamCm: 300,
  variables: (cfg) => [{ key: 'fulcrum', role: 'effort', label: 'Effort Arm', help: 'Distance from the effort end to the fulcrum', options: range(75, 225, 25), unit: 'cm' }],
  generate(rng, cargo) {
    const W = cargo.weight, B = 300;
    const cands = [];
    for (const de of [40, 45, 50, 60]) for (const p of range(75, 225, 25)) {
      const Ll = B - p, rise = de * Ll / p;
      if (Math.abs(rise - Math.round(rise)) > 1e-9 || rise < 30 || rise > 130) continue;
      const need = W * Ll / p;
      cands.push({ effortDrop: de, effortWeight: niceCeil(need * lerp(1.15, 1.45, rng.next())), targetCm: rise, beamCm: B, answer: { fulcrum: p } });
    }
    return chooseConfig(seesaw, cargo, rng.shuffle(cands));
  },
  numbers(cfg, s, cargo) {
    const Le = s.fulcrum, Ll = cfg.beamCm - Le, W = cargo.weight;
    const ma = Le / Ll;
    return { Le, Ll, W, ma, need: W / ma, have: cfg.effortWeight, effortDist: cfg.effortDrop, rise: cfg.effortDrop / ma };
  },
  predict(cfg, s, cargo) {
    const n = seesaw.numbers(cfg, s, cargo);
    const f = forceVerdict(n.have, n.need);
    if (f === 'fail') return { verdict: 'fail', code: 'stall', reason: `Needs ${fmt(n.need, 1)} N of effort but the weight is only ${n.have} N.`, ...n };
    return { verdict: combine(f, liftVerdict(n.rise, cfg.targetCm)), code: 'lift', reason: liftReason(n.rise, cfg.targetCm), ...n };
  },
  explain(cfg, s, cargo) {
    const n = seesaw.numbers(cfg, s, cargo);
    return {
      ma: { expr: `{effort|Effort Arm} ÷ {load|Load Arm} = {effort|${n.Le} cm} ÷ {load|${n.Ll} cm}`, value: fractionText(n.ma) },
      rows: [
        { term: 'effort-force', label: 'Effort Force Needed', expr: `{load|Load} ÷ MA = {load|${n.W} N} ÷ ${fractionText(n.ma)}`, value: `{effort|${fmt(n.need, 1)} N}`, given: `{effort|Effort weight: ${n.have} N}`, ok: n.have > n.need },
        { term: 'load-distance', label: 'Load Distance (Lift)', expr: `{effort|Effort Distance} ÷ MA = {effort|${n.effortDist} cm} ÷ ${fractionText(n.ma)}`, value: `{load|${fmt(n.rise, 1)} cm}`, given: `Doorway: ${cfg.targetCm} cm up`, ok: liftVerdict(n.rise, cfg.targetCm) === 'pass' },
      ],
    };
  },
  build(cfg, s, cargo, ox, oy, opts = {}) {
    const Le = s.fulcrum / 100, Ll = (cfg.beamCm - s.fulcrum) / 100, de = cfg.effortDrop / 100;
    const mE = cfg.effortWeight / GRAV, mW = cargo.weight / GRAV;
    const thetaMax = Math.asin(Math.min(0.999, de / Le));
    let th = 0, w = 0, t = 0;
    if (opts.init?.theta != null) { th = Math.min(thetaMax, Math.max(0, opts.init.theta)); w = th > 0 && th < thetaMax ? opts.init.w ?? 0 : 0; }
    const drive = {
      step(dt, loaded) {
        t += dt;
        const mL = loaded ? mW : 0;
        const K = mE * Le * Le + mL * Ll * Ll;
        const drivingTorque = (mE * Le - mL * Ll) * GRAV;
        if (th === 0 && w === 0 && drivingTorque <= 0) {
          return t > 1.3 ? { lift: 0, fail: stallFail(`The ${cfg.effortWeight} N effort weight is not enough to lift the ${cargo.weight} N load with this fulcrum spot.`) } : { lift: 0 };
        }
        const cs = Math.cos(th), sn = Math.sin(th);
        const M = K * cs * cs + 0.08;
        const acc = (drivingTorque * cs + K * cs * sn * w * w) / M;
        w += acc * dt; th += w * dt;
        if (th >= thetaMax) { th = thetaMax; const v = w * Ll * Math.cos(th); w = 0; return { lift: Ll * Math.sin(th), done: true, impactSpeed: v }; }
        if (th < 0) { th = 0; w = 0; }
        return { lift: Ll * Math.sin(th) };
      },
      visual: () => ({ theta: th, strain: th === 0 && !opts.hold ? Math.sin(t * 40) * 0.004 : 0 }),
      state: () => ({ theta: th, w }),
      initialLift: () => Ll * Math.sin(th),
    };
    const node = createLiftNode({ ox, oy, cx: seesaw.carrierX, targetCm: cfg.targetCm, drive, hold: opts.hold, startRunning: opts.hold });
    node.mech = { Le, Ll, pivotX: seesaw.carrierX - Ll, pivotY: LIFT.floor0 + 0.8, effortDrop: de }; // high enough for the weight to drop 60 cm above its stop
    return node;
  },
};

// --------------------------------------------------------------- second class
export const wheelbarrow = {
  type: 'wheelbarrow', family: 'lever', title: 'Winch Wheelbarrow', subtitle: 'Second-Class Lever',
  blurb: 'The fulcrum is at one end and a winch pulls up the other end. The carrier is in the middle. Slide the fulcrum to change both arms.',
  width: 4.0, carrierX: 3.1,
  loadToEffort: 50,
  variables: () => [{ key: 'loadArm', role: 'load', label: 'Load Arm', help: 'Distance from the fulcrum to the carrier', options: [25, 50, 75, 100, 150], unit: 'cm' }],
  generate(rng, cargo) {
    const W = cargo.weight, a = 50, cands = [];
    for (const d of [90, 100, 120, 150]) for (const Ll of [25, 50, 75, 100, 150]) {
      const rise = d * Ll / (Ll + a);
      if (Math.abs(rise - Math.round(rise)) > 1e-9 || rise < 30 || rise > 130) continue;
      const need = W * Ll / (Ll + a);
      cands.push({ pull: d, winchForce: niceCeil(need * lerp(1.12, 1.3, rng.next())), targetCm: rise, loadToEffort: a, answer: { loadArm: Ll } });
    }
    return chooseConfig(wheelbarrow, cargo, rng.shuffle(cands));
  },
  numbers(cfg, s, cargo) {
    const Ll = s.loadArm, Le = Ll + cfg.loadToEffort, W = cargo.weight, ma = Le / Ll;
    return { Le, Ll, W, ma, need: W / ma, have: cfg.winchForce, effortDist: cfg.pull, rise: cfg.pull / ma };
  },
  predict(cfg, s, cargo) {
    const n = wheelbarrow.numbers(cfg, s, cargo);
    const f = forceVerdict(n.have, n.need);
    if (f === 'fail') return { verdict: 'fail', code: 'stall', reason: `Needs ${fmt(n.need, 1)} N but the winch pulls only ${n.have} N.`, ...n };
    return { verdict: combine(f, liftVerdict(n.rise, cfg.targetCm)), code: 'lift', reason: liftReason(n.rise, cfg.targetCm), ...n };
  },
  explain(cfg, s, cargo) {
    const n = wheelbarrow.numbers(cfg, s, cargo);
    return {
      ma: { expr: `{effort|Effort Arm} ÷ {load|Load Arm} = {effort|${n.Le} cm} ÷ {load|${n.Ll} cm}`, value: fractionText(n.ma) },
      rows: [
        { term: 'effort-force', label: 'Effort Force Needed', expr: `{load|Load} ÷ MA = {load|${n.W} N} ÷ ${fractionText(n.ma)}`, value: `{effort|${fmt(n.need, 1)} N}`, given: `{effort|Winch strength: ${n.have} N}`, ok: n.have > n.need },
        { term: 'load-distance', label: 'Load Distance (Lift)', expr: `{effort|Effort Distance} ÷ MA = {effort|${n.effortDist} cm} ÷ ${fractionText(n.ma)}`, value: `{load|${fmt(n.rise, 1)} cm}`, given: `Doorway: ${cfg.targetCm} cm up`, ok: liftVerdict(n.rise, cfg.targetCm) === 'pass' },
      ],
    };
  },
  build(cfg, s, cargo, ox, oy) {
    const Ll = s.loadArm / 100, Le = (s.loadArm + cfg.loadToEffort) / 100, d = cfg.pull / 100;
    let ye = 0, t = 0;
    const strong = cfg.winchForce * Le > cargo.weight * Ll;
    const drive = {
      step(dt, loaded) {
        t += dt;
        if (loaded && !strong) return t > 1.3 ? { lift: 0, fail: stallFail(`The winch strains at ${cfg.winchForce} N but cannot lift the ${cargo.weight} N load from here.`) } : { lift: 0 };
        ye = Math.min(d, ye + 0.32 * ramp(t) * dt);
        const lift = ye * Ll / Le;
        return ye >= d ? { lift, done: true } : { lift };
      },
      visual: () => ({ theta: Math.asin(Math.min(1, ye / Le)), rope: ye, strain: !strong && ye === 0 ? Math.sin(t * 40) * 0.004 : 0 }),
    };
    const node = createLiftNode({ ox, oy, cx: wheelbarrow.carrierX, targetCm: cfg.targetCm, drive });
    node.mech = { Le, Ll, pivotX: wheelbarrow.carrierX - Ll, pivotY: LIFT.floor0 + 0.55, pull: d };
    return node;
  },
};

// ---------------------------------------------------------------- third class
export const flipper = {
  type: 'flipper', family: 'lever', title: 'Piston Flipper', subtitle: 'Third-Class Lever',
  blurb: 'A piston pushes up between the fulcrum and the carrier. It moves a short distance with a big force, and the carrier moves far.',
  width: 3.6, carrierX: 2.9,
  loadArm: 200,
  variables: () => [{ key: 'effortArm', role: 'effort', label: 'Effort Arm', help: 'Distance from the fulcrum to the piston', options: [40, 50, 80, 100], unit: 'cm' }],
  generate(rng, cargo) {
    const W = cargo.weight, L = 200, cands = [];
    for (const st of [15, 20, 24, 30]) for (const Le of [40, 50, 80, 100]) {
      const rise = st * L / Le;
      if (Math.abs(rise - Math.round(rise)) > 1e-9 || rise < 30 || rise > 130) continue;
      const need = W * L / Le;
      cands.push({ stroke: st, pistonForce: niceCeil(need * lerp(1.12, 1.3, rng.next())), targetCm: rise, loadArm: L, answer: { effortArm: Le } });
    }
    return chooseConfig(flipper, cargo, rng.shuffle(cands));
  },
  numbers(cfg, s, cargo) {
    const Le = s.effortArm, Ll = cfg.loadArm, W = cargo.weight, ma = Le / Ll;
    return { Le, Ll, W, ma, need: W / ma, have: cfg.pistonForce, effortDist: cfg.stroke, rise: cfg.stroke / ma };
  },
  predict(cfg, s, cargo) {
    const n = flipper.numbers(cfg, s, cargo);
    const f = forceVerdict(n.have, n.need);
    if (f === 'fail') return { verdict: 'fail', code: 'stall', reason: `Needs ${fmt(n.need, 1)} N but the piston pushes only ${n.have} N.`, ...n };
    return { verdict: combine(f, liftVerdict(n.rise, cfg.targetCm)), code: 'lift', reason: liftReason(n.rise, cfg.targetCm), ...n };
  },
  explain(cfg, s, cargo) {
    const n = flipper.numbers(cfg, s, cargo);
    return {
      ma: { expr: `{effort|Effort Arm} ÷ {load|Load Arm} = {effort|${n.Le} cm} ÷ {load|${n.Ll} cm}`, value: fractionText(n.ma) },
      rows: [
        { term: 'effort-force', label: 'Effort Force Needed', expr: `{load|Load} ÷ MA = {load|${n.W} N} ÷ ${fractionText(n.ma)}`, value: `{effort|${fmt(n.need, 1)} N}`, given: `{effort|Piston strength: ${n.have} N}`, ok: n.have > n.need },
        { term: 'load-distance', label: 'Load Distance (Lift)', expr: `{effort|Effort Distance} ÷ MA = {effort|${n.effortDist} cm} ÷ ${fractionText(n.ma)}`, value: `{load|${fmt(n.rise, 1)} cm}`, given: `Doorway: ${cfg.targetCm} cm up`, ok: liftVerdict(n.rise, cfg.targetCm) === 'pass' },
      ],
    };
  },
  build(cfg, s, cargo, ox, oy) {
    const Le = s.effortArm / 100, L = cfg.loadArm / 100, st = cfg.stroke / 100;
    let yp = 0, t = 0;
    const strong = cfg.pistonForce * Le > cargo.weight * L;
    const drive = {
      step(dt, loaded) {
        t += dt;
        if (loaded && !strong) return t > 1.3 ? { lift: 0, fail: stallFail(`The ${cfg.pistonForce} N piston is too weak to lift the ${cargo.weight} N load from this spot.`) } : { lift: 0 };
        yp = Math.min(st, yp + 0.16 * ramp(t) * dt);
        const lift = yp * L / Le;
        return yp >= st ? { lift, done: true } : { lift };
      },
      visual: () => ({ theta: Math.asin(Math.min(1, yp / Le)), piston: yp, strain: !strong && yp === 0 ? Math.sin(t * 40) * 0.004 : 0 }),
    };
    const node = createLiftNode({ ox, oy, cx: flipper.carrierX, targetCm: cfg.targetCm, drive });
    node.mech = { Le, Ll: L, pivotX: flipper.carrierX - L, pivotY: LIFT.floor0 + 0.45, stroke: st };
    return node;
  },
};
