// Shared materials and geometry helpers for the cartoony 3D look.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const COLORS = {
  ink: 0x163b39, effort: 0x1f8a7d, fulcrum: 0x7d52a8, load: 0xc2771c, gear: 0xd49a2a, gearB: 0x2f7fb5,
  wood: 0xd9a86c, woodDark: 0xa8723f, ramp: 0xf2c46d, rail: 0x8fa3a0, steel: 0xb9c6c8, brick: 0xd96f4e,
  cream: 0xfff6dc, goal: 0x6cbf63, rope: 0x6b4a2b, red: 0xe25c4b, glass: 0xbfe8ff, sky: 0xdfe6d9,
};

const matCache = new Map();
export function mat(color, opts = {}) {
  const key = `${color}|${JSON.stringify(opts)}`;
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05, ...opts }));
  return matCache.get(key);
}

const boxCache = new Map();
export function box(w, h, d, color, opts = {}) {
  const r = Math.min(opts.radius ?? 0.02, w / 2.2, h / 2.2, d / 2.2);
  const key = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}|${r.toFixed(3)}`;
  if (!boxCache.has(key)) boxCache.set(key, r > 0.004 ? new RoundedBoxGeometry(w, h, d, 2, r) : new THREE.BoxGeometry(w, h, d));
  const m = new THREE.Mesh(boxCache.get(key), opts.material ?? mat(color, opts.mat));
  m.castShadow = opts.shadow !== false; m.receiveShadow = true;
  return m;
}

export function cyl(rTop, rBot, h, color, opts = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, opts.seg ?? 20), opts.material ?? mat(color, opts.mat));
  m.castShadow = opts.shadow !== false; m.receiveShadow = true;
  return m;
}

export function sphere(r, color, opts = {}) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, opts.seg ?? 24, Math.round((opts.seg ?? 24) * 0.7)), opts.material ?? mat(color, opts.mat));
  m.castShadow = opts.shadow !== false;
  return m;
}

// A plank from (ax, ay) to (bx, by) in the x/y plane, centered at depth z.
export function plank(ax, ay, bx, by, thick, depth, color, opts = {}) {
  const len = Math.hypot(bx - ax, by - ay);
  const m = box(Math.max(len, 0.01), Math.max(thick, 0.02), depth, color, opts);
  m.position.set((ax + bx) / 2, (ay + by) / 2, opts.z ?? 0);
  m.rotation.z = Math.atan2(by - ay, bx - ax);
  return m;
}

// A thin rope or rod between two 3D points (updated each frame with setRope).
const ropeGeo = new THREE.CylinderGeometry(1, 1, 1, 8);
export function rope(color = COLORS.rope, radius = 0.012) {
  const m = new THREE.Mesh(ropeGeo, mat(color));
  m.userData.radius = radius; m.castShadow = true;
  return m;
}
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
export function setRope(m, ax, ay, az, bx, by, bz) {
  _a.set(ax, ay, az); _b.set(bx, by, bz);
  const len = _a.distanceTo(_b);
  m.visible = len > 1e-4;
  m.position.copy(_a).add(_b).multiplyScalar(0.5);
  m.scale.set(m.userData.radius, Math.max(len, 1e-4), m.userData.radius);
  m.quaternion.setFromUnitVectors(_up, _b.sub(_a).normalize());
}

// Spur gear outline; extruded along z. Pitch radius = module * teeth / 2.
const gearCache = new Map();
export function gearGeometry(teeth, module, depth = 0.06, holeR = null) {
  const key = `${teeth}|${module}|${depth}|${holeR}`;
  if (gearCache.has(key)) return gearCache.get(key);
  const rp = module * teeth / 2, ra = rp + module * 0.9, rd = rp - module * 1.1;
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [[rd, a - step * 0.5], [rd, a - step * 0.28], [ra, a - step * 0.16], [ra, a + step * 0.16], [rd, a + step * 0.28]];
    pts.forEach(([r, ang], j) => { const x = r * Math.cos(ang), y = r * Math.sin(ang); if (i === 0 && j === 0) shape.moveTo(x, y); else shape.lineTo(x, y); });
  }
  shape.closePath();
  const hub = new THREE.Path(); const hr = holeR ?? Math.max(0.02, rp * 0.12);
  hub.absarc(0, 0, hr, 0, Math.PI * 2, true); shape.holes.push(hub);
  if (rp > 0.22) for (let k = 0; k < 5; k++) {
    const a = k / 5 * Math.PI * 2, rr = rp * 0.55, w = rp * 0.17;
    const p = new THREE.Path(); p.absarc(rr * Math.cos(a), rr * Math.sin(a), w, 0, Math.PI * 2, true); shape.holes.push(p);
  }
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 1, curveSegments: 6 });
  g.translate(0, 0, -depth / 2);
  gearCache.set(key, g);
  return g;
}
export function gearMesh(teeth, module, color, depth = 0.06) {
  const m = new THREE.Mesh(gearGeometry(teeth, module, depth), mat(color, { metalness: 0.25, roughness: 0.4 }));
  m.castShadow = true; m.receiveShadow = true;
  // a bright dot so students can count turns
  const dot = sphere(Math.max(0.018, module * 0.7), 0xffffff, { seg: 10 });
  dot.position.set(module * teeth / 2 * 0.72, 0, depth / 2 + 0.01);
  m.add(dot);
  return m;
}

// A disc (or annulus) with a round hole near its rim, lying flat (y up).
export function holePlate(radius, holeDist, holeR, color, inner = 0) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, radius, 0, Math.PI * 2, false);
  const h = new THREE.Path(); h.absarc(holeDist, 0, holeR, 0, Math.PI * 2, true); shape.holes.push(h);
  if (inner > 0) { const c = new THREE.Path(); c.absarc(0, 0, inner, 0, Math.PI * 2, true); shape.holes.push(c); }
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.03, bevelEnabled: false, curveSegments: 48 });
  g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, mat(color, { metalness: 0.2, roughness: 0.45 }));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

// Text on a canvas, as a sprite or a flat label.
export function labelTexture(text, { size = 64, color = '#163b39', bg = null, pad = 12, bold = true } = {}) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const font = `${bold ? '700 ' : ''}${size}px "Comic Sans MS", "Comic Sans", "Comic Neue", cursive`;
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + pad * 2, h = Math.ceil(size * 1.3) + pad;
  c.width = w; c.height = h;
  ctx.font = font;
  if (bg) { ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(0, 0, w, h, 16); ctx.fill(); }
  ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.fillText(text, pad, h / 2 + 2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return { tex, aspect: w / h };
}
export function flatLabel(text, height, opts = {}) {
  const { tex, aspect } = labelTexture(text, opts);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(height * aspect, height), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  return m;
}

// A vertical ruler texture in centimeters (major ticks every 10 cm).
export function rulerMesh(heightCm, widthM = 0.09) {
  const pxPerCm = 8, H = Math.ceil(heightCm * pxPerCm) + 20, W = 96;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f7d774'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#3c2f12'; ctx.fillStyle = '#3c2f12';
  ctx.font = '700 22px "Comic Sans MS", "Comic Neue", cursive';
  for (let cm = 0; cm <= heightCm; cm++) {
    const y = H - 10 - cm * pxPerCm;
    const len = cm % 10 === 0 ? 40 : cm % 5 === 0 ? 26 : 14;
    ctx.lineWidth = cm % 10 === 0 ? 3 : 1.5;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(len, y); ctx.stroke();
    if (cm % 10 === 0 && cm > 0) ctx.fillText(String(cm), 44, y + 8);
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const hM = H / pxPerCm / 100;
  const m = new THREE.Mesh(new THREE.BoxGeometry(widthM, hM, 0.015), [mat(0xe8c65a), mat(0xe8c65a), mat(0xe8c65a), mat(0xe8c65a), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 }), mat(0xe8c65a)]);
  m.userData.zeroOffset = -hM / 2 + 10 / pxPerCm / 100; // y of the 0 cm mark relative to the center
  return m;
}

// Yellow-and-black safety stripes: the one look shared by every hand-off part
// (gates, kickers, doors). It belongs to no math idea, so it never competes with
// effort teal, load amber, or fulcrum purple.
let hazard = null;
export function hazardMaterial() {
  if (hazard) return hazard;
  const c = document.createElement('canvas'); c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5c518'; ctx.fillRect(0, 0, 64, 64);
  ctx.fillStyle = '#22252a';
  for (let k = -64; k < 128; k += 32) { ctx.beginPath(); ctx.moveTo(k, 0); ctx.lineTo(k + 16, 0); ctx.lineTo(k + 16 - 64, 64); ctx.lineTo(k - 64, 64); ctx.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(3, 3); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  hazard = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, metalness: 0.15 });
  return hazard;
}
export const PART_INFO = {
  gate: 'Gate: holds your passenger in the carrier while it lifts, then drops into the floor. A hand-off part, not part of the math.',
  kicker: 'Kicker: a spring paddle. It flips up behind your passenger, then pushes it to the next machine. A hand-off part, not part of the math.',
  'start-gate': 'Start Gate: holds your passenger until you press Run.',
  'exit-door': 'Exit Door: slides open only when the wheel stops. The pocket must be lined up with it.',
};
