// Builds a whole contraption (all machines, ramps, start and goal) and runs it.
import { PhysicsWorld, segment, createCargoBody, SUBSTEP, GRAVITY } from './physics.js';
import { MACHINES } from './machines/index.js';
import { CARGO, CARGO_RADIUS as R } from './common.js';

const GAP = 1.1;          // minimum horizontal run of a connecting ramp
const SLOPE = 0.17;       // connecting ramp slope (rise over run)

// Compute where each machine sits. Depends only on the generated configs.
export function layoutLevel(level, configs, cargoId) {
  const cargo = CARGO[cargoId];
  const probes = level.nodes.map((type, i) => {
    const m = MACHINES[type];
    const s = configs[i].answer ?? Object.fromEntries(m.variables(configs[i]).map((v) => [v.key, v.options[0]]));
    const n = m.build(configs[i], s, cargo, 0, 0);
    return { inX: n.input.x, inY: n.input.y, outX: n.output.x, outY: n.output.y, width: Math.max(m.width, n.output.x) };
  });
  const placed = [];
  let prevOut = { x: 0, y: 0 }, prevRight = -Infinity;
  probes.forEach((p, i) => {
    let ox, oy;
    if (i === 0) { ox = 0; oy = 0; }
    else {
      ox = Math.max(prevOut.x + GAP - p.inX, prevRight + 0.35);
      const run = ox + p.inX - prevOut.x;
      oy = prevOut.y - Math.max(0.14, run * SLOPE) - p.inY;
    }
    placed.push({ ox, oy, ...p });
    prevOut = { x: ox + p.outX, y: oy + p.outY };
    prevRight = ox + p.width;
  });
  const goal = { x: prevOut.x + 1.3, y: prevOut.y - 1.3 * SLOPE };
  const minY = Math.min(...placed.map((p) => p.oy), goal.y - 0.12);
  const shift = -minY;
  for (const p of placed) p.oy += shift;
  goal.y += shift;
  const first = placed[0];
  const startX = first.ox - 1.1, run = first.ox + first.inX - startX;
  const start = { x: startX, y: first.oy + first.inY + Math.max(0.3, run * 0.16) };
  const right = goal.x + 1.4;
  return { nodes: placed, goal, start, left: start.x - 0.6, right, top: Math.max(...placed.map((p) => p.oy + 3.6), start.y + 1) };
}

export class Contraption {
  constructor({ level, cargoId, configs, settings, mode = 'run', testIndex = 0, nodeOptions = null, layout = null }) {
    this.level = level; this.cargoId = cargoId; this.cargo = CARGO[cargoId];
    this.configs = configs; this.settings = settings; this.mode = mode; this.testIndex = testIndex;
    this.layout = layout ?? layoutLevel(level, configs, cargoId);
    this.world = new PhysicsWorld();
    this.statics = [];
    this.nodes = level.nodes.map((type, i) => {
      const p = this.layout.nodes[i];
      const n = MACHINES[type].build(configs[i], settings[i], this.cargo, p.ox, p.oy, nodeOptions?.[i] ?? {});
      n.type = type; n.index = i; n.place = p;
      this.world.add(...n.colliders);
      return n;
    });
    this.buildTrack();
    const mass = this.cargo.weight / GRAVITY;
    const spawn = mode === 'test' ? this.nodes[testIndex].spawn : { x: this.layout.start.x + 0.25, y: this.layout.start.y + R + 0.01 };
    this.world.cargo = createCargoBody({ x: spawn.x, y: spawn.y, r: R, mass });
    // A free-motion preview may start with the carrier already raised: seat the passenger on it.
    const held = mode === 'test' ? this.nodes[testIndex] : null;
    if (held?.hold && held.visual?.carrierY != null) this.world.cargo.y = held.visual.carrierY + R + 0.002;
    this.status = 'ready';
    this.result = null;
    this.events = [];
    this.time = 0; this.acc = 0; this.still = 0; this.after = 0;
    this.activeNode = mode === 'test' ? testIndex : -1;
    this.world.onContact = (col, speed) => { if (speed > 1.2) this.events.push({ type: 'impact', speed, tag: col.tag, x: this.world.cargo.x, y: this.world.cargo.y }); };
  }

  addStatic(ax, ay, bx, by, opts = {}) { const s = segment(ax, ay, bx, by, { thick: 0.03, friction: 0.7, ...opts }); this.world.add(s); this.statics.push(s); return s; }

  buildTrack() {
    const L = this.layout;
    // start platform and gate
    const n0 = this.nodes[0];
    this.addStatic(L.start.x - 0.1, L.start.y - 0.03, n0.input.x, n0.input.y - 0.03, { style: 'ramp' });
    this.addStatic(L.start.x - 0.08, L.start.y, L.start.x - 0.08, L.start.y + 0.35, { thick: 0.025, style: 'post' });
    this.startGate = this.addStatic(L.start.x + 0.42, L.start.y, L.start.x + 0.42, L.start.y + 0.32, { thick: 0.025, style: 'gate' });
    // connectors
    for (let i = 1; i < this.nodes.length; i++) {
      const a = this.nodes[i - 1].output, b = this.nodes[i].input;
      this.addStatic(a.x, a.y - 0.03, b.x, b.y - 0.03, { style: 'ramp' });
    }
    // goal: ramp into a cozy cup
    const last = this.nodes[this.nodes.length - 1].output, g = L.goal;
    this.addStatic(last.x, last.y - 0.03, g.x, g.y - 0.03, { style: 'ramp' });
    this.addStatic(g.x, g.y - 0.03, g.x + 0.9, g.y - 0.03 + 0.06, { style: 'goal', friction: 0.9 });
    this.addStatic(g.x + 0.9, g.y, g.x + 0.95, g.y + 0.45, { style: 'goal', restitution: 0.05 });
    this.goalZone = { x0: g.x, x1: g.x + 0.95, y0: g.y - 0.05, y1: g.y + 0.6 };
    // ground
    this.addStatic(L.left - 5, -0.03, L.right + 5, -0.03, { tag: 'ground', style: 'hidden', restitution: 0.4 });
    for (const n of this.nodes) if (n.place.oy > 0.05) this.addStatic(n.place.ox - 0.05, n.place.oy - 0.03, n.place.ox + n.place.width, n.place.oy - 0.03, { tag: 'ground', style: 'hidden', restitution: 0.4 });
  }

  start() {
    if (this.status !== 'ready') return;
    this.status = 'running';
    this.startGate.enabled = false;
    this.events.push({ type: 'start' });
    if (this.mode === 'test') { const n = this.nodes[this.testIndex]; n.arm(); this.events.push({ type: 'arm', node: this.testIndex }); }
  }

  nodeAt(x) {
    let best = this.activeNode;
    for (const n of this.nodes) if (x >= n.place.ox - 0.3 && x <= n.place.ox + n.place.width) best = n.index;
    return best;
  }

  fail(info, nodeIndex) {
    if (this.status !== 'running') return;
    this.status = 'failing';
    const idx = nodeIndex ?? this.nodeAt(this.world.cargo.x);
    const node = this.nodes[idx];
    this.result = { status: 'fail', nodeIndex: idx, type: node?.type, code: info.code, text: info.text, time: this.time, measured: node?.measured?.() };
    this.events.push({ type: 'fail', ...this.result });
  }

  succeed() {
    if (this.status !== 'running') return;
    this.status = 'succeeding';
    const node = this.mode === 'test' ? this.nodes[this.testIndex] : null;
    this.result = { status: 'success', nodeIndex: this.mode === 'test' ? this.testIndex : null, type: node?.type, time: this.time, measured: node?.measured?.() };
    this.events.push({ type: 'success', ...this.result });
  }

  // Advance by real time; runs fixed physics substeps.
  advance(dt) {
    this.acc += Math.min(dt, 0.1);
    while (this.acc >= SUBSTEP) { this.acc -= SUBSTEP; this.substep(SUBSTEP); }
  }

  substep(dt) {
    const c = this.world.cargo;
    if (this.status === 'ready') { for (const n of this.nodes) n.update(0, c); return; }
    if (this.status === 'done') return;
    this.time += dt;
    for (const n of this.nodes) {
      const mayArm = this.status === 'running' && (this.mode === 'run' || n.index === this.testIndex);
      if (mayArm && n.phase === 'idle' && n.readyToArm(c, dt)) { n.arm(); this.activeNode = n.index; this.events.push({ type: 'arm', node: n.index }); }
      n.update(dt, c);
      if (n.phase !== n.lastPhase) { if (n.lastPhase !== undefined) this.events.push({ type: 'phase', node: n.index, phase: n.phase }); n.lastPhase = n.phase; }
    }
    this.world.step(dt);
    if (this.status === 'running') {
      for (const ct of this.world.contacts) if (ct.collider.tag === 'ground') {
        const idx = this.nodeAt(c.x);
        const node = this.nodes[idx];
        const why = node?.missReason?.() ?? { code: 'fell', text: 'The cargo fell off the track.' };
        this.fail({ code: why.code === 'stall' ? 'fell' : why.code, text: `${why.text}` }, idx);
        break;
      }
      for (const n of this.nodes) if (n.failed && this.status === 'running') this.fail(n.failed, n.index);
      if (c.y < -2 || c.x < this.layout.left - 4 || c.x > this.layout.right + 4) this.fail({ code: 'flew', text: 'The cargo flew right off the contraption!' });
      if (this.mode === 'test' && this.nodes[this.testIndex].passed) this.succeed();
      if (this.mode === 'run') {
        const z = this.goalZone;
        if (c.x > z.x0 && c.x < z.x1 && c.y > z.y0 && c.y < z.y1 && Math.hypot(c.vx, c.vy) < 0.25) this.succeed();
      }
      const busy = this.nodes.some((n) => n.busy?.());
      this.still = (!busy && Math.hypot(c.vx, c.vy) < 0.03) ? this.still + dt : 0;
      if (this.still > 2.5 && this.status === 'running') {
        const idx = this.nodeAt(c.x);
        const node = this.nodes[idx];
        const why = node && node.phase !== 'idle' ? node.missReason() : { code: 'stuck', text: 'The cargo stopped rolling before it reached the next machine.' };
        this.fail(why, idx);
      }
      if (this.time > (this.mode === 'test' ? 25 : 180)) this.fail({ code: 'timeout', text: 'The machine took too long.' });
    } else if (this.status === 'failing' || this.status === 'succeeding') {
      this.after += dt;
      if (this.after > (this.status === 'failing' ? 2.2 : 0.8)) { this.status = 'done'; this.events.push({ type: 'done', result: this.result }); }
    }
  }

  // Free-motion preview (Learn and Free Play): the selected gravity machine moves by its
  // own physics with the passenger already loaded. No hand-offs, no pass or fail.
  previewStep(dt) {
    this.acc += Math.min(dt, 0.1);
    while (this.acc >= SUBSTEP) {
      this.acc -= SUBSTEP;
      for (const n of this.nodes) n.update(SUBSTEP, this.world.cargo);
      this.world.step(SUBSTEP);
    }
  }

  // Headless: run until finished.
  runToEnd(maxTime = 200) {
    this.start();
    while (this.status !== 'done' && this.time < maxTime) this.substep(SUBSTEP);
    return this.result;
  }
}
