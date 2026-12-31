// Auto-assist for the excavator (the default for new players, "Auto" on the switch beside the machine
// card; on "Manual" it never moves the arm by itself): one press of DIG runs a whole
// cycle - aim at the part of the pit still to dig, cut, curl, lift, swing over the truck body and
// dump. It drives the same arm targets a player would, so digging, spilling and loading all go
// through the normal physics. A deliberate push on a stick takes over; a brush against one does not.
// Pressing again during a cycle (or holding the button) runs the next one straight after it, without
// a pause in between. On a touchscreen a long press locks the button until the truck has its load; a key
// or gamepad button held down takes over from the lock, a short press of either (or the finger's STOP) ends it.
// A mouse gets the same lock from the key drawn on the training card (toggleRepeat).
// A fresh press just as the marker turns green (hitT) makes the next cycle faster, more so with every
// hit in a row. Any other press, or none, only ends the row: the arm is never slower than its usual pace.
// A row waits while a full truck is emptied, or a big bucket could never make a long one.
// Also owns the truck-body marker (shown while the bucket is loaded, green when over the body),
// the forgiving auto-aim while dumping, and the "soil spilled" nudge, in every control scheme.
// Once the plot needs no more spoil hauled, a truck that is full or out of reach is left alone: the
// bucket is emptied on a heap beside the pit, which the crew clears before the pour.
import * as THREE from 'three';
import { t, tk } from '../core/i18n.js';
import { deviceInUse } from '../core/input.js';
import { streakRate } from '../game/jobs.js';
import { canReach, heapSpot, FOOT } from '../game/parking.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const PHI_CUT = -1.85, PHI_HOLD = -3.2, PHI_DUMP = 0.2, PHI_REST = -2.6;
const TEETH_BELOW_PIVOT = 1.4; // bucket pivot to teeth with the bucket at the cutting angle
const HEAP_DROP = 2.6; // bucket pivot above a heap while the soil runs out, clear of it with the bucket open
const OVER_HEAPS = 3.8; // bucket pivot above the lot on the way between the pit and a heap
const DROP_AHEAD = 0.35; // the soil leaves the bucket this far beyond its pivot
const STOCK_SIDES = 1.2, ARM_CLEARS = 1.84; // m, height of the truck body's sides
const TAKEOVER_S = 0.2; // a stick has to be pushed for this long to end a running cycle
const LOCK_S = 0.7; // holding the touch button this long locks it
const TAP_S = 0.3; // a key or gamepad button held this long is no tap: it takes over from the lock
const HIT_S = 0.6; // after the marker turns green, a press within this time is well timed...
const EARLY_S = 0.08; // ...and so is one this much before it
const HIT_PACE = 1.25, ROW_PACE = 0.05, MAX_PACE = 1.4; // arm speed after a hit, more per hit in a row, at most

// Is there more to scooping than the button? Not on the first plot of a career, nor during the training,
// which explains one thing at a time.
export function timingOpen(g) {
  const J = g.jobs, tut = g.tutorial;
  return (J?.current > 0 || J?.cycle > 0) && (!tut || !!(tut.off || tut.finished));
}

export class DigAssist {
  constructor(ex) {
    this.ex = ex;
    this.game = ex.game;
    this.state = 'idle';
    this.t = 0;
    this.queued = false; // pressed again mid-cycle
    this.holding = false; // the button is held down
    this.auto = false; // locked on: keeps going without a finger on the button
    this.recount = false; // locked on, and the last bucket may not have landed in the truck yet
    this.holdT = this.pushT = this.retryT = 0;
    this.sticksOff = false; // a stick already pushed when the button was pressed: ignored until let go
    this.told = ''; // the hint about them
    this.row = 0; // well timed presses in a row
    this.kept = 0; // the row so far, for the next hit after a trip or a move to the next stand
    this.pace = 1; // of the arm in this cycle
    this.openLoad();
    this._v = new THREE.Vector3();
    this._d = new THREE.Vector3();
    // marker over the truck body
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.6, 0.2), transparent: true, opacity: 0.8, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
    this.ring = new THREE.Mesh(new THREE.RingGeometry(1.05, 1.3, 40), mat);
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.renderOrder = 18;
    this.ring.visible = false;
    this.game.scene.add(this.ring);
    this.heap = null; // where this cycle empties the bucket if not into the truck
    this.spilled = 0;
    this.hintT = -99;
  }

  get active() {
    return this.state !== 'idle';
  }

  cancel() {
    this.endRow();
    this.state = 'idle';
    this.heap = null;
    this.queued = this.auto = this.recount = false;
  }

  // The lock without a finger: scoop until the truck has its load, or make the running scoop the last one.
  toggleRepeat() {
    if (this.auto) {
      this.auto = this.queued = false;
      return;
    }
    if (!this.active || this.state === 'rest') this.start(true);
    this.auto = this.active; // nothing started: no soil in reach, a full truck, or the machines move on
  }

  // the truck carries what this trip needs
  get loaded() {
    const { truck, jobs } = this.game;
    return !!truck && !!jobs?.loadTarget && truck.load() >= jobs.loadTarget();
  }

  // ---------- timing ----------
  // a new bucket load: nothing pressed for it yet
  openLoad() {
    this.hit = false;
    this.greenT = this.earlyT = -1; // seconds since the marker turned green, and since a press before that
  }

  endRow() {
    if (this.active && this.state !== 'rest') this.kept = 0; // between two scoops there is nothing to miss
    this.row = 0;
    this.pace = 1;
    this.openLoad();
  }

  // the training explains one thing at a time, and this is not one of them
  get timed() {
    const tut = this.game.tutorial;
    return !tut || !!(tut.off || tut.finished);
  }

  // the marker is freshly green and a press would count
  get hitOpen() {
    return this.timed && !this.hit && this.earlyT < 0 && this.greenT >= 0 && this.greenT <= HIT_S;
  }

  // The button was pressed during a cycle. On the way to the truck only the first press counts, or
  // hammering the button would always hit.
  judge() {
    if (this.hitOpen) this.scoreHit();
    else if (this.greenT < 0 && this.earlyT < 0 && (this.state === 'lift' || this.state === 'swing')) this.earlyT = 0;
    else if (this.greenT < 0 && this.earlyT < 0) this.row = this.kept = 0;
  }

  scoreHit() {
    const g = this.game, S = g.jobs?.stats, n = this.row = (this.row || this.kept) + 1;
    this.hit = true;
    if (S) {
      S.timed = (S.timed || 0) + 1;
      S.bestTimedRow = Math.max(S.bestTimedRow || 0, n);
      g.save?.mark();
    }
    g.hud?.clearHint?.(this.told);
    g.hud?.floatText?.(n > 1 ? t('Good timing x{n}', { n }) : t('Good timing!'), this.ring.position, 'float-money streak', 1.2);
    g.haptics?.play('timed');
    g.audio?.play('perfect', { volume: 0.55, rate: streakRate(n), vary: false });
  }

  // every frame, once the marker is painted
  watchTiming(dt, green) {
    if (this.greenT >= 0) this.greenT += dt;
    else if (green && (this.state === 'swing' || this.state === 'dump')) {
      this.greenT = 0;
      if (this.earlyT >= 0 && this.earlyT <= EARLY_S && this.timed) this.scoreHit();
    } else if (this.earlyT >= 0) this.earlyT += dt;
    // the ring closes in while a press counts
    const open = this.hitOpen;
    this.ring.scale.setScalar(open ? 1.4 - 0.4 * (this.greenT / HIT_S) : 1);
    if (open) {
      this.ring.material.color.setRGB(0.05, 1.7, 0.16);
      this.ring.material.opacity = 1;
    }
  }

  // once in a career, on the way to a loaded bucket
  tellTiming() {
    const g = this.game, J = g.jobs;
    if (!timingOpen(g) || !J.stats || J.stats.timingTold) return;
    J.stats.timingTold = 1;
    this.hintT = g.time;
    const dev = deviceInUse(g), key = dev === 'touch' ? t('Scoop').toUpperCase() : dev === 'gamepad' ? 'A' : g.input.keyLabel('Space');
    this.told = t('Dig faster: let go of {key} and press it just as the ring turns green.', { key });
    g.hud?.hint(this.told, 7);
  }

  // Once per step while the player digs with the assist on: pressed = the button (or a tap on the open
  // screen), push = how far the sticks are pushed together, touch = a finger is on the button. Returns true
  // while the assist moves the arm.
  drive(dt, pressed, held, push, touch) {
    if (push < 0.1) this.sticksOff = false;
    if (pressed) {
      this.sticksOff = push > 0.25; // the button wins over a thumb resting on a stick
      this.pushT = 0;
      if (this.auto) { // pressed again: this cycle is the last one, unless a key or gamepad button stays down
        this.auto = this.queued = false;
        this.holdT = touch ? -Infinity : -TAP_S;
      } else {
        this.holdT = 0;
        if (this.active) this.judge();
        this.start(true);
      }
    }
    const manual = push > 0.25 && !this.sticksOff;
    this.pushT = manual ? this.pushT + dt : 0;
    if (this.active ? this.pushT > TAKEOVER_S : manual) {
      this.cancel();
      this.holdT = 0;
      return false;
    }
    this.holding = held && this.holdT >= 0; // a stop tap can straddle the end of a dump
    const maybeTap = this.holdT < 0;
    this.holdT = held ? this.holdT + dt : 0;
    // the scoop ended before it was clear that the button stays down
    if (held && maybeTap && this.holdT >= 0 && this.state === 'rest') this.start();
    if (touch && this.holdT > LOCK_S && this.active && this.state !== 'rest') this.auto = true; // resting, it would stay lit with nothing to stop
    // still held after a stick or a mode change ended the cycle: carry on where the arm is
    this.retryT -= dt;
    if (held && !this.active && this.holdT > 0.3 && this.retryT <= 0) {
      this.retryT = 0.5;
      this.start();
    }
    return this.active;
  }

  // Soil the truck can still take before it runs over the boards.
  room() {
    const tr = this.game.truck;
    return tr ? tr.capacity * 1.1 - tr.load() : Infinity;
  }

  // nothing more to haul from this pit
  get quotaMet() {
    const J = this.game.jobs, p = J?.plot;
    return p?.state === 'dig' && J.spoilNeeded?.(p) === 0;
  }

  // The spoil may stay beside the pit: none has to be hauled any more, and the truck cannot take this
  // bucket (it catches up to 1.18 times its capacity) or stands out of reach.
  get heaping() {
    if (!this.quotaMet) return false;
    const tr = this.game.truck;
    return !tr || this.room() < Math.max(0.2, this.ex.fill - tr.capacity * 0.08) || !this.inReach(this.bed());
  }

  // Can the arm empty the bucket there? Measured from the boom foot once it has swung over.
  inReach(b) {
    const d = Math.hypot(b.x - this.ex.pos.x, b.z - this.ex.pos.z) - FOOT;
    return d <= 8.4 && d >= 2.6;
  }

  findHeap(loaded) {
    return this.heaping ? heapSpot(this.game.jobs.plot, this.ex, loaded) : null;
  }

  // ---------- geometry ----------
  pivot() {
    return this.ex.boom.getWorldPosition(this._v);
  }
  armYaw() {
    return this.ex.heading + this.ex.swing;
  }
  bed() {
    const tr = this.game.truck;
    if (!tr) return null;
    const w = tr.toWorld(0, -1.2);
    const h = tr.bedDim?.H ?? STOCK_SIDES;
    // the arm clears the sides of the first two extensions as it is, and goes higher for the third
    return { x: w.x, z: w.z, y: tr.y + 2.6 + Math.max(0, h - ARM_CLEARS), rim: tr.y + 2.75 + h - STOCK_SIDES, tr };
  }
  overBed(x, z, slack = 0) {
    const tr = this.game.truck;
    if (!tr) return false;
    const l = tr.toLocal(x, z);
    return Math.abs(l.x) < 1.35 + slack && Math.abs(l.z + 1.2) < 2.3 + slack;
  }

  // bucket pivot over a spoil heap, before the bucket opens and while it does
  overHeap(h, open) {
    const { x, z } = this.ex.pos, d = Math.hypot(h.x - x, h.z - z) || 1, k = 1 - DROP_AHEAD / d;
    const low = this.game.world.terrain.heightAt(h.x, h.z) + HEAP_DROP, b = this.bed();
    // on the way there the arm passes over other heaps, or the truck
    const y = open ? low : Math.max(low, this.game.jobs.plot.lotLevel + OVER_HEAPS, b && Math.hypot(b.x - x, b.z - z) < 12 ? b.y + 1.9 : -Infinity);
    return { x: x + (h.x - x) * k, y, z: z + (h.z - z) * k };
  }

  // the spot within reach with the most soil left to take out, wherever the arm points now
  pickDigSpot() {
    const g = this.game, p = g.jobs?.plot, T = g.world.terrain;
    const pv = this.pivot();
    const cur = this.armYaw();
    if (!p || p.state !== 'dig') {
      const a = cur;
      return { x: pv.x + Math.sin(a) * 5, z: pv.z + Math.cos(a) * 5, floor: T.heightAt(pv.x + Math.sin(a) * 5, pv.z + Math.cos(a) * 5) - 0.5 };
    }
    const floor = p.lotLevel - p.pitDepth, c = this.ex.pos;
    let best = null, bestS = -1e9;
    const x0 = p.def.x - p.pit.hx + 0.3, x1 = p.def.x + p.pit.hx - 0.3, z0 = p.def.z - p.pit.hz + 0.3, z1 = p.def.z + p.pit.hz - 0.3;
    for (let x = x0; x <= x1; x += 0.6) {
      for (let z = z0; z <= z1; z += 0.6) {
        if (!canReach(c, x, z)) continue;
        const left = T.heightAt(x, z) - floor;
        if (left < 0.06) continue;
        const da = Math.abs(wrap(Math.atan2(x - c.x, z - c.z) - cur));
        const s = left - da * 0.12 - Math.abs(Math.hypot(x - c.x, z - c.z) - 6.25) * 0.04;
        if (s > bestS) { bestS = s; best = { x, z, floor }; }
      }
    }
    return best;
  }

  hint(key) {
    const g = this.game;
    if (g.time - this.hintT < 6) return;
    this.hintT = g.time;
    g.hint?.(t(key));
  }

  // the scoop button was pressed while the player digs by hand
  tellManual() {
    this.hint(tk('You are digging by hand. Switch to Auto to scoop with one button.'));
  }

  // SCOOP would move the machines to the next stand now
  get movesOn() {
    const { ex, game: g } = this;
    return !!g.jobs?.plot?.stand && ex.controlScheme === 'assist' && ex.mode === 'dig' && !this.active && !g.moving
      && (this.room() >= 0.2 || this.quotaMet) && ex.fill <= ex.capacity * 0.35;
  }

  // pressed: a new press of the button, not one held down or repeated by the assist
  start(pressed = false) {
    const ex = this.ex, g = this.game;
    if (g.moving || ex.manual) return;
    if (this.active && this.state !== 'rest') {
      this.queued = true;
      return;
    }
    this.queued = this.recount = false;
    if (this.room() < 0.2 && !this.findHeap() && !(this.quotaMet && g.jobs.plot.stand && ex.fill <= ex.capacity * 0.35)) {
      this.cancel();
      this.hint(tk('The truck is full - take it to the Spoil Yard.'));
      return;
    }
    if (ex.fill > ex.capacity * 0.35) {
      this.state = 'lift';
    } else {
      const s = this.pickDigSpot();
      if (!s) {
        this.cancel();
        const p = g.jobs?.plot;
        if (p?.state === 'dig') g.jobs.updateStand?.(p);
        if (p?.stand) { // the prompt offers the move, and only a new press makes it
          if (pressed) g.moveToStand();
          return;
        }
        this.hint(tk('Nothing left to dig within reach - drive closer to the white outline.'));
        return;
      }
      this.spot = s;
      this.state = 'aim';
    }
    this.t = 0;
    this.heap = null;
    if (!this.hit) this.row = 0;
    this.pace = this.row ? Math.min(MAX_PACE, HIT_PACE + ROW_PACE * (this.row - 1)) : 1;
    this.openLoad();
    this.game.audio?.play('lever', { volume: 0.5 });
  }

  // arm inputs that move the bucket pivot to (x, y, z) in world space with the bucket at phi
  steer(x, y, z, phi, speed = 1) {
    const ex = this.ex, pv = this.pivot();
    const f = ex.fk();
    const yaw = Math.atan2(x - pv.x, z - pv.z);
    const eYaw = wrap(yaw - this.armYaw());
    const r = Math.hypot(x - pv.x, z - pv.z);
    const out = {
      swing: clamp(eYaw * 3, -1, 1) * speed,
      reach: clamp((r - f.r) * 1.6, -1, 1) * speed,
      up: clamp((y - pv.y - f.y) * 1.8, -1, 1) * speed,
      curl: clamp((phi - f.phi) * 1.8, -1, 1),
    };
    out.err = { yaw: Math.abs(eYaw), r: Math.abs(r - f.r), y: Math.abs(y - pv.y - f.y), phi: Math.abs(phi - f.phi) };
    return out;
  }

  // one frame of the cycle: the arm input to apply
  step(dt) {
    const ex = this.ex, g = this.game, T = g.world.terrain;
    this.t += dt;
    const none = { up: 0, reach: 0, curl: 0, swing: 0 };
    const next = (s) => { this.state = s; this.t = 0; };
    switch (this.state) {
      case 'aim': {
        let landing = false;
        if (this.recount && this.auto && !this.quotaMet) {
          if (this.loaded) { // the rest of the last bucket has landed, and it was enough
            this.auto = this.queued = this.recount = false;
            next('rest');
            this.endRow();
            return none;
          }
          landing = g.truck.load() + (g.dirt?.fallingFrom(ex) ?? 0) >= g.jobs.loadTarget(); // it may be: no cut before it is down
        }
        const s = this.spot, gy = T.heightAt(s.x, s.z);
        let o = this.steer(s.x, gy + TEETH_BELOW_PIVOT + 0.5, s.z, PHI_CUT);
        // swing back above the heaps, not through them
        if (o.err.yaw > 0.3 && this.quotaMet) o = this.steer(s.x, g.jobs.plot.lotLevel + OVER_HEAPS, s.z, PHI_HOLD);
        if (!landing && ((o.err.yaw < 0.07 && o.err.r < 0.45 && o.err.y < 0.45 && o.err.phi < 0.35) || this.t > (this.quotaMet ? 7 : 4))) next('cut');
        return o;
      }
      case 'cut': {
        const s = this.spot;
        const depth = Math.max(s.floor - 0.45, T.heightAt(s.x, s.z) - 0.6);
        const o = this.steer(s.x, depth + TEETH_BELOW_PIVOT, s.z, PHI_CUT);
        o.swing *= 0.5;
        if (ex.fill >= ex.capacity * 0.95) next('lift');
        else if (o.err.y < 0.15 || this.t > 2.2) {
          next('scoop');
          this.tellTiming();
        }
        return o;
      }
      case 'scoop': {
        // drag the teeth toward the cab at cutting depth, curling as the bucket fills
        const s = this.spot, pv = this.pivot();
        const k = Math.min(1, (this.t * (ex.speedBoost || 1) * this.pace) / 2.4);
        const d = Math.hypot(s.x - pv.x, s.z - pv.z) || 1;
        const pull = Math.max(0, d - 2.6 * k) / d;
        const depth = Math.max(s.floor - 0.45, T.heightAt(s.x, s.z) - 0.55) + 0.25 * k;
        const phi = PHI_CUT + (PHI_HOLD - PHI_CUT) * Math.max(0, (k - 0.35) / 0.65);
        const o = this.steer(pv.x + (s.x - pv.x) * pull, depth + TEETH_BELOW_PIVOT, pv.z + (s.z - pv.z) * pull, phi);
        o.swing = 0;
        if ((k >= 1 && ex.fk().phi < PHI_HOLD + 0.3) || ex.fill >= ex.capacity * 0.97 || this.t > 4) next('lift');
        return o;
      }
      case 'lift': {
        const b = this.bed();
        this.heap ??= this.findHeap(true);
        const pv = this.pivot(), f = ex.fk();
        const top = this.heap ? this.overHeap(this.heap).y : b ? b.y + 1.9 : pv.y + 0.5;
        const o = { swing: 0, reach: 0, up: clamp((top - pv.y - f.y) * 1.8, -1, 1), curl: clamp((PHI_HOLD - f.phi) * 1.8, -1, 1) };
        // clear of the pit the swing can start: the rest of the lift happens on the way to the truck
        if (top - pv.y - f.y < (this.heap ? 0.8 : 1.5) || this.t > 3) {
          if (this.heap) { next('swing'); return o; }
          if (!b) { this.cancel(); return none; }
          if (!this.inReach(b)) {
            if (!g.fetchTruck?.()) this.hint(tk('Bring the dump truck within reach of the arm - the bucket waits for it.'));
            if (this.t > 3) this.t = 2.5;
            return o;
          }
          next('swing');
        }
        return o;
      }
      case 'swing': {
        if (this.heap) {
          const h = this.overHeap(this.heap);
          const o = this.steer(h.x, h.y, h.z, PHI_HOLD);
          if (o.err.yaw < 0.08 && o.err.r < 0.4) next('dump');
          else if (this.t > 8) this.cancel(); // something holds the arm: never drop the soil just anywhere
          return o;
        }
        const b = this.bed();
        if (!b) { this.cancel(); return none; }
        const o = this.steer(b.x, b.y + 1.9, b.z, PHI_HOLD);
        const dp = ex.dropPoint(this._d);
        if ((this.overBed(dp.x, dp.z, -0.3) && o.err.yaw < 0.12) || this.t > 5) next('dump');
        return o;
      }
      case 'dump': {
        const b = this.bed(), h = this.heap && this.overHeap(this.heap, true);
        const o = h ? this.steer(h.x, h.y, h.z, PHI_DUMP) : b ? this.steer(b.x, b.y + 1.9, b.z, PHI_DUMP) : { ...none, curl: 1 };
        o.curl = Math.max(o.curl, 0.6);
        if ((ex.fill < 0.01 && this.t > 0.5) || this.t > 3.5) {
          next('rest');
          const { loaded } = this;
          // no press is no miss once the truck has its load
          const flawless = this.hit || (loaded && !this.queued && !this.holding && !this.auto);
          this.kept = flawless ? this.row || this.kept : 0;
          // locked on: the truck has what this trip needs, so the player is up again
          if (this.auto && !this.quotaMet && loaded) this.auto = false;
          else if (this.queued || this.holding || this.auto) {
            this.start();
            this.recount = this.auto && this.active;
          }
          if (this.state === 'rest') this.endRow();
        }
        return o;
      }
      case 'rest': {
        const f = ex.fk();
        const o = { swing: 0, reach: 0, up: 0, curl: clamp((PHI_REST - f.phi) * 1.8, -1, 1) };
        if (Math.abs(PHI_REST - f.phi) < 0.2 || this.t > 1.2) next('idle');
        return o;
      }
      default:
        return none;
    }
  }

  // green once the bucket is over the marked place
  paintRing(over) {
    const m = this.ring.material;
    m.color.setRGB(over ? 0.35 : 2.2, over ? 2.2 : 1.6, over ? 0.6 : 0.2);
    m.opacity = 0.55 + 0.3 * Math.sin(this.game.time * 6);
  }

  // once per contract, with the first soil that lands beside the pit
  tellHeap() {
    const p = this.game.jobs.plot;
    if (p.heapTold) return;
    p.heapTold = true;
    this.hintT = this.game.time;
    this.game.hint?.(t('Enough hauled - the crew clears the rest.'));
  }

  // every frame, whoever is driving: the body marker, auto-aim while dumping, the spill nudge
  update(dt, armInput) {
    const ex = this.ex, g = this.game;
    const show = g.active === ex && ex.mode === 'dig' && ex.fill > 0.08 && g.truck;
    // no marker over a truck that cannot take the bucket
    const heaping = !!this.heap || ((show || ex.spillRate > 0.01) && this.heaping);
    this.ring.visible = !!show && (!heaping || !!this.heap);
    let dp = null, green = false;
    if (show || ex.spillRate > 0.01) dp = ex.dropPoint(this._d);
    if (show && this.heap) {
      const h = this.heap, over = Math.hypot(dp.x - h.x, dp.z - h.z) < 0.8;
      this.ring.position.set(h.x, g.world.terrain.heightAt(h.x, h.z) + 0.15, h.z);
      this.paintRing(green = over);
    } else if (show && !heaping) {
      const b = this.bed();
      const over = this.overBed(dp.x, dp.z);
      this.ring.position.set(b.x, b.rim, b.z);
      this.ring.rotation.z = -b.tr.heading;
      this.paintRing(green = over);
      // forgiving aim: opening the bucket near the body pulls the swing onto it
      if (armInput && armInput.curl > 0.3 && !over && this.overBed(dp.x, dp.z, 1.4)) {
        const pv = this.pivot();
        const e = wrap(Math.atan2(b.x - pv.x, b.z - pv.z) - this.armYaw());
        armInput.swing = clamp(armInput.swing + clamp(e * 2.5, -0.6, 0.6), -1, 1);
      }
    }
    this.watchTiming(dt, green);
    // soil leaving the bucket outside the body and outside the pit
    if (ex.spillRate > 0.01 && dp) {
      const p = g.jobs?.plot;
      const inPit = p && p.inPit && p.inPit(dp.x, dp.z, 0.6);
      if (!inPit && !this.overBed(dp.x, dp.z, 0.2)) {
        this.spilled += ex.spillRate * dt;
        if (this.spilled > 0.15) {
          this.spilled = 0;
          if (heaping) this.tellHeap();
          else this.hint(tk('Soil spilled - open the bucket only over the truck body.'));
        }
      }
    } else this.spilled = Math.max(0, this.spilled - dt * 0.05);
  }
}

// Turns the continuous cut into discrete, readable moments for feedback:
// - 'bite' the instant the teeth start taking soil (thud, dust, a nudge of camera shake)
// - 'scoop' with the volume once the bucket has stopped taking soil for a moment
//   (the floating "+0.8 m³")
// Pure state machine so it can be unit tested without a renderer.
export class ScoopFeel {
  constructor({ gap = 0.35, minScoop = 0.04, minBiteRate = 0.09 } = {}) {
    this.gap = gap; // seconds without soil that end a scoop (and re-arm the bite)
    this.minScoop = minScoop; // smaller nibbles are not worth a number
    this.minBiteRate = minBiteRate; // m³/s, equivalent to 0.0015 m³ per step at 60 Hz
    this.idle = gap;
    this.armed = true;
    this.vol = 0;
    this.dustT = 0;
    this.out = { bite: false, dust: false, scoop: 0 };
  }

  reset() {
    this.idle = this.gap;
    this.armed = true;
    this.vol = 0;
    this.dustT = 0;
  }

  // removed: m³ that went into the bucket this frame
  update(dt, removed) {
    const o = this.out;
    o.bite = false;
    o.dust = false;
    o.scoop = 0;
    if (removed > 0) {
      if (this.armed && removed >= this.minBiteRate * dt) {
        o.bite = true;
        this.armed = false;
      }
      this.idle = 0;
      this.vol += removed;
      this.dustT -= dt;
      if (o.bite || this.dustT <= 0) {
        o.dust = true;
        this.dustT = 0.11;
      }
      return o;
    }
    this.idle += dt;
    if (this.idle >= this.gap) this.armed = true;
    if (this.idle >= this.gap && this.vol > 0) {
      if (this.vol >= this.minScoop) o.scoop = this.vol;
      this.vol = 0;
    }
    return o;
  }
}
