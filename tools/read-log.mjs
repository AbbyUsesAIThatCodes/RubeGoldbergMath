// Command-line log reader: node tools/read-log.mjs file1.gclog [file2.gclog ...] [--timeline]
import { readFile } from 'node:fs/promises';
import { openLog } from '../src/log/codec.js';
import { summarize, describeEvent } from '../src/log/summary.js';

const args = process.argv.slice(2);
const timeline = args.includes('--timeline');
const files = args.filter((a) => !a.startsWith('--'));
if (!files.length) { console.log('Usage: npm run read-log -- <file.gclog> [...] [--timeline]'); process.exit(1); }
const seen = new Map();
for (const f of files) {
  const r = await openLog(await readFile(f, 'utf8'));
  if (!r.ok) { console.log(`\n✗ ${f}\n  NOT VALID: ${r.error}`); continue; }
  const rec = r.record, s = summarize(rec);
  if (seen.has(rec.id)) console.log(`\n⚠ ${f} has the same session ID as ${seen.get(rec.id)} (possible copy)`);
  seen.set(rec.id, f);
  console.log(`\n${r.chainOk ? '✓' : '✗'} ${rec.name || '(no name)'}${rec.period ? ` · Period ${rec.period}` : ''} · ${rec.id}`);
  if (!r.chainOk) console.log(`  Events were removed or changed (chain breaks at event ${r.chainBreak + 1}).`);
  if (!r.nameMatches) console.log(`  The visible name was edited to "${r.header.student}".`);
  console.log(`  ${s.events} events · about ${s.activeMinutes} active minutes · ${new Date(s.first).toLocaleString()} → ${new Date(s.final).toLocaleString()}`);
  for (const [id, L] of Object.entries(s.levels)) console.log(`  ${id}: completed with [${[...new Set(L.completed)].join(', ')}] · tests ${L.testPasses}/${L.tests} · runs ${L.runPasses}/${L.runs} · hints ${L.hints} · changes ${L.changes}`);
  if (timeline) for (const e of rec.events) console.log(`    ${String(e.n).padStart(4)}  ${new Date(e.at).toLocaleTimeString()}  ${describeEvent(e)}`);
}
