import { seesaw, wheelbarrow, flipper } from './levers.js';
import { tackle, elevator, hoist } from './pulleys.js';
import { rack, rack2, holes, wheel } from './gears.js';

export const MACHINES = { seesaw, wheelbarrow, flipper, tackle, elevator, hoist, rack, rack2, holes, wheel };
export const MACHINE_ORDER = ['seesaw', 'wheelbarrow', 'flipper', 'tackle', 'elevator', 'hoist', 'rack', 'rack2', 'holes', 'wheel'];
export const FAMILY = {
  lever: { title: 'Lever', color: '#714896' },
  pulley: { title: 'Pulley', color: '#176b61' },
  gear: { title: 'Gear', color: '#b06a10' },
};
