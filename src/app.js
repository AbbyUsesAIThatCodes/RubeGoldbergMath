// The Great Contraption: main controller.
import { SceneView } from './render/scene.js';
import { Contraption, layoutLevel } from './sim/contraption.js';
import { MACHINES, MACHINE_ORDER, FAMILY } from './sim/machines/index.js';
import { LEVELS, CHALLENGE_ORDER, levelById, generateConfigs, defaultSettings } from './sim/levels.js';
import { CARGO, LIFT_WINDOW_CM, fractionText, fmt } from './sim/common.js';
import { Session } from './log/session.js';
import { TermCards, renderReference, termButton as T } from './ui/vocab.js';
import { createExample, exampleStart } from './ui/examples.js';
import { TUTORIAL_STEPS } from './ui/coach.js';
import { Sound } from './ui/sound.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Math text may mark words and numbers with a role, e.g. {driven|24}: they are colored to match
// the matching part in the 3D world (effort teal, load amber, fulcrum purple, driver gold, driven blue).
const rich = (s) => esc(s).replace(/\{(effort|load|fulcrum|driver|driven)\|([^{}]*)\}/g, '<span class="role role-$1">$2</span>');
const GIVEN_ROLE = (k) => (/^Load/.test(k) ? 'load'
  : /^(Motor Turns|Crank Turns|Top Hole)/.test(k) ? 'driver'
  : /^(Bottom Hole|Bottom Plate|Exit Door|Rack Per Pinion)/.test(k) ? 'driven'
  : /Effort|Counterweight|Winch|Piston|Motor|Bucket|Sandbag/.test(k) ? 'effort' : '');
const BUILD = globalThis.__BUILD__ ?? null;
const PREFS = 'great-contraption/prefs/v1';

const session = new Session(globalThis.localStorage, BUILD);
const sound = new Sound();
const prefs = (() => { try { return JSON.parse(localStorage.getItem(PREFS) ?? '{}'); } catch { return {}; } })();
const savePrefs = () => { try { localStorage.setItem(PREFS, JSON.stringify(prefs)); } catch { /* ignore */ } };

const state = {
  mode: prefs.mode ?? 'learn',
  levelId: prefs.levelId ?? 'tutorial',
  cargoId: prefs.cargoId ?? 'ball',
  variant: 0,
  configs: [], settings: [], level: null,
  selected: null, sim: null, running: null, speed: 1,
  status: [], measured: [], revealed: new Set(),
  coachStep: prefs.coachStep ?? 0,
};
window.__contraption = state; // handy for teachers' debugging and automated checks

// ------------------------------------------------------------------ scene
let view;
try {
  view = new SceneView($('#scene'), { onPick: (i) => selectNode(i), reducedMotion: () => prefs.reduced });
  $('#scene .loading')?.remove();
  window.__view = view;
  view.onDragPart = (...a) => onDragPart(...a);
  view.onHoverPart = (text, x, y) => {
    const tip = $('#part-tip');
    if (!text) { tip.hidden = true; return; }
    tip.textContent = text; tip.hidden = false;
    tip.style.left = `${Math.min(window.innerWidth - 300, x + 14)}px`; tip.style.top = `${y + 16}px`;
  };
} catch (e) {
  $('#scene').innerHTML = '<p class="loading">This computer could not start 3D graphics (WebGL). Try another browser, or ask your teacher.</p>';
  console.error(e);
}

const cards = new TermCards(document.body, { openReference: (id) => openReference(id), onOpen: (id) => session.log('term', { term: id }) });

// ------------------------------------------------------------------ levels
function variantKey() { return state.mode === 'free' ? state.variant : 0; }

function loadLevel(levelId, { cargoId = state.cargoId, keepCamera = false } = {}) {
  state.levelId = levelId; state.cargoId = cargoId;
  state.level = levelById(levelId);
  state.configs = generateConfigs(state.level, cargoId, session.seed, variantKey());
  const saved = session.loadSettings(levelId, cargoId, variantKey());
  const defaults = defaultSettings(state.level, cargoId, state.configs);
  state.settings = defaults.map((d, i) => (saved?.[i] && Object.keys(d).every((k) => k in saved[i]) ? saved[i] : d));
  state.status = state.level.nodes.map(() => 'untested');
  state.measured = state.level.nodes.map(() => null);
  state.revealed = new Set();
  state.examples = {};
  state.selected = null; state.running = null;
  prefs.levelId = levelId; prefs.cargoId = cargoId; prefs.mode = state.mode; savePrefs();
  state.layout = layoutLevel(state.level, state.configs, cargoId);
  state.sim = makeSim('run');
  if (view) view.setContraption(state.sim, cargoId);
  session.log('level-start', { level: levelId, cargo: cargoId, variant: variantKey(), targets: state.configs.map((c) => c.targetCm ?? c.exitTurns ?? c.topTurns ?? null) });
  renderLevelBar(); renderChips(); buildTags(); closePanel(); hideResult(); renderCoach();
  if (view && !keepCamera) { updateInsets(); view.homeView(true); }
  setStatus(state.mode === 'challenge' ? 'Open each machine, do the math, and test it.' : 'Click a machine to open it.');
}

function makeSim(mode, testIndex = 0, settings = state.settings, nodeOptions = null) {
  return new Contraption({ level: state.level, cargoId: state.cargoId, configs: state.configs, settings, mode, testIndex, nodeOptions, layout: state.layout });
}

// ---------------------------------------------------------------- free motion (Learn and Free Play)
// Gravity machines (a hanging weight or a falling counterweight) move by their own physics
// while the student edits them, with the passenger already in the carrier. In Challenge the
// latch stays on until a test or run. Motor-driven machines never move until switched on.
const GRAVITY_MACHINES = new Set(['seesaw', 'tackle', 'elevator']);
function freeMotionNode() {
  const i = state.selected;
  if (i == null || state.running || state.mode === 'challenge' || !state.level) return null;
  return GRAVITY_MACHINES.has(state.level.nodes[i]) ? i : null;
}
function makePreview(i, settings = state.settings) {
  const prev = state.sim?.preview === i ? state.sim.nodes[i].drive?.state?.() : null;
  const sim = makeSim('test', i, settings, { [i]: { hold: true, init: prev } });
  sim.preview = i;
  return sim;
}

function rebuild(changedIndex = null, settings = state.settings) {
  const free = freeMotionNode();
  state.sim = free != null ? makePreview(free, settings) : makeSim('run', 0, settings);
  state.running = null;
  view?.updateContraption(state.sim, changedIndex);
}

// ---------------------------------------------------------------- dragging parts in 3D
// The part follows the pointer smoothly through in-between values, then glides to the
// nearest real choice when released.
let drag = null;
function variableFor(i, key) { return MACHINES[state.level.nodes[i]].variables(state.configs[i]).find((v) => v.key === key); }
const INTEGER_KEYS = new Set(['strands', 'bags', 'driverA', 'drivenB', 'driverC', 'drivenD']);
function previewSetting(i, key, value) {
  const settings = state.settings.map((s, k) => (k === i ? { ...s, [key]: value } : s));
  rebuild(i, settings);
  // keep the panel's box and slider in step with the drag
  if (state.selected === i) {
    const box = $(`#t-${key}`), v = variableFor(i, key);
    if (box) box.value = Math.round(value);
    const range = $(`#v-${key}`); if (range && v) range.value = v.options.indexOf(nearestOption(v, value));
  }
}
function onDragPart(phase, i, spec, point, start) {
  if (phase === 'start') {
    if (state.running || i == null) return false;
    if (state.selected !== i) selectNode(i, { keepCamera: true });
    const v = variableFor(i, spec.key);
    if (!v) return false;
    hideResult();
    drag = { i, spec, v, start: state.settings[i][spec.key], value: state.settings[i][spec.key], pending: null };
    return true;
  }
  if (!drag) return;
  if (phase === 'move') {
    const lo = Math.min(...drag.v.options), hi = Math.max(...drag.v.options);
    let x = Math.min(hi, Math.max(lo, spec.value(point, start, drag.start)));
    if (INTEGER_KEYS.has(spec.key)) x = Math.round(x);
    drag.pending = x;
    const tip = $('#part-tip');
    const snapped = nearestOption(drag.v, x);
    tip.textContent = `${drag.v.label}: ${Math.round(x)}${drag.v.unit ? ` ${drag.v.unit}` : ''}${snapped !== Math.round(x) ? ` (lets go at ${snapped})` : ''}`;
    tip.hidden = false;
    return;
  }
  // end: glide to the nearest real choice, then commit it
  const d = drag; drag = null;
  $('#part-tip').hidden = true;
  const from = d.value, to = nearestOption(d.v, d.pending ?? d.value);
  const t0 = performance.now(), dur = prefs.reduced ? 0 : 160;
  const glide = (now) => {
    const k = dur ? Math.min(1, (now - t0) / dur) : 1;
    if (k < 1) { previewSetting(d.i, d.spec.key, from + (to - from) * (1 - (1 - k) ** 3)); requestAnimationFrame(glide); return; }
    if (to !== state.settings[d.i][d.spec.key]) setVar(d.i, d.spec.key, to, 'drag');
    else rebuild(d.i);
  };
  requestAnimationFrame(glide);
}
// Apply at most one drag update per animation frame (keeps slow laptops smooth).
function applyDragFrame() {
  if (drag && drag.pending != null && drag.pending !== drag.value) { drag.value = drag.pending; previewSetting(drag.i, drag.spec.key, drag.value); }
}

// ------------------------------------------------------------------ level bar and chips
function renderLevelBar() {
  $('#level-title').textContent = state.level.title;
  $('#level-sub').textContent = state.level.subtitle;
  $('#change-level').textContent = state.mode === 'free' ? 'Choose A Machine' : state.mode === 'challenge' ? 'Change Level' : 'Restart Tutorial';
  $$('.cargo-pick button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.cargo === state.cargoId)));
  $$('.modes button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)));
  $('#brand-sub').textContent = `Mechanical Advantage & Gear Ratios · ${CARGO[state.cargoId].title}`;
}

function renderChips() {
  const box = $('#chips');
  box.innerHTML = state.level.nodes.map((type, i) => {
    const m = MACHINES[type];
    const label = state.level.nodes.length <= 4 ? ` ${esc(m.title)}` : '';
    return `<button class="chip fam-${m.family} ${state.status[i]}" data-node="${i}" aria-current="${state.selected === i}" title="${i + 1}. ${esc(m.title)} (${esc(m.subtitle)})" aria-label="Machine ${i + 1}: ${esc(m.title)}, ${state.status[i]}"><span class="dot" aria-hidden="true"></span>${i + 1}${label}</button>`;
  }).join('');
}

let tagEls = [];
function buildTags() {
  const box = $('#tags');
  box.innerHTML = '';
  tagEls = state.level.nodes.map((type, i) => {
    const m = MACHINES[type];
    const b = document.createElement('button');
    b.className = `node-tag fam-${m.family}`; b.dataset.node = i;
    b.innerHTML = `<b>${i + 1}</b><span>${esc(m.title)}</span>`;
    b.setAttribute('aria-label', `Machine ${i + 1}: ${m.title}`);
    b.addEventListener('click', () => selectNode(i));
    box.append(b);
    return b;
  });
  updateTagClasses();
}
function updateTagClasses() {
  tagEls.forEach((b, i) => { b.classList.toggle('pass', state.status[i] === 'pass'); b.classList.toggle('fail', state.status[i] === 'fail'); b.setAttribute('aria-current', String(state.selected === i)); });
}
function positionTags() {
  if (!view?.sim) return;
  const W = window.innerWidth, H = window.innerHeight;
  $('#tags').classList.toggle('compact', (view.distance ?? 0) > 20 && state.level.nodes.length > 4);
  state.sim.nodes.forEach((n, i) => {
    const p = n.place;
    const topY = p.oy + Math.max(p.inY, 2.4) + 0.9;
    const s = view.screenPoint(p.ox + p.width / 2, topY, -0.3);
    const el = tagEls[i]; if (!el) return;
    const off = s.behind || s.x < -50 || s.x > W + 50 || s.y < 0 || s.y > H;
    el.classList.toggle('offscreen', off);
    if (!off) { el.style.left = `${s.x}px`; el.style.top = `${s.y}px`; }
  });
}

// ------------------------------------------------------------------ machine panel
function givens(type, cfg, cargo) {
  const load = [`Load (${cargo.name})`, `${cargo.weight} N`];
  const door = ['Doorway Height', `${cfg.targetCm} cm`];
  switch (type) {
    case 'seesaw': return [load, ['Effort Weight', `${cfg.effortWeight} N`], ['Effort Distance', `${cfg.effortDrop} cm down`], ['Beam Length', `${cfg.beamCm} cm`], door];
    case 'wheelbarrow': return [load, ['Winch Strength', `${cfg.winchForce} N`], ['Effort Distance', `winch pulls ${cfg.pull} cm`], ['Carrier To Winch', `${cfg.loadToEffort} cm`], door];
    case 'flipper': return [load, ['Piston Strength', `${cfg.pistonForce} N`], ['Effort Distance', `piston pushes ${cfg.stroke} cm`], ['Load Arm', `${cfg.loadArm} cm`], door];
    case 'tackle': return [load, ['Counterweight', `${cfg.effortWeight} N`], ['Effort Distance', `falls ${cfg.effortDrop} cm`], door];
    case 'elevator': return [load, ['Supporting Strands', `${cfg.strands}`], ['Empty Bucket', `${cfg.bucketWeight} N`], ['Each Sandbag', `${cfg.bagWeight} N`], ['Doorway Height', `${cfg.targetCm} cm (car always stops here)`], ['Safety Brake', 'trips above 1 m/s']];
    case 'hoist': return [load, ['Motor Strength', `${cfg.motorForce} N`], door];
    case 'rack': case 'rack2': return [load, ['Motor Turns', `${cfg.motorTurns}`], ['Rack Per Pinion Turn', `${cfg.pinionTravel} cm`], ['Motor Push (1:1)', `${cfg.motorForce} N`], door];
    case 'holes': return [['Motor Turns (Top Gear)', `${cfg.motorTurns}`], ['Top Hole Reaches Tube', `after ${fractionText(cfg.topTurns)} turn`], ['Bottom Hole Reaches Tube', `after ${fractionText(cfg.bottomTurns)} turn of the bottom plate`], ['Bottom Plate', 'spins the other way']];
    case 'wheel': return [['Crank Turns', `${cfg.crankTurns}`], ['Exit Door', `${fractionText(cfg.exitTurns)} turn clockwise from the top`], ['Pocket Starts', 'at the top (0)']];
    default: return [load];
  }
}

const TERM_FOR_LABEL = { 'Effort Force Needed': 'effort-force', 'Load Distance (Lift)': 'load-distance', 'Effort Distance': 'effort-distance', 'Pinion Turns': 'driven-gear', 'Rack Lift': 'rack-and-pinion', 'Rack Push': 'torque', 'Wheel Turns': 'driven-gear', 'Top Speed': 'governor' };
const showMath = () => state.mode !== 'challenge';

// Describe a variable's choices so a snapped value can be explained in plain words.
function snapNote(v, typed, snapped) {
  const unit = v.unit ? ` ${v.unit}` : '';
  const o = v.options, steps = o.slice(1).map((x, k) => Math.round((x - o[k]) * 1000) / 1000);
  const even = steps.every((d) => d === steps[0]);
  const choices = even ? `go from ${o[0]} to ${o[o.length - 1]}${unit} in steps of ${steps[0]}` : `are ${o.slice(0, -1).join(', ')}, or ${o[o.length - 1]}${unit}`;
  return `${v.label} choices ${choices}, so ${typed} became ${snapped}${unit}.`;
}
function nearestOption(v, x) { return v.options.reduce((best, o) => (Math.abs(o - x) < Math.abs(best - x) ? o : best), v.options[0]); }

let diagram = null;
function renderPanel() {
  const i = state.selected;
  const panel = $('#panel');
  if (i == null) { panel.hidden = true; diagram = null; return; }
  const type = state.level.nodes[i], m = MACHINES[type], cfg = state.configs[i], s = state.settings[i], cargo = CARGO[state.cargoId];
  const ex = m.explain(cfg, s, cargo);
  const reveal = showMath() || state.revealed.has(i);
  const fold = prefs.fold ?? {};
  const vars = m.variables(cfg).map((v) => {
    const idx = v.options.indexOf(s[v.key]);
    const unit = v.unit ? `<span class="unit">${esc(v.unit)}</span>` : '';
    const note = state.snapNote?.key === v.key && state.snapNote.node === i ? esc(state.snapNote.text) : '';
    return `<div class="var ${v.role ? `role-row role-${v.role}` : ''}" data-key="${v.key}"><label for="t-${v.key}">${esc(v.label)}</label><div class="help">${esc(v.help)}</div>
      <div class="stepper" data-key="${v.key}">
        <button type="button" data-step="-1" aria-label="Less ${esc(v.label)}">−</button>
        <span class="numbox"><input id="t-${v.key}" class="num" type="text" inputmode="decimal" autocomplete="off" spellcheck="false" maxlength="6" value="${esc(s[v.key])}" aria-describedby="note-${v.key}">${unit}</span>
        <button type="button" data-step="1" aria-label="More ${esc(v.label)}">+</button>
        <input id="v-${v.key}" type="range" min="0" max="${v.options.length - 1}" step="1" value="${idx}" aria-label="${esc(v.label)} slider" aria-valuetext="${esc(s[v.key])}${v.unit ? ` ${esc(v.unit)}` : ''}">
      </div><p class="snap-note" id="note-${v.key}" aria-live="polite">${note}</p></div>`;
  }).join('');
  const maLabel = ex.ma.label ?? 'Mechanical Advantage';
  const maTerm = maLabel === 'Gear Ratio' ? 'gear-ratio' : 'mechanical-advantage';
  const rows = ex.rows.map((r) => `<div class="row"><span class="lbl">${TERM_FOR_LABEL[r.label] ? T(TERM_FOR_LABEL[r.label], r.label) : esc(r.label)}</span><span class="expr">${rich(r.expr)} = ${reveal ? `<span class="val ${r.ok === undefined || !showMath() && !state.revealed.has(i) ? '' : r.ok ? 'ok' : 'no'}">${rich(r.value)}</span>` : '<span class="hidden-val">?</span>'}</span>${r.given ? `<span class="given">${rich(r.given)}</span>` : ''}</div>`).join('');
  const meas = state.measured[i];
  panel.innerHTML = `
    <section class="psec psec-machine fam-${m.family}" aria-label="The machine">
      <div class="panel-head"><div><span class="fam-badge" style="background:var(--fam)">${esc(FAMILY[m.family].title)} · Machine ${i + 1} of ${state.level.nodes.length}</span><h2>${esc(m.title)}</h2><p class="eyebrow">${esc(m.subtitle)}</p></div><button class="close" aria-label="Close machine panel">×</button></div>
      <p class="blurb">${esc(m.blurb)}</p>
      <div class="givens">${givens(type, cfg, cargo).map(([k, v]) => `<div class="${GIVEN_ROLE(k) ? `role-given role-${GIVEN_ROLE(k)}` : ''}"><span>${esc(k)}</span>${esc(v)}</div>`).join('')}</div>
      ${vars}
      ${meas ? `<div class="measured"><b>Last test:</b> ${esc(meas)}</div>` : ''}
      <button class="primary big" id="test-part">▶ Test This Part</button>
    </section>
    <details class="psec psec-example" data-fold="example" ${fold.example === false ? '' : 'open'}>
      <summary><span>Example: How It Works</span></summary>
      <p class="ex-intro">Try your own numbers here. This example does not change your machine.</p>
      <div class="diagram"></div>
    </details>
    <details class="psec math" data-fold="math" ${fold.math === false ? '' : 'open'}>
      <summary><span>The Math</span></summary>
      <div class="ma">${T(maTerm, maLabel)} = ${rich(ex.ma.expr)} = ${reveal ? `<b>${rich(ex.ma.value)}</b>` : '<span class="hidden-val">?</span>'}</div>${rows}
      ${!reveal ? `<button class="small" id="reveal">Show My Math (Hint)</button>` : ''}
      ${['seesaw', 'wheelbarrow', 'flipper', 'tackle', 'hoist', 'rack', 'rack2'].includes(type) ? `<p class="given fine">The doorway accepts a lift within about ${Math.floor(LIFT_WINDOW_CM)} cm.</p>` : ''}
    </details>`;
  panel.hidden = false;
  const exKey = `${state.levelId}/${i}`;
  state.examples[exKey] ??= exampleStart(type);
  diagram = createExample(panel.querySelector('.diagram'), { type, values: state.examples[exKey], reveal, onChange: (key, value, via) => logExample(i, type, key, value, via) });
  panel.querySelector('.close').addEventListener('click', closePanel);
  panel.querySelector('#test-part').addEventListener('click', () => testPart(i));
  panel.querySelector('#reveal')?.addEventListener('click', () => { state.revealed.add(i); session.log('hint', { level: state.levelId, node: i, machine: type }); renderPanel(); });
  panel.querySelectorAll('details[data-fold]').forEach((d) => d.addEventListener('toggle', () => { prefs.fold = { ...(prefs.fold ?? {}), [d.dataset.fold]: d.open }; savePrefs(); }));
  for (const st of panel.querySelectorAll('.stepper')) {
    const key = st.dataset.key, v = m.variables(cfg).find((x) => x.key === key);
    const noteEl = panel.querySelector(`#note-${key}`);
    st.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      const idx = v.options.indexOf(state.settings[i][key]);
      const n = Math.max(0, Math.min(v.options.length - 1, idx + Number(b.dataset.step)));
      setVar(i, key, v.options[n], 'button');
    }));
    const range = st.querySelector('input[type=range]'), box = st.querySelector('input.num');
    // Sliding shows the change in the 3D world right away; letting go records it.
    range.addEventListener('input', () => {
      const val = v.options[Number(range.value)];
      box.value = val;
      if (!state.running) previewSetting(i, key, val);
    });
    range.addEventListener('change', () => setVar(i, key, v.options[Number(range.value)], 'slider'));
    // Numbers only: anything else is dropped as it is typed, so nothing personal can be entered.
    box.addEventListener('input', () => { const clean = box.value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1'); if (clean !== box.value) box.value = clean; });
    const commit = () => {
      const typed = parseFloat(box.value);
      if (!Number.isFinite(typed)) { box.value = state.settings[i][key]; state.snapNote = { node: i, key, text: 'Type a number.' }; noteEl.textContent = 'Type a number.'; return; }
      const snapped = nearestOption(v, typed);
      state.snapNote = snapped !== typed ? { node: i, key, text: snapNote(v, typed, snapped) } : null;
      if (snapped === state.settings[i][key]) { box.value = snapped; noteEl.textContent = state.snapNote?.text ?? ''; return; }
      setVar(i, key, snapped, 'typed', typed);
    };
    box.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); commit(); }
      else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); st.querySelector(`button[data-step="${e.key === 'ArrowUp' ? 1 : -1}"]`).click(); }
    });
    box.addEventListener('change', commit);
  }
}

// Example changes are logged once per change (drags and slider sweeps are combined).
let exPending = null;
function logExample(node, machine, key, value, via) {
  const flush = () => { if (exPending) { session.log('example', exPending); exPending = null; } };
  if (via === 'drag-end') { flush(); return; }
  if (!key) return;
  exPending = { level: state.levelId, node, machine, values: { ...state.examples[`${state.levelId}/${node}`] }, via };
  clearTimeout(logExample.timer);
  if (via === 'button' || via === 'typed') flush(); else logExample.timer = setTimeout(flush, 900);
}

function setVar(i, key, value, via = 'button', typed = null) {
  const old = state.settings[i][key];
  if (old === value || state.running) { if (state.running) toast('Wait for the machine to stop, or press Reset.'); return; }
  if (via !== 'typed' && state.snapNote?.node === i && state.snapNote.key === key) state.snapNote = null;
  state.settings[i] = { ...state.settings[i], [key]: value };
  session.saveSettings(state.levelId, state.cargoId, variantKey(), state.settings);
  session.log('set', { level: state.levelId, node: i, machine: state.level.nodes[i], key, from: old, to: value, via, ...(typed != null && typed !== value ? { typed } : {}) });
  coachEvent({ type: 'set', node: i });
  state.status[i] = 'untested'; state.measured[i] = null;
  sound.play('click');
  rebuild(i);
  renderPanel(); renderChips(); updateTagClasses();
  const focusId = via === 'typed' ? `#t-${key}` : via === 'slider' ? `#v-${key}` : null;
  if (focusId) $(focusId)?.focus();
}

function selectNode(i, { keepCamera = false } = {}) {
  if (i == null || i >= state.level.nodes.length) return;
  const wasPreview = state.sim?.preview != null;
  state.selected = i;
  // switch the free-motion preview on (or off) for the newly selected machine
  if (!state.running && (wasPreview || freeMotionNode() != null)) rebuild();
  session.log('select', { level: state.levelId, node: i, machine: state.level.nodes[i] });
  coachEvent({ type: 'select', node: i });
  renderPanel(); renderChips(); updateTagClasses();
  if (!state.running && !keepCamera) view?.focusNode(i);
  $('#coach').hidden = true;
}
function closePanel() { state.selected = null; $('#panel').hidden = true; diagram = null; if (state.sim?.preview != null && !state.running) rebuild(); renderChips(); updateTagClasses(); renderCoach(); }

// ------------------------------------------------------------------ running
function testPart(i) {
  if (state.running) return;
  hideResult();
  state.sim = makeSim('test', i);
  view?.updateContraption(state.sim, null);
  state.sim.start();
  state.running = { kind: 'test', node: i, started: performance.now() };
  sound.play('test');
  view && (view.userMoved = false, view.follow = false);
  view?.focusNode(i);
  setStatus(`Testing machine ${i + 1}: ${MACHINES[state.level.nodes[i]].title}…`);
  updateRunButtons();
}

function runAll() {
  if (state.running) return;
  hideResult(); closePanel();
  state.sim = makeSim('run');
  view?.updateContraption(state.sim, null);
  state.sim.start();
  state.running = { kind: 'run', started: performance.now() };
  sound.play('test');
  if (view) { view.userMoved = false; view.follow = $('#cam-follow').getAttribute('aria-pressed') === 'true'; const c = state.sim.world.cargo; view.animateTo(view.viewFor(c.x - 2.5, c.x + 2.5, c.y - 1.6, c.y + 1.6, { azimuth: 0.3, polar: 0.25 })); }
  setStatus('Here goes…');
  updateRunButtons();
}

function resetRun() {
  hideResult();
  rebuild();
  setStatus('Reset. Ready to run.');
  updateRunButtons();
}

function updateRunButtons() {
  const busy = !!state.running;
  $('#run').disabled = busy;
  $('#panel #test-part') && ($('#panel #test-part').disabled = busy);
}

function handleSimEvents() {
  const sim = state.sim;
  if (!sim) return;
  for (const e of sim.events.splice(0)) {
    if (e.type === 'impact') {
      if (e.tag === 'ground' || e.speed > 3) { view?.puff(e.x, e.y - 0.1); sound.play('bonk'); } else if (e.speed > 1.6) sound.play('clank');
    } else if (e.type === 'phase') {
      const who = CARGO[state.cargoId].name, k = e.node + 1;
      const msg = { arming: `Machine ${k}: the striped gate holds ${who} in, and the kicker flips up behind.`, kicking: `Machine ${k}: the gate drops and the kicker pushes ${who} toward the doorway!` }[e.phase]
        ?? (e.phase === 'stopped' && state.level.nodes[e.node] === 'wheel' ? `Machine ${k}: the crank stopped, so the striped exit door slides open.` : null);
      if (msg) setStatus(msg);
    } else if (e.type === 'arm' && state.running?.kind === 'run') {
      setStatus(`Machine ${e.node + 1}: ${MACHINES[state.level.nodes[e.node]].title}`);
    } else if (e.type === 'fail') {
      sound.play('fail');
      if (state.cargoId === 'chicken') setTimeout(() => sound.play('cluck'), 250);
    } else if (e.type === 'success') {
      sound.play(state.running?.kind === 'run' ? 'fanfare' : 'success');
      if (state.cargoId === 'llama') setTimeout(() => sound.play('hum'), 300);
      if (state.running?.kind === 'run') view?.confetti(sim.world.cargo.x, sim.world.cargo.y);
    } else if (e.type === 'done') finishRun(e.result);
  }
}

function measuredText(type, cfg, r) {
  const m = r?.measured; if (!m) return '';
  if (m.liftCm != null) return `The carrier lifted ${fmt(m.liftCm, 1)} cm. The doorway is ${m.targetCm} cm up.`;
  if (m.wheelTurns != null) return `The wheel turned ${fractionText(m.wheelTurns)} turns. The exit door is at ${fractionText(m.exitTurns)} turn.`;
  if (m.turns != null) return m.through ? 'The ball dropped through both holes.' : `The top gear turned ${m.turns} times and the holes never lined up.`;
  return '';
}

function finishRun(r) {
  const run = state.running;
  state.running = null;
  updateRunButtons();
  setStatus(r?.status === 'success' ? '' : 'Press Reset or Try Again to put the passenger back.');
  if (!r || !run) return;
  const seconds = Math.round((performance.now() - run.started) / 100) / 10;
  if (run.kind === 'test') {
    const i = run.node, type = state.level.nodes[i];
    state.status[i] = r.status === 'success' ? 'pass' : 'fail';
    state.measured[i] = measuredText(type, state.configs[i], r) || (r.status === 'success' ? 'It worked!' : r.text);
    session.log('test-part', { level: state.levelId, cargo: state.cargoId, node: i, machine: type, settings: state.settings[i], result: r.status, code: r.code ?? null, reason: r.text ?? null, measured: r.measured ?? null, seconds });
    coachEvent({ type: 'test-part', node: i, result: r.status });
    if (state.selected === i) renderPanel(); else selectNode(i);
    showResult(r.status === 'success'
      ? { good: true, title: 'That Part Works!', text: `Machine ${i + 1} passed the ${CARGO[state.cargoId].kind.toLowerCase()} along. ${state.measured[i]}`, buttons: [['Next Machine', () => { hideResult(); selectNode(Math.min(i + 1, state.level.nodes.length - 1)); }], ['Close', hideResult]] }
      : { good: false, title: 'Not Quite!', text: `${r.text}`, sub: state.mode === 'challenge' && !state.revealed.has(i) ? 'Check your math, or press Show My Math for a hint.' : 'Look at the math box and try a different setting.', buttons: [['Try Again', () => { hideResult(); resetRun(); }]] });
  } else {
    if (r.status === 'success') {
      state.status = state.status.map(() => 'pass');
      session.log('run', { level: state.levelId, cargo: state.cargoId, settings: state.settings, result: 'success', seconds });
      coachEvent({ type: 'run', result: 'success' });
      const first = !session.isComplete(state.levelId, state.cargoId);
      session.markComplete(state.levelId, state.cargoId);
      if (state.mode !== 'free') session.log('level-complete', { level: state.levelId, cargo: state.cargoId, first });
      const nextLevel = state.mode === 'challenge' ? CHALLENGE_ORDER[CHALLENGE_ORDER.indexOf(state.levelId) + 1] : state.levelId === 'tutorial' ? 'level1' : null;
      const otherCargo = Object.keys(CARGO).find((c) => !session.isComplete(state.levelId, c));
      const buttons = [];
      if (nextLevel) buttons.push([`Go To ${LEVELS[nextLevel].subtitle}`, () => { if (state.mode !== 'challenge') setMode('challenge', nextLevel); else loadLevel(nextLevel); }]);
      if (otherCargo && state.mode !== 'free') buttons.push([`Try The ${CARGO[otherCargo].kind}`, () => switchCargo(otherCargo)]);
      buttons.push(['Watch Again', () => { hideResult(); resetRun(); runAll(); }], ['Close', hideResult]);
      showResult({ good: true, title: state.mode === 'free' ? 'Delivered!' : `${state.level.title} Complete!`, text: `${CARGO[state.cargoId].title} made it through every machine to the goal!`, buttons });
      setStatus('Success! 🎉');
    } else {
      const i = r.nodeIndex;
      if (i != null) state.status[i] = 'fail';
      session.log('run', { level: state.levelId, cargo: state.cargoId, settings: state.settings, result: 'fail', failedAt: i, code: r.code ?? null, reason: r.text ?? null, seconds });
      coachEvent({ type: 'run', result: 'fail' });
      showResult({ good: false, title: 'Crash! Oh No!', text: i != null ? `Machine ${i + 1} (${MACHINES[state.level.nodes[i]].title}): ${r.text}` : r.text, buttons: [[`Open Machine ${i + 1}`, () => { hideResult(); resetRun(); selectNode(i); }], ['Try Again', () => { hideResult(); resetRun(); }]] });
      setStatus('The chain reaction stopped. Fix that machine and try again.');
    }
  }
  renderChips(); updateTagClasses();
}

function showResult({ good, title, text, sub, buttons }) {
  const el = $('#result');
  el.className = `glass ${good ? 'good' : 'bad'}`;
  el.innerHTML = `<h2>${esc(title)}</h2><p>${esc(text)}</p>${sub ? `<p class="fine">${esc(sub)}</p>` : ''}<div class="buttons"></div>`;
  const b = el.querySelector('.buttons');
  buttons.forEach(([label, fn], k) => { const btn = document.createElement('button'); btn.textContent = label; if (k === 0) btn.className = 'primary'; btn.addEventListener('click', fn); b.append(btn); });
  el.hidden = false;
  b.querySelector('button')?.focus({ preventScroll: true });
}
function hideResult() { $('#result').hidden = true; }

// ------------------------------------------------------------------ coach (Learn mode)
function renderCoach() {
  const box = $('#coach');
  if (state.mode !== 'learn' || state.levelId !== 'tutorial' || state.selected != null) { box.hidden = true; return; }
  const k = Math.min(state.coachStep, TUTORIAL_STEPS.length - 1), step = TUTORIAL_STEPS[k];
  box.innerHTML = `<p class="eyebrow">Tutorial · Step ${k + 1} of ${TUTORIAL_STEPS.length}</p><div class="coach-progress">${TUTORIAL_STEPS.map((_, j) => `<i class="${j < k ? 'done' : j === k ? 'now' : ''}"></i>`).join('')}</div><h2>${esc(step.title)}</h2>${step.body()}${step.hint ? `<p class="coach-hint">💡 ${esc(step.hint)}</p>` : ''}
    <div class="coach-nav">${k > 0 ? '<button id="coach-back" class="small">Back</button>' : ''}${step.next ? '<button id="coach-next" class="primary">Next</button>' : ''}${step.finish ? '<button id="coach-done" class="primary">Go To Challenge Level 1</button>' : ''}</div>`;
  box.hidden = false;
  box.querySelector('#coach-next')?.addEventListener('click', () => advanceCoach());
  box.querySelector('#coach-back')?.addEventListener('click', () => { state.coachStep = Math.max(0, k - 1); prefs.coachStep = state.coachStep; savePrefs(); renderCoach(); });
  box.querySelector('#coach-done')?.addEventListener('click', () => setMode('challenge', 'level1'));
}
function advanceCoach() {
  state.coachStep = Math.min(TUTORIAL_STEPS.length - 1, state.coachStep + 1);
  prefs.coachStep = state.coachStep; savePrefs();
  session.log('tutorial-step', { level: 'tutorial', step: state.coachStep, title: TUTORIAL_STEPS[state.coachStep].title });
  renderCoach();
}
function coachEvent(e) {
  if (state.mode !== 'learn' || state.levelId !== 'tutorial') return;
  const step = TUTORIAL_STEPS[state.coachStep];
  if (step?.wait?.(e)) advanceCoach();
}

// ------------------------------------------------------------------ modes, levels, cargo
function setMode(mode, levelId) {
  state.mode = mode;
  session.log('mode', { mode });
  state.variant = 0;
  if (mode === 'learn') loadLevel('tutorial');
  else if (mode === 'challenge') loadLevel(CHALLENGE_ORDER.includes(levelId) ? levelId : (CHALLENGE_ORDER.find((l) => !session.anyComplete(l)) ?? 'level1'));
  else loadLevel(levelId?.startsWith('free-') && MACHINES[levelId.slice(5)] ? levelId : 'free-seesaw');
  if (mode === 'challenge' && !levelId) openLevelDialog();
  if (mode === 'free' && !levelId) openLevelDialog();
}

function switchCargo(cargoId) {
  if (state.running) return;
  session.log('cargo', { level: state.levelId, cargo: cargoId });
  sound.play(CARGO[cargoId].sound);
  loadLevel(state.levelId, { cargoId, keepCamera: true });
  toast(`${CARGO[cargoId].title} weighs ${CARGO[cargoId].weight} N. The numbers changed: redo your math!`);
}

function openLevelDialog() {
  const d = $('#level-dialog'), cardsEl = $('#level-cards');
  const badges = (id) => Object.keys(CARGO).map((c) => `<span title="${esc(CARGO[c].kind)}${session.isComplete(id, c) ? ' complete' : ''}" style="opacity:${session.isComplete(id, c) ? 1 : 0.25}">${{ ball: '🏓', chicken: '🐔', llama: '🦙' }[c]}</span>`).join(' ');
  if (state.mode === 'free') {
    $('#level-dialog-eyebrow').textContent = 'Free Play'; $('#level-dialog-title').textContent = 'Choose A Machine To Explore';
    let html = '';
    for (const fam of ['lever', 'pulley', 'gear']) {
      html += `<h3 class="card-group">${FAMILY[fam].title}s</h3>`;
      html += MACHINE_ORDER.filter((t) => MACHINES[t].family === fam).map((t) => `<button class="card fam-${fam}" data-level="free-${t}"><strong>${esc(MACHINES[t].title)}</strong><span>${esc(MACHINES[t].subtitle)}</span><span>${esc(MACHINES[t].blurb)}</span></button>`).join('');
    }
    cardsEl.innerHTML = html;
  } else {
    $('#level-dialog-eyebrow').textContent = 'Challenge'; $('#level-dialog-title').textContent = 'Choose A Level';
    cardsEl.innerHTML = CHALLENGE_ORDER.map((id) => { const L = LEVELS[id]; return `<button class="card" data-level="${id}"><span class="eyebrow">${esc(L.subtitle)} · ${L.nodes.length} machines</span><strong>${esc(L.title)}</strong><span>${esc(L.blurb)}</span><span class="badges">${badges(id)}</span></button>`; }).join('');
  }
  cardsEl.querySelectorAll('[data-level]').forEach((b) => b.addEventListener('click', () => { d.close(); loadLevel(b.dataset.level); }));
  d.showModal();
}

function openReference(focusId = null) {
  session.log('reference', { term: focusId });
  const d = $('#reference-dialog');
  $('#ref-search').value = '';
  renderReference($('#ref-body'), '', focusId);
  if (!d.open) d.showModal();
}

// ------------------------------------------------------------------ misc UI
let toastTimer = null;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 3600); }
function setStatus(msg) { $('#status').textContent = msg; }

function renderWho() {
  $('#session-id').textContent = session.id;
}

async function downloadLog() {
  const { text, filename } = await session.exportFile(BUILD ? { fullId: BUILD.fullId, version: BUILD.version } : { fullId: 'development' });
  const url = URL.createObjectURL(new Blob([text], { type: 'application/octet-stream' }));
  const a = document.createElement('a'); a.href = url; a.download = filename; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast(`Saved ${filename}. Turn it in on Google Classroom.`);
}

function wire() {
  $$('.modes button').forEach((b) => b.addEventListener('click', () => { if (!state.running && b.dataset.mode !== state.mode) setMode(b.dataset.mode); else if (b.dataset.mode === state.mode && state.mode !== 'learn') openLevelDialog(); }));
  $$('.cargo-pick button').forEach((b) => b.addEventListener('click', () => { if (b.dataset.cargo !== state.cargoId) switchCargo(b.dataset.cargo); }));
  $('#chips').addEventListener('click', (e) => { const c = e.target.closest('[data-node]'); if (c) selectNode(Number(c.dataset.node)); });
  $('#change-level').addEventListener('click', () => { if (state.mode === 'learn') { state.coachStep = 0; prefs.coachStep = 0; savePrefs(); loadLevel('tutorial'); } else openLevelDialog(); });
  $('#run').addEventListener('click', runAll);
  $('#reset').addEventListener('click', resetRun);
  $$('.speed button').forEach((b) => b.addEventListener('click', () => { state.speed = Number(b.dataset.speed); $$('.speed button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); }));
  $('#cam-home').addEventListener('click', () => { if (view) { view.userMoved = true; view.homeView(); } });
  $('#cam-side').addEventListener('click', () => { if (view) { view.userMoved = true; view.sideView(); } });
  $('#cam-in').addEventListener('click', () => view?.zoom(0.75));
  $('#cam-out').addEventListener('click', () => view?.zoom(1.33));
  $('#cam-follow').addEventListener('click', (e) => { const on = e.currentTarget.getAttribute('aria-pressed') !== 'true'; e.currentTarget.setAttribute('aria-pressed', String(on)); if (view) { view.follow = on && !!state.running; view.userMoved = false; } });
  $('#open-reference').addEventListener('click', () => openReference());
  $('#ref-search').addEventListener('input', (e) => renderReference($('#ref-body'), e.target.value));
  $('#open-help').addEventListener('click', () => $('#help-dialog').showModal());
  $('#fullscreen').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); });
  $$('dialog .dialog-close').forEach((b) => b.addEventListener('click', () => b.closest('dialog').close()));
  $('#download-log').addEventListener('click', downloadLog);
  $('#start-form').addEventListener('submit', () => { prefs.introSeen = true; savePrefs(); session.log('intro-closed'); });
  $('#reduced').checked = !!prefs.reduced; document.body.classList.toggle('reduced', !!prefs.reduced);
  $('#reduced').addEventListener('change', (e) => { prefs.reduced = e.target.checked; savePrefs(); document.body.classList.toggle('reduced', prefs.reduced); });
  $('#mute').checked = !!prefs.muted; sound.muted = !!prefs.muted;
  $('#mute').addEventListener('change', (e) => { prefs.muted = e.target.checked; sound.muted = prefs.muted; savePrefs(); });
  $('#build-details').addEventListener('click', () => {
    $('#build-info').textContent = BUILD ? Object.entries(BUILD).map(([k, v]) => `${k}: ${v}`).join('\n') : 'Development copy (not a numbered build).';
    $('#build-dialog').showModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.target.closest?.('input, dialog')) return;
    if (e.key === 'Escape' && state.selected != null) closePanel();
  });
  document.addEventListener('visibilitychange', () => { session.log('visibility', { hidden: document.hidden }); session.save(); });
  window.addEventListener('pagehide', () => session.save());
  setInterval(() => { if (session.dirty) session.save(); }, 5000);
}

function updateInsets() {
  if (!view) return;
  const side = !$('#panel').hidden ? $('#panel') : !$('#coach').hidden ? $('#coach') : null;
  const top = $('#levelbar').getBoundingClientRect().bottom + 14, bottom = window.innerHeight - $('#actionbar').getBoundingClientRect().top + 6;
  const wide = !!side && window.innerWidth > 860;
  document.body.classList.toggle('with-side', wide);
  view.setInsets({ left: wide ? side.getBoundingClientRect().right + 10 : 0, top, bottom });
}

// ------------------------------------------------------------------ main loop
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  applyDragFrame();
  if (!state.running && state.sim?.preview != null) state.sim.previewStep(dt);
  if (state.running && state.sim) {
    state.sim.advance(dt * state.speed);
    handleSimEvents();
  }
  if (view) {
    updateInsets();
    view.frameSim(dt);
    if (!state.running) view.follow = false;
    view.render(dt);
    positionTags();
  }
  if (diagram && !$('#panel').hidden) diagram.update(now / 1000, !!prefs.reduced);
  requestAnimationFrame(frame);
}

// Test hook: advance the running simulation quickly (used by automated browser checks).
window.__app = { loadLevel, setMode, selectNode, setVar, testPart, runAll, resetRun, switchCargo, state, session, MACHINES, rebuild };
window.__advance = (seconds) => { for (let t = 0; t < seconds && state.running; t += 0.05) { state.sim.advance(0.05); handleSimEvents(); } return state.sim?.result ?? null; };

wire();
renderWho();
if (BUILD) console.info(`THE GREAT CONTRAPTION ${BUILD.fullId}`);
setMode(state.mode, state.mode === 'learn' ? 'tutorial' : state.levelId);
if (!prefs.introSeen) $('#start-dialog').showModal();
requestAnimationFrame(frame);
