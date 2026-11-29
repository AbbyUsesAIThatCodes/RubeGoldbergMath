// The student's session: unique ID, progress, saved settings, and the action log.
import { newSessionId, chainHash, sealLog, FILE_EXT } from './codec.js';

const KEY = 'great-contraption/session/v1';
const MAX_EVENTS = 25000;

export class Session {
  constructor(storage = globalThis.localStorage, build = null) {
    this.storage = storage;
    let data = null;
    try { data = JSON.parse(storage?.getItem(KEY) ?? 'null'); } catch { data = null; }
    if (!data || !data.id) {
      data = { id: newSessionId(), createdAt: new Date().toISOString(), events: [], progress: {}, saved: {} };
      this.data = data;
      this.log('session-start', { build: build?.fullId ?? null, userAgent: globalThis.navigator?.userAgent ?? 'node' });
    } else {
      // Older copies asked for a name; never keep or send it.
      delete data.name; delete data.period;
      const ev = data.events ?? [];
      if (ev.some((e) => e.type === 'student-name' && ('name' in e || 'period' in e))) {
        let prev = data.id;
        for (const e of ev) { if (e.type === 'student-name') { delete e.name; delete e.period; } e.h = chainHash(prev, e); prev = e.h; }
      }
      this.data = data;
      this.log('session-resume', { build: build?.fullId ?? null });
    }
    this.save();
  }

  get id() { return this.data.id; }
  get seed() { return this.data.id; }

  log(type, details = {}) {
    const ev = this.data.events;
    const prev = ev.length ? ev[ev.length - 1].h : this.data.id;
    const t0 = Date.parse(this.data.createdAt);
    const now = Date.now();
    const event = { n: ev.length + 1, at: new Date(now).toISOString(), ms: now - t0, type, ...details };
    event.h = chainHash(prev, event);
    ev.push(event);
    if (ev.length > MAX_EVENTS) ev.splice(1, ev.length - MAX_EVENTS); // keep the first event; the reader reports the gap
    this.dirty = true;
    return event;
  }

  progressKey(levelId, cargoId) { return `${levelId}/${cargoId}`; }
  markComplete(levelId, cargoId) { this.data.progress[this.progressKey(levelId, cargoId)] = { at: new Date().toISOString() }; this.save(); }
  isComplete(levelId, cargoId) { return !!this.data.progress[this.progressKey(levelId, cargoId)]; }
  anyComplete(levelId) { return Object.keys(this.data.progress).some((k) => k.startsWith(`${levelId}/`)); }

  saveSettings(levelId, cargoId, variant, settings) { this.data.saved[`${levelId}/${cargoId}/${variant}`] = settings; this.save(); }
  loadSettings(levelId, cargoId, variant) { return this.data.saved[`${levelId}/${cargoId}/${variant}`] ?? null; }

  save() {
    try { this.storage?.setItem(KEY, JSON.stringify(this.data)); this.dirty = false; } catch { /* storage full or blocked: keep going in memory */ }
  }

  async exportFile(build) {
    this.log('log-download', { events: this.data.events.length + 1 });
    this.save();
    const record = { format: 'great-contraption-log', version: 1, id: this.data.id, createdAt: this.data.createdAt, savedAt: new Date().toISOString(), build: build ?? null, progress: this.data.progress, events: this.data.events };
    const text = await sealLog(record);
    return { text, filename: `GreatContraption_${this.data.id}${FILE_EXT}` };
  }
}

export class MemoryStorage {
  constructor() { this.m = new Map(); }
  getItem(k) { return this.m.has(k) ? this.m.get(k) : null; }
  setItem(k, v) { this.m.set(k, String(v)); }
  removeItem(k) { this.m.delete(k); }
}
