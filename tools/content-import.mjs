// Brings a Workshop export into the game in one step.
//
//   npm run content:import -- path/to/contraption-edits.json            merge, check, keep if it passes
//   npm run content:import -- path/to/contraption-edits.json --dry-run  just show what would change
//   npm run content:import -- file.json --quick                         skip the browser checks
//
// What it does:
//   1. Reads the file (a Workshop export, or a whole content.json).
//   2. Applies the teacher's edits onto content/content.json. Edits made against an older copy still
//      land; a spot that changed on both sides is a conflict and stops the import.
//   3. Validates the result and prints every change in plain English, including which levels'
//      puzzle numbers will change for students.
//   4. Writes content/content.json, then runs the unit tests, a soak of any level whose machines
//      changed, and (unless --quick) a fresh build with the browser checks.
//   5. If any check fails, puts the old content back. If all pass, records the changes in
//      docs/CONTENT_CHANGES.md. It never commits, merges, or publishes.
import { readFile, writeFile, appendFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { stringifyContent, contentHash, EDITS_FORMAT, CONTENT_FORMAT } from '../src/content/format.js';
import { validateContent, describeChanges, mergeEdits } from '../src/content/validate.js';

const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith('--'));
const dry = args.includes('--dry-run'), quick = args.includes('--quick');
const PATH = 'content/content.json';
const say = (s = '') => console.log(s);
const stop = (msg) => { console.error(`\n✖ ${msg}`); process.exit(1); };

if (!file) stop('Give the Workshop file to import:  npm run content:import -- contraption-edits.json');
if (!existsSync(file)) stop(`Cannot find ${file}.`);
let incoming;
try { incoming = JSON.parse((await readFile(file, 'utf8')).replace(/^﻿/, '')); } catch (e) { stop(`${file} is not readable JSON (${e.message}).`); }

const currentText = await readFile(PATH, 'utf8');
const current = JSON.parse(currentText);
let next, conflicts = [];
if (incoming.format === EDITS_FORMAT) {
  say(`Workshop export from ${incoming.exportedAt ?? 'an unknown time'}${incoming.note ? `: “${incoming.note}”` : ''}`);
  const sameBase = contentHash(incoming.base) === contentHash(current);
  say(sameBase ? 'It was made from the current game content.' : 'It was made from an older copy of the content: merging the teacher’s edits onto the current copy.');
  ({ result: next, conflicts } = mergeEdits(incoming.base, incoming.content, current));
} else if (incoming.format === CONTENT_FORMAT) {
  say('A whole content file: it replaces the current content.');
  next = incoming;
} else stop('This file is not a Workshop export or a content file.');

if (conflicts.length) {
  say(`\n${conflicts.length} spot(s) were changed both in the Workshop and in the repo since the Workshop copy was made:`);
  for (const c of conflicts) say(`  • ${c.path.join(' › ')}\n      repo now: ${JSON.stringify(c.current)}\n      Workshop: ${JSON.stringify(c.edited)}`);
  stop('Resolve these (re-export from an up-to-date Workshop, or edit content.json) and import again.');
}

next.about = current.about;
const { errors, warnings } = validateContent(next);
const { lines, numbersChange } = describeChanges(current, next);
say(`\n${lines.length ? `${lines.length} change(s):` : 'No changes: the game already has this content.'}`);
for (const l of lines) say(`  • ${l}`);
if (numbersChange.length) say(`\n⚠ Puzzle numbers change for: ${numbersChange.join(', ')}. Students partway through these levels will get new numbers.`);
for (const w of warnings) say(`  ⚠ ${w}`);
if (errors.length) { for (const e of errors) say(`  ✖ ${e}`); stop(`${errors.length} problem(s) must be fixed in the Workshop first.`); }
if (!lines.length || dry) process.exit(0);

await writeFile(PATH, stringifyContent(next));
const run = (cmd, env = {}) => { say(`\n▶ ${cmd}`); return spawnSync(cmd, { shell: true, stdio: 'inherit', env: { ...process.env, ...env } }).status === 0; };
const checks = [['unit tests', () => run('npm test')]];
if (numbersChange.length) checks.push([`soak of ${numbersChange.join(', ')}`, () => run('node tools/soak.mjs --codes 60 --layout 1000', { SOAK_LEVELS: numbersChange.join(',') })]);
if (!quick) checks.push(['build and browser checks', () => run('npm run build') && run('node tests/browser.mjs')]);
for (const [name, fn] of checks) {
  if (!fn()) { await writeFile(PATH, currentText); stop(`The ${name} failed, so the old content was put back. Nothing changed.`); }
}
const stamp = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
await appendFile('docs/CONTENT_CHANGES.md', `\n## ${stamp} · content ${contentHash(next)}\n\nFrom \`${file.split(/[\\/]/).pop()}\`${incoming.note ? `: ${incoming.note}` : ''}. Checks: ${checks.map(([n]) => n).join(', ')}.\n\n${lines.map((l) => `- ${l}`).join('\n')}\n${numbersChange.length ? `\nPuzzle numbers changed for: ${numbersChange.join(', ')}.\n` : ''}`);
say(`\n✔ Imported. content/content.json is now ${contentHash(next)}; the changes are listed in docs/CONTENT_CHANGES.md.`);
say('  Next: commit on a branch and open a PR; publishing still goes through npm run release.');
