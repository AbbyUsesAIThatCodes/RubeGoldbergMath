// Shared constants, seeded randomness, and small helpers used by every machine.

export const CARGO_RADIUS = 0.12; // meters; every passenger rolls in a 24 cm pod or ball

export const CARGO = {
  ball: { id: 'ball', name: 'Pip', kind: 'Ping-Pong Ball', title: 'Pip The Giant Ping-Pong Ball', weight: 12, sound: 'tock' },
  chicken: { id: 'chicken', name: 'Henrietta', kind: 'Chicken', title: 'Henrietta The Hen', weight: 24, sound: 'cluck' },
  llama: { id: 'llama', name: 'Cria', kind: 'Llama', title: 'Cria The Baby Llama', weight: 96, sound: 'hum' },
};
export const CARGO_ORDER = ['ball', 'chicken', 'llama'];

// Lift tolerance in centimeters: within this distance of the doorway counts as lined up.
export const LIFT_WINDOW_CM = 4.5;

// mulberry32: tiny, fast, deterministic
export function rngFrom(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    shuffle: (arr) => { const a2 = arr.slice(); for (let i = a2.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [a2[i], a2[j]] = [a2[j], a2[i]]; } return a2; },
  };
}

export function hashString(str) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h1 ^ h2) >>> 0;
}

export const range = (lo, hi, step = 1) => { const out = []; for (let v = lo; v <= hi + 1e-9; v += step) out.push(Math.round(v * 1000) / 1000); return out; };

export const fmt = (v, digits = 2) => {
  if (!Number.isFinite(v)) return '—';
  const r = Math.round(v * 10 ** digits) / 10 ** digits;
  return String(r);
};

// Nice fraction text for ratios like 0.5 -> "1/2".
export function fractionText(value, maxDen = 12) {
  if (Number.isInteger(value)) return String(value);
  for (let d = 2; d <= maxDen; d++) {
    const n = Math.round(value * d);
    if (Math.abs(n / d - value) < 1e-9) {
      const whole = Math.floor(n / d), rem = n - whole * d;
      return whole ? `${whole} ${rem}/${d}` : `${n}/${d}`;
    }
  }
  return fmt(value, 3);
}

export function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
export function ratioText(a, b) { const g = gcd(a, b); return `${a / g}:${b / g}`; }

// Every combination of the options in a variable list.
export function allSettings(variables) {
  let combos = [{}];
  for (const v of variables) {
    const next = [];
    for (const c of combos) for (const o of v.options) next.push({ ...c, [v.key]: o });
    combos = next;
  }
  return combos;
}
