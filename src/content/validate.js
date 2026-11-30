// Checks content before the game uses it, describes changes in plain English, and merges
// Workshop edits. Used by the Workshop (live, as the teacher edits) and `npm run content:import`.
import { MACHINES, MACHINE_ORDER } from '../sim/machines/index.js';
import { COACH_RULES } from '../ui/coach.js';
import { CONTENT_FORMAT, termRefs } from './format.js';

const SMALL = new Set(['a', 'an', 'and', 'as', 'at', 'but', 'by', 'for', 'in', 'of', 'on', 'or', 'the', 'to', 'vs', 'with', 'per']);
export function isTitleCase(s) {
  return String(s).split(/[\s–—]+/).filter(Boolean).every((w, i) => w.split('-').every((part) => {
    if (part.startsWith('(')) return true; // abbreviations like (cm)
    const letters = part.replace(/^[^A-Za-z]+/, '');
    if (!letters || !/^[a-z]/.test(letters)) return true;
    return i > 0 && SMALL.has(letters.toLowerCase().replace(/[^a-z]/g, ''));
  }));
}

const str = (v) => typeof v === 'string' && v.trim().length > 0;

// Returns { errors, warnings }. Errors stop an import; warnings are worth a look.
export function validateContent(c) {
  const errors = [], warnings = [];
  const need = (ok, msg) => { if (!ok) errors.push(msg); return ok; };
  const heading = (s, where) => { if (str(s) && !isTitleCase(s)) warnings.push(`${where} “${s}” is not in Title Case.`); };
  if (!need(c && typeof c === 'object', 'The file has no content in it.')) return { errors, warnings };
  need(c.format === CONTENT_FORMAT && c.formatVersion === 1, 'This is not a Great Contraption content file (format version 1).');

  // levels
  const levels = c.levels ?? {};
  need(levels.tutorial, 'The Tutorial level is missing.');
  for (const [id, L] of Object.entries(levels)) {
    const name = L?.subtitle ?? id;
    if (!need(/^[a-z][a-z0-9-]*$/.test(id) && !id.startsWith('free-'), `Level id “${id}” must be lowercase letters, numbers, and dashes (and not start with “free-”).`)) continue;
    for (const k of ['title', 'subtitle', 'blurb']) need(str(L[k]), `${name}: the ${k} is empty.`);
    heading(L.title, `${name} title`); heading(L.subtitle, `${name} subtitle`);
    need(['learn', 'challenge'].includes(L.mode), `${name}: mode must be “learn” or “challenge”.`);
    if (!need(Array.isArray(L.nodes) && L.nodes.length >= 1 && L.nodes.length <= 16, `${name}: a level needs 1 to 16 machines.`)) continue;
    for (const t of L.nodes) need(MACHINES[t], `${name}: “${t}” is not a machine.`);
    if (L.nodes.every((t) => MACHINES[t])) for (const fam of ['lever', 'pulley', 'gear']) if (!L.nodes.some((t) => MACHINES[t].family === fam)) warnings.push(`${name} has no ${fam} machine. (The game's tests expect every level to have a lever, a pulley, and a gear.)`);
  }
  if (levels.tutorial) need(JSON.stringify(levels.tutorial.nodes) === '["seesaw","tackle","rack"]', 'The Tutorial must keep its machines (Seesaw, Block And Tackle, Rack And Pinion): the coach steps point at them.');
  need(Array.isArray(c.challengeOrder) && c.challengeOrder.length > 0, 'The challenge level order is missing.');
  for (const id of c.challengeOrder ?? []) need(levels[id]?.mode === 'challenge', `Challenge order lists “${id}”, which is not a challenge level.`);
  for (const [id, L] of Object.entries(levels)) if (L?.mode === 'challenge' && !(c.challengeOrder ?? []).includes(id)) warnings.push(`${L.subtitle ?? id} is a challenge level but is not in the challenge order, so students cannot reach it.`);

  // machines
  for (const t of MACHINE_ORDER) {
    const w = c.machines?.[t];
    if (!need(w, `Words for the ${t} machine are missing.`)) continue;
    for (const k of ['title', 'subtitle', 'blurb']) need(str(w[k]), `${t}: the ${k} is empty.`);
    heading(w.title, `${t} title`); heading(w.subtitle, `${t} subtitle`);
    const keys = new Set(MACHINES[t].variables({}).map((v) => v.key));
    for (const [k, v] of Object.entries(w.variables ?? {})) {
      if (!need(keys.has(k), `${w.title}: there is no setting called “${k}”.`)) continue;
      need(str(v?.label), `${w.title}: the “${k}” setting needs a label.`); heading(v?.label, `${w.title} setting`);
    }
  }
  for (const t of Object.keys(c.machines ?? {})) need(MACHINES[t], `“${t}” is not a machine.`);

  // coach
  const ids = Object.keys(COACH_RULES), got = (c.coach ?? []).map((s) => s.id);
  need(JSON.stringify(ids) === JSON.stringify(got), `The tutorial coach must have these steps in this order: ${ids.join(', ')}.`);
  for (const [i, s] of (c.coach ?? []).entries()) { need(str(s.title) && str(s.body), `Coach step ${i + 1} needs a title and text.`); heading(s.title, `Coach step ${i + 1} title`); }

  // glossary and formulas
  const gl = c.glossary ?? {};
  for (const [id, e] of Object.entries(gl)) {
    need(/^[a-z0-9-]+$/.test(id), `Glossary id “${id}” must be lowercase letters, numbers, and dashes.`);
    need(str(e?.term) && str(e?.def) && str(e?.group), `Glossary “${id}” needs a term, a definition, and a group.`);
    heading(e?.term, 'Glossary term'); heading(e?.group, 'Glossary group');
  }
  const refs = [...Object.entries(gl).map(([id, e]) => [`The “${e?.term ?? id}” definition`, e?.def]), ...(c.coach ?? []).map((s, i) => [`Coach step ${i + 1}`, `${s.body} ${s.hint ?? ''}`])];
  for (const [where, text] of refs) for (const r of termRefs(text ?? '')) need(gl[r], `${where} links to [[${r}]], which is not in the glossary.`);
  for (const [i, f] of (c.formulas ?? []).entries()) { need(str(f?.name) && str(f?.formula), `Formula ${i + 1} needs a name and a formula.`); heading(f?.name, 'Formula name'); }
  return { errors, warnings };
}

// ------------------------------------------------------------ changes
// Content as a flat map of path → value. Lists of plain values (a level's machines) are one value;
// lists of objects with ids (coach steps) are addressed by id; other lists by position.
const isLeaf = (v) => v === null || typeof v !== 'object' || (Array.isArray(v) && v.every((x) => x === null || typeof x !== 'object'));
export function flatten(v, path = [], out = new Map()) {
  if (isLeaf(v)) { out.set(JSON.stringify(path), v); return out; }
  if (Array.isArray(v)) v.forEach((x, i) => flatten(x, [...path, x?.id ?? i], out));
  else for (const k of Object.keys(v)) if (k !== 'about') flatten(v[k], [...path, k], out);
  return out;
}

const short = (v) => { const s = Array.isArray(v) ? v.join(', ') : String(v); return s.length > 80 ? `${s.slice(0, 77)}…` : s; };
function where(path, c) {
  const [top, a, b, d] = path;
  if (top === 'levels') return `${c.levels?.[a]?.subtitle ?? a} ${b === 'nodes' ? 'machines' : b}`;
  if (top === 'machines') return b === 'variables' ? `${c.machines?.[a]?.title ?? a} setting “${d}” ${path[4]}` : `${c.machines?.[a]?.title ?? a} ${b}`;
  if (top === 'coach') return `Coach step “${a}” ${b}`;
  if (top === 'glossary') return `Glossary “${c.glossary?.[a]?.term ?? a}” ${b ?? ''}`.trim();
  if (top === 'formulas') return `Formula ${Number(a) + 1} ${b}`;
  if (top === 'challengeOrder') return 'Challenge level order';
  return path.join(' ');
}

// Plain-English list of differences, plus which levels' puzzle numbers change.
export function describeChanges(before, after) {
  const A = flatten(before ?? {}), B = flatten(after ?? {}), lines = [], numbersChange = new Set();
  // Whole levels or glossary terms added or removed: one line each.
  const whole = new Set();
  for (const top of ['levels', 'glossary']) {
    const was = before?.[top] ?? {}, now = after?.[top] ?? {};
    for (const id of Object.keys(now)) if (!was[id]) { whole.add(`${top}|${id}`); lines.push(`Added ${top === 'levels' ? 'level' : 'glossary term'} “${now[id].title ?? now[id].term ?? id}”${top === 'levels' ? ` (${(now[id].nodes ?? []).length} machines)` : ''}`); if (top === 'levels') numbersChange.add(id); }
    for (const id of Object.keys(was)) if (!now[id]) { whole.add(`${top}|${id}`); lines.push(`Removed ${top === 'levels' ? 'level' : 'glossary term'} “${was[id].title ?? was[id].term ?? id}”`); }
  }
  for (const k of new Set([...A.keys(), ...B.keys()])) {
    const a = A.get(k), b = B.get(k), path = JSON.parse(k);
    if (JSON.stringify(a) === JSON.stringify(b) || whole.has(`${path[0]}|${path[1]}`)) continue;
    const label = where(path, b === undefined ? before : after);
    if (path[0] === 'levels' && path[2] === 'nodes') numbersChange.add(path[1]);
    if (a === undefined) lines.push(`Added ${label}: “${short(b)}”`);
    else if (b === undefined) lines.push(`Removed ${label} (was “${short(a)}”)`);
    else lines.push(`Changed ${label}: “${short(a)}” → “${short(b)}”`);
  }
  return { lines, numbersChange: [...numbersChange] };
}

// Three-way merge: the teacher's edits (base → edited) applied onto the repo's current content,
// so edits made against an older copy still land. A spot changed on both sides is a conflict.
export function mergeEdits(base, edited, current) {
  const Bs = flatten(base), E = flatten(edited), C = flatten(current), conflicts = [];
  const result = structuredClone(current);
  for (const k of new Set([...Bs.keys(), ...E.keys()])) {
    const b = JSON.stringify(Bs.get(k)), e = JSON.stringify(E.get(k)), c = JSON.stringify(C.get(k));
    if (b === e || e === c) continue;
    if (c !== b) { conflicts.push({ path: JSON.parse(k), base: Bs.get(k), edited: E.get(k), current: C.get(k) }); continue; }
    setPath(result, JSON.parse(k), E.get(k));
  }
  return { result: prune(result), conflicts };
}
function setPath(obj, path, value) {
  let o = obj;
  for (let i = 0; i < path.length - 1; i++) {
    const key = resolveKey(o, path[i]);
    if (o[key] == null) o[key] = typeof path[i + 1] === 'number' ? [] : {};
    o = o[key];
  }
  const last = resolveKey(o, path[path.length - 1]);
  if (value === undefined) { if (Array.isArray(o)) o[last] = undefined; else delete o[last]; } else o[last] = value;
}
function resolveKey(o, k) {
  if (Array.isArray(o) && typeof k === 'string') { const i = o.findIndex((x) => x?.id === k); return i >= 0 ? i : o.push({ id: k }) - 1; }
  return k;
}
const empty = (v) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0;
const prune = (v) => (Array.isArray(v) ? v.filter((x) => x !== undefined).map(prune)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, prune(x)]).filter(([, x]) => !empty(x))) : v);
