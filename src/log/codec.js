// Sealing and opening student log files.
//
// A log file is compressed, scrambled with a keystream, and signed. Students
// cannot read it in a text editor, and any edit breaks the signature, which the
// teacher's Log Reader reports. This deters casual editing; it is not strong
// security against someone who studies the game's source code.
import { sha256, sha256hex, hmac, utf8 } from './sha256.js';

const PEPPER = ['gr3at', 'Contr4ption', '·NCHS·', 'pltw', 'gears&levers'].join('~');
export const FILE_EXT = '.gclog';
export const BEGIN = '-----BEGIN CONTRAPTION LOG-----';
export const END = '-----END CONTRAPTION LOG-----';

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function newSessionId(randomBytes) {
  const bytes = randomBytes ?? crypto.getRandomValues(new Uint8Array(12));
  let s = '';
  for (let i = 0; i < 12; i++) { s += ALPHABET[bytes[i] % ALPHABET.length]; if (i % 4 === 3 && i < 11) s += '-'; }
  return `GC-${s}`;
}
export const isSessionId = (id) => /^GC-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/.test(id);

// Each event carries a hash of the previous one, so deleting or reordering
// events is detectable even inside a valid file.
export function chainHash(prev, event) {
  const { h, ...rest } = event;
  return sha256hex(`${prev}|${JSON.stringify(rest)}`).slice(0, 20);
}
export function verifyChain(id, events) {
  let prev = id;
  for (let i = 0; i < events.length; i++) {
    if (events[i].h !== chainHash(prev, events[i])) return { ok: false, at: i };
    prev = events[i].h;
  }
  return { ok: true };
}

function keystreamXor(id, bytes) {
  const out = new Uint8Array(bytes.length);
  for (let block = 0; block * 32 < bytes.length; block++) {
    const ks = sha256(`${PEPPER}|${id}|${block}`);
    for (let i = 0; i < 32 && block * 32 + i < bytes.length; i++) out[block * 32 + i] = bytes[block * 32 + i] ^ ks[i];
  }
  return out;
}

const toB64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };
const fromB64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

async function pump(stream, bytes) {
  const res = new Response(new Blob([bytes]).stream().pipeThrough(stream));
  return new Uint8Array(await res.arrayBuffer());
}
const deflate = (b) => (typeof CompressionStream === 'function' ? pump(new CompressionStream('deflate-raw'), b) : Promise.resolve(b));
const inflate = (b, compressed) => (compressed ? pump(new DecompressionStream('deflate-raw'), b) : Promise.resolve(b));

export async function sealLog(record) {
  const json = utf8(JSON.stringify(record));
  const compressed = typeof CompressionStream === 'function';
  const packed = keystreamXor(record.id, await deflate(json));
  const body = `${compressed ? 'z' : 'r'}${toB64(packed)}`;
  const mac = hmac(PEPPER, `${record.id}.${body}`);
  const lines = body.match(/.{1,76}/g) ?? [];
  const when = new Date(record.savedAt).toLocaleString();
  return [
    'THE GREAT CONTRAPTION · STUDENT LOG',
    `Session: ${record.id}`,
    `Student: ${record.name || '(no name entered)'}`,
    `Saved: ${when}`,
    'Hand this file in to your teacher. Do not edit it: the Log Reader checks every character.',
    '',
    BEGIN,
    ...lines,
    `=${mac}`,
    END,
    '',
  ].join('\n');
}

export async function openLog(text) {
  const t = text.replace(/\r/g, '');
  const header = Object.fromEntries([...t.matchAll(/^(Session|Student|Saved): (.*)$/gm)].map((m) => [m[1].toLowerCase(), m[2].trim()]));
  const a = t.indexOf(BEGIN), b = t.indexOf(END);
  if (a < 0 || b < 0) return { ok: false, error: 'This is not a Great Contraption log file.' };
  const lines = t.slice(a + BEGIN.length, b).split('\n').map((l) => l.trim()).filter(Boolean);
  const macLine = lines.pop() ?? '';
  const body = lines.join('');
  const id = header.session;
  if (!isSessionId(id ?? '')) return { ok: false, error: 'The session ID line is missing or was changed.', header };
  if (!macLine.startsWith('=') || hmac(PEPPER, `${id}.${body}`) !== macLine.slice(1)) return { ok: false, tampered: true, error: 'This file was edited after it was saved (the signature does not match).', header };
  let record;
  try {
    const bytes = keystreamXor(id, fromB64(body.slice(1)));
    record = JSON.parse(new TextDecoder().decode(await inflate(bytes, body[0] === 'z')));
  } catch (e) { return { ok: false, tampered: true, error: 'The log could not be unpacked.', header }; }
  if (record.id !== id) return { ok: false, tampered: true, error: 'The session ID inside does not match the header.', header };
  const chain = verifyChain(id, record.events ?? []);
  const nameMatches = !header.student || header.student === (record.name || '(no name entered)');
  return { ok: true, record, chainOk: chain.ok, chainBreak: chain.at, nameMatches, header };
}
