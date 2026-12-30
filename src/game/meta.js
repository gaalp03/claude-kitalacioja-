import { later } from '../core/session.js';
// Reasons to come back tomorrow: a daily login streak, rent from every house your company has
// built (it keeps coming in while you are away, up to a cap), three fresh daily jobs that add up to
// a weekly goal, and a builder rank that grows with everything you earn. All of it is saved with the game.
import { makeRng, formatMoney } from '../core/util.js';
import { ACHIEVEMENTS } from './achievements.js';
import { PAINTS } from '../ui/menus.js';
import { EXTRA_RENT } from './extras.js';
import { HQ_STEPS, hqHours, hqStep } from '../world/headquarters.js';
import { timingOpen } from '../vehicles/dig-assist.js';
import { RANK_GEAR, gearBetween, nextGear } from '../vehicles/rank-gear.js';
import { t, tk } from '../core/i18n.js';

// day 1..7 (7 repeats). Day 2 makes the big jump, enough for a machine upgrade: it pays for the
// first time somebody comes back. Paints with a `streak` (see PAINTS) are handed out on top.
export const STREAK = [500, 2500, 3000, 3500, 4500, 6000, 10000];
export const RAIN_DAYS = 7; // claimed days until a used rain day (one missed day forgiven) is back
const RENT_RATE = 0.02; // of a house's price, per hour
const RENT_PAYOUT_S = 240; // while playing, rent is paid out no more often than this ...
const RENT_PAYOUT_MIN = 250; // ... and not before the box holds this much (times the valley multiplier)
const NEAR = 0.8; // of a medal step: from here on the result card names it
const MEDAL_WAIT = 3; // s of play before the first medal, so it does not come up behind the welcome card
const MOVE_MS = 5 * 60_000; // a new valley opened this soon after its button is the same visit going on

const RANK_NAMES = [
  [1, tk('Apprentice')], [2, tk('Labourer')], [4, tk('Operator')], [6, tk('Foreman')], [9, tk('Site Manager')], [12, tk('Contractor')], [16, tk('Developer')], [21, tk('Tycoon')],
];

export function dayKey(d = new Date()) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
export function daysBetween(a, b) {
  const pa = a.split('-').map(Number), pb = b.split('-').map(Number);
  return Math.round((new Date(pb[0], pb[1] - 1, pb[2]) - new Date(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
// the Monday of a day's week
export function weekStart(day) {
  const [y, m, d] = day.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d - ((new Date(y, m - 1, d).getDay() + 6) % 7)));
}
function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

// Three groups so a day always mixes earthworks, building and money. A job with `when` is only drawn
// while that holds; it has to pay what its group pays, as tomorrow's pay is announced the day before.
const JOBS = [
  [
    { id: 'haul', stat: 'hauled', unit: 'm³', targets: [6, 10, 14], reward: 2000, text: (n) => t('Haul {n} m³ of spoil', { n }) },
    { id: 'dig', stat: 'dug', unit: 'm³', targets: [10, 15, 20], reward: 2000, text: (n) => t('Dig {n} m³ of ground', { n }) },
    { id: 'timed', stat: 'timed', unit: '', targets: [5, 8, 12], reward: 2000, when: timingOpen, text: (n) => t('Time {n} scoops well', { n }) },
    { id: 'smooth', stat: 'smoothHauls', unit: '', targets: [1, 2], reward: 2000, when: g => g.jobs?.stats?.smoothHauls > 0, text: (n) => t('Smooth hauls ×{n}', { n }) },
  ],
  [
    { id: 'pour', stat: 'poured', unit: 'm³', targets: [6, 10, 14], reward: 2500, text: (n) => t('Pour {n} m³ of concrete', { n }) },
    { id: 'lift', stat: 'lifted', unit: '', targets: [6, 10, 14], reward: 2500, text: (n) => t('Set {n} elements with the crane', { n }) },
    { id: 'perfect', stat: 'perfect', unit: '', targets: [3, 5, 8], reward: 3000, text: (n) => t('Get {n} perfect fits', { n }) },
  ],
  [
    { id: 'earn', stat: 'earned', unit: '$', targets: [8000, 15000, 25000], reward: 2500, text: (n) => t('Earn {v}', { v: formatMoney(n) }) },
    { id: 'build', stat: 'built', unit: '', targets: [1], reward: 4000, text: () => t('Hand over a house') },
  ],
];
const ALL_JOBS = JOBS.flat();
const ALL_BONUS = 3000;

// Finished daily jobs from Monday to Sunday, in steps that pay once a week. The last one gives the
// next paint marked `weekly` (see PAINTS), and its cash once all of those are owned.
export const WEEK = [{ need: 3, cash: 4000 }, { need: 6, cash: 8000 }, { need: 10, cash: 20000, paint: true }];

// A day's three jobs are drawn from its date: the same for everyone who knows all of them.
function drawJobs(day, g) {
  const rng = makeRng(hash('hv' + day));
  return JOBS.map((all) => {
    const group = all.filter((d) => !d.when || d.when(g));
    const def = group[Math.floor(rng() * group.length)];
    return { def, target: def.targets[Math.floor(rng() * def.targets.length)] };
  });
}

// what a level needs, earned in total
const earningsFor = (level) => 4000 * Math.pow(level - 1, 1.6);

function rankName(level) {
  let name = RANK_NAMES[0][1];
  for (const [lv, n] of RANK_NAMES) if (level >= lv) name = n;
  return name;
}

export function rankFor(earned) {
  let L = 1;
  while (earningsFor(L + 1) <= earned) L++;
  const lo = earningsFor(L), hi = earningsFor(L + 1);
  return { level: L, name: rankName(L), progress: (earned - lo) / (hi - lo), next: hi };
}

export class Meta {
  constructor(game) {
    this.game = game;
    this.daily = { last: null, streak: 0, claimed: true }; // and rain: claims left until the rain day is back (none: ready)
    this.rent = { bank: 0, last: Date.now(), paid: 0 };
    this.portfolio = 0; // total price of every house the company owns
    this.houses = 0;
    this.hq = 0; // steps of the headquarters built (see HQ_STEPS)
    this.jobs = null; // { day, list: [{ id, target, base, done }], all }
    this.week = null; // { start: its Monday, done: jobs finished, paid: steps paid, prize: paint it gave }
    this.rankShown = 1;
    this.sessions = 0;
    this.ach = []; // medal steps earned, by id (see achievements.js)
    this.stepsKnown = false; // this career has been paid the further steps it had already passed
    this.medalWait = MEDAL_WAIT;
    this.today = null;
    this.away = { rent: 0, hours: 0 }; // what came in while the player was gone
    this.pendingRent = false; // the rent found in the box at the start still waits in the calendar
    this.heldRent = 0; // how much of the box that is; what comes in on top is paid out while playing
    this.move = null; // from the save: the page was reloaded for a new valley (see Game.newValley)
    this.moved = false; // this start is that reload, not a visit
    this.payoutT = RENT_PAYOUT_S;
    this.tick = 0;
    this.fresh = true;
  }

  get mult() {
    return this.game.jobs ? this.game.jobs.payMultiplier() : 1;
  }

  // ---------- day handling ----------
  // true when a new day has begun. A last visit in the future (time zone, corrected clock) is not one:
  // streak and jobs wait until that date has passed.
  checkDay() {
    const today = dayKey(), D = this.daily;
    if (today === this.today) return false;
    this.today = today;
    const last = D.last, fresh = !last || last < today;
    if (fresh) {
      const gap = last ? daysBetween(last, today) : 0;
      const rain = gap === 2 && !D.rain, goesOn = gap === 1 || rain;
      // a bonus left in the calendar is not lost: it is paid together with the next one
      if (last && !D.claimed) {
        D.kept = (D.kept || 0) + this.streakReward();
        // Paint milestones are cumulative, even across multiple missed days.
        if (!goesOn) D.keptPaintStreak = Math.max(D.keptPaintStreak || 0, D.streak);
      }
      if (rain) D.rain = RAIN_DAYS;
      D.saved = rain; // for the card, until this day's bonus is collected
      D.streak = goesOn ? D.streak + 1 : 1;
      D.claimed = false;
      D.last = today;
    }
    if (!this.jobs || this.jobs.day < today) {
      this.finishJobs(); // reached in the last moment of the old day
      this.makeJobs(today);
    }
    this.checkWeek();
    return fresh;
  }

  streakReward(day = this.daily.streak) {
    return Math.round(STREAK[Math.min(STREAK.length, Math.max(1, day)) - 1] * this.mult);
  }

  canClaimDaily() {
    return !this.daily.claimed && !(this.daily.last > dayKey());
  }

  // what the calendar pays right now: today's bonus and any that was left there
  dailyBonus() {
    return !this.canClaimDaily() ? 0 : this.streakReward() + (this.daily.kept || 0);
  }

  // everything the calendar holds for a returning player
  waiting() {
    return this.dailyBonus() + this.rentCard().total;
  }

  // The smallest rent worth a message or a place on the card; the same while playing and when back.
  rentLimit() {
    return Math.max(1, Math.min(RENT_PAYOUT_MIN * this.mult, this.rentCap()));
  }

  // What the calendar names and pays of the rent: what came in while away, and what the box holds on top
  // when that is worth a line itself. Smaller sums stay in the box and are paid later as usual.
  rentCard() {
    const bank = this.pendingRent ? Math.floor(this.rent.bank) : 0;
    const away = Math.min(bank, Math.max(0, Math.floor(this.away.rent || 0)));
    if (away < this.rentLimit()) return { away: 0, more: 0, total: 0 };
    const more = bank - away >= this.rentLimit() ? bank - away : 0;
    return { away, more, total: away + more };
  }

  // That bonus with its day and paints, so a card can pay what it shows even after midnight.
  dailyOffer() {
    const { last, streak, keptPaintStreak = 0 } = this.daily;
    return { day: last, streak, amount: this.dailyBonus(), paintStreak: Math.max(streak, keptPaintStreak) };
  }

  claimDaily(times = 1, offer = this.dailyOffer()) {
    const D = this.daily;
    if (!this.canClaimDaily() || !offer.amount) return 0;
    if (offer.day !== D.last && !(D.kept >= offer.amount)) return 0;
    const amount = offer.amount * times;
    if (D.rain > 0) D.rain--;
    if (offer.day === D.last) {
      D.claimed = true;
      D.saved = false;
      delete D.kept;
      delete D.keptPaintStreak;
    } else {
      // A new day began meanwhile and moved this bonus to the kept ones: the new day's own stays.
      D.kept = Math.max(0, (D.kept || 0) - offer.amount);
      if (D.keptPaintStreak <= offer.paintStreak) delete D.keptPaintStreak;
    }
    this.give(amount, t('Day {d} streak bonus', { d: offer.streak }));
    this.unlockStreakPaints(offer.paintStreak);
    this.game.save?.mark(true);
    return amount;
  }

  unlockStreakPaints(paintStreak) {
    const g = this.game;
    g.ownedPaints = g.ownedPaints || ['yellow'];
    for (const p of PAINTS) {
      if (!p.streak || paintStreak < p.streak || g.ownedPaints.includes(p.id)) continue;
      this.unlockPaint(p);
      g.hud?.toast(t('{name} unlocked!', { name: t(p.title) }), t('Your {n}-day streak prize — find it in Upgrades', { n: p.streak }), 'money', 4);
    }
  }

  unlockPaint(p) {
    const g = this.game;
    g.ownedPaints.push(p.id);
    if (g.paint === 'yellow') g.applyPaint(p.id); // still in the factory colour: show the prize at once
  }

  // ---------- the next visit ----------
  // What is waiting tomorrow: the next streak bonus (and the paint that comes with it), the rent of a
  // night away, what the next day's three jobs pay and the weekly step they can reach. day: the streak day it will be.
  // Bonus and jobs are 0 while the last visit lies in the future.
  tomorrow() {
    const n = new Date(), next = dayKey(new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1));
    const { last, streak, claimed } = this.daily;
    const day = last >= next ? streak : streak + 1;
    const bonus = last > next || (last === next && claimed) ? 0 : this.streakReward(day);
    const jobs = this.jobs?.day >= next ? [] : drawJobs(next, this.game);
    return {
      day,
      bonus,
      paint: bonus && PAINTS.find((p) => p.streak === day && !this.game.ownedPaints?.includes(p.id)) || null,
      rent: this.rentCap(),
      jobs: jobs.reduce((sum, j) => sum + Math.round(j.def.reward * this.mult), jobs.length && this.allBonus()),
      week: this.weekStepOn(next, jobs.length),
    };
  }

  // One line about it per visit, at a moment with nothing to do but wait (a delivery on the road).
  teaseTomorrow() {
    const g = this.game;
    if (this.teased || !g.hud || g.paused) return;
    this.teased = true;
    g.hud.tomorrow();
  }

  // ---------- daily jobs ----------
  statNow(stat) {
    const J = this.game.jobs;
    if (!J) return 0;
    return stat === 'earned' ? J.earned : J.stats[stat] || 0;
  }

  makeJobs(day) {
    const list = drawJobs(day, this.game).map(({ def, target }) => ({ id: def.id, target, base: this.statNow(def.stat), done: false }));
    this.jobs = { day, list, all: false };
  }

  earthworksOffer() {
    const jobs = this.jobs;
    if (!jobs || jobs.swapped || jobs.day !== dayKey() || this.game.adPending) return null;
    const job = jobs.list[0], group = JOBS[0];
    const current = group.find(d => d.id === job?.id);
    if (!current || job.done || this.statNow(current.stat) !== job.base) return null;
    const tier = current.targets.indexOf(job.target);
    if (tier < 0) return null;
    const next = group.find(d => d !== current);
    return { job, next, target: next.targets[tier] };
  }

  swapEarthworks(expected) {
    const offer = this.earthworksOffer();
    if (!offer || offer.job !== expected) return false;
    const { next, target } = offer;
    this.jobs.list[0] = { id: next.id, target, base: this.statNow(next.stat), done: false };
    this.jobs.swapped = true;
    this.game.save?.mark(true);
    this.game.hud?.refreshMeta?.();
    return true;
  }

  jobInfo(j) {
    const def = ALL_JOBS.find((d) => d.id === j.id);
    if (!def) return null;
    const have = Math.max(0, this.statNow(def.stat) - j.base);
    return {
      text: def.text(j.target),
      have: Math.min(have, j.target),
      target: j.target,
      unit: def.unit,
      progress: Math.min(1, have / j.target),
      reward: Math.round(def.reward * this.mult),
      done: j.done,
    };
  }

  allBonus() {
    return Math.round(ALL_BONUS * this.mult);
  }

  checkJobs() {
    if (!this.jobs) return;
    // a nudge halfway, so the daily jobs get noticed during play
    for (const j of this.jobs.list) {
      const info = !j.done && !j.half && this.jobInfo(j);
      if (!info || info.progress < 0.5 || info.progress >= 1 || info.target <= 1) continue;
      j.half = true;
      this.news('toast', () => this.game.hud?.toast(t('Daily job halfway!'), info.text, 'job', undefined, '+' + formatMoney(info.reward)));
    }
    this.finishJobs();
  }

  // Pays the jobs that are reached and counts them for the week.
  finishJobs() {
    if (!this.jobs) return;
    let changed = false;
    for (const j of this.jobs.list) {
      if (j.done) continue;
      const info = this.jobInfo(j);
      if (info && info.progress >= 1) {
        j.done = true;
        changed = true;
        const count = this.countForWeek();
        this.credit(info.reward);
        const note = this.weekNote(count); // fixed now: a message that waits keeps the count of its own job
        this.news('toast', () => {
          this.celebratePayment(info.reward, t('Daily job done: {job}', { job: info.text }), note);
          this.game.audio?.play('stageDone', { volume: 0.7 });
        });
      }
    }
    if (!this.jobs.all && this.jobs.list.every((j) => j.done)) {
      this.jobs.all = true;
      changed = true;
      const bonus = this.allBonus();
      this.credit(bonus);
      this.news('toast', () => {
        this.celebratePayment(bonus, t('All three daily jobs done!'));
        this.game.audio?.play('cashBig', { volume: 0.8 });
      });
    }
    if (changed) {
      this.checkWeek();
      this.game.hud?.refreshMeta?.();
      this.game.save?.mark(true);
    }
  }

  msToNewJobs() {
    const today = dayKey(), [y, m, d] = (this.jobs?.day > today ? this.jobs.day : today).split('-').map(Number);
    return new Date(y, m - 1, d + 1) - new Date();
  }

  // ---------- weekly goal ----------
  // The week is the one of the current daily jobs. Their day never goes back, so neither does the week.
  startWeek() {
    const start = weekStart(this.jobs.day);
    if (!this.week || this.week.start < start) this.week = { start, done: 0, paid: 0 };
  }

  countForWeek() {
    this.startWeek();
    return ++this.week.done;
  }

  // "Weekly goal 4 / 10" for a job that made the week this many. A job that reaches a step has the step's own
  // message, and a finished week needs none.
  weekNote(count) {
    const goal = WEEK[WEEK.length - 1].need;
    if (count >= goal || WEEK.some((s) => s.need === count)) return '';
    return t('Weekly goal') + ' ' + count + ' / ' + goal;
  }

  // jobs of this week so far, and the open step they lead to (null once the last one is reached)
  weekAhead() {
    if (!this.jobs) return null;
    const done = this.week && this.week.start >= weekStart(this.jobs.day) ? this.week.done : 0;
    const step = this.weekSteps(done ? this.week : null).find((s) => s.need > done);
    return step ? { done, step } : null;
  }

  // the paint the next completed week gives, or none when all of them are owned
  weeklyPaint() {
    return PAINTS.find((p) => p.weekly && !this.game.ownedPaints?.includes(p.id)) || null;
  }

  // The three steps: { need, cash, paint, got }. cash is 0 where a paint is the prize.
  weekSteps(week = this.week) {
    return WEEK.map((s, i) => {
      const got = i < (week?.paid || 0);
      const paint = !s.paint ? null : got ? PAINTS.find((p) => p.id === week.prize) || null : this.weeklyPaint();
      return { need: s.need, cash: paint ? 0 : Math.round(s.cash * this.mult), paint, got };
    });
  }

  // For the card: jobs finished, the steps, and the days left with today.
  weekInfo() {
    if (!this.week) return null;
    const [y, m, d] = this.week.start.split('-').map(Number);
    return { done: this.week.done, steps: this.weekSteps(), days: daysBetween(dayKey(), dayKey(new Date(y, m - 1, d + 7))) };
  }

  // the open step that this many new jobs can reach on that day, or null
  weekStepOn(day, jobs) {
    if (!jobs) return null;
    const week = this.week && this.week.start >= weekStart(day) ? this.week : null; // a Monday starts at zero
    const step = this.weekSteps(week).find((s) => !s.got);
    return step && (week?.done || 0) + jobs >= step.need ? step : null;
  }

  // Pays the steps that are reached, each once: `paid` is saved with the money and the paint.
  checkWeek() {
    if (!this.jobs) return;
    this.startWeek();
    const W = this.week;
    let changed = false;
    while (W.paid < WEEK.length && W.done >= WEEK[W.paid].need) {
      const { need, cash, paint } = this.weekSteps()[W.paid];
      W.paid++;
      changed = true;
      if (paint) {
        W.prize = paint.id;
        this.unlockPaint(paint);
        this.game.sdk?.happytime?.();
      } else this.credit(cash);
      this.news('toast', () => {
        if (paint) this.game.hud?.toast(t('{name} unlocked!', { name: t(paint.title) }), t('Your weekly goal prize — find it in Upgrades'), 'money', 4);
        else this.celebratePayment(cash, t('Weekly goal: {n} daily jobs done', { n: need }));
        this.game.audio?.play('cashBig', { volume: 0.8 });
      });
    }
    if (changed) this.game.save?.mark(true);
  }

  // ---------- rent ----------
  rentPerHour() {
    return Math.round(this.portfolio * RENT_RATE);
  }
  // The rent box holds this many hours, more with every step of the headquarters.
  rentHours() {
    return hqHours(this.hq);
  }
  rentCap() {
    return this.rentPerHour() * this.rentHours();
  }
  // What the next step of the headquarters costs, the same in every valley (0 = all built).
  hqPrice() {
    return HQ_STEPS[this.hq]?.price || 0;
  }
  onHqBuilt() {
    this.accrueRent(); // up to now into the smaller box
    this.hq++;
  }
  // what a house is worth: its contract price at the handover (stars pay extra) and the rent it pays from then on
  houseValue(plot) {
    const price = this.game.jobs.contractPay(plot);
    return { price, rent: Math.round(price * RENT_RATE) };
  }
  accrueRent() {
    const now = Date.now();
    const elapsedMs = Math.max(0, now - this.rent.last);
    // Whole dollars per hour and integer milliseconds give exactly 3,600,000 units per dollar.
    const unitsPerDollar = 3_600_000;
    const units = Math.round(this.rent.bank * unitsPerDollar) + this.rentPerHour() * elapsedMs;
    this.rent.last = now;
    // Rent waiting in the calendar takes no room from what comes in while playing. A box is never cut back.
    const room = this.rentCap() + (this.pendingRent ? this.heldRent : 0);
    this.rent.bank = Math.max(this.rent.bank, Math.min(room, units / unitsPerDollar));
  }
  rentReason() {
    return this.houses === 1 ? t('Rent from your house') : t('Rent from {n} houses', { n: this.houses });
  }
  // whole dollars in the box, without those that wait in the calendar
  boxRent() {
    return Math.floor(this.rent.bank - (this.pendingRent ? this.heldRent : 0));
  }
  // Pays those out: with a message, or silently along with a house.
  payBox(reason) {
    const due = this.boxRent();
    if (due <= 0) return;
    this.rent.bank -= due;
    this.rent.paid += due;
    if (reason) this.give(due, reason);
    else this.credit(due);
  }
  // Everything in the box, the calendar's part too. most: pay no more than this, what came in on top stays.
  collectRent(times = 1, reason = t('Rent from your houses'), most = Infinity) {
    this.accrueRent();
    const due = Math.min(most, Math.floor(this.rent.bank)), amount = due * times;
    this.rent.bank -= due;
    this.pendingRent = false;
    this.heldRent = 0;
    this.away.rent = 0;
    if (amount > 0) {
      this.rent.paid += amount;
      this.give(amount, reason);
    }
    return amount;
  }

  // a house is handed over: it joins the rental portfolio
  onHouseBuilt(pay) {
    this.accrueRent();
    this.payBox();
    this.portfolio += pay;
    this.houses++;
    this.game.save?.mark(true);
  }

  // An extra makes a house worth more. The portfolio keeps that when the company moves on.
  onExtraBuilt(plot) {
    this.accrueRent(); // up to now at the old rent
    this.portfolio += this.game.jobs.contractPay(plot) * EXTRA_RENT;
  }
  // rent per hour of a finished house with this many extras
  houseRent(plot, extras = plot.extras) {
    return Math.round(this.game.jobs.contractPay(plot) * RENT_RATE * (1 + EXTRA_RENT * extras));
  }

  // ---------- money that is not wages ----------
  // Unlocks save the balance with their flags. Only feedback may run later.
  credit(amount) {
    const J = this.game.jobs;
    if (!J || amount <= 0) return false;
    J.money += amount;
    return true;
  }

  // reason: what the toast says; none when a card on screen already shows the amount
  give(amount, reason) {
    if (!this.credit(amount)) return;
    this.game.save?.mark();
    this.celebratePayment(amount, reason);
  }

  celebratePayment(amount, reason, note) {
    if (reason) this.game.hud?.toast('+' + formatMoney(amount), reason, 'money', undefined, note);
    this.game.hud?.coinBurst?.(amount);
    this.game.audio?.play('cash', { volume: 0.6 });
  }

  // Tells the player about something already paid once the screen has a moment for it (see Hud.reward).
  news(kind, show) {
    const { hud } = this.game;
    if (hud?.reward) hud.reward(kind, show);
    else show();
  }

  // ---------- rank ----------
  rank() {
    return rankFor(this.game.jobs ? this.game.jobs.earned : 0);
  }
  // The named ranks, first to last: { level, name, kit: its equipment or null, worn, reached, now }. The one
  // held now also has { to, missing, progress }: the level of the next name (or just the next level behind the
  // last one) and the earnings on the way there.
  career() {
    const earned = this.game.jobs ? this.game.jobs.earned : 0, { level, name: current } = rankFor(earned);
    return RANK_NAMES.map(([from, name], i) => {
      const kit = RANK_GEAR.find((p) => p.level === from) || null, now = name === current;
      const row = { level: from, name, kit, worn: !!kit && from <= this.rankShown, reached: from <= level, now };
      if (!now) return row;
      const next = RANK_NAMES[i + 1], to = next ? next[0] : level + 1;
      const lo = earningsFor(next ? from : level), hi = earningsFor(to);
      return { ...row, to, missing: hi - earned, progress: (earned - lo) / (hi - lo) };
    });
  }
  // The lines of a level-up banner: a new name with what it puts on the machines, or else how far the next
  // name is and what it will bring. Behind the last name only the bonus is left to tell.
  rankText(from, { level, name }, bonus) {
    const v = formatMoney(bonus);
    if (name !== rankName(from)) {
      const kit = gearBetween(from, level).map((p) => t(p.title)).join(', ');
      return [t('Your new rank: {rank}. Bonus: {v}', { rank: t(name), v }), ...(kit ? [t('New on all your machines: {kit}', { kit })] : [])];
    }
    const next = nextGear(level);
    if (!next) return [t('Bonus: {v}', { v })];
    const n = next.level - level, vars = { n, rank: t(rankName(next.level)), kit: t(next.title) };
    return [t('Bonus: {v}', { v }), n === 1 ? t('1 more level to {rank}: {kit}', vars) : t('{n} more levels to {rank}: {kit}', vars)];
  }
  checkRank() {
    const r = this.rank();
    if (r.level > this.rankShown) {
      const from = this.rankShown;
      this.rankShown = r.level;
      let bonus = 0;
      for (let L = from + 1; L <= r.level; L++) bonus += L * 500;
      bonus = Math.round(bonus * this.mult);
      this.credit(bonus);
      this.game.applyRank?.();
      const text = this.rankText(from, r, bonus);
      this.game.sdk?.happytime();
      this.news('banner', () => {
        this.game.hud?.banner(t('Level {n}!', { n: r.level }), text.join('\n'), text.length > 1 ? 5 : 3.5, true);
        this.game.audio?.play('fanfare', { volume: 0.6 });
        later(() => this.celebratePayment(bonus, t('Level {n} bonus', { n: r.level })), 600);
      });
      this.game.hud?.refreshMeta?.();
      this.game.save?.mark(true);
    }
  }

  // ---------- medals ----------
  // how far a medal is: what its counter says and its steps, first to last
  medalState(a) {
    let have = 0, need = 1;
    try { [have, need] = a.check(this.game); } catch (_) { /* not ready */ }
    const steps = [[need, a.reward], ...(a.more || [])].map(([goal, reward], i) => {
      const id = i ? `${a.id}-${i + 1}` : a.id;
      return { id, need: goal, reward: Math.round(reward * this.mult), got: this.ach.includes(id) };
    });
    return { have, steps };
  }

  medalText(a, need) {
    return t(a.desc, { n: a.unit === '$' ? formatMoney(need) : need.toLocaleString('en-US') });
  }

  // One entry per medal: its next step, or the last one when all are done.
  achievementList() {
    return ACHIEVEMENTS.map((a) => {
      const { have, steps } = this.medalState(a);
      const next = steps.find((s) => !s.got), { need, reward } = next || steps[steps.length - 1];
      return {
        ...a, title: t(a.title), desc: this.medalText(a, need), got: !next,
        steps: steps.length, done: steps.filter((s) => s.got).length,
        progress: next ? Math.max(0, Math.min(1, have / need)) : 1, reward,
      };
    });
  }

  // steps earned so far, of all there are
  medalCount(list = this.achievementList()) {
    return list.reduce((sum, a) => ({ have: sum.have + a.done, all: sum.all + a.steps }), { have: 0, all: 0 });
  }

  // The open step that is closest to its goal, once it is nearly there. A goal that is already reached
  // is paid in a moment, so the one after it counts.
  nearestMedal() {
    let best = null;
    for (const a of ACHIEVEMENTS) {
      const { have, steps } = this.medalState(a), s = steps.find((x) => !x.got && have < x.need);
      if (!s || have / s.need < NEAR || (best && have / s.need <= best.progress)) continue;
      if (a.open && !a.open(this.game, s.need)) continue;
      best = { icon: a.icon, text: this.medalText(a, s.need), have: Math.floor(have * 10) / 10, target: s.need, unit: a.unit || '', reward: s.reward, progress: have / s.need };
    }
    return best;
  }

  // Marks a medal's steps that are reached but not paid yet; returns what they pay together, or null.
  takeSteps(a) {
    const { have, steps } = this.medalState(a), due = steps.filter((s) => !s.got && have >= s.need);
    if (!due.length) return null;
    this.ach.push(...due.map((s) => s.id));
    const last = due[due.length - 1];
    return { n: due.length, amount: due.reduce((sum, s) => sum + s.reward, 0), need: last.need, step: steps.indexOf(last) + 1, steps: steps.length };
  }

  // Careers from before there were medals: the first steps count as earned, without pay.
  checkAchievementsAll() {
    for (const a of ACHIEVEMENTS) {
      const { have, steps } = this.medalState(a);
      if (!steps[0].got && have >= steps[0].need) this.ach.push(a.id);
    }
  }

  checkAchievements() {
    if (!this.game.jobs) return;
    const due = [];
    for (const a of ACHIEVEMENTS) {
      const d = this.takeSteps(a);
      if (d) due.push({ a, ...d });
      if (d && this.stepsKnown) break; // one at a time
    }
    // a save from before the further steps gets everything it is owed at once
    this.stepsKnown = true;
    if (!due.length) return;
    const amount = due.reduce((sum, d) => sum + d.amount, 0), [{ a, need, step, steps }] = due;
    this.credit(amount);
    this.news('card', () => {
      if (due.length > 1) this.game.hud?.medals?.(due.reduce((sum, d) => sum + d.n, 0), amount);
      else this.game.hud?.medal?.({ ...a, title: t(a.title), desc: this.medalText(a, need), step, steps }, amount);
      this.game.audio?.play('perfect', { volume: 0.7 });
      later(() => this.celebratePayment(amount), 500); // the medal card names it
    });
    this.game.save?.mark(true);
  }

  // ---------- lifecycle ----------
  // called once the game (and the save) is loaded
  start(isNewPlayer) {
    this.fresh = isNewPlayer;
    if (isNewPlayer) this.stepsKnown = true;
    // what came in while away
    const awayH = Math.max(0, (Date.now() - this.rent.last) / 3.6e6);
    const before = this.rent.bank, waited = this.pendingRent, carried = waited ? this.away.rent : 0;
    this.accrueRent();
    // only the time away: the box may still hold rent from playing (the tiny bit absorbs rounding)
    this.away = { rent: Math.floor(this.rent.bank - before + 1e-6) + carried, hours: awayH };
    const newDay = this.checkDay(), { move } = this;
    this.move = null;
    this.moved = !!move && !newDay && Math.abs(Date.now() - move.t) < MOVE_MS;
    if (move) this.game.save?.mark(true); // used up: the next reload is a visit again
    if (!this.moved) this.sessions++;
    this.pendingRent = this.rent.bank >= 1 && (this.moved ? move.rent === true : waited || this.wantsWelcome());
    // a night away below the limit is not worth the card: the rent stays in the box and is paid as usual
    if (this.pendingRent && Math.min(Math.floor(this.rent.bank), this.away.rent) < this.rentLimit()) this.pendingRent = false;
    this.heldRent = this.pendingRent ? this.rentCard().total : 0; // what the card names; the rest is paid while playing
    if (!this.pendingRent) this.away.rent = 0;
    this.rankShown = Math.max(this.rankShown, this.rank().level);
    if (!isNewPlayer && this.ach.length === 0 && this.game.jobs && this.game.jobs.stats.built > 0) this.checkAchievementsAll();
    // older saves: count the houses already standing
    if (!this.portfolio && this.game.jobs) {
      for (const p of this.game.jobs.plots) if (p.state === 'done') { this.portfolio += p.design.pay; this.houses++; }
    }
  }

  // show the welcome-back card? (not on the very first visit, nor to somebody who only changed valleys)
  wantsWelcome() {
    if (this.fresh || this.moved) return false;
    return this.canClaimDaily() || (this.away.hours > 1.5 && this.rent.bank >= 100);
  }

  update(dt) {
    this.tick -= dt;
    if (this.tick > 0) return;
    this.tick = 1;
    this.accrueRent();
    if (this.checkDay()) this.game.hud?.toast(t('A new day!'), t('Fresh daily jobs and your streak bonus are waiting'), 'money');
    this.checkJobs();
    this.checkRank();
    if (this.medalWait > 0) this.medalWait--;
    else this.checkAchievements();
    // while playing, rent comes in every few minutes, once it is worth a message (or the box is full)
    if (this.payoutT > 0) this.payoutT--;
    if (this.payoutT <= 0 && !this.game.menus?.open && this.boxRent() >= this.rentLimit()) {
      this.payoutT = RENT_PAYOUT_S;
      this.payBox(this.rentReason());
    }
  }

  serialize() {
    return { d: this.daily, r: { b: this.rent.bank, l: this.rent.last, p: this.rent.paid, c: this.pendingRent, a: this.pendingRent ? this.away.rent : 0 }, pf: this.portfolio, h: this.houses, hq: this.hq, j: this.jobs, w: this.week, rk: this.rankShown, s: this.sessions, a: this.ach, ms: this.stepsKnown };
  }
  restore(s) {
    if (!s) return;
    if (s.d) this.daily = Object.assign(this.daily, s.d);
    if (s.r) this.rent = { bank: s.r.b || 0, last: s.r.l || Date.now(), paid: s.r.p || 0 };
    this.pendingRent = s.r?.c === true; // not in older saves
    this.away.rent = this.pendingRent ? (s.r.a ?? Math.floor(this.rent.bank)) : 0; // older saves: all of it came in while away
    this.heldRent = 0; // start() counts it
    this.portfolio = s.pf || 0;
    this.houses = s.h || 0;
    this.hq = hqStep(s.hq); // not in older saves
    this.jobs = s.j || null;
    this.week = s.w ? { ...s.w } : null; // not in older saves: the current week begins at zero
    this.rankShown = s.rk || 1;
    this.sessions = s.s || 0;
    this.ach = Array.isArray(s.a) ? s.a : [];
    this.stepsKnown = s.ms === true; // not in older saves
  }
}
