import { t, tk } from '../core/i18n.js';
import { dustColor } from './dirt.js';
import { disposeTree } from '../world/dispose.js';
// One building plot: the pit to dig, the slab to pour, the prefab elements to lift, the finished house.
import * as THREE from 'three';
import { DESIGNS, WALL_H, FLOOR_T } from './designs.js';
import { buildElement } from './elements.js';
import { mats, wear, forgetSurface } from '../world/materials.js';
import { box, cyl, mesh, bake, tint, surfaceUV } from '../world/geo.js';
import { MAT } from '../world/terrain.js';
import { elementSolid } from '../world/sightline.js';
import { clamp, makeRng, angleDiff } from '../core/util.js';
import * as P from '../world/props.js';
import { lotHalf } from '../world/world.js';
import { Home, frontDoor } from './home.js';
import { CLEARED } from './parking.js';
import { EXTRAS, buildExtras, extraSpots, terraceArea } from './extras.js';
import { houseColor, paintHouse } from './house-colors.js';

export const PHASE_TITLES = {
  dig: 'Dig the foundation pit',
  pour: 'Pour the foundation slab',
  cure: 'Slab curing',
  finish: 'Finishing touches',
  done: 'Complete',
};

const SLAB_GAP = 0.6; // m between the edge of the lot and a slab that waits beside the walls
export const SLOT_R = 0.7; // m, an element this close to its slot can be set

// Where the hook holds an element that stands at `at` ({ x, y, z } with its yaw). Roof halves hang from
// lugs in the middle of their slope, not above their origin.
export function lugAt(el, at = el.pos, yaw = at.yaw ?? el.yaw) {
  const l = el.built.lift, c = Math.cos(yaw), s = Math.sin(yaw);
  return { x: at.x + l.x * c + l.z * s, y: at.y + l.y, z: at.z - l.x * s + l.z * c };
}

export class Plot {
  constructor(game, def, index) {
    this.game = game;
    this.def = def;
    this.index = index;
    this.id = def.id;
    this.design = DESIGNS[def.design];
    this.state = 'locked';
    this.phaseIndex = -1; // index into design phases while placing elements
    this.phases = this.design.phases();
    const T = game.world.terrain;
    this.lotLevel = T.h0[T.idx(Math.round(T.gi(def.x)), Math.round(T.gi(def.z)))];
    this.pitDepth = this.design.pitDepth;
    this.slabTop = this.lotLevel + 0.15;
    this.yaw = def.yaw;
    this.cos = Math.cos(def.yaw);
    this.sin = Math.sin(def.yaw);
    const rot = Math.abs(this.sin) > 0.7;
    const W = this.design.W, D = this.design.D;
    this.pit = { hx: (rot ? D : W) / 2, hz: (rot ? W : D) / 2 };
    this.lot = lotHalf(def);
    this.pitVolume = W * D * this.pitDepth;
    this.spoilTarget = Math.round(this.pitVolume * (this.design.spoilFactor || 0.5));
    this.digTarget = this.design.digTarget || 0.9; // share of the pit that must be dug out
    if (def.maxDigVolume) this.digTarget = Math.min(this.digTarget, def.maxDigVolume / this.pitVolume);
    this.spoil = 0;
    this.dug = 0;
    this.poured = 0;
    this.pourTarget = this.design.concrete;
    this.wasted = 0;
    this.group = new THREE.Group();
    game.scene.add(this.group);
    this.elements = [];
    this.placedSupports = [];
    this.building = { x: def.x, z: def.z, r: Math.hypot(this.design.W, this.design.D) / 2 + 1, solids: [] }; // what stands so far, for the chase camera
    this.cureTimer = 0;
    this.finishTimer = 0;
    this._tmp = new THREE.Vector3();
    this.time = 0; // s played from the first soil dug to the handover; null: begun before builds were timed
    this.pitStage = 0; // PIT_STAGES reached, including those passed before staged payments
    this.stagesPaid = 0; // how many of them were paid
    this.found = false; // the find in this pit was dug up
    this.heapTold = false; // the player knows that the crew clears the heaps
    this.extras = 0; // steps of EXTRAS bought for the finished house
    this.extrasUp = 0; // and those that stand there: the last ones wait for the shop to close (see HqShow)
    this.extraParts = null;
    this.color = null; // id in HOUSE_COLORS that is paid for, null: as built
    this.colorUp = null; // and the one on the walls, which waits for the shop as well
    this.paint = null; // { wall, roof }: this house's own materials while it is painted
  }

  // building coordinates -> world
  toWorld(lx, lz) {
    return { x: this.def.x + lx * this.cos + lz * this.sin, z: this.def.z - lx * this.sin + lz * this.cos };
  }
  toLocal(wx, wz) {
    const dx = wx - this.def.x, dz = wz - this.def.z;
    return { x: dx * this.cos - dz * this.sin, z: dx * this.sin + dz * this.cos };
  }
  inPit(x, z, m = 0) {
    return Math.abs(x - this.def.x) <= this.pit.hx + m && Math.abs(z - this.def.z) <= this.pit.hz + m;
  }
  inLot(x, z, m = 0) {
    return Math.abs(x - this.def.x) <= this.lot.hx + m && Math.abs(z - this.def.z) <= this.lot.hz + m;
  }
  // On the lot or between it and the road, where the driveway is and the crane parks?
  inYard(x, z, m = 0) {
    const { def, lot } = this, { access } = def;
    return x >= Math.min(def.x - lot.hx, access.x) - m && x <= Math.max(def.x + lot.hx, access.x) + m &&
      z >= Math.min(def.z - lot.hz, access.z) - m && z <= Math.max(def.z + lot.hz, access.z) + m;
  }

  // ---------- dig phase ----------
  measurePit() {
    const T = this.game.world.terrain;
    let sum = 0, n = 0;
    const d = this.pitDepth;
    T.forRect(this.def.x - this.pit.hx, this.def.z - this.pit.hz, this.def.x + this.pit.hx, this.def.z + this.pit.hz, (k) => {
      sum += clamp((T.h0[k] - T.h[k]) / d, 0, 1);
      n++;
    });
    // the shape of the hole, or the volume already taken out of it, whichever is further along
    this.dug = Math.max(n ? sum / n : 0, Math.min(1, (this.dugVol || 0) / this.pitVolume));
    return this.dug;
  }

  setOverlay(on) {
    const u = this.game.world.terrainMaterial.userData;
    if (on) {
      u.uPit.value.set(this.def.x - this.pit.hx, this.def.z - this.pit.hz, this.def.x + this.pit.hx, this.def.z + this.pit.hz);
      u.uPitY.value = this.lotLevel - this.pitDepth;
      u.uPitOn.value = 1;
    } else u.uPitOn.value = 0;
  }

  startDig() {
    this.state = 'dig';
    this.setOverlay(true);
    const g = this.strings = this.preparedLines ?? this.buildStringLines();
    this.preparedLines = null;
    this.upload(g, () => { if (this.strings === g) this.group.add(g); });
  }

  buildStringLines() {
    // batter boards and string lines around the pit
    const M = mats();
    const T = this.game.world.terrain;
    const g = new THREE.Group();
    const m = 1.6;
    const hx = this.pit.hx, hz = this.pit.hz, x = this.def.x, z = this.def.z;
    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [sx, sz] of corners) {
      for (const along of ['x', 'z']) {
        const b = P.batterBoard();
        const bx = x + sx * (hx + (along === 'x' ? 0 : m)), bz = z + sz * (hz + (along === 'z' ? 0 : m));
        b.position.set(bx, T.h0[T.idx(Math.round(T.gi(bx)), Math.round(T.gi(bz)))], bz);
        b.rotation.y = along === 'x' ? 0 : Math.PI / 2;
        g.add(b);
      }
    }
    const y = this.lotLevel + 0.86;
    const seg = (x0, z0, x1, z1) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.018, len), M.stringLine);
      l.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
      l.rotation.y = Math.atan2(x1 - x0, z1 - z0);
      g.add(l);
    };
    seg(x - hx - m, z - hz, x + hx + m, z - hz);
    seg(x - hx - m, z + hz, x + hx + m, z + hz);
    seg(x - hx, z - hz - m, x - hx, z + hz + m);
    seg(x + hx, z - hz - m, x + hx, z + hz + m);
    return bake(g);
  }

  // Let the GPU have new meshes bit by bit before they show; at once while a save is restored.
  upload(root, done) {
    const { uploads } = this.game;
    if (uploads) uploads.add(root, done);
    else done?.();
  }

  // ---------- pour phase ----------
  startPour() {
    this.state = 'pour';
    this.setOverlay(false);
    if (this.strings) {
      disposeTree(this.strings, { geometryOnly: true });
      this.strings = null;
    }
    const T = this.game.world.terrain;
    const floorY = this.lotLevel - this.pitDepth;
    // the crew grades the pit floor flat and dumps the leftover in the corner
    const x0 = this.def.x - this.pit.hx, x1 = this.def.x + this.pit.hx, z0 = this.def.z - this.pit.hz, z1 = this.def.z + this.pit.hz;
    T.levelRect(x0 - 0.01, z0 - 0.01, x1 + 0.01, z1 + 0.01, (k) => {
      T.h[k] = floorY;
      T.mat[k] = MAT.GRAVEL;
    });
    // ...and clears the spoil heaps left around the pit, so the mixer and the crane can get in
    const lx = this.lot.hx + CLEARED, lz = this.lot.hz + CLEARED;
    T.levelRect(this.def.x - lx, this.def.z - lz, this.def.x + lx, this.def.z + lz, (k, wx, wz) => {
      if (this.inPit(wx, wz, 0.3)) return;
      if (T.h[k] > T.h0[k] + 0.04) {
        T.h[k] = T.h0[k];
        T.mat[k] = T.mat0[k];
      }
    });
    this.floorY = floorY;
    // formwork + rebar
    const M = mats();
    const g = new THREE.Group();
    const hx = this.pit.hx, hz = this.pit.hz, H = this.slabTop - floorY + 0.12;
    const board = (w, d, px, pz) => box(w, H, d, M.plywood, g, px, floorY + H / 2, pz);
    board(hx * 2 + 0.1, 0.05, this.def.x, this.def.z - hz - 0.025);
    board(hx * 2 + 0.1, 0.05, this.def.x, this.def.z + hz + 0.025);
    board(0.05, hz * 2, this.def.x - hx - 0.025, this.def.z);
    board(0.05, hz * 2, this.def.x + hx + 0.025, this.def.z);
    for (let i = -hx; i <= hx + 0.01; i += 1.5) {
      for (const s of [-1, 1]) box(0.06, H + 0.2, 0.06, M.wood, g, this.def.x + i, floorY + (H + 0.2) / 2, this.def.z + s * (hz + 0.09));
    }
    const rebar = new THREE.Group();
    const ry = floorY + (this.slabTop - floorY) * 0.55;
    for (let i = -hx + 0.25; i < hx; i += 0.4) box(0.025, 0.025, hz * 2 - 0.2, M.rebar, rebar, this.def.x + i, ry, this.def.z).castShadow = false;
    for (let j = -hz + 0.25; j < hz; j += 0.4) box(hx * 2 - 0.2, 0.025, 0.025, M.rebar, rebar, this.def.x, ry + 0.03, this.def.z + j).castShadow = false;
    bake(rebar);
    g.add(rebar);
    bake(g);
    this.group.add(g);
    this.formwork = g;
    // the rising concrete
    const cg = new THREE.BoxGeometry(hx * 2 - 0.02, 1, hz * 2 - 0.02);
    cg.translate(0, 0.5, 0);
    this.concrete = mesh(cg, wear(M.concreteWet.clone()), this.group, this.def.x, floorY, this.def.z);
    // Only the slab owns this copy. Keep preset changes active until handoff or reset.
    this.concrete.material.addEventListener('dispose', forgetSurface);
    this.concrete.scale.y = 0.001;
    this.concrete.visible = false;
    this.game.dirt.receivers.add(this);
  }

  canCatchPacket(p) {
    if (this.state !== 'pour' || p.mat !== 'concrete') return false;
    if (!this.inPit(p.x, p.z, -0.05)) return false;
    return p.y <= this.concreteSurface() + 0.2;
  }

  // Concrete coming down on the finished slab: too much, but not beside the formwork.
  isSurplus(p) {
    if (['locked', 'dig', 'pour'].includes(this.state) || p.mat !== 'concrete') return false;
    return this.inPit(p.x, p.z, -0.05) && p.y <= this.slabTop + 0.2;
  }

  catchPacket(p) {
    if (!this.canCatchPacket(p)) return false;
    const surf = this.concreteSurface();
    this.poured += p.vol;
    const quality = this.game.settings?.quality;
    if (this.concrete && (quality === 'high' || quality === 'medium')) {
      this.ripples ??= new PourRipples(this.concrete, this.pit, quality);
      this.ripples.hit(p.x - this.def.x, p.z - this.def.z);
    }
    this.game.onPoured?.(this, p.vol);
    if (Math.random() < 0.3) this.game.dirt.puff(p.x, surf, p.z, 3, 0.9, dustColor('concrete'), 0.25, 0.2);
    return true;
  }

  concreteSurface() {
    const f = clamp(this.poured / this.pourTarget, 0, 1);
    return this.floorY + (this.slabTop - this.floorY) * f;
  }

  updatePour(dt) {
    const f = clamp(this.poured / this.pourTarget, 0, 1);
    if (this.concrete) {
      this.ripples?.update(dt);
      if (this.state === 'cure') {
        const { concreteWet: wet, concrete: dry } = mats();
        const material = this.concrete.material;
        const t = clamp(this.cureTimer / 2.5, 0, 1);
        material.color.lerpColors(wet.color, dry.color, t);
        material.roughness = THREE.MathUtils.lerp(wet.roughness, dry.roughness, t);
        material.userData.surface.rough = THREE.MathUtils.lerp(
          wet.userData.surface.rough, dry.userData.surface.rough, t);
      }
      this.concrete.visible = f > 0.002;
      this.concrete.scale.y = Math.max(0.001, (this.slabTop - this.floorY) * f);
    }
  }

  clearRipples() {
    if (!this.ripples) return;
    disposeTree(this.ripples.mesh);
    this.ripples = null;
  }

  startCure() {
    this.clearRipples();
    this.state = 'cure';
    this.cureTimer = 0;
    this.game.dirt.receivers.delete(this);
  }

  finishSlab() {
    const M = mats();
    if (this.formwork) { disposeTree(this.formwork, { geometryOnly: true }); this.formwork = null; }
    if (this.concrete) {
      if (this.concrete.material !== M.concrete) this.concrete.material.dispose();
      this.concrete.material = M.concrete;
      surfaceUV(this.concrete.geometry, M.concrete.userData.surface);
    }
    // the slab becomes solid ground
    const T = this.game.world.terrain;
    const x0 = this.def.x - this.pit.hx, x1 = this.def.x + this.pit.hx, z0 = this.def.z - this.pit.hz, z1 = this.def.z + this.pit.hz;
    T.levelRect(x0 + 0.01, z0 + 0.01, x1 - 0.01, z1 - 0.01, (k) => {
      T.h[k] = this.slabTop - 0.02;
      T.floor[k] = this.slabTop - 0.02;
      T.hard[k] = 1;
      T.mat[k] = MAT.BASE;
    });
    // backfill a strip around the slab so machines can drive up to it
    T.levelRect(x0 - 1.5, z0 - 1.5, x1 + 1.5, z1 + 1.5, (k, wx, wz) => {
      if (this.inPit(wx, wz, -0.02)) return;
      if (T.h[k] < T.h0[k] - 0.05) T.h[k] = T.h0[k];
    });
    this.slabSupport = { x: this.def.x, z: this.def.z, hx: this.pit.hx, hz: this.pit.hz, yaw: 0, top: this.slabTop };
  }

  // ---------- element phases ----------
  prepareElements(phaseIndex) {
    if (this.shipment?.phaseIndex === phaseIndex) return this.shipment.parts;
    // Only the parts, unknown to the crane and the save: the previous ones may still lie on their timber.
    const parts = [];
    const ph = this.phases[phaseIndex];
    const W = this.design.W;
    const rng = makeRng(this.index * 31 + phaseIndex);
    const bx0 = -(W / 2 + 1.0), bx1 = -(this.def.lotW / 2 - 0.4);
    const wallsN = ph.elements.filter((e) => e.kind === 'wall' || e.kind === 'wall2').length;
    const spacing = Math.min(0.85, (bx0 - bx1 - 0.5) / Math.max(1, wallsN - 1));
    let wi = 0, ri = 0;
    ph.elements.forEach((e) => {
      const built = buildElement(e, this.design);
      const el = { e, built, state: 'laydown', obj: built.group, yaw: 0, pos: new THREE.Vector3(), placedPos: null };
      // slot (target) in world space
      const sw = this.toWorld(e.pos[0], e.pos[2]);
      el.slot = { x: sw.x, z: sw.z, y: this.slabTop + e.pos[1], yaw: this.yaw + e.yaw };
      // laydown spot beside the building, on timber bearers
      const isRoof = e.kind === 'roof' || e.kind === 'floor';
      let ld, along = false;
      if (isRoof && e.roof === 'gable') {
        const side = ri % 2 ? 1 : -1;
        ld = this.toWorld(side * ((bx0 + bx1) / -2 + 0.3), 0);
        el.stack = 0;
        ri++;
      } else if (isRoof) {
        // Slabs are longer than the strip is wide: they lie lengthwise, the way they go up. As far from the
        // house as they can, so that they stay clear of a crane that was parked for the walls, and a little
        // towards the road, where it gets at the heavy ones of the villa.
        const gap = Math.min(SLAB_GAP, ((this.def.lotW - W) / 2 - e.W) / 2);
        const front = Math.min(0.8, (Math.max(W, this.design.D) - e.D) / 2 - 0.13);
        ld = this.toWorld(gap + (e.W - this.def.lotW) / 2, front + (ri % 2) * 0.25 - 0.12);
        el.stack = ri++;
        along = true;
      } else {
        ld = this.toWorld(bx0 - 0.35 - wi * spacing, 0);
        wi++;
      }
      el.pos.set(ld.x, 0, ld.z); // the height comes with the timber
      el.yaw = this.yaw + (along ? 0 : Math.PI / 2) + (rng() - 0.5) * 0.02;
      parts.push(el);
    });
    this.laydownCentre = this.toWorld((bx0 + bx1) / 2, 0);
    this.shipment = { phaseIndex, parts, laid: false };
    return parts;
  }

  // Swap the timber bearers for those of the next parts, once nothing lies on the old ones any more.
  layTimber(phaseIndex) {
    const parts = this.prepareElements(phaseIndex);
    if (this.shipment.laid) return;
    this.shipment.laid = true;
    const M = mats(), T = this.game.world.terrain;
    if (this.laydown) disposeTree(this.laydown, { geometryOnly: true });
    const lay = this.laydown = new THREE.Group();
    this.group.add(lay);
    for (const el of parts) {
      const e = el.e, isRoof = e.kind === 'roof' || e.kind === 'floor';
      const ground = T.heightAt(el.pos.x, el.pos.z);
      el.pos.y = ground + 0.16 + (isRoof ? el.stack * 0.45 + 0.3 : 0);
      el.bearer = { pos: el.pos.clone(), yaw: el.yaw };
      if (isRoof && el.stack > 0) continue; // (gable halves each get their own bearers)
      const slab = isRoof && e.roof !== 'gable', bh = isRoof ? 0.45 : 0.15;
      // a slab lies across two long bearers under its lugs, everything else on two short ones in a line
      const long = slab ? e.W - 0.3 : isRoof ? 2.4 : 0.6;
      const off = slab ? e.D * 0.3 : (isRoof ? e.W : e.len) * 0.3, dir = el.yaw + (slab ? 0 : Math.PI / 2);
      for (const s of [-1, 1]) {
        const b = box(long, bh, 0.16, M.wood, lay, 0, 0, 0);
        b.position.set(el.pos.x + Math.sin(dir) * s * off, ground + bh / 2, el.pos.z + Math.cos(dir) * s * off);
        b.rotation.y = el.yaw;
      }
    }
  }

  startElements(phaseIndex) {
    this.layTimber(phaseIndex);
    const { parts } = this.shipment;
    this.shipment = null;
    this.phaseIndex = phaseIndex;
    this.state = this.phases[phaseIndex].id;
    const M = mats();
    for (const el of parts) {
      el.obj.scale.setScalar(1);
      el.obj.position.copy(el.pos);
      el.obj.rotation.set(0, el.yaw, 0);
      this.group.add(el.obj);
      // ghost at the slot
      const ghost = el.obj.clone(true);
      ghost.traverse((o) => {
        if (o.isMesh) {
          o.material = M.ghost;
          o.castShadow = false;
          o.receiveShadow = false;
        }
      });
      ghost.position.set(el.slot.x, el.slot.y, el.slot.z);
      // all three angles: a clone turned by more than 90 degrees reads (-PI, y, -PI)
      ghost.rotation.set(0, el.slot.yaw, 0);
      ghost.visible = false;
      this.group.add(ghost);
      el.ghost = ghost;
      this.elements.push(el);
      this.addCollider(el);
    }
    const c = this.laydownCentre;
    this.game.dirt.puff(c.x, this.lotLevel + 0.3, c.z, 8, 2.5, [0.6, 0.55, 0.48], 0.4, 0.5);
  }

  // Where the crane should park for a phase ({ x, z, heading }), or null if there is no room.
  setParking(phaseIndex, spot) {
    this.parkingPhase = phaseIndex;
    this.parking = spot && { ...spot, label: tk('Park by the house'), y: this.lotLevel + 4.5 };
  }

  activeElements() {
    const ph = this.phases[this.phaseIndex];
    if (!ph) return [];
    return this.elements.filter((el) => ph.elements.includes(el.e));
  }

  remaining() {
    return this.activeElements().filter((el) => el.state !== 'placed').length;
  }

  // ground height under a point, counting the slab and placed elements
  supportAt(x, z, exclude = null) {
    const T = this.game.world.terrain;
    let h = T.heightAt(x, z);
    // the second half of a gable roof goes down beside the first one, not onto its ridge
    const half = exclude?.e.roof === 'gable' && this.overSlot(exclude);
    for (const s of this.placedSupports) {
      if (s.el === exclude || (half && s.el.e.roof === 'gable')) continue;
      const dx = x - s.x, dz = z - s.z;
      const c = Math.cos(s.yaw), sn = Math.sin(s.yaw);
      const lx = dx * c - dz * sn, lz = dx * sn + dz * c;
      if (Math.abs(lx) <= s.hx && Math.abs(lz) <= s.hz && s.top > h) h = s.top;
    }
    return h;
  }

  // Close enough to its slot and turned the right way, whatever its height? (`aligned` below, without the texts)
  overSlot(el) {
    const s = el.slot;
    if (Math.hypot(el.pos.x - s.x, el.pos.z - s.z) >= SLOT_R) return false;
    const dyaw = Math.abs(angleDiff(el.yaw, s.yaw));
    return dyaw < 0.22 || ((el.e.kind === 'floor' || el.e.roof === 'flat') && Math.PI - dyaw < 0.22);
  }

  // Where would this element settle and does that match its slot?
  checkSlot(el) {
    const s = el.slot;
    const dist = Math.hypot(el.pos.x - s.x, el.pos.z - s.z);
    let dyaw = Math.abs(angleDiff(el.yaw, s.yaw));
    if (el.e.kind === 'floor' || (el.e.roof === 'flat')) dyaw = Math.min(dyaw, Math.abs(Math.PI - dyaw));
    const dy = Math.abs(el.pos.y - s.y);
    const aligned = dist < SLOT_R && dyaw < 0.22;
    const ok = aligned && dy < 0.45;
    const heightHint = aligned && !ok
      ? (el.pos.y > s.y ? t('Lower the load') : t('Raise the load')) : '';
    return { dist, dyaw, dy, aligned, heightHint, ok, perfect: ok && dist < 0.22 && dyaw < 0.07 };
  }

  // machines and people bump into wall panels (in the rack, set down, or standing in place)
  addCollider(el) {
    if (el.e.kind !== 'wall' && el.e.kind !== 'wall2') return;
    this.removeCollider(el);
    const b = el.built;
    el.collider = { box: true, x: el.pos.x, z: el.pos.z, hx: b.half[0], hz: b.half[1] + 0.04, yaw: el.yaw, top: el.pos.y + b.top };
    this.game.world.colliders.push(el.collider);
  }
  removeCollider(el) {
    if (!el.collider) return;
    const list = this.game.world.colliders;
    const i = list.indexOf(el.collider);
    if (i >= 0) list.splice(i, 1);
    el.collider = null;
  }

  place(el, perfect) {
    el.state = 'placed';
    el.pos.set(el.slot.x, el.slot.y, el.slot.z);
    el.yaw = el.slot.yaw;
    el.obj.position.copy(el.pos);
    el.obj.rotation.y = el.yaw;
    el.ghost.visible = false;
    el.perfect = perfect;
    const b = el.built;
    this.placedSupports.push({ el, x: el.slot.x, z: el.slot.z, hx: b.half[0], hz: b.half[1], yaw: el.slot.yaw, top: el.slot.y + b.top });
    this.building.solids.push(elementSolid(el.e, el.slot));
    this.addCollider(el);
  }

  // ---------- finishing ----------
  // The door is known once the final delivery is on site. Build the resident while
  // the crane is working, keeping the model hidden until the keys change hands.
  prepareHome() {
    this.nextHome = new Home(this.game, this);
    this.upload(this.nextHome.resident);
  }

  prepareHouse() {
    this.nextHouse = this.buildHouse();
    this.upload(this.nextHouse);
  }

  startFinish() {
    this.state = 'finish';
    this.finishTimer = 0;
    this.finishSteps = 0;
    if (this.laydown) { disposeTree(this.laydown, { geometryOnly: true }); this.laydown = null; }
  }

  updateFinish(dt) {
    this.finishTimer += dt;
    // one job at a time, each in a frame of its own: the picture must not stop just before the party
    if (this.finishTimer > 0.1 && !this.house && !this.nextHouse) {
      this.prepareHouse();
    } else if (this.finishTimer > 0.3 && !this.home && !this.nextHome) {
      this.prepareHome();
    } else if (this.finishTimer > 0.5 && this.finishSteps === 0) {
      this.finishSteps = 1;
      this.levelLot();
      if (this.game.grass) this.game.grass.dirtyTimer = 0.35; // keep texture updates clear of the garden build at 0.7 s
      this.game.dirt.puff(this.def.x, this.slabTop + 1, this.def.z, 14, 3.5, [0.85, 0.85, 0.8], 0.35, 0.8);
    } else if (this.finishSteps === 1 && this.finishTimer > 0.7) {
      this.finishSteps = 2;
      this.addGarden();
    } else if (this.finishSteps === 2 && this.finishTimer > 1.2 && this.finishTimer < 2.2) {
      // The boards use the original ground heights. Bake them on a separate frame
      // from moveIn, but leave the overlay and queued uploads to startDig.
      const next = this.game.jobs.plots[this.index + 1];
      if (next && !next.preparedLines) next.preparedLines = next.buildStringLines();
    }
    if (this.finishTimer <= 2.2) return false;
    if (this.finishSteps < 1) this.levelLot(); // only when a few huge steps skipped them
    if (this.finishSteps < 2) this.addGarden();
    this.finishSteps = 2;
    // The garden is queued last. On slow devices the timer can expire before its upload.
    return this.garden.parent === this.group;
  }

  // the lot goes back to grass
  levelLot() {
    const T = this.game.world.terrain, { x, z } = this.def, { hx, hz } = this.lot;
    T.levelRect(x - hx, z - hz, x + hx, z + hz, (k, wx, wz) => {
      if (this.inPit(wx, wz, 0.02)) return;
      T.h[k] = T.h0[k];
      T.mat[k] = MAT.GRASS;
    });
  }

  // a path to the door, shrubs, a mailbox and the chimney
  addGarden() {
    const M = mats();
    const g = new THREE.Group();
    const rng = makeRng(this.index * 7 + 3);
    const T = this.game.world.terrain;
    const D = this.design.D;
    // paved path from the front door to the driveway
    for (let z = D / 2 + 0.4; z < this.def.lotD / 2 + 0.3; z += 0.62) {
      const p = this.toWorld(0, z);
      const slab = box(1.1, 0.06, 0.55, M.concrete, g, p.x, T.heightAt(p.x, p.z) + 0.03, p.z);
      slab.rotation.y = this.yaw;
    }
    // hedges and shrubs along the lot edges
    const hedgeMat = M.leafDark;
    const deck = terraceArea(this); // stays free for a terrace
    for (let i = 0; i < 14; i++) {
      const side = rng() < 0.5 ? -1 : 1;
      const lz = (rng() - 0.5) * (this.design.D + 4);
      const lx = side * (this.design.W / 2 + 1.5 + rng() * 2);
      const w = this.toWorld(lx, lz);
      const s = 0.5 + rng() * 0.5, leaf = rng() < 0.5 ? M.leaf : hedgeMat;
      if (lx > deck.x0 - s && lx < deck.x1 + s && lz > deck.z0 - s && lz < deck.z1 + s) continue;
      const bush = mesh(new THREE.IcosahedronGeometry(s, 1), leaf, g, w.x, T.heightAt(w.x, w.z) + s * 0.6, w.z);
      bush.scale.y = 0.8;
    }
    // mailbox
    const mb = this.toWorld(frontDoor(this).w ? 1.2 : Math.max(1.2, frontDoor(this).x), this.design.D / 2 + 4.5);
    box(0.08, 1.0, 0.08, M.steelDark, g, mb.x, T.heightAt(mb.x, mb.z) + 0.5, mb.z);
    box(0.25, 0.22, 0.4, M.paintRed, g, mb.x, T.heightAt(mb.x, mb.z) + 1.05, mb.z).rotation.y = this.yaw;
    const roof = this.elements.find((el) => el.e.roof === 'gable')?.e;
    if (roof) this.addChimney(g, roof);
    bake(g);
    this.garden = g;
    this.upload(g, () => this.group.add(g));
  }

  // Just behind the ridge, so it shows from the road; home.js lets the smoke out of the top.
  addChimney(g, roof) {
    const M = mats();
    const at = this.toWorld(this.design.W * 0.27, -0.75);
    const eaves = this.slabTop + roof.pos[1], top = eaves + roof.rise + 0.95;
    const stack = box(0.62, top - eaves - 0.3, 0.62, M.brick, g, at.x, (top + eaves + 0.3) / 2, at.z);
    const cap = box(0.78, 0.12, 0.78, M.concrete, g, at.x, top + 0.06, at.z);
    const pot = box(0.3, 0.26, 0.3, M.brick, g, at.x, top + 0.25, at.z);
    for (const part of [stack, cap, pot]) part.rotation.y = this.yaw;
    this.chimney = { x: at.x, y: top + 0.42, z: at.z };
  }

  // Handover: the last site gear leaves the lot and somebody moves in.
  moveIn() {
    this.game.world.clearPlotDecor?.(this.id);
    if (this.home) return;
    this.home = this.nextHome ?? new Home(this.game, this);
    this.nextHome = null;
    this.mergeHouse();
    this.home.arrive();
  }

  // The placed panels as one mesh per material. The panels themselves stay as they are.
  buildHouse() {
    const house = new THREE.Group();
    // The last panels may still be on the bearers or hook. Use the same
    // transform as place() without moving the live crane load.
    for (const el of this.elements) {
      const panel = el.obj.clone(), slot = el.slot;
      if (el.state !== 'placed') {
        panel.position.set(slot.x, slot.y, slot.z);
        panel.rotation.set(0, slot.yaw, 0);
      }
      house.add(panel);
    }
    return bake(house);
  }

  // Nobody lifts these panels again: show the merged house and drop the parts and the ghosts. The
  // element records stay for the stars, the colliders and the save.
  mergeHouse() {
    this.house = this.nextHouse ?? this.buildHouse();
    this.nextHouse = null;
    const parts = new Set(); // (a ghost shares the geometry of its element)
    for (const el of this.elements) {
      el.obj.traverse((o) => { if (o.isMesh) parts.add(o.geometry); });
      el.ghost.removeFromParent();
      el.obj.removeFromParent();
      el.obj = el.ghost = null;
    }
    this.group.add(this.house);
    this.upload(new THREE.Group(), () => { for (const geometry of parts) geometry.dispose(); }); // when it is quiet again
  }

  // ---------- extras for the finished house ----------
  setExtras(n) {
    this.extras = Math.min(EXTRAS.length, Math.max(0, Math.floor(n) || 0));
    this.showExtras();
  }

  // Let the first n steps of EXTRAS stand (all that are paid for), in one group: a new step replaces it.
  showExtras(n = this.extras) {
    if (n === this.extrasUp) return;
    this.extrasUp = n;
    if (this.extraParts) disposeTree(this.extraParts, { geometryOnly: true });
    this.extraParts = n ? buildExtras(this, n) : null;
    if (this.extraParts) this.group.add(this.extraParts);
  }

  addExtra() {
    this.setExtras(this.extras + 1);
    this.extraDust(this.extras - 1);
  }

  // `step` goes up (an index into EXTRAS)
  extraDust(step) {
    for (const [x, y, z] of extraSpots(this, step)) {
      const w = this.toWorld(x, z);
      this.game.dirt.puff(w.x, this.lotLevel + y, w.z, 8, 2.2, [0.85, 0.85, 0.8], 0.4, 0.8);
    }
  }

  // ---------- the mark of a house with all three seals ----------
  // A weathervane on the roof: one mesh in the shared vertex-coloured material, so one draw call, no shadow.
  setMark(on) {
    if (!!this.mark === !!on) return;
    if (!on) {
      disposeTree(this.mark, { geometryOnly: true });
      this.mark = null;
      return;
    }
    const M = mats(), g = new THREE.Group(), roof = this.elements.find(({ e }) => e.kind === 'roof')?.e;
    const gold = { color: new THREE.Color(0xf0b21a) }, dark = { color: new THREE.Color(0x3a3a3c) };
    const { W, D } = this.design, flat = roof?.roof !== 'gable';
    const x = flat ? 0 : -W * 0.25, z = flat ? -D * 0.3 : 0, y = (roof ? roof.pos[1] + (flat ? 0.15 : roof.rise) : 3) + this.slabTop - this.lotLevel;
    cyl(0.03, 0.04, 1.3, 6, dark, g, x, y + 0.65, z);
    cyl(0.01, 0.07, 0.5, 6, gold, g, x + 0.12, y + 1.2, z).rotation.z = Math.PI / 2; // the arrow
    box(0.34, 0.26, 0.02, gold, g, x - 0.34, y + 1.2, z);
    mesh(new THREE.IcosahedronGeometry(0.09, 0), gold, g, x, y + 1.34, z);
    box(0.5, 0.025, 0.025, dark, g, x, y + 0.9, z);
    box(0.025, 0.025, 0.5, dark, g, x, y + 0.9, z);
    bake(tint(g, M.tinted, []));
    for (const o of g.children) o.castShadow = false;
    g.position.set(this.def.x, this.lotLevel, this.def.z);
    g.rotation.y = this.yaw;
    this.mark = g;
    this.group.add(g);
  }

  // ---------- colours of the finished house ----------
  setColor(id) {
    this.color = houseColor(id)?.id ?? null;
    this.showColor();
  }

  showColor(id = this.color) {
    if (id === this.colorUp || !this.house) return;
    this.colorUp = id;
    this.paint = paintHouse(this.house, this.design, id, this.paint);
  }

  // Along the front, in the colour that is going on.
  colorDust() {
    const { W, D } = this.design, high = this.elements.some(({ e }) => e.kind === 'wall2');
    const color = (this.paint?.wall ?? mats()[this.design.wallMat]).color.toArray();
    for (const x of [-W / 3, 0, W / 3]) for (const y of high ? [1.4, 4.2] : [1.6]) {
      const w = this.toWorld(x, D / 2 + 0.5);
      this.game.dirt.puff(w.x, this.lotLevel + y, w.z, 5, 1.7, color, 0.4, 0.5);
    }
  }

  // ---------- persistence ----------
  serialize() {
    return {
      st: this.state,
      ...(this.wish && { wish: { ...this.wish } }),
      ph: this.state === 'delivery' ? this.pendingPhase : this.phaseIndex,
      sp: this.spoil,
      dv: +(this.dugVol || 0).toFixed(2),
      ...(this.time > 0 && { tm: +this.time.toFixed(3) }),
      ...(this.state === 'dig' && this.index > 0 && { pg: [this.pitStage, this.stagesPaid] }),
      ...(this.found && { fd: 1 }),
      ...(this.heapTold && { hp: 1 }),
      po: this.poured,
      // for the first parts, chosen before they arrive: the machines may stand elsewhere by the next visit
      ...(this.parking && this.parkingPhase === 0 && (this.state === 'delivery' ? this.pendingPhase : this.phaseIndex) === 0 && {
        pk: [this.parking.x, this.parking.z, this.parking.heading],
      }),
      cureTimer: this.state === 'cure' ? this.cureTimer : undefined,
      el: this.elements.map((el) => (el.state === 'placed' ? 1 : 0)),
      pf: this.elements.map((el) => (el.perfect ? 1 : 0)),
      ...(this.extras && { x: this.extras }),
      ...(this.color && { c: this.color }),
    };
  }
}

// One quad per sampled impact. Slab-local y=1 tracks the top even as the box scales.
class PourRipples {
  constructor(slab, pit, quality) {
    this.capacity = quality === 'high' ? 10 : 5;
    this.next = this.cooldown = 0;
    this.hits = new THREE.InstancedBufferAttribute(new Float32Array(this.capacity * 3), 3);
    this.hits.setUsage(THREE.DynamicDrawUsage);
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute([
      -1, 0, -1, -1, 0, 1, 1, 0, 1, 1, 0, -1,
    ], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.setAttribute('hit', this.hits);
    geometry.instanceCount = this.capacity;
    const material = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
      uniforms: { bounds: { value: new THREE.Vector2(pit.hx - 0.01, pit.hz - 0.01) } },
      vertexShader: `
        attribute vec3 hit;
        varying vec2 local, point;
        varying float life;
        void main() {
          life = hit.z;
          local = position.xz;
          float radius = 0.18 + 0.85 * (1.0 - life * life);
          point = hit.xy + local * (life > 0.0 ? radius : 0.0);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(point.x, 1.0, point.y, 1.0);
        }`,
      fragmentShader: `
        uniform vec2 bounds;
        varying vec2 local, point;
        varying float life;
        void main() {
          if (any(greaterThan(abs(point), bounds))) discard;
          float d = length(local);
          float w = max(0.055, fwidth(d));
          float crest = 1.0 - smoothstep(0.0, w, abs(d - 0.80));
          float trough = 1.0 - smoothstep(0.0, w * 1.5, abs(d - 0.68));
          float flash = smoothstep(0.60, 1.0, life) * (1.0 - smoothstep(0.0, 0.68, d));
          float shine = max(crest, flash);
          gl_FragColor = vec4(mix(vec3(0.045), vec3(1.6, 1.5, 1.3), shine),
                              life * max(0.34 * trough, 0.8 * shine));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.visible = false;
    slab.add(this.mesh);
  }

  hit(x, z) {
    if (this.cooldown > 0) return;
    this.hits.setXYZ(this.next, x, z, 1);
    this.next = (this.next + 1) % this.capacity;
    this.cooldown = 0.72 / this.capacity;
    this.hits.needsUpdate = true;
    this.mesh.visible = true;
  }

  update(dt) {
    if (!this.mesh.visible || dt <= 0) return;
    this.cooldown -= dt;
    let active = false;
    for (let i = 0; i < this.capacity; i++) {
      const life = Math.max(0, this.hits.getZ(i) - dt / 0.72);
      this.hits.setZ(i, life);
      if (life > 0) active = true;
    }
    this.mesh.visible = active;
    this.hits.needsUpdate = true;
  }
}
