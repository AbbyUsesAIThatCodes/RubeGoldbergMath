// Three.js scene: workshop environment, the contraption, camera control, picking, and effects.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { COLORS, mat, box, cyl, plank, flatLabel, hazardMaterial, PART_INFO } from './kit.js';
import { buildMachineVisual } from './machines3d.js';
import { createCargoModel, poseCargo } from './cargo3d.js';

const STYLE = {
  ramp: { color: COLORS.ramp, depth: 0.4 },
  sill: { color: COLORS.cream, depth: 0.95 },
  post: { color: COLORS.woodDark, depth: 0.12 },
  gate: { color: COLORS.red, depth: 0.36 },
  goal: { color: COLORS.goal, depth: 0.7 },
  glass: { color: COLORS.glass, depth: 0.32, mat: { transparent: true, opacity: 0.35, roughness: 0.05 } },
  shroud: { color: 0xa9b8b6, depth: 0.42, mat: { metalness: 0.5, roughness: 0.35 } },
  door: { color: COLORS.red, depth: 0.42 },
};

function canvasTexture(w, h, draw, repeat = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

// Exposed for the clipping audit tool (tools/clip-audit.mjs).
globalThis.__THREE = { Box3: THREE.Box3, Vector3: THREE.Vector3 }; // only what the audit needs, so unused three.js code is still left out of the build

export class SceneView {
  constructor(container, { onPick, reducedMotion = () => false } = {}) {
    this.container = container; this.onPick = onPick; this.reducedMotion = reducedMotion;
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);
    renderer.domElement.setAttribute('aria-label', 'The contraption in 3D. Drag to look around, scroll to zoom. Click a machine to open it.');
    renderer.domElement.tabIndex = 0;
    this.renderer = renderer;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe4ecdf);
    scene.fog = new THREE.Fog(0xe4ecdf, 40, 110);
    this.scene = scene;
    this.camera = new THREE.PerspectiveCamera(38, 1, 0.05, 300);
    this.controls = new OrbitControls(this.camera, renderer.domElement);
    Object.assign(this.controls, { enableDamping: true, dampingFactor: 0.09, minDistance: 1.5, maxDistance: 70, maxPolarAngle: Math.PI * 0.53, minPolarAngle: Math.PI * 0.15, screenSpacePanning: true });
    this.controls.minAzimuthAngle = -1.1; this.controls.maxAzimuthAngle = 1.1;
    this.controls.addEventListener('start', () => { this.userMoved = true; this.tween = null; });
    scene.add(new THREE.HemisphereLight(0xfffbf0, 0xb7a887, 1.25));
    const sun = new THREE.DirectionalLight(0xfff3dd, 2.1);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 60 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
    scene.add(sun, sun.target); this.sun = sun;
    this.levelGroup = new THREE.Group(); scene.add(this.levelGroup);
    this.effects = [];
    this.raycaster = new THREE.Raycaster();
    this.follow = false;
    this.buildEnvironment();
    const ro = new ResizeObserver(() => this.resize()); ro.observe(container); this.resize();
    let downAt = null;
    renderer.domElement.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
    renderer.domElement.addEventListener('pointerup', (e) => { if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 6) this.handlePick(e); downAt = null; });
    renderer.domElement.addEventListener('pointermove', (e) => this.handleHover(e));
    // Dragging machine parts. Listen on the container in the capture phase so a grab
    // on a part wins over the camera controls (which listen on the canvas itself).
    container.addEventListener('pointerdown', (e) => this.dragStart(e), true);
    window.addEventListener('pointermove', (e) => this.dragMove(e));
    window.addEventListener('pointerup', (e) => this.dragEnd(e));
    window.addEventListener('pointercancel', (e) => this.dragEnd(e));
  }

  buildEnvironment() {
    const floorTex = canvasTexture(512, 512, (ctx, w, h) => {
      ctx.fillStyle = '#e3c193'; ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#dcb684' : '#e7c79c'; ctx.fillRect(0, i * h / 8, w, h / 8 - 3); ctx.fillStyle = '#c79f6c'; ctx.fillRect(0, (i + 1) * h / 8 - 3, w, 3); ctx.fillRect(((i * 137) % w), i * h / 8, 3, h / 8); }
    }, [40, 12]);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 120), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.85 }));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 0); floor.receiveShadow = true;
    this.scene.add(floor);
    const pegTex = canvasTexture(256, 256, (ctx, w, h) => {
      ctx.fillStyle = '#c99d6a'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#8f6a42';
      for (let x = 16; x < w; x += 32) for (let y = 16; y < h; y += 32) { ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill(); }
    }, [160, 14]);
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(400, 34), new THREE.MeshStandardMaterial({ map: pegTex, roughness: 0.9 }));
    wall.position.set(0, 17, -1.35); wall.receiveShadow = true; this.scene.add(wall);
    const base = box(400, 0.5, 0.2, 0x9b6f45); base.position.set(0, 0.25, -1.25); this.scene.add(base);
  }

  // Screen space covered by interface panels, in pixels; the camera centers on what is left.
  setInsets(ins) {
    const prev = JSON.stringify(this.insets);
    this.insets = { left: 0, top: 0, right: 0, bottom: 0, ...ins };
    if (JSON.stringify(this.insets) !== prev) this.resize();
  }
  resize() {
    const w = this.container.clientWidth || 1, h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    const ins = this.insets ?? { left: 0, top: 0, right: 0, bottom: 0 };
    this.camera.aspect = w / h;
    const dx = (ins.left - ins.right) / 2, dy = (ins.top - ins.bottom) / 2;
    this.camera.setViewOffset(w, h, -dx, -dy, w, h);
    this.camera.updateProjectionMatrix();
    this.safeAspect = Math.max(0.3, (w - ins.left - ins.right) / Math.max(1, h - ins.top - ins.bottom));
    this.safeScaleY = Math.max(0.3, (h - ins.top - ins.bottom) / h);
  }

  clearLevel() {
    this.levelGroup.traverse((o) => { if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose?.(); });
    this.scene.remove(this.levelGroup);
    this.levelGroup = new THREE.Group(); this.scene.add(this.levelGroup);
    this.machineVisuals = []; this.toggles = [];
  }

  // Build every visual for a contraption.
  setContraption(sim, cargoId) {
    this.clearLevel();
    this.sim = sim;
    const L = sim.layout, G = this.levelGroup;
    // towers under each machine
    for (const n of sim.nodes) this.addTower(G, n.place.ox - 0.05, n.place.ox + n.place.width + 0.05, n.place.oy);
    this.addTower(G, L.start.x - 0.4, L.start.x + 0.75, L.start.y - 0.03, true);
    this.addTower(G, L.goal.x - 0.1, L.goal.x + 1.1, L.goal.y - 0.06, true);
    // generic static parts
    this.staticMeshes = new THREE.Group(); G.add(this.staticMeshes);
    for (const c of sim.world.colliders) this.addStatic(c);
    // start sign and goal
    const startSign = flatLabel('Start', 0.18, { bg: '#fff6dc', size: 60 }); startSign.position.set(L.start.x + 0.15, L.start.y + 0.65, 0.2); G.add(startSign);
    this.addGoal(G, L.goal, cargoId);
    this.machineGroup = new THREE.Group(); G.add(this.machineGroup);
    this.machineVisuals = sim.nodes.map((n) => this.buildMachine(n));
    this.cargoId = cargoId;
    this.cargo = createCargoModel(cargoId); G.add(this.cargo);
    this.frameSim(0);
  }

  buildMachine(n) {
    const vis = buildMachineVisual(n, this.sim.configs[n.index], this.sim.settings[n.index]);
    this.machineGroup.add(vis.group);
    vis.update(n);
    return vis;
  }

  // Settings changed for one machine: swap in a new sim and rebuild just that visual.
  updateContraption(sim, changedIndex) {
    this.sim = sim;
    if (changedIndex != null) {
      const old = this.machineVisuals[changedIndex];
      this.machineGroup.remove(old.group);
      this.machineVisuals[changedIndex] = this.buildMachine(sim.nodes[changedIndex]);
    }
    // colliders are new objects; re-link the toggles (doors and gates)
    const statics = sim.world.colliders.filter((c) => !c.frame && c.style && STYLE[c.style] && c.tag !== 'ground');
    this.toggles.forEach((t, i) => { t.collider = statics[t.order] ?? t.collider; });
    this.frameSim(0);
  }

  addTower(G, x0, x1, top, slim = false) {
    if (top < 0.05) return;
    const w = x1 - x0, depth = slim ? 0.6 : 1.25, zc = slim ? -0.05 : -0.4;
    const slab = box(w, 0.08, depth, COLORS.wood); slab.position.set((x0 + x1) / 2, top - 0.04, zc); G.add(slab);
    for (const x of [x0 + 0.08, x1 - 0.08]) for (const z of [zc - depth / 2 + 0.08, zc + depth / 2 - 0.08]) { const leg = box(0.1, top, 0.1, COLORS.woodDark); leg.position.set(x, top / 2, z); G.add(leg); }
    for (let y = 0.6; y < top - 0.3; y += 1.2) { const brace = box(w - 0.1, 0.06, 0.05, COLORS.woodDark); brace.position.set((x0 + x1) / 2, y, 0.16); G.add(brace); }
  }

  addStatic(c) {
    if (c.frame || c.tag === 'ground' || !c.style || !STYLE[c.style]) return;
    const st = STYLE[c.style];
    const m = plank(c.wax, c.way, c.wbx, c.wby, c.thick * 2, st.depth, st.color, { z: c.style === 'shroud' || c.style === 'door' ? 0 : 0, mat: st.mat });
    if (c.style === 'ramp') {
      for (const z of [-0.2, 0.2]) { const rail = plank(c.wax, c.way + 0.05, c.wbx, c.wby + 0.05, 0.03, 0.025, COLORS.load, { z }); this.staticMeshes.add(rail); }
    }
    this.staticMeshes.add(m);
    if (c.style === 'gate' || c.style === 'door') {
      m.material = hazardMaterial();
      m.userData.part = c.style === 'gate' ? 'start-gate' : 'exit-door';
      const order = this.sim.world.colliders.filter((k) => !k.frame && k.style && STYLE[k.style] && k.tag !== 'ground').indexOf(c);
      // Open by sliding: the start gate drops into the platform; the exit door slides along the shroud.
      const len = Math.hypot(c.wbx - c.wax, c.wby - c.way);
      const dir = c.style === 'gate' ? [0, -(len + 0.04)] : [(c.wbx - c.wax) / len * (len + 0.04), (c.wby - c.way) / len * (len + 0.04)];
      if (c.style === 'door') m.position.z = -0.03;
      this.toggles.push({ collider: c, mesh: m, order, base: m.position.clone(), dir, t: c.enabled ? 0 : 1 });
    }
  }

  addGoal(G, goal, cargoId) {
    const g = new THREE.Group(); g.position.set(goal.x + 0.45, goal.y, 0); G.add(g);
    if (cargoId === 'chicken') {
      const nest = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.12, 10, 24), mat(0xc9a25a)); nest.rotation.x = Math.PI / 2; nest.position.y = 0.06; g.add(nest);
      for (let i = 0; i < 3; i++) { const egg = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), mat(0xfff3e0)); egg.scale.y = 1.3; egg.position.set(-0.15 + i * 0.13, 0.08, -0.2); g.add(egg); }
    } else if (cargoId === 'llama') {
      for (const [x, z] of [[-0.35, -0.3], [0.35, -0.3]]) { const bale = box(0.4, 0.3, 0.3, 0xe7c45a, { radius: 0.05 }); bale.position.set(x, 0.15, z); g.add(bale); }
      const mamaBody = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 12), mat(0xf1e2c6)); mamaBody.scale.set(1.4, 1, 1); mamaBody.position.set(0.1, 0.55, -0.45); g.add(mamaBody);
      const neck = cyl(0.08, 0.1, 0.5, 0xf1e2c6); neck.position.set(0.4, 0.85, -0.45); g.add(neck);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), mat(0xe8d2ac)); head.scale.set(1.4, 1, 1); head.position.set(0.46, 1.12, -0.45); g.add(head);
      for (const x of [-0.15, 0.3]) for (const z of [-0.55, -0.35]) { const leg = cyl(0.04, 0.04, 0.4, 0xe8d2ac); leg.position.set(x, 0.2, z); g.add(leg); }
    } else {
      const cup = cyl(0.3, 0.22, 0.25, 0x2f7fb5, { seg: 28 }); cup.position.set(0.05, 0.3, -0.35); g.add(cup);
      const paddle = cyl(0.2, 0.2, 0.03, 0xe25c4b, { seg: 24 }); paddle.rotation.x = Math.PI / 2; paddle.position.set(-0.3, 0.45, -0.4); g.add(paddle);
    }
    const flagPole = cyl(0.02, 0.02, 1.0, COLORS.woodDark); flagPole.position.set(0.5, 0.5, -0.2); g.add(flagPole);
    const flag = flatLabel('Goal!', 0.16, { bg: '#6cbf63', color: '#ffffff', size: 60 }); flag.position.set(0.68, 0.9, -0.2); g.add(flag);
    this.goalFlag = flag;
  }

  setCargoModel(cargoId) {
    if (this.cargo) this.levelGroup.remove(this.cargo);
    this.cargo = createCargoModel(cargoId); this.levelGroup.add(this.cargo);
  }

  frameSim(dt) {
    const sim = this.sim;
    if (!sim) return;
    sim.nodes.forEach((n, i) => this.machineVisuals[i]?.update(n));
    for (const t of this.toggles) {
      const target = t.collider.enabled ? 0 : 1;
      t.t = dt > 0 && !this.reducedMotion() ? (target > t.t ? Math.min(target, t.t + dt / 0.25) : Math.max(target, t.t - dt / 0.25)) : target;
      t.mesh.position.set(t.base.x + t.dir[0] * t.t, t.base.y + t.dir[1] * t.t, t.base.z);
    }
    const mood = sim.status === 'failing' || (sim.status === 'done' && sim.result?.status === 'fail') ? 'scared' : sim.result?.status === 'success' ? 'happy' : 'calm';
    poseCargo(this.cargo, sim.world.cargo, dt, mood);
  }

  // ---------------------------------------------------------------- camera
  levelBounds() {
    const L = this.sim.layout;
    return { x0: L.left, x1: L.right, y0: 0, y1: L.top };
  }
  viewFor(x0, x1, y0, y1, { azimuth = 0.32, polar = 0.42 } = {}) {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const sy = this.safeScaleY ?? 1, sa = this.safeAspect ?? this.camera.aspect;
    const needH = (y1 - y0) / 2 / (Math.tan(fov / 2) * sy);
    const needW = (x1 - x0) / 2 / (Math.tan(fov / 2) * sy * sa);
    const d = Math.max(needH, needW) * 1.04 + 0.8;
    const target = new THREE.Vector3(cx, cy, -0.3);
    const pos = new THREE.Vector3(cx + d * Math.sin(azimuth) * Math.cos(polar), cy + d * Math.sin(polar), -0.3 + d * Math.cos(azimuth) * Math.cos(polar));
    return { target, pos };
  }
  animateTo(view, instant = false) {
    if (instant || this.reducedMotion()) { this.camera.position.copy(view.pos); this.controls.target.copy(view.target); this.tween = null; return; }
    this.tween = { from: { pos: this.camera.position.clone(), target: this.controls.target.clone() }, to: view, t: 0 };
  }
  homeView(instant = false) { const b = this.levelBounds(); this.animateTo(this.viewFor(b.x0, b.x1, b.y0, b.y1), instant); }
  sideView() { const b = this.levelBounds(); this.animateTo(this.viewFor(b.x0, b.x1, b.y0, b.y1, { azimuth: 0, polar: 0.12 })); }
  focusNode(i) {
    const n = this.sim.nodes[i]; const p = n.place;
    const top = Math.max(...[p.inY, p.outY, 3.4]) + p.oy;
    this.animateTo(this.viewFor(p.ox - 0.6, p.ox + p.width + 0.6, p.oy - 0.2, top + 0.4, { azimuth: 0.38, polar: 0.3 }));
  }
  zoom(factor) {
    const dir = this.camera.position.clone().sub(this.controls.target);
    const len = THREE.MathUtils.clamp(dir.length() * factor, this.controls.minDistance, this.controls.maxDistance);
    this.animateTo({ pos: this.controls.target.clone().add(dir.setLength(len)), target: this.controls.target.clone() });
  }

  // ---------------------------------------------------------------- picking
  ndc(e) { const r = this.renderer.domElement.getBoundingClientRect(); return new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); }
  pickIndex(e) {
    if (!this.machineGroup) return null;
    this.raycaster.setFromCamera(this.ndc(e), this.camera);
    const hit = this.raycaster.intersectObjects(this.machineGroup.children, true)[0];
    return hit ? hit.object.userData.nodeIndex ?? null : null;
  }
  handlePick(e) { const i = this.pickIndex(e); if (i != null) this.onPick?.(i); }
  handleHover(e) {
    if (e.buttons || this.dragging) return;
    const i = this.pickIndex(e);
    this.renderer.domElement.style.cursor = i != null ? 'pointer' : 'grab';
    // Hand-off parts explain themselves on hover.
    this.raycaster.setFromCamera(this.ndc(e), this.camera);
    const hits = this.raycaster.intersectObjects([this.machineGroup, this.staticMeshes].filter(Boolean), true);
    let o = hits[0]?.object;
    while (o && !o.userData.drag && !o.userData.part) o = o.parent;
    if (o?.userData.drag) {
      this.renderer.domElement.style.cursor = o.userData.drag.cursor ?? 'grab';
      this.onHoverPart?.(`${o.userData.drag.hint}.`, e.clientX, e.clientY);
      return;
    }
    const part = o?.userData.part;
    this.onHoverPart?.(part ? PART_INFO[part] : null, e.clientX, e.clientY);
  }

  screenPoint(x, y, z = 0) {
    const v = new THREE.Vector3(x, y, z).project(this.camera);
    const r = this.renderer.domElement;
    return { x: (v.x + 1) / 2 * r.clientWidth, y: (1 - v.y) / 2 * r.clientHeight, behind: v.z > 1 };
  }

  // ---------------------------------------------------------------- dragging parts
  dragSpecAt(e) {
    if (!this.machineGroup) return null;
    this.raycaster.setFromCamera(this.ndc(e), this.camera);
    const hit = this.raycaster.intersectObjects(this.machineGroup.children, true)[0];
    if (!hit) return null;
    let o = hit.object;
    while (o && !o.userData.drag) o = o.parent;
    return o ? { spec: o.userData.drag, node: o.userData.nodeIndex ?? hit.object.userData.nodeIndex } : null;
  }
  dragPoint(e, spec) {
    this.raycaster.setFromCamera(this.ndc(e), this.camera);
    const plane = spec.plane === 'y' ? new THREE.Plane(new THREE.Vector3(0, 1, 0), -spec.y) : new THREE.Plane(new THREE.Vector3(0, 0, 1), -spec.z);
    const out = new THREE.Vector3();
    return this.raycaster.ray.intersectPlane(plane, out) ? out : null;
  }
  dragStart(e) {
    if (e.button !== 0 || !e.isPrimary) return;
    const found = this.dragSpecAt(e);
    if (!found || !this.onDragPart) return;
    const p = this.dragPoint(e, found.spec);
    if (!p || this.onDragPart('start', found.node, found.spec, p, p) === false) return;
    this.dragging = { ...found, start: p.clone(), pointerId: e.pointerId };
    this.controls.enabled = false;
    this.tween = null;
    this.renderer.domElement.style.cursor = 'grabbing';
    e.stopPropagation();
  }
  dragMove(e) {
    const d = this.dragging;
    if (!d || e.pointerId !== d.pointerId) return;
    const p = this.dragPoint(e, d.spec);
    if (p) this.onDragPart('move', d.node, d.spec, p, d.start);
  }
  dragEnd(e) {
    const d = this.dragging;
    if (!d || (e.pointerId != null && e.pointerId !== d.pointerId)) return;
    this.dragging = null;
    this.controls.enabled = true;
    this.renderer.domElement.style.cursor = 'grab';
    this.onDragPart('end', d.node, d.spec, null, d.start);
  }

  // ---------------------------------------------------------------- effects
  puff(x, y, color = 0xf4ead2, count = 10) {
    if (this.reducedMotion()) count = 4;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.04 + Math.random() * 0.04, 8, 6), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.9 }));
      m.position.set(x, y, (Math.random() - 0.5) * 0.3);
      const v = new THREE.Vector3((Math.random() - 0.5) * 1.6, Math.random() * 1.5, (Math.random() - 0.5) * 1.2);
      this.scene.add(m); this.effects.push({ m, v, life: 0.9, age: 0, grav: 2.5 });
    }
  }
  confetti(x, y) {
    const colors = [0xe25c4b, 0xf2c46d, 0x6cbf63, 0x2f7fb5, 0x7d52a8, 0x1f8a7d];
    const count = this.reducedMotion() ? 12 : 70;
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.08), new THREE.MeshBasicMaterial({ color: colors[i % colors.length], side: THREE.DoubleSide, transparent: true }));
      m.position.set(x, y + 0.3, 0);
      const v = new THREE.Vector3((Math.random() - 0.5) * 3, 2 + Math.random() * 3, (Math.random() - 0.5) * 2);
      this.scene.add(m); this.effects.push({ m, v, life: 2.4, age: 0, grav: 4, spin: Math.random() * 10 });
    }
  }

  render(dt) {
    if (this.tween) {
      const tw = this.tween; tw.t = Math.min(1, tw.t + dt / 0.9);
      const k = 1 - Math.pow(1 - tw.t, 3);
      this.camera.position.lerpVectors(tw.from.pos, tw.to.pos, k);
      this.controls.target.lerpVectors(tw.from.target, tw.to.target, k);
      if (tw.t >= 1) this.tween = null;
    } else if (this.follow && this.sim && !this.userMoved) {
      const c = this.sim.world.cargo;
      const desired = new THREE.Vector3(c.x, c.y + 0.3, -0.3);
      const k = 1 - Math.pow(0.02, dt);
      const delta = desired.sub(this.controls.target).multiplyScalar(k);
      this.controls.target.add(delta); this.camera.position.add(delta);
    }
    this.controls.update();
    const dist = this.camera.position.distanceTo(this.controls.target);
    this.scene.fog.near = Math.max(40, dist * 1.6); this.scene.fog.far = Math.max(110, dist * 3.5);
    this.distance = dist;
    // keep the sun's shadow box near what we are looking at
    const t = this.controls.target;
    this.sun.position.set(t.x + 6, t.y + 12, t.z + 9); this.sun.target.position.copy(t);
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i]; e.age += dt;
      e.v.y -= e.grav * dt; e.m.position.addScaledVector(e.v, dt);
      if (e.spin) { e.m.rotation.x += e.spin * dt; e.m.rotation.y += e.spin * 0.7 * dt; }
      e.m.material.opacity = Math.max(0, 1 - e.age / e.life);
      if (e.age > e.life) { this.scene.remove(e.m); e.m.geometry.dispose(); e.m.material.dispose(); this.effects.splice(i, 1); }
    }
    this.renderer.render(this.scene, this.camera);
  }
}
