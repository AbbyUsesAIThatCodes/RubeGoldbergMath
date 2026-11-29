// Vocabulary: original plain-language definitions written for this game.
// They are not verbatim PLTW glossary text. [[term-id|text]] links to another term.
export const GLOSSARY = {
  'simple-machine': { term: 'Simple Machine', def: 'A basic device that changes the size or direction of a force. Levers, pulleys, and gears (wheels and axles) are simple machines.', group: 'Big Ideas' },
  'mechanical-advantage': { term: 'Mechanical Advantage (MA)', def: 'How many times a machine multiplies your force. MA = [[load-force|load force]] ÷ [[effort-force|effort force]]. An MA of 3 means you push with ⅓ of the force, but you must move 3 times as far.', group: 'Big Ideas' },
  'ideal-mechanical-advantage': { term: 'Ideal Mechanical Advantage (IMA)', def: 'The mechanical advantage of a perfect machine with no friction. For a lever, IMA = [[effort-arm|effort arm]] ÷ [[load-arm|load arm]]. This game uses ideal machines.', group: 'Big Ideas' },
  'work': { term: 'Work', def: 'Force × distance. A machine cannot create work. If it lowers the force you need, you pay for it by moving a longer distance: [[effort-force|effort force]] × [[effort-distance|effort distance]] = [[load-force|load force]] × [[load-distance|load distance]].', group: 'Big Ideas' },
  'trade-off': { term: 'Force–Distance Trade-Off', def: 'Every simple machine trades force for distance. Less force means more distance. More force means less distance.', group: 'Big Ideas' },
  'effort-force': { term: 'Effort Force', def: 'The push or pull you put into a machine. In this game it comes from a weight, a winch, a piston, or a motor. Measured in [[newton|newtons]].', group: 'Forces And Distances' },
  'load-force': { term: 'Load Force', def: 'The weight the machine has to move: here, your passenger. Also called the resistance force. Measured in [[newton|newtons]].', group: 'Forces And Distances' },
  'effort-distance': { term: 'Effort Distance', def: 'How far the [[effort-force|effort]] moves while the machine works. For a lever it depends on the [[effort-arm|effort arm]].', group: 'Forces And Distances' },
  'load-distance': { term: 'Load Distance', def: 'How far the load moves. Load distance = [[effort-distance|effort distance]] ÷ [[mechanical-advantage|MA]].', group: 'Forces And Distances' },
  'newton': { term: 'Newton (N)', def: 'The metric unit of force. An apple weighs about 1 N. The game rounds weights to friendly numbers.', group: 'Forces And Distances' },
  'weight': { term: 'Weight', def: 'The pull of gravity on an object, measured in [[newton|newtons]]. Pip weighs 12 N, Henrietta 24 N, and Cria 96 N in this game.', group: 'Forces And Distances' },
  'centimeter': { term: 'Centimeter (cm)', def: 'One hundredth of a meter. The yellow rulers on each lift are marked every centimeter, with numbers every 10 cm.', group: 'Forces And Distances' },
  'lever': { term: 'Lever', def: 'A rigid bar that turns around a [[fulcrum|fulcrum]]. Where you put the fulcrum, effort, and load decides the [[lever-class|class]].', group: 'Levers' },
  'fulcrum': { term: 'Fulcrum', def: 'The fixed point a [[lever|lever]] turns around (the pivot).', group: 'Levers' },
  'effort-arm': { term: 'Effort Arm', def: 'The distance from the [[fulcrum|fulcrum]] to where the [[effort-force|effort]] pushes or pulls.', group: 'Levers' },
  'load-arm': { term: 'Load Arm', def: 'The distance from the [[fulcrum|fulcrum]] to the load. Also called the resistance arm.', group: 'Levers' },
  'lever-class': { term: 'Lever Classes', def: 'Levers are sorted by what is in the middle. [[first-class|First class]]: fulcrum in the middle. [[second-class|Second class]]: load in the middle. [[third-class|Third class]]: effort in the middle.', group: 'Levers' },
  'first-class': { term: 'First-Class Lever', def: 'The [[fulcrum|fulcrum]] is between the effort and the load, like a seesaw. The effort and load move in opposite directions.', group: 'Levers' },
  'second-class': { term: 'Second-Class Lever', def: 'The load is between the [[fulcrum|fulcrum]] and the effort, like a wheelbarrow. MA is always more than 1.', group: 'Levers' },
  'third-class': { term: 'Third-Class Lever', def: 'The effort is between the [[fulcrum|fulcrum]] and the load, like a broom or your forearm. MA is less than 1: you need more force, but the load moves farther and faster.', group: 'Levers' },
  'pulley': { term: 'Pulley', def: 'A wheel with a groove for a rope. Pulleys can change the direction of a force, and groups of pulleys can multiply it.', group: 'Pulleys' },
  'fixed-pulley': { term: 'Fixed Pulley', def: 'A [[pulley|pulley]] attached to something that does not move. It only changes the direction of the pull (MA = 1).', group: 'Pulleys' },
  'movable-pulley': { term: 'Movable Pulley', def: 'A [[pulley|pulley]] that rides up and down with the load. It adds [[supporting-strand|supporting strands]].', group: 'Pulleys' },
  'block-and-tackle': { term: 'Block And Tackle', def: 'A set of [[fixed-pulley|fixed]] and [[movable-pulley|movable pulleys]] with one rope. Its MA equals the number of [[supporting-strand|supporting strands]].', group: 'Pulleys' },
  'supporting-strand': { term: 'Supporting Strand', def: 'A section of rope that holds up the moving pulley block. Each one carries an equal share of the load, so MA = number of supporting strands. The strands are numbered in the game.', group: 'Pulleys' },
  'counterweight': { term: 'Counterweight', def: 'A weight hung on the other side of a rope or lever to provide the [[effort-force|effort force]].', group: 'Pulleys' },
  'gear': { term: 'Gear', def: 'A wheel with teeth. When two gears mesh, turning one turns the other the opposite way.', group: 'Gears' },
  'driver-gear': { term: 'Driver Gear', def: 'The [[gear|gear]] that gets turned by the motor or crank. It drives the other gear.', group: 'Gears' },
  'driven-gear': { term: 'Driven Gear', def: 'The [[gear|gear]] that is turned by the [[driver-gear|driver gear]]. Driven turns = driver turns ÷ [[gear-ratio|gear ratio]].', group: 'Gears' },
  'gear-ratio': { term: 'Gear Ratio (GR)', def: 'GR = [[driven-gear|driven]] teeth ÷ [[driver-gear|driver]] teeth. A ratio of 2:1 means the driver turns twice for every one turn of the driven gear. A bigger ratio is slower but stronger.', group: 'Gears' },
  'teeth': { term: 'Teeth', def: 'The bumps around a [[gear|gear]]. Meshing gears pass the same number of teeth each second, which is why tooth counts set the [[gear-ratio|gear ratio]].', group: 'Gears' },
  'compound-gear-train': { term: 'Compound Gear Train', def: 'Two or more gear pairs where two gears share one shaft. Multiply the [[gear-ratio|gear ratios]] of each pair to get the total ratio.', group: 'Gears' },
  'rack-and-pinion': { term: 'Rack And Pinion', def: 'A small round gear (the pinion) meshed with a straight toothed bar (the rack). It turns [[rotary-motion|rotary motion]] into [[linear-motion|linear motion]].', group: 'Gears' },
  'rotary-motion': { term: 'Rotary Motion', def: 'Motion in a circle, like a spinning wheel or gear.', group: 'Gears' },
  'linear-motion': { term: 'Linear Motion', def: 'Motion in a straight line, like a rack sliding up.', group: 'Gears' },
  'torque': { term: 'Torque', def: 'A turning force. A bigger [[gear-ratio|gear ratio]] gives the driven gear more torque but fewer turns.', group: 'Gears' },
  'turn': { term: 'Turn (Revolution)', def: 'One full trip around a circle (360°). Half a turn is 180°; a quarter turn is 90°.', group: 'Gears' },
  'hand-off-parts': { term: 'Hand-Off Parts', def: 'The yellow-and-black striped parts that pass your passenger from one machine to the next: the [[gate|gates]], [[kicker|kickers]], and [[exit-door|exit doors]]. They are not part of the math.', group: 'Machine Parts' },
  'gate': { term: 'Gate', def: 'A striped wall that holds your passenger in place. The carrier gate drops into the floor when the lift stops. The start gate drops when you press Run.', group: 'Machine Parts' },
  'kicker': { term: 'Kicker', def: 'A striped paddle with a spring. It flips up behind your passenger, then pushes it toward the next machine at the same speed every time.', group: 'Machine Parts' },
  'exit-door': { term: 'Exit Door', def: 'The striped door on the Sorting Wheel. It slides open only after the crank stops. If the pocket is not lined up with it, your passenger stays stuck.', group: 'Machine Parts' },
  'governor': { term: 'Overspeed Governor', def: 'A safety device on elevators. If the car goes too fast, it grabs the rail and stops the car. In this game it trips at 1 m/s.', group: 'Machine Parts' },
  'winch': { term: 'Winch', def: 'A drum that winds up rope, turned by a motor or crank. Its pull is the [[effort-force|effort force]].', group: 'Machine Parts' },
  'piston': { term: 'Piston', def: 'A rod that pushes straight out of a cylinder. Its push is the [[effort-force|effort force]] and its stroke is the [[effort-distance|effort distance]].', group: 'Machine Parts' },
  'chain-reaction': { term: 'Chain Reaction Machine', def: 'A machine where each part sets off the next one, so a simple job happens in a long, silly, wonderful way.', group: 'Big Ideas' },
};

export const FORMULAS = [
  ['Mechanical Advantage', 'MA = Load Force ÷ Effort Force'],
  ['Lever MA', 'MA = Effort Arm ÷ Load Arm'],
  ['Pulley MA', 'MA = Number Of Supporting Strands'],
  ['Effort Needed', 'Effort Force = Load Force ÷ MA'],
  ['How Far The Load Moves', 'Load Distance = Effort Distance ÷ MA'],
  ['Work In = Work Out', 'Effort Force × Effort Distance = Load Force × Load Distance'],
  ['Gear Ratio', 'GR = Driven Teeth ÷ Driver Teeth'],
  ['Driven Gear Turns', 'Driven Turns = Driver Turns ÷ GR'],
  ['Compound Gear Ratio', 'GR = GR₁ × GR₂'],
  ['Rack And Pinion', 'Rack Distance = Pinion Turns × Distance Per Turn'],
];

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
