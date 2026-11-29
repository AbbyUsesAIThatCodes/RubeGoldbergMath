// Clipping audit: plays every machine through every setting (and free motion for the gravity
// machines) in a real browser, and reports any part that sinks below its floor or any moving
// part that passes into a solid one (doorway walls, stop blocks, gantries, motors, winches).
//
//   npm run build && node tools/clip-audit.mjs            (all machines, 2 seeds x 2 passengers)
//   node tools/clip-audit.mjs --types seesaw,tackle --seeds 1
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const TYPES = opt('types', 'seesaw,wheelbarrow,flipper,tackle,elevator,hoist,rack,rack2,holes,wheel').split(',');
const SEEDS = Number(opt('seeds', 2));
const root = path.resolve(process.env.SITE_DIR || 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => { let u = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (u.endsWith('/')) u += 'index.html'; try { res.writeHead(200, { 'content-type': types[path.extname(u)] || 'application/octet-stream' }); res.end(await readFile(path.join(root, u))); } catch { res.writeHead(404); res.end(); } }).listen(0);
async function findChromium() {
  if (process.env.BROWSER_PATH) return process.env.BROWSER_PATH;
  if (existsSync(chromium.executablePath())) return undefined;
  const dir = path.join(os.homedir(), 'AppData/Local/ms-playwright');
  for (const b of (existsSync(dir) ? await readdir(dir) : []).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse()) { const p = path.join(dir, b, 'chrome-win64', 'chrome.exe'); if (existsSync(p)) return p; }
  return undefined;
}
const browser = await chromium.launch({ executablePath: await findChromium() });
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
await page.goto(`http://localhost:${server.address().port}/`);
await page.waitForFunction(() => window.__app && window.__view && globalThis.__THREE);
await page.evaluate(() => { document.querySelectorAll('dialog[open]').forEach((d) => d.close()); });

await page.evaluate(() => {
  const THREE = globalThis.__THREE;
  const visible = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const verts = (mesh, max = 160) => {
    const pos = mesh.geometry?.attributes?.position; if (!pos) return [];
    const out = [], step = Math.max(1, Math.ceil(pos.count / max)), v = new THREE.Vector3();
    for (let k = 0; k < pos.count; k += step) out.push(v.fromBufferAttribute(pos, k).applyMatrix4(mesh.matrixWorld).clone());
    return out;
  };
  // Check the machine at index i right now; returns a list of problems.
  window.__clipCheck = (i) => {
    const v = window.__view, A = window.__app;
    v.frameSim(0);
    const node = A.state.sim.nodes[i], floor = node.place.oy;
    const group = v.machineVisuals[i].group; group.updateMatrixWorld(true);
    const statics = [], movers = [], issues = [];
    group.traverse((o) => {
      if (!o.isMesh || !visible(o)) return;
      if (o.userData.solid === 'static') statics.push({ name: o.userData.solidName, box: new THREE.Box3().setFromObject(o).expandByScalar(-0.012) });
      if (o.userData.solid === 'moving') movers.push(o);
    });
    group.traverse((o) => {
      if (!o.isMesh || !visible(o) || !o.userData.solid) return;
      const low = Math.min(...verts(o).map((p) => p.y));
      if (low < floor - 0.015) issues.push({ part: o.userData.solidName, problem: 'below the floor', by: Math.round((floor - low) * 100) });
    });
    for (const m of movers) {
      const pts = verts(m);
      for (const s of statics) {
        const inside = pts.filter((p) => s.box.containsPoint(p)).length;
        if (inside) issues.push({ part: m.userData.solidName, problem: `inside the ${s.name}`, by: inside });
      }
    }
    return issues;
  };
});

const results = [];
for (const type of TYPES) for (let seed = 0; seed < SEEDS; seed++) for (const cargo of ['ball', 'llama']) {
  const found = await page.evaluate(async ({ type, seed, cargo }) => {
    const A = window.__app, issues = [];
    A.state.mode = 'free'; A.state.variant = seed; A.state.cargoId = cargo;
    A.loadLevel(`free-${type}`, { cargoId: cargo });
    const m = A.MACHINES[type], cfg = A.state.configs[0];
    let combos = [{}];
    for (const vdef of m.variables(cfg)) { const next = []; for (const c of combos) for (const o of vdef.options) next.push({ ...c, [vdef.key]: o }); combos = next; }
    if (combos.length > 24) combos = combos.filter((_, k) => k % Math.ceil(combos.length / 24) === 0);
    const record = (list, setting, when) => { for (const x of list) issues.push({ ...x, setting: JSON.stringify(setting), when }); };
    for (const s of combos) {
      A.state.settings[0] = { ...s };
      A.rebuild(0); // rebuild the machine's 3D model too, not just its physics
      record(window.__clipCheck(0), s, 'at rest');
      A.testPart(0);
      for (let t = 0; t < 30 && A.state.running; t += 0.1) { window.__advance(0.1); record(window.__clipCheck(0), s, `test ${t.toFixed(1)} s`); }
      document.querySelector('#result').hidden = true;
      // free motion (Learn / Free Play) for the gravity machines
      if (['seesaw', 'tackle', 'elevator'].includes(type)) {
        A.selectNode(0);
        if (A.state.sim.preview === 0) for (let t = 0; t < 8; t += 0.1) { A.state.sim.previewStep(0.1); record(window.__clipCheck(0), s, `free motion ${t.toFixed(1)} s`); }
        A.state.selected = null; document.querySelector('#panel').hidden = true;
      }
    }
    return issues;
  }, { type, seed, cargo });
  for (const f of found) results.push({ type, seed, cargo, ...f });
  process.stdout.write(`${type} seed ${seed} ${cargo}: ${found.length ? `${found.length} problem frames` : 'clean'}\n`);
}
// group identical problems
const groups = new Map();
for (const r of results) {
  const k = `${r.type} | ${r.part} | ${r.problem}`;
  const g = groups.get(k) ?? { count: 0, worst: 0, example: r };
  g.count++; if (r.by > g.worst) { g.worst = r.by; g.example = r; }
  groups.set(k, g);
}
console.log(`\n${groups.size === 0 ? 'No clipping found.' : `${groups.size} kinds of clipping:`}`);
for (const [k, g] of groups) console.log(`  ✖ ${k}  (${g.count} frames; worst ${g.worst}${g.example.problem === 'below the floor' ? ' cm' : ' points'}; e.g. ${g.example.setting}, ${g.example.cargo}, ${g.example.when})`);
await mkdir('artifacts', { recursive: true });
await writeFile('artifacts/clip-audit.json', JSON.stringify({ when: new Date().toISOString(), problems: [...groups].map(([k, g]) => ({ k, ...g })) }, null, 2));
await browser.close(); server.close();
process.exit(groups.size ? 1 : 0);
