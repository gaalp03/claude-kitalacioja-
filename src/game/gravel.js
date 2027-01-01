// Gravel for the driveway: a job on the side for the dump truck, which has nothing to do once the pit is
// finished. On every second contract it can fetch one load at the Gravel Pit and tip it beside the plot's
// driveway; the crew spreads it. Nobody has to, and the offer is gone at the handover.
import * as THREE from 'three';
import { GRAVEL_BAY } from '../world/layout.js';
import { MAT } from '../world/terrain.js';
import { tippable } from '../vehicles/truck.js';
import { formatMoney } from '../core/util.js';
import { t, tk } from '../core/i18n.js';

export const GRAVEL_PAY = 1200;
export const GRAVEL_LOAD = 6, GRAVEL_NEED = 4.5; // m³ the chute fills in, and how much of it has to end up at the spot
const RATE = 2.5; // m³/s
const PACKET = 0.1; // m³
const SETTLE_S = 0.5; // s under the chute until it opens
const FALL_S = 0.6; // s from the chute into the body
const ZONE = 4.2; // m around the spot where gravel counts
const BACK = 3; // m from the spot to the back of the body: near enough to tip
const NEAR = 15; // m: whoever is this close needs to know how to stop, not where to go
const SWEEP_S = 1.2, WAIT_S = 4, SPREAD_S = 3; // s until the crew starts, at most while the truck still tips, and works
const HOLD_S = 90; // at most one round trip per contract
const DUST = [0.72, 0.7, 0.66];

// Clear of the driveway (mixer), of every crane mark and the laydown strip on all three streets, and with the
// whole truck off the road. `yaw`: where the front of a truck points that has backed in.
export const SPOTS = {
  B: { x: 5.5, z: -13.5, yaw: 0 },
  D: { x: -20, z: 15, yaw: Math.PI },
  F: { x: -38.5, z: -53, yaw: -Math.PI / 2 },
};

export class Gravel {
  constructor(jobs) {
    this.jobs = jobs;
    this.plot = null; // whose contract the job belongs to
    this.spot = null;
    this.fill = 0; // m³ tipped at the spot
    this.done = false;
    this.drives = []; // ids of the plots with a new driveway
    this.grown = 1; // how far the latest one is laid
    this.sweep = 0; // s until the crew levels the heap
    this.level = 0; // s it still works on it
    this.waited = 0;
    this.held = 0;
    this.returning = this.spent = false;
    this.taken = false; // the player has set off for it: from then on the contract card follows the job
    this.wasSeated = this.hintDue = false;
    this.bayT = 0;
    this.acc = 0;
    this.loading = false;
    this.art = null;
    this.stale = true; // the meshes show another state
  }

  // The pit is finished and the house not handed over yet.
  get open() {
    if (!this.spot || this.done) return false;
    const state = this.plot.state;
    return state !== 'locked' && state !== 'dig' && state !== 'done';
  }

  // The next contract. Its pit is dug with an empty truck: the crew takes off gravel that is still aboard.
  begin(plot) {
    if (this.plot && plot !== this.plot) {
      this.unload();
      this.flatten(1);
    }
    this.plot = plot;
    this.spot = SPOTS[plot?.id] || null;
    this.fill = this.sweep = this.level = this.held = this.bayT = this.acc = 0;
    this.returning = this.spent = this.taken = false;
    this.wasSeated = this.hintDue = false;
    this.grown = 1;
    this.done = this.loading = false;
    this.stale = true;
  }

  unload() {
    const { truck, dirt } = this.jobs.game;
    if (!truck?.heap || truck.heap.mat !== MAT.GRAVEL) return;
    truck.heap.clear();
    truck.heap.mat = MAT.DIRT;
    for (const s of truck.spills) s.vol = 0;
    // what is in the air right now is no soil from the new pit either
    for (let i = 0; i < (dirt?.packetCount || 0); i++) if (dirt.packets[i].mat === MAT.GRAVEL) dirt.packets[i].vol = 0;
  }

  update(dt) {
    const J = this.jobs, g = J.game, plot = J.plot?.state === 'locked' ? null : J.plot;
    if (plot !== this.plot) this.begin(plot);
    this.loading = this.fillTruck(dt);
    if (this.open) {
      this.tell();
      if (!this.taken && this.setOff(g.truck)) {
        this.taken = true;
        g.save?.mark();
      }
    }
    this.wasSeated = g.active === g.truck;
    this.crew(dt);
    if (!g.scene || g.partyStarts?.()) return; // the handover's first moments have enough to do
    if (!this.art && !this.spot && !this.drives.length) return; // nothing to show yet
    if (this.stale) {
      this.stale = false;
      this.prepare().build(this.drives.map((id) => J.plots.find((p) => p.id === id)), this.open || !this.done ? this.spot : null);
    }
    this.art.show(this.open && g.active === g.truck, this.grown);
  }

  // The mesh, made behind the loading screen.
  prepare() {
    return this.art ||= new GravelArt(this.jobs.game);
  }

  // Keep the offer until the pit or dispatch banner has faded, even if the driver changes seats.
  tell() {
    const J = this.jobs, { active, truck, tutorial, hud } = J.game;
    if (J.stats.gravelTold || !hud) return;
    if (this.plot.state === 'delivery' ||
        (!this.wasSeated && truck && active === truck && !tippable(truck.load()))) this.hintDue = true;
    if (!this.hintDue || (tutorial && !tutorial.off && !tutorial.finished) || !hud.quiet || hud.hintTimer > 0) return;
    hud.hint(t('Extra job for the dump truck: gravel from the Gravel Pit for the new driveway, for +{v}.', { v: this.offer() }), 8, true);
    this.hintDue = false;
    J.stats.gravelTold = 1;
    J.game.save?.mark();
  }

  // The drive out of a lot (especially F) can lead away from the pit. Count setting off
  // towards the valley road too, but not driving east along it to the Spoil Yard.
  settingOff(truck) {
    const { x, z } = truck.pos;
    const vx = Math.sin(truck.heading) * truck.speed, vz = Math.cos(truck.heading) * truck.speed;
    return vx * (GRAVEL_BAY.x - x) + vz * (GRAVEL_BAY.z - z) > 0 || (Math.abs(z) > 4 && vz * z < 0 && Math.abs(vz) > Math.abs(vx));
  }

  // Seconds of this frame spent on the side job. The slab and inbound flatbed run in parallel,
  // so their time stays on the build clock. A load tipped short or lost cannot buy a second trip.
  hold(dt) {
    const J = this.jobs, { active, truck, delivery } = J.game;
    if (!this.open || this.spent || this.held >= HOLD_S || !truck?.heap) return 0;
    const atBay = this.atChute(truck);
    // Auto-tip leaves crumbs in the body. Count the gravel still falling, too, until it lands.
    if (this.returning) {
      const load = truck.load();
      if (atBay || (!this.enough(load) && !this.enough(load + truck.airborne))) {
        this.spent = true;
        return 0;
      }
    } else if (this.carries(truck) && (GRAVEL_BAY.x - truck.pos.x) ** 2 + (GRAVEL_BAY.z - truck.pos.z) ** 2 > NEAR * NEAR) this.returning = true; // rolling back and forth at the chute is still loading
    if (active !== truck || this.plot.state === 'cure' || this.plot.state === 'delivery' ||
        this.plot.state === 'finish') return 0;
    // An early shipment can wait indefinitely for the crane after its drive.
    if (delivery?.state === 'driving' && !delivery.waitingForCrane) return 0;
    if (Math.abs(truck.speed) <= 0.3) {
      const filling = atBay && this.bayT > 0 && truck.load() < GRAVEL_LOAD - 0.01;
      if (!filling && !(truck.tip > 0 && this.takes(truck))) return 0;
    } else if (!this.held && !atBay && !this.carries(truck) && !this.settingOff(truck)) return 0;
    const held = Math.min(dt, HOLD_S - this.held);
    this.held += held;
    if (held > 0 && !J.stats.gravelClockTold) {
      J.stats.gravelClockTold = 1;
      J.game.hud?.toast(t('Build clock paused'), t('Gravel run · up to 90 s'), 'job', 4);
      J.game.save?.mark();
    }
    return held;
  }

  // What the load pays in this valley.
  worth() {
    return Math.round(GRAVEL_PAY * this.jobs.payMultiplier());
  }

  offer() {
    return formatMoney(this.worth());
  }

  // ---------- at the Gravel Pit ----------
  carries(truck) {
    return this.open && truck.heap.mat === MAT.GRAVEL && truck.load() > 0.05;
  }

  // Is the truck's body under the chute?
  atChute(truck) {
    const dx = GRAVEL_BAY.x - truck.pos.x, dz = GRAVEL_BAY.z - truck.pos.z, s = Math.sin(truck.heading), c = Math.cos(truck.heading);
    return Math.abs(dx * c - dz * s) < 1.5 && Math.abs(dx * s + dz * c + 1.1) < 2.3;
  }

  // Fills up by itself while the truck stands there, as the mixer does at the plant. True while it does.
  fillTruck(dt) {
    const g = this.jobs.game, tr = g.truck;
    if (!this.open || !tr?.heap || !g.dirt?.emit || !this.atChute(tr) || Math.abs(tr.speed) > 0.3 || tr.tip > 0.02) {
      this.bayT = 0;
      return false;
    }
    const gravel = tr.heap.mat === MAT.GRAVEL;
    if (gravel && tr.load() + g.dirt.fallingFrom(this) >= GRAVEL_LOAD - 0.01) return false;
    if ((this.bayT += dt) < SETTLE_S) return false;
    if (!gravel) { // soil nobody needs any more
      if (tr.load() > 0.05) g.dirt.puff(tr.pos.x, tr.y + 2, tr.pos.z, 5, 1.2);
      tr.heap.clear();
      tr.heap.mat = MAT.GRAVEL;
      g.save?.mark();
    }
    this.acc += RATE * dt;
    if (this.acc < PACKET) return true;
    const vol = Math.min(this.acc, GRAVEL_LOAD - tr.load() - g.dirt.fallingFrom(this)), to = tr.toWorld(0, -1.1 + 1.1 * Math.sin(g.time * 2));
    const { x, z } = GRAVEL_BAY, y = g.world.terrain.heightAt(x, z) + GRAVEL_BAY.y;
    g.dirt.emit(x, y, z, (to.x - x) / FALL_S, -1, (to.z - z) / FALL_S, vol, MAT.GRAVEL, this);
    this.acc = 0;
    return true;
  }

  // Does the truck hold all that is still missing at the spot?
  enough(load) {
    return load >= GRAVEL_NEED - this.fill - 0.01;
  }

  // ---------- at the plot ----------
  inZone(x, z, r) {
    return !!this.spot && (x - this.spot.x) ** 2 + (z - this.spot.z) ** 2 < r * r;
  }

  // Would gravel tipped by a truck with its back at x, z land at the spot?
  takes(truck) {
    const back = truck.toWorld(0, -4.6);
    return this.carries(truck) && this.inZone(back.x, back.z, BACK);
  }

  // Gravel has landed. Elsewhere it is neither paid nor counted.
  onDeposit(x, z, vol) {
    if (!this.inZone(x, z, ZONE)) return;
    if (!this.open) {
      if (this.done && this.sweep <= 0) this.level = Math.max(this.level, 1); // the last crumbs
      return;
    }
    const J = this.jobs;
    this.fill += vol;
    J.haul?.delivered(J.game.truck);
    if (this.fill >= GRAVEL_NEED) this.finish();
    J.game.save?.mark();
  }

  finish() {
    const J = this.jobs, g = J.game, { x, z } = this.spot;
    this.done = true; // before the payment marks the save: it can never pay again
    this.drives.push(this.plot.id);
    this.grown = this.waited = 0;
    this.sweep = SWEEP_S;
    this.stale = true;
    J.pay(GRAVEL_PAY, t('Gravel delivered - the crew spreads it'), { x, y: g.world.terrain.heightAt(x, z) + 1.5, z });
    g.audio?.play('stageDone', { volume: 0.8 });
  }

  // Once the truck has finished tipping, the heap shrinks while the new surface grows from the road.
  crew(dt) {
    if (!this.done || !(this.sweep > 0 || this.level > 0)) return;
    const g = this.jobs.game, truck = g.truck;
    if (this.sweep > 0) {
      if (truck?.heap?.mat === MAT.GRAVEL && truck.unloading && (this.waited += dt) < WAIT_S) return;
      if ((this.sweep -= dt) > 0) return;
      this.level = SPREAD_S;
    }
    this.level = Math.max(0, this.level - dt);
    this.flatten(this.level > 0 ? Math.min(1, dt / this.level) : 1);
    this.grown = Math.max(this.grown, 1 - this.level / SPREAD_S);
    if (Math.random() < dt * 9 && this.plot) {
      const d = g.world.plotDrive(this.plot.def), k = Math.random() < 0.5 ? this.grown : -1;
      const x = k < 0 ? this.spot.x : d.x0 + (d.x1 - d.x0) * k, z = k < 0 ? this.spot.z : d.z0 + (d.z1 - d.z0) * k;
      g.dirt?.puff?.(x, g.world.terrain.heightAt(x, z) + 0.2, z, 3, 1.3, DUST, 0.3, 0.4);
    }
  }

  // Takes the share `k` off whatever is piled up at the spot.
  flatten(k) {
    const T = this.jobs.game.world?.terrain;
    if (!this.spot || !T?.levelRect) return;
    const { x, z } = this.spot, r = ZONE + 1.5;
    T.levelRect(x - r, z - r, x + r, z + r, (i, wx, wz) => {
      if (T.h[i] <= T.h0[i] || !this.inZone(wx, wz, r)) return;
      T.h[i] = k < 1 ? T.h[i] + (T.h0[i] - T.h[i]) * k : T.h0[i];
      if (k === 1) T.mat[i] = T.mat0[i];
    });
  }

  // ---------- for the player ----------
  // While the slab cures and the first parts are on the road the crane has nothing to do yet.
  get offered() {
    if (!this.open || this.spent) return false;
    const { state, pendingPhase } = this.plot, { tutorial } = this.jobs.game;
    return (state === 'cure' || (state === 'delivery' && pendingPhase === 0)) && (!tutorial || !!tutorial.off || !!tutorial.finished);
  }

  // Has the job begun? Gravel aboard or at the spot, a trip the build clock waits for, or driving off on the offer.
  setOff(truck) {
    if (!truck?.heap) return false;
    return this.held > 0 || this.fill > 0 || this.carries(truck) || (this.jobs.game.active === truck && Math.abs(truck.speed) > 1 && this.offered);
  }

  // What the contract card says about the job: 'offer', then 'fetch', 'load', 'bring' and 'tip', '' = nothing.
  // Asked on every frame, so nothing is allocated here.
  stage() {
    if (!this.open || this.spent) return '';
    const { truck, active } = this.jobs.game;
    if (!truck?.heap) return '';
    if (this.carries(truck)) {
      if (this.takes(truck)) return 'tip';
      return this.loading || !this.enough(truck.load() + truck.airborne) ? 'load' : 'bring';
    }
    if (this.loading) return 'load';
    if (this.taken) return 'fetch';
    return !this.offered ? '' : active === truck ? 'fetch' : 'offer';
  }

  // How full the truck is, in whole percent.
  loaded() {
    return Math.floor(Math.min(1, this.jobs.game.truck.load() / GRAVEL_LOAD) * 100);
  }

  // Where the truck in use should go: to the chute, and to the spot once it holds enough.
  target(truck) {
    if (!this.open) return null;
    if (this.carries(truck) && !this.loading && this.enough(truck.load() + truck.airborne)) return { x: this.spot.x, z: this.spot.z, label: tk('Gravel for the driveway'), there: this.takes(truck) };
    return { x: GRAVEL_BAY.x, z: GRAVEL_BAY.z, label: tk('Gravel Pit'), there: this.atChute(truck) };
  }

  // What to do at the chute and at the spot ('' = just drive).
  prompt(truck) {
    if (!this.open) return '';
    if (this.loading) return t('Loading gravel…') + ' ' + Math.floor(Math.min(1, truck.load() / GRAVEL_LOAD) * 100) + '%';
    const goal = this.target(truck), near = (goal.x - truck.pos.x) ** 2 + (goal.z - truck.pos.z) ** 2 < NEAR * NEAR;
    if (goal.x === GRAVEL_BAY.x) return near && !goal.there ? t('Stop with the body under the chute') : '';
    if (goal.there) return truck.tip > 0 ? '' : t('Tip the gravel here: +{v}', { v: this.offer() });
    if (near) return t('Back up to the marked spot');
    return this.atChute(truck) ? t('Gravel loaded - take it to the driveway') : '';
  }

  // ---------- save ----------
  serialize() {
    const { fill, done, drives, held, returning, spent, hintDue, taken } = this;
    if (!fill && !done && !drives.length && !held && !returning && !spent && !hintDue && !taken) return;
    return { f: Math.floor(fill * 1e4) / 1e4, d: done ? 1 : 0, dr: drives, held, returning, spent, hintDue, taken };
  }

  // Older saves have none of this: their contract still offers the whole job.
  restore(s) {
    const J = this.jobs, plot = J.plot?.state === 'locked' ? null : J.plot;
    this.plot = null; // nothing is taken off the truck
    this.begin(plot);
    const built = (id) => { const p = J.plots.find((q) => q.id === id); return !!SPOTS[id] && (p?.state === 'done' || (p === plot && s.d === 1)); };
    this.drives = Array.isArray(s?.dr) ? [...new Set(s.dr)].filter(built) : [];
    if (!this.spot || !s) return;
    this.done = this.drives.includes(plot.id);
    this.held = Number.isFinite(s.held) ? Math.min(HOLD_S, Math.max(0, s.held)) : 0;
    this.returning = s.returning === true;
    this.spent = s.spent === true;
    this.hintDue = s.hintDue === true;
    this.taken = s.taken === true;
    if (!this.done && s.f > 0 && s.f < GRAVEL_NEED) this.fill = s.f;
    if (this.done) this.sweep = SWEEP_S; // a heap the crew was still busy with
  }
}

// ---------- what it looks like ----------
const WIDE = 4.5, KERB_W = 0.2, KERB_H = 0.11, LIFT = 0.055; // m
const COLS = 5, TILE = 2.3, GRAIN = 5; // the stones so small on the kerbs that they look like concrete
const LIGHT = [1.42, 1.36, 1.24], KERB = [2.2, 2.16, 2.06], PAINT = [2.1, 1.35, 0.12];

// The new driveways and the marks at chute and spot in one mesh: marks first, the latest driveway last, so
// that the draw range alone shows, hides and grows them.
class GravelArt {
  constructor(game) {
    this.game = game;
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshStandardMaterial({
      map: game.world.tex?.gravel || null, vertexColors: true, roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    }));
    this.mesh.receiveShadow = true;
    this.mesh.visible = false;
    this.marks = this.laid = this.last = 0; // indices of the marks, all finished driveways and the latest one
    this.build([], null);
    game.scene.add(this.mesh);
  }

  build(plots, spot) {
    const P = [], N = [], C = [], U = [], I = [];
    const T = this.game.world.terrain;
    const put = (x, y, z, n, c) => { P.push(x, y, z); N.push(...n); C.push(...c); if (c === KERB) U.push((x + z) * GRAIN, (x - z) * GRAIN + y * GRAIN); else U.push(x / TILE, z / TILE); return P.length / 3 - 1; };
    // a triangle that faces the way its normal points
    const tri = (a, b, c) => {
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = [a, b, c].flatMap((i) => P.slice(i * 3, i * 3 + 3));
      const [ux, uy, uz, vx, vy, vz] = [bx - ax, by - ay, bz - az, cx - ax, cy - ay, cz - az];
      const dot = (uy * vz - uz * vy) * N[a * 3] + (uz * vx - ux * vz) * N[a * 3 + 1] + (ux * vy - uy * vx) * N[a * 3 + 2];
      if (dot < 0) I.push(a, c, b);
      else I.push(a, b, c);
    };
    const quad = (a, b, c, d) => { tri(a, b, c); tri(b, d, c); };
    const up = [0, 1, 0];
    if (spot) for (const m of [{ x: GRAVEL_BAY.x, z: GRAVEL_BAY.z, yaw: 0, w: 3.6, l: 6 }, { ...spot, w: 4, l: 4.4 }]) {
      const s = Math.sin(m.yaw), c = Math.cos(m.yaw), at = (x, z) => put(m.x + x * c + z * s, T.heightAt(m.x + x * c + z * s, m.z - x * s + z * c) + LIFT, m.z - x * s + z * c, up, PAINT);
      const strip = (x0, z0, x1, z1, w) => { // cut up so that it follows the ground
        const len = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(len / 0.5), nx = -(z1 - z0) / len * w / 2, nz = (x1 - x0) / len * w / 2;
        let prev = null;
        for (let i = 0; i <= n; i++) {
          const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n, now = [at(x + nx, z + nz), at(x - nx, z - nz)];
          if (prev) quad(...prev, ...now);
          prev = now;
        }
      };
      const { w, l } = m;
      for (const k of [-1, 1]) {
        strip(k * w / 2, -l / 2, k * w / 2, l / 2, 0.24);
        strip(-w / 2, k * l / 2, w / 2, k * l / 2, 0.24);
      }
      strip(-0.9, -0.9, 0.9, 0.9, 0.28);
      strip(-0.9, 0.9, 0.9, -0.9, 0.28);
    }
    this.marks = I.length;
    this.last = 0;
    for (const p of plots) {
      const from = I.length, d = this.game.world.plotDrive(p.def), len = Math.hypot(d.x1 - d.x0, d.z1 - d.z0), n = Math.ceil(len / 0.5);
      const ax = (d.x1 - d.x0) / len, az = (d.z1 - d.z0) / len; // along, and (-az, ax) across
      let prev = null;
      for (let i = 0; i <= n; i++) {
        const cx = d.x0 + ax * len * i / n, cz = d.z0 + az * len * i / n, row = [];
        const spotAt = (o) => { const x = cx - az * o, z = cz + ax * o; return [x, T.heightAt(x, z), z]; };
        for (let k = 0; k < COLS; k++) { const [x, y, z] = spotAt((k / (COLS - 1) - 0.5) * WIDE); row.push(put(x, y + LIFT, z, up, LIGHT)); }
        for (const s of [-1, 1]) {
          const [ox, oy, oz] = spotAt(s * (WIDE / 2 + KERB_W)), [ix, iy, iz] = spotAt(s * WIDE / 2), out = [-az * s, 0, ax * s], top = Math.max(oy, iy) + LIFT + KERB_H;
          row.push(put(ox, oy - 0.05, oz, out, KERB), put(ox, top, oz, out, KERB), put(ox, top, oz, up, KERB), put(ix, top, iz, up, KERB),
            put(ix, top, iz, [-out[0], 0, -out[2]], KERB), put(ix, iy, iz, [-out[0], 0, -out[2]], KERB));
        }
        if (prev) {
          for (let k = 0; k < COLS - 1; k++) quad(prev[k], prev[k + 1], row[k], row[k + 1]);
          for (let k = COLS; k < row.length; k += 2) quad(prev[k], prev[k + 1], row[k], row[k + 1]);
        }
        prev = row;
      }
      this.last = I.length - from;
      this.row = this.last / n;
    }
    this.laid = I.length - this.marks;
    const geo = new THREE.BufferGeometry(), attr = (name, list, size) => geo.setAttribute(name, new THREE.Float32BufferAttribute(list.length ? list : new Array(3 * size).fill(0), size));
    attr('position', P, 3);
    attr('normal', N, 3);
    attr('color', C, 3);
    attr('uv', U, 2);
    geo.setIndex(I.length ? I : [0, 1, 2]);
    geo.computeBoundingSphere();
    this.mesh.geometry.dispose();
    this.mesh.geometry = geo;
  }

  show(marked, grown) {
    const start = marked ? 0 : this.marks, old = this.laid - this.last;
    const count = this.marks - start + old + (this.last ? Math.floor(this.last / this.row * grown) * this.row : 0);
    this.mesh.visible = count > 0;
    this.mesh.geometry.setDrawRange(start, count);
  }
}
