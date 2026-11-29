import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash, createHmac } from 'node:crypto';
import { sha256hex, hmac } from '../src/log/sha256.js';
import { newSessionId, isSessionId, openLog, sealLog, verifyChain } from '../src/log/codec.js';
import { Session, MemoryStorage } from '../src/log/session.js';
import { summarize, describeEvent } from '../src/log/summary.js';

test('sha256 and hmac match Node crypto', () => {
  for (const s of ['', 'abc', 'x'.repeat(55), 'y'.repeat(56), 'z'.repeat(64), 'é漢🐔'.repeat(40)]) {
    assert.equal(sha256hex(s), createHash('sha256').update(s).digest('hex'));
    assert.equal(hmac('key', s), createHmac('sha256', 'key').update(s).digest('hex'));
  }
  assert.equal(hmac('k'.repeat(100), 'm'), createHmac('sha256', 'k'.repeat(100)).update('m').digest('hex'));
});

test('session IDs are well formed and unique', () => {
  const ids = new Set();
  for (let i = 0; i < 20000; i++) { const id = newSessionId(); assert.ok(isSessionId(id), id); ids.add(id); }
  assert.equal(ids.size, 20000);
});

test('a session persists its ID and keeps a hash chain', () => {
  const store = new MemoryStorage();
  const a = new Session(store);
  a.setName('Jordan P.', '3');
  a.log('set', { level: 'level1', node: 0, key: 'fulcrum', from: 100, to: 125 });
  const b = new Session(store);
  assert.equal(b.id, a.id, 'reloading keeps the same ID');
  assert.equal(b.name, 'Jordan P.');
  assert.ok(verifyChain(b.id, b.data.events).ok);
  assert.notEqual(new Session(new MemoryStorage()).id, a.id);
});

async function sampleFile() {
  const s = new Session(new MemoryStorage());
  s.setName('Avery Q.', '2');
  for (let i = 0; i < 200; i++) s.log('set', { level: 'level2', node: i % 6, key: 'strands', from: i, to: i + 1 });
  s.log('test-part', { level: 'level2', node: 1, machine: 'holes', result: 'success' });
  s.log('run', { level: 'level2', result: 'fail', failedAt: 3, reason: 'too low' });
  s.log('level-complete', { level: 'level2', cargo: 'llama' });
  return { s, ...(await s.exportFile({ fullId: 'test-build' })) };
}

test('a saved log is not human readable but opens and verifies', async () => {
  const { s, text, filename } = await sampleFile();
  assert.ok(filename.includes(s.id) && filename.endsWith('.gclog'));
  assert.ok(!text.includes('"events"') && !text.includes('strands') && !text.includes('level2'), 'payload is not plain text');
  const r = await openLog(text);
  assert.equal(r.ok, true, r.error);
  assert.equal(r.chainOk, true);
  assert.equal(r.record.id, s.id);
  assert.equal(r.record.name, 'Avery Q.');
  assert.ok(r.record.events.length > 200);
  const sum = summarize(r.record);
  assert.equal(sum.levels.level2.tests, 1);
  assert.equal(sum.levels.level2.runs, 1);
  assert.deepEqual(sum.levels.level2.completed, ['llama']);
  for (const e of r.record.events) assert.ok(describeEvent(e).length > 0);
});

test('any edit to the sealed log is detected', async () => {
  const { text } = await sampleFile();
  const lines = text.split('\n');
  const bodyIdx = lines.findIndex((l) => l.startsWith('-----BEGIN')) + 3;
  const flip = (c) => (c === 'A' ? 'B' : 'A');
  const edited = lines.map((l, i) => (i === bodyIdx ? flip(l[0]) + l.slice(1) : l)).join('\n');
  const r1 = await openLog(edited);
  assert.equal(r1.ok, false); assert.equal(r1.tampered, true);
  // changing the session ID in the header (to pass off a copy) breaks it too
  const swapped = text.replace(/Session: GC-(\w{4})/, (m, g) => `Session: GC-${g === 'AAAA' ? 'BBBB' : 'AAAA'}`);
  assert.equal((await openLog(swapped)).ok, false);
  // changing the visible name is reported
  const renamed = await openLog(text.replace('Student: Avery Q.', 'Student: Someone Else'));
  assert.equal(renamed.ok, true); assert.equal(renamed.nameMatches, false);
});

test('a re-signed log with deleted events still fails the chain check', async () => {
  const { s } = await sampleFile();
  const record = { ...s.data, savedAt: new Date().toISOString(), events: s.data.events.filter((e, i) => i !== 5) };
  const r = await openLog(await sealLog(record));
  assert.equal(r.ok, true);
  assert.equal(r.chainOk, false);
});
