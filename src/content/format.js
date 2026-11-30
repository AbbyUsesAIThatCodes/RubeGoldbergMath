// Shared by the game, the Workshop, and the import command: how content is written, hashed,
// checked, and compared. Content = the words and level layouts students see (content/content.json).
import { sha256hex, utf8 } from '../log/sha256.js';

export const CONTENT_FORMAT = 'great-contraption-content';
export const EDITS_FORMAT = 'great-contraption-workshop-edits';

// Stable, diff-friendly JSON: 2-space indent, short lists of numbers/words on one line.
export function stringifyContent(value) {
  const walk = (v, ind) => {
    if (Array.isArray(v)) {
      if (v.every((x) => x === null || typeof x !== 'object')) return `[${v.map((x) => JSON.stringify(x)).join(', ')}]`;
      if (!v.length) return '[]';
      return `[\n${v.map((x) => `${ind}  ${walk(x, `${ind}  `)}`).join(',\n')}\n${ind}]`;
    }
    if (v && typeof v === 'object') {
      const ks = Object.keys(v).filter((k) => v[k] !== undefined);
      if (!ks.length) return '{}';
      return `{\n${ks.map((k) => `${ind}  ${JSON.stringify(k)}: ${walk(v[k], `${ind}  `)}`).join(',\n')}\n${ind}}`;
    }
    return JSON.stringify(v);
  };
  return `${walk(value, '')}\n`;
}

// Short fingerprint of the content (ignores key order and the "about" note).
export function contentHash(content) {
  const canon = (v) => (Array.isArray(v) ? v.map(canon) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().filter((k) => k !== 'about').map((k) => [k, canon(v[k])])) : v);
  return sha256hex(utf8(JSON.stringify(canon(content)))).slice(0, 12);
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Coach text: blank line = new paragraph, **bold**, [[term-id]] or [[term-id|words]] = vocabulary button.
export function renderCoachText(text, glossary) {
  return String(text).split(/\n\s*\n/).map((p) => `<p>${esc(p.trim())
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (m, id, words) => `<button type="button" class="term" data-term="${id}">${words ?? esc(glossary[id]?.term ?? id)}</button>`)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>`).join('');
}

// Every [[term]] used anywhere in a piece of text.
export const termRefs = (text) => [...String(text).matchAll(/\[\[([a-z0-9-]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1]);
