// Shared "lift station" used by every lever, pulley, and rack machine.
// A carrier rides straight up a guide rail. The machine's drive decides how far
// and how fast it rises. When it stops, a gate drops and a spring kicker pushes
// the cargo across a gap toward a slot doorway. Too low: the cargo hits the wall
// under the slot and falls. Too high: it hits the wall above the slot and falls.

import { segment } from './physics.js';
import { CARGO_RADIUS as R, LIFT_WINDOW_CM } from './common.js';

export const LIFT = {
  cw: 0.27,          // carrier inner half-width
  floor0: 0.3,       // carrier floor height at the bottom stop (node-local)
  gap: 0.3,          // carrier edge to doorway wall
  slotClear: 0.07,   // extra room above the cargo inside the slot
  sillOffset: 0.105, // sill sits a little below the target floor height (the cargo drops while crossing)
  kickSpeed: 1.8,
  settleSpeed: 0.12,
};

// Node-local geometry for a lift whose carrier is centered at cx.
export function liftGeometry(cx, targetCm) {
  const { cw, floor0, gap, slotClear, sillOffset } = LIFT;
  const xw = cx + cw + 0.05 + gap;
  const S = floor0 + targetCm / 100 - sillOffset;
  const h = 2 * R + slotClear;
  const xOut = xw + 0.95;
  const yOut = S - 0.13;
  return { cx, xw, S, h, xOut, yOut, inX: cx - cw - 0.45, inY: floor0 + 0.08 };
}

export function createLiftNode({ ox, oy, cx, targetCm, drive, kickDelay = null, rackLimitCm = Infinity, hold = false, startRunning = false }) {
  const { cw, floor0 } = LIFT;
  const g = liftGeometry(cx, targetCm);
  const W = (x, y) => [ox + x, oy + y];
  const cols = [];
  const add = (ax, ay, bx, by, opts = {}) => { const [a1, a2] = W(ax, ay), [b1, b2] = W(bx, by); const s = segment(a1, a2, b1, b2, opts); cols.push(s); return s; };

  // feed shelf into the carrier
  add(g.inX, g.inY - 0.03, cx - cw - 0.04, floor0 - 0.03 + 0.005, { thick: 0.03, friction: 0.7, style: 'ramp' });
  // pit floor (ground)
  add(cx - cw - 0.6, -0.03, g.xw, -0.03, { thick: 0.03, tag: 'ground', restitution: 0.35, style: 'hidden' });
  // doorway wall below the slot, sill and outgoing chute
  add(g.xw, 0, g.xw, g.S, { thick: 0.03, restitution: 0.15, style: 'hidden' });
  add(g.xw, g.S - 0.03, g.xw + 0.3, g.S - 0.035, { thick: 0.03, friction: 0.7, style: 'sill' });
  add(g.xw + 0.3, g.S - 0.035, g.xOut, g.yOut - 0.03, { thick: 0.03, friction: 0.7, style: 'ramp' });
  // wall above the slot and the slot ceiling
  add(g.xw, g.S + g.h, g.xw, g.S + g.h + 1.4, { thick: 0.03, restitution: 0.15, style: 'hidden' });
  add(g.xw, g.S + g.h + 0.03, g.xw + 0.3, g.S + g.h + 0.03, { thick: 0.03, restitution: 0.15, style: 'hidden' });

  const carrier = { x: ox + cx, y: oy + floor0, angle: 0, vx: 0, vy: 0, omega: 0 };
  const kickF = { x: ox + cx - cw, y: oy + floor0, angle: 0, vx: 0, vy: 0, omega: 0 };
  const floor = segment(-cw - 0.04, -0.03, cw + 0.04, -0.03, { frame: carrier, thick: 0.03, friction: 0.8, restitution: 0.1, style: 'hidden' });
  const gate = segment(cw + 0.03, 0, cw + 0.03, 0.27, { frame: carrier, thick: 0.025, restitution: 0.2, style: 'hidden' });
  const kicker = segment(0, 0.005, 0, 0.21, { frame: kickF, thick: 0.025, enabled: false, restitution: 0.05, friction: 0.2, style: 'hidden' });
  cols.push(floor, gate, kicker);

  const node = {
    colliders: cols,
    input: { x: ox + g.inX, y: oy + g.inY },
    output: { x: ox + g.xOut, y: oy + g.yOut },
    spawn: { x: ox + cx + 0.05, y: oy + floor0 + R + 0.002 },
    geometry: { ...g, ox, oy, cw, floor0 },
    phase: 'idle', timer: 0, settle: 0,
    lift: 0, vlift: 0, kickX: -cw, gateOpen: 0, kickerUp: 0,
    drive,
    failed: null,
    passed: false,
    visual: {},
  };

  const inCarrier = (c) => c && Math.abs(c.x - carrier.x) < cw + 0.02 && c.y > carrier.y && c.y < carrier.y + 0.45;

  node.isLoaded = (c) => inCarrier(c);
  node.readyToArm = (c, dt) => {
    if (node.phase !== 'idle' || !inCarrier(c)) { node.settle = 0; return false; }
    if (Math.hypot(c.vx, c.vy) < LIFT.settleSpeed) node.settle += dt; else node.settle = 0;
    return node.settle > 0.25;
  };
  node.arm = () => { node.phase = 'arming'; node.timer = 0; kicker.enabled = true; };

  node.update = (dt, c) => {
    node.timer += dt;
    const loaded = inCarrier(c);
    if (node.phase === 'arming') {
      node.kickerUp = Math.min(1, node.timer / 0.25);
      if (node.timer > 0.3) { node.phase = 'running'; node.timer = 0; drive.start?.(); }
    } else if (node.phase === 'running') {
      const r = drive.step(dt, loaded);
      node.vlift = dt > 0 ? (r.lift - node.lift) / dt : 0;
      node.lift = r.lift;
      if (r.fail) { if (!hold) { node.failed = r.fail; node.phase = 'stalled'; node.vlift = 0; } }
      else if (node.lift * 100 > rackLimitCm) { node.phase = 'derailed'; node.failed = { code: 'derail', text: 'The rack ran past the end of its teeth, slipped off the pinion, and dropped.' }; }
      else if (r.done && !hold) { node.phase = 'stopped'; node.timer = 0; node.vlift = 0; node.stopVelocity = r.impactSpeed ?? 0; }
    } else if (node.phase === 'derailed') {
      node.vlift -= 9.8 * dt;
      node.lift = Math.max(0, node.lift + node.vlift * dt);
      if (node.lift === 0) node.vlift = 0;
    } else if (node.phase === 'stopped') {
      const still = c && Math.hypot(c.vx - 0, c.vy) < 0.25;
      if (kickDelay != null ? node.timer >= kickDelay : (node.timer > 0.45 && still) || node.timer > 2.5) { node.phase = 'kicking'; node.timer = 0; gate.enabled = false; }
    } else if (node.phase === 'kicking') {
      node.gateOpen = Math.min(1, node.timer / 0.05); // visual: the gate drops into a slot in the floor
      if (node.timer > 0.06) node.kickX = Math.min(cw + 0.08, node.kickX + LIFT.kickSpeed * dt);
      if (node.kickX >= cw + 0.08) { node.phase = 'done'; node.timer = 0; }
    } else if (node.phase === 'done') {
      node.kickX = Math.max(-cw, node.kickX - 0.8 * dt);
      kicker.enabled = false;
      if (node.kickX <= -cw) node.kickerUp = Math.max(0, node.kickerUp - dt / 0.25); // visual: folds back down
    }
    // drive the carrier and kicker frames
    carrier.y = oy + floor0 + node.lift; carrier.vy = node.vlift;
    kickF.y = carrier.y; kickF.vy = carrier.vy;
    const kickVel = node.phase === 'kicking' && node.timer > 0.06 && node.kickX < cw + 0.08 ? LIFT.kickSpeed : 0;
    kickF.x = carrier.x + node.kickX; kickF.vx = kickVel;
    if (c && !node.passed && c.x > ox + g.xw + 0.2 && c.y > oy + g.S - 0.15) node.passed = true;
    node.visual = { carrierY: carrier.y, lift: node.lift, kickX: node.kickX, kickerUp: node.kickerUp, gateOpen: node.gateOpen, phase: node.phase, ...(drive.visual?.() ?? {}) };
  };

  node.busy = () => ['arming', 'running', 'stopped', 'kicking'].includes(node.phase);

  node.missReason = () => {
    const liftCm = node.lift * 100;
    if (node.failed) return node.failed;
    if (node.phase === 'idle') return { code: 'never-arrived', text: 'The cargo never settled into the carrier.' };
    if (liftCm < targetCm - LIFT_WINDOW_CM) return { code: 'too-low', text: `The carrier stopped ${Math.round(targetCm - liftCm)} cm below the doorway, so the cargo hit the wall under the slot.` };
    if (liftCm > targetCm + LIFT_WINDOW_CM) return { code: 'too-high', text: `The carrier stopped ${Math.round(liftCm - targetCm)} cm above the doorway, so the cargo hit the wall over the slot.` };
    if (node.phase === 'done' || node.phase === 'kicking') return { code: 'bounced', text: 'The cargo was bouncing when the kicker fired and missed the doorway.' };
    return { code: 'missed', text: 'The cargo missed the doorway.' };
  };
  node.measured = () => ({ liftCm: Math.round(node.lift * 1000) / 10, targetCm });
  node.hold = hold;
  if (startRunning) {
    // Free-motion preview: the passenger is already loaded and the latch is off.
    node.phase = 'running'; node.kickerUp = 1; kicker.enabled = true;
    node.lift = drive.initialLift?.() ?? 0;
  }
  node.update(0, null);
  return node;
}
