import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, generateConfigs, answerSettings, defaultSettings } from '../src/sim/levels.js';
import { Contraption, layoutLevel } from '../src/sim/contraption.js';
import { CARGO_ORDER } from '../src/sim/common.js';
import { MACHINES } from '../src/sim/machines/index.js';

test('levels have the requested shape: tutorial, simple, sophisticated, long', () => {
  assert.equal(LEVELS.tutorial.nodes.length, 3);
  assert.ok(LEVELS.level1.nodes.length < LEVELS.level2.nodes.length);
  assert.ok(LEVELS.level2.nodes.length < LEVELS.level3.nodes.length);
  assert.ok(LEVELS.level3.nodes.length >= 12);
  for (const fam of ['lever', 'pulley', 'gear']) for (const id of Object.keys(LEVELS)) assert.ok(LEVELS[id].nodes.some((t) => MACHINES[t].family === fam), `${id} needs a ${fam}`);
  assert.equal(new Set(LEVELS.level3.nodes).size, Object.keys(MACHINES).length, 'level 3 uses every machine');
});

test('layouts are sane: nothing below the floor, ramps slope downhill', () => {
  for (const id of Object.keys(LEVELS)) for (const cargoId of CARGO_ORDER) for (const seed of ['x', 'y', 'z']) {
    const level = LEVELS[id];
    const configs = generateConfigs(level, cargoId, seed);
    const L = layoutLevel(level, configs, cargoId);
    for (const p of L.nodes) assert.ok(p.oy >= -1e-9);
    assert.ok(L.goal.y > 0.05);
    for (let i = 1; i < L.nodes.length; i++) {
      const a = L.nodes[i - 1], b = L.nodes[i];
      const outY = a.oy + a.outY, inY = b.oy + b.inY, outX = a.ox + a.outX, inX = b.ox + b.inX;
      assert.ok(inX > outX, 'connector runs left to right');
      const slope = (outY - inY) / (inX - outX);
      assert.ok(slope > 0.08 && slope < 0.6, `slope ${slope}`);
      assert.ok(b.ox >= a.ox + a.width, 'machines do not overlap');
    }
  }
});

for (const id of Object.keys(LEVELS)) {
  test(`${id}: correct settings deliver every passenger to the goal`, () => {
    for (const cargoId of CARGO_ORDER) {
      const level = LEVELS[id];
      const configs = generateConfigs(level, cargoId, `lvl-${cargoId}`);
      const r = new Contraption({ level, cargoId, configs, settings: answerSettings(level, configs, cargoId) }).runToEnd(300);
      assert.equal(r.status, 'success', `${id} ${cargoId}: ${r.text}`);
    }
  });

  test(`${id}: one wrong machine stops the run at that machine`, () => {
    const level = LEVELS[id];
    const cargoId = 'chicken';
    const configs = generateConfigs(level, cargoId, 'wrong');
    const good = answerSettings(level, configs, cargoId), bad = defaultSettings(level, cargoId, configs);
    const k = Math.floor(level.nodes.length / 2);
    const settings = good.map((s, i) => (i === k ? bad[i] : s));
    const r = new Contraption({ level, cargoId, configs, settings }).runToEnd(300);
    assert.equal(r.status, 'fail');
    assert.equal(r.nodeIndex, k, `failed at ${r.nodeIndex} (${r.text})`);
    assert.ok(r.text.length > 10);
  });
}

test('testing one part runs only that machine', () => {
  const level = LEVELS.level1, cargoId = 'llama';
  const configs = generateConfigs(level, cargoId, 'iso');
  const settings = defaultSettings(level, cargoId, configs);
  settings[2] = answerSettings(level, configs, cargoId)[2];
  const ok = new Contraption({ level, cargoId, configs, settings, mode: 'test', testIndex: 2 }).runToEnd(40);
  assert.equal(ok.status, 'success');
  const bad = new Contraption({ level, cargoId, configs, settings, mode: 'test', testIndex: 0 }).runToEnd(40);
  assert.equal(bad.status, 'fail');
  assert.equal(bad.nodeIndex, 0);
});

test('mistakes look physical: the cargo actually falls or flies when a lift misses', () => {
  const level = LEVELS.tutorial, cargoId = 'ball';
  const configs = generateConfigs(level, cargoId, 'fall');
  const settings = answerSettings(level, configs, cargoId);
  const options = MACHINES.seesaw.variables(configs[0])[0].options;
  settings[0] = { fulcrum: options.find((o) => MACHINES.seesaw.predict(configs[0], { fulcrum: o }, { weight: 12 }).code === 'lift' && MACHINES.seesaw.predict(configs[0], { fulcrum: o }, { weight: 12 }).verdict === 'fail') };
  const sim = new Contraption({ level, cargoId, configs, settings, mode: 'test', testIndex: 0 });
  sim.runToEnd(40);
  assert.equal(sim.result.status, 'fail');
  assert.ok(['too-low', 'too-high'].includes(sim.result.code), sim.result.code);
  assert.ok(sim.world.cargo.y < sim.nodes[0].place.oy + 0.3, 'cargo ended up on the floor of the pit');
});
