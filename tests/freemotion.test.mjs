import test from 'node:test';
import assert from 'node:assert/strict';
import { LEVELS, generateConfigs, answerSettings, freePlayLevel } from '../src/sim/levels.js';
import { Contraption } from '../src/sim/contraption.js';
import { MACHINES } from '../src/sim/machines/index.js';
import { CARGO, allSettings } from '../src/sim/common.js';

// Free motion (Learn and Free Play): the selected gravity machine moves by its own physics
// with the passenger already loaded, and never kicks it out.
function preview(level, cargoId, configs, settings, i, init) {
  return new Contraption({ level, cargoId, configs, settings, mode: 'test', testIndex: i, nodeOptions: { [i]: { hold: true, init } } });
}
const run = (sim, seconds) => { for (let t = 0; t < seconds; t += 0.05) sim.previewStep(0.05); return sim; };

for (const type of ['seesaw', 'tackle', 'elevator']) {
  test(`${type}: free motion lifts when the effort wins, settles back when the load wins, and never kicks`, () => {
    for (const cargoId of ['ball', 'llama']) for (const seed of ['fm-1', 'fm-2', 'fm-3']) {
      const level = freePlayLevel(type), cargo = CARGO[cargoId];
      const configs = generateConfigs(level, cargoId, seed);
      const combos = allSettings(MACHINES[type].variables(configs[0]));
      const win = answerSettings(level, configs, cargoId)[0];
      const lose = combos.find((s) => MACHINES[type].predict(configs[0], s, cargo).code === 'stall');
      let sim = run(preview(level, cargoId, configs, [win], 0), 10);
      let n = sim.nodes[0];
      assert.ok(Math.abs(n.lift * 100 - configs[0].targetCm) < 1, `${type} ${cargoId} ${seed}: rose to ${n.lift * 100}, doorway ${configs[0].targetCm}`);
      assert.equal(n.phase, 'running', 'no kick in free motion');
      assert.ok(Math.abs(sim.world.cargo.y - n.visual.carrierY - 0.12) < 0.01, 'passenger rides the carrier');
      if (!lose) continue;
      sim = run(preview(level, cargoId, configs, [lose], 0, n.drive.state()), 6);
      n = sim.nodes[0];
      assert.ok(n.lift < 0.005, `${type} ${cargoId} ${seed}: settles back down (lift ${n.lift})`);
      assert.equal(n.failed, null, 'free motion never reports a failure');
    }
  });
}

test('the same settings still pass and fail normally outside free motion', () => {
  const level = LEVELS.tutorial, cargoId = 'chicken';
  const configs = generateConfigs(level, cargoId, 'fm-normal');
  const r = new Contraption({ level, cargoId, configs, settings: answerSettings(level, configs, cargoId), mode: 'test', testIndex: 0 }).runToEnd(40);
  assert.equal(r.status, 'success');
});
