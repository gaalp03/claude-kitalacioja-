// What makes a handed-over house a home: lit windows, smoke from the chimney and a resident by the
// front door who waves back at a horn and slips inside when a machine comes close.
import * as THREE from 'three';
import { buildPerson } from './person.js';
import { mats } from '../world/materials.js';
import { bake } from '../world/geo.js';
import { damp, dampAngle, lerp } from '../core/util.js';

const HORN_RANGE = 32; // m from the machine to the front door
const WAVE_S = 3.2;
const SMOKE = [0.74, 0.73, 0.72];
const SMOKE_RANGE = 130; // m from the camera
const LOOKS = [
  { skin: 0xe2b896, hair: 0x5a3d26, shirtColor: 0xb8433a, trousersColor: 0x3c4a63 },
  { skin: 0x8f5d3e, hair: 0x2a2420, shirtColor: 0xe0b03c, trousersColor: 0x4a4038 },
  { skin: 0xf0caa9, hair: 0x9a9590, shirtColor: 0x3f7f78, trousersColor: 0x6a5f50 },
  { skin: 0xc68f66, hair: 0x3b2a1c, shirtColor: 0xe8e2d2, trousersColor: 0x39506e },
  { skin: 0xa86f4c, hair: 0x2a2420, shirtColor: 0x4f6fa8, trousersColor: 0x40444c },
  { skin: 0xe2b896, hair: 0x8a6a42, shirtColor: 0x7a4f86, trousersColor: 0x4b5262 },
];

// Nobody lives in these: no curtains, and somebody who works there stands in front.
const STAFF = {
  school: { skin: 0xc68f66, hair: 0x3b2a1c, shirtColor: 0x3f7f78, trousersColor: 0x4a4038 },
  fireStation: { skin: 0xe2b896, hair: 0x2a2420, shirtColor: 0x1f2c47, trousersColor: 0x1b2233 },
};
export const isHome = (plot) => !STAFF[plot.def?.design];

// The front door in building coordinates. A house with gates only has none: a pier between two of them will do.
export function frontDoor(plot) {
  for (const { e } of plot.elements) {
    if (e.kind !== 'wall' || e.side !== 'front') continue;
    const o = e.openings.find((op) => op[4] === 'door');
    if (o) return { x: e.pos[0] - e.len / 2 + o[0], w: o[1] };
  }
  const fronts = plot.elements.filter(({ e }) => e.kind === 'wall' && e.side === 'front');
  return { x: fronts.length % 2 ? fronts[0].e.len / 2 : 0, w: 0 }; // an odd number has a gate in the middle
}

// Where the resident waits, in building coordinates: beside the door, off the garden path.
export function doorstep(plot) {
  const door = frontDoor(plot);
  return { x: door.w ? door.x + (door.x < 0 ? -1 : 1) * (door.w / 2 + 0.55) : door.x, z: plot.design.D / 2 + 0.75 };
}

export class Home {
  constructor(game, plot) {
    this.game = game;
    this.plot = plot;
    this.smokeT = 0;
    // one mesh for the body and one for the waving arm
    const g = this.resident = new THREE.Group();
    const person = buildPerson(g, { ...(STAFF[plot.def.design] || LOOKS[plot.index % LOOKS.length]), casual: true });
    this.arm = person.armR;
    this.arm.userData.keep = true;
    person.armL.rotation.z = 0.11;
    bake(g);
    bake(this.arm);
    const step = doorstep(plot);
    this.door = plot.toWorld(frontDoor(plot).x, plot.design.D / 2 - 0.25);
    this.spot = plot.toWorld(step.x, step.z);
    this.out = 1; // 1 = at the spot, 0 = indoors
    this.waveT = this.raise = 0;
    this.time = plot.index * 1.7;
    g.rotation.y = plot.yaw;
    g.visible = false;
    plot.group.add(g);
  }

  // The keys are handed over: lights on in a home, and the resident steps out.
  arrive() {
    const M = mats();
    if (isHome(this.plot)) this.plot.house.traverse((o) => { if (o.material === M.windowGlass) o.material = M.windowLit; });
    this.pose();
  }

  // The horn of the machine at `pos`: anyone outside and near enough waves back.
  hearHorn(pos) {
    if (this.out < 1 || Math.hypot(pos.x - this.spot.x, pos.z - this.spot.z) > HORN_RANGE) return false;
    this.waveT = WAVE_S;
    this.waveAt = pos;
    return true;
  }

  // Nobody stands in a machine's way: no collider, and indoors before it gets there.
  crowded() {
    const g = this.game, s = this.spot;
    for (const v of g.vehicles) if (Math.hypot(v.pos.x - s.x, v.pos.z - s.z) < v.boundR + 1.6) return true;
    const d = g.delivery;
    return !!d && d.root.visible && Math.hypot(d.pos.x - s.x, d.pos.z - s.z) < 7;
  }

  update(dt) {
    this.time += dt;
    this.updateSmoke(dt);
    const inside = this.crowded();
    if (inside) this.waveT = 0;
    else this.waveT = Math.max(0, this.waveT - dt);
    this.out = Math.min(1, Math.max(0, this.out + (inside ? -dt : dt) / 0.7));
    this.raise = damp(this.raise, this.waveT > 0 ? 1 : 0, 9, dt);
    let face = this.plot.yaw;
    const s = this.spot, d = this.door;
    if (this.out < 1) face = inside ? Math.atan2(d.x - s.x, d.z - s.z) : Math.atan2(s.x - d.x, s.z - d.z);
    else if (this.waveT > 0) face = Math.atan2(this.waveAt.x - s.x, this.waveAt.z - s.z);
    this.resident.rotation.y = dampAngle(this.resident.rotation.y, face, this.out < 1 ? 14 : 5, dt);
    this.pose();
  }

  pose() {
    const r = this.resident, o = this.out;
    r.visible = o > 0;
    if (!r.visible) return;
    const x = lerp(this.door.x, this.spot.x, o), z = lerp(this.door.z, this.spot.z, o);
    // quick little steps on the way in and out
    const hop = o < 1 ? Math.abs(Math.sin(o * Math.PI * 3)) * 0.06 : 0;
    r.position.set(x, this.game.world.terrain.heightAt(x, z) + hop, z);
    r.rotation.z = Math.sin(this.time * 1.1) * 0.012;
    this.arm.rotation.z = lerp(-0.11, -2.5 + Math.sin(this.time * 9) * 0.36, this.raise);
  }

  updateSmoke(dt) {
    const c = this.plot.chimney, g = this.game;
    if (!c || g.settings.quality === 'low') return;
    this.smokeT -= dt;
    if (this.smokeT > 0) return;
    this.smokeT = 0.3;
    // the pool is shared: dust from the work goes first
    if (g.dirt.dustCount > 140) return;
    const cam = g.camera.position;
    if (Math.hypot(cam.x - c.x, cam.z - c.z) > SMOKE_RANGE) return;
    g.dirt.puff(c.x, c.y, c.z, 1, 0.8, SMOKE, 0.6, 0.8, false, 2);
  }
}
