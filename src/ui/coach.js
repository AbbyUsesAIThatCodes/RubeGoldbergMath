// Tutorial coach: guided steps that wait for the student to do each thing.
// The words come from content/content.json (coach); what each step waits for stays here, by step id.
import { CONTENT } from '../content/index.js';
import { renderCoachText } from '../content/format.js';
import { GLOSSARY } from './vocab.js';

export const COACH_RULES = {
  welcome: { next: true },
  'select-lever': { wait: (e) => e.type === 'select' && e.node === 0 },
  'read-lever': { wait: (e) => e.type === 'set' && e.node === 0 },
  'test-lever': { wait: (e) => e.type === 'test-part' && e.node === 0 && e.result === 'success' },
  'select-pulley': { wait: (e) => e.type === 'select' && e.node === 1 },
  'test-pulley': { wait: (e) => e.type === 'test-part' && e.node === 1 && e.result === 'success' },
  'select-gear': { wait: (e) => e.type === 'select' && e.node === 2 },
  'test-gear': { wait: (e) => e.type === 'test-part' && e.node === 2 && e.result === 'success' },
  run: { wait: (e) => e.type === 'run' && e.result === 'success' },
  done: { finish: true },
};

export const TUTORIAL_STEPS = CONTENT.coach.map((c) => ({
  id: c.id, title: c.title, ...(c.hint ? { hint: c.hint } : {}), ...COACH_RULES[c.id],
  body: () => renderCoachText(c.body, GLOSSARY),
}));
