// Build identity, following the EduGames Build Identity convention:
// one reserved ordinal per build attempt, one UTC timestamp, the full source revision,
// a dirty flag and input fingerprint, all recorded in a tracked ledger.
import { readFile, writeFile, mkdir, rename, open, unlink, readdir } from 'node:fs/promises';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';

const json = async (file, fallback) => { try { return JSON.parse(await readFile(file, 'utf8')); } catch (e) { if (e.code === 'ENOENT') return fallback; throw e; } };
async function atomic(file, data) { await mkdir(path.dirname(file), { recursive: true }); const tmp = `${file}.${randomUUID()}.tmp`; await writeFile(tmp, JSON.stringify(data, null, 2) + '\n'); await rename(tmp, file); }
async function locked(dir, fn) {
  await mkdir(dir, { recursive: true });
  const lock = path.join(dir, 'allocator.lock'); let handle;
  for (let n = 0; n < 100; n++) { try { handle = await open(lock, 'wx'); break; } catch (e) { if (e.code !== 'EEXIST') throw e; await new Promise((r) => setTimeout(r, 50)); } }
  if (!handle) throw Error('Build allocator is busy. Do not delete a live lock or reuse an ordinal.');
  try { return await fn(); } finally { await handle.close(); await unlink(lock); }
}
export const git = (...args) => execFileSync('git', args, { encoding: 'utf8', windowsHide: true }).trim();

export async function fingerprint(root = process.cwd()) {
  const inputs = [];
  async function visit(rel) {
    const abs = path.join(root, rel); let entries;
    try { entries = await readdir(abs, { withFileTypes: true }); } catch (e) { if (e.code === 'ENOENT') return; if (e.code === 'ENOTDIR') { inputs.push(rel); return; } throw e; }
    for (const e of entries.sort((a, b) => a.name.localeCompare(b.name))) { const r = path.posix.join(rel, e.name); if (e.isDirectory()) await visit(r); else if (e.isFile()) inputs.push(r); }
  }
  for (const rel of ['src', 'public', 'scripts', 'package.json', 'package-lock.json', 'release.json']) await visit(rel);
  const h = createHash('sha256');
  for (const rel of inputs.sort()) { h.update(rel + '\0'); h.update((await readFile(path.join(root, rel), 'utf8').catch(async () => (await readFile(path.join(root, rel))).toString('latin1'))).replace(/\r\n/g, '\n')); h.update('\0'); }
  return h.digest('hex');
}

export async function beginBuild({ scope, target = 'web' }) {
  if (!/^(pr-[1-9]\d*|local-[a-z0-9-]+|main|release)$/.test(scope)) throw Error(`Invalid build scope "${scope}"`);
  const root = process.cwd();
  const release = await json(path.join(root, 'release.json'));
  const sourceRevision = git('rev-parse', 'HEAD');
  const sourceDirty = git('status', '--porcelain', '--untracked-files=all', '--', '.', ':(exclude)build/ledger.json') !== '';
  const sourceFingerprint = await fingerprint(root);
  const stateDir = path.join(root, '.build-state'), file = path.join(root, 'build/ledger.json'), cache = path.join(stateDir, 'ledger.json');
  const reservation = await locked(stateDir, async () => {
    const saved = await json(file, { schema: 1, attempts: [] }), backup = await json(cache, { attempts: [] });
    const attempts = [...new Map([...saved.attempts, ...backup.attempts].map((a) => [a.key, a])).values()];
    const ordinal = 1 + Math.max(0, ...attempts.filter((a) => a.scope === scope).map((a) => a.ordinal));
    const record = { key: `${scope}/${ordinal}`, scope, ordinal, status: 'reserved', reservedAtUtc: new Date().toISOString() };
    const ledger = { ...saved, attempts: [...attempts, record] };
    await atomic(cache, ledger); await atomic(file, ledger);
    return record;
  });
  const builtAtUtc = new Date().toISOString();
  const stamp = builtAtUtc.replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const fullId = `${release.version}_${release.codenameSlug}_${scope}_build-${String(reservation.ordinal).padStart(3, '0')}_${stamp}_g${sourceRevision.slice(0, 12)}${sourceDirty ? `_dirty-${sourceFingerprint.slice(0, 8)}` : ''}_${target}`;
  const manifest = { schema: 1, game: 'The Great Contraption', repo: 'RubeGoldbergMath', version: release.version, releaseStatus: release.status, codename: release.codename, codenameNote: release.codenameNote, scope, ordinal: reservation.ordinal, builtAtUtc, sourceRevision, sourceDirty, sourceFingerprint, target, fullId };
  console.log(`BUILD START ${fullId}`);
  return { manifest, reservation, root };
}

export async function finishBuild(root, reservation, details) {
  const stateDir = path.join(root, '.build-state'), file = path.join(root, 'build/ledger.json'), cache = path.join(stateDir, 'ledger.json');
  await locked(stateDir, async () => {
    const saved = await json(file, { schema: 1, attempts: [] }), backup = await json(cache, { attempts: [] });
    const map = new Map([...saved.attempts, ...backup.attempts].map((a) => [a.key, a]));
    map.set(reservation.key, { ...map.get(reservation.key), ...details, completedAtUtc: new Date().toISOString() });
    const ledger = { ...saved, attempts: [...map.values()] };
    await atomic(cache, ledger); await atomic(file, ledger);
  });
}
