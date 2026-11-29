// Compare physics outcomes with math predictions for every machine setting.
import { MACHINES, MACHINE_ORDER } from '../src/sim/machines/index.js';
import { freePlayLevel, generateConfigs } from '../src/sim/levels.js';
import { Contraption } from '../src/sim/contraption.js';
import { CARGO, CARGO_ORDER, allSettings } from '../src/sim/common.js';

const types = process.argv[2] ? process.argv[2].split(',') : MACHINE_ORDER;
const seeds = Number(process.argv[3] || 3);
for (const type of types) {
  const level = freePlayLevel(type);
  let agree = 0, disagree = 0, edges = 0; const bad = [];
  for (let seed = 1; seed <= seeds; seed++) for (const cargoId of CARGO_ORDER) {
    const configs = generateConfigs(level, cargoId, 'cal' + seed);
    let combos = allSettings(MACHINES[type].variables(configs[0]));
    if (combos.length > 60) combos = combos.filter((s, i) => MACHINES[type].predict(configs[0], s, CARGO[cargoId]).verdict !== 'fail' || i % 7 === 0);
    for (const s of combos) {
      const p = MACHINES[type].predict(configs[0], s, CARGO[cargoId]);
      const sim = new Contraption({ level, cargoId, configs, settings: [s], mode: 'test' });
      const r = sim.runToEnd(40);
      const ok = r?.status === 'success';
      if (p.verdict === 'edge') { edges++; continue; }
      if ((p.verdict === 'pass') === ok) agree++;
      else { disagree++; bad.push({ seed, cargoId, s, pred: p.verdict, reason: p.reason, sim: r?.status, code: r?.code, text: r?.text, m: JSON.stringify(r?.measured) }); }
    }
  }
  console.log(`${type}: agree ${agree}, disagree ${disagree}, edge ${edges}`);
  for (const b of bad.slice(0, 8)) console.log('   ', JSON.stringify(b));
}
