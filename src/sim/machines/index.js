import { seesaw, wheelbarrow, flipper } from './levers.js';
import { tackle, elevator, hoist } from './pulleys.js';
import { rack, rack2, holes, wheel } from './gears.js';
import { CONTENT } from '../../content/index.js';

export const MACHINES = { seesaw, wheelbarrow, flipper, tackle, elevator, hoist, rack, rack2, holes, wheel };
export const MACHINE_ORDER = ['seesaw', 'wheelbarrow', 'flipper', 'tackle', 'elevator', 'hoist', 'rack', 'rack2', 'holes', 'wheel'];
export const FAMILY = {
  lever: { title: 'Lever', color: '#714896' },
  pulley: { title: 'Pulley', color: '#176b61' },
  gear: { title: 'Gear', color: '#b06a10' },
};

// Words students see (title, subtitle, blurb, setting labels and help) come from content/content.json.
// The text inside each machine file is only a fallback; physics and puzzle numbers stay in code.
for (const [type, m] of Object.entries(MACHINES)) {
  const w = CONTENT.machines[type];
  if (!w) continue;
  for (const k of ['title', 'subtitle', 'blurb']) if (w[k] != null) m[k] = w[k];
  const variables = m.variables;
  m.variables = (cfg) => variables(cfg).map((v) => ({ ...v, ...(w.variables?.[v.key] ?? {}) }));
}
