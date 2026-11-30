// Prints everything students see that comes from content, plus every puzzle's numbers, as JSON.
// Used to prove a content refactor changes nothing:  node tools/content-snapshot.mjs > a.json
import { LEVELS, CHALLENGE_ORDER, generateConfigs, freePlayLevel } from '../src/sim/levels.js';
import { MACHINES, MACHINE_ORDER } from '../src/sim/machines/index.js';
import { CARGO } from '../src/sim/common.js';
import { GLOSSARY, FORMULAS } from '../src/ui/vocab.js';
import { TUTORIAL_STEPS } from '../src/ui/coach.js';

const out = { levels: LEVELS, challengeOrder: CHALLENGE_ORDER, machines: {}, glossary: GLOSSARY, formulas: FORMULAS, coach: [], configs: {} };
const seeds = ['GC-AAAA-BBBB-CCCC', 'GC-7Q2M-K9XD-4HPA', 'x', 'GC-ZZZZ-0000-1111'];
for (const t of MACHINE_ORDER) {
  const m = MACHINES[t], cfg = m.generate({ next: () => 0.5, shuffle: (a) => a, int: (a) => a }, CARGO.ball);
  out.machines[t] = { title: m.title, subtitle: m.subtitle, blurb: m.blurb, family: m.family, variables: m.variables(cfg).map(({ key, label, help, unit, role }) => ({ key, label, help, unit, role })) };
}
for (const s of TUTORIAL_STEPS) out.coach.push({ title: s.title, body: s.body(), hint: s.hint ?? null, next: !!s.next, finish: !!s.finish, wait: s.wait ? String(s.wait) : null });
const levels = [...Object.values(LEVELS), ...MACHINE_ORDER.map(freePlayLevel)];
for (const L of levels) for (const c of Object.keys(CARGO)) for (const seed of seeds) for (const v of (L.mode === 'free' ? [0, 1, 2] : [0]))
  out.configs[`${L.id}|${c}|${seed}|${v}`] = generateConfigs(L, c, seed, v);
console.log(JSON.stringify(out, null, 1));
