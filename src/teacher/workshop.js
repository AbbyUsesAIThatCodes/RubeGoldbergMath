// Teacher Workshop: answer key, machine inspector, and an editor for the game's words and levels.
// Built into teacher/Workshop.html (one file that works when opened from disk). Not on the student site.
import { CONTENT, CONTENT_HASH } from '../content/index.js';
import { contentHash, renderCoachText, EDITS_FORMAT, CONTENT_FORMAT, stringifyContent } from '../content/format.js';
import { validateContent, describeChanges } from '../content/validate.js';
import { MACHINES, MACHINE_ORDER, FAMILY } from '../sim/machines/index.js';
import { generateConfigs, answerSettings, freePlayLevel } from '../sim/levels.js';
import { CARGO, CARGO_ORDER, allSettings } from '../sim/common.js';
import { Contraption } from '../sim/contraption.js';
import { isSessionId, newSessionId } from '../log/codec.js';
import { givens } from '../ui/givens.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rich = (s) => esc(s).replace(/\{(effort|load|fulcrum|driver|driven)\|([^{}]*)\}/g, '<span class="role role-$1">$2</span>');
const CARGO_ICON = { ball: '🏓', chicken: '🐔', llama: '🦙' };
const randomCode = () => newSessionId();
const STORE = 'gc-workshop-v1';

// ------------------------------------------------------------------ state
// base = the content these edits started from; edited = the teacher's working copy.
let base = structuredClone(CONTENT), edited = structuredClone(CONTENT), note = '';
try {
  const saved = JSON.parse(localStorage.getItem(STORE) ?? 'null');
  if (saved?.base && saved?.edited) ({ base, edited, note = '' } = saved);
} catch { /* nothing saved yet */ }
const save = () => { try { localStorage.setItem(STORE, JSON.stringify({ base, edited, note })); } catch { /* private window */ } };

function getPath(obj, path) { return path.reduce((o, k) => o?.[k], obj); }
function setPath(obj, path, v) { const last = path[path.length - 1]; const o = getPath(obj, path.slice(0, -1)); if (v === undefined) delete o[last]; else o[last] = v; }
const changed = (path) => JSON.stringify(getPath(base, path)) !== JSON.stringify(getPath(edited, path));
const mTitle = (t) => edited.machines?.[t]?.title ?? MACHINES[t].title;

// ------------------------------------------------------------------ tabs
function showTab(id) {
  $$('nav [role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === id)));
  $$('section.tab').forEach((s) => s.classList.toggle('on', s.id === `tab-${id}`));
  if (id === 'export') renderExport();
  if (id === 'words') renderWords();
}
$$('nav [role=tab]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));

function refreshStatus() {
  const { lines } = describeChanges(base, edited);
  const { errors } = validateContent(edited);
  const c = $('#change-count'); c.hidden = !lines.length; c.textContent = lines.length;
  $('#status').innerHTML = `${lines.length ? `<span class="pill warn">${lines.length} unsaved change${lines.length === 1 ? '' : 's'} to export</span>` : '<span class="pill good">No edits yet</span>'}${errors.length ? ` <span class="pill bad">${errors.length} problem${errors.length === 1 ? '' : 's'}</span>` : ''}<span class="fine">Game content ${CONTENT_HASH}</span>`;
}

// ------------------------------------------------------------------ answer key
function fillSelect(sel, items, value) { sel.innerHTML = items.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join(''); if (value != null) sel.value = value; }
const GAME_LEVELS = () => Object.entries(CONTENT.levels).map(([id, L]) => [id, `${L.subtitle}: ${L.title}`]);
const CARGOS = CARGO_ORDER.map((c) => [c, `${CARGO_ICON[c] ?? ''} ${CARGO[c].name} the ${CARGO[c].kind} (${CARGO[c].weight} N)`]);

function settingText(type, cfg, s) {
  return MACHINES[type].variables(cfg).map((v) => `<b>${esc(edited.machines?.[type]?.variables?.[v.key]?.label ?? v.label)}</b> = ${esc(s[v.key])}${v.unit ? ` ${esc(v.unit)}` : ''}`).join('<br>');
}

function renderAnswers() {
  const code = $('#ak-code').value.trim().toUpperCase(), levelId = $('#ak-level').value, cargoId = $('#ak-cargo').value;
  const out = $('#ak-out');
  if (!code) { out.innerHTML = '<p class="muted">Type a game code to see that student\'s answers.</p>'; return; }
  if (!isSessionId(code)) { out.innerHTML = '<p class="banner warn">That does not look like a game code. Game codes look like <span class="mono">GC-7Q2M-K9XD-4HPA</span> (no letter O, I, or number 0 or 1).</p>'; return; }
  const level = { id: levelId, ...CONTENT.levels[levelId] };
  const configs = generateConfigs(level, cargoId, code);
  const answers = answerSettings(level, configs, cargoId);
  const rows = level.nodes.map((type, i) => {
    const m = MACHINES[type], cfg = configs[i], p = m.predict(cfg, answers[i], CARGO[cargoId]);
    const others = allSettings(m.variables(cfg)).filter((s) => m.predict(cfg, s, CARGO[cargoId]).verdict === 'pass').length;
    return `<tr><td>${i + 1}</td><td><b>${esc(mTitle(type))}</b><br><small class="muted">${esc(FAMILY[m.family].title)}</small></td><td>${givens(type, cfg, CARGO[cargoId]).map(([k, v]) => `${esc(k)}: <b>${esc(v)}</b>`).join('<br>')}</td><td>${settingText(type, cfg, answers[i])}${others > 1 ? `<br><small class="muted">${others} settings work</small>` : ''}</td><td><span class="pill ${p.verdict === 'pass' ? 'good' : 'bad'}">${p.verdict === 'pass' ? 'Works' : 'Check'}</span><br><small>${esc(p.reason ?? '')}</small></td></tr>`;
  }).join('');
  out.innerHTML = `<p>Answers for <b class="mono">${esc(code)}</b> · ${esc(level.subtitle)}: ${esc(level.title)} · ${esc(CARGO[cargoId].title)}. <span class="fine">Changing the passenger changes the numbers, so check the passenger the student used.</span></p>
    <table class="answer-table"><thead><tr><th>#</th><th>Machine</th><th>Given Numbers</th><th>Answer</th><th>Result</th></tr></thead><tbody>${rows}</tbody></table>`;
}

// ------------------------------------------------------------------ inspector
let inspectSel = null, physics = null;
function inspectCtx() {
  const type = $('#in-type').value, cargoId = $('#in-cargo').value, code = $('#in-code').value.trim() || 'sample', variant = Number($('#in-variant').value);
  const level = freePlayLevel(type);
  const cfg = generateConfigs(level, cargoId, code, variant)[0];
  return { type, cargoId, code, variant, level, cfg, m: MACHINES[type], cargo: CARGO[cargoId] };
}

function mathPanel(ctx, s) {
  const ex = ctx.m.explain(ctx.cfg, s, ctx.cargo);
  return `<div class="math"><div class="mrow"><span class="lbl">${esc(ex.ma.label ?? 'Mechanical Advantage')}</span>${rich(ex.ma.expr)} = <b>${rich(ex.ma.value)}</b></div>${ex.rows.map((r) => `<div class="mrow"><span class="lbl">${esc(r.label)}</span>${rich(r.expr)} = <span class="${r.ok === undefined ? '' : r.ok ? 'ok' : 'no'}">${rich(r.value)}</span>${r.given ? `<span class="given">${rich(r.given)}</span>` : ''}</div>`).join('')}</div>`;
}

function renderInspector() {
  const ctx = inspectCtx(), { m, cfg, cargo } = ctx;
  const vars = m.variables(cfg), combos = allSettings(vars);
  const preds = combos.map((s) => m.predict(cfg, s, cargo));
  const pass = preds.filter((p) => p.verdict === 'pass').length, edge = preds.filter((p) => p.verdict === 'edge').length;
  if (!inspectSel || !combos.some((s) => JSON.stringify(s) === JSON.stringify(inspectSel))) inspectSel = cfg.answer ?? combos[preds.findIndex((p) => p.verdict === 'pass')];
  const ph = physics?.key === JSON.stringify([ctx.type, ctx.cargoId, ctx.code, ctx.variant]) ? physics : null;
  const verdictPill = (v) => `<span class="pill ${v === 'pass' ? 'good' : v === 'edge' ? 'edge' : 'bad'}">${v === 'pass' ? 'Works' : v === 'edge' ? 'Too Close' : 'Fails'}</span>`;
  const rows = combos.map((s, k) => {
    const p = preds[k], r = ph?.results[k];
    const simCell = !ph ? '' : r == null ? '<td class="muted">…</td>' : `<td>${r.agree ? '<span class="pill good">Agrees</span>' : r.skip ? '<span class="pill edge">Skipped</span>' : '<span class="pill bad">Disagrees</span>'}<br><small>${esc(r.text)}</small></td>`;
    return `<tr class="pick ${JSON.stringify(s) === JSON.stringify(inspectSel) ? 'sel' : ''}" data-k="${k}"><td>${vars.map((v) => `${esc(s[v.key])}${v.unit ? ` ${esc(v.unit)}` : ''}`).join(' · ')}</td><td>${verdictPill(p.verdict)}</td><td><small>${esc(p.reason ?? '')}</small></td>${simCell}</tr>`;
  }).join('');
  const done = ph ? ph.results.filter(Boolean).length : 0;
  $('#in-out').innerHTML = `
    <div class="card fam-${m.family}"><h3>${esc(mTitle(ctx.type))} <small class="muted">· ${esc(edited.machines?.[ctx.type]?.subtitle ?? m.subtitle)} · ${esc(FAMILY[m.family].title)}</small></h3>
      <div class="givens">${givens(ctx.type, cfg, cargo).map(([k, v]) => `<div><span>${esc(k)}</span>${esc(v)}</div>`).join('')}</div>
      <p>Settings: ${vars.map((v) => `<b>${esc(v.label)}</b> (${esc(v.options.join(', '))}${v.unit ? ` ${esc(v.unit)}` : ''})`).join('; ')}</p>
      <p><span class="pill good">${pass} of ${combos.length} settings work</span> ${edge ? `<span class="pill edge">${edge} too close to call (the game avoids these)</span>` : ''} · Hidden answer: ${cfg.answer ? settingText(ctx.type, cfg, cfg.answer).replace(/<br>/g, ', ') : '<i>any working setting</i>'}</p>
      <details><summary class="fine">All puzzle numbers (for Wick)</summary><pre class="mono fine">${esc(JSON.stringify(cfg, null, 1))}</pre></details>
    </div>
    <div class="grid2">
      <div>
        <div class="row"><b>Every Setting</b><button class="btn small" id="in-physics">${ph ? 'Check Again With Physics' : 'Check With Physics'}</button>${ph ? `<span class="progress"><i style="width:${(done / combos.length) * 100}%"></i></span> <span class="fine">${done}/${combos.length}${done === combos.length ? ` · ${ph.results.filter((r) => r.agree).length} agree, ${ph.results.filter((r) => !r.agree && !r.skip).length} disagree` : ''}</span>` : ''}</div>
        <div class="scroll"><table><thead><tr><th>Setting</th><th>Math Says</th><th>Why</th>${ph ? '<th>Physics</th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>
      </div>
      <div><b>Math Panel For ${esc(vars.map((v) => `${inspectSel[v.key]}${v.unit ? ` ${v.unit}` : ''}`).join(' · '))}</b><p class="fine">This is what a student sees in Learn and Free Play (Challenge hides the answers until they test).</p>${mathPanel(ctx, inspectSel)}</div>
    </div>`;
  $$('#in-out tr.pick').forEach((tr) => tr.addEventListener('click', () => { inspectSel = combos[Number(tr.dataset.k)]; renderInspector(); }));
  $('#in-physics').addEventListener('click', () => runPhysics(ctx, combos, preds));
}

// Run the real simulation for each setting, a few at a time so the page stays responsive.
function runPhysics(ctx, combos, preds) {
  const key = JSON.stringify([ctx.type, ctx.cargoId, ctx.code, ctx.variant]);
  physics = { key, results: new Array(combos.length).fill(null) };
  const mine = physics;
  let k = 0;
  const step = () => {
    if (physics !== mine) return;
    const t0 = performance.now();
    while (k < combos.length && performance.now() - t0 < 40) {
      const p = preds[k];
      if (p.verdict === 'edge') mine.results[k] = { skip: true, text: 'Too close to call' };
      else {
        const sim = new Contraption({ level: ctx.level, cargoId: ctx.cargoId, configs: [ctx.cfg], settings: [combos[k]], mode: 'test', testIndex: 0 });
        const r = sim.runToEnd(60);
        const ok = r?.status === 'success';
        mine.results[k] = { agree: ok === (p.verdict === 'pass'), text: ok ? 'Delivered' : r?.text ?? 'Did not finish' };
      }
      k++;
    }
    renderInspector();
    if (k < combos.length) setTimeout(step, 0);
  };
  step();
}

// ------------------------------------------------------------------ words and levels
let wordsSection = 'levels';
const SECTIONS = [['levels', 'Levels'], ['machines', 'Machines'], ['coach', 'Tutorial Coach'], ['glossary', 'Vocabulary'], ['formulas', 'Formulas']];

function field(path, label, { area = false, rows = 2 } = {}) {
  const v = getPath(edited, path) ?? '';
  const p = esc(JSON.stringify(path));
  return `<label class="field ${changed(path) ? 'changed' : ''}"><span>${esc(label)}</span>${area ? `<textarea data-path="${p}" rows="${rows}">${esc(v)}</textarea>` : `<input class="wide" data-path="${p}" value="${esc(v)}">`}</label>`;
}

function renderWords() {
  $('#words-nav').innerHTML = SECTIONS.map(([id, t]) => `<button data-sec="${id}" aria-pressed="${id === wordsSection}">${t}</button>`).join('');
  $$('#words-nav button').forEach((b) => b.addEventListener('click', () => { wordsSection = b.dataset.sec; renderWords(); }));
  const out = $('#words-out');
  if (wordsSection === 'levels') out.innerHTML = renderLevels();
  if (wordsSection === 'machines') out.innerHTML = MACHINE_ORDER.map((t) => {
    const m = MACHINES[t];
    return `<div class="card fam-${m.family}"><h3>${esc(mTitle(t))} <small class="muted">(${t})</small></h3>${field(['machines', t, 'title'], 'Title')}${field(['machines', t, 'subtitle'], 'Subtitle')}${field(['machines', t, 'blurb'], 'Description', { area: true })}
      ${Object.keys(edited.machines[t].variables ?? {}).map((k) => `<h4 style="margin:10px 0 2px">Setting: ${esc(k)}</h4>${field(['machines', t, 'variables', k, 'label'], 'Label')}${field(['machines', t, 'variables', k, 'help'], 'Help Line')}`).join('')}</div>`;
  }).join('');
  if (wordsSection === 'coach') out.innerHTML = edited.coach.map((s, i) => `<div class="card"><h3>Step ${i + 1} <small class="muted">(${esc(s.id)})</small></h3>${field(['coach', i, 'title'], 'Title')}${field(['coach', i, 'body'], 'Text', { area: true, rows: 4 })}${field(['coach', i, 'hint'], 'Hint (optional)')}<div class="field"><span>Preview</span><div class="preview" data-preview="${i}">${renderCoachText(s.body, edited.glossary)}</div></div></div>`).join('');
  if (wordsSection === 'glossary') out.innerHTML = renderGlossary();
  if (wordsSection === 'formulas') out.innerHTML = `${edited.formulas.map((f, i) => `<div class="card"><div class="row"><b>Formula ${i + 1}</b><button class="btn small" data-act="formula-del" data-i="${i}">Remove</button></div>${field(['formulas', i, 'name'], 'Name')}${field(['formulas', i, 'formula'], 'Formula')}</div>`).join('')}<button class="btn" data-act="formula-add">+ Add Formula</button>`;
  wireWords();
}

function renderLevels() {
  const opts = MACHINE_ORDER.map((t) => `<option value="${t}">${esc(mTitle(t))}</option>`).join('');
  const cards = Object.entries(edited.levels).map(([id, L]) => {
    const tut = id === 'tutorial', inBase = !!base.levels[id];
    const nodes = L.nodes.map((t, i) => `<span class="node fam-${MACHINES[t]?.family ?? ''}"><b>${i + 1}</b>${tut ? `<span>${esc(mTitle(t))}</span>` : `<select data-node="${esc(id)}" data-i="${i}" aria-label="Machine ${i + 1}">${opts.replace(`value="${t}"`, `value="${t}" selected`)}</select><button data-act="node-left" data-level="${esc(id)}" data-i="${i}" title="Move earlier" aria-label="Move machine ${i + 1} earlier">◀</button><button data-act="node-right" data-level="${esc(id)}" data-i="${i}" title="Move later" aria-label="Move machine ${i + 1} later">▶</button><button data-act="node-del" data-level="${esc(id)}" data-i="${i}" title="Remove" aria-label="Remove machine ${i + 1}">✕</button>`}</span>`).join('');
    const numbersWarn = changed(['levels', id, 'nodes']) ? '<p class="banner warn">⚠ Changing the machines changes the puzzle numbers for every student on this level. Best done between units.</p>' : '';
    return `<div class="card"><div class="row"><h3 style="margin:0">${esc(L.subtitle)}: ${esc(L.title)}</h3><span class="pill ${L.mode === 'learn' ? 'good' : 'warn'}">${L.mode === 'learn' ? 'Learn' : 'Challenge'}</span>${!inBase ? `<button class="btn small" data-act="level-del" data-level="${esc(id)}">Remove Level</button>` : ''}</div>
      ${field(['levels', id, 'title'], 'Title')}${field(['levels', id, 'subtitle'], 'Subtitle')}${field(['levels', id, 'blurb'], 'Description', { area: true })}
      <div class="field ${changed(['levels', id, 'nodes']) ? 'changed' : ''}"><span>Machines (${L.nodes.length})</span><div><div class="nodes">${nodes}${tut ? '' : ` <button class="btn small" data-act="node-add" data-level="${esc(id)}">+ Add Machine</button>`}</div>${tut ? '<p class="fine">The tutorial coach points at these three machines, so they stay put.</p>' : ''}</div></div>
      ${numbersWarn}
      <div class="row"><button class="btn small" data-act="level-check" data-level="${esc(id)}">Play It Through (5 Game Codes × 3 Passengers)</button><span class="fine" data-check="${esc(id)}"></span></div></div>`;
  }).join('');
  return `${cards}<button class="btn" data-act="level-add">+ Add A Challenge Level</button><p class="fine">New levels go at the end of the Challenge list. Machines are placed left to right in the order shown.</p>`;
}

function renderGlossary() {
  const groups = {};
  for (const [id, e] of Object.entries(edited.glossary)) (groups[e.group] ??= []).push([id, e]);
  return `<div class="row"><input id="gl-new" placeholder="New term, e.g. Inclined Plane" size="30"><button class="btn" data-act="term-add">+ Add Term</button></div>
    ${Object.entries(groups).map(([g, items]) => `<h3>${esc(g)}</h3>${items.map(([id, e]) => `<div class="card"><div class="row"><b>${esc(e.term)}</b> <span class="fine mono">[[${esc(id)}]]</span><button class="btn small" data-act="term-del" data-id="${esc(id)}">Remove</button></div>${field(['glossary', id, 'term'], 'Term')}${field(['glossary', id, 'def'], 'Definition', { area: true, rows: 3 })}${field(['glossary', id, 'group'], 'Group')}<div class="field"><span>Preview</span><div class="preview" data-gpreview="${esc(id)}">${renderCoachText(e.def, edited.glossary)}</div></div></div>`).join('')}`).join('')}`;
}

function edit(fn, rerender = true) { fn(); save(); refreshStatus(); if (rerender) renderWords(); }
const slug = (s) => String(s).toLowerCase().replace(/\([^)]*\)/g, '').trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function wireWords() {
  $$('#words-out [data-path]').forEach((el) => el.addEventListener('input', () => {
    const path = JSON.parse(el.dataset.path);
    const optional = path[0] === 'coach' && path[2] === 'hint';
    edit(() => setPath(edited, path, optional && !el.value.trim() ? undefined : el.value), false);
    el.closest('.field')?.classList.toggle('changed', changed(path));
    if (path[0] === 'coach') { const pv = $(`[data-preview="${path[1]}"]`); if (pv) pv.innerHTML = renderCoachText(edited.coach[path[1]].body, edited.glossary); }
    if (path[0] === 'glossary') { const pv = $(`[data-gpreview="${path[1]}"]`); if (pv) pv.innerHTML = renderCoachText(edited.glossary[path[1]].def, edited.glossary); }
  }));
  $$('#words-out select[data-node]').forEach((el) => el.addEventListener('change', () => edit(() => { edited.levels[el.dataset.node].nodes[Number(el.dataset.i)] = el.value; })));
  $$('#words-out [data-act]').forEach((b) => b.addEventListener('click', () => act(b.dataset.act, b.dataset)));
}

function act(a, d) {
  const L = d.level ? edited.levels[d.level] : null, i = Number(d.i);
  const swap = (j) => { if (j < 0 || j >= L.nodes.length) return; [L.nodes[i], L.nodes[j]] = [L.nodes[j], L.nodes[i]]; };
  if (a === 'node-left') edit(() => swap(i - 1));
  if (a === 'node-right') edit(() => swap(i + 1));
  if (a === 'node-del') { if (L.nodes.length > 1) edit(() => L.nodes.splice(i, 1)); }
  if (a === 'node-add') edit(() => L.nodes.push('seesaw'));
  if (a === 'level-add') edit(() => {
    let n = Object.keys(edited.levels).length; while (edited.levels[`level${n}`]) n++;
    edited.levels[`level${n}`] = { title: 'A New Contraption', subtitle: `Level ${n}`, mode: 'challenge', blurb: 'Describe this level for students.', nodes: ['seesaw', 'tackle', 'rack'] };
    edited.challengeOrder.push(`level${n}`);
  });
  if (a === 'level-del' && confirm(`Remove ${L.subtitle}?`)) edit(() => { delete edited.levels[d.level]; edited.challengeOrder = edited.challengeOrder.filter((x) => x !== d.level); });
  if (a === 'level-check') checkLevel(d.level);
  if (a === 'term-add') {
    const term = $('#gl-new').value.trim(), id = slug(term);
    if (!term || !id) return;
    if (edited.glossary[id]) { alert(`There is already a term with the id “${id}”.`); return; }
    edit(() => { edited.glossary[id] = { term, def: 'Write a short, kid-friendly definition.', group: 'Big Ideas' }; });
  }
  if (a === 'term-del' && confirm(`Remove “${edited.glossary[d.id].term}” from the vocabulary?`)) edit(() => { delete edited.glossary[d.id]; });
  if (a === 'formula-add') edit(() => edited.formulas.push({ name: 'New Formula', formula: 'A = B ÷ C' }));
  if (a === 'formula-del') edit(() => edited.formulas.splice(i, 1));
}

// Play a level start to finish with the hidden answers, like the soak test does.
function checkLevel(id) {
  const out = $(`[data-check="${id}"]`), level = { id, ...edited.levels[id] };
  if (!level.nodes.every((t) => MACHINES[t])) { out.textContent = 'Fix the machine list first.'; return; }
  const jobs = [];
  for (let k = 0; k < 5; k++) { const code = randomCode(); for (const c of CARGO_ORDER) jobs.push([code, c]); }
  const fails = [];
  let n = 0;
  const step = () => {
    const [code, cargoId] = jobs[n];
    try {
      const configs = generateConfigs(level, cargoId, code);
      const r = new Contraption({ level, cargoId, configs, settings: answerSettings(level, configs, cargoId) }).runToEnd(300);
      if (r?.status !== 'success') fails.push(`${code} ${CARGO[cargoId].title}: machine ${(r?.nodeIndex ?? -1) + 1} ${r?.text ?? 'did not finish'}`);
    } catch (e) { fails.push(`${code} ${cargoId}: ${e.message}`); }
    n++;
    out.innerHTML = n < jobs.length ? `Playing ${n + 1} of ${jobs.length}…` : fails.length ? `<span class="pill bad">${fails.length} of ${jobs.length} failed</span> ${fails.map(esc).join('; ')}` : `<span class="pill good">All ${jobs.length} runs delivered the passenger</span>`;
    if (n < jobs.length) setTimeout(step, 0);
  };
  out.textContent = 'Starting…';
  setTimeout(step, 0);
}

// ------------------------------------------------------------------ export
function renderExport() {
  const { lines, numbersChange } = describeChanges(base, edited);
  const { errors, warnings } = validateContent(edited);
  $('#ex-changes').innerHTML = lines.length ? `<ul class="changes">${lines.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>${numbersChange.length ? `<p class="banner warn">⚠ New puzzle numbers for: ${numbersChange.map((id) => esc(edited.levels[id]?.subtitle ?? base.levels[id]?.subtitle ?? id)).join(', ')}. Students partway through will need to redo their math.</p>` : ''}` : '<p class="muted">No changes yet.</p>';
  $('#ex-issues').innerHTML = !errors.length && !warnings.length ? '<p><span class="pill good">Everything checks out</span></p>'
    : `<ul class="issues">${errors.map((e) => `<li class="e">✖ ${esc(e)}</li>`).join('')}${warnings.map((w) => `<li class="w">⚠ ${esc(w)}</li>`).join('')}</ul>${errors.length ? '<p class="fine">Fix the ✖ problems before downloading. ⚠ notes are okay to keep.</p>' : ''}`;
  $('#ex-download').disabled = !lines.length || errors.length > 0;
  $('#ex-note').value = note;
  $('#ex-base').textContent = `These edits started from game content ${contentHash(base)}${contentHash(base) === CONTENT_HASH ? ' (the current game).' : `; the game is now ${CONTENT_HASH}. That is fine: the import merges your edits onto the newer copy.`}`;
}
$('#ex-note').addEventListener('input', (e) => { note = e.target.value; save(); });
$('#ex-download').addEventListener('click', () => {
  const file = { format: EDITS_FORMAT, formatVersion: 1, exportedAt: new Date().toISOString(), note: note.trim() || undefined, baseHash: contentHash(base), editedHash: contentHash(edited), changes: describeChanges(base, edited).lines, base, content: edited };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([stringifyContent(file)], { type: 'application/json' }));
  a.download = `contraption-edits-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
});
$('#ex-open').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (data.format === EDITS_FORMAT) { base = data.base; edited = data.content; note = data.note ?? ''; }
    else if (data.format === CONTENT_FORMAT) { base = structuredClone(CONTENT); edited = data; }
    else throw new Error('not a Workshop file');
    save(); refreshStatus(); renderExport();
  } catch (err) { alert(`That file could not be opened (${err.message}).`); }
  e.target.value = '';
});
$('#ex-reset').addEventListener('click', () => {
  if (!confirm('Throw away every edit and start over from the current game?')) return;
  base = structuredClone(CONTENT); edited = structuredClone(CONTENT); note = ''; save(); refreshStatus(); renderExport();
});

// ------------------------------------------------------------------ start
fillSelect($('#ak-level'), GAME_LEVELS(), 'level1');
fillSelect($('#ak-cargo'), CARGOS, 'ball');
fillSelect($('#in-type'), MACHINE_ORDER.map((t) => [t, `${MACHINES[t].title} (${FAMILY[MACHINES[t].family].title})`]), 'seesaw');
fillSelect($('#in-cargo'), CARGOS, 'ball');
$('#in-code').value = randomCode();
['#ak-code', '#ak-level', '#ak-cargo'].forEach((s) => $(s).addEventListener('input', renderAnswers));
['#in-type', '#in-cargo', '#in-code', '#in-variant'].forEach((s) => $(s).addEventListener('input', () => { inspectSel = null; renderInspector(); }));
$('#in-random').addEventListener('click', () => { $('#in-code').value = randomCode(); inspectSel = null; renderInspector(); });
renderAnswers(); renderInspector(); refreshStatus();
window.__workshop = { get base() { return base; }, get edited() { return edited; }, showTab, act };
