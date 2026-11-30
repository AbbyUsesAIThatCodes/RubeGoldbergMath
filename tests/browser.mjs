// Browser checks against a built site (default: dist/). Run: npm run build && npm run test:browser
// Saves screenshots and a JSON report to artifacts/.
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { openLog } from '../src/log/codec.js';

const root = path.resolve(process.env.SITE_DIR || 'dist');
const out = path.resolve('artifacts');
await mkdir(out, { recursive: true });
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const server = createServer(async (req, res) => {
  let url = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (url.endsWith('/')) url += 'index.html';
  try { const f = path.resolve(root, '.' + url); if (!f.startsWith(root)) throw 0; res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); res.end(await readFile(f)); } catch { res.writeHead(404); res.end(); }
}).listen(0);
const base = `http://localhost:${server.address().port}/`;

async function findChromium() {
  if (process.env.BROWSER_PATH) return process.env.BROWSER_PATH;
  if (existsSync(chromium.executablePath())) return undefined;
  const dir = path.join(os.homedir(), 'AppData/Local/ms-playwright');
  const builds = existsSync(dir) ? (await readdir(dir)).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse() : [];
  for (const b of builds) { const p = path.join(dir, b, 'chrome-win64', 'chrome.exe'); if (existsSync(p)) return p; }
  return undefined;
}
const executablePath = await findChromium();
const browser = await chromium.launch({ executablePath, args: process.env.BROWSER_SOFTWARE_GL ? ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] : ['--enable-unsafe-swiftshader'] });
const report = { base, executablePath: executablePath ?? 'playwright default', checks: [] };
const check = async (name, fn) => {
  const t0 = Date.now();
  try { await fn(); report.checks.push({ name, ok: true, ms: Date.now() - t0 }); console.log(`✔ ${name}`); }
  catch (e) { report.checks.push({ name, ok: false, error: String(e?.message ?? e) }); console.log(`✖ ${name}\n   ${e?.message ?? e}`); }
};

const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 }, acceptDownloads: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

await check('page loads with a build ID and no errors', async () => {
  await page.goto(base);
  await page.waitForFunction(() => window.__app && document.querySelector('#scene canvas'));
  const id = await page.getAttribute('meta[name=build-id]', 'content');
  assert.ok(id && id.includes('_web'), `build id ${id}`);
  assert.equal(await page.locator('h1').innerText(), 'The Great Contraption');
});

await check('first visit explains the game, asks for no personal information, and shows a game code', async () => {
  await page.locator('#start-dialog').waitFor({ state: 'visible' });
  assert.equal(await page.locator('#start-dialog input').count(), 0, 'no text fields in the welcome popup');
  assert.match(await page.locator('#start-dialog').innerText(), /Google Classroom/);
  await page.click('#start-go');
  await page.locator('#start-dialog').waitFor({ state: 'hidden' });
  assert.match(await page.locator('#session-id').innerText(), /^GC-[A-Z2-9]{4}-[A-Z2-9]{4}-[A-Z2-9]{4}$/);
  assert.equal(await page.locator('input:not([type=checkbox]):not([type=range]):not([type=search]):not(.num)').count(), 0, 'no free-text inputs anywhere (setting boxes accept numbers only)');
  await page.screenshot({ path: path.join(out, 'learn-1366x768.png') });
});

await check('tutorial coach advances as the student works', async () => {
  await page.locator('#coach').waitFor();
  assert.match(await page.locator('#coach').innerText(), /step 1 of/i);
  await page.click('#coach-next');
  await page.locator('.node-tag').first().click();
  await page.locator('#panel').waitFor();
  await page.locator('#panel .stepper button[data-step="1"]').first().click();
  const step = await page.evaluate(() => window.__app.state.coachStep);
  assert.equal(step, 3, `coach step ${step}`);
  await page.screenshot({ path: path.join(out, 'panel-1366x768.png') });
});

await check('the panel has three sections and typed values snap to real choices', async () => {
  assert.equal(await page.locator('#panel .psec').count(), 3);
  assert.ok(await page.locator('#panel .psec-machine #test-part').count() === 1, 'Test This Part is in the machine section');
  const box = page.locator('#t-fulcrum');
  await box.fill('');
  await box.type('11x2 cm');
  assert.equal(await box.inputValue(), '112', 'letters are dropped as they are typed');
  await box.press('Enter');
  assert.equal(await page.evaluate(() => window.__app.state.settings[0].fulcrum), 100);
  assert.match(await page.locator('#note-fulcrum').innerText(), /steps of 25, so 112 became 100 cm/);
  await page.locator('#panel details[data-fold="math"] > summary').click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('great-contraption/prefs/v1')).fold?.math === false, null, { timeout: 3000 });
  await page.locator('#panel details[data-fold="math"] > summary').click();
});

// Screen position of a point in the 3D world.
// Wait until the camera has finished gliding (slow software graphics, like CI, can take many seconds).
const cameraSettled = () => page.waitForFunction(() => !window.__view.tween, null, { timeout: 30000 }).then(() => page.waitForTimeout(200));
const worldToScreen = (x, y, z) => page.evaluate(([x, y, z]) => { const v = window.__view, r = v.renderer.domElement.getBoundingClientRect(), s = v.screenPoint(x, y, z); return { x: r.left + s.x, y: r.top + s.y }; }, [x, y, z]);

await check('dragging the fulcrum in 3D moves it smoothly, the beam swings freely, and it settles on a real hole', async () => {
  await page.evaluate(() => {
    const A = window.__app; A.setMode('learn'); A.selectNode(0);
    // start from a hole that is not this student's answer, so the drag has somewhere to go
    const ans = A.state.configs[0].answer.fulcrum;
    A.setVar(0, 'fulcrum', ans >= 150 ? ans - 75 : ans + 75, 'button');
  });
  await cameraSettled();
  const info = await page.evaluate(() => { const A = window.__app, n = A.state.sim.nodes[0], g = n.geometry; return { preview: A.state.sim.preview, px: g.ox + n.mech.pivotX, py: g.oy + n.mech.pivotY, start: A.state.settings[0].fulcrum, target: A.state.configs[0].targetCm, answer: A.state.configs[0].answer.fulcrum }; });
  assert.equal(info.preview, 0, 'Learn mode previews the seesaw with free motion');
  // drag from the fulcrum toward the answer hole, stopping between holes
  const towardCm = info.answer - info.start + (info.answer > info.start ? 10 : -10);
  const a = await worldToScreen(info.px, info.py - 0.15, -0.44), b = await worldToScreen(info.px + towardCm / 100, info.py - 0.15, -0.44);
  await page.mouse.move(a.x, a.y);
  await page.mouse.down();
  const seen = new Set();
  for (let k = 1; k <= 20; k++) {
    await page.mouse.move(a.x + (b.x - a.x) * k / 20, a.y + (b.y - a.y) * k / 20);
    await page.waitForTimeout(25);
    seen.add(await page.evaluate(() => Math.round(window.__app.state.sim.nodes[0].mech.Le * 100)));
  }
  assert.ok([...seen].some((x) => x % 25 !== 0), `passes through in-between positions: ${[...seen].join(', ')}`);
  assert.match(await page.locator('#part-tip').innerText(), /Effort Arm: \d+ cm/);
  await page.mouse.up();
  await page.waitForTimeout(600);
  const after = await page.evaluate(() => window.__app.state.settings[0].fulcrum);
  assert.equal(after % 25, 0, 'lets go on a real hole');
  assert.equal(after, info.answer, `snapped to ${after}`);
  assert.equal(await page.locator('#t-fulcrum').inputValue(), String(after), 'the panel box follows');
  const last = await page.evaluate(() => window.__app.session.data.events.filter((e) => e.type === 'set').at(-1));
  assert.equal(last.via, 'drag');
  // the right fulcrum lets the effort lift the loaded carrier to the doorway by itself
  await page.waitForFunction((t) => Math.abs(window.__app.state.sim.nodes[0].lift * 100 - t) < 1, info.target, { timeout: 8000 });
  await page.screenshot({ path: path.join(out, 'drag-fulcrum-learn.png') });
});

await check('Challenge keeps the machine latched while dragging', async () => {
  await page.evaluate(() => { const A = window.__app; A.setMode('challenge', 'level1'); document.querySelectorAll('dialog[open]').forEach((d) => d.close()); A.selectNode(0); });
  await cameraSettled();
  assert.equal(await page.evaluate(() => window.__app.state.sim.preview ?? null), null, 'no free motion in Challenge');
  const info = await page.evaluate(() => { const A = window.__app, n = A.state.sim.nodes[0], g = n.geometry; return { px: g.ox + n.mech.pivotX, py: g.oy + n.mech.pivotY }; });
  const a = await worldToScreen(info.px, info.py - 0.15, -0.44), b = await worldToScreen(info.px + 0.5, info.py - 0.15, -0.44);
  await page.mouse.move(a.x, a.y); await page.mouse.down();
  for (let k = 1; k <= 10; k++) { await page.mouse.move(a.x + (b.x - a.x) * k / 10, a.y + (b.y - a.y) * k / 10); await page.waitForTimeout(20); }
  await page.mouse.up(); await page.waitForTimeout(500);
  const st = await page.evaluate(() => { const n = window.__app.state.sim.nodes[0]; return { lift: n.lift, theta: n.visual.theta ?? 0 }; });
  assert.equal(st.lift, 0); assert.equal(st.theta, 0);
  assert.notEqual(await page.evaluate(() => window.__app.state.settings[0].fulcrum), undefined);
  // back to the tutorial's first machine for the checks that follow
  await page.evaluate(() => { const A = window.__app; A.setMode('learn'); A.selectNode(0); });
  await page.waitForTimeout(300);
});

await check('the example diagram can be dragged and does not change the real machine', async () => {
  const realBefore = await page.evaluate(() => JSON.stringify(window.__app.state.settings[0]));
  const bbox = (h) => page.evaluate((id) => { const e = document.querySelector(`.ex-picture [data-handle="${id}"]`); e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; }, h);
  const box = await bbox('fulcrum');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  for (let k = 1; k <= 8; k++) await page.mouse.move(box.x + box.width / 2 + k * 8, box.y + box.height / 2);
  await page.mouse.up();
  const ex = await page.evaluate(() => window.__app.state.examples['tutorial/0']);
  assert.ok(ex.xF > 100, `fulcrum moved to ${ex.xF}`);
  assert.equal(await page.locator('#ex-xF').inputValue(), String(ex.xF), 'the text box follows the drag');
  const lb = await bbox('load');
  await page.mouse.move(lb.x + lb.width / 2, lb.y + lb.height / 2);
  await page.mouse.down();
  for (let k = 1; k <= 8; k++) await page.mouse.move(lb.x + lb.width / 2, lb.y + lb.height / 2 + k * 5);
  await page.mouse.up();
  assert.ok(await page.evaluate(() => window.__app.state.examples['tutorial/0'].load) > 10, 'dragging the load down made it heavier');
  assert.match(await page.locator('.ex-result').innerText(), /MA = /);
  assert.equal(await page.evaluate(() => JSON.stringify(window.__app.state.settings[0])), realBefore, 'the real machine is unchanged');
  await page.waitForFunction(() => window.__app.session.data.events.some((e) => e.type === 'example'), null, { timeout: 3000 });
});

await check('panel sliders change the 3D machine while sliding, before letting go', async () => {
  const before = await page.evaluate(() => window.__app.state.sim.nodes[0].mech.Le);
  const committedBefore = await page.evaluate(() => window.__app.state.settings[0].fulcrum);
  await page.evaluate(() => { const r = document.querySelector('#v-fulcrum'); r.value = String(Math.min(Number(r.max), Number(r.value) + 2)); r.dispatchEvent(new Event('input', { bubbles: true })); });
  const during = await page.evaluate(() => window.__app.state.sim.nodes[0].mech.Le);
  assert.notEqual(during, before, 'the 3D machine changed while sliding');
  assert.equal(await page.evaluate(() => window.__app.state.settings[0].fulcrum), committedBefore, 'nothing is recorded until the slider is released');
  await page.evaluate(() => document.querySelector('#v-fulcrum').dispatchEvent(new Event('change', { bubbles: true })));
  assert.notEqual(await page.evaluate(() => window.__app.state.settings[0].fulcrum), committedBefore, 'releasing records the new value');
  await page.evaluate(() => window.__app.setVar(0, 'fulcrum', 100, 'button'));
});

await check('math panel terms are colored like the matching 3D parts', async () => {
  // lever: effort arm teal, load arm amber
  assert.ok(await page.locator('#panel .var.role-effort').count() === 1, 'the Effort Arm row is marked as effort');
  assert.ok(await page.locator('#panel .math .role-effort').count() > 0 && await page.locator('#panel .math .role-load').count() > 0);
  // gears: driver gold, driven blue, with their numbers
  await page.evaluate(() => { const A = window.__app; A.state.mode = 'free'; A.loadLevel('free-rack'); A.selectNode(0); });
  const drivenText = await page.locator('#panel .math .ma .role-driven').allInnerTexts();
  const driverText = await page.locator('#panel .math .ma .role-driver').allInnerTexts();
  const s0 = await page.evaluate(() => window.__app.state.settings[0]);
  assert.ok(drivenText.includes(String(s0.drivenB)) && driverText.includes(String(s0.driverA)), `numbers colored: ${drivenText} / ${driverText}`);
  const colors = await page.evaluate(() => ({ driver: getComputedStyle(document.querySelector('#panel .var.role-driver label')).color, driven: getComputedStyle(document.querySelector('#panel .var.role-driven label')).color }));
  assert.notEqual(colors.driver, colors.driven);
  await page.evaluate(() => { const A = window.__app; A.setMode('learn'); A.selectNode(0); });
});

await check('testing a correct part succeeds and marks it green', async () => {
  await page.evaluate(() => { const A = window.__app; const ans = A.state.configs[0].answer; for (const [k, v] of Object.entries(ans)) A.setVar(0, k, v); });
  await page.click('#test-part');
  const r = await page.evaluate(() => window.__advance(30));
  assert.equal(r.status, 'success', JSON.stringify(r));
  await page.locator('#result.good').waitFor();
  assert.ok(await page.locator('.node-tag.pass').count() >= 1);
});

await check('a wrong setting makes the passenger fall and explains why', async () => {
  await page.evaluate(() => { const A = window.__app; document.querySelector('#result').hidden = true; const v = A.state.sim.nodes; const opts = [75, 100, 125, 150, 175, 200, 225]; const ans = A.state.configs[0].answer.fulcrum; A.setVar(0, 'fulcrum', opts.find((o) => Math.abs(o - ans) >= 50)); });
  await page.click('#test-part');
  const r = await page.evaluate(() => window.__advance(30));
  assert.equal(r.status, 'fail');
  const text = await page.locator('#result').innerText();
  assert.match(text, /Not Quite|wall|weight|lift/i);
});

await check('Level 1 runs end to end with the llama', async () => {
  await page.evaluate(() => { const A = window.__app; A.setMode('challenge', 'level1'); A.switchCargo('llama'); A.state.configs.forEach((c, i) => { for (const [k, v] of Object.entries(c.answer)) A.setVar(i, k, v); }); });
  await page.click('#run');
  const r = await page.evaluate(() => window.__advance(200));
  assert.equal(r.status, 'success', JSON.stringify(r));
  await page.locator('#result.good').waitFor();
  assert.match(await page.locator('#result').innerText(), /Complete/);
  await page.screenshot({ path: path.join(out, 'level1-complete.png') });
});

await check('Challenge mode hides the math until a hint is requested', async () => {
  await page.evaluate(() => { document.querySelector('#result').hidden = true; window.__app.loadLevel('level2'); window.__app.selectNode(2); });
  const math = await page.locator('#panel .math').innerText();
  assert.match(math, /\?/);
  assert.doesNotMatch(await page.locator('.ex-result').innerText(), /\d/, 'the example shows no numbers in Challenge');
  await page.click('#reveal');
  assert.doesNotMatch(await page.locator('#panel .math .ma').innerText(), /\?$/);
  await page.screenshot({ path: path.join(out, 'challenge-panel.png') });
});

await check('every machine renders in Free Play', async () => {
  for (const t of ['seesaw', 'wheelbarrow', 'flipper', 'tackle', 'elevator', 'hoist', 'rack', 'rack2', 'holes', 'wheel']) {
    await page.evaluate((type) => { window.__app.state.mode = 'free'; window.__app.loadLevel(`free-${type}`); window.__app.selectNode(0); }, t);
    await page.waitForTimeout(150);
    assert.ok(await page.locator('#panel .diagram svg').count() === 1, `${t} diagram`);
  }
  await page.screenshot({ path: path.join(out, 'free-wheel.png') });
});

await check('hand-off parts are striped and explain themselves', async () => {
  const tip = await page.evaluate(() => {
    const A = window.__app, v = window.__view;
    A.setMode('free', 'free-tackle'); v.frameSim(0); v.render(0);
    const n = A.state.sim.nodes[0], g = n.geometry;
    v.animateTo(v.viewFor(g.ox + g.cx - 0.9, g.ox + g.xw + 0.6, g.oy, g.oy + 1.6, { azimuth: 0.3, polar: 0.2 }), true); v.render(0);
    const p = v.screenPoint(g.ox + g.cx + g.cw + 0.03, n.visual.carrierY + 0.15, 0.1), r = v.renderer.domElement.getBoundingClientRect();
    v.handleHover({ clientX: r.left + p.x, clientY: r.top + p.y, buttons: 0 });
    return document.querySelector('#part-tip').textContent;
  });
  assert.match(tip, /^Gate:.*not part of the math/);
  await page.evaluate(() => { window.__app.setMode('learn'); document.querySelector('#part-tip').hidden = true; });
  await page.click('#change-level'); // Restart Tutorial
  assert.match(await page.locator('#coach').innerText(), /hand-off parts/i);
});

await check('every machine has parts you can grab and drag in 3D', async () => {
  const want = { seesaw: ['fulcrum'], wheelbarrow: ['loadArm'], flipper: ['effortArm'], tackle: ['strands'], elevator: ['bags'], hoist: ['strands', 'rope'], rack: ['driverA', 'drivenB'], rack2: ['driverA', 'drivenB', 'driverC', 'drivenD'], holes: ['driverA', 'drivenB'], wheel: ['driverA', 'drivenB'] };
  for (const [t, keys] of Object.entries(want)) {
    await page.evaluate((type) => { const A = window.__app; A.state.mode = 'free'; A.loadLevel(`free-${type}`); A.selectNode(0); }, t);
    await cameraSettled();
    const found = await page.evaluate(() => {
      const v = window.__view, V = v.camera.position.constructor, out = {};
      v.machineGroup.traverse((o) => {
        if (!o.userData.drag) return;
        const spec = o.userData.drag, p = new V(); o.getWorldPosition(p);
        o.geometry?.computeBoundingSphere?.();
        const r = o.geometry?.boundingSphere?.radius ?? 0, pts = [[p.x, p.y, p.z]];
        for (let a = 0; a < 8; a++) { const ang = a / 8 * Math.PI * 2; pts.push(spec.plane === 'y' ? [p.x + 0.85 * r * Math.cos(ang), p.y, p.z + 0.85 * r * Math.sin(ang)] : [p.x + 0.85 * r * Math.cos(ang), p.y + 0.85 * r * Math.sin(ang), p.z]); }
        for (const [X, Y, Z] of pts) {
          const rc = v.renderer.domElement.getBoundingClientRect(), sp = v.screenPoint(X, Y, Z), x = rc.left + sp.x, y = rc.top + sp.y;
          if (document.elementFromPoint(x, y)?.tagName === 'CANVAS' && v.dragSpecAt({ clientX: x, clientY: y })?.spec.key === spec.key) out[spec.key] = true;
        }
      });
      return out;
    });
    for (const k of keys) assert.ok(found[k], `${t}: ${k} can be grabbed`);
  }
  await page.evaluate(() => { const A = window.__app; A.setMode('learn'); });
});

await check('vocabulary cards and the searchable reference work', async () => {
  await page.evaluate(() => window.__app.setMode('learn'));
  await page.locator('#coach .term').first().click();
  await page.locator('.term-card').first().waitFor();
  await page.locator('.term-card .ref-link').first().click();
  await page.locator('#reference-dialog').waitFor({ state: 'visible' });
  await page.fill('#ref-search', 'strand');
  assert.match(await page.locator('#ref-body').innerText(), /Supporting Strand/);
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.querySelectorAll('dialog[open]').forEach((d) => d.close()));
});

await check('Download My Log saves a sealed file the teacher can verify', async () => {
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#download-log')]);
  assert.match(dl.suggestedFilename(), /^GreatContraption_GC-[A-Z2-9-]+\.gclog$/);
  const file = path.join(out, dl.suggestedFilename());
  await dl.saveAs(file);
  const text = await readFile(file, 'utf8');
  assert.ok(!text.includes('test-part'), 'log body is not plain text');
  const r = await openLog(text);
  assert.equal(r.ok, true, r.error); assert.equal(r.chainOk, true);
  const types = new Set(r.record.events.map((e) => e.type));
  for (const t of ['session-start', 'intro-closed', 'select', 'set', 'test-part', 'run', 'level-complete', 'hint']) assert.ok(types.has(t), `log has ${t}`);
  assert.equal('name' in r.record, false);
});

await check('the session ID survives a reload', async () => {
  const before = await page.locator('#session-id').innerText();
  await page.reload();
  await page.waitForFunction(() => window.__app);
  assert.equal(await page.locator('#session-id').innerText(), before);
  assert.equal(await page.locator('#start-dialog').isVisible(), false);
});

await check('smaller screens: 1280x720 and a narrow tablet', async () => {
  for (const [w, h] of [[1280, 720], [820, 1180]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(overflow, false, `horizontal overflow at ${w}`);
    await page.screenshot({ path: path.join(out, `layout-${w}x${h}.png`) });
  }
});

await check('no console or page errors during the whole session', async () => {
  const real = errors.filter((e) => !/WebGL|GPU|swiftshader/i.test(e));
  assert.deepEqual(real, []);
});

await writeFile(path.join(out, 'browser-report.json'), JSON.stringify(report, null, 2));
await browser.close(); server.close();
const failed = report.checks.filter((c) => !c.ok).length;
console.log(`\n${report.checks.length - failed}/${report.checks.length} browser checks passed. Screenshots in artifacts/.`);
process.exit(failed ? 1 : 0);
