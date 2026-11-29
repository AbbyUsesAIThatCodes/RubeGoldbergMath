import test from 'node:test';
import assert from 'node:assert/strict';
import { leverResult, pulleyResult, gearResult, exampleStart, exampleDefs, exampleKind } from '../src/ui/examples.js';
import { MACHINE_ORDER } from '../src/sim/machines/index.js';

test('every machine has an example whose start values are inside its ranges', () => {
  for (const type of MACHINE_ORDER) {
    const start = exampleStart(type);
    for (const d of exampleDefs(type)) {
      assert.ok(d.key in start, `${type} starts with ${d.key}`);
      assert.ok(start[d.key] >= d.min && start[d.key] <= d.max, `${type} ${d.key}`);
      assert.equal(Math.round((start[d.key] - d.min) / d.step) * d.step + d.min, start[d.key], `${type} ${d.key} on a step`);
    }
  }
});

test('each lever example starts as the right class and the effort winning', () => {
  const want = { seesaw: 'First-Class Lever', wheelbarrow: 'Second-Class Lever', flipper: 'Third-Class Lever' };
  for (const [type, cls] of Object.entries(want)) {
    const r = leverResult(exampleStart(type));
    assert.equal(r.cls, cls);
    assert.equal(r.winner, 'effort');
  }
});

test('lever example math: torque balance decides the winner', () => {
  const base = { xE: 0, xF: 100, xL: 300, load: 10 };
  assert.equal(leverResult({ ...base, effort: 20 }).winner, 'balanced'); // 20 × 100 = 10 × 200
  assert.equal(leverResult({ ...base, effort: 21 }).winner, 'effort');
  assert.equal(leverResult({ ...base, effort: 19 }).winner, 'load');
  const r = leverResult({ ...base, effort: 1 });
  assert.equal(r.ma, 0.5); assert.equal(r.need, 20);
  assert.equal(leverResult({ ...base, xF: 0, effort: 5 }).winner, 'none'); // fulcrum on top of the effort
  assert.equal(leverResult({ xF: 0, xL: 100, xE: 300, effort: 1, load: 1 }).cls, 'Second-Class Lever');
  assert.equal(leverResult({ xF: 0, xE: 100, xL: 300, effort: 1, load: 1 }).cls, 'Third-Class Lever');
});

test('pulley and gear example math', () => {
  assert.equal(pulleyResult({ strands: 4, load: 20, effort: 6, pull: 80 }).winner, 'effort');
  assert.equal(pulleyResult({ strands: 4, load: 20, effort: 5, pull: 80 }).winner, 'balanced');
  assert.equal(pulleyResult({ strands: 4, load: 20, effort: 4, pull: 80 }).winner, 'load');
  assert.equal(pulleyResult({ strands: 4, load: 20, effort: 6, pull: 80 }).rise, 20);
  assert.equal(gearResult({ a: 12, b: 24, turns: 2 }, 'pair').out, 1);
  assert.equal(gearResult({ a: 12, b: 24, turns: 2, travel: 30 }, 'rack').rack, 30);
  assert.equal(gearResult({ a: 12, b: 24, c: 12, d: 36, turns: 6 }, 'compound').gr, 6);
  assert.equal(exampleKind('holes'), 'pair'); assert.equal(exampleKind('rack2'), 'compound');
});
