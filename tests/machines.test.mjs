// The physics must agree with the math: for every machine, many random student
// seeds, and every passenger, each setting the math calls a pass must succeed in
// the simulation, and each setting the math calls a fail must fail.
import test from 'node:test';
import assert from 'node:assert/strict';
import { MACHINES, MACHINE_ORDER } from '../src/sim/machines/index.js';
import { freePlayLevel, generateConfigs, defaultSettings, solve } from '../src/sim/levels.js';
import { Contraption } from '../src/sim/contraption.js';
import { CARGO, CARGO_ORDER, allSettings } from '../src/sim/common.js';

const SEEDS = Number(process.env.MACHINE_SEEDS || 3);

for (const type of MACHINE_ORDER) {
  test(`${type}: physics agrees with the math for every setting`, () => {
    const level = freePlayLevel(type);
    let checked = 0;
    for (let seed = 1; seed <= SEEDS; seed++) for (const cargoId of CARGO_ORDER) {
      const configs = generateConfigs(level, cargoId, `test-${seed}`);
      const m = MACHINES[type];
      let combos = allSettings(m.variables(configs[0]));
      // big multi-variable machines: check every pass plus a sample of fails
      if (combos.length > 60) combos = combos.filter((s, i) => m.predict(configs[0], s, CARGO[cargoId]).verdict !== 'fail' || i % 9 === seed % 9);
      for (const s of combos) {
        const p = m.predict(configs[0], s, CARGO[cargoId]);
        if (p.verdict === 'edge') continue;
        const r = new Contraption({ level, cargoId, configs, settings: [s], mode: 'test' }).runToEnd(40);
        assert.equal(r.status === 'success', p.verdict === 'pass', `${type} ${cargoId} seed ${seed} ${JSON.stringify(s)}: math says ${p.verdict} (${p.reason}); physics says ${r.status} ${r.code ?? ''} ${r.text ?? ''}`);
        checked++;
      }
    }
    assert.ok(checked > 10);
  });

  test(`${type}: every generated puzzle has an answer and starts unsolved`, () => {
    const level = freePlayLevel(type);
    for (let seed = 0; seed < 40; seed++) for (const cargoId of CARGO_ORDER) {
      const configs = generateConfigs(level, cargoId, `gen-${seed}`);
      assert.ok(solve(type, configs[0], cargoId).length > 0);
      const d = defaultSettings(level, cargoId, configs)[0];
      assert.equal(MACHINES[type].predict(configs[0], d, CARGO[cargoId]).verdict, 'fail', 'the starting setting should not already work');
      const ex = MACHINES[type].explain(configs[0], d, CARGO[cargoId]);
      assert.ok(ex.ma.expr && ex.rows.length > 0);
    }
  });
}

test('different students get different numbers', () => {
  const level = freePlayLevel('seesaw');
  const seen = new Set();
  for (let i = 0; i < 30; i++) seen.add(JSON.stringify(generateConfigs(level, 'chicken', `student-${i}`)[0]));
  assert.ok(seen.size >= 5, `only ${seen.size} distinct seesaw puzzles`);
});

test('changing the passenger changes the force math', () => {
  const level = freePlayLevel('tackle');
  const a = generateConfigs(level, 'ball', 'same')[0], b = generateConfigs(level, 'llama', 'same')[0];
  assert.notEqual(a.effortWeight, b.effortWeight);
});
