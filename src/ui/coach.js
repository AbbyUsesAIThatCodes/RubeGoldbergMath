// Tutorial coach: guided steps that wait for the student to do each thing.
import { termButton as T } from './vocab.js';

export const TUTORIAL_STEPS = [
  {
    title: 'Welcome To The Workshop',
    body: () => `<p>This is a <b>${T('chain-reaction', 'chain reaction machine')}</b>. Each machine passes your passenger to the next one until it reaches the goal.</p><p>Pick a passenger at the top of the screen. Heavier passengers need more ${T('effort-force', 'effort force')}!</p><p>The yellow-and-black striped parts are ${T('hand-off-parts', 'hand-off parts')}. They just pass your passenger along. The math is in the levers, pulleys, and gears.</p>`,
    next: true,
  },
  {
    title: 'Meet Machine 1: A Lever',
    body: () => `<p>Click <b>machine 1, the Seesaw Lift</b>. You can click the machine itself or its number tag.</p>`,
    wait: (e) => e.type === 'select' && e.node === 0,
  },
  {
    title: 'Read The Lever',
    body: () => `<p>A ${T('lever')} turns around a ${T('fulcrum')}. The teal bar is the ${T('effort-arm', 'effort arm')}. The orange bar is the ${T('load-arm', 'load arm')}.</p><p><b>${T('mechanical-advantage', 'Mechanical advantage')} = effort arm ÷ load arm.</b></p><p>Move the <b>Effort Arm</b> slider and watch the arms and arrows change.</p>`,
    wait: (e) => e.type === 'set' && e.node === 0,
  },
  {
    title: 'Force Or Distance?',
    body: () => `<p>A bigger MA means you need <b>less force</b>, but the load moves a <b>shorter distance</b>. That is the ${T('trade-off', 'force–distance trade-off')}.</p><p>Find the fulcrum spot that lifts the carrier <b>exactly to the doorway</b> (check the yellow ruler) while the effort weight is still strong enough. Then press <b>Test This Part</b>.</p>`,
    wait: (e) => e.type === 'test-part' && e.node === 0 && e.result === 'success',
    hint: 'Use the math box: the lift must match the doorway height, and the effort weight must be bigger than the effort needed.',
  },
  {
    title: 'Machine 2: Block And Tackle',
    body: () => `<p>Nice lifting! Now click <b>machine 2</b>, a ${T('block-and-tackle', 'block and tackle')}.</p>`,
    wait: (e) => e.type === 'select' && e.node === 1,
  },
  {
    title: 'Count The Strands',
    body: () => `<p>Count the numbered ${T('supporting-strand', 'supporting strands')}. For pulleys, <b>MA = the number of supporting strands</b>.</p><p>More strands: the counterweight can be lighter, but the carrier rises <b>effort distance ÷ strands</b>. Choose strands so the carrier stops at the doorway, then test it.</p>`,
    wait: (e) => e.type === 'test-part' && e.node === 1 && e.result === 'success',
    hint: 'The counterweight falls a set distance. Divide that distance by the number of strands to find the lift.',
  },
  {
    title: 'Machine 3: Rack And Pinion',
    body: () => `<p>Last one! Click <b>machine 3</b>. Its ${T('gear', 'gears')} turn ${T('rotary-motion', 'rotary motion')} into ${T('linear-motion', 'linear motion')}.</p>`,
    wait: (e) => e.type === 'select' && e.node === 2,
  },
  {
    title: 'Gear Ratio',
    body: () => `<p><b>${T('gear-ratio', 'Gear ratio')} = driven teeth ÷ driver teeth.</b></p><p>The motor turns the ${T('driver-gear', 'driver')} a set number of times. The ${T('driven-gear', 'driven gear')} turns <b>motor turns ÷ gear ratio</b> times, and every pinion turn lifts the rack a set distance. Pick gears that lift to the doorway, then test.</p>`,
    wait: (e) => e.type === 'test-part' && e.node === 2 && e.result === 'success',
    hint: 'Lift = (motor turns ÷ gear ratio) × distance per pinion turn.',
  },
  {
    title: 'Run The Whole Contraption!',
    body: () => `<p>Every part works by itself. Now press <b>Run The Whole Machine</b> and watch the chain reaction!</p>`,
    wait: (e) => e.type === 'run' && e.result === 'success',
  },
  {
    title: 'Tutorial Complete',
    body: () => `<p>You used a <b>lever</b>, a <b>pulley</b>, and <b>gears</b>, and you matched force and distance with math. You are ready for the Challenge levels!</p>`,
    finish: true,
  },
];
