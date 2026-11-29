// Interactive example sandboxes shown in each machine panel ("Example: How It Works").
// Each example has its own friendly numbers, separate from the student's puzzle.
// Every value can be changed four ways: drag the part in the picture, the − / + buttons,
// the slider, or by typing a number. In Challenge mode the computed results are hidden;
// the picture still shows which side wins and how far things move.
const NS = 'http://www.w3.org/2000/svg';
const C = { effort: '#1f8a7d', load: '#c2771c', fulcrum: '#7d52a8', ink: '#163b39', gearA: '#d49a2a', gearB: '#2f7fb5', gearC: '#e0b44c', gearD: '#5b9bd0', rope: '#8b6a3e', beam: '#c9d3d1', good: '#2f8a3e', bad: '#c8432f' };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const r1 = (x) => Math.round(x * 10) / 10;
function el(tag, attrs = {}, parent) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); parent?.append(e); return e; }
function text(parent, x, y, str, attrs = {}) { const t = el('text', { x, y, 'font-size': 12, fill: C.ink, 'text-anchor': 'middle', ...attrs }, parent); t.textContent = str; return t; }
function arrow(g, x, y1, y2, color, width = 5) {
  el('line', { x1: x, x2: x, y1, y2, stroke: color, 'stroke-width': width, 'stroke-linecap': 'round' }, g);
  const d = Math.sign(y2 - y1) || 1;
  el('path', { d: `M${x - 7},${y2 - d * 2} L${x + 7},${y2 - d * 2} L${x},${y2 + d * 9} Z`, fill: color }, g);
}
function gearPath(teeth, r) {
  const ra = r + 3.5, rd = r - 3.5, step = Math.PI * 2 / teeth;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    for (const [rr, ang] of [[rd, a - step * 0.5], [rd, a - step * 0.25], [ra, a - step * 0.15], [ra, a + step * 0.15], [rd, a + step * 0.25]]) d += `${d ? 'L' : 'M'}${(rr * Math.cos(ang)).toFixed(1)},${(rr * Math.sin(ang)).toFixed(1)}`;
  }
  return d + 'Z';
}
const clampStep = (def, x) => {
  const v = Math.min(def.max, Math.max(def.min, Math.round(x / def.step) * def.step));
  return Math.round(v * 1000) / 1000;
};

// ---------------------------------------------------------------- example definitions
const LEVER_START = {
  seesaw: { effort: 25, load: 10, xE: 0, xF: 100, xL: 300 },
  wheelbarrow: { effort: 12, load: 30, xF: 0, xL: 100, xE: 300 },
  flipper: { effort: 35, load: 10, xF: 0, xE: 100, xL: 300 },
};
const LEVER_DEFS = [
  { key: 'effort', role: 'effort', label: 'Effort Force', min: 1, max: 100, step: 1, unit: 'N' },
  { key: 'load', role: 'load', label: 'Load Force', min: 1, max: 100, step: 1, unit: 'N' },
  { key: 'xF', role: 'fulcrum', label: 'Fulcrum At', min: 0, max: 300, step: 10, unit: 'cm' },
  { key: 'xE', role: 'effort', label: 'Effort At', min: 0, max: 300, step: 10, unit: 'cm' },
  { key: 'xL', role: 'load', label: 'Load At', min: 0, max: 300, step: 10, unit: 'cm' },
];
const PULLEY_DEFS = [
  { key: 'strands', label: 'Strands', min: 1, max: 6, step: 1, unit: '' },
  { key: 'load', role: 'load', label: 'Load Force', min: 2, max: 100, step: 1, unit: 'N' },
  { key: 'effort', role: 'effort', label: 'Effort Force', min: 1, max: 100, step: 1, unit: 'N' },
  { key: 'pull', role: 'effort', label: 'Rope Pulled', min: 10, max: 120, step: 5, unit: 'cm' },
];
const GEAR_DEFS = {
  pair: [
    { key: 'a', role: 'driver', label: 'Driver Teeth', min: 8, max: 48, step: 1, unit: '' },
    { key: 'b', role: 'driven', label: 'Driven Teeth', min: 8, max: 48, step: 1, unit: '' },
    { key: 'turns', role: 'driver', label: 'Driver Turns', min: 1, max: 12, step: 1, unit: '' },
  ],
  rack: [
    { key: 'a', role: 'driver', label: 'Driver Teeth', min: 8, max: 48, step: 1, unit: '' },
    { key: 'b', role: 'driven', label: 'Driven Teeth', min: 8, max: 48, step: 1, unit: '' },
    { key: 'turns', label: 'Motor Turns', min: 1, max: 12, step: 1, unit: '' },
    { key: 'travel', label: 'Rack Per Turn', min: 10, max: 60, step: 5, unit: 'cm' },
  ],
  compound: [
    { key: 'a', role: 'driver', label: 'Gear A Teeth', min: 8, max: 40, step: 1, unit: '' },
    { key: 'b', role: 'driven', label: 'Gear B Teeth', min: 8, max: 40, step: 1, unit: '' },
    { key: 'c', role: 'driver', label: 'Gear C Teeth', min: 8, max: 40, step: 1, unit: '' },
    { key: 'd', role: 'driven', label: 'Gear D Teeth', min: 8, max: 40, step: 1, unit: '' },
    { key: 'turns', label: 'Motor Turns', min: 1, max: 12, step: 1, unit: '' },
  ],
};
export function exampleKind(type) {
  if (['seesaw', 'wheelbarrow', 'flipper'].includes(type)) return 'lever';
  if (['tackle', 'elevator', 'hoist'].includes(type)) return 'pulley';
  return type === 'rack' ? 'rack' : type === 'rack2' ? 'compound' : 'pair';
}
export function exampleDefs(type) {
  const k = exampleKind(type);
  return k === 'lever' ? LEVER_DEFS : k === 'pulley' ? PULLEY_DEFS : GEAR_DEFS[k];
}
export function exampleStart(type) {
  const k = exampleKind(type);
  if (k === 'lever') return { ...LEVER_START[type] };
  if (k === 'pulley') return { strands: 2, load: 20, effort: 12, pull: 60 };
  if (k === 'rack') return { a: 12, b: 24, turns: 2, travel: 30 };
  if (k === 'compound') return { a: 12, b: 24, c: 12, d: 36, turns: 6 };
  return { a: 12, b: 24, turns: 2 };
}

// ---------------------------------------------------------------- lever physics (example)
export function leverResult(s) {
  const dE = Math.abs(s.xE - s.xF), dL = Math.abs(s.xL - s.xF);
  const between = (a, b, c) => (a - b) * (c - b) < 0; // is b between a and c?
  const cls = between(s.xE, s.xF, s.xL) ? 'First-Class Lever' : between(s.xF, s.xL, s.xE) ? 'Second-Class Lever' : between(s.xF, s.xE, s.xL) ? 'Third-Class Lever' : null;
  const ok = dE > 0 && dL > 0;
  const ma = ok ? dE / dL : null;
  const need = ok ? s.load * dL / dE : null;
  const tE = s.effort * dE, tL = s.load * dL;
  const winner = !ok ? 'none' : Math.abs(tE - tL) <= 0.005 * Math.max(tE, tL) ? 'balanced' : tE > tL ? 'effort' : 'load';
  return { dE, dL, cls, ma, need, winner, sameSide: ok && Math.sign(s.xE - s.xF) === Math.sign(s.xL - s.xF) };
}
export const pulleyResult = (s) => ({ ma: s.strands, need: s.load / s.strands, each: s.load / s.strands, winner: s.effort * s.strands > s.load * 1.0001 ? 'effort' : Math.abs(s.effort * s.strands - s.load) < 0.001 ? 'balanced' : 'load', rise: s.pull / s.strands });
export function gearResult(s, kind) {
  const gr = kind === 'compound' ? (s.b / s.a) * (s.d / s.c) : s.b / s.a;
  const out = s.turns / gr;
  return { gr, out, rack: kind === 'rack' ? out * s.travel : null };
}

// ---------------------------------------------------------------- the example widget
export function createExample(container, { type, values, reveal, onChange }) {
  const kind = exampleKind(type);
  const defs = exampleDefs(type);
  const v = values; // shared, persistent state object
  container.innerHTML = `<div class="ex-picture"></div><p class="ex-result" aria-live="polite"></p><div class="ex-controls"></div>`;
  const pic = container.querySelector('.ex-picture'), resultEl = container.querySelector('.ex-result'), controls = container.querySelector('.ex-controls');
  const H = ['pair', 'rack', 'compound'].includes(kind) ? 232 : 200;
  const svg = el('svg', { viewBox: `0 0 340 ${H}`, role: 'img', 'aria-label': 'Example diagram. Drag the parts to change them.' }, pic);
  svg.style.fontFamily = 'inherit'; svg.style.touchAction = 'none';
  const layer = el('g', {}, svg);
  let anim = { tilt: 0, lift: 0, spin: 0, t: 0 };
  let handles = [];

  // control rows: − / box / + / slider for every example value
  controls.innerHTML = defs.map((d) => `<div class="ex-row ${d.role ? `role-row role-${d.role}` : ''}" data-key="${d.key}"><label for="ex-${d.key}">${esc(d.label)}</label>
    <button type="button" data-step="-1" aria-label="Less ${esc(d.label)}">−</button>
    <span class="numbox small"><input id="ex-${d.key}" class="num" type="text" inputmode="decimal" autocomplete="off" maxlength="5" value="${v[d.key]}">${d.unit ? `<span class="unit">${esc(d.unit)}</span>` : ''}</span>
    <button type="button" data-step="1" aria-label="More ${esc(d.label)}">+</button>
    <input type="range" min="${d.min}" max="${d.max}" step="${d.step}" value="${v[d.key]}" aria-label="${esc(d.label)} slider"></div>`).join('');
  const set = (key, x, via) => {
    const d = defs.find((q) => q.key === key);
    let val = clampStep(d, x);
    if (kind === 'lever' && ['xE', 'xF', 'xL'].includes(key)) {
      // two parts can't share a spot on the beam
      const others = ['xE', 'xF', 'xL'].filter((k) => k !== key).map((k) => v[k]);
      if (others.includes(val)) val = others.includes(val + d.step) || val + d.step > d.max ? val - d.step : val + d.step;
      val = Math.min(d.max, Math.max(d.min, val));
      if (others.includes(val)) return;
    }
    if (v[key] === val) { syncControls(); return; }
    v[key] = val;
    syncControls(); draw();
    onChange?.(key, val, via);
  };
  function syncControls() {
    for (const row of controls.querySelectorAll('.ex-row')) {
      const k = row.dataset.key;
      const box = row.querySelector('input.num'), range = row.querySelector('input[type=range]');
      if (document.activeElement !== box) box.value = v[k];
      range.value = v[k];
    }
  }
  for (const row of controls.querySelectorAll('.ex-row')) {
    const k = row.dataset.key, d = defs.find((q) => q.key === k);
    row.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => set(k, v[k] + Number(b.dataset.step) * d.step, 'button')));
    const range = row.querySelector('input[type=range]'), box = row.querySelector('input.num');
    range.addEventListener('input', () => set(k, Number(range.value), 'slider'));
    box.addEventListener('input', () => { const c = box.value.replace(/[^0-9.]/g, ''); if (c !== box.value) box.value = c; });
    const commit = () => { const x = parseFloat(box.value); if (Number.isFinite(x)) set(k, x, 'typed'); box.value = v[k]; };
    box.addEventListener('change', commit);
    box.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); commit(); } });
  }

  // ---------------------------------------------------------------- dragging in the picture
  const toSvg = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  let drag = null;
  svg.addEventListener('pointerdown', (e) => {
    const h = e.target.closest('[data-handle]');
    if (!h) return;
    const spec = handles.find((q) => q.id === h.dataset.handle);
    if (!spec) return;
    e.preventDefault(); svg.setPointerCapture(e.pointerId);
    const p = toSvg(e);
    drag = { spec, start: p, startVals: { ...v }, axis: spec.axis ?? null };
    svg.classList.add('dragging');
  });
  svg.addEventListener('pointermove', (e) => {
    if (!drag) { const h = e.target.closest?.('[data-handle]'); svg.style.cursor = h ? (handles.find((q) => q.id === h.dataset.handle)?.cursor ?? 'grab') : 'default'; return; }
    const p = toSvg(e), dx = p.x - drag.start.x, dy = p.y - drag.start.y;
    if (!drag.axis) { if (Math.hypot(dx, dy) < 5) return; drag.axis = drag.spec.x && drag.spec.y ? (Math.abs(dx) > Math.abs(dy) ? 'x' : 'y') : drag.spec.x ? 'x' : drag.spec.y ? 'y' : 'r'; }
    if (drag.axis === 'r' && drag.spec.r) { const s = drag.spec.r; set(s.key, s.value(p), 'drag'); return; }
    const s = drag.spec[drag.axis]; if (!s) return;
    set(s.key, drag.startVals[s.key] + (drag.axis === 'x' ? dx : dy) * s.per, 'drag');
  });
  const end = () => { if (drag) { drag = null; svg.classList.remove('dragging'); onChange?.(null, null, 'drag-end'); } };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);

  // ---------------------------------------------------------------- drawing
  function draw() {
    layer.replaceChildren();
    handles = [];
    if (kind === 'lever') drawLever(); else if (kind === 'pulley') drawPulley(); else drawGears();
  }

  const X0 = 30, X1 = 310, sx = (cm) => X0 + (cm / 300) * (X1 - X0);
  function drawLever() {
    const R = leverResult(v), by = 112;
    const tilt = anim.tilt; // radians, positive = load end up
    const fx = sx(v.xF);
    const g = el('g', {}, layer);
    // ground and fulcrum
    el('line', { x1: 10, x2: 330, y1: 160, y2: 160, stroke: '#cfc6ad', 'stroke-width': 2 }, layer);
    // rotate the beam group about the fulcrum: load side up when tilt > 0
    const dirL = Math.sign(v.xL - v.xF) || 1;
    const deg = -dirL * tilt * 57.3;
    const beam = el('g', { transform: `rotate(${deg} ${fx} ${by})` }, g);
    el('rect', { x: X0 - 6, y: by - 5, width: X1 - X0 + 12, height: 10, rx: 4, fill: C.beam, stroke: C.ink, 'stroke-width': 1.2 }, beam);
    for (let cm = 0; cm <= 300; cm += 50) el('line', { x1: sx(cm), x2: sx(cm), y1: by - 5, y2: by + 5, stroke: '#7f8d8a', 'stroke-width': 1 }, beam);
    // effort arm and load arm overlays
    if (R.dE > 0) el('rect', { x: Math.min(sx(v.xE), fx), y: by - 9, width: Math.abs(sx(v.xE) - fx), height: 4, fill: C.effort }, beam);
    if (R.dL > 0) el('rect', { x: Math.min(sx(v.xL), fx), y: by + 5, width: Math.abs(sx(v.xL) - fx), height: 4, fill: C.load }, beam);
    // load: a box sitting on the beam (bigger = heavier); drag sideways to move, down = heavier
    const lw = 14 + Math.sqrt(v.load) * 3.2, lx = sx(v.xL);
    const lg = el('g', { 'data-handle': 'load' }, beam);
    el('rect', { x: lx - lw / 2, y: by - 5 - lw, width: lw, height: lw, rx: 4, fill: C.load, stroke: '#6e430d', 'stroke-width': 1.5 }, lg);
    text(lg, lx, by - 5 - lw / 2 + 4, `${v.load}`, { fill: '#fff', 'font-weight': 700, 'font-size': 11 });
    // effort: a weight hanging below (pushes down) or a hand pulling up, whichever lifts the load
    const ex = sx(v.xE), ew = 14 + Math.sqrt(v.effort) * 3.2;
    const eg = el('g', { 'data-handle': 'effort' }, beam);
    const effortDown = !R.sameSide;
    if (effortDown) {
      el('line', { x1: ex, x2: ex, y1: by + 5, y2: by + 18, stroke: C.rope, 'stroke-width': 2 }, eg);
      el('rect', { x: ex - ew / 2, y: by + 18, width: ew, height: ew * 0.8, rx: 5, fill: C.effort, stroke: '#0f544c', 'stroke-width': 1.5 }, eg);
      text(eg, ex, by + 18 + ew * 0.4 + 4, `${v.effort}`, { fill: '#fff', 'font-weight': 700, 'font-size': 11 });
    } else {
      el('line', { x1: ex, x2: ex, y1: by - 5, y2: by - 26, stroke: C.rope, 'stroke-width': 2 }, eg);
      el('rect', { x: ex - ew / 2, y: by - 26 - ew * 0.8, width: ew, height: ew * 0.8, rx: 5, fill: C.effort, stroke: '#0f544c', 'stroke-width': 1.5 }, eg);
      text(eg, ex, by - 26 - ew * 0.4 + 4, `${v.effort}`, { fill: '#fff', 'font-weight': 700, 'font-size': 11 });
      arrow(eg, ex + ew / 2 + 8, by - 18, by - 40, C.effort, 3);
    }
    // fulcrum triangle (drag sideways)
    const fg = el('g', { 'data-handle': 'fulcrum' }, g);
    el('path', { d: `M${fx},${by + 6} l-14,26 h28 z`, fill: C.fulcrum, stroke: '#4e2d6e', 'stroke-width': 1.2 }, fg);
    el('rect', { x: fx - 16, y: by + 32, width: 32, height: 26, fill: 'transparent' }, fg);
    // labels
    text(layer, 170, 18, R.cls ?? 'Put the fulcrum, effort, and load in different spots', { 'font-weight': 700, 'font-size': 14, fill: C.fulcrum });
    text(layer, 330, 194, 'Drag the parts. Drag a weight down to make it heavier.', { 'font-size': 10, 'text-anchor': 'end', fill: '#5b6f68' });
    const per = 300 / (X1 - X0);
    handles.push(
      { id: 'fulcrum', x: { key: 'xF', per }, cursor: 'ew-resize' },
      { id: 'load', x: { key: 'xL', per }, y: { key: 'load', per: 0.5 }, cursor: 'move' },
      { id: 'effort', x: { key: 'xE', per }, y: { key: 'effort', per: 0.5 }, cursor: 'move' },
    );
  }

  function drawPulley() {
    const P = pulleyResult(v), n = v.strands, cx = 190, top = 34;
    el('rect', { x: 70, y: 14, width: 250, height: 9, rx: 3, fill: '#a8723f' }, layer);
    const bw = 26 + 15 * n;
    el('rect', { x: cx - bw / 2, y: top, width: bw, height: 15, rx: 5, fill: C.fulcrum }, layer);
    const lift = anim.lift; // 0..1 of the motion
    const my = 112 - lift * Math.min(40, P.rise * 0.6);
    // strands
    for (let k = 0; k < n; k++) {
      const x = cx - bw / 2 + 13 + (bw - 26) * (n === 1 ? 0.5 : k / (n - 1));
      el('line', { x1: x, x2: x, y1: top + 15, y2: my, stroke: C.rope, 'stroke-width': 3 }, layer);
      text(layer, x + 7, (top + 15 + my) / 2 + 4, String(k + 1), { fill: C.effort, 'font-weight': 700, 'font-size': 11 });
    }
    // moving block with a side handle that adds strands when dragged outward
    const mb = el('g', {}, layer);
    el('rect', { x: cx - bw / 2, y: my, width: bw, height: 15, rx: 5, fill: C.load }, mb);
    const hg = el('g', { 'data-handle': 'strands' }, mb);
    el('rect', { x: cx + bw / 2 - 2, y: my - 2, width: 16, height: 19, rx: 4, fill: '#fff', stroke: C.ink, 'stroke-width': 1.5 }, hg);
    text(hg, cx + bw / 2 + 6, my + 12, '↔', { 'font-size': 11 });
    // load box (down = heavier)
    const lw = 16 + Math.sqrt(v.load) * 3.4;
    const lg = el('g', { 'data-handle': 'load' }, mb);
    el('line', { x1: cx, x2: cx, y1: my + 15, y2: my + 22, stroke: C.rope, 'stroke-width': 2 }, lg);
    el('rect', { x: cx - lw / 2, y: my + 22, width: lw, height: lw * 0.75, rx: 5, fill: '#f3e6c8', stroke: C.load, 'stroke-width': 2 }, lg);
    text(lg, cx, my + 22 + lw * 0.375 + 4, `${v.load} N`, { 'font-weight': 700, 'font-size': 11 });
    // effort rope over the top and down to the effort weight on the left
    const ex = 52, ey = 70 + lift * Math.min(70, v.pull * 0.6);
    el('line', { x1: cx - bw / 2, y1: top + 7, x2: ex, y2: top + 7, stroke: C.rope, 'stroke-width': 3 }, layer);
    el('line', { x1: ex, x2: ex, y1: top + 7, y2: ey, stroke: C.rope, 'stroke-width': 3 }, layer);
    const ew = 14 + Math.sqrt(v.effort) * 3.2;
    const eg = el('g', { 'data-handle': 'effort' }, layer);
    el('rect', { x: ex - ew / 2, y: ey, width: ew, height: ew * 0.8, rx: 5, fill: C.effort, stroke: '#0f544c', 'stroke-width': 1.5 }, eg);
    text(eg, ex, ey + ew * 0.4 + 4, `${v.effort}`, { fill: '#fff', 'font-weight': 700, 'font-size': 11 });
    // pull-distance marker on a little ruler (drag up/down)
    const rx0 = 16, ry0 = 70, rlen = Math.min(70, v.pull * 0.6);
    el('line', { x1: rx0, x2: rx0, y1: ry0, y2: ry0 + 72, stroke: '#c9b77a', 'stroke-width': 6, 'stroke-linecap': 'round' }, layer);
    const pg = el('g', { 'data-handle': 'pull' }, layer);
    el('path', { d: `M${rx0 + 4},${ry0 + rlen} l10,-6 v12 z`, fill: C.ink }, pg);
    el('rect', { x: rx0 - 6, y: ry0 + rlen - 9, width: 26, height: 18, fill: 'transparent' }, pg);
    text(layer, 300, 194, 'Drag weights, the ↔ handle, or the pull marker.', { 'font-size': 10, 'text-anchor': 'end', fill: '#5b6f68' });
    handles.push(
      { id: 'strands', x: { key: 'strands', per: 1 / 15 }, cursor: 'ew-resize' },
      { id: 'load', y: { key: 'load', per: 0.5 }, cursor: 'ns-resize' },
      { id: 'effort', y: { key: 'effort', per: 0.5 }, cursor: 'ns-resize' },
      { id: 'pull', y: { key: 'pull', per: 1 / 0.6 }, cursor: 'ns-resize' },
    );
  }

  function drawGears() {
    const G = gearResult(v, kind);
    const scale = kind === 'compound' ? 1.2 : 1.4; // svg px of radius per tooth (fixed, so dragging feels steady)
    const cy = 92;
    const gear = (teeth, x, y, color, angle, id) => {
      const r = teeth * scale;
      const g = el('g', { transform: `translate(${x} ${y})` }, layer);
      const rot = el('g', { transform: `rotate(${angle * 57.3})` }, g);
      el('path', { d: gearPath(teeth, r), fill: color, stroke: C.ink, 'stroke-width': 1 }, rot);
      el('circle', { cx: r * 0.62, cy: 0, r: 3.5, fill: '#fff', stroke: C.ink }, rot);
      el('circle', { r: 3.5, fill: C.ink }, g);
      // invisible ring around the rim: drag outward for more teeth, inward for fewer
      el('circle', { r: r + 1, fill: 'none', stroke: 'transparent', 'stroke-width': 16, 'data-handle': id, 'pointer-events': 'stroke' }, g);
      handles.push({ id, r: { key: id, value: (p) => Math.hypot(p.x - x, p.y - y) / scale }, cursor: 'nwse-resize' });
      return r;
    };
    const turnsA = anim.spin;
    if (kind === 'compound') {
      const rA = v.a * scale, rB = v.b * scale, rC = v.c * scale, rD = v.d * scale;
      const ax = 18 + rA, bx = ax + rA + rB, dx = bx + rC + rD;
      const shift = Math.min(0, 330 - (dx + rD)); // keep everything on screen
      const angB = -turnsA * Math.PI * 2 * v.a / v.b, angD = -angB * v.c / v.d;
      gear(v.a, ax + shift, cy, C.gearA, turnsA * Math.PI * 2, 'a');
      gear(v.b, bx + shift, cy, C.gearB, angB, 'b');
      gear(v.c, bx + shift, cy, C.gearC, angB, 'c');
      gear(v.d, dx + shift, cy, C.gearD, angD, 'd');
      text(layer, ax + shift, cy + rA + 18, `A ${v.a}`, { 'font-weight': 700, fill: '#8a5d0c' });
      text(layer, bx + shift, cy + rB + 18, `B ${v.b} + C ${v.c}`, { 'font-weight': 700, fill: C.gearB });
      text(layer, dx + shift, cy + rD + 18, `D ${v.d}`, { 'font-weight': 700, fill: C.gearB });
    } else {
      const rA = v.a * scale, rB = v.b * scale;
      const ax = Math.max(18 + rA, 170 - (rA + rB) / 2), bx = ax + rA + rB;
      const angB = -turnsA * Math.PI * 2 * v.a / v.b;
      gear(v.a, ax, cy, C.gearA, turnsA * Math.PI * 2, 'a');
      gear(v.b, bx, cy, C.gearB, angB, 'b');
      text(layer, ax, cy + rA + 18, `Driver ${v.a}`, { 'font-weight': 700, fill: '#8a5d0c' });
      text(layer, bx, cy + rB + 18, `Driven ${v.b}`, { 'font-weight': 700, fill: C.gearB });
      if (kind === 'rack') {
        // a rack under the driven gear slides as it turns
        const off = ((turnsA * v.a / v.b) * v.travel * 0.4) % 60;
        const ry = 192;
        el('rect', { x: 20, y: ry, width: 300, height: 8, fill: '#9aa7a5' }, layer);
        el('rect', { x: 150 + off - 40, y: ry - 3, width: 80, height: 14, rx: 3, fill: C.load, opacity: 0.85 }, layer);
      }
    }
    text(layer, 330, 226, 'Drag a gear’s edge out for more teeth, in for fewer.', { 'font-size': 10, 'text-anchor': 'end', fill: '#5b6f68' });
  }

  // ---------------------------------------------------------------- result line
  function resultText() {
    if (kind === 'lever') {
      const R = leverResult(v);
      if (R.winner === 'none') return { cls: '', html: 'Move the parts apart so each has its own spot.' };
      const picture = R.winner === 'effort' ? 'The effort wins: the load goes up!' : R.winner === 'balanced' ? 'Balanced: the beam stays level.' : 'The load wins: the effort is not strong enough.';
      if (!reveal) return { cls: R.winner, html: esc(picture) };
      const E = (x) => `<span class="role role-effort">${x}</span>`, L = (x) => `<span class="role role-load">${x}</span>`;
      return { cls: R.winner, html: `MA = ${E('effort arm')} ÷ ${L('load arm')} = ${E(R.dE)} ÷ ${L(R.dL)} = <b>${r1(R.ma)}</b>. Effort needed = ${L(v.load)} × ${L(R.dL)} ÷ ${E(R.dE)} = <b>${E(`${r1(R.need)} N`)}</b>. ${esc(picture)} If the effort moves 10 cm, the load moves 10 × ${L(R.dL)} ÷ ${E(R.dE)} = <b>${L(`${r1(10 / R.ma)} cm`)}</b>.` };
    }
    if (kind === 'pulley') {
      const P = pulleyResult(v);
      const picture = P.winner === 'effort' ? 'The effort wins: the load goes up!' : P.winner === 'balanced' ? 'Balanced: nothing moves.' : 'Too heavy: the effort cannot lift it.';
      if (!reveal) return { cls: P.winner, html: esc(picture) };
      return { cls: P.winner, html: `MA = <b>${v.strands}</b> strands. Each strand holds ${r1(P.each)} N, so you need more than <b>${r1(P.need)} N</b>. ${esc(picture)} Pull ${v.pull} cm of rope and the load rises <b>${r1(P.rise)} cm</b>.` };
    }
    const G = gearResult(v, kind);
    if (!reveal) return { cls: 'effort', html: 'Watch the white dots to count the turns.' };
    if (kind === 'compound') return { cls: 'effort', html: `Gear ratio = (${v.b} ÷ ${v.a}) × (${v.d} ÷ ${v.c}) = <b>${r1(G.gr)}</b>. ${v.turns} motor turns → gear D turns <b>${r1(G.out)}</b> times.` };
    if (kind === 'rack') return { cls: 'effort', html: `Gear ratio = ${v.b} ÷ ${v.a} = <b>${r1(G.gr)}</b>. ${v.turns} motor turns → the pinion turns ${r1(G.out)} times → the rack moves <b>${r1(G.rack)} cm</b>.` };
    return { cls: 'effort', html: `Gear ratio = <span class="role role-driven">${v.b}</span> ÷ <span class="role role-driver">${v.a}</span> = <b>${r1(G.gr)}</b>. <span class="role role-driver">${v.turns} driver turns</span> → the driven gear turns <b class="role role-driven">${r1(G.out)}</b> times.` };
  }

  let lastResult = '', lastKey = '';
  function refreshResult() {
    const r = resultText();
    if (r.html !== lastResult) { resultEl.innerHTML = r.html; resultEl.className = `ex-result ${r.cls}`; lastResult = r.html; }
  }

  draw(); refreshResult();
  return {
    // called every frame with time in seconds
    update(t, reduced) {
      const dt = Math.min(0.1, Math.max(0, t - (anim.t || t))); anim.t = t;
      if (kind === 'lever') {
        const R = leverResult(v);
        const target = R.winner === 'effort' ? 0.16 : R.winner === 'load' ? -0.16 : 0;
        anim.tilt += (target - anim.tilt) * (reduced ? 1 : Math.min(1, dt * 5));
      } else if (kind === 'pulley') {
        const P = pulleyResult(v);
        anim.lift = P.winner === 'effort' ? (reduced ? 1 : (Math.sin(t * 1.4) + 1) / 2) : 0;
      } else if (!reduced) {
        const G = gearResult(v, kind);
        // driver turns at 0.25 turn/s and loops after its set number of turns
        anim.spin = (t * 0.25) % v.turns;
      }
      // redraw only when something visible changed (cheaper on slow classroom laptops)
      const key = `${JSON.stringify(v)}|${anim.tilt.toFixed(3)}|${anim.lift.toFixed(3)}|${anim.spin.toFixed(3)}`;
      if (key !== lastKey) { draw(); lastKey = key; }
      refreshResult();
    },
  };
}
