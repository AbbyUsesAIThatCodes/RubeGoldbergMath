// Small animated SVG diagrams that show mechanical advantage and gear ratio.
const NS = 'http://www.w3.org/2000/svg';
const C = { effort: '#1f8a7d', load: '#c2771c', fulcrum: '#7d52a8', ink: '#163b39', gearA: '#d49a2a', gearB: '#2f7fb5', rope: '#8b6a3e' };

function el(tag, attrs = {}, parent) { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); parent?.append(e); return e; }
function text(parent, x, y, str, attrs = {}) { const t = el('text', { x, y, 'font-size': 12, fill: C.ink, 'text-anchor': 'middle', ...attrs }, parent); t.textContent = str; return t; }
function arrow(parent, color) {
  const g = el('g', {}, parent);
  const line = el('line', { stroke: color, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  const head = el('path', { fill: color }, g);
  return { set(x, y1, y2) { line.setAttribute('x1', x); line.setAttribute('x2', x); line.setAttribute('y1', y1); line.setAttribute('y2', y2); const d = Math.sign(y2 - y1) || 1; head.setAttribute('d', `M${x - 7},${y2 - d * 2} L${x + 7},${y2 - d * 2} L${x},${y2 + d * 9} Z`); } };
}
function gearPath(teeth, r) {
  const ra = r + 4, rd = r - 4, step = Math.PI * 2 / teeth;
  let d = '';
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [[rd, a - step * 0.5], [rd, a - step * 0.25], [ra, a - step * 0.15], [ra, a + step * 0.15], [rd, a + step * 0.25]];
    for (const [rr, ang] of pts) d += `${d ? 'L' : 'M'}${(rr * Math.cos(ang)).toFixed(1)},${(rr * Math.sin(ang)).toFixed(1)}`;
  }
  return d + 'Z';
}

// ------------------------------------------------------------------ levers
function leverDiagram(svg, n, kind, reveal) {
  const W = 340, x0 = 30, x1 = 310;
  const total = kind === 'seesaw' ? n.Le + n.Ll : kind === 'wheelbarrow' ? n.Le : n.Ll;
  const sc = (x1 - x0) / total;
  const fx = kind === 'seesaw' ? x0 + n.Le * sc : x0;
  const effX = kind === 'seesaw' ? x0 : fx + n.Le * sc;
  const loadX = fx + n.Ll * sc;
  const by = 92;
  const beam = el('g', {}, svg);
  el('rect', { x: x0 - 6, y: by - 5, width: x1 - x0 + 12, height: 10, rx: 4, fill: '#c9d3d1', stroke: C.ink, 'stroke-width': 1.2 }, beam);
  el('path', { d: `M${fx},${by + 6} l-14,26 h28 z`, fill: C.fulcrum }, svg);
  text(svg, fx + 18, by + 30, 'Fulcrum', { fill: C.fulcrum, 'font-weight': 700, 'text-anchor': 'start' });
  // arm bars
  const armY = 132;
  const bar = (a, b, color, label) => { el('line', { x1: a, x2: b, y1: armY, y2: armY, stroke: color, 'stroke-width': 4 }, svg); el('line', { x1: a, x2: a, y1: armY - 6, y2: armY + 6, stroke: color, 'stroke-width': 2 }, svg); el('line', { x1: b, x2: b, y1: armY - 6, y2: armY + 6, stroke: color, 'stroke-width': 2 }, svg); text(svg, (a + b) / 2, armY + 16, label, { fill: color, 'font-weight': 700 }); };
  const ea = [Math.min(fx, effX), Math.max(fx, effX)], la = [Math.min(fx, loadX), Math.max(fx, loadX)];
  if (kind === 'seesaw') { bar(ea[0], ea[1], C.effort, `Effort Arm ${n.Le} cm`); bar(la[0], la[1], C.load, `Load Arm ${n.Ll} cm`); }
  else { bar(ea[0], ea[1], C.effort, `Effort Arm ${n.Le} cm`); const y2 = armY - 12; el('line', { x1: la[0], x2: la[1], y1: y2, y2, stroke: C.load, 'stroke-width': 4 }, svg); text(svg, (la[0] + la[1]) / 2, y2 - 6, `Load Arm ${n.Ll} cm`, { fill: C.load, 'font-weight': 700 }); }
  // force arrows sized by force
  const maxF = Math.max(n.need, n.W);
  const fa = arrow(svg, C.effort), la2 = arrow(svg, C.load);
  const effLen = reveal ? 12 + 46 * n.need / maxF : 30, loadLen = 12 + 46 * n.W / maxF;
  const effDown = kind === 'seesaw';
  text(svg, effX, 14, reveal ? `Effort ${Math.round(n.need * 10) / 10} N` : 'Effort ? N', { fill: C.effort, 'font-weight': 700, 'text-anchor': effX < 60 ? 'start' : effX > 280 ? 'end' : 'middle' });
  text(svg, loadX, 14, `Load ${n.W} N`, { fill: C.load, 'font-weight': 700, 'text-anchor': loadX > 280 ? 'end' : 'middle' });
  const box = el('rect', { width: 26, height: 20, rx: 4, fill: C.load }, svg);
  return {
    update(t) {
      const tilt = Math.sin(t * 1.6) * 0.07; // radians, gentle rocking shows the distance trade-off
      beam.setAttribute('transform', `rotate(${(kind === 'seesaw' ? -tilt : -Math.abs(tilt)) * 57.3} ${fx} ${by})`);
      const dy = (x) => (x - fx) * Math.tan(kind === 'seesaw' ? -tilt : -Math.abs(tilt));
      const ey = by + dy(effX), ly = by + dy(loadX);
      if (effDown) fa.set(effX, ey - 8 - effLen, ey - 8); else fa.set(effX, ey + 8 + effLen, ey + 8);
      box.setAttribute('x', loadX - 13); box.setAttribute('y', ly - 26);
      la2.set(loadX, ly - 30 - loadLen, ly - 34);
    },
  };
}

// ------------------------------------------------------------------ pulleys
function pulleyDiagram(svg, n, reveal) {
  const strands = n.ma, cx = 170, topY = 26;
  el('rect', { x: 60, y: 8, width: 220, height: 10, rx: 3, fill: '#a8723f' }, svg);
  const bw = 30 + 16 * strands;
  el('rect', { x: cx - bw / 2, y: topY, width: bw, height: 16, rx: 5, fill: C.fulcrum }, svg);
  const mov = el('g', {}, svg);
  el('rect', { x: cx - bw / 2, y: 0, width: bw, height: 16, rx: 5, fill: C.load }, mov);
  el('rect', { x: cx - 26, y: 22, width: 52, height: 30, rx: 6, fill: '#f3e6c8', stroke: C.load, 'stroke-width': 2 }, mov);
  const lt = text(mov, cx, 42, `${n.W} N`, { 'font-weight': 700 });
  const lines = [];
  for (let i = 0; i < strands; i++) {
    const x = cx - bw / 2 + 15 + (bw - 30) * (strands === 1 ? 0.5 : i / (strands - 1));
    lines.push({ x, l: el('line', { x1: x, x2: x, y1: topY + 16, stroke: '#8b6a3e', 'stroke-width': 3 }, svg), t: text(svg, x, 0, String(i + 1), { fill: C.effort, 'font-weight': 700, 'font-size': 11 }) });
  }
  const effX = cx - bw / 2 - 22;
  el('line', { x1: cx - bw / 2, y1: topY + 6, x2: effX, y2: topY + 6, stroke: '#8b6a3e', 'stroke-width': 3 }, svg);
  const effLine = el('line', { x1: effX, x2: effX, y1: topY + 6, stroke: '#8b6a3e', 'stroke-width': 3 }, svg);
  const fa = arrow(svg, C.effort);
  const each = Math.round(n.W / strands * 10) / 10;
  text(svg, 300, 70, `${strands} strand${strands > 1 ? 's' : ''}`, { 'font-weight': 700, fill: C.effort });
  text(svg, 300, 86, `each holds`, {});
  text(svg, 300, 102, reveal ? `${each} N` : '? N', { 'font-weight': 700 });
  text(svg, 44, 150, reveal ? `Effort ${each} N` : 'Effort ? N', { fill: C.effort, 'font-weight': 700 });
  return {
    update(t) {
      const lift = (Math.sin(t * 1.4) + 1) * 12;
      const my = 104 - lift;
      mov.setAttribute('transform', `translate(0 ${my})`);
      for (const s of lines) { s.l.setAttribute('y2', my); s.t.setAttribute('x', s.x + 7); s.t.setAttribute('y', (topY + 16 + my) / 2 + 4); }
      const ey = 92 + lift * strands * 0.35;
      effLine.setAttribute('y2', Math.min(ey, 128)); fa.set(effX, Math.min(ey, 128) - 2, Math.min(ey, 128) + 10);
    },
  };
}

// ------------------------------------------------------------------ gears
function gearPair(svg, a, b, { x = 120, y = 75, scale = 2.2, labels = ['Driver', 'Driven'] } = {}) {
  const ra = a * scale, rb = b * scale;
  const ga = el('g', {}, svg), gb = el('g', {}, svg);
  el('path', { d: gearPath(a, ra), fill: C.gearA, stroke: C.ink, 'stroke-width': 1 }, ga); el('circle', { cx: ra * 0.65, cy: 0, r: 4, fill: '#fff', stroke: C.ink }, ga); el('circle', { r: 4, fill: C.ink }, ga);
  el('path', { d: gearPath(b, rb), fill: C.gearB, stroke: C.ink, 'stroke-width': 1 }, gb); el('circle', { cx: rb * 0.65, cy: 0, r: 4, fill: '#fff', stroke: C.ink }, gb); el('circle', { r: 4, fill: C.ink }, gb);
  const ax = x - ra + 0.5, bx = x + rb - 0.5;
  text(svg, ax, y + ra + 18, `${labels[0]} ${a}`, { 'font-weight': 700, fill: '#8a5d0c' });
  text(svg, bx, y + rb + 18, `${labels[1]} ${b}`, { 'font-weight': 700, fill: C.gearB });
  const phase = Math.PI / b;
  return { set(turnsA) { ga.setAttribute('transform', `translate(${ax} ${y}) rotate(${turnsA * 360})`); gb.setAttribute('transform', `translate(${bx} ${y}) rotate(${-turnsA * 360 * a / b + phase * 57.3})`); } };
}

function gearDiagram(svg, s, type, cfg) {
  if (type === 'holes') return holesDiagram(svg, s, cfg);
  const a = type === 'rack2' ? s.driverA : s.driverA, b = s.drivenB;
  const maxT = Math.max(a, b);
  const scale = Math.min(2.2, 62 / maxT);
  const pair = gearPair(svg, a, b, { x: 140, y: 78, scale, labels: [type === 'wheel' ? 'Crank' : 'Driver', type === 'wheel' ? 'Wheel' : 'Driven'] });
  let pair2 = null;
  if (type === 'rack2') text(svg, 170, 152, `then C ${s.driverC} → D ${s.drivenD}`, { 'font-weight': 700 });
  const counter = text(svg, 300, 26, '', { 'font-weight': 700, 'text-anchor': 'end' });
  const counter2 = text(svg, 300, 42, '', { 'text-anchor': 'end' });
  return {
    update(t) {
      const turnsA = (t * 0.25) % 4;
      pair.set(turnsA);
      counter.textContent = `Driver: ${turnsA.toFixed(2)} turns`;
      counter2.textContent = `Driven: ${(turnsA * a / b).toFixed(2)} turns`;
    },
  };
}

function holesDiagram(svg, s, cfg) {
  // top view: two plates with holes passing under the tube
  const tx = 170, ty = 80;
  const pa = el('g', {}, svg), pb = el('g', {}, svg);
  el('circle', { r: 52, fill: '#f3c98b', stroke: C.ink, 'fill-opacity': 0.85 }, pb); el('circle', { cx: 0, cy: -40, r: 9, fill: '#fff', stroke: C.load, 'stroke-width': 3 }, pb);
  el('circle', { r: 40, fill: '#9fd6c9', stroke: C.ink, 'fill-opacity': 0.9 }, pa); el('circle', { cx: 0, cy: 30, r: 9, fill: '#fff', stroke: C.effort, 'stroke-width': 3 }, pa);
  el('circle', { cx: tx, cy: ty, r: 8, fill: 'none', stroke: C.red ?? '#e25c4b', 'stroke-width': 3, 'stroke-dasharray': '3 2' }, svg);
  text(svg, tx, ty + 4, '', {});
  text(svg, 60, 150, `Top gear ${s.driverA}`, { fill: '#8a5d0c', 'font-weight': 700 });
  text(svg, 270, 150, `Bottom gear ${s.drivenB}`, { fill: C.gearB, 'font-weight': 700 });
  const c1 = text(svg, 330, 20, '', { 'text-anchor': 'end', 'font-weight': 700 });
  const c2 = text(svg, 330, 36, '', { 'text-anchor': 'end' });
  return {
    update(t) {
      const turns = (t * 0.2) % (cfg.motorTurns + 0.5);
      const aDeg = (turns - cfg.topTurns) * 360, bDeg = (cfg.bottomTurns - turns * s.driverA / s.drivenB) * 360;
      pa.setAttribute('transform', `translate(${tx} ${ty - 30}) rotate(${aDeg} 0 30)`);
      pb.setAttribute('transform', `translate(${tx} ${ty + 40}) rotate(${-bDeg} 0 -40)`);
      c1.textContent = `Top: ${turns.toFixed(2)} turns`;
      c2.textContent = `Bottom: ${(turns * s.driverA / s.drivenB).toFixed(2)} turns`;
    },
  };
}

export function createDiagram(container, machine, cfg, settings, cargo, reveal = true) {
  container.innerHTML = '';
  const svg = el('svg', { viewBox: '0 0 340 165', role: 'img', 'aria-label': `${machine.title} diagram` }, container);
  svg.style.fontFamily = 'inherit';
  if (machine.family === 'lever') return leverDiagram(svg, machine.numbers(cfg, settings, cargo), machine.type, reveal);
  if (machine.family === 'pulley') return pulleyDiagram(svg, machine.numbers(cfg, settings, cargo), reveal);
  return gearDiagram(svg, settings, machine.type, cfg);
}
