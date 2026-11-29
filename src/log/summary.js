// Turns an opened log into a teacher-friendly summary (used by the Log Reader and CLI).
export function summarize(record) {
  const ev = record.events ?? [];
  const levels = {};
  const lv = (id) => (levels[id] ??= { tests: 0, testPasses: 0, runs: 0, runPasses: 0, hints: 0, changes: 0, completed: [], machines: {} });
  let active = 0, last = null;
  for (const e of ev) {
    if (last != null && e.ms - last < 5 * 60 * 1000) active += e.ms - last; // gaps over 5 minutes count as away
    last = e.ms;
    if (!e.level) continue;
    const L = lv(e.level);
    if (e.type === 'test-part') { L.tests++; if (e.result === 'success') L.testPasses++; const m = (L.machines[e.node] ??= { type: e.machine, tests: 0, passes: 0 }); m.tests++; if (e.result === 'success') m.passes++; }
    if (e.type === 'run') { L.runs++; if (e.result === 'success') L.runPasses++; }
    if (e.type === 'hint') L.hints++;
    if (e.type === 'set') L.changes++;
    if (e.type === 'level-complete') L.completed.push(e.cargo);
  }
  const first = ev[0]?.at, final = ev[ev.length - 1]?.at;
  return { events: ev.length, first, final, activeMinutes: Math.round(active / 60000), levels, gap: ev.length > 1 && ev[1].n !== 2 };
}

export function describeEvent(e) {
  const where = e.level ? `${e.level}${e.node != null ? ` · machine ${e.node + 1}` : ''}` : '';
  switch (e.type) {
    case 'session-start': return 'Started a new session';
    case 'session-resume': return 'Opened the game again';
    case 'student-name': return 'Name entry (older version; the name was removed)';
    case 'intro-closed': return 'Read the welcome message';
    case 'example': return `Tried the example in ${where}: ${Object.entries(e.values ?? {}).map(([k, v]) => `${k} ${v}`).join(', ')}`;
    case 'mode': return `Switched to ${e.mode}`;
    case 'level-start': return `Opened ${e.level} with the ${e.cargo}`;
    case 'cargo': return `Chose the ${e.cargo}`;
    case 'select': return `Opened ${where} (${e.machine})`;
    case 'set': return `${where}: ${e.key} ${e.from} → ${e.to}`;
    case 'test-part': return `Tested ${where}: ${e.result}${e.reason ? ` — ${e.reason}` : ''}`;
    case 'run': return `Ran the whole machine: ${e.result}${e.failedAt != null ? ` at machine ${e.failedAt + 1}` : ''}${e.reason ? ` — ${e.reason}` : ''}`;
    case 'hint': return `Showed the math for ${where}`;
    case 'level-complete': return `Completed ${e.level} with the ${e.cargo}`;
    case 'tutorial-step': return `Tutorial step ${e.step + 1}: ${e.title}`;
    case 'reference': return `Opened the reference${e.term ? ` at “${e.term}”` : ''}`;
    case 'log-download': return 'Downloaded this log';
    case 'visibility': return e.hidden ? 'Left the game tab' : 'Came back to the game tab';
    case 'new-numbers': return `Asked for new numbers in ${e.level}`;
    case 'restart': return 'Reset progress';
    default: return e.type;
  }
}
