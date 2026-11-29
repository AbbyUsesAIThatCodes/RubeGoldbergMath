// Passenger models: Pip the ping-pong ball, Henrietta the hen, and Cria the baby llama.
// Animals ride in clear rolling pods; the pod spins with the physics, the rider stays upright.
import * as THREE from 'three';
import { mat, sphere, cyl } from './kit.js';
import { CARGO_RADIUS as R } from '../sim/common.js';

function eye(x, y, z, s = 0.012) {
  const e = sphere(s, 0x1b1b1b, { seg: 10, shadow: false });
  e.position.set(x, y, z);
  const shine = sphere(s * 0.35, 0xffffff, { seg: 6, shadow: false });
  shine.position.set(s * 0.3, s * 0.35, s * 0.8);
  e.add(shine);
  return e;
}

function pod(color = 0xbfe8ff) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 22), new THREE.MeshStandardMaterial({ color, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.1, depthWrite: false }));
  g.add(shell);
  // seams so the rolling is visible
  for (const rot of [0, Math.PI / 2]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R * 0.995, 0.006, 6, 48), mat(0x6aa8c9, { transparent: true, opacity: 0.8 }));
    ring.rotation.y = rot;
    g.add(ring);
  }
  return g;
}

function chicken() {
  const g = new THREE.Group();
  const body = sphere(0.07, 0xfffaf0); body.scale.set(1.15, 0.95, 0.9); body.position.y = -0.02; g.add(body);
  const head = sphere(0.042, 0xfffaf0); head.position.set(0.045, 0.055, 0); g.add(head);
  for (let i = 0; i < 3; i++) { const c = sphere(0.014, 0xe0403a, { seg: 8 }); c.position.set(0.03 + i * 0.014, 0.1 - Math.abs(i - 1) * 0.006, 0); g.add(c); }
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.035, 8), mat(0xf2a516)); beak.rotation.z = -Math.PI / 2; beak.position.set(0.094, 0.05, 0); g.add(beak);
  const wattle = sphere(0.01, 0xe0403a, { seg: 8 }); wattle.position.set(0.08, 0.025, 0); g.add(wattle);
  g.add(eye(0.07, 0.068, 0.028), eye(0.07, 0.068, -0.028));
  for (const s of [1, -1]) { const w = sphere(0.045, 0xf3ead7); w.scale.set(1.1, 0.7, 0.3); w.position.set(-0.01, -0.015, s * 0.062); g.add(w); }
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.06, 8), mat(0xfffaf0)); tail.rotation.z = Math.PI / 3; tail.position.set(-0.075, 0.025, 0); g.add(tail);
  for (const s of [1, -1]) { const l = cyl(0.006, 0.006, 0.04, 0xf2a516, { seg: 6 }); l.position.set(0, -0.09, s * 0.022); g.add(l); }
  return g;
}

function llama() {
  const g = new THREE.Group();
  const fluff = 0xf1e2c6, face = 0xe8d2ac;
  const body = sphere(0.068, fluff); body.scale.set(1.25, 0.8, 0.95); body.position.set(-0.015, -0.04, 0); g.add(body);
  for (let i = 0; i < 6; i++) { const puff = sphere(0.03, fluff, { seg: 10 }); const a = i / 6 * Math.PI * 2; puff.position.set(-0.015 + Math.cos(a) * 0.06, -0.02 + Math.sin(a) * 0.035, Math.sin(a * 2) * 0.03); g.add(puff); }
  const neck = cyl(0.026, 0.032, 0.09, fluff); neck.position.set(0.045, 0.02, 0); neck.rotation.z = -0.25; g.add(neck);
  const head = sphere(0.036, face); head.scale.set(1.3, 0.95, 0.95); head.position.set(0.07, 0.07, 0); g.add(head);
  const snout = sphere(0.02, 0xd9bd92, { seg: 10 }); snout.position.set(0.105, 0.06, 0); g.add(snout);
  for (const s of [1, -1]) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.011, 0.045, 8), mat(face)); ear.position.set(0.058, 0.115, s * 0.02); ear.rotation.x = s * 0.25; g.add(ear); }
  const tuft = sphere(0.02, fluff, { seg: 10 }); tuft.position.set(0.06, 0.1, 0); g.add(tuft);
  g.add(eye(0.09, 0.08, 0.026, 0.01), eye(0.09, 0.08, -0.026, 0.01));
  for (const s of [1, -1]) { const leg = sphere(0.022, fluff, { seg: 8 }); leg.scale.set(1.6, 0.6, 0.8); leg.position.set(0.02, -0.088, s * 0.03); g.add(leg); }
  g.scale.setScalar(0.95);
  return g;
}

function pingPong() {
  const g = new THREE.Group();
  const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 32, 22), mat(0xfff8ee, { roughness: 0.35 }));
  ball.castShadow = true; g.add(ball);
  const band = new THREE.Mesh(new THREE.TorusGeometry(R * 1.001, 0.012, 8, 48), mat(0xf28a1e));
  g.add(band);
  const star = new THREE.Mesh(new THREE.CircleGeometry(0.04, 5), mat(0xf28a1e, { side: THREE.DoubleSide }));
  star.position.z = R * 1.002; g.add(star);
  // a friendly face, so Pip has personality too
  const face = new THREE.Group();
  face.add(eye(0.03, 0.03, R * 0.97, 0.014), eye(-0.03, 0.03, R * 0.97, 0.014));
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 16, Math.PI), mat(0x1b1b1b)); smile.rotation.z = Math.PI; smile.position.set(0, -0.005, R * 0.96); face.add(smile);
  face.rotation.y = 0.0;
  g.userData.face = face;
  return g;
}

export function createCargoModel(cargoId) {
  const root = new THREE.Group();
  const spin = new THREE.Group();
  root.add(spin);
  let rider = null;
  if (cargoId === 'ball') {
    const b = pingPong(); spin.add(b); spin.add(b.userData.face);
  } else {
    spin.add(pod(cargoId === 'llama' ? 0xffe6c4 : 0xbfe8ff));
    rider = cargoId === 'chicken' ? chicken() : llama();
    rider.position.y = -0.005;
    root.add(rider);
    const shadowCatcher = new THREE.Mesh(new THREE.SphereGeometry(R * 0.98, 16, 12), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
    shadowCatcher.castShadow = true; root.add(shadowCatcher);
  }
  root.userData = { spin, rider, mood: 'calm', t: 0 };
  return root;
}

// Position + spin from physics, plus a little character animation.
export function poseCargo(model, body, dt, mood = 'calm') {
  const u = model.userData;
  u.t += dt;
  model.position.set(body.x, body.y, 0);
  u.spin.rotation.z = body.angle;
  if (u.rider) {
    const speed = Math.hypot(body.vx, body.vy);
    const wobble = mood === 'scared' ? Math.sin(u.t * 30) * 0.15 : mood === 'happy' ? Math.sin(u.t * 8) * 0.1 : Math.sin(u.t * 2) * 0.03 + Math.min(0.25, speed * 0.06) * Math.sign(-body.vx || 1) * 0.3;
    u.rider.rotation.z = wobble;
    u.rider.position.y = -0.005 + (mood === 'happy' ? Math.abs(Math.sin(u.t * 8)) * 0.012 : 0);
    u.rider.rotation.y = body.vx < -0.05 ? Math.PI : body.vx > 0.05 ? 0 : u.rider.rotation.y;
  }
}
