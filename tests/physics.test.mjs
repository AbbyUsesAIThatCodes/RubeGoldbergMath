import test from 'node:test';
import assert from 'node:assert/strict';
import { PhysicsWorld, segment, createCargoBody, SUBSTEP, GRAVITY } from '../src/sim/physics.js';

const run = (world, seconds) => { for (let t = 0; t < seconds; t += SUBSTEP) world.step(SUBSTEP); };

test('a ball resting on a floor stays put', () => {
  const w = new PhysicsWorld();
  w.add(segment(-5, 0, 5, 0, { thick: 0.02 }));
  w.cargo = createCargoBody({ x: 0, y: 0.14, r: 0.12, mass: 1 });
  run(w, 2);
  assert.ok(Math.abs(w.cargo.y - 0.14) < 0.005, `y=${w.cargo.y}`);
  assert.ok(Math.abs(w.cargo.x) < 0.001);
});

test('a ball rolls down a slope a little slower than the ideal 5/7 g sin(theta) (small drag and rolling resistance are modeled)', () => {
  const w = new PhysicsWorld();
  const ang = 0.2;
  w.add(segment(0, 0, 20 * Math.cos(ang), -20 * Math.sin(ang), { thick: 0.02, friction: 0.9 }));
  w.cargo = createCargoBody({ x: 0.3, y: 0.14 - 0.3 * Math.tan(ang), r: 0.12, mass: 1 });
  run(w, 0.05);
  const x0 = w.cargo.x, v0 = Math.hypot(w.cargo.vx, w.cargo.vy);
  run(w, 1);
  const v1 = Math.hypot(w.cargo.vx, w.cargo.vy);
  const expected = (5 / 7) * GRAVITY * Math.sin(ang);
  const measured = v1 - v0;
  assert.ok(measured < expected && measured > expected * 0.85, `measured ${measured}, ideal ${expected}`);
  assert.ok(w.cargo.omega < 0, 'rolling to the right spins clockwise');
  assert.ok(w.cargo.x > x0);
});

test('a dropped ball bounces lower each time and settles', () => {
  const w = new PhysicsWorld();
  w.add(segment(-5, 0, 5, 0, { thick: 0.02, restitution: 0.5 }));
  w.cargo = createCargoBody({ x: 0, y: 1.5, r: 0.12, mass: 1 });
  let peak = 0, rising = false, peaks = [];
  for (let t = 0; t < 4; t += SUBSTEP) {
    w.step(SUBSTEP);
    if (w.cargo.vy > 0) { rising = true; peak = Math.max(peak, w.cargo.y); } else if (rising) { peaks.push(peak); peak = 0; rising = false; }
  }
  assert.ok(peaks.length >= 2);
  for (let i = 1; i < peaks.length; i++) assert.ok(peaks[i] < peaks[i - 1]);
  assert.ok(Math.abs(w.cargo.y - 0.14) < 0.01);
});

test('a moving platform carries the ball up with it', () => {
  const w = new PhysicsWorld();
  const frame = { x: 0, y: 0, angle: 0, vx: 0, vy: 0.5, omega: 0 };
  w.add(segment(-0.5, 0, 0.5, 0, { frame, thick: 0.02 }));
  w.cargo = createCargoBody({ x: 0, y: 0.14, r: 0.12, mass: 1 });
  for (let t = 0; t < 1; t += SUBSTEP) { frame.y += frame.vy * SUBSTEP; w.step(SUBSTEP); }
  assert.ok(Math.abs(w.cargo.y - (0.5 + 0.14)) < 0.02, `y=${w.cargo.y}`);
});

test('a ball does not tunnel through a thin wall at high speed', () => {
  const w = new PhysicsWorld();
  w.add(segment(1, -1, 1, 1, { thick: 0.02 }));
  w.cargo = createCargoBody({ x: 0, y: 0, r: 0.12, mass: 1 });
  w.cargo.vx = 12; w.cargo.vy = 0;
  run(w, 0.5);
  assert.ok(w.cargo.x < 1, `x=${w.cargo.x}`);
});
