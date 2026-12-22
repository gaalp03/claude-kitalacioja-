// Finds: something old lies hidden in every foundation pit (see Jobs.collectFind). The scoop that takes
// a pit past half of its target brings it up, and the Medals menu keeps the collection.
import * as THREE from 'three';
import { mats } from '../world/materials.js';
import { mesh, box, cyl, cylX, cylZ, bake, tint } from '../world/geo.js';
import { clamp, smoothstep } from '../core/util.js';
import { tk } from '../core/i18n.js';

export const FIND_PAY = 400;
export const FINDS_BONUS = 5000; // once, for the whole collection

export const SHOW_S = 1.5; // how long a find is on show
const SIZE = 1.7; // m, the longest side of every find
const RISE = 2.4; // m it climbs
const BESIDE = 2.2; // m it moves out from behind the arm
const TURN = Math.PI * 3;

const ball = (r, mat, parent, x, y, z) => mesh(new THREE.IcosahedronGeometry(r, 1), mat, parent, x, y, z);
// part of a ring in the X/Y plane, `from` and `arc` in radians
function ring(r, tube, mat, parent, x = 0, y = 0, from = 0, arc = Math.PI * 2, steps = 18) {
  const geo = new THREE.TorusGeometry(r, tube, 6, steps, arc);
  geo.rotateZ(from);
  return mesh(geo, mat, parent, x, y);
}
const turned = (points, mat, parent) =>
  mesh(new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 14), mat, parent);

// In the order they turn up: the first six in the first valley, the others in the second.
// The parts' materials only lend their colours, see tint().
export const FINDS = [
  { id: 'bone', title: tk('Dinosaur bone'), build(g, M) {
    cylX(0.09, 1, 8, M.frameWhite, g);
    for (const x of [-0.52, 0.52]) for (const y of [-0.11, 0.11]) ball(0.15, M.frameWhite, g, x, y, 0);
  } },
  { id: 'horseshoe', title: tk('Lucky horseshoe'), build(g, M) {
    ring(0.36, 0.085, M.steel, g, 0, 0, -Math.PI * 0.3, Math.PI * 1.6);
    for (const a of [-0.1, 0.25, 0.75, 1.1]) ball(0.04, M.steelDark, g, Math.cos(a * Math.PI) * 0.36, Math.sin(a * Math.PI) * 0.36, 0.07);
  } },
  { id: 'coin', title: tk('Old coin'), build(g, M) {
    cylZ(0.42, 0.08, 22, M.paintYellow, g);
    ring(0.4, 0.05, M.helmet, g);
    for (const z of [-0.05, 0.05]) box(0.24, 0.24, 0.03, M.helmet, g, 0, 0, z).rotation.z = Math.PI / 4;
  } },
  { id: 'fossil', title: tk('Fossil shell'), build(g, M) {
    // a spiral of ever smaller balls
    for (let i = 0; i < 24; i++) {
      const a = i * 0.5, r = 0.46 * 0.92 ** i;
      ball(0.17 * 0.93 ** i, i % 2 ? M.sand : M.rock, g, Math.cos(a) * r, Math.sin(a) * r, 0);
    }
  } },
  { id: 'key', title: tk('Rusty key'), build(g, M) {
    ring(0.17, 0.05, M.brick, g, 0, 0.42);
    cyl(0.05, 0.05, 0.8, 8, M.brick, g, 0, -0.15);
    box(0.24, 0.08, 0.07, M.brick, g, 0.12, -0.5);
    box(0.17, 0.08, 0.07, M.brick, g, 0.09, -0.33);
  } },
  { id: 'chest', title: tk('Treasure chest'), build(g, M) {
    box(0.9, 0.38, 0.56, M.door, g, 0, 0.19);
    const lid = new THREE.CylinderGeometry(0.28, 0.28, 0.9, 12, 1, false, 0, Math.PI);
    lid.rotateZ(Math.PI / 2);
    mesh(lid, M.door, g, 0, 0.42);
    for (const x of [-0.32, 0.32]) {
      box(0.09, 0.4, 0.6, M.paintYellow, g, x, 0.2);
      const band = new THREE.CylinderGeometry(0.3, 0.3, 0.09, 12, 1, false, 0, Math.PI);
      band.rotateZ(Math.PI / 2);
      mesh(band, M.paintYellow, g, x, 0.42);
    }
    box(0.16, 0.2, 0.06, M.helmet, g, 0, 0.36, 0.3);
  } },
  { id: 'boot', title: tk('Old boot'), build(g, M) {
    cyl(0.18, 0.16, 0.56, 10, M.door, g, -0.12, 0.42);
    cyl(0.2, 0.2, 0.08, 10, M.woodDark, g, -0.12, 0.7);
    box(0.5, 0.2, 0.3, M.door, g, 0.05, 0.14);
    ball(0.17, M.door, g, 0.3, 0.13, 0);
    box(0.74, 0.07, 0.33, M.black, g, 0.09, 0.02);
    for (const y of [0.3, 0.42, 0.54]) box(0.03, 0.03, 0.2, M.sand, g, 0.06, y);
  } },
  { id: 'vase', title: tk('Clay vase'), build(g, M) {
    turned([[0, -0.5], [0.17, -0.5], [0.32, -0.16], [0.33, 0.04], [0.14, 0.3], [0.13, 0.4], [0.22, 0.5], [0.14, 0.48], [0, 0.3]], M.brick, g);
    const band = new THREE.TorusGeometry(0.325, 0.03, 5, 16);
    band.rotateX(Math.PI / 2);
    mesh(band, M.sand, g, 0, -0.04);
    for (const s of [-1, 1]) ring(0.14, 0.035, M.brick, g, s * 0.22, 0.24, s > 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI, 8);
  } },
  { id: 'anchor', title: tk('Old anchor'), build(g, M) {
    ring(0.1, 0.035, M.paintBlue, g, 0, 0.56);
    cyl(0.05, 0.06, 0.95, 8, M.paintBlue, g, 0, 0);
    cylX(0.04, 0.5, 8, M.paintBlue, g, 0, 0.32);
    ring(0.42, 0.055, M.paintBlue, g, 0, -0.06, Math.PI * 1.1, Math.PI * 0.8);
    for (const s of [-1, 1]) {
      const tip = mesh(new THREE.ConeGeometry(0.12, 0.24, 4), M.paintBlue, g, s * 0.42, -0.14);
      tip.rotation.z = s * 0.25;
    }
  } },
  { id: 'bell', title: tk('Bronze bell'), build(g, M) {
    turned([[0, 0.42], [0.15, 0.4], [0.24, 0.3], [0.27, 0.12], [0.29, -0.12], [0.35, -0.26], [0.45, -0.36], [0.38, -0.36], [0, 0.2]], M.rimYellow, g);
    ring(0.09, 0.035, M.rimYellow, g, 0, 0.48);
    ball(0.09, M.steelDark, g, 0, -0.38, 0);
  } },
  { id: 'crystal', title: tk('Blue crystal'), build(g, M) {
    for (const [x, z, h, r, lean] of [[0, 0, 0.8, 0.17, 0], [-0.2, 0.05, 0.5, 0.12, 0.4], [0.2, 0.06, 0.56, 0.12, -0.35], [0.03, -0.18, 0.44, 0.1, 0.1]]) {
      const shard = new THREE.Group();
      shard.position.set(x, 0, z);
      shard.rotation.z = lean;
      g.add(shard);
      cyl(r, r * 0.8, h, 6, M.ghost, shard, 0, h / 2);
      cyl(0, r, r * 1.6, 6, M.ghost, shard, 0, h + r * 0.8);
    }
    for (const [x, z] of [[-0.2, 0.1], [0.2, 0.08], [0, -0.16], [0.02, 0.18]]) ball(0.18, M.rock, g, x, 0, z);
  } },
  { id: 'crown', title: tk('Golden crown'), build(g, M) {
    const r = 0.38;
    mesh(new THREE.CylinderGeometry(r, r, 0.24, 16), M.paintYellow, g);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, x = Math.sin(a) * (r - 0.03), z = Math.cos(a) * (r - 0.03);
      cyl(0, 0.13, 0.34, 4, M.paintYellow, g, x, 0.27, z);
      ball(0.05, M.helmet, g, x, 0.46, z);
      ball(0.055, i % 2 ? M.paintRed : M.paintBlue, g, Math.sin(a) * r, 0, Math.cos(a) * r);
    }
  } },
];

// One mesh of a find, centred and at the common size.
export function buildFind(find) {
  const M = mats(), g = new THREE.Group();
  find.build(g, M);
  const { geometry } = bake(tint(g, M.tinted, [])).children.at(-1); // behind the emptied groups
  geometry.center();
  const { min, max } = geometry.boundingBox;
  const k = SIZE / Math.max(max.x - min.x, max.y - min.y, max.z - min.z);
  return geometry.scale(k, k, k);
}

// The find that was just dug up: rises from the bucket, turns and is gone. One mesh without a shadow,
// so a single draw call while it shows.
export class FindShow {
  constructor(game) {
    this.game = game;
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), mats().tinted);
    this.mesh.visible = false;
    this.mesh.frustumCulled = false; // it shows right in front of the player
    this.find = null;
    this.t = SHOW_S;
    this.from = new THREE.Vector3();
    this.to = new THREE.Vector3();
    game.scene.add(this.mesh);
  }

  // Build the model ahead of time: the scoop itself has enough to do.
  prepare(find) {
    if (find === this.find || this.mesh.visible) return;
    this.find = find;
    this.mesh.geometry.dispose();
    this.mesh.geometry = buildFind(find);
  }

  // Returns where it comes to rest: beside the arm, on the side the bucket does not swing to.
  show(find, at) {
    const { excavator: ex, truck } = this.game;
    this.mesh.visible = false;
    this.prepare(find);
    this.from.copy(at);
    const dx = at.x - ex.pos.x, dz = at.z - ex.pos.z, l = Math.hypot(dx, dz) || 1;
    const side = (truck.pos.z - ex.pos.z) * dx - (truck.pos.x - ex.pos.x) * dz > 0 ? -BESIDE : BESIDE;
    this.to.set(at.x - dz / l * side, at.y + RISE, at.z + dx / l * side);
    this.t = 0;
    this.mesh.visible = true;
    this.pose();
    this.game.dirt.goldSparks({ pos: this.mesh.position, yaw: 0, built: { half: [0.35, 0.35], top: 0.5 } }, 4);
    return this.to;
  }

  pose() {
    const { mesh: m, t } = this;
    m.position.lerpVectors(this.from, this.to, 1 - (1 - clamp(t / 0.6, 0, 1)) ** 3);
    m.rotation.y = TURN * t / SHOW_S;
    m.scale.setScalar(Math.max(0.01, (0.3 + 0.7 * smoothstep(0, 0.25, t)) * (1 - smoothstep(SHOW_S - 0.2, SHOW_S, t))));
  }

  update(dt) {
    if (!this.mesh.visible) return;
    this.t += dt;
    if (this.t >= SHOW_S) {
      this.mesh.visible = false;
      return;
    }
    this.pose();
  }
}
