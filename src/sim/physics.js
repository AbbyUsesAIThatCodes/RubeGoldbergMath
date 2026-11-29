// A small, deterministic 2D physics engine for one rolling cargo body.
// World units are meters and seconds; +y is up. The cargo is a solid sphere
// that moves in the x/y plane. Machine parts are capsule-shaped segments that
// can be static or driven (kinematic) by their machine's own motion equations.

export const GRAVITY = 9.8;
export const SUBSTEP = 1 / 240;

export function createCargoBody({ x, y, r, mass }) {
  return { x, y, vx: 0, vy: 0, angle: 0, omega: 0, r, mass, inertia: 0.4 * mass * r * r, frozen: false };
}

// A segment collider. `frame` (optional) is a live object {x, y, angle, vx, vy, omega}
// owned by a machine; local endpoints are transformed through it each step.
export function segment(ax, ay, bx, by, opts = {}) {
  return {
    ax, ay, bx, by,
    thick: opts.thick ?? 0.02,
    restitution: opts.restitution ?? 0.25,
    friction: opts.friction ?? 0.6,
    frame: opts.frame ?? null,
    enabled: opts.enabled ?? true,
    tag: opts.tag ?? 'part',
    owner: opts.owner ?? null,
    style: opts.style ?? null,
    // world-space cache
    wax: ax, way: ay, wbx: bx, wby: by,
  };
}

function updateWorld(c) {
  const f = c.frame;
  if (!f) { c.wax = c.ax; c.way = c.ay; c.wbx = c.bx; c.wby = c.by; return; }
  const cs = Math.cos(f.angle || 0), sn = Math.sin(f.angle || 0);
  c.wax = f.x + c.ax * cs - c.ay * sn; c.way = f.y + c.ax * sn + c.ay * cs;
  c.wbx = f.x + c.bx * cs - c.by * sn; c.wby = f.y + c.bx * sn + c.by * cs;
}

function surfaceVelocity(c, px, py) {
  const f = c.frame;
  if (!f) return [0, 0];
  const w = f.omega || 0;
  return [(f.vx || 0) - w * (py - f.y), (f.vy || 0) + w * (px - f.x)];
}

export function closestPoint(ax, ay, bx, by, px, py) {
  const dx = bx - ax, dy = by - ay;
  const len2 = dx * dx + dy * dy;
  let t = len2 > 0 ? ((px - ax) * dx + (py - ay) * dy) / len2 : 0;
  t = Math.max(0, Math.min(1, t));
  return [ax + dx * t, ay + dy * t];
}

export class PhysicsWorld {
  constructor() {
    this.colliders = [];
    this.cargo = null;
    this.time = 0;
    this.contacts = []; // contacts from the latest substep
    this.onContact = null; // (collider, impactSpeed) => void
  }

  add(...cols) { for (const c of cols) { this.colliders.push(c); updateWorld(c); } return cols[0]; }

  step(dt) {
    const c = this.cargo;
    this.contacts.length = 0;
    for (const col of this.colliders) updateWorld(col);
    if (!c || c.frozen) { this.time += dt; return; }
    c.vy -= GRAVITY * dt;
    // gentle air drag and rolling resistance so motion settles naturally
    c.vx *= 1 - 0.05 * dt; c.vy *= 1 - 0.05 * dt; c.omega *= 1 - 0.6 * dt;
    c.x += c.vx * dt; c.y += c.vy * dt; c.angle += c.omega * dt;
    for (let iter = 0; iter < 3; iter++) {
      for (const col of this.colliders) {
        if (!col.enabled) continue;
        const [qx, qy] = closestPoint(col.wax, col.way, col.wbx, col.wby, c.x, c.y);
        let nx = c.x - qx, ny = c.y - qy;
        const d = Math.hypot(nx, ny);
        const reach = c.r + col.thick;
        if (d >= reach) continue;
        if (d < 1e-9) { nx = 0; ny = 1; } else { nx /= d; ny /= d; }
        const pen = reach - d;
        c.x += nx * pen; c.y += ny * pen;
        const [svx, svy] = surfaceVelocity(col, qx, qy);
        const rvx = c.vx - svx, rvy = c.vy - svy;
        const vn = rvx * nx + rvy * ny;
        if (iter === 0) this.contacts.push({ collider: col, nx, ny, speed: -vn });
        if (vn >= 0) continue;
        const e = -vn > 0.6 ? col.restitution : 0;
        const jn = -(1 + e) * vn; // per unit mass
        c.vx += nx * jn; c.vy += ny * jn;
        if (iter === 0 && this.onContact) this.onContact(col, -vn);
        // Coulomb friction with rolling (solid sphere)
        const tx = -ny, ty = nx;
        const spinVt = -c.omega * c.r; // surface speed of the ball at the contact, along +t
        const vt = (rvx * tx + rvy * ty) + spinVt;
        let jt = -vt / 3.5; // effective mass for a solid sphere: 1/m + r^2/I = 3.5/m
        const maxJt = col.friction * jn;
        if (jt > maxJt) jt = maxJt; else if (jt < -maxJt) jt = -maxJt;
        c.vx += tx * jt; c.vy += ty * jt;
        c.omega += -c.r * jt * c.mass / c.inertia;
      }
    }
    this.time += dt;
  }
}
