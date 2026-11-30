// Vocabulary: original plain-language definitions written for this game.
// They are not verbatim PLTW glossary text. [[term-id|text]] links to another term.
import { CONTENT } from '../content/index.js';
// Glossary and formulas come from content/content.json.
export const GLOSSARY = CONTENT.glossary;
export const FORMULAS = CONTENT.formulas.map((f) => [f.name, f.formula]);

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function richText(def) {
  return esc(def).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g, (m, id, text) => `<button type="button" class="term" data-term="${id}">${text}</button>`);
}
export const termButton = (id, text) => `<button type="button" class="term" data-term="${id}">${esc(text ?? GLOSSARY[id]?.term ?? id)}</button>`;

// Tooltip cards: hover, focus, or tap a term. Nested terms open stacked cards.
export class TermCards {
  constructor(root, { openReference, onOpen } = {}) {
    this.root = root; this.stack = []; this.openReference = openReference; this.onOpen = onOpen;
    this.layer = document.createElement('div'); this.layer.className = 'term-layer'; document.body.append(this.layer);
    let hoverTimer = null;
    document.addEventListener('click', (e) => {
      const t = e.target.closest?.('.term');
      if (t) { e.preventDefault(); e.stopPropagation(); this.open(t.dataset.term, t, true); return; }
      if (!e.target.closest?.('.term-card')) this.closeAll();
    }, true);
    document.addEventListener('mouseover', (e) => { const t = e.target.closest?.('.term'); if (t && !t.closest('.term-card')) { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => this.open(t.dataset.term, t, false), 350); } });
    document.addEventListener('mouseout', (e) => { if (e.target.closest?.('.term')) clearTimeout(hoverTimer); });
    document.addEventListener('focusin', (e) => { const t = e.target.closest?.('.term'); if (t && e.target.matches(':focus-visible')) this.open(t.dataset.term, t, false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.stack.length) { this.close(this.stack.length - 1); e.stopPropagation(); } }, true);
  }
  open(id, anchor, pinned) {
    const entry = GLOSSARY[id]; if (!entry) return;
    const parentCard = anchor.closest('.term-card');
    const depth = parentCard ? Number(parentCard.dataset.depth) + 1 : 0;
    if (!parentCard) this.closeAll(); else this.close(depth);
    if (this.stack[depth]?.dataset.term === id) return;
    const card = document.createElement('div');
    card.className = 'term-card'; card.dataset.term = id; card.dataset.depth = depth;
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', entry.term);
    card.innerHTML = `<button type="button" class="term-close" aria-label="Close definition">×</button><h3>${esc(entry.term)}</h3><p>${richText(entry.def)}</p><button type="button" class="ref-link">Open In Reference →</button><p class="term-note">Move between terms to read nested definitions. Esc closes one card.</p>`;
    card.querySelector('.term-close').addEventListener('click', () => this.close(depth));
    card.querySelector('.ref-link').addEventListener('click', () => { this.closeAll(); this.openReference?.(id); });
    this.layer.append(card);
    const r = anchor.getBoundingClientRect(), cw = 320;
    const x = Math.min(window.innerWidth - cw - 10, Math.max(10, r.left + depth * 24 - 20));
    let y = r.bottom + 8;
    card.style.left = `${x}px`; card.style.top = `${y}px`;
    const ch = card.offsetHeight;
    if (y + ch > window.innerHeight - 10) card.style.top = `${Math.max(10, r.top - ch - 8)}px`;
    this.stack[depth] = card;
    this.onOpen?.(id);
  }
  close(depth) { while (this.stack.length > depth) this.stack.pop()?.remove(); }
  closeAll() { this.close(0); }
}

export function renderReference(container, query = '', focusId = null) {
  const q = query.trim().toLowerCase();
  const groups = {};
  for (const [id, e] of Object.entries(GLOSSARY)) {
    if (q && !(`${e.term} ${e.def}`.toLowerCase().includes(q))) continue;
    (groups[e.group] ??= []).push([id, e]);
  }
  const formulas = FORMULAS.filter(([a, b]) => !q || `${a} ${b}`.toLowerCase().includes(q));
  let html = '';
  if (formulas.length) html += `<section><h3>Formulas</h3><dl class="formulas">${formulas.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></section>`;
  for (const [g, items] of Object.entries(groups)) html += `<section><h3>${esc(g)}</h3><dl>${items.map(([id, e]) => `<dt id="ref-${id}" class="${id === focusId ? 'focus' : ''}">${esc(e.term)}</dt><dd>${richText(e.def)}</dd>`).join('')}</dl></section>`;
  container.innerHTML = html || '<p>No matches. Try another word.</p>';
  if (focusId) container.querySelector(`#ref-${focusId}`)?.scrollIntoView({ block: 'center' });
}
