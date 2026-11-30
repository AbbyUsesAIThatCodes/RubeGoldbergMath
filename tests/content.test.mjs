// The content file (content/content.json) is valid, is what the game shows, and puzzle numbers are stable.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONTENT } from '../src/content/index.js';
import { stringifyContent, renderCoachText, contentHash } from '../src/content/format.js';
import { validateContent, describeChanges, mergeEdits } from '../src/content/validate.js';
import { MACHINES, MACHINE_ORDER } from '../src/sim/machines/index.js';
import { LEVELS, generateConfigs, freePlayLevel } from '../src/sim/levels.js';
import { GLOSSARY } from '../src/ui/vocab.js';
import { TUTORIAL_STEPS } from '../src/ui/coach.js';
import { sha256hex, utf8 } from '../src/log/sha256.js';

test('content.json is valid and written in the standard layout', () => {
  const { errors } = validateContent(CONTENT); // warnings (like Title Case) are shown by the import, not fatal
  assert.deepEqual(errors, []);
  assert.equal(readFileSync('content/content.json', 'utf8'), stringifyContent(CONTENT), 'run content through stringifyContent (the import command does this)');
});

test('the game shows the words from content.json', () => {
  for (const t of MACHINE_ORDER) {
    assert.equal(MACHINES[t].title, CONTENT.machines[t].title);
    for (const v of MACHINES[t].variables({})) assert.equal(v.label, CONTENT.machines[t].variables[v.key].label, `${t} ${v.key}`);
  }
  assert.equal(LEVELS.level2.title, CONTENT.levels.level2.title);
  assert.equal(GLOSSARY, CONTENT.glossary);
  assert.equal(TUTORIAL_STEPS.length, CONTENT.coach.length);
  assert.ok(TUTORIAL_STEPS.every((s) => s.next || s.wait || s.finish), 'every coach step knows what it waits for');
});

test('coach text markup: paragraphs, bold, vocabulary buttons, and escaping', () => {
  const html = renderCoachText('A **[[lever]]** & [[fulcrum|pivot]].\n\n<b>no</b>', GLOSSARY);
  assert.equal(html, '<p>A <b><button type="button" class="term" data-term="lever">Lever</button></b> &amp; <button type="button" class="term" data-term="fulcrum">pivot</button>.</p><p>&lt;b&gt;no&lt;/b&gt;</p>');
});

test('Workshop edits merge onto newer content, and clashes are caught', () => {
  const base = structuredClone(CONTENT), edited = structuredClone(CONTENT), current = structuredClone(CONTENT);
  edited.levels.level1.title = 'Teacher Title'; edited.coach[1].hint = 'New hint'; delete edited.glossary.torque;
  current.levels.level2.blurb = 'Changed in the repo meanwhile';
  const { result, conflicts } = mergeEdits(base, edited, current);
  assert.deepEqual(conflicts, []);
  assert.equal(result.levels.level1.title, 'Teacher Title');
  assert.equal(result.levels.level2.blurb, 'Changed in the repo meanwhile');
  assert.equal(result.coach[1].hint, 'New hint');
  assert.equal(result.glossary.torque, undefined);
  current.levels.level1.title = 'Repo Title';
  assert.equal(mergeEdits(base, edited, current).conflicts.length, 1);
  const { lines, numbersChange } = describeChanges(base, { ...edited, levels: { ...edited.levels, level3: { ...edited.levels.level3, nodes: ['seesaw'] } } });
  assert.ok(lines.some((l) => /Level 1 title/.test(l)) && lines.some((l) => /Removed glossary term “Torque”/.test(l)));
  assert.deepEqual(numbersChange, ['level3']);
  assert.notEqual(contentHash(base), contentHash(edited));
});

// Puzzle numbers come from machine code + game code. If this fingerprint changes, every student's
// Free Play numbers changed: only do that on purpose, between units, and update it here.
test('machine puzzle numbers are unchanged (fingerprint)', () => {
  const all = [];
  for (const t of MACHINE_ORDER) for (const c of ['ball', 'chicken', 'llama']) for (const code of ['GC-AAAA-BBBB-CCCC', 'GC-7Q2M-K9XD-4HPA']) all.push(generateConfigs(freePlayLevel(t), c, code, 1));
  assert.equal(sha256hex(utf8(JSON.stringify(all))).slice(0, 16), '6f7b9b1486b09ce4');
});
