// Teacher Log Reader: open many student .gclog files, verify them, and compare.
import { openLog } from '../log/codec.js';
import { summarize, describeEvent } from '../log/summary.js';
import { LEVELS } from '../sim/levels.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CARGO_ICON = { ball: '🏓', chicken: '🐔', llama: '🦙' };
const LEVEL_IDS = ['tutorial', 'level1', 'level2', 'level3'];
let results = [];

async function addFiles(files) {
  for (const f of files) {
    const text = await f.text();
    const r = await openLog(text);
    results.push({ file: f.name, ...r, summary: r.ok ? summarize(r.record) : null, fingerprint: r.ok ? r.record.events.map((e) => e.h).join('') : null });
  }
  render();
}

function flags(r) {
  const out = [];
  if (!r.ok) out.push(['bad', r.error]);
  else {
    if (!r.chainOk) out.push(['bad', `Events were removed or changed (chain breaks at event ${r.chainBreak + 1}).`]);
    if (!r.nameMatches) out.push(['warn', `The name in the header (“${r.header.student}”) was changed; the log says “${r.record.name}”.`]);
    const sameId = results.filter((o) => o !== r && o.ok && o.record.id === r.record.id);
    if (sameId.length) out.push(['bad', `Same session ID as ${sameId.map((o) => `“${o.record.name || o.file}”`).join(', ')}: possible copied file.`]);
    const sameEvents = results.filter((o) => o !== r && o.ok && o.fingerprint === r.fingerprint);
    if (sameEvents.length) out.push(['bad', 'Identical activity to another file.']);
    if (r.summary.gap) out.push(['warn', 'This log was very long, so its oldest events were trimmed.']);
  }
  return out;
}

function levelCell(s, id) {
  const L = s.levels[id];
  if (!L) return '<td class="muted">—</td>';
  const done = [...new Set(L.completed)].map((c) => CARGO_ICON[c] ?? c).join('');
  return `<td>${done ? `<b>${done}</b><br>` : ''}<small>${L.tests} tests (${L.testPasses} ok) · ${L.runs} runs (${L.runPasses} ok)${L.hints ? ` · ${L.hints} hints` : ''}</small></td>`;
}

function render() {
  results.sort((a, b) => String(a.record?.name ?? a.file).localeCompare(String(b.record?.name ?? b.file)));
  const rows = results.map((r, i) => {
    const fl = flags(r);
    const status = !r.ok ? '<span class="pill bad">Not Valid</span>' : fl.some((f) => f[0] === 'bad') ? '<span class="pill bad">Check</span>' : fl.length ? '<span class="pill warn">Note</span>' : '<span class="pill good">Verified</span>';
    if (!r.ok) return `<tr><td>${status}</td><td colspan="${3 + LEVEL_IDS.length}"><b>${esc(r.file)}</b><br>${esc(r.error)}</td></tr>`;
    const s = r.summary, rec = r.record;
    return `<tr><td>${status}</td><td><b>${esc(rec.name || '(no name)')}</b>${rec.period ? `<br><small>Period ${esc(rec.period)}</small>` : ''}<br><small class="mono">${esc(rec.id)}</small>${fl.map(([k, t]) => `<div class="flag ${k}">${esc(t)}</div>`).join('')}</td>
      <td><small>${esc(new Date(s.first).toLocaleString())}<br>to ${esc(new Date(s.final).toLocaleString())}</small></td><td>${s.activeMinutes} min<br><small>${s.events} events</small></td>
      ${LEVEL_IDS.map((id) => levelCell(s, id)).join('')}<td><button data-i="${i}">Timeline</button></td></tr>`;
  }).join('');
  $('#table').innerHTML = results.length ? `<table><thead><tr><th>Status</th><th>Student</th><th>Dates</th><th>Active</th>${LEVEL_IDS.map((id) => `<th>${esc(LEVELS[id].subtitle)}<br><small>${esc(LEVELS[id].title)}</small></th>`).join('')}<th></th></tr></thead><tbody>${rows}</tbody></table>` : '<p class="muted">No logs loaded yet.</p>';
  $('#table').querySelectorAll('button[data-i]').forEach((b) => b.addEventListener('click', () => showTimeline(results[Number(b.dataset.i)])));
  $('#csv').disabled = !results.some((r) => r.ok);
}

function showTimeline(r) {
  const ev = r.record.events;
  $('#timeline-title').textContent = `${r.record.name || '(no name)'} · ${r.record.id}`;
  $('#timeline-body').innerHTML = `<table class="tl"><thead><tr><th>#</th><th>When</th><th>What Happened</th></tr></thead><tbody>${ev.map((e) => `<tr class="t-${esc(e.type)}"><td>${e.n}</td><td><small>${esc(new Date(e.at).toLocaleString())}</small></td><td>${esc(describeEvent(e))}</td></tr>`).join('')}</tbody></table>`;
  $('#timeline').showModal();
}

function csv() {
  const head = ['Name', 'Period', 'Session ID', 'Status', 'Flags', 'First', 'Last', 'Active Minutes', ...LEVEL_IDS.flatMap((id) => [`${id} completed`, `${id} tests`, `${id} test passes`, `${id} runs`, `${id} run passes`, `${id} hints`])];
  const lines = [head];
  for (const r of results.filter((x) => x.ok)) {
    const s = r.summary, fl = flags(r);
    lines.push([r.record.name, r.record.period, r.record.id, fl.some((f) => f[0] === 'bad') ? 'CHECK' : 'Verified', fl.map((f) => f[1]).join(' | '), s.first, s.final, s.activeMinutes,
      ...LEVEL_IDS.flatMap((id) => { const L = s.levels[id]; return L ? [[...new Set(L.completed)].join(' '), L.tests, L.testPasses, L.runs, L.runPasses, L.hints] : ['', 0, 0, 0, 0, 0]; })]);
  }
  const text = lines.map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv' })); a.download = 'great-contraption-logs.csv'; a.click();
}

$('#files').addEventListener('change', (e) => addFiles([...e.target.files]));
$('#clear').addEventListener('click', () => { results = []; render(); });
$('#csv').addEventListener('click', csv);
$('#close-timeline').addEventListener('click', () => $('#timeline').close());
const drop = $('#drop');
drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
drop.addEventListener('dragleave', () => drop.classList.remove('over'));
drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); addFiles([...e.dataTransfer.files]); });
render();
