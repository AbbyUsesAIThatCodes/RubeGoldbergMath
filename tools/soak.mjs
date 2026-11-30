// Soak test: play every level start to finish, with every passenger, for many random
// game codes, using the hidden answers. Also checks the layout (ramp slopes, floor,
// machine overlap) for many more codes, which is fast.
//
//   npm run soak                      300 full-play codes + 5000 layout codes
//   npm run soak -- --codes 50 --layout 1000
//   npm run soak -- --code GC-ABCD-EFGH-JKMN   replay one game code
//
// A game code fully determines a student's puzzles, so every failure printed here can
// be replayed exactly with --code.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import { mkdir, writeFile } from 'node:fs/promises';
import { LEVELS, generateConfigs, answerSettings } from '../src/sim/levels.js';
import { Contraption, layoutLevel } from '../src/sim/contraption.js';
import { CARGO_ORDER } from '../src/sim/common.js';
import { newSessionId } from '../src/log/codec.js';

// SOAK_LEVELS=level1,level2 limits the soak to some levels (worker threads inherit it).
const LEVEL_IDS = process.env.SOAK_LEVELS ? process.env.SOAK_LEVELS.split(',').filter((id) => LEVELS[id]) : Object.keys(LEVELS);

function playCode(code) {
  const out = [];
  for (const id of LEVEL_IDS) for (const cargoId of CARGO_ORDER) {
    const level = LEVELS[id];
    const t0 = performance.now();
    let r;
    try {
      const configs = generateConfigs(level, cargoId, code);
      r = new Contraption({ level, cargoId, configs, settings: answerSettings(level, configs, cargoId) }).runToEnd(300);
    } catch (e) { r = { status: 'error', text: String(e?.message ?? e) }; }
    out.push({ code, level: id, cargo: cargoId, status: r?.status ?? 'none', node: r?.nodeIndex ?? null, machine: r?.type ?? null, reason: r?.text ?? null, ms: performance.now() - t0, simSeconds: r?.time ?? null });
  }
  return out;
}

function checkLayout(code) {
  const problems = [];
  for (const id of LEVEL_IDS) for (const cargoId of CARGO_ORDER) {
    const level = LEVELS[id];
    let L;
    try { L = layoutLevel(level, generateConfigs(level, cargoId, code), cargoId); } catch (e) { problems.push({ code, level: id, cargo: cargoId, problem: `generation failed: ${e.message}` }); continue; }
    for (const p of L.nodes) if (p.oy < -1e-9) problems.push({ code, level: id, cargo: cargoId, problem: 'machine below the floor' });
    if (L.goal.y < 0.05) problems.push({ code, level: id, cargo: cargoId, problem: 'goal below the floor' });
    for (let i = 1; i < L.nodes.length; i++) {
      const a = L.nodes[i - 1], b = L.nodes[i];
      const run = (b.ox + b.inX) - (a.ox + a.outX), drop = (a.oy + a.outY) - (b.oy + b.inY);
      const slope = drop / run;
      if (!(run > 0)) problems.push({ code, level: id, cargo: cargoId, problem: `ramp ${i} runs backward` });
      else if (slope < 0.08 || slope > 0.6) problems.push({ code, level: id, cargo: cargoId, problem: `ramp ${i} slope ${slope.toFixed(3)}` });
      if (b.ox < a.ox + a.width - 1e-9) problems.push({ code, level: id, cargo: cargoId, problem: `machines ${i} and ${i + 1} overlap` });
    }
    const height = L.top;
    if (height > 30) problems.push({ code, level: id, cargo: cargoId, problem: `contraption ${height.toFixed(1)} m tall` });
  }
  return problems;
}

if (!isMainThread) {
  const { codes, layoutCodes } = workerData;
  const results = [];
  for (const c of codes) { results.push(...playCode(c)); parentPort.postMessage({ progress: 1 }); }
  const layout = [];
  for (const c of layoutCodes) layout.push(...checkLayout(c));
  parentPort.postMessage({ done: true, results, layout });
} else {
  const args = process.argv.slice(2);
  const opt = (name, d) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : d; };
  const single = opt('code', null);
  const nCodes = Number(opt('codes', 300)), nLayout = Number(opt('layout', 5000));
  const codes = single ? [single] : Array.from({ length: nCodes }, () => newSessionId());
  const layoutCodes = single ? [single] : Array.from({ length: nLayout }, () => newSessionId());
  const threads = Math.max(1, Math.min(Number(opt('threads', os.availableParallelism?.() ?? os.cpus().length)), codes.length));
  console.log(`Soak test: ${codes.length} game codes × ${LEVEL_IDS.length} levels × ${CARGO_ORDER.length} passengers = ${codes.length * LEVEL_IDS.length * CARGO_ORDER.length} full runs on ${threads} threads, plus layout checks for ${layoutCodes.length} codes.`);
  const t0 = Date.now();
  let done = 0;
  const chunks = Array.from({ length: threads }, (_, k) => ({ codes: codes.filter((_, i) => i % threads === k), layoutCodes: layoutCodes.filter((_, i) => i % threads === k) }));
  const parts = await Promise.all(chunks.map((data) => new Promise((resolve, reject) => {
    const w = new Worker(new URL(import.meta.url), { workerData: data });
    w.on('message', (m) => {
      if (m.progress) { done++; if (done % 25 === 0 || done === codes.length) console.log(`  ${done}/${codes.length} codes played (${Math.round((Date.now() - t0) / 1000)} s)`); }
      if (m.done) resolve(m);
    });
    w.on('error', reject);
  })));
  const results = parts.flatMap((p) => p.results), layout = parts.flatMap((p) => p.layout);
  const fails = results.filter((r) => r.status !== 'success');
  const byLevel = {};
  for (const r of results) {
    const k = `${r.level}/${r.cargo}`;
    const b = (byLevel[k] ??= { runs: 0, pass: 0, maxMs: 0, totalMs: 0, maxSim: 0 });
    b.runs++; if (r.status === 'success') b.pass++; b.maxMs = Math.max(b.maxMs, r.ms); b.totalMs += r.ms; b.maxSim = Math.max(b.maxSim, r.simSeconds ?? 0);
  }
  console.log('\nLevel / passenger      passed      avg ms   slowest ms   longest run (game seconds)');
  for (const [k, b] of Object.entries(byLevel)) console.log(`${k.padEnd(22)} ${`${b.pass}/${b.runs}`.padEnd(11)} ${String(Math.round(b.totalMs / b.runs)).padStart(6)}   ${String(Math.round(b.maxMs)).padStart(9)}   ${b.maxSim.toFixed(1).padStart(8)}`);
  console.log(`\nFull runs: ${results.length - fails.length}/${results.length} reached the goal.`);
  for (const f of fails.slice(0, 40)) console.log(`  ✖ ${f.code} ${f.level} ${f.cargo}: machine ${f.node != null ? f.node + 1 : '?'} (${f.machine ?? '?'}) ${f.status} — ${f.reason}`);
  console.log(`Layout checks: ${layout.length === 0 ? 'no problems' : `${layout.length} problems`} across ${layoutCodes.length} codes.`);
  for (const p of layout.slice(0, 40)) console.log(`  ✖ ${p.code} ${p.level} ${p.cargo}: ${p.problem}`);
  await mkdir('artifacts', { recursive: true });
  await writeFile('artifacts/soak-report.json', JSON.stringify({ when: new Date().toISOString(), codes: codes.length, layoutCodes: layoutCodes.length, seconds: (Date.now() - t0) / 1000, byLevel, failures: fails, layoutProblems: layout }, null, 2));
  console.log(`\nDone in ${Math.round((Date.now() - t0) / 1000)} s. Report: artifacts/soak-report.json`);
  process.exit(fails.length || layout.length ? 1 : 0);
}
