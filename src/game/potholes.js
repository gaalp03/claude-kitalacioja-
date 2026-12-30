// Potholes: a small job on the side for the concrete that is left in the drum after a slab. From the third
// plot on every contract opens one spot with three holes beside the mixer's usual way. Nobody has to fill
// them, and they are gone at the handover.
import * as THREE from 'three';
import { mats } from '../world/materials.js';
import { box, bake, mesh, tint } from '../world/geo.js';
import { cone } from '../world/props.js';
import { loosen } from '../world/loose.js';
import { approach, formatMoney, makeRng } from '../core/util.js';
import { t, tk } from '../core/i18n.js';

export const HOLE_VOL = 0.4; // m³
export const HOLE_PAY = 400, HOLES_BONUS = 600; // for each, and on top for all three
export const HOLE_R = 0.8; // m
const FIRST = 2; // index of the first plot with holes
const RIM = 0.15; // m around a hole that still runs into it
const LOW = 0.05; // m³ in the drum that are worth no detour
const SLACK = 0.01; // m³
export const SLOW = 3; // m/s
const NEAR_M = 14; // m: whoever is this close and slow is busy with the holes
const FILL_S = 0.7, DRY_S = 9; // s
const LIFT = 0.075; // m above the ground: roads and their lines lie at up to 0.05

// All of them end more than 11 m (a mixer with its chute out) short of the lane the flatbed takes.
export const SPOTS = {
  plant: { holes: [[59.4, 23.2], [60.6, 20.9], [60, 18.4]], cones: [[60.9, 25.4], [60.8, 16.2]], sign: [62.6, 15.4] },
  birch: { holes: [[-49.2, -24.8], [-48, -22.5], [-48.6, -20]], cones: [[-47.6, -27], [-47.7, -17.8]], sign: [-46, -17] },
  depot: { holes: [[-59.4, 23.2], [-60.4, 20.9], [-59.9, 18.4]], cones: [[-60.7, 25.4], [-60.6, 16.2]], sign: [-62.3, 15.4] },
};
// The deliveries for the last plot come through Birch Lane.
export function spotFor(index, cycle = 0) {
  if (index < FIRST) return null;
  const list = index === 5 ? ['depot', 'plant'] : ['plant', 'birch', 'depot'];
  return list[(index - FIRST + cycle) % list.length];
}

export class Potholes {
  constructor(jobs) {
    this.jobs = jobs;
    this.plot = null; // whose contract they belong to
    this.spot = '';
    this.holes = []; // { x, z, y, fill, shown, dry }
    this.art = null;
    this.shownFor = null;
  }

  get open() {
    for (const h of this.holes) if (h.fill < HOLE_VOL) return true;
    return false;
  }

  begin(plot, fills = []) {
    const J = this.jobs, g = J.game;
    this.plot = plot;
    this.spot = spotFor(plot?.index ?? 0, J.cycle || 0) || '';
    this.holes = this.spot ? SPOTS[this.spot].holes.map(([x, z], i) => {
      const v = fills[i], fill = v > 0 && v <= HOLE_VOL ? v : 0;
      return { x, z, y: g.world?.terrain?.heightAt?.(x, z) || 0, fill, shown: fill, dry: fill === HOLE_VOL ? DRY_S : 0 };
    }) : [];
    if (this.spot) g.dirt?.receivers?.add(this);
    else g.dirt?.receivers?.delete(this);
    this.art?.clear();
    this.shownFor = null;
  }

  update(dt) {
    const J = this.jobs, g = J.game, plot = J.plot?.state === 'locked' ? null : J.plot;
    if (plot !== this.plot) this.begin(plot);
    if (!this.spot) return;
    if (this.shownFor !== plot) {
      if (!g.scene || g.partyStarts?.()) return; // the handover's first moments have enough to do
      this.shownFor = plot;
      this.prepare().show(SPOTS[this.spot], this.holes, this.open);
    }
    let changed = false;
    for (const h of this.holes) {
      const shown = approach(h.shown, h.fill, HOLE_VOL / FILL_S * dt), dry = h.fill === HOLE_VOL ? Math.min(DRY_S, h.dry + dt) : 0;
      changed ||= shown !== h.shown || dry !== h.dry;
      h.shown = shown;
      h.dry = dry;
    }
    if (changed) this.art.draw(this.holes);
  }

  // The meshes, made behind the loading screen.
  prepare() {
    return this.art ||= new PotholeArt(this.jobs.game);
  }

  // What one hole pays in this valley.
  offer() {
    return formatMoney(Math.round(HOLE_PAY * this.jobs.payMultiplier()));
  }

  // The hole concrete at p.x, p.z runs into, once it is down.
  at(p) {
    for (const h of this.holes) if ((p.x - h.x) ** 2 + (p.z - h.z) ** 2 < (HOLE_R + RIM) ** 2) return p.y <= h.y + 0.1 ? h : null;
    return null;
  }

  // A full hole takes the last splash as well: neither paid nor wasted.
  catchPacket(p) {
    const h = p.mat === 'concrete' ? this.at(p) : null;
    if (!h) return false;
    const J = this.jobs, g = J.game;
    if (h.fill === HOLE_VOL) return true;
    J.haul?.onHole(p.vol);
    h.fill += p.vol;
    if (h.fill >= HOLE_VOL - SLACK) this.filled(h);
    g.save?.mark();
    return true;
  }

  filled(h) {
    const J = this.jobs, g = J.game, at = { x: h.x, y: h.y + 1.2, z: h.z };
    h.fill = HOLE_VOL; // before the payment marks the save: it can never pay again
    const n = this.holes.filter((o) => o.fill === HOLE_VOL).length;
    J.pay(HOLE_PAY, t('Pothole filled ({a} / {b})', { a: n, b: this.holes.length }), at);
    g.dirt?.puff?.(h.x, h.y + 0.1, h.z, 5, 1.1, [0.62, 0.62, 0.6], 0.3, 0.4);
    if (this.open) {
      g.audio?.play('placed', { volume: 0.8 });
      return;
    }
    J.pay(HOLES_BONUS, t('All potholes filled!'));
    g.audio?.play('stageDone', { volume: 0.8 });
    this.art?.tidy();
  }

  // The hole still open at this landing point is about to be full, with all that is on its way down.
  enough(hole, airborne) {
    return !!hole && hole.fill + airborne >= HOLE_VOL;
  }

  // Is this an open hole's surroundings?
  near(x, z, m) {
    for (const h of this.holes) if (h.fill < HOLE_VOL && (x - h.x) ** 2 + (z - h.z) ** 2 < m * m) return true;
    return false;
  }

  // Standing or shunting at the holes with concrete aboard.
  busy(v) {
    return v.load > 0 && Math.abs(v.speed) < SLOW && this.near(v.pos.x, v.pos.z, NEAR_M);
  }

  // Where a mixer with concrete to spare should go: the first open hole.
  target(mixer) {
    if (!(mixer.load > LOW)) return null;
    const h = this.holes.find((o) => o.fill < HOLE_VOL);
    // (from close by the prompt and the landing mark take over)
    return h ? { x: h.x, z: h.z, label: tk('Potholes'), there: this.busy(mixer) } : null;
  }

  serialize() {
    return this.holes.some((h) => h.fill > 0) ? this.holes.map((h) => (h.fill === HOLE_VOL ? HOLE_VOL : Math.floor(h.fill * 1e4) / 1e4)) : undefined;
  }

  // Older saves have none of this: their contract gets three open holes.
  restore(fills) {
    this.begin(this.jobs.plot?.state === 'locked' ? null : this.jobs.plot, Array.isArray(fills) ? fills : []);
  }
}

// ---------- what it looks like ----------
const GRID = 6; // cells across a hole, so it follows the ground

// Left: a hole with a broken edge. Right: a smooth patch of concrete.
function holeTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d'), rng = makeRng(31);
  const blob = (x, y, r, rough, seed) => {
    ctx.beginPath();
    for (let i = 0; i <= 40; i++) {
      const a = i / 40 * Math.PI * 2, k = r * (1 + rough * (Math.sin(a * 3 + seed) * 0.5 + Math.sin(a * 7 + seed * 2) * 0.3 + Math.sin(a * 13 + seed * 5) * 0.2));
      ctx.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k);
    }
    ctx.closePath();
  };
  // cracks run out into the road
  ctx.strokeStyle = 'rgba(18,16,14,.75)';
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2 + rng() * 0.4;
    ctx.lineWidth = 2 + rng() * 2.5;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 80, 128 + Math.sin(a) * 80);
    ctx.lineTo(128 + Math.cos(a + 0.12) * 102, 128 + Math.sin(a + 0.12) * 102);
    ctx.lineTo(128 + Math.cos(a - 0.03) * 122, 128 + Math.sin(a - 0.03) * 122);
    ctx.stroke();
  }
  // the broken edge, light where the sun reaches the far wall
  ctx.fillStyle = '#b3a898'; blob(128, 130, 103, 0.09, 1); ctx.fill();
  ctx.fillStyle = '#4a4138'; blob(128, 126, 96, 0.09, 1); ctx.fill();
  const deep = ctx.createRadialGradient(128, 112, 8, 128, 122, 92);
  deep.addColorStop(0, '#0d0b0a');
  deep.addColorStop(0.7, '#1b1613');
  deep.addColorStop(1, '#3a3028');
  ctx.fillStyle = deep; blob(128, 121, 88, 0.1, 1.2); ctx.fill();
  for (let i = 0; i < 46; i++) { // rubble at the bottom and around it
    const a = rng() * Math.PI * 2, r = i < 26 ? rng() * 74 : 100 + rng() * 18, v = Math.round((i < 26 ? 52 : 120) + rng() * 40);
    ctx.fillStyle = `rgb(${v},${v - 6},${v - 14})`;
    ctx.beginPath();
    ctx.arc(128 + Math.cos(a) * r, 126 + Math.sin(a) * r, 1.5 + rng() * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#c9c8c2'; blob(384, 128, 108, 0.07, 1); ctx.fill();
  ctx.strokeStyle = 'rgba(90,90,86,.5)';
  ctx.lineWidth = 4;
  ctx.stroke();
  for (let i = 0; i < 60; i++) {
    const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * 96, v = 168 + rng() * 50;
    ctx.fillStyle = `rgba(${v},${v},${v - 6},.35)`;
    ctx.beginPath();
    ctx.arc(384 + Math.cos(a) * r, 128 + Math.sin(a) * r, 3 + rng() * 9, 0, Math.PI * 2);
    ctx.fill();
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

// A yellow diamond with two bumps on a post.
function warningSign(parent, x, y, z, yaw) {
  const M = mats(), g = new THREE.Group();
  box(0.09, 1.5, 0.09, M.steelDark, g, 0, 0.75);
  const plate = (r, depth, m) => {
    const d = new THREE.CylinderGeometry(r, r, depth, 4);
    d.rotateX(Math.PI / 2);
    mesh(d, m, g, 0, 1.55);
  };
  plate(0.64, 0.05, M.black);
  plate(0.56, 0.07, M.paintYellow);
  for (const side of [-0.036, 0.036]) for (const dx of [-0.14, 0.14]) {
    const bump = new THREE.CircleGeometry(0.15, 10, 0, Math.PI);
    if (side < 0) bump.rotateY(Math.PI);
    mesh(bump, M.black, g, dx, 1.48, side * 1.1, false);
  }
  for (const side of [-0.036, 0.036]) box(0.6, 0.06, 0.012, M.black, g, 0, 1.46, side).castShadow = false;
  g.position.set(x, y, z);
  g.rotation.y = yaw;
  parent.add(g);
  return g;
}

// All holes and patches are one mesh, cones and sign another one.
class PotholeArt {
  constructor(game) {
    this.game = game;
    const n = (GRID + 1) ** 2, count = 6 * n, idx = [], uv = new Float32Array(count * 2);
    this.n = n;
    for (let q = 0; q < 6; q++) { // three holes, then three patches on top of them
      for (let j = 0, k = q * n; j <= GRID; j++) for (let i = 0; i <= GRID; i++, k++) {
        uv[k * 2] = (i / GRID + (q < 3 ? 0 : 1)) / 2;
        uv[k * 2 + 1] = 1 - j / GRID;
        if (i < GRID && j < GRID) idx.push(k, k + GRID + 1, k + 1, k + 1, k + GRID + 1, k + GRID + 2);
      }
    }
    const geo = this.geo = new THREE.BufferGeometry(), up = new Float32Array(count * 3);
    for (let i = 1; i < up.length; i += 3) up[i] = 1;
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(up, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
    geo.setIndex(idx);
    this.mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      map: holeTexture(), vertexColors: true, transparent: true, roughness: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    }));
    this.mesh.receiveShadow = true;
    this.mesh.visible = false;
    game.scene.add(this.mesh);
    this.stores = null;
    this.pieces = [];
  }

  show(spot, holes, open) {
    const T = this.game.world.terrain;
    this.draw(holes);
    this.geo.computeBoundingSphere();
    this.mesh.visible = true;
    if (!open) return;
    const g = new THREE.Group(), loose = this.game.world.loose;
    this.pieces = spot.cones.map(([x, z]) => loosen(cone(g, x, T.heightAt(x, z), z), 'cone'));
    const [x, z] = spot.sign;
    this.pieces.push(loosen(warningSign(g, x, T.heightAt(x, z), z, x > 0 ? -0.35 : 0.35), 'sign'));
    this.stores = bake(tint(g, mats().tinted, []));
    loose?.push(...this.pieces);
    this.game.scene.add(this.stores);
  }

  draw(holes) {
    const { position: P, color: C } = this.geo.attributes, T = this.game.world.terrain, size = HOLE_R * 1.22;
    for (let q = 0; q < 6; q++) {
      const h = holes[q % 3], patch = q > 2, share = h.shown / HOLE_VOL;
      // it spreads from the middle, and the last bit covers the broken edge too
      const r = patch ? size * Math.sqrt(share) * 1.04 : size, tone = patch ? 0.6 + 0.4 * Math.min(1, h.dry / DRY_S) : 1;
      for (let j = 0, k = q * this.n; j <= GRID; j++) for (let i = 0; i <= GRID; i++, k++) {
        const x = h.x + (i / GRID * 2 - 1) * r, z = h.z + (j / GRID * 2 - 1) * r;
        P.setXYZ(k, x, T.heightAt(x, z) + LIFT + (patch ? 0.01 : 0), z);
        C.setXYZ(k, tone, tone, tone);
      }
    }
    P.needsUpdate = C.needsUpdate = true;
  }

  // Everything is filled: cones and sign are packed up.
  tidy() {
    if (!this.stores) return;
    const { game: g, pieces } = this, loose = g.world.loose;
    for (const p of pieces) {
      const i = loose ? loose.indexOf(p) : -1;
      if (i >= 0) loose.splice(i, 1);
      g.dirt?.puff?.(p.pos.x, p.pos.y, p.pos.z, 3, 0.8);
    }
    this.pieces = [];
    this.stores.removeFromParent();
    this.stores.traverse((o) => o.geometry?.dispose());
    this.stores = null;
  }

  clear() {
    this.tidy();
    this.mesh.visible = false;
  }
}
