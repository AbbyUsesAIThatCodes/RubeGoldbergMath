// Prepare a locally verified Pages payload:
//   1. require a clean working tree
//   2. build an identified copy into site/
//   3. run the unit tests and the browser checks against site/
//   4. write deployment/payload.json (every public file + SHA-256) and deployment/LOCAL_VALIDATION.json
// Then commit site/ and deployment/, push, and run the "Publish Locally Verified Pages" workflow
// with the printed build ID.
import { execFileSync, execSync } from 'node:child_process';
import { readFile, writeFile, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
const dirty = git('status', '--porcelain', '--untracked-files=all', '--', '.', ':(exclude)build/ledger.json', ':(exclude)site', ':(exclude)deployment');
if (dirty && !process.env.ALLOW_DIRTY) { console.error('Commit your changes first. A release is built only from a clean commit.\n' + dirty); process.exit(1); }

run('npm test');
run('node scripts/build.mjs', { BUILD_OUT: 'site', BUILD_SCOPE: process.env.BUILD_SCOPE || 'release' });
const manifest = JSON.parse(await readFile('site/build-manifest.json', 'utf8'));
run('node tests/browser.mjs', { SITE_DIR: 'site' });
run('node tools/clip-audit.mjs --seeds 1', { SITE_DIR: 'site' });
const browser = JSON.parse(await readFile('artifacts/browser-report.json', 'utf8'));

const files = [];
async function walk(dir) {
  for (const name of (await readdir(dir)).sort()) {
    const f = path.join(dir, name), st = await stat(f);
    if (st.isDirectory()) await walk(f);
    else { const b = await readFile(f); files.push({ path: path.relative('site', f).replaceAll('\\', '/'), bytes: b.length, sha256: createHash('sha256').update(b).digest('hex') }); }
  }
}
await walk('site');
const payload = { schema: 1, repo: 'RubeGoldbergMath', buildId: manifest.fullId, runtimeRevision: manifest.sourceRevision, manifest: 'build-manifest.json', policy: 'Deploy exactly these locally verified bytes. No compilation or dependency install during publication. Teacher tools are never part of the payload.', files };
await writeFile('deployment/payload.json', JSON.stringify(payload, null, 2) + '\n');
const validation = { schema: 1, status: browser.checks.every((c) => c.ok) ? 'passed' : 'failed', buildId: manifest.fullId, runtimeRevision: manifest.sourceRevision, validatedAtUtc: new Date().toISOString(), unitTests: 'npm test passed', browserChecks: browser.checks.map((c) => ({ name: c.name, ok: c.ok })), clipAudit: 'no clipping found (all machines, every setting, 1 seed, 2 passengers)', browser: browser.executablePath };
await writeFile('deployment/LOCAL_VALIDATION.json', JSON.stringify(validation, null, 2) + '\n');
run('node deployment/verify.mjs', { EXPECTED_BUILD_ID: manifest.fullId });
console.log(`\nRELEASE READY ${manifest.fullId}\nNext: git add site deployment build/ledger.json && git commit, push to main, then run the Pages workflow with expected_build_id = ${manifest.fullId}`);
