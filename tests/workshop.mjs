// Browser checks for the teacher Workshop, opened straight from disk the way a teacher opens it.
// Run: npm run build:workshop && npm run test:workshop
import { chromium } from 'playwright';
import { readdir, mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import { LEVELS, generateConfigs, answerSettings } from '../src/sim/levels.js';

const file = path.resolve('teacher/Workshop.html');
assert.ok(existsSync(file), 'build it first: npm run build:workshop');
await mkdir('artifacts', { recursive: true });
async function findChromium() {
  if (process.env.BROWSER_PATH) return process.env.BROWSER_PATH;
  if (existsSync(chromium.executablePath())) return undefined;
  const dir = path.join(os.homedir(), 'AppData/Local/ms-playwright');
  for (const b of (existsSync(dir) ? await readdir(dir) : []).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse()) { const p = path.join(dir, b, 'chrome-win64', 'chrome.exe'); if (existsSync(p)) return p; }
  return undefined;
}
const browser = await chromium.launch({ executablePath: await findChromium() });
const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, acceptDownloads: true });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e)));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
let failed = 0;
const check = async (name, fn) => { try { await fn(); console.log(`✔ ${name}`); } catch (e) { failed++; console.log(`✖ ${name}\n   ${e?.message ?? e}`); } };

await page.goto(pathToFileURL(file).href);
await page.waitForFunction(() => window.__workshop);
await page.evaluate(() => { localStorage.clear(); });
await page.reload(); await page.waitForFunction(() => window.__workshop);

await check('opens from disk with no errors', async () => { assert.deepEqual(errors, []); });

await check('the student site never contains teacher tools', async () => {
  const pub = await readdir('public', { recursive: true });
  assert.ok(!pub.some((f) => /workshop|logreader|reader/i.test(f)), `public/ has ${pub.join(', ')}`);
  for (const dir of ['dist', 'site']) if (existsSync(dir)) assert.ok(!(await readdir(dir, { recursive: true })).some((f) => /workshop|logreader/i.test(f)), `${dir}/ has a teacher file`);
});

await check('answer key matches the game for a game code', async () => {
  const code = 'GC-7Q2M-K9XD-4HPA';
  await page.fill('#ak-code', code);
  await page.selectOption('#ak-level', 'level1');
  await page.selectOption('#ak-cargo', 'llama');
  const level = LEVELS.level1, configs = generateConfigs(level, 'llama', code), ans = answerSettings(level, configs, 'llama');
  const cells = await page.locator('#ak-out tbody tr td:nth-child(4)').allInnerTexts();
  assert.equal(cells.length, level.nodes.length);
  ans.forEach((s, i) => { for (const v of Object.values(s)) assert.ok(cells[i].includes(String(v)), `machine ${i + 1}: ${cells[i]} should include ${v}`); });
  assert.equal(await page.locator('#ak-out .pill.good').count(), level.nodes.length, 'every answer works');
  await page.fill('#ak-code', 'not a code');
  assert.match(await page.locator('#ak-out').innerText(), /does not look like a game code/);
});

await check('inspector: physics agrees with the math for every seesaw setting', async () => {
  await page.click('nav [data-tab=inspect]');
  await page.selectOption('#in-type', 'seesaw');
  await page.selectOption('#in-cargo', 'chicken');
  await page.click('#in-physics');
  await page.waitForFunction(() => /\d+ agree, \d+ disagree/.test(document.querySelector('#in-out').innerText), null, { timeout: 60000 });
  const t = await page.locator('#in-out').innerText();
  assert.match(t, / 0 disagree/, t.match(/\d+ agree, \d+ disagree/)?.[0]);
  await page.locator('#in-out tr.pick').nth(0).click();
  assert.ok(await page.locator('#in-out .math .role-effort').count() > 0, 'math panel shows role colors');
  await page.screenshot({ path: 'artifacts/workshop-inspector.png' });
});

let exported;
await check('edits are validated, saved, and exported as one file', async () => {
  await page.click('nav [data-tab=words]');
  const title = page.locator('#words-out input[data-path=\'["levels","level1","title"]\']');
  await title.fill('The Barnyard Express Deluxe');
  await page.click('#words-nav [data-sec=glossary]');
  await page.fill('#gl-new', 'Inclined Plane');
  await page.click('[data-act=term-add]');
  const def = page.locator('#words-out textarea[data-path=\'["glossary","inclined-plane","def"]\']');
  await def.fill('A ramp. See [[nowhere]].');
  await page.click('nav [data-tab=export]');
  assert.match(await page.locator('#ex-issues').innerText(), /links to \[\[nowhere\]\]/);
  assert.ok(await page.locator('#ex-download').isDisabled(), 'download is blocked while there is a problem');
  await page.click('nav [data-tab=words]');
  await page.locator('#words-out textarea[data-path=\'["glossary","inclined-plane","def"]\']').fill('A ramp that trades a longer [[effort-distance|distance]] for less force.');
  await page.reload(); await page.waitForFunction(() => window.__workshop);
  assert.equal(await page.evaluate(() => window.__workshop.edited.levels.level1.title), 'The Barnyard Express Deluxe', 'edits survive a reload');
  await page.click('nav [data-tab=export]');
  await page.fill('#ex-note', 'Test export');
  const changes = await page.locator('#ex-changes').innerText();
  assert.match(changes, /Level 1 title/); assert.match(changes, /Inclined Plane/);
  const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#ex-download')]);
  exported = path.resolve('artifacts', dl.suggestedFilename());
  await dl.saveAs(exported);
  await page.screenshot({ path: 'artifacts/workshop-export.png' });
});

await check('the import command reads the export (dry run)', async () => {
  const r = spawnSync(process.execPath, ['tools/content-import.mjs', exported, '--dry-run'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stdout + r.stderr);
  assert.match(r.stdout, /2 change\(s\)/);
  assert.match(r.stdout, /Test export/);
  assert.match(r.stdout, /The Barnyard Express Deluxe/);
});

await check('level edits can be played through in the Workshop', async () => {
  await page.click('nav [data-tab=words]');
  await page.click('#words-nav [data-sec=levels]');
  await page.click('[data-act=level-check][data-level=level1]');
  await page.waitForFunction(() => /All 15 runs|failed/.test(document.querySelector('[data-check=level1]').innerText), null, { timeout: 120000 });
  assert.match(await page.locator('[data-check=level1]').innerText(), /All 15 runs delivered/);
  await page.screenshot({ path: 'artifacts/workshop-levels.png' });
});

await check('no errors after using every tab', async () => { assert.deepEqual(errors, []); });
await browser.close();
console.log(failed ? `\n${failed} Workshop check(s) failed.` : '\nAll Workshop checks passed.');
process.exit(failed ? 1 : 0);
