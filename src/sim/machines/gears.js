// Gear machines: two rack-and-pinion lifts, a hole-aligning shutter, and a sorting wheel.
import { fmt, fractionText, ratioText, CARGO_RADIUS as R } from '../common.js';
import { segment } from '../physics.js';
import { createLiftNode } from '../lift.js';
import { niceCeil, liftVerdict, forceVerdict, combine, liftReason, chooseConfig, ramp, stallFail } from './shared.js';

const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
const frac = (x) => x - Math.floor(x);

// ------------------------------------------------------------- rack lift
function rackMachine({ type, title, subtitle, compound }) {
  const drivers = compound ? [12, 24, 36] : [12, 18, 24, 36];
  const driven = compound ? [12, 24, 36, 48] : [12, 24, 36, 48];
  const vars = compound
    ? [
      { key: 'driverA', role: 'driver', label: 'Gear A (Driver)', help: 'Teeth on the motor gear', options: drivers, unit: 'teeth' },
      { key: 'drivenB', role: 'driven', label: 'Gear B (Driven)', help: 'Teeth on the gear that A turns', options: driven, unit: 'teeth' },
      { key: 'driverC', role: 'driver', label: 'Gear C (Driver)', help: 'Teeth on the gear sharing a shaft with B', options: drivers, unit: 'teeth' },
      { key: 'drivenD', role: 'driven', label: 'Gear D (Driven)', help: 'Teeth on the gear that turns the pinion', options: driven, unit: 'teeth' },
    ]
    : [
      { key: 'driverA', role: 'driver', label: 'Driver Gear', help: 'Teeth on the motor gear', options: drivers, unit: 'teeth' },
      { key: 'drivenB', role: 'driven', label: 'Driven Gear', help: 'Teeth on the gear that turns the pinion', options: driven, unit: 'teeth' },
    ];
  const m = {
    type, family: 'gear', title, subtitle, compound,
    blurb: compound
      ? 'Two gear pairs work together. Multiply the two gear ratios to find how far the pinion turns, then how far the rack lifts.'
      : 'The motor turns the driver gear. The driven gear turns the pinion, and the pinion pushes the rack up. Rotary motion becomes linear motion.',
    width: 3.3, carrierX: 2.35,
    variables: () => vars,
    generate(rng, cargo) {
      const W = cargo.weight, cands = [];
      for (const N of compound ? [2, 3, 4, 6] : [2, 3, 4]) for (const Tp of compound ? [30, 40, 60] : [30, 40, 50]) {
        const pairs = [];
        for (const a of drivers) for (const b of driven) if (compound) { for (const c of drivers) for (const d of driven) pairs.push({ driverA: a, drivenB: b, driverC: c, drivenD: d }); } else pairs.push({ driverA: a, drivenB: b });
        for (const s of pairs) {
          const ratio = compound ? (s.driverA / s.drivenB) * (s.driverC / s.drivenD) : s.driverA / s.drivenB;
          if (compound && (s.driverA === s.drivenB || s.driverC === s.drivenD)) continue;
          const rise = N * ratio * Tp;
          if (Math.abs(rise - Math.round(rise)) > 1e-9 || rise < 40 || rise > 130) continue;
          const F0 = niceCeil(W * ratio * lerp(1.15, 1.4, rng.next()));
          cands.push({ motorTurns: N, pinionTravel: Tp, motorForce: F0, targetCm: rise, answer: s });
        }
      }
      return chooseConfig(m, cargo, rng.shuffle(cands), { allowEdges: compound });
    },
    numbers(cfg, s, cargo) {
      const r1 = s.drivenB / s.driverA, r2 = compound ? s.drivenD / s.driverC : 1;
      const gr = r1 * r2; // gear ratio = driven ÷ driver (product for a compound train)
      const pinionTurns = cfg.motorTurns / gr;
      return { gr, r1, r2, W: cargo.weight, pinionTurns, rise: pinionTurns * cfg.pinionTravel, rackForce: cfg.motorForce * gr, ma: gr };
    },
    predict(cfg, s, cargo) {
      const n = m.numbers(cfg, s, cargo);
      const f = forceVerdict(n.rackForce, n.W);
      if (f === 'fail') return { verdict: 'fail', code: 'stall', reason: `The rack pushes with ${fmt(n.rackForce, 1)} N, not more than the ${n.W} N load.`, ...n };
      return { verdict: combine(f, liftVerdict(n.rise, cfg.targetCm)), code: 'lift', reason: liftReason(n.rise, cfg.targetCm), ...n };
    },
    explain(cfg, s, cargo) {
      const n = m.numbers(cfg, s, cargo);
      const grExpr = compound
        ? `({driven|B} ÷ {driver|A}) × ({driven|D} ÷ {driver|C}) = ({driven|${s.drivenB}} ÷ {driver|${s.driverA}}) × ({driven|${s.drivenD}} ÷ {driver|${s.driverC}})`
        : `{driven|Driven Teeth} ÷ {driver|Driver Teeth} = {driven|${s.drivenB}} ÷ {driver|${s.driverA}}`;
      return {
        ma: { label: 'Gear Ratio', expr: grExpr, value: `${fractionText(n.gr)}  (${compound ? ratioText(s.drivenB * s.drivenD, s.driverA * s.driverC) : ratioText(s.drivenB, s.driverA)})` },
        rows: [
          { term: 'driven-gear', label: 'Pinion Turns', expr: `{driver|Motor Turns} ÷ Gear Ratio = {driver|${cfg.motorTurns}} ÷ ${fractionText(n.gr)}`, value: `{driven|${fmt(n.pinionTurns, 2)} turns}` },
          { term: 'load-distance', label: 'Rack Lift', expr: `{driven|Pinion Turns} × ${cfg.pinionTravel} cm per turn`, value: `{load|${fmt(n.rise, 1)} cm}`, given: `Doorway: ${cfg.targetCm} cm up`, ok: liftVerdict(n.rise, cfg.targetCm) === 'pass' },
          { term: 'effort-force', label: 'Rack Push', expr: `{effort|Motor Push} × Gear Ratio = {effort|${cfg.motorForce} N} × ${fractionText(n.gr)}`, value: `{effort|${fmt(n.rackForce, 1)} N}`, given: `{load|Load: ${n.W} N}`, ok: n.rackForce > n.W },
        ],
      };
    },
    build(cfg, s, cargo, ox, oy) {
      const n = m.numbers(cfg, s, cargo);
      const strong = n.rackForce > cargo.weight;
      let turns = 0, t = 0;
      const drive = {
        step(dt, loaded) {
          t += dt;
          if (loaded && !strong) return t > 1.3 ? { lift: 0, fail: stallFail(`The motor hums but stalls: the rack only pushes ${fmt(n.rackForce, 1)} N against the ${cargo.weight} N load.`) } : { lift: 0 };
          turns = Math.min(cfg.motorTurns, turns + 0.55 * ramp(t) * dt);
          const lift = (turns / n.gr) * cfg.pinionTravel / 100;
          return turns >= cfg.motorTurns ? { lift, done: true } : { lift };
        },
        visual: () => ({ motorTurns: turns, strain: !strong ? Math.sin(t * 40) * 0.004 : 0 }),
      };
      const node = createLiftNode({ ox, oy, cx: m.carrierX, targetCm: cfg.targetCm, drive, rackLimitCm: cfg.targetCm + 22 });
      node.mech = { settings: s, gr: n.gr, r1: n.r1, rackLimitCm: cfg.targetCm + 22, pinionTravel: cfg.pinionTravel };
      return node;
    },
  };
  return m;
}

export const rack = rackMachine({ type: 'rack', title: 'Rack And Pinion Lift', subtitle: 'Rotary To Linear', compound: false });
export const rack2 = rackMachine({ type: 'rack2', title: 'Compound Gear Lift', subtitle: 'Two Gear Pairs', compound: true });

// ------------------------------------------------------- hole aligner
export const HOLES = { xt: 1.4, y1: 1.4, gap: 0.05, holeR: 0.19, rhoA: 0.28, module: 0.035, speed: 0.2, pass: 0.03, fail: 0.075 };

export function holesGeometry(TA, TB) {
  const d = HOLES.module * (TA + TB) / 2;
  return { d, rhoA: HOLES.rhoA, rhoB: d - HOLES.rhoA, rA: HOLES.module * TA / 2, rB: HOLES.module * TB / 2 };
}
// Offsets (radians) of each hole from the tube after the top gear turns `turnsA` times.
export function holeOffsets(cfg, s, turnsA) {
  const dA = TAU * (turnsA - cfg.topTurns);
  const dB = TAU * (cfg.bottomTurns - turnsA * s.driverA / s.drivenB);
  return [dA, dB];
}
const chord = (rho, ang) => 2 * rho * Math.abs(Math.sin(ang / 2));
export function holesMargin(cfg, s) {
  const g = holesGeometry(s.driverA, s.drivenB);
  let best = Infinity, at = null;
  for (let t = 0; t <= cfg.motorTurns + 1e-9; t += 0.0005) {
    const [a, b] = holeOffsets(cfg, s, t);
    const m = Math.max(chord(g.rhoA, a), chord(g.rhoB, b));
    if (m < best) { best = m; at = t; }
  }
  return { margin: best, at };
}

export const holes = {
  type: 'holes', family: 'gear', title: 'Hole Aligner', subtitle: 'Line Up Two Spinning Holes',
  blurb: 'Two spinning plates each have a hole. The ball drops through only when both holes are under the tube at the same moment.',
  width: 2.9,
  variables: () => [
    { key: 'driverA', role: 'driver', label: 'Top Gear (Driver)', help: 'Teeth on the motor gear that spins the top plate', options: [16, 24, 32], unit: 'teeth' },
    { key: 'drivenB', role: 'driven', label: 'Bottom Gear (Driven)', help: 'Teeth on the gear that spins the bottom plate', options: [16, 24, 32, 48], unit: 'teeth' },
  ],
  generate(rng, cargo) {
    const cands = [];
    for (const N of [2, 3]) for (const qA of [0.25, 0.5, 0.75]) for (const k of [0, 1]) {
      const tStar = qA + k;
      if (tStar > N - 0.25) continue;
      for (const a of [16, 24, 32]) for (const b of [16, 24, 32, 48]) {
        if (a === b) continue;
        const qB = frac(tStar * a / b);
        if (qB < 0.05 || qB > 0.95) continue;
        cands.push({ motorTurns: N, topTurns: qA, bottomTurns: Math.round(qB * 1e6) / 1e6, answer: { driverA: a, drivenB: b } });
      }
    }
    return chooseConfig(holes, cargo, rng.shuffle(cands));
  },
  numbers(cfg, s) {
    const gr = s.drivenB / s.driverA;
    const { margin, at } = holesMargin(cfg, s);
    return { gr, margin, at, bottomPerTop: 1 / gr };
  },
  predict(cfg, s) {
    const n = holes.numbers(cfg, s);
    const verdict = n.margin <= HOLES.pass ? 'pass' : n.margin >= HOLES.fail ? 'fail' : 'edge';
    return { verdict, code: 'align', reason: verdict === 'pass' ? `The holes line up after ${fmt(n.at, 2)} turns of the top gear.` : 'The holes never line up while the motor runs.', ...n };
  },
  explain(cfg, s) {
    const gr = s.drivenB / s.driverA;
    const t1 = cfg.topTurns, b1 = cfg.bottomTurns;
    const rows = [];
    for (let k = 0; t1 + k <= cfg.motorTurns + 1e-9; k++) {
      const bt = (t1 + k) / gr;
      rows.push({ term: 'driven-gear', label: `Top Hole Arrives (${fractionText(t1 + k)} turns)`, expr: `{driven|Bottom Turns} = {driver|${fractionText(t1 + k)}} ÷ ${fractionText(gr)}`, value: `{driven|${fractionText(Math.round(bt * 1000) / 1000)} turns}`, given: `Bottom hole arrives at ${fractionText(b1)}, ${fractionText(b1 + 1)}, ${fractionText(b1 + 2)}… turns`, ok: Math.abs(frac(bt - b1 + 0.5) - 0.5) < 0.02 });
    }
    return { ma: { label: 'Gear Ratio', expr: `{driven|Driven Teeth} ÷ {driver|Driver Teeth} = {driven|${s.drivenB}} ÷ {driver|${s.driverA}}`, value: `${fractionText(gr)}  (${ratioText(s.drivenB, s.driverA)})` }, rows };
  },
  build(cfg, s, cargo, ox, oy) {
    const { xt, y1, gap, holeR, speed } = HOLES;
    const y2 = y1 - gap;
    const g = holesGeometry(s.driverA, s.drivenB);
    const cols = [];
    const add = (ax, ay, bx, by, o = {}) => { const c = segment(ox + ax, oy + ay, ox + bx, oy + by, { thick: 0.02, ...o }); cols.push(c); return c; };
    const wl = xt - 0.155, wr = xt + 0.155;
    add(0, 2.3 - 0.03, wl, 2.16, { thick: 0.03, friction: 0.7, style: 'ramp' });       // feed
    add(wl, 0.5, wl, 2.12, { style: 'glass' });                                              // tube left wall
    add(wr, 0.8, wr, 2.75, { style: 'glass' });                                              // tube right wall (opening below)
    add(wl, 0.56, wr + 0.18, 0.42, { thick: 0.03, restitution: 0.15, style: 'ramp' });  // bottom ramp
    add(wr + 0.18, 0.42 - 0.005, 2.9, 0.27, { thick: 0.03, friction: 0.7, style: 'ramp' }); // out chute
    const supportFrame = { x: ox + xt, y: oy + y1, angle: 0, vx: 0, vy: 0, omega: 0 };
    const support = segment(-0.06, 0, 0.06, 0, { frame: supportFrame, thick: 0.02, friction: 0.3, restitution: 0, style: 'hidden' });
    cols.push(support);
    let turns = 0, t = 0, phase = 'idle', settle = 0, passed = false, through = false, lastS = null, endTimer = 0;
    const supportHeight = (rho, ang, y) => {
      const ov = holeR - chord(rho, ang);
      if (ov >= R) return -Infinity;
      if (ov <= 0) return y + R;
      return y + Math.sqrt(R * R - ov * ov);
    };
    const node = {
      colliders: cols,
      input: { x: ox, y: oy + 2.3 },
      output: { x: ox + 2.9, y: oy + 0.27 },
      spawn: { x: ox + xt, y: oy + y1 + R + 0.003 },
      geometry: { ox, oy, xt, y1, y2, ...g },
      mech: { settings: s, gr: s.drivenB / s.driverA, ...g },
      phase, failed: null, passed: false, visual: {},
    };
    const inTube = (c) => c && Math.abs(c.x - (ox + xt)) < 0.2 && c.y > oy + y2 - 0.05 && c.y < oy + 2.7;
    node.readyToArm = (c, dt) => {
      if (node.phase !== 'idle' || !inTube(c)) { settle = 0; return false; }
      settle = Math.hypot(c.vx, c.vy) < 0.1 ? settle + dt : 0;
      return settle > 0.3;
    };
    node.arm = () => { node.phase = 'running'; t = 0; };
    node.isLoaded = inTube;
    node.update = (dt, c) => {
      if (node.phase === 'running') {
        t += dt;
        turns = Math.min(cfg.motorTurns, turns + speed * ramp(t, 0.4) * dt);
        if (turns >= cfg.motorTurns) { node.phase = 'stopped'; endTimer = 0; }
      } else if (node.phase === 'stopped') {
        endTimer += dt;
        if (!through && endTimer > 1.2) node.failed = { code: 'misaligned', text: 'The motor stopped, and the two holes never lined up under the tube at the same time.' };
      }
      const [a, b] = holeOffsets(cfg, s, turns);
      // support for the ball inside the tube (vertical model of two stacked plates)
      if (c && !through && c.y < oy + y2 - 0.01) through = true;
      let S = -Infinity;
      if (!through) S = Math.max(supportHeight(g.rhoA, a, oy + y1), supportHeight(g.rhoB, b, oy + y2));
      if (Number.isFinite(S) && c && c.y > S - 0.06) {
        support.enabled = true;
        supportFrame.y = S - R - 0.02;
        supportFrame.vy = lastS != null && Number.isFinite(lastS) && dt > 0 ? Math.max(-3, Math.min(3, (S - lastS) / dt)) : 0;
      } else support.enabled = false;
      lastS = S;
      if (c && !node.passed && c.x > ox + xt + 0.35 && c.y < oy + 0.9) node.passed = true;
      node.visual = { turnsA: turns, angleA: a, angleB: b, phase: node.phase, through };
    };
    node.busy = () => node.phase === 'running';
    node.missReason = () => node.failed ?? { code: 'misaligned', text: 'The holes never lined up while the motor was running.' };
    node.measured = () => ({ turns: Math.round(turns * 100) / 100, through });
    node.update(0, null);
    return node;
  },
};

// ------------------------------------------------------- sorting wheel
export const WHEEL = { cx: 1.3, cy: 2.0, rim: 0.78, shroud: 0.82, speed: 0.45, open: 0.34, pass: 3, fail: 13 };

export const wheel = {
  type: 'wheel', family: 'gear', title: 'Sorting Wheel', subtitle: 'Stop At The Exit Door',
  blurb: 'A crank turns the driver gear a set number of times. The big wheel turns with the driven gear. The exit door only opens if the pocket stops right in front of it.',
  width: 3.1,
  variables: () => [
    { key: 'driverA', role: 'driver', label: 'Crank Gear (Driver)', help: 'Teeth on the gear the crank turns', options: [12, 16, 24, 32], unit: 'teeth' },
    { key: 'drivenB', role: 'driven', label: 'Wheel Gear (Driven)', help: 'Teeth on the gear that turns the wheel', options: [16, 24, 32, 48, 64], unit: 'teeth' },
  ],
  generate(rng, cargo) {
    const cands = [];
    for (const N of [1, 2, 3]) for (const a of [12, 16, 24, 32]) for (const b of [16, 24, 32, 48, 64]) {
      const q = frac(N * a / b);
      const deg = q * 360;
      if (deg < 110 || deg > 200) continue;
      cands.push({ crankTurns: N, exitTurns: Math.round(q * 1e6) / 1e6, answer: { driverA: a, drivenB: b } });
    }
    return chooseConfig(wheel, cargo, rng.shuffle(cands));
  },
  numbers(cfg, s) {
    const gr = s.drivenB / s.driverA;
    const wheelTurns = cfg.crankTurns / gr;
    const stop = frac(wheelTurns);
    const diff = Math.abs(frac(stop - cfg.exitTurns + 0.5) - 0.5) * 360;
    return { gr, wheelTurns, stop, diffDeg: diff };
  },
  predict(cfg, s) {
    const n = wheel.numbers(cfg, s);
    const verdict = n.diffDeg <= WHEEL.pass ? 'pass' : n.diffDeg >= WHEEL.fail ? 'fail' : 'edge';
    return { verdict, code: 'stop', reason: `The wheel turns ${fractionText(Math.round(n.wheelTurns * 1000) / 1000)} turns and stops ${verdict === 'pass' ? 'at' : 'away from'} the exit door.`, ...n };
  },
  explain(cfg, s) {
    const n = wheel.numbers(cfg, s);
    return {
      ma: { label: 'Gear Ratio', expr: `{driven|Driven Teeth} ÷ {driver|Driver Teeth} = {driven|${s.drivenB}} ÷ {driver|${s.driverA}}`, value: `${fractionText(n.gr)}  (${ratioText(s.drivenB, s.driverA)})` },
      rows: [
        { term: 'driven-gear', label: 'Wheel Turns', expr: `{driver|Crank Turns} ÷ Gear Ratio = {driver|${cfg.crankTurns}} ÷ ${fractionText(n.gr)}`, value: `{driven|${fractionText(Math.round(n.wheelTurns * 1000) / 1000)} turns}`, given: `Exit door: ${fractionText(cfg.exitTurns)} turn (or ${fractionText(cfg.exitTurns + 1)}, ${fractionText(cfg.exitTurns + 2)}…)`, ok: n.diffDeg <= WHEEL.pass },
      ],
    };
  },
  build(cfg, s, cargo, ox, oy) {
    const { cx, cy, rim, shroud, speed } = WHEEL;
    const gr = s.drivenB / s.driverA;
    const exitAng = cfg.exitTurns * TAU; // clockwise from the top
    const cols = [];
    const add = (ax, ay, bx, by, o = {}) => { const c = segment(ox + ax, oy + ay, ox + bx, oy + by, { thick: 0.02, ...o }); cols.push(c); return c; };
    const P = (ang, rad) => [cx + rad * Math.sin(ang), cy + rad * Math.cos(ang)];
    // feed and hopper (above the spinning pocket)
    add(0, 3.25 - 0.03, cx - 0.36, 3.05, { thick: 0.03, friction: 0.7, style: 'ramp' });
    add(cx - 0.36, 3.05, cx - 0.17, 2.85, { style: 'ramp' });
    add(cx + 0.42, 3.3, cx + 0.17, 2.85, { style: 'ramp' });
    // shroud around the lower part of the wheel, with a door at the exit
    const half = WHEEL.open / 2 / shroud + 0.04;
    const a0 = (60 / 360) * TAU, a1 = (300 / 360) * TAU;
    const arc = (from, to) => {
      const n = Math.max(2, Math.ceil((to - from) / 0.12));
      for (let i = 0; i < n; i++) {
        const p = P(from + (to - from) * i / n, shroud), q = P(from + (to - from) * (i + 1) / n, shroud);
        add(p[0], p[1], q[0], q[1], { friction: 0.15, restitution: 0.1, style: 'shroud' });
      }
    };
    arc(a0, exitAng - half);
    arc(exitAng + half, a1);
    const gL = P(exitAng - half, shroud), gR = P(exitAng + half, shroud);
    const door = add(gL[0], gL[1], gR[0], gR[1], { friction: 0.15, restitution: 0.1, style: 'door' });
    // exit chute: two short side walls then a ramp to the output
    const dir = [Math.sin(exitAng), Math.cos(exitAng)];
    const sideA = P(exitAng - half, shroud), sideB = P(exitAng + half, shroud);
    const ext = 0.32;
    add(sideA[0], sideA[1], sideA[0] + dir[0] * ext, sideA[1] + dir[1] * ext, { style: 'ramp' });
    add(sideB[0], sideB[1], sideB[0] + dir[0] * ext, sideB[1] + dir[1] * ext, { style: 'ramp' });
    const mouth = [cx + (shroud + ext) * dir[0], cy + (shroud + ext) * dir[1]];
    const outX = 3.1, outY = 0.25;
    const startX = Math.min(mouth[0] - 0.35, cx + 0.2);
    const startY = Math.min(mouth[1] - 0.25, cy - 1.0);
    add(startX, startY, outX, outY, { thick: 0.03, friction: 0.7, style: 'ramp' });
    add(startX, startY, startX - 0.02, startY + 0.5, { style: 'post' });
    // wheel pocket (rotates with the wheel)
    const wf = { x: ox + cx, y: oy + cy, angle: 0, vx: 0, vy: 0, omega: 0 };
    const pk = [
      segment(-0.16, 0.4, 0.16, 0.4, { frame: wf, thick: 0.02, friction: 0.4, style: 'hidden' }),
      segment(-0.155, 0.4, -0.155, 0.76, { frame: wf, thick: 0.02, friction: 0.2, style: 'hidden' }),
      segment(0.155, 0.4, 0.155, 0.76, { frame: wf, thick: 0.02, friction: 0.2, style: 'hidden' }),
    ];
    cols.push(...pk);
    let turnsIn = 0, t = 0, endTimer = 0, settle = 0;
    const node = {
      colliders: cols,
      input: { x: ox, y: oy + 3.25 },
      output: { x: ox + outX, y: oy + outY },
      spawn: { x: ox + cx, y: oy + cy + 0.42 + R + 0.003 },
      geometry: { ox, oy, cx, cy, rim, shroud, exitAng, half, mouth, startX, startY, outX, outY },
      mech: { settings: s, gr },
      phase: 'idle', failed: null, passed: false, visual: {},
    };
    const wheelAngle = () => (turnsIn / gr) * TAU;
    const inPocket = (c) => {
      if (!c) return false;
      const ang = wheelAngle();
      const px = cx + 0.55 * Math.sin(ang), py = cy + 0.55 * Math.cos(ang);
      return Math.hypot(c.x - (ox + px), c.y - (oy + py)) < 0.3;
    };
    node.isLoaded = inPocket;
    node.readyToArm = (c, dt) => {
      if (node.phase !== 'idle' || !inPocket(c)) { settle = 0; return false; }
      settle = Math.hypot(c.vx, c.vy) < 0.1 ? settle + dt : 0;
      return settle > 0.3;
    };
    node.arm = () => { node.phase = 'running'; t = 0; };
    node.update = (dt, c) => {
      let wSpeed = 0;
      if (node.phase === 'running') {
        t += dt;
        const step = speed * ramp(t, 0.4) * dt;
        turnsIn = Math.min(cfg.crankTurns, turnsIn + step);
        wSpeed = step / dt;
        if (turnsIn >= cfg.crankTurns) { node.phase = 'stopped'; endTimer = 0; door.enabled = false; }
      } else if (node.phase === 'stopped') {
        endTimer += dt;
        if (!node.passed && endTimer > 2.0) {
          const diff = Math.abs(frac((turnsIn / gr) - cfg.exitTurns + 0.5) - 0.5);
          node.failed = { code: 'wrong-stop', text: `The wheel stopped ${fractionText(Math.round(diff * 24) / 24)} of a turn away from the exit door, so the pocket stayed shut.` };
        }
      }
      const ang = wheelAngle();
      wf.angle = -ang; wf.omega = -(wSpeed / gr) * TAU;
      if (c && !node.passed && c.y < oy + node.geometry.startY + 0.2 && c.x > ox + node.geometry.startX && c.x < ox + outX + 0.1) node.passed = true;
      node.visual = { crankTurns: turnsIn, wheelAngle: ang, doorOpen: node.phase === 'stopped' ? Math.min(1, endTimer / 0.25) : 0, phase: node.phase };
    };
    node.busy = () => node.phase === 'running';
    node.missReason = () => node.failed ?? { code: 'wrong-stop', text: 'The pocket did not stop at the exit door.' };
    node.measured = () => ({ wheelTurns: Math.round((turnsIn / gr) * 1000) / 1000, exitTurns: cfg.exitTurns });
    node.update(0, null);
    return node;
  },
};
