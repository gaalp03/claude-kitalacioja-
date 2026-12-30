// Smooth hauls: a loaded trip to the Spoil Yard or the formwork without a hard bump and within a par time
// pays a bonus that grows with every one in a row.
import { DRIVES, GRAVEL_BAY, PLANT_BAY, ROADS, ZONES } from '../world/layout.js';
import { formatMoney } from '../core/util.js';
import { t } from '../core/i18n.js';

const PAY = 150, STEP = 50, STEPS = 4; // the first one, on top for each in a row, and how often
export const haulPay = (run) => PAY + STEP * haulStep(run);
export const haulStep = (run) => Math.min(run - 1, STEPS);

const LEAVE_M = 8; // m from where it was loaded: until then the machine only makes room
const GONE_M = 24; // m from the chute: a mixer this far gone without a trip begins none
const PIT_M = 12, GATE_M = 6; // m around the lot: soil from in there is this plot's, and out there the trip runs
const EMPTY = 0.05; // m³

// Par: what an unhurried trip with the stock engine takes, and 40% to spare.
const SPARE = 1.4, MPS = 8;
const FIXED_S = { truck: 5, mixer: 17, gravel: 13 }; // s to get going, turn off, line up and let the first of it out

const BIRCH = ROADS.find((r) => r.id === 'birch').x0;
const driveX = (id) => DRIVES.find((d) => d.id === id).x0;
const TARGETS = { truck: { x: driveX('spoil'), z: ZONES.spoil.z + ZONES.spoil.d / 2 } };

// Metres along the roads between a plot and a place beside the valley road, reached over the drive at `x`.
export function roadMetres(plot, at, x, z = 0) {
  const { access, x: px, z: pz } = plot.def, from = at || { x: px, z: pz };
  const birch = Math.abs(access.x - px) > Math.abs(access.z - pz); // the side street: down to the valley road first
  const turn = birch ? BIRCH : access.x;
  return Math.abs(from.x - access.x) + Math.abs(from.z - access.z) // to the end of the plot's driveway
    + Math.abs(access.x - turn) + Math.abs(access.z) + Math.abs(turn - x) + Math.abs(z);
}

// One way between a plot and the Spoil Yard ('truck') or the plant ('mixer'), from the middle of the plot.
export const tripMetres = (type, plot) => (type === 'truck' ? roadMetres(plot, null, TARGETS.truck.x, TARGETS.truck.z)
  : roadMetres(plot, null, driveX('plant'), PLANT_BAY.z));

export const parTime = (type, metres) => SPARE * (metres / MPS + FIXED_S[type]);

export class Haul {
  constructor(jobs) {
    this.jobs = jobs;
    this.row = 0; // smooth hauls in a row, across plots and valleys
    // { type, left, par, ok }: the running trip; not ok = missed, until the load is delivered. `gravel`: with
    // gravel for the driveway, which neither helps nor spoils the row and the client's wish
    this.trip = null;
    // per machine: the load last seen, where it was taken on (`plot` < 0: nothing new aboard) and how much of
    // it is left over from a load that has been delivered from already. `fresh`: the plot it was taken on
    // for, when it could go straight there and has been on no trip yet
    const cargo = () => ({ load: -1, x: 0, z: 0, plot: -1, fresh: -1, old: 0, gravel: false });
    this.cargo = { truck: cargo(), mixer: cargo() };
  }

  get open() {
    const J = this.jobs;
    return !!J.plot && (J.current > 0 || J.cycle > 0);
  }

  // The dump truck by the pit or under the Gravel Pit's chute, or the mixer under the plant's.
  atSource(v, gravel) {
    if (gravel) return this.jobs.gravel.atChute(v);
    return v.type === 'mixer' ? !!v.inBay : this.jobs.plot.inLot(v.pos.x, v.pos.z, PIT_M);
  }

  // Is it loaded for a trip that counts, and on its way?
  leaves(v, c) {
    const J = this.jobs, p = J.plot, truck = v.type === 'truck';
    if (c.plot !== J.current || c.old > c.load / 2 || Math.hypot(v.pos.x - c.x, v.pos.z - c.z) < LEAVE_M) return false;
    if (c.gravel) return J.gravel.carries(v) && J.gravel.enough(c.load);
    return truck ? J.soilForYard(c.load) && !p.inLot(v.pos.x, v.pos.z, GATE_M) : J.concreteForSlab(v);
  }

  metres(type, c) {
    const p = this.jobs.plot;
    if (c.gravel) return roadMetres(p, this.jobs.gravel.spot, driveX('quarry'), GRAVEL_BAY.z) + Math.abs(GRAVEL_BAY.x - driveX('quarry'));
    return type === 'truck' ? roadMetres(p, c, TARGETS.truck.x, TARGETS.truck.z)
      : roadMetres(p, null, driveX('plant'), c.z) + Math.abs(c.x - driveX('plant'));
  }

  update(dt) {
    const g = this.jobs.game;
    if (!g.truck?.heap || !g.mixer) return;
    this.watch(g.truck, g.truck.load());
    this.watch(g.mixer, g.mixer.load);
    const trip = this.trip;
    if (!trip) return;
    const p = this.jobs.plot;
    if (g.active?.type !== trip.type) this.leaveSeat();
    else if (trip.gravel ? !this.jobs.gravel.open : p?.state !== (trip.type === 'truck' ? 'dig' : 'pour')) this.trip = null;
    else if (this.cargo[trip.type].load < EMPTY && g[trip.type].airborne < EMPTY) { // tipped out on the way
      this.trip = null;
      if (!trip.holes && !trip.gravel) this.jobs.onRoughHaul(); // unless it went into the potholes
    }
    // the clock stands still while the driver fills potholes on the way
    else if (trip.ok && !(trip.type === 'mixer' && this.jobs.potholes?.busy(g.mixer)) && (trip.left -= dt) <= 0) this.miss();
  }

  watch(v, load) {
    const c = this.cargo[v.type], gravel = v.type === 'truck' && !!this.jobs.gravel?.carries(v);
    if (load > c.load + 1e-3 && load > EMPTY && this.open && this.atSource(v, gravel)) { // also the first look after a reload
      c.x = v.pos.x;
      c.z = v.pos.z;
      c.plot = this.jobs.current;
      c.gravel = gravel;
      if (gravel) c.fresh = -1;
      else if (v.type === 'truck' || this.jobs.plot.state === 'pour') c.fresh = c.plot;
    }
    c.load = load;
    if (c.old > load) c.old = load;
    if (!this.trip && c.plot >= 0 && this.jobs.game.active === v && this.leaves(v, c)) this.start(v.type, c);
    // filled before the slab could take it and driven off: most of the way was not on the clock
    else if (v.type === 'mixer' && c.plot >= 0 && (v.pos.x - c.x) ** 2 + (v.pos.z - c.z) ** 2 > GONE_M ** 2) c.plot = -1;
  }

  start(type, c) {
    const J = this.jobs, S = J.stats, par = parTime(c.gravel ? 'gravel' : type, this.metres(type, c));
    c.plot = c.fresh = -1;
    this.trip = { type, left: par, par, ok: true, ...(c.gravel && { gravel: true }) };
    const tut = J.game.tutorial;
    if (!S.haulTold && (!tut || tut.off || tut.finished)) { // once in a career, not in the middle of the training
      S.haulTold = 1;
      J.game.hud?.hint?.(t('Smooth haul: arrive before the bar in the machine panel runs out, without a hard bump, for +{v}.', { v: this.offer() }), 7);
    }
    J.game.save?.mark();
  }

  // What the running trip pays.
  offer() {
    return formatMoney(Math.round(haulPay(this.row + 1) * this.jobs.payMultiplier()));
  }

  // The bar goes grey, and that is all.
  miss() {
    this.trip.ok = false;
    if (!this.trip.gravel) {
      this.row = 0;
      this.jobs.onRoughHaul();
    }
    this.jobs.game.save?.mark();
  }

  leaveSeat() {
    if (this.trip.ok) this.miss();
    this.trip = null;
  }

  onBump(v) {
    if (this.trip?.ok && this.trip.type === v.type) this.miss();
  }

  // Some of the load went into a pothole: that costs the running trip nothing.
  onHole(vol) {
    if (this.trip?.type === 'mixer') this.trip.holes = (this.trip.holes || 0) + vol;
  }

  // The first soil in the yard or concrete in the formwork ends the trip. What is still aboard counts for
  // no other one.
  delivered(v) {
    const trip = this.trip, c = this.cargo[v.type];
    // needed, but too little for the clock: no smooth haul either
    const small = !trip && !c.gravel && c.fresh === this.jobs.current && c.old <= c.load / 2 && (v.type === 'mixer' || this.jobs.yardNeeds() > 0);
    c.old = v.type === 'truck' ? v.load() : v.load;
    c.plot = c.fresh = -1;
    if (small) this.jobs.onRoughHaul();
    if (trip?.type !== v.type) return;
    this.trip = null;
    if (trip.ok && trip.gravel) this.jobs.onSmoothGravel(this.row + 1, v);
    else if (trip.ok) this.jobs.onSmoothHaul(++this.row, v);
  }

  serialize() {
    const { row, trip, cargo } = this, { type, left, par, ok, gravel } = trip || {};
    return { row, trip: trip ? { type, left, par, ok, gravel } : undefined, old: [cargo.truck.old, cargo.mixer.old] };
  }

  // Older saves have none of this.
  restore(s) {
    this.row = Number.isSafeInteger(s?.row) && s.row > 0 ? s.row : 0;
    const trip = s?.trip;
    this.trip = trip && this.cargo[trip.type] && trip.left <= trip.par && Number.isFinite(trip.left) && Number.isFinite(trip.par) && trip.par > 0
      ? { type: trip.type, left: trip.left, par: trip.par, ok: trip.ok === true && trip.left > 0, ...(trip.gravel === true && { gravel: true }) } : null;
    [this.cargo.truck, this.cargo.mixer].forEach((c, i) => {
      c.load = -1;
      c.plot = c.fresh = -1;
      c.old = s?.old?.[i] > 0 ? +s.old[i] || 0 : 0;
    });
  }
}
