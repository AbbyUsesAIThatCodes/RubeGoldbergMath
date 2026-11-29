import { LEVELS, generateConfigs, answerSettings } from '../src/sim/levels.js';
import { Contraption } from '../src/sim/contraption.js';
import { CARGO_ORDER } from '../src/sim/common.js';
for (const id of Object.keys(LEVELS)) for (const cargoId of CARGO_ORDER) for (const seed of ['a', 'b']) {
  const level = LEVELS[id];
  const configs = generateConfigs(level, cargoId, seed);
  const settings = answerSettings(level, configs, cargoId);
  const sim = new Contraption({ level, cargoId, configs, settings });
  const r = sim.runToEnd(300);
  console.log(id, cargoId, seed, r?.status, r?.nodeIndex, r?.type, r?.code, r?.text ?? '', sim.time.toFixed(1) + 's', 'h=' + sim.layout.top.toFixed(1), 'w=' + (sim.layout.right - sim.layout.left).toFixed(1));
}
