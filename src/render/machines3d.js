// 3D models for each machine. Each builder returns { group, update(node) }.
// The mechanisms sit just behind the cargo's path (negative z), like a big wall-mounted contraption.
import * as THREE from 'three';
import { COLORS, mat, box, cyl, sphere, plank, rope, setRope, gearMesh, holePlate, flatLabel, rulerMesh, hazardMaterial } from './kit.js';
import { HOLES, WHEEL } from '../sim/machines/gears.js';
import { CARGO_RADIUS as R, fractionText } from '../sim/common.js';

const ZM = -0.42; // mechanism plane
const SEESAW_HANG = 0.2; // the effort weight's center hangs this far below the beam end

// Mark an object as draggable. `spec.value(point, startPoint, startValue)` turns the pointer's
// position on the drag plane into a (continuous) setting value.
// Collision-audit tags: 'static' solids must never be entered by 'moving' solids, and
// nothing may sink below the machine's floor. (Ropes, labels, and rails are not tagged.)
function solid(obj, kind, name) { obj.traverse((o) => { if (o.isMesh) { o.userData.solid = kind; o.userData.solidName = name; } }); return obj; }

function draggable(obj, spec) { obj.userData.drag = spec; obj.traverse?.((o) => { o.userData.drag = spec; }); return obj; }
const radial = (key, cx, cy, module, label, plane = 'z', cz = 0) => ({
  key, label, plane, z: cz, y: cy,
  value: (p) => 2 * (plane === 'y' ? Math.hypot(p.x - cx, p.z - cz) : Math.hypot(p.x - cx, p.y - cy)) / module,
  cursor: 'nwse-resize', hint: `Drag the edge out for more teeth, in for fewer: ${label}`,
});
const GM = 0.014; // display gear module (meters per tooth)

// A coil spring one unit long along +x (scaled to length each frame).
let springGeo = null;
function springGeometry() {
  if (springGeo) return springGeo;
  class Helix extends THREE.Curve { getPoint(t, out = new THREE.Vector3()) { const a = t * Math.PI * 2 * 9; return out.set(t, 0.03 * Math.sin(a), 0.03 * Math.cos(a)); } }
  springGeo = new THREE.TubeGeometry(new Helix(), 160, 0.006, 5, false);
  return springGeo;
}

// ------------------------------------------------------------------ lift station
function liftStation(node, cfg, group) {
  const g = node.geometry, { ox, oy, cx, cw, floor0, xw, S, h } = g;
  const X = (x) => ox + x, Y = (y) => oy + y;
  const top = S + h + 0.9;
  // guide rails
  for (const s of [-1, 1]) { const r = box(0.05, top, 0.05, COLORS.steel, { mat: { metalness: 0.5, roughness: 0.3 } }); r.position.set(X(cx + s * (cw + 0.08)), Y(top / 2), -0.24); group.add(r); }
  // pit mat
  const pit = box(xw - (cx - cw - 0.5), 0.02, 0.9, 0x5f6f6b); pit.position.set(X((xw + cx - cw - 0.5) / 2), Y(0.01), -0.1); group.add(pit);
  // doorway tower with a slot
  const wallW = 0.32, wallD = 0.95;
  const low = box(wallW, S, wallD, COLORS.brick); low.position.set(X(xw + wallW / 2), Y(S / 2), -0.15); group.add(solid(low, 'static', 'doorway wall (below slot)'));
  const up = box(wallW, 1.4, wallD, COLORS.brick); up.position.set(X(xw + wallW / 2), Y(S + h + 0.7), -0.15); group.add(solid(up, 'static', 'doorway wall (above slot)'));
  const back = box(wallW, h, 0.3, 0x9a4a35); back.position.set(X(xw + wallW / 2), Y(S + h / 2), -0.47); group.add(solid(back, 'static', 'doorway back'));
  for (const yy of [S, S + h]) { const trim = box(wallW + 0.06, 0.05, wallD + 0.04, COLORS.cream); trim.position.set(X(xw + wallW / 2), Y(yy), -0.15); group.add(trim); }
  const sign = flatLabel(`Doorway ${cfg.targetCm} cm`, 0.16, { bg: '#fff6dc', color: '#7a2f1c', size: 56 });
  sign.position.set(X(xw + wallW / 2), Y(S + h + 0.22), 0.34); group.add(sign);
  // measuring ruler, zero at the carrier floor's starting height
  const rulerCm = Math.ceil((cfg.targetCm + 40) / 10) * 10;
  const ruler = rulerMesh(rulerCm);
  ruler.position.set(X(cx - cw - 0.16), Y(floor0) - ruler.userData.zeroOffset, 0.22); group.add(ruler);
  const target = box(0.22, 0.012, 0.03, COLORS.red); target.position.set(X(cx - cw - 0.16), Y(floor0 + cfg.targetCm / 100), 0.24); group.add(target);
  // carrier
  const carrier = new THREE.Group(); group.add(carrier);
  carrier.userData.solidGroup = 'carrier';
  const fl = box(2 * cw + 0.1, 0.06, 0.44, COLORS.wood); fl.position.set(0, -0.03, 0); carrier.add(solid(fl, 'moving', 'carrier floor'));
  const bk = box(2 * cw + 0.1, 0.5, 0.04, COLORS.woodDark); bk.position.set(0, 0.22, -0.23); carrier.add(solid(bk, 'moving', 'carrier back'));
  // Gate: slides straight down through a slot in the carrier floor (never swings into the doorway).
  const gate = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.27, 0.4).translate(0, 0.135, 0), hazardMaterial());
  gate.castShadow = true; gate.position.set(cw + 0.03, 0, 0); gate.userData.part = 'gate'; carrier.add(solid(gate, 'moving', 'carrier gate'));
  const slot = box(0.07, 0.02, 0.44, 0x2b2f33, { shadow: false }); slot.position.set(cw + 0.03, -0.005, 0); carrier.add(slot);
  // Kicker: a striped paddle on a hinge. It lies flat in the floor, flips up behind the passenger,
  // and a spring plunger pushes it across.
  const hinge = new THREE.Group(); carrier.add(hinge);
  const kicker = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.38).translate(0, 0.1, 0), hazardMaterial());
  kicker.castShadow = true; kicker.userData.part = 'kicker'; hinge.add(solid(kicker, 'moving', 'kicker'));
  const pin = cyl(0.018, 0.018, 0.42, 0x6b7375); pin.rotation.x = Math.PI / 2; hinge.add(pin);
  const spring = new THREE.Mesh(springGeometry(), mat(0x9aa4a6, { metalness: 0.6 }));
  spring.userData.part = 'kicker'; carrier.add(spring);
  const plunger = rope(0x6b7375, 0.012); plunger.userData.part = 'kicker'; carrier.add(plunger);
  const housing = box(0.06, 0.1, 0.08, 0x6b7375); housing.position.set(-cw - 0.02, 0.12, -0.17); carrier.add(housing);
  const pointer = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.08, 3), mat(COLORS.ink)); pointer.rotation.z = Math.PI / 2; pointer.position.set(-cw - 0.09, 0, 0.24); carrier.add(pointer);
  return {
    top, X, Y,
    update(v) {
      carrier.position.set(X(cx), v.carrierY + (v.strain ?? 0), 0);
      gate.position.y = -v.gateOpen * 0.3;
      const up = v.kickerUp ?? 0;
      hinge.position.set(v.kickX, 0, 0);
      hinge.rotation.z = -(1 - up) * Math.PI / 2; // flat in the floor -> standing up
      // spring plunger from the housing to the paddle (only while the paddle stands)
      const px = v.kickX - 0.03, len = px - (-cw + 0.01);
      plunger.visible = spring.visible = up > 0.6 && len > 0.02;
      setRope(plunger, -cw + 0.01, 0.12, -0.17, px, 0.12, -0.17);
      spring.position.set(-cw + 0.01, 0.12, -0.17); spring.scale.set(Math.max(0.02, len), 1, 1);
    },
  };
}

// --------------------------------------------------------------------- levers
function leverMech(node, cfg, s, group, kind) {
  const L = liftStation(node, cfg, group);
  const { X, Y } = L, m = node.mech, g = node.geometry;
  const px = X(m.pivotX), py = Y(m.pivotY);
  const beamPivot = new THREE.Group(); beamPivot.position.set(px, py, ZM); group.add(beamPivot);
  const ext = kind === 'seesaw' ? [-m.Le, m.Ll] : kind === 'wheelbarrow' ? [0, m.Le] : [0, m.Ll];
  const beam = box(ext[1] - ext[0] + 0.12, 0.11, 0.12, 0xc9d3d1, { mat: { metalness: 0.4, roughness: 0.35 } });
  beam.position.x = (ext[0] + ext[1]) / 2; beamPivot.add(solid(beam, 'moving', 'beam'));
  // colored arm overlays: effort arm (teal) and load arm (amber)
  const effortSpan = kind === 'seesaw' ? [-m.Le, 0] : [0, m.Le];
  const loadSpan = [0, m.Ll];
  const ea = box(Math.abs(effortSpan[1] - effortSpan[0]), 0.045, 0.13, COLORS.effort); ea.position.set((effortSpan[0] + effortSpan[1]) / 2, 0.07, 0.0); beamPivot.add(ea);
  const la = box(loadSpan[1] - loadSpan[0], 0.045, 0.13, COLORS.load); la.position.set((loadSpan[0] + loadSpan[1]) / 2, kind === 'seesaw' ? 0.07 : -0.07, 0.0); beamPivot.add(la);
  // holes every 25 cm
  for (let x = ext[0]; x <= ext[1] + 1e-6; x += 0.25) { const hdot = cyl(0.014, 0.014, 0.012, 0x31423f, { seg: 10 }); hdot.rotation.x = Math.PI / 2; hdot.position.set(x, 0, 0.056); beamPivot.add(hdot); }
  // fulcrum stand (purple)
  const standH = py - Y(0);
  const stand = cyl(0.03, 0.2, standH, COLORS.fulcrum, { seg: 3 }); stand.position.set(px, Y(standH / 2), ZM - 0.02); group.add(stand);
  const axle = cyl(0.04, 0.04, 0.2, 0xffd166); axle.rotation.x = Math.PI / 2; axle.position.set(px, py, ZM); group.add(axle);
  if (kind === 'seesaw') {
    const effortEnd = px - m.Le; // the beam's effort end stays put; the fulcrum slides
    const spec = { key: 'fulcrum', label: 'Effort Arm', z: ZM, value: (p) => (p.x - effortEnd) * 100, cursor: 'ew-resize', hint: 'Drag the fulcrum along the beam' };
    draggable(stand, spec); draggable(axle, spec);
  } else if (kind === 'wheelbarrow') {
    const loadX = px + m.Ll;
    const spec = { key: 'loadArm', label: 'Load Arm', z: ZM, value: (p) => (loadX - p.x) * 100, cursor: 'ew-resize', hint: 'Drag the fulcrum along the beam' };
    draggable(stand, spec); draggable(axle, spec);
  }
  // link from the beam to the carrier
  const link = rope(0x5a6b68, 0.015); group.add(link);
  let extra = {};
  if (kind === 'seesaw') {
    const wt = cyl(0.14, 0.14, 0.2, COLORS.effort, { mat: { metalness: 0.3 } }); group.add(solid(wt, 'moving', 'effort weight'));
    const label = flatLabel(`${cfg.effortWeight} N`, 0.1, { color: '#ffffff' }); wt.add(label); label.position.set(0, 0, 0.142);
    const cord = rope(); group.add(cord);
    // The stop is a pillar whose top is exactly where the weight's bottom lands after the effort
    // end drops its full effort distance (the beam starts level at the pivot height).
    const stopTop = py - m.effortDrop - SEESAW_HANG - 0.1 - Y(0);
    const stop = box(0.3, Math.max(0.04, stopTop), 0.3, 0x6b7f7b); group.add(solid(stop, 'static', 'stop pillar'));
    stop.position.set(px - m.Le, Y(0) + Math.max(0.04, stopTop) / 2, ZM);
    extra = { wt, cord, stop };
  } else if (kind === 'wheelbarrow') {
    const winch = box(0.34, 0.24, 0.3, COLORS.effort); winch.position.set(px + m.Le, py + m.pull + 0.55, ZM); group.add(solid(winch, 'static', 'winch'));
    const drum = cyl(0.07, 0.07, 0.32, 0x31423f); drum.rotation.x = Math.PI / 2; drum.position.set(px + m.Le, py + m.pull + 0.4, ZM); group.add(drum);
    const lbl = flatLabel(`${cfg.winchForce} N winch`, 0.08, { color: '#ffffff' }); lbl.position.set(0, 0.04, 0.155); winch.add(lbl);
    const cord = rope(); group.add(cord);
    extra = { cord, drum };
  } else {
    const housing = cyl(0.07, 0.07, 0.3, COLORS.effort); group.add(housing);
    const rod = cyl(0.03, 0.03, 1, 0xc9d3d1, { mat: { metalness: 0.6 } }); group.add(rod);
    const spec = { key: 'effortArm', label: 'Effort Arm', z: ZM, value: (p) => (p.x - px) * 100, cursor: 'ew-resize', hint: 'Drag the piston along the beam' };
    draggable(housing, spec); draggable(rod, spec);
    const lbl = flatLabel(`${cfg.pistonForce} N piston`, 0.07, { color: '#163b39', bg: '#fff6dc' }); group.add(lbl);
    extra = { housing, rod, lbl };
  }
  return {
    update(node) {
      const v = node.visual; L.update(v);
      const th = v.theta ?? 0;
      beamPivot.rotation.z = th;
      const cs = Math.cos(th), sn = Math.sin(th);
      const lx = px + m.Ll * cs, ly = py + m.Ll * sn;
      setRope(link, lx, ly, ZM, lx, v.carrierY + 0.48, -0.22);
      if (kind === 'seesaw') {
        const ex = px - m.Le * cs, ey = py - m.Le * sn;
        extra.wt.position.set(ex, ey - SEESAW_HANG, ZM);
        setRope(extra.cord, ex, ey, ZM, ex, ey - SEESAW_HANG + 0.1, ZM);
      } else if (kind === 'wheelbarrow') {
        const ex = px + m.Le * cs, ey = py + m.Le * sn;
        setRope(extra.cord, ex, ey, ZM, ex, py + m.pull + 0.4, ZM);
        extra.drum.rotation.y = (v.rope ?? 0) * 12;
      } else {
        const ex = px + m.Le * cs, ey = py + m.Le * sn, base = Y(0.15);
        extra.housing.position.set(px + m.Le, base, ZM);
        setRope(extra.rod, px + m.Le, base + 0.15, ZM, ex, ey - 0.04, ZM);
        extra.rod.scale.x = extra.rod.scale.z = 0.03;
        extra.lbl.position.set(px + m.Le, base + 0.3, ZM + 0.1);
      }
    },
  };
}

// -------------------------------------------------------------------- pulleys
function pulleyMech(node, cfg, s, group, kind) {
  const L = liftStation(node, cfg, group);
  const { X, Y } = L, g = node.geometry;
  const n = kind === 'elevator' ? cfg.strands : s.strands;
  // How far the effort weight falls, and the highest the moving block can go.
  const effortFall = kind === 'tackle' ? cfg.effortDrop / 100 : kind === 'elevator' ? n * cfg.targetCm / 100 : 0;
  const PAD = 0.3; // landing pad height under the falling weight
  const effHalf = kind === 'elevator' ? 0.12 : 0.1;
  const maxRise = node.mech?.maxRise ?? cfg.targetCm / 100;
  const needTop = Math.max(L.top + 0.35, g.floor0 + maxRise + 0.62 + 0.3, PAD + effHalf * 2 + effortFall + 0.45 + (kind === 'elevator' ? 0.25 : 0));
  const yTop = Y(needTop), xC = X(g.cx), zP = -0.3;
  const gantry = box(2.0, 0.1, 0.12, COLORS.woodDark); gantry.position.set(xC - 0.5, yTop + 0.12, zP); group.add(solid(gantry, 'static', 'gantry beam'));
  for (const xx of [xC - 1.45, xC + 0.45]) { const post = box(0.1, yTop + 0.12 - Y(0), 0.1, COLORS.woodDark); post.position.set(xx, (yTop + 0.12 + Y(0)) / 2, zP - 0.1); group.add(post); }
  const sheaves = Math.ceil(n / 2);
  const fixed = new THREE.Group(); fixed.position.set(xC, yTop - 0.05, zP); group.add(fixed);
  const moving = new THREE.Group(); group.add(moving);
  if (kind !== 'elevator') {
    const spec = { key: 'strands', label: 'Supporting Strands', z: zP, value: (p, p0, v0) => v0 + (p.x - p0.x) / 0.12, cursor: 'ew-resize', hint: 'Drag a pulley block sideways to add or remove strands' };
    draggable(fixed, spec); draggable(moving, spec);
  }
  const blockW = 0.08 + 0.07 * Math.max(1, n);
  const fb = box(blockW, 0.14, 0.1, COLORS.fulcrum); fixed.add(solid(fb, 'static', 'fixed pulley block'));
  const mb = box(blockW, 0.14, 0.1, COLORS.load); moving.add(solid(mb, 'moving', 'moving pulley block'));
  for (let i = 0; i < sheaves; i++) { const w = cyl(0.06, 0.06, 0.03, 0xffd166); w.rotation.x = Math.PI / 2; w.position.set((i - (sheaves - 1) / 2) * 0.07, 0, 0.065); fixed.add(w); }
  const strands = Array.from({ length: n }, () => { const r = rope(0xe8d9b0, 0.01); group.add(r); return r; });
  const nums = strands.map((_, i) => { const l = flatLabel(String(i + 1), 0.07, { bg: '#ffffff', color: '#176b61', size: 48 }); group.add(l); return l; });
  // effort side: rope over a top pulley at the left, down to the effort
  const topP = cyl(0.08, 0.08, 0.04, 0xffd166); topP.rotation.x = Math.PI / 2; topP.position.set(xC - 1.2, yTop, zP); group.add(topP);
  const effRope = rope(0xe8d9b0, 0.011); group.add(effRope);
  const across = rope(0xe8d9b0, 0.011); group.add(across);
  let eff;
  if (kind === 'tackle') {
    eff = cyl(0.12, 0.12, 0.2, COLORS.effort, { mat: { metalness: 0.3 } });
    const lbl = flatLabel(`${cfg.effortWeight} N`, 0.09, { color: '#ffffff' }); lbl.position.z = 0.122; eff.add(lbl);
  } else if (kind === 'elevator') {
    eff = new THREE.Group();
    const bucket = cyl(0.15, 0.12, 0.24, 0x8a9a97, { mat: { metalness: 0.5 } }); eff.add(bucket);
    for (let i = 0; i < s.bags; i++) { const b = box(0.1, 0.05, 0.08, 0xb88b4a, { radius: 0.02 }); b.position.set(((i % 3) - 1) * 0.08, 0.14 + Math.floor(i / 3) * 0.055, ((i % 2) - 0.5) * 0.05); eff.add(b); }
    const gov = cyl(0.12, 0.12, 0.05, 0xffd166); gov.rotation.x = Math.PI / 2; gov.position.set(xC + 0.33, yTop - 0.25, zP); group.add(gov);
    const gl = flatLabel('1 m/s Brake', 0.07, { bg: '#fff6dc', color: '#7a2f1c', size: 44 }); gl.position.set(xC + 0.33, yTop - 0.42, zP + 0.05); group.add(gl);
    eff.userData.gov = gov;
  } else {
    eff = new THREE.Group();
    const motor = box(0.32, 0.26, 0.3, COLORS.effort); eff.add(motor);
    const drum = cyl(0.08, 0.08, 0.34, 0x31423f); drum.rotation.x = Math.PI / 2; drum.position.set(0, 0.2, 0); eff.add(drum);
    const lbl = flatLabel(`${cfg.motorForce} N motor`, 0.08, { color: '#ffffff' }); lbl.position.set(0, -0.02, 0.155); eff.add(lbl);
    eff.userData.drum = drum;
  }
  group.add(kind === 'hoist' ? solid(eff, 'static', 'winch motor') : solid(eff, 'moving', kind === 'tackle' ? 'counterweight' : 'sandbag bucket'));
  if (kind === 'elevator') draggable(eff, { key: 'bags', label: 'Sandbags', z: zP, value: (p, p0, v0) => v0 + (p0.y - p.y) / 0.06, cursor: 'ns-resize', hint: 'Drag the bucket down to add sandbags, up to remove them' });
  if (kind === 'hoist') draggable(eff, { key: 'rope', label: 'Rope Reeled In', z: zP, value: (p, p0, v0) => v0 + (p0.y - p.y) * 100, cursor: 'ns-resize', hint: 'Drag the winch down to reel in more rope, up for less' });
  // the weight starts one full effort distance above its landing pad
  const effStartY = kind === 'hoist' ? Y(0.13) : Y(PAD + effHalf) + effortFall;
  if (kind !== 'hoist') { const pad = box(0.36, PAD, 0.36, 0x6b7f7b); pad.position.set(xC - 1.2 - 0.08, Y(PAD / 2), zP); group.add(solid(pad, 'static', 'landing pad')); }
  return {
    update(node) {
      const v = node.visual; L.update(v);
      const mbY = v.carrierY + 0.62;
      moving.position.set(xC, mbY, zP);
      for (let i = 0; i < n; i++) {
        const x = xC + (i - (n - 1) / 2) * Math.min(0.07, blockW / n);
        setRope(strands[i], x, yTop - 0.1, zP + 0.07, x, mbY + 0.06, zP + 0.07);
        nums[i].position.set(x, (yTop + mbY) / 2 + (i % 2 ? 0.1 : -0.1), zP + 0.12);
      }
      setRope(across, xC - blockW / 2, yTop - 0.05, zP, xC - 1.2, yTop + 0.08, zP);
      const ex = xC - 1.2 - 0.08;
      if (kind === 'hoist') {
        eff.position.set(ex, Y(0.13), zP);
        setRope(effRope, ex, yTop, zP, ex, Y(0.33), zP);
        eff.userData.drum.rotation.y = (v.reeled ?? 0) * 10;
      } else {
        const ey = effStartY - (v.weightDrop ?? 0);
        eff.position.set(ex, ey, zP);
        setRope(effRope, ex, yTop, zP, ex, ey + 0.12, zP);
        if (eff.userData.gov) { eff.userData.gov.rotation.z -= (v.speed ?? 0) * 0.3; eff.userData.gov.material = mat(v.tripped ? COLORS.red : 0xffd166); }
      }
    },
  };
}

// ----------------------------------------------------------------- rack lifts
function rackMech(node, cfg, s, group, compound) {
  const L = liftStation(node, cfg, group);
  const { X, Y } = L, g = node.geometry, m = node.mech;
  const rackLen = m.rackLimitCm / 100;
  const rack = new THREE.Group(); group.add(rack);
  rack.userData.isRack = true;
  const bar = box(0.06, rackLen, 0.06, 0x9aa7a5, { mat: { metalness: 0.5 } }); bar.position.set(0, rackLen / 2, 0); rack.add(solid(bar, 'moving', 'rack'));
  for (let y = 0.02; y < rackLen; y += 0.035) { const t = box(0.03, 0.016, 0.06, 0x7d8a88, { radius: 0.004, shadow: false }); t.position.set(-0.04, y, 0); rack.add(t); }
  const rackX = X(g.cx - g.cw - 0.04);
  // the pinion travel per turn is a given number; draw a pinion with matching size
  const rP = cfg.pinionTravel / 100 / (2 * Math.PI);
  const pinion = gearMesh(10, 2 * rP / 10, COLORS.load, 0.07);
  const pinY = Y(g.floor0) + rackLen, pinX = rackX - 0.04 - rP;
  pinion.position.set(pinX, pinY, -0.3); group.add(pinion);
  const gears = [];
  const mk = (teeth, color, x, y, z) => { const gm = gearMesh(teeth, GM, color); gm.position.set(x, y, z); group.add(gm); return gm; };
  // driven gear B shares the pinion's shaft
  const B = mk(s.drivenB, COLORS.gearB, pinX, pinY, -0.4);
  const rA = GM * s.driverA / 2, rB = GM * s.drivenB / 2;
  const A = mk(s.driverA, COLORS.gear, pinX - (rA + rB), pinY, -0.4);
  gears.push(A, B);
  let C = null, D = null;
  if (compound) {
    // A drives B; C on B's shaft drives D; D shares the pinion's shaft
    const rC = GM * s.driverC / 2, rD = GM * s.drivenD / 2;
    D = B; D.geometry = gearMesh(s.drivenD, GM, COLORS.gearB).geometry; D.position.set(pinX, pinY, -0.4);
    const bx = pinX - (rC + rD), by = pinY;
    C = mk(s.driverC, COLORS.gear, bx, by, -0.3);
    const Bc = mk(s.drivenB, COLORS.gearB, bx, by, -0.4);
    A.position.set(bx, by + rA + GM * s.drivenB / 2, -0.4);
    gears.length = 0; gears.push(A, Bc, C, D);
    const shaft = cyl(0.015, 0.015, 0.2, 0x31423f); shaft.rotation.x = Math.PI / 2; shaft.position.set(bx, by, -0.46); group.add(shaft);
  }
  const motor = box(0.22, 0.22, 0.18, COLORS.effort); motor.position.set(A.position.x, A.position.y, -0.6); group.add(solid(motor, 'static', 'motor'));
  const gearHandle = (mesh, key, label) => draggable(mesh, radial(key, mesh.position.x, mesh.position.y, GM, label, 'z', mesh.position.z));
  if (compound) { gearHandle(gears[0], 'driverA', 'Gear A'); gearHandle(gears[1], 'drivenB', 'Gear B'); gearHandle(gears[2], 'driverC', 'Gear C'); gearHandle(gears[3], 'drivenD', 'Gear D'); }
  else { gearHandle(A, 'driverA', 'Driver Gear'); gearHandle(B, 'drivenB', 'Driven Gear'); }
  const ml = flatLabel(`Motor: ${cfg.motorTurns} turns`, 0.07, { bg: '#fff6dc', color: '#163b39', size: 44 }); ml.position.set(A.position.x, A.position.y + Math.max(rA, 0.12) + 0.1, -0.25); group.add(ml);
  return {
    update(node) {
      const v = node.visual; L.update(v);
      rack.position.set(rackX, v.carrierY, -0.3);
      const t = v.motorTurns ?? 0, TAU = Math.PI * 2;
      if (compound) {
        const b = t * s.driverA / s.drivenB, d = b * s.driverC / s.drivenD;
        gears[0].rotation.z = t * TAU; gears[1].rotation.z = -b * TAU; gears[2].rotation.z = -b * TAU; gears[3].rotation.z = d * TAU; pinion.rotation.z = d * TAU;
      } else {
        const b = t * s.driverA / s.drivenB;
        gears[0].rotation.z = t * TAU; gears[1].rotation.z = -b * TAU; pinion.rotation.z = -b * TAU;
      }
      motor.position.x = gears[0].position.x + (v.strain ?? 0) * 4;
    },
  };
}

// --------------------------------------------------------------- hole aligner
function holesMech(node, cfg, s, group) {
  const g = node.geometry, { ox, oy } = g, X = (x) => ox + x, Y = (y) => oy + y;
  const xt = X(HOLES.xt);
  const zA = g.rhoA, zB = -g.rhoB;
  const plateA = holePlate(g.rhoA + HOLES.holeR + 0.05, g.rhoA, HOLES.holeR, 0x9fd6c9);
  const plateB = holePlate(g.rhoB + HOLES.holeR + 0.05, g.rhoB, HOLES.holeR, 0xf3c98b, Math.max(0, g.rhoB - HOLES.holeR - 0.08));
  const pA = new THREE.Group(); pA.position.set(xt, Y(HOLES.y1 - 0.03), zA); pA.add(plateA); group.add(pA);
  const pB = new THREE.Group(); pB.position.set(xt, Y(g.y2 - 0.03), zB); pB.add(plateB); group.add(pB);
  if (g.rhoB > HOLES.holeR + 0.12) { for (let k = 0; k < 4; k++) { const sp = box(g.rhoB - HOLES.holeR - 0.08, 0.02, 0.04, 0xd9a35a); sp.position.set((g.rhoB - HOLES.holeR - 0.08) / 2, 0.015, 0); const holder = new THREE.Group(); holder.rotation.y = k * Math.PI / 2; holder.add(sp); pB.add(holder); } }
  const yG = Y(3.0);
  const gA = gearMesh(s.driverA, HOLES.module, COLORS.gear, 0.05); gA.rotation.x = -Math.PI / 2;
  const gB = gearMesh(s.drivenB, HOLES.module, COLORS.gearB, 0.05); gB.rotation.x = -Math.PI / 2;
  const hA = new THREE.Group(); hA.position.set(xt, yG, zA); hA.add(gA); group.add(hA);
  const hB = new THREE.Group(); hB.position.set(xt, yG, zB); hB.add(gB); group.add(hB);
  for (const [z, y0] of [[zA, HOLES.y1], [zB, g.y2]]) { const sh = cyl(0.02, 0.02, yG - Y(y0), 0x31423f); sh.position.set(xt, (yG + Y(y0)) / 2, z); group.add(sh); }
  const motor = box(0.22, 0.2, 0.22, COLORS.effort); motor.position.set(xt, yG + 0.16, zA); group.add(motor);
  draggable(gA, radial('driverA', xt, yG, HOLES.module, 'Top Gear', 'y', zA));
  draggable(gB, radial('drivenB', xt, yG, HOLES.module, 'Bottom Gear', 'y', zB));
  const ml = flatLabel(`Motor: ${cfg.motorTurns} turns`, 0.08, { bg: '#fff6dc', color: '#163b39', size: 44 }); ml.position.set(xt + 0.45, yG + 0.3, 0.2); group.add(ml);
  const tubeTop = flatLabel('Tube', 0.07, { bg: '#ffffff', size: 40 }); tubeTop.position.set(xt + 0.3, Y(2.55), 0.15); group.add(tubeTop);
  // hole markers so students can watch each hole travel
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(HOLES.holeR, 0.012, 6, 24), mat(COLORS.effort)); ringA.rotation.x = Math.PI / 2; ringA.position.set(g.rhoA, 0.035, 0); plateA.add(ringA);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(HOLES.holeR, 0.012, 6, 24), mat(COLORS.load)); ringB.rotation.x = Math.PI / 2; ringB.position.set(g.rhoB, 0.035, 0); plateB.add(ringB);
  return {
    update(node) {
      const v = node.visual;
      // hole A points toward the tube (direction -z from A) when its offset is 0
      pA.rotation.y = Math.PI / 2 + (v.angleA ?? 0);
      pB.rotation.y = -Math.PI / 2 - (v.angleB ?? 0);
      hA.rotation.y = (v.turnsA ?? 0) * Math.PI * 2;
      hB.rotation.y = -(v.turnsA ?? 0) * Math.PI * 2 * s.driverA / s.drivenB;
    },
  };
}

// ---------------------------------------------------------------- sorting wheel
function wheelMech(node, cfg, s, group) {
  const g = node.geometry, { ox, oy } = g, X = (x) => ox + x, Y = (y) => oy + y;
  const cxw = X(WHEEL.cx), cyw = Y(WHEEL.cy);
  const wheelG = new THREE.Group(); wheelG.position.set(cxw, cyw, 0); group.add(wheelG);
  for (let k = 0; k < 6; k++) { const sp = box(0.05, WHEEL.rim * 2 - 0.04, 0.04, 0xe0b867); sp.rotation.z = k * Math.PI / 6; sp.position.z = -0.24; wheelG.add(sp); }
  const hub = cyl(0.08, 0.08, 0.1, 0xffd166); hub.rotation.x = Math.PI / 2; hub.position.z = -0.24; wheelG.add(hub);
  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(WHEEL.rim, 0.025, 8, 64), mat(COLORS.load)); rimRing.position.z = -0.21; wheelG.add(rimRing);
  // pocket cup
  const cupMat = COLORS.effort;
  const cupFloor = box(0.34, 0.04, 0.42, cupMat); cupFloor.position.set(0, 0.4, 0); wheelG.add(cupFloor);
  for (const sx of [-0.155, 0.155]) { const w = box(0.04, 0.38, 0.42, cupMat); w.position.set(sx, 0.58, 0); wheelG.add(w); }
  const cupBack = box(0.34, 0.38, 0.03, 0x14564d); cupBack.position.set(0, 0.58, -0.21); wheelG.add(cupBack);
  // fraction ticks on the wheel face (eighths), fixed to the frame so students can read the stop
  const face = new THREE.Group(); face.position.set(cxw, cyw, -0.2); group.add(face);
  for (let k = 0; k < 24; k++) {
    const a = k / 24 * Math.PI * 2, big = k % 3 === 0;
    const t = box(0.016, big ? 0.12 : 0.06, 0.01, COLORS.ink); t.position.set((WHEEL.shroud + 0.1) * Math.sin(a), (WHEEL.shroud + 0.1) * Math.cos(a), 0); t.rotation.z = -a; face.add(t);
  }
  for (const [frac, txt] of [[0, '0'], [0.25, '¼'], [0.5, '½'], [0.75, '¾']]) { const l = flatLabel(txt, 0.12, { size: 64 }); const a = frac * Math.PI * 2; l.position.set((WHEEL.shroud + 0.26) * Math.sin(a), (WHEEL.shroud + 0.26) * Math.cos(a), 0); face.add(l); }
  const ex = cfg.exitTurns * Math.PI * 2;
  const exitSign = flatLabel(`Exit: ${fractionText(cfg.exitTurns)} turn`, 0.1, { bg: '#fff6dc', color: '#7a2f1c', size: 52 });
  exitSign.position.set(cxw + (WHEEL.shroud + 0.55) * Math.sin(ex), cyw + (WHEEL.shroud + 0.55) * Math.cos(ex), 0.3); group.add(exitSign);
  // gears behind: wheel gear B on the wheel's shaft, crank gear A to the left
  const rA = GM * 1.6 * s.driverA / 2, rB = GM * 1.6 * s.drivenB / 2;
  const gB = gearMesh(s.drivenB, GM * 1.6, COLORS.gearB); gB.position.set(cxw, cyw, -0.4); group.add(gB);
  const ax = cxw - (rA + rB) * Math.cos(0.5), ay = cyw + (rA + rB) * Math.sin(0.5);
  const gA = gearMesh(s.driverA, GM * 1.6, COLORS.gear); gA.position.set(ax, ay, -0.4); group.add(gA);
  draggable(gA, radial('driverA', ax, ay, GM * 1.6, 'Crank Gear', 'z', -0.4));
  draggable(gB, radial('drivenB', cxw, cyw, GM * 1.6, 'Wheel Gear', 'z', -0.4));
  const crank = new THREE.Group(); crank.position.set(ax, ay, -0.3); group.add(crank);
  const arm = box(Math.max(0.2, rA + 0.08), 0.05, 0.04, COLORS.effort); arm.position.x = Math.max(0.2, rA + 0.08) / 2; crank.add(arm);
  const knob = cyl(0.035, 0.035, 0.14, COLORS.red); knob.rotation.x = Math.PI / 2; knob.position.set(Math.max(0.2, rA + 0.08), 0, 0.08); crank.add(knob);
  const cl = flatLabel(`Crank: ${cfg.crankTurns} turn${cfg.crankTurns > 1 ? 's' : ''}`, 0.08, { bg: '#fff6dc', size: 44 }); cl.position.set(ax - 0.1, ay + rA + 0.22, -0.1); group.add(cl);
  const post = box(0.12, cyw - Y(0), 0.12, COLORS.woodDark); post.position.set(cxw, (cyw + Y(0)) / 2, -0.55); group.add(post);
  return {
    update(node) {
      const v = node.visual;
      wheelG.rotation.z = -(v.wheelAngle ?? 0);
      gB.rotation.z = -(v.wheelAngle ?? 0);
      gA.rotation.z = (v.crankTurns ?? 0) * Math.PI * 2;
      crank.rotation.z = gA.rotation.z;
    },
  };
}

export function buildMachineVisual(node, cfg, settings) {
  const group = new THREE.Group();
  let ctl;
  switch (node.type) {
    case 'seesaw': case 'wheelbarrow': case 'flipper': ctl = leverMech(node, cfg, settings, group, node.type); break;
    case 'tackle': case 'elevator': case 'hoist': ctl = pulleyMech(node, cfg, settings, group, node.type); break;
    case 'rack': ctl = rackMech(node, cfg, settings, group, false); break;
    case 'rack2': ctl = rackMech(node, cfg, settings, group, true); break;
    case 'holes': ctl = holesMech(node, cfg, settings, group); break;
    case 'wheel': ctl = wheelMech(node, cfg, settings, group); break;
    default: ctl = { update() {} };
  }
  group.userData.nodeIndex = node.index;
  group.traverse((o) => { o.userData.nodeIndex = node.index; });
  return { group, update: (n) => ctl.update(n) };
}
