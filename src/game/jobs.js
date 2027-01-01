import { craneParking, craneReachesAny, craneStandsWell, nextStand } from './parking.js';
import { placementScore, starBonus } from './placement-score.js';
import { Haul, haulPay, haulStep } from './haul.js';
import { Potholes } from './potholes.js';
import { Gravel } from './gravel.js';
import { Pace } from './pace.js';
import { MAT } from '../world/terrain.js';
import { MIN_TIP, tippable } from '../vehicles/truck.js';
// Contracts: which plot is being built, what has to be done next, and the money.
import * as THREE from 'three';
import { Plot, SLOT_R, lugAt } from './plot.js';
import { EXTRAS } from './extras.js';
import { COLOR_PRICE } from './house-colors.js';
import { FINDS, FIND_PAY, FINDS_BONUS } from './finds.js';
import { PLOTS, ZONES, PLANT_BAY, streetAfter, streetPlots } from '../world/layout.js';
import { DESIGNS } from './designs.js';
import { PERFECT_ROW } from './achievements.js';
import { SEAL_SHARE, ALL_SEALS, sealSeconds, sealsEarned, sealCount, cleanSeals } from './seals.js';
import { clamp, formatMoney } from '../core/util.js';
import { t, tk } from '../core/i18n.js';
import { later } from '../core/session.js';
import { deviceInUse } from '../core/input.js';

// what the supplier's flatbed brings, per crane phase (whole sentences, so they translate well)
const DELIVERY_TEXT = {
  'Set the wall panels': [tk('The supplier is bringing the wall panels.'), tk('The wall panels have arrived. Set them with the crane.')],
  'Set the roof': [tk('The supplier is bringing the roof.'), tk('The roof has arrived. Set it with the crane.')],
  'Set the roof slabs': [tk('The supplier is bringing the roof slabs.'), tk('The roof slabs have arrived. Set them with the crane.')],
  'Set the ground-floor walls': [tk('The supplier is bringing the ground-floor walls.'), tk('The ground-floor walls have arrived. Set them with the crane.')],
  'Set the floor slabs': [tk('The supplier is bringing the floor slabs.'), tk('The floor slabs have arrived. Set them with the crane.')],
  'Set the upper walls': [tk('The supplier is bringing the upper walls.'), tk('The upper walls have arrived. Set them with the crane.')],
};

const HOOK_R = 1.6; // m, how far beside its lugs an element can still be hooked on

export const deliveryText = phase => DELIVERY_TEXT[phase?.title] || DELIVERY_TEXT['Set the wall panels'];

export const PRICES = {
  spoilPerM3: 45,
  pitDone: 1500, // for the whole pit; the big ones pay a part of it on the way
  pitStage: 300,
  slabDone: 1800,
  element: 300,
  perfect: 200,
  streakStep: 50, // on top for every perfect fit in a row, from the second one on
  streakMax: 250,
};

// What the nth perfect fit in a row adds (before the valley multiplier), and how high it sounds:
// a semitone per step, as long as the money grows too.
const STREAK_STEPS = PRICES.streakMax / PRICES.streakStep;
const streakStep = (run) => Math.min(run - 1, STREAK_STEPS);
export const streakBonus = (run) => PRICES.streakStep * streakStep(run);
const LONG_ROW = STREAK_STEPS + 1; // from this fit on the pay stays the same: the row is about the medal now
// The whole payment for it, before the valley multiplier.
const perfectPay = (run) => PRICES.element + PRICES.perfect + streakBonus(run);
const stepRate = (step) => 2 ** (step / 12);
export const streakRate = (run) => stepRate(streakStep(run));

// Every pit but the first, short one pays `pitStage` at these shares of its target and the rest when it is
// done. The sound climbs towards the one of the finished pit.
export const PIT_STAGES = [0.25, 0.5, 0.75];
const STAGE_NOTES = [-8, -5, -3]; // semitones below it

// Paid once in a career, on the spot: the first bucket in the truck and the first full load. The
// money starts moving seconds into the first job, long before the first trip to the yard.
export const STARTERS = { bucket: 250, load: 250 };
const SPOIL_SLACK = 0.2; // m³ lost on the way that nobody has to drive back for
const LITRE = 0.001; // m³: the film of soil a tipped body keeps is not worth another trip
const SPOIL_SCRAP = 0.2; // m³: crumbs that trickle out late are added to the next delivery message
const SPOIL_PAY_S = 1.4; // a long tip pays out in slices this far apart

const WISHES = PLOTS.length - 1; // wishes in a full valley: every plot but the first
const WISH_SHARE = 0.1, HARD_SHARE = 0.25; // of the contract, for a fulfilled wish
const WISH_FITS = 3, HARD_FITS = 5; // perfect fits in a row
const WISH_WASTE = 0.5; // m³ of concrete; the hard wish allows none

const RECORD_SHARE = 0.05; // of the contract, for building a design faster than ever before

const SLAB_SLACK = 0.04; // m³ a slab may lack: the card already reads 6.0 / 6, and nobody drives back for a splash

const slabComplete = p => p.poured >= p.pourTarget - SLAB_SLACK;

// Does the drum hold what this slab takes in one trip?
export const drumReady = (mixer, plot) => mixer.load >= concreteGoal(mixer, plot) - SLAB_SLACK;

// HUD bars round to whole percentages. Only a satisfied quota can fill one.
function quotaProgress(value, target, complete) {
  return complete ? 1 : clamp(value / target, 0, 0.99);
}

export function pourProgress(p) {
  return quotaProgress(p.poured, p.pourTarget, slabComplete(p));
}

function volumeItem(text, value, target, progress) {
  const shown = progress === 1 ? target : Math.min(value, target - 0.1);
  return { text, progress, label: shown.toFixed(1) + ' / ' + target + ' m³' };
}

// How much the drum should hold for this slab. Concrete still falling from the chute counts as poured.
export function concreteGoal(mixer, plot) {
  if (plot?.state !== 'pour') return mixer.capacity;
  return Math.min(mixer.capacity, Math.max(0, plot.pourTarget - plot.poured - (mixer.airborne || 0)));
}

// Stay at the chute during automatic filling, but allow a usable partial load to leave.
// One the crew has parked at the plant fills up first, whatever is left in its drum.
export function needsConcrete(mixer, plot) {
  const goal = concreteGoal(mixer, plot);
  return mixer.loading || mixer.waiting ? mixer.load < goal : mixer.load < Math.min(0.5, goal - SLAB_SLACK / 2);
}

const PARKED_S = 0.5; // s the crane has to stand before it counts as parked: changing gear is no stop

// The flatbed with the parts for the next crane phase sets off when this many are left to set, or sooner if the
// player would be done before it is there.
const SEND_AHEAD = 2, SEND_FAST = 4;
const TRIP_SPARE = 2; // s it may be early
const PULL_UP = 6.5; // s from where it waits to the driveway, and a little to spare
const TELL_LATER = 5; // s: the parts that have just arrived have a banner of their own

export class Jobs {
  constructor(game) {
    this.game = game;
    this.street = game.world.street || 0; // the plot signs already name its houses
    this.plots = streetPlots(this.street).map((d, i) => new Plot(game, d, i));
    this.current = 0;
    this.money = 0;
    this.earned = 0;
    this.stats = { dug: 0, hauled: 0, smoothHauls: 0, bestSmoothRun: 0, poured: 0, lifted: 0, perfect: 0, bestPerfectRun: 0, timed: 0, bestTimedRow: 0, bestValleyStars: 0, bestValleyWishes: 0, hardWishes: 0, built: 0, bestTimes: {}, seals: {} };
    this.priorWishes = 0; // the wishes to beat in this valley
    this.perfectRun = 0; // perfect fits in a row, across phases, plots and valleys
    this.cycle = 0;
    // a new pit: 'bring' until the crew has brought the machines, 'seat' until the player sits in the excavator
    this.upNext = null;
    this.pendingSpoil = null;
    this.notifiedWaste = false;
    this._measureT = 0;
    this.starters = []; // starter bonuses already paid
    this.finds = []; // ids of the FINDS dug up so far, in every valley
    this.craneStill = Infinity; // s the crane has stood
    this._parked = null; // where the crane was last looked at, and whether it stands well there
    this._scoop = null; // where the bucket last cut into the pit, until the next measurement
    this.haul = new Haul(this);
    this.potholes = new Potholes(this);
    this.gravel = new Gravel(this);
    this.pace = new Pace(); // of the player with the crane; not saved, two parts are a good start
    this._tellT = 0; // s until the load on the road is mentioned
  }

  // Counted from the street of this valley, not from its number: an older save may have another one there.
  get nextStreet() {
    return streetAfter(this.street);
  }

  get plot() {
    return this.plots[this.current] || null;
  }

  start() {
    const p = this.plot;
    if (!p || p.state !== 'locked') return;
    p.startDig();
    this.upNext = 'seat';
  }

  plotNear(x, z) {
    for (const p of this.plots) if (p.inLot(x, z, 6)) return p;
    return null;
  }

  inSpoilYard(x, z, margin = 0) {
    const s = ZONES.spoil;
    return Math.abs(x - s.x) < s.w / 2 + margin && Math.abs(z - s.z) < s.d / 2 + margin;
  }

  // Once the excavator has nothing left in reach, `p.stand` is where the rest of the pit can be dug
  // from ({ x, z, heading }). It stays until the excavator digs again or has driven there.
  updateStand(p) {
    const g = this.game, ex = g.excavator;
    if (!ex?.assist || p.dug >= p.digTarget) { p.stand = null; return; }
    if (g.active !== ex || ex.assist.active || g.moving) return;
    const there = !!p.stand && Math.hypot(ex.pos.x - p.stand.x, ex.pos.z - p.stand.z) < 1.5;
    if (ex.assist.pickDigSpot()) {
      if (there || ex.mode === 'dig') p.stand = null;
      return;
    }
    if ((p.stand && !there) || g.time < (p.standT ?? 0)) return;
    p.stand = nextStand(p, ex, g.truck)?.excavator || null;
    if (p.stand) p.stand.label = tk('Next digging spot');
    else p.standT = g.time + 8; // no free stand: look again later
  }

  spoilNeeded(p) {
    // Remove subtraction noise and the last film so an exact final load meets the target.
    const needed = Math.round((p.spoilTarget - SPOIL_SLACK - p.spoil) * 1e10) / 1e10;
    return needed < LITRE ? 0 : needed;
  }

  // The truck's back is where its soil counts as delivered (see onDeposit()).
  truckAtYard() {
    const tr = this.game.truck;
    if (!tr?.pos || !tr.spills) return false;
    const back = tr.toWorld(0, -4.6);
    return this.inSpoilYard(back.x, back.z, 4);
  }

  // What the yard still needs from this plot, once the soil in the air has landed there.
  yardNeeds() {
    const p = this.plot;
    if (p?.state !== 'dig') return 0;
    return Math.max(0, this.spoilNeeded(p) - (this.truckAtYard() ? this.game.truck.airborne : 0));
  }

  // Is this load worth the way to the yard? Only one that the TIP button takes there.
  soilForYard(load) {
    const needed = this.yardNeeds();
    return needed > 0 && tippable(load) && (load > 4 || load >= needed);
  }

  // Does what is in the truck and falling from it finish the quota?
  get lastLoad() {
    const p = this.plot, tr = this.game.truck, needed = p?.state === 'dig' ? this.spoilNeeded(p) : 0;
    return needed > 0 && tr.load() + tr.airborne >= needed - LITRE / 2;
  }

  // Does the mixer hold all the slab still takes, or as much as fits in?
  concreteForSlab(mixer) {
    const p = this.plot;
    return p?.state === 'pour' && mixer.load > 0 && mixer.load >= concreteGoal(mixer, p) - SLAB_SLACK;
  }

  // Does the pit need the truck back: empty, out of the excavator's reach and more spoil to haul?
  get truckWanted() {
    const { truck, excavator: ex } = this.game;
    return !!truck?.heap && !!ex?.assist && this.yardNeeds() > 0 && !tippable(truck.load())
      && !truck.unloading && !ex.assist.inReach(ex.assist.bed());
  }

  // The truck has enough aboard to go to the yard. Once there, the arrow stays until the tip has ended.
  yardTrip() {
    const enough = this.soilForYard(this.game.active.heap.volume());
    // (undefined after a reload: the tip that was running goes on)
    this._yardTrip = enough || (this._yardTrip !== false && this.truckAtYard() && this.game.truck.unloading);
    return this._yardTrip;
  }

  // Spoil the truck should carry on this trip: what the plot still needs, but enough to tip, or a full body.
  loadTarget() {
    const p = this.plot;
    const full = this.game.truck.capacity * 0.9;
    // Keep a positive loading goal for tutorial progress and bonuses after quota.
    const needed = p ? this.spoilNeeded(p) : 5;
    return needed ? Math.min(full, Math.max(MIN_TIP, needed)) : full;
  }

  // What a starter bonus is worth now (0 once it was paid).
  starterPay(id) {
    return this.starters.includes(id) ? 0 : Math.round(STARTERS[id] * this.payMultiplier());
  }

  payStarters(bucketOnly = false) {
    const tr = this.game.truck;
    if (!tr || this.starters.length >= 2) return;
    if (bucketOnly && (this.starters.includes('bucket') || this.plot?.state !== 'dig')) return;
    const load = tr.load();
    const id = load > 0.3 && !this.starters.includes('bucket') ? 'bucket' : !bucketOnly && load >= this.loadTarget() && !this.starters.includes('load') ? 'load' : null;
    if (!id) return;
    this.starters.push(id);
    // The labelled toast confirms the credit. Leave the world label for bucket volume.
    this.pay(STARTERS[id], id === 'bucket' ? t('First bucket loaded!') : t('Truck loaded!'));
    this.game.audio?.play('cashBig', { volume: 0.6 });
  }

  // Pays each stage the pit has reached, once and in order; soil falling back in changes nothing.
  payPitStages(p) {
    if (!p.index) return;
    while (p.pitStage < PIT_STAGES.length && p.dug >= PIT_STAGES[p.pitStage] * p.digTarget) {
      const i = p.pitStage++;
      p.stagesPaid++;
      this.pay(PRICES.pitStage, t('Pit {n}% dug', { n: PIT_STAGES[i] * 100 }));
      this.game.audio?.play('stageDone', { volume: 0.7, rate: stepRate(STAGE_NOTES[i]), vary: false });
    }
  }

  // ---------- events ----------
  onDeposit(x, z, vol, mat) {
    // gravel is no spoil (while a pit is dug, none of it comes from the chute)
    if (mat === MAT.GRAVEL && this.plot?.state !== 'dig') {
      this.gravel?.onDeposit(x, z, vol);
      return;
    }
    // a load tipped right at the yard's edge still counts
    if (this.inSpoilYard(x, z, 4)) {
      const p = this.plot;
      if (p && p.state === 'dig') p.spoil += vol;
      if (this.truckAtYard()) this.haul?.delivered(this.game.truck);
      this.stats.hauled += vol;
      const slice = this.pendingSpoil ??= { base: 0, vol: 0, age: 0 };
      slice.base += vol * PRICES.spoilPerM3;
      slice.vol += vol;
      slice.remaining = Math.min(0.6, SPOIL_PAY_S - slice.age);
      slice.pos = { x, y: this.game.world.terrain.heightAt(x, z), z };
    }
  }

  onDug(vol, at) {
    this.stats.dug += vol;
    // soil taken out of the pit counts toward it, even if some falls back in later
    const p = this.plot;
    if (p && p.state === 'dig' && at && p.inPit(at.x, at.z, 0.6)) {
      p.dugVol = (p.dugVol || 0) + vol;
      if (!p.found) (this._scoop ??= new THREE.Vector3()).copy(at);
    }
  }

  // What lies in a plot's pit: two valleys hold one of each.
  findIn(p, cycle = this.cycle) {
    return FINDS[(this.plots.indexOf(p) + cycle * this.plots.length) % FINDS.length];
  }

  // Where a find can still be dug up -> { plot: 1..6, next: in the next valley }. Null when its pit in
  // this valley is already closed (older saves): it then only comes back in the valley after the next.
  findPlace(find) {
    const open = this.plots.findIndex((p) => this.findIn(p) === find && !p.found && (p.state === 'locked' || p.state === 'dig'));
    if (open >= 0) return { plot: open + 1, next: false };
    const later = this.plots.findIndex((p) => this.findIn(p, this.cycle + 1) === find);
    return later >= 0 ? { plot: later + 1, next: true } : null;
  }

  // Once per pit. A find seen in an earlier valley pays again, the collection only counts it once.
  collectFind(p, at) {
    const g = this.game, find = this.findIn(p);
    p.found = true;
    const fresh = !this.finds.includes(find.id);
    if (fresh) this.finds.push(find.id);
    const { x, y, z } = g.finds?.show(find, at) || at;
    const paid = this.pay(FIND_PAY, '', { x, y: y - 4.2, z }, t(find.title)); // rises just below it
    g.hud?.find?.(find, paid, this.finds.length);
    g.audio?.play('perfect', { volume: 0.8 });
    if (fresh && this.finds.length === FINDS.length) {
      this.pay(FINDS_BONUS, t('All {n} finds collected!', { n: FINDS.length }));
      g.audio?.play('cashBig', { volume: 0.8 });
      g.sdk?.happytime();
    }
    g.save?.mark(true);
  }

  onPoured(plot, vol) {
    this.stats.poured += vol;
    if (this.game.mixer) this.haul?.delivered(this.game.mixer);
  }

  // `run`: how many in a row
  onSmoothHaul(run, v) {
    this.stats.smoothHauls++;
    this.stats.bestSmoothRun = Math.max(this.stats.bestSmoothRun || 0, run);
    const label = run >= 2 ? t('Smooth haul x{n}', { n: run }) : t('Smooth haul');
    this.pay(haulPay(run), label, { x: v.pos.x, y: v.y + 3.4, z: v.pos.z }, label);
    this.game.audio?.play('perfect', { volume: 0.8, rate: stepRate(haulStep(run)), vary: false });
  }

  // Gravel for the driveway: the same bonus, but neither the row nor the counters of the spoil hauls.
  onSmoothGravel(run, v) {
    this.pay(haulPay(run), t('Smooth haul'), { x: v.pos.x, y: v.y + 3.4, z: v.pos.z }, t('Smooth haul'));
    this.game.audio?.play('perfect', { volume: 0.8, vary: false });
  }

  assignWish(p) {
    if (!p.index) return;
    const kind = ['waste', 'fits', 'stores'][(p.index - 1 + this.cycle) % 3];
    p.wish = { kind, state: 'open', progress: 0 };
  }

  // Can the player still choose between the normal and the hard wish? Not once the first scoop is dug.
  wishOpen(p) {
    if (p?.wish?.state !== 'open' || p.state !== 'dig' || p.dugVol > 0) return false;
    if (p.wish.kind !== 'fits') return true;
    const { total } = placementScore(p);
    return total - p.elements.filter(el => el.state === 'placed').length >= HARD_FITS;
  }

  // The player's choice; false when it is too late for one.
  chooseWish(p, hard) {
    if (!this.wishOpen(p)) return false;
    p.wish.hard = hard;
    this.game.save?.mark(true);
    return true;
  }

  wishShare(hard) {
    return hard ? HARD_SHARE : WISH_SHARE;
  }

  // What a fulfilled wish adds to the contract, in this valley.
  wishPay(p, hard = !!p.wish.hard) {
    return Math.round(this.contractPay(p) * this.wishShare(hard));
  }

  wishTitle(p) {
    return p.wish.hard ? t('Hard wish') : t('Client wish');
  }

  // The goal on its own, for the choice between the two.
  wishOffer(p, hard) {
    const { kind } = p.wish;
    if (kind === 'fits') return t('Perfect fits in a row') + ': ' + (hard ? HARD_FITS : WISH_FITS);
    if (kind === 'stores') return hard ? t('Move no cone, barrier or reel, every haul smooth') : t('Keep cones, barriers and reels in place');
    return hard ? t('Spill no concrete at all') : t('Concrete waste') + ' ≤ ' + WISH_WASTE + ' m³';
  }

  resolveWish(p, done) {
    if (p.wish?.state !== 'open') return;
    p.wish.state = done ? 'done' : 'missed';
    this.game.hud?.toast(done ? t('Wish fulfilled') : t('Wish missed'), this.wishGoal(p), done ? 'money' : '');
    this.game.save?.mark();
  }

  wishGoal(p) {
    const w = p.wish;
    if (w.kind === 'fits') return t('Perfect fits in a row') + ' ' + w.progress + '/' + (w.hard ? HARD_FITS : WISH_FITS);
    if (w.kind === 'stores' && w.hard) return t('Keep everything in place, every haul smooth'); // short: the card has two lines on phones
    if (w.kind === 'stores' || w.hard) return this.wishOffer(p, w.hard);
    // A spill just over the limit mustn't look like an allowed 0.50 on the card or toast.
    const waste = w.progress.toFixed(2);
    if (w.state === 'missed' && waste === '0.50') return t('Concrete waste') + ' > 0.5 m³';
    return t('Concrete waste') + ' ' + waste + '/0.5 m³';
  }

  onStoreMoved(id) {
    const p = this.plot;
    if (p && p.id === id && p.wish?.kind === 'stores') this.resolveWish(p, false);
  }

  // A haul for this plot that was not a smooth one.
  onRoughHaul() {
    const w = this.plot?.wish;
    if (w?.hard && w.kind === 'stores') this.resolveWish(this.plot, false);
  }

  onConcreteWasted(vol) {
    const w = this.plot?.wish;
    if (vol > 0 && w?.kind === 'waste' && w.state === 'open') {
      w.progress += vol;
      if (w.hard || w.progress > WISH_WASTE + 1e-9) this.resolveWish(this.plot, false);
      else this.game.save?.mark();
    }
    if (this.notifiedWaste || !(vol > 0) || this.plot?.state !== 'pour') return;
    const m = this.game.mixer;
    if (m?.onTarget) return; // the driver has put it right while this was falling
    this.notifiedWaste = true;
    const cue = m?.aimAdvice(this.plot);
    if (cue !== 'left' && cue !== 'right') this.game.hint(t('Concrete is landing outside the formwork') + ' · ' + this.aimText(cue));
    else this.game.hint(deviceInUse(this.game) === 'touch'
      ? t('Concrete is landing outside the formwork - push the right stick sideways to aim the chute.')
      : t('Concrete is landing outside the formwork - aim the chute with {a} / {b}.', this.turnKeys()));
  }

  // What the driver of the mixer has to do before the chute can reach the formwork (see Mixer.aimCue).
  aimText(cue) {
    if (cue === 'back') return t('Back up - formwork out of reach');
    if (cue === 'forward') return t('Pull forward - too close to the formwork');
    if (cue === 'align') return t('Turn the rear towards the formwork');
    return t('Stop with the rear at the formwork before you pour');
  }

  pickupCandidate(hook) {
    let best = null, bd = 3;
    for (const p of this.plots) {
      for (const el of p.elements) {
        if (el.state !== 'laydown' && el.state !== 'free') continue;
        if (p.phases[p.phaseIndex] && !p.phases[p.phaseIndex].elements.includes(el.e)) continue;
        const lug = lugAt(el);
        const dh = Math.hypot(hook.x - lug.x, hook.z - lug.z);
        const dv = hook.y - lug.y;
        if (dv < -0.6 || dv > 3.2 || dh > HOOK_R) continue;
        // prefer the closest lug, and the top of a stack
        const score = Math.hypot(dh, dv * 0.6);
        if (score < bd) { bd = score; best = el; el.plot = p; }
      }
    }
    return best;
  }

  prepareHook(el) {
    const p = el.plot;
    if (p) p.removeCollider(el);
    if (p) for (const o of p.elements) if (o !== el && o.ghost && o.state !== 'placed') o.ghost.visible = false;
    if (el.ghost) el.ghost.visible = true;
  }

  onHook(el) {
    this.prepareHook(el);
    this.game.audio?.play('uiTick', { volume: 0.5 });
  }

  // `crane`: the one that let go of it; it takes the help shown here off again (see Crane.untell).
  onRelease(el, crane = null) {
    const p = el.plot;
    if (!p) { el.state = 'free'; return; }
    const chk = p.checkSlot(el);
    if (chk.ok) {
      this.game.haptics?.play(chk.perfect ? 'perfect' : 'fit');
      p.place(el, chk.perfect);
      const w = p.wish;
      if (w?.kind === 'fits' && w.state === 'open') {
        w.progress = chk.perfect ? w.progress + 1 : 0;
        if (w.progress === (w.hard ? HARD_FITS : WISH_FITS)) this.resolveWish(p, true);
      }
      this.stats.lifted++;
      if (chk.perfect) {
        const run = ++this.perfectRun;
        this.stats.bestPerfectRun = Math.max(this.stats.bestPerfectRun || 0, run);
        this.stats.perfect++;
        const streak = this.streakText();
        this.pay(perfectPay(run), streak || t('Perfect fit!'), el.pos, streak);
        // no random pitch here, it would drown the steps
        this.game.audio?.play('perfect', { volume: 0.8, rate: streakRate(run), vary: false });
        this.game.dirt.goldSparks(el, run);
        this.game.crew?.onPerfectFit();
      } else {
        const row = this.perfectRun;
        this.perfectRun = 0;
        const long = row >= LONG_ROW, paid = this.pay(PRICES.element, long ? '' : t('Element set'), el.pos);
        // one message in all: a small phone has no room for a second one beside the direction label
        if (long) this.game.hud?.toast('+' + formatMoney(paid), t('Perfect x{n}: row ended', { n: row }) + ' · ' + t('Best so far: {n}', { n: this.stats.bestPerfectRun }), 'money', 4);
        this.game.audio?.play('placed', { volume: 0.8 });
      }
      this.game.audio?.play('panelDown', { pos: el.pos, volume: 0.9 });
      this.game.dirt.impact(el.pos);
    } else {
      el.state = 'free';
      p.addCollider(el);
      if (el.ghost) el.ghost.visible = false;
      const help = chk.heightHint || (chk.dist >= 2.5 ? '' : chk.dyaw > 0.22 ? this.turnHint() : t('Not quite - line it up with the blue outline.'));
      if (help) crane ? crane.tell(help) : this.game.hint(help);
    }
  }

  // The two keys or bumpers that aim the chute and turn the load.
  turnKeys() {
    const g = this.game;
    if (deviceInUse(g) === 'gamepad') return { a: 'LB', b: 'RB' };
    return { a: g.input.keyLabel('KeyQ'), b: g.input.keyLabel('KeyE') };
  }

  turnHint() {
    return deviceInUse(this.game) === 'touch'
      ? t('Not quite - turn the load with the "{turn}" buttons to match the blue outline.', { turn: t('Turn') })
      : t('Not quite - turn the load with {a} / {b} to match the blue outline.', this.turnKeys());
  }

  // "Perfect x3", once there is a streak to speak of.
  streakText() {
    return this.perfectRun >= 2 ? t('Perfect x{n}', { n: this.perfectRun }) : '';
  }

  // What the pill in the contract card says about the row.
  rowText() {
    if (this.perfectRun >= LONG_ROW) return this.goalText();
    return this.game.crane?.load ? this.offerText() : this.streakText();
  }

  // A long row: the next medal step the career lacks, then its record, or just the count while that is being raised.
  goalText() {
    const n = this.perfectRun, best = this.stats.bestPerfectRun, goal = PERFECT_ROW.find((x) => x > best);
    if (goal) return t('Perfect x{n} · medal at {goal}', { n, goal });
    return n < best ? t('Perfect x{n} · best {best}', { n, best }) : this.streakText();
  }

  // The streak while an element hangs on the hook, with what setting it perfectly pays.
  offerText() {
    const v = formatMoney(Math.round(perfectPay(this.perfectRun + 1) * this.payMultiplier()));
    return this.perfectRun >= 2 ? t('Perfect x{n} · next +{v}', { n: this.perfectRun, v }) : t('Perfect fit: +{v}', { v });
  }

  payMultiplier(cycle = this.cycle) {
    return 1 + 0.25 * (cycle || 0);
  }

  // What a plot's contract pays in this valley, before the star bonus.
  contractPay(p) {
    return Math.round(p.design.pay * this.payMultiplier());
  }

  // Whole seconds the build has taken so far, as shown and compared (0: not begun, or not timed).
  buildTime(p) {
    return p.time > 0 ? Math.max(1, Math.round(p.time)) : 0;
  }

  // The career's fastest build of this design (0: none yet, or this contract is not timed).
  timeToBeat(p) {
    return p.time === null ? 0 : this.stats.bestTimes?.[p.def.design] || 0;
  }

  // Snapshot the targets once per contract. The handover updates both career records
  // before the HUD draws the final second.
  buildTargets(p) {
    if (!p || p.index === 0 || p.time === null) return null;
    const design = p.def.design;
    const seal = this.sealMask(design) & 4 ? 0 : sealSeconds(design);
    const best = this.timeToBeat(p);
    return seal || best ? { seal, best } : null;
  }

  // At the handover: keeps the best time; `p.timed` is what the result card says about it.
  recordTime(p) {
    const time = this.buildTime(p), prior = this.timeToBeat(p);
    if (!time) return 0;
    const faster = !prior || time < prior;
    if (faster) (this.stats.bestTimes ??= {})[p.def.design] = time;
    p.timed = { time, prior, bonus: prior && faster ? Math.round(this.contractPay(p) * RECORD_SHARE) : 0 };
    return p.timed.bonus;
  }

  // The seals the career holds for a design (bits of SEALS).
  sealMask(design) {
    return this.stats.seals?.[design] || 0;
  }

  // At the handover, after recordTime(): the seals this house earns that the career lacks, and what they pay.
  // `p.sealed` is what the result card says about them.
  awardSeals(p) {
    const design = p.def.design, have = this.sealMask(design), { perfect, total } = placementScore(p);
    const earned = sealsEarned({ perfect, total, hard: p.wish?.state === 'done' && !!p.wish.hard, time: p.timed?.time || 0, design });
    const won = earned & ~have, pay = sealCount(won) * Math.round(this.contractPay(p) * SEAL_SHARE);
    if (won) (this.stats.seals ??= {})[design] = have | won;
    p.sealed = { won, pay };
    return pay;
  }

  // The weathervane stands on every finished house of a design with all three seals.
  showMark(p) {
    p.setMark(p.state === 'done' && this.sealMask(p.def.design) === ALL_SEALS);
  }

  // What the next extra of a finished house costs (0 = nothing left to add).
  extraPrice(p) {
    const step = p.state === 'done' && EXTRAS[p.extras];
    return step ? Math.round(this.contractPay(p) * step.share) : 0;
  }

  // Another colour for a finished house; going back to the original is free.
  colorPrice(id) {
    return id ? Math.round(COLOR_PRICE * this.payMultiplier()) : 0;
  }

  // Pay a base amount scaled by the valley multiplier; returns what was credited.
  // `label` goes above the amount rising at `pos`.
  pay(amount, reason, pos = null, label = '') {
    return this.credit(Math.round(amount * this.payMultiplier()), reason, pos, label);
  }

  // Credit an exact, already-scaled amount (e.g. the rewarded-ad payout bonus).
  credit(amount, reason, pos = null, label = '') {
    this.money += amount;
    this.earned += amount;
    if (reason) this.game.hud?.toast('+' + formatMoney(amount), reason, 'money');
    if (pos) this.game.hud?.floatMoney(amount, pos, label);
    if (amount >= 250) this.game.hud?.coinBurst(amount);
    this.game.audio?.play('cash', { volume: 0.6 });
    this.game.save?.mark();
    return amount;
  }

  // ---------- per-frame ----------
  update(dt) {
    const p = this.plot;
    this.craneStill = Math.abs(this.game.crane?.speed) >= 0.3 ? 0 : this.craneStill + dt;
    this.haul?.update(dt);
    this.potholes?.update(dt);
    this.gravel?.update(dt);
    const slice = this.pendingSpoil;
    if (slice) {
      slice.remaining -= dt;
      slice.age += dt;
      if (slice.remaining <= 0) {
        // Clear before credit marks the save so a paid slice can never replay.
        this.pendingSpoil = null;
        const tip = this._tip || (this._tip = { paid: 0, vol: 0, idle: 0 });
        const due = slice.base * this.payMultiplier() + (this.spoilDue || 0), paid = Math.round(due);
        this.spoilDue = Math.max(0, due - paid); // what rounding took off comes with the next slice
        if (paid) tip.paid += this.credit(paid, '', slice.pos);
        tip.vol += slice.vol;
        tip.idle = 0;
      }
    } else if (this._tip?.vol > SPOIL_SCRAP && !(this.truckAtYard() && this.game.truck.unloading) && (this._tip.idle += dt) > 0.6) {
      this.game.hud?.toast('+' + formatMoney(this._tip.paid), t('{v} m³ of spoil delivered', { v: this._tip.vol.toFixed(1) }), 'money');
      this.game.haptics?.play('tip');
      this._tip = null;
    }
    if (!p) return;
    if (p.time > 0 || (p.time === 0 && p.dugVol > 0)) p.time += dt - (this.gravel?.hold(dt) || 0);
    switch (p.state) {
      case 'dig': {
        this._measureT -= dt;
        if (this._measureT <= 0) {
          this._measureT = 0.25;
          p.measurePit();
          this.payPitStages(p);
          this.updateStand(p);
          this.payStarters();
          if (!p.found) {
            if (this._scoop && p.dug >= p.digTarget / 2) this.collectFind(p, this._scoop);
            else this.game.finds?.prepare(this.findIn(p));
          }
          this._scoop = null;
        }
        if (p.dug >= p.digTarget && this.spoilNeeded(p) === 0) {
          this.stats.pits = (this.stats.pits || 0) + 1;
          this.pay(PRICES.pitDone - PRICES.pitStage * (p.stagesPaid || 0), t('Foundation pit finished'));
          this.game.clearExcavation(p);
          p.startPour();
          const waiting = this.game.stageMixer?.(p);
          this.game.hud?.banner(t('Pit done!'), waiting
            ? t('The crew levelled the floor, cleared the heaps and set up the formwork. The mixer is waiting at the plant.')
            : t('The crew levelled the floor, cleared the heaps and set up the formwork. Bring concrete from the plant.'));
          this.game.audio?.play('stageDone', { volume: 0.8 });
          this.game.save?.mark(true);
        }
        break;
      }
      case 'pour':
        p.updatePour(dt);
        if (slabComplete(p)) {
          p.poured = Math.max(p.poured, p.pourTarget);
          this.game.haptics?.play('pour');
          p.startCure();
          this.game.audio?.play('stageDone', { volume: 0.8 });
        }
        break;
      case 'cure':
        p.cureTimer += dt;
        p.updatePour(dt);
        if (p.cureTimer > 2.5) {
          p.finishSlab();
          this.game.clearMixer?.(); // left before the last of the concrete had landed
          this.pay(PRICES.slabDone, t('Slab poured'));
          this.requestDelivery(p, 0);
          this.game.save?.mark(true);
        }
        break;
      case 'delivery':
        break;
      case 'finish':
        if (p.updateFinish(dt)) this.completePlot(p);
        break;
      case 'done':
      case 'locked':
        break;
      default: {
        // element phases
        const left = p.remaining(), { crane, active } = this.game;
        this.pace.update(dt, p.phases[p.phaseIndex], left, !!crane && active === crane && crane.mode === 'work');
        if (left === 0) {
          if (p.phaseIndex + 1 < p.phases.length) {
            this.requestDelivery(p, p.phaseIndex + 1);
            this.game.audio?.play('stageDone', { volume: 0.8 });
          } else {
            p.startFinish();
            this.game.audio?.play('stageDone', { volume: 0.8 });
          }
          this.game.save?.mark(true);
        } else if (p.phaseIndex + 1 < p.phases.length) {
          this.planDelivery(p, left, dt);
        } else if (!p.nextHouse) {
          // Give the delivery, resident and merged panels separate upload windows.
          p.prepTime = (p.prepTime || 0) + dt;
          if (!p.nextHome && p.prepTime >= 0.3) p.prepareHome();
          else if (p.prepTime >= 0.6) p.prepareHouse();
        }
      }
    }
  }

  // The crane needs the parts of phase `idx` now.
  requestDelivery(p, idx, saved) {
    const d = this.game.delivery;
    const ahead = !saved && !!d?.release && p.shipment?.phaseIndex === idx; // announced when it set off
    p.state = 'delivery';
    p.pendingPhase = idx;
    p.layTimber(idx);
    if (!saved && !ahead) this.game.hud?.banner(t('Delivery on its way'), t(deliveryText(p.phases[idx])[0]), 3.5);
    const arrive = () => this.unloaded(p, idx);
    if (!d) { arrive(); return; }
    if (saved) { d.resume(p, arrive, saved); return; }
    if (ahead) {
      d.release();
      if (this._tellT > 0) this.tellAhead(p, idx);
    } else d.dispatch(p, arrive);
    // the player can only wait now: a good moment to mention tomorrow, once the banner is gone
    later(() => { if (p.state === 'delivery') this.game.meta?.teaseTomorrow(); }, ahead ? 1200 : 4200);
  }

  // The crane works on this phase and there is a next one: when does its load set off, and when does it pull up?
  planDelivery(p, left, dt) {
    const d = this.game.delivery;
    if (!d) return;
    if (p.shipment) {
      if (this._tellT > 0 && (this._tellT -= dt) <= 0) this.tellAhead(p, p.phaseIndex + 1);
      if (left === 1 && d.holding && (this.pace.due() < PULL_UP || p.activeElements().some((el) => el.state === 'hooked'))) d.call();
      return;
    }
    if (left > SEND_FAST) return;
    const due = this.pace.due(), late = due < Infinity && due < d.tripTime(p) + TRIP_SPARE;
    // after a small phase the flatbed is still driving off: a second one follows, but only when time is short
    if (d.state === 'idle' ? left <= SEND_AHEAD || late : late && d.emptied) this.sendAhead(p, p.phaseIndex + 1);
  }

  // The crane is still busy with the last parts: the next ones wait down the road until they are done.
  sendAhead(p, idx, saved) {
    const d = this.game.delivery, arrive = () => this.unloaded(p, idx);
    p.pendingPhase = idx;
    this._tellT = 0;
    if (saved) d.resume(p, arrive, saved);
    else {
      const following = d.state !== 'idle';
      d.dispatch(p, arrive, true);
      if (following) this._tellT = TELL_LATER;
      else this.tellAhead(p, idx);
    }
  }

  tellAhead(p, idx) {
    this._tellT = 0;
    this.game.hud?.hint(t(deliveryText(p.phases[idx])[0]));
  }

  unloaded(p, idx) {
    p.startElements(idx);
    this.game.hud?.banner(t('Delivery!'), t(deliveryText(p.phases[idx])[1]));
    this.game.save?.mark(true);
  }

  get valleyStars() {
    return this.plots.reduce((sum, p) => sum + (p.state === 'done' ? placementScore(p).stars : 0), 0);
  }

  // Client wishes on the plots handed over so far. Plots without one (the first, and those started
  // before wishes existed) don't count, and a valley short of wishes never sets a record.
  get valleyWishes() {
    const given = this.plots.filter((p) => p.state === 'done' && p.wish);
    const done = given.filter((p) => p.wish.state === 'done').length;
    return { done, total: given.length, record: given.length === WISHES && done > this.priorWishes };
  }

  updateValleyRecord() {
    if (this.plots.length && this.plots.every(p => p.state === 'done')) {
      this.stats.bestValleyStars = Math.max(this.stats.bestValleyStars, this.valleyStars);
      const { done, record } = this.valleyWishes;
      if (record) this.stats.bestValleyWishes = done;
    }
  }

  completePlot(p) {
    p.state = 'done';
    this.resolveWish(p, p.wish?.kind !== 'fits');
    const contract = this.contractPay(p), bonus = starBonus(contract, placementScore(p).stars);
    if (p.wish?.state === 'done') {
      p.wish.bonus = this.wishPay(p);
      if (p.wish.hard) this.stats.hardWishes = (this.stats.hardWishes || 0) + 1;
    }
    const record = this.recordTime(p), seals = this.awardSeals(p);
    p.moveIn();
    this.showMark(p);
    this.stats.built++;
    this.updateValleyRecord();
    // the result screen shows (and its ad doubles) exactly what was credited here
    const paid = this.credit(contract + bonus + (p.wish?.bonus || 0) + record + seals, t('{name} handed over', { name: t(p.def.name) }));
    this.game.meta?.onHouseBuilt(contract); // the rent follows the contract, not the stars
    this.game.onPlotComplete?.(p, paid, bonus);
    // next plot
    this.current++;
    if (this.current >= this.plots.length) {
      this.current = this.plots.length; // valley complete
    } else {
      this.assignWish(this.plot);
      this.plot.startDig();
      this.upNext = 'bring';
    }
    this.gravel?.begin(this.plot); // before the save: digging starts with an empty truck
    this.game.save?.mark(true);
  }

  // Objective list for the HUD.
  objectives(shortTitle = false) {
    const p = this.plot;
    if (!p) return { title: t('Valley complete!'), sub: t('Every plot is built. Thanks for the hard work!'), items: [] };
    const items = [];
    let rating = '', streak = '';
    const name = t(p.def.name);
    const title = shortTitle ? `${p.id} · ${name}` : t('Plot {id} · {name}', { id: p.id, name });
    let sub = '';
    switch (p.state) {
      case 'dig': {
        sub = t('Dig the foundation pit and haul the spoil away');
        let progress = quotaProgress(p.dug, p.digTarget, p.dug >= p.digTarget);
        // A rounded label and bar must not reach a notch before its payout.
        const next = p.index > 0 && PIT_STAGES[p.pitStage];
        if (next) progress = Math.min(progress, next - 0.01);
        items.push({ text: t('Dig the pit (white outline)'), progress, label: Math.round(progress * 100) + '%', stages: p.index > 0 });
        const haul = quotaProgress(p.spoil, p.spoilTarget, this.spoilNeeded(p) === 0);
        items.push(volumeItem(t('Haul spoil to the Spoil Yard'), p.spoil, p.spoilTarget, haul));
        break;
      }
      case 'pour':
        sub = t('Load concrete at the plant and pour the slab');
        items.push(volumeItem(t('Pour the slab'), p.poured, p.pourTarget, pourProgress(p)));
        break;
      case 'delivery':
        sub = t('The prefab elements are on their way…');
        items.push({ text: t('Delivery truck'), progress: this.game.delivery ? this.game.delivery.progress() : 1, label: '' });
        break;
      case 'cure':
        sub = t('The slab is curing…');
        items.push({ text: t('Curing'), progress: clamp(p.cureTimer / 2.5, 0, 1), label: '' });
        break;
      case 'finish':
        sub = t('The finishing crew is at work…');
        items.push({ text: t('Finishing'), progress: clamp(p.finishTimer / 2.2, 0, 1), label: '' });
        break;
      default: {
        const ph = p.phases[p.phaseIndex];
        if (ph) {
          const { stars, perfect, next } = placementScore(p);
          rating = '★'.repeat(stars) + '☆'.repeat(3 - stars) + '  ' + t('Perfect fits') + ' ' + perfect;
          if (next !== null) {
            const contract = this.contractPay(p);
            rating += '/' + next + ' → ' + (stars + 1) + '★ +' + formatMoney(starBonus(contract, stars + 1) - starBonus(contract, stars));
          }
          streak = this.rowText();
          sub = t('Lift them into place with the crane');
          const act = p.activeElements();
          const done = act.filter((e) => e.state === 'placed').length;
          items.push({ text: t(ph.title), progress: done / act.length, label: done + ' / ' + act.length });
        }
      }
    }
    const w = p.wish;
    const wish = w ? (w.state === 'done' ? '✓' : w.state === 'missed' ? '✗' : '○') + ' ' + this.wishTitle(p) + ' +' + Math.round(this.wishShare(w.hard) * 100) + '% · ' + this.wishGoal(p) : '';
    return { title, sub, items, rating, streak, wish };
  }

  // The crane phase whose parts are lying at the plot or, before the first delivery, still on the flatbed.
  // -1: nothing to lift yet.
  cranePhase(p) {
    if (p.state === 'delivery' && p.pendingPhase === 0 && p.shipment) return 0;
    return p.phases?.[p.phaseIndex]?.id === p.state ? p.phaseIndex : -1;
  }

  craneParts(p) {
    return p.state === 'delivery' ? p.shipment.parts : p.activeElements();
  }

  // Where the crane has to drive to lift those parts. null: it is set up within reach of one or stands well
  // already, or there is no room.
  parkingSpot(crane = this.game.crane) {
    const p = this.plot;
    if (!p || !crane) return null;
    if (crane.mode !== 'drive') return this.craneAway(crane) ? p.parking : null;
    const phase = this.cranePhase(p);
    if (phase < 0) return null;
    if (p.parkingPhase !== phase) p.setParking(phase, craneParking(p, crane, this.craneParts(p)));
    if (phase === 0 && this.craneStill > PARKED_S) {
      const { x, z } = crane.pos, at = this._parked;
      if (!at || at.plot !== p || Math.hypot(at.x - x, at.z - z) > 0.05 || at.heading !== crane.heading) {
        this._parked = { plot: p, x, z, heading: crane.heading, well: craneStandsWell(p, crane, this.craneParts(p)) };
      }
      if (this._parked.well) return null;
    } else this._parked = null;
    return p.parking;
  }

  // Is the crane set up where it can lift none of the parts that are left, and is there a mark to drive to?
  // Not with a load on the hook, and not during the training, whose cards lead the way. It stands still, so
  // the answer holds until a part is set or put down, or other parts are due.
  craneAway(crane = this.game.crane) {
    const { tutorial } = this.game;
    if (crane?.mode !== 'work' || crane.load || (tutorial && !tutorial.off && !tutorial.finished)) {
      this._away = null;
      return false;
    }
    const p = this.plot;
    if (!p) return false;
    const phase = this.cranePhase(p);
    if (phase < 0) return false;
    const { x, z } = crane.pos, { heading, maxReach, capacityTable: { k } } = crane, was = this._away;
    if (was && was.plot === p && was.phase === phase && was.state === p.state && was.x === x && was.z === z &&
      was.heading === heading && was.maxReach === maxReach && was.k === k && was.lifted === this.stats?.lifted) return was.away;
    const left = this.craneParts(p).filter((el) => el.state !== 'placed');
    let away = left.length > 0 && !craneReachesAny(crane, left, HOOK_R, SLOT_R);
    if (away) {
      // a mark chosen for the whole phase may be of no use for the last parts
      const fits = p.parkingPhase === phase && p.parking && craneReachesAny({ pos: p.parking, heading: p.parking.heading,
        pivotZ: crane.pivotZ, maxReach, capacityTable: crane.capacityTable }, left, 0, 0);
      if (!fits) p.setParking(phase, craneParking(p, crane, left));
      away = !!p.parking;
    }
    this._away = { plot: p, phase, state: p.state, x, z, heading, maxReach, k, lifted: this.stats?.lifted, away };
    return away;
  }

  // Where the player should go next (for the waypoint arrow).
  waypoint() {
    const p = this.plot;
    const g = this.game;
    if (!p) return null;
    const a = g.active;
    if (a?.type === 'truck' && this.yardTrip()) return { x: ZONES.spoil.x, z: ZONES.spoil.z, label: tk('Spoil Yard') };
    const gravel = a?.type === 'truck' && this.gravel?.target(a);
    if (gravel) return gravel;
    if (a?.type === 'mixer' && p.state !== 'pour') { // what is left in the drum
      const hole = this.potholes?.target(a);
      if (hole) return hole;
    }
    if (p.state === 'dig') {
      if (a?.type === 'excavator' && p.stand) return p.stand;
      return { x: p.def.x, z: p.def.z, label: tk('Pit') };
    }
    if (p.state === 'pour') {
      if (a && a.type === 'mixer' && needsConcrete(a, p)) return { x: PLANT_BAY.x, z: PLANT_BAY.z, label: tk('Concrete Plant') };
      // (once the concrete would land inside, the prompt takes over)
      return { x: p.def.x, z: p.def.z, label: tk('Formwork'), there: a?.type === 'mixer' && !!a.onTarget };
    }
    if (p.state === 'cure' || p.state === 'finish') return null;
    if (p.state === 'delivery') {
      if (a?.type === 'crane' && p.pendingPhase === 0) return this.parkingSpot(a);
      const d = this.game.delivery;
      return d && d.root.visible ? { x: d.pos.x, z: d.pos.z, label: tk('Delivery') } : null;
    }
    // element phases: crane at the plot
    if (!a || a.type !== 'crane') return { x: p.def.x, z: p.def.z, label: p.def.name };
    const spot = this.parkingSpot(a);
    if (spot) return spot;
    // Both mark the spot for the hook. The chassis stands still from here on, so `dist` counts from the
    // load (as Plot.checkSlot() does) or the hook, and is of no more interest below `near`.
    if (a.load) {
      const { pos, slot } = a.load;
      return { ...lugAt(a.load, slot), label: tk('Target'), dist: Math.hypot(pos.x - slot.x, pos.z - slot.z), near: SLOT_R };
    }
    const next = p.activeElements().find((e) => e.state !== 'placed');
    if (next) {
      const w = { ...lugAt(next), label: tk('Next element') };
      if (a.mode === 'work') { w.dist = Math.hypot(a.hook.x - w.x, a.hook.z - w.z); w.near = HOOK_R; }
      return w;
    }
    return null;
  }

  serialize() {
    return { cur: this.current, money: this.money, earned: this.earned, stats: this.stats, cycle: this.cycle, street: this.street, next: (this.plot?.state === 'dig' && this.upNext) || undefined, st: this.starters, pr: this.perfectRun, fi: this.finds,
      priorBest: this.priorBest ?? 0,
      priorWishes: this.priorWishes,
      pendingSpoil: this.pendingSpoil && { ...this.pendingSpoil },
      tip: this._tip ? { paid: this._tip.paid, vol: this._tip.vol } : undefined, // paid, not announced yet
      spoilDue: this.spoilDue || undefined,
      haul: this.haul?.serialize(),
      holes: this.potholes?.serialize(),
      gravel: this.gravel?.serialize(),
      delivery: this.plot?.state === 'delivery' || this.plot?.shipment ? this.game.delivery?.serialize?.() : undefined,
      plots: this.plots.map((p) => p.serialize()) };
  }

  restore(s) {
    if (!s) return;
    const { tip, spoilDue } = s;
    this._tip = tip && tip.paid >= 0 && tip.vol > 0 ? { paid: tip.paid, vol: tip.vol, idle: 0 } : null;
    this.spoilDue = spoilDue > 0 && spoilDue <= 0.5 ? spoilDue : 0;
    this._yardTrip = undefined;
    this.haul?.restore(s.haul);
    const slice = s.pendingSpoil;
    this.pendingSpoil = slice && [slice.base, slice.vol, slice.age, slice.remaining,
      slice.pos?.x, slice.pos?.y, slice.pos?.z].every(Number.isFinite) &&
      slice.base > 0 && slice.vol > 0 && slice.age >= 0 && slice.age <= SPOIL_PAY_S &&
      slice.remaining > 0 && slice.remaining <= 0.6 ? { ...slice } : null;
    this.money = s.money || 0;
    this.earned = s.earned || 0;
    this.stats = Object.assign(this.stats, s.stats || {});
    const record = this.stats.bestValleyStars;
    this.stats.bestValleyStars = Number.isInteger(record) && record >= PLOTS.length && record <= PLOTS.length * 3 ? record : 0;
    // Keep the score to beat fixed through the final result, even after a record finish.
    this.priorBest = Number.isInteger(s.priorBest) && s.priorBest >= 0 && s.priorBest <= this.stats.bestValleyStars
      ? s.priorBest : this.stats.bestValleyStars;
    const wishes = this.stats.bestValleyWishes; // none in older saves
    this.stats.bestValleyWishes = Number.isInteger(wishes) && wishes >= 0 && wishes <= WISHES ? wishes : 0;
    this.priorWishes = Number.isInteger(s.priorWishes) && s.priorWishes >= 0 && s.priorWishes <= this.stats.bestValleyWishes
      ? s.priorWishes : this.stats.bestValleyWishes;
    this.current = s.cur || 0;
    this.cycle = s.cycle || 0;
    this.perfectRun = Number.isSafeInteger(s.pr) && s.pr > 0 ? s.pr : 0;
    const smooth = this.stats.bestSmoothRun;
    this.stats.bestSmoothRun = Math.max(this.haul?.row || 0, Number.isSafeInteger(smooth) ? smooth : 0);
    const best = this.stats.bestPerfectRun;
    this.stats.bestPerfectRun = Number.isSafeInteger(best) ? Math.max(best, this.perfectRun) : this.perfectRun;
    for (const k of ['timed', 'bestTimedRow', 'hardWishes']) if (!(Number.isSafeInteger(this.stats[k]) && this.stats[k] >= 0)) this.stats[k] = 0; // none in older saves
    const times = this.stats.bestTimes; // none in older saves
    this.stats.bestTimes = Object.fromEntries(Object.keys(DESIGNS).map((id) => [id, times?.[id]]).filter(([, s]) => Number.isSafeInteger(s) && s > 0));
    this.stats.seals = cleanSeals(this.stats.seals, this.stats.bestTimes); // none in older saves
    // careers from before the starter bonuses (or a new valley) are past their first job
    this.starters = Array.isArray(s.st) ? s.st : this.stats.hauled > 0 || this.current || this.cycle ? Object.keys(STARTERS) : [];
    this.finds = FINDS.map((f) => f.id).filter((id) => Array.isArray(s.fi) && s.fi.includes(id)); // none in older saves
    (s.plots || []).forEach((ps, i) => {
      const p = this.plots[i];
      if (!p || !ps) return;
      // Missing on contracts already started before wishes were introduced.
      p.wish = ps.wish ? { ...ps.wish } : null; // without `hard` in older saves: the normal one
      p.spoil = ps.sp || 0;
      p.dugVol = ps.dv || 0;
      // a contract with soil already dug but no time is from before builds were timed
      const begun = ps.st && ps.st !== 'locked' && (ps.st !== 'dig' || ps.dv !== 0 || ps.sp > 0);
      p.time = ps.tm > 0 && Number.isFinite(ps.tm) ? ps.tm : begun ? null : 0;
      p.found = !!ps.fd;
      p.heapTold = !!ps.hp;
      p.poured = ps.po || 0;
      const pk = ps.pk; // none in older saves
      if (Array.isArray(pk) && pk.length === 3 && pk.every(Number.isFinite) && Math.hypot(pk[0] - p.def.x, pk[1] - p.def.z) < 25) {
        p.setParking(0, { x: pk[0], z: pk[1], heading: pk[2], ring: false });
      }
      const st = ps.st;
      if (st === 'done') {
        // rebuild the finished house instantly
        this.fastForward(p, ps, true);
      } else if (st === 'dig') {
        p.startDig();
        if (i > 0) {
          const [stage, paid] = Array.isArray(ps.pg) ? ps.pg : [];
          if (Number.isInteger(stage) && stage >= 0 && stage <= PIT_STAGES.length && Number.isInteger(paid) && paid >= 0 && paid <= stage) {
            p.pitStage = stage;
            p.stagesPaid = paid;
          } else {
            // Measure the restored terrain before the first new scoop. Old stages pay with the remainder.
            p.measurePit();
            p.pitStage = PIT_STAGES.filter(s => p.dug >= s * p.digTarget).length;
            p.stagesPaid = 0;
          }
        }
      } else if (st === 'pour' || st === 'cure') {
        p.startPour();
        if (st === 'cure') {
          p.startCure();
          if (Number.isFinite(ps.cureTimer)) p.cureTimer = clamp(ps.cureTimer, 0, 2.5);
        }
        p.updatePour(0);
      } else if (st && st !== 'locked') {
        const truck = i === this.current && s.delivery, delivery = st === 'delivery' && truck;
        this.fastForward(p, ps, false, !!delivery);
        if (delivery) this.requestDelivery(p, ps.ph, delivery);
        else if (truck?.early && this.game.delivery && p.phases[p.phaseIndex + 1]) this.sendAhead(p, p.phaseIndex + 1, truck);
      }
    });
    this.upNext = ['bring', 'seat'].includes(s.next) && this.plot?.state === 'dig' ? s.next : null;
    this.potholes?.restore(s.holes);
    this.gravel?.restore(s.gravel);
    this.updateValleyRecord(); // include completed valleys from older saves
  }

  // Recreate a plot's state from a save (slab + placed elements, optionally finished).
  fastForward(p, ps, finished, pending = false) {
    const spoil = p.spoil;
    p.startPour();
    p.poured = p.pourTarget;
    p.updatePour(0);
    p.finishSlab();
    p.spoil = spoil;
    const target = finished ? p.phases.length : Math.max(0, ps.ph);
    const flags = ps.el || [];
    let idx = 0;
    for (let i = 0; i <= Math.min(target, p.phases.length - 1); i++) {
      if (pending && i === target) break;
      p.startElements(i);
      for (const el of p.activeElements()) {
        const placed = finished || i < target || flags[idx];
        if (placed) p.place(el, !!(ps.pf && ps.pf[idx]));
        idx++;
      }
      if (i === target && !finished) break;
    }
    if (finished) {
      p.startFinish();
      p.levelLot();
      p.addGarden();
      p.state = 'done';
      p.moveIn();
      p.setExtras(ps.x);
      p.setColor(ps.c); // none in older saves: as built
      this.showMark(p);
    }
  }
}
