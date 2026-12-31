// Medals: small goals every few minutes early on, long ones for the weeks after. Each step pays once.
import { tk } from '../core/i18n.js';
// check(g) returns [have, need]; the medal unlocks when have >= need.
// more: [need, reward] of the silver and the gold step, which go on counting the same thing. The first
// step is saved under the medal's own id, the others as id-2 and id-3. {n} in desc is the step's goal.
// open(g, need): false while a goal is out of reach for now, so nothing points at it.

const up = (g) => Object.values(g.upgrades || {}).reduce((a, b) => a + (b || 0), 0);

// Can this valley still end with `need` stars? Once it is finished, the next one can.
function starsLeft(g, need) {
  const J = g.jobs, done = J.plots.filter((p) => p.state === 'done').length;
  return done === J.plots.length || J.valleyStars + (J.plots.length - done) * 3 >= need;
}

export const PERFECT_ROW = [10, 25, 50]; // perfect fits in a row: also named in the contract card while a row runs

export const ACHIEVEMENTS = [
  { id: 'scoop', icon: 'dig', title: tk('First scoop'), desc: tk('Dig your first cubic metre'), reward: 200, check: (g) => [g.jobs.stats.dug, 1] },
  { id: 'fullload', icon: 'truck', title: tk('Full load'), desc: tk('Fill the dump truck to the brim'), reward: 300, check: (g) => [g.truck.load() >= g.truck.capacity * 0.95 ? 1 : 0, 1] },
  { id: 'tip', icon: 'tip', title: tk('Tipping point'), desc: tk('Haul 5 m³ of spoil to the yard'), reward: 300, check: (g) => [g.jobs.stats.hauled, 5] },
  { id: 'pit', icon: 'dig', title: tk('Hole in one'), desc: tk('Finish a foundation pit'), reward: 500, check: (g) => [Math.max(g.jobs.stats.pits || 0, g.jobs.stats.built || 0), 1] },
  { id: 'pour', icon: 'pour', title: tk('Liquid stone'), desc: tk('Pour 5 m³ of concrete'), reward: 400, check: (g) => [g.jobs.stats.poured, 5] },
  { id: 'lift', icon: 'hook', title: tk('Up she goes'), desc: tk('Set your first element with the crane'), reward: 400, check: (g) => [g.jobs.stats.lifted, 1] },
  { id: 'house', icon: 'house', title: tk('Keys handed over'), desc: tk('Finish your first house'), reward: 1000, check: (g) => [g.jobs.stats.built, 1] },
  { id: 'paint', icon: 'wrench', title: tk('Fresh coat'), desc: tk('Give the fleet a new paint job'), reward: 500, check: (g) => [(g.ownedPaints || []).length > 1 || (g.paint && g.paint !== 'yellow') ? 1 : 0, 1] },
  { id: 'perfect5', icon: 'target', title: tk('Laser eye'), desc: tk('Set 5 elements perfectly'), reward: 800, check: (g) => [g.jobs.stats.perfect, 5] },
  { id: 'upg3', icon: 'wrench', title: tk('Kitted out'), desc: tk('Buy 3 upgrades'), reward: 1000, check: (g) => [up(g), 3] },
  { id: 'streak3', icon: 'calendar', title: tk('Regular'), desc: tk('Play 3 days in a row'), reward: 1000, check: (g) => [g.meta.daily.streak, 3] },
  { id: 'timed8', icon: 'dig', title: tk('Like clockwork'), desc: tk('Time 8 scoops well in a row'), reward: 1500, check: (g) => [g.jobs.stats.bestTimedRow || 0, 8] },
  { id: 'houses3', icon: 'house', title: tk('Street builder'), desc: tk('Finish {n} houses'), reward: 2000, more: [[12, 4000], [30, 8000]], check: (g) => [g.jobs.stats.built, 3] },
  { id: 'dug100', icon: 'dig', title: tk('Mole'), desc: tk('Dig {n} m³'), unit: 'm³', reward: 1500, more: [[400, 3000], [1000, 6000]], check: (g) => [g.jobs.stats.dug, 100] },
  { id: 'smoothRun', icon: 'truck', title: tk('Steady driver'), desc: tk('Make {n} smooth hauls in a row'), reward: 1500, more: [[4, 3000], [6, 6000]], check: (g) => [g.jobs.stats.bestSmoothRun || 0, 2] },
  { id: 'perfectRow', icon: 'target', title: tk('Spotless row'), desc: tk('Set {n} elements in a row perfectly'), reward: 1500, more: [[PERFECT_ROW[1], 3000], [PERFECT_ROW[2], 6000]], check: (g) => [g.jobs.stats.bestPerfectRun || 0, PERFECT_ROW[0]] },
  { id: 'hardWish', icon: 'crown', title: tk('Hard to please'), desc: tk('Hard client wishes fulfilled: {n}'), reward: 1500, more: [[3, 3000], [5, 6000]], check: (g) => [g.jobs.stats.hardWishes || 0, 1] },
  { id: 'haul100', icon: 'truck', title: tk('Haulage king'), desc: tk('Haul {n} m³ of spoil'), unit: 'm³', reward: 1500, more: [[250, 3000], [700, 6000]], check: (g) => [g.jobs.stats.hauled, 100] },
  { id: 'pour50', icon: 'pour', title: tk('Concrete jungle'), desc: tk('Pour {n} m³ of concrete'), unit: 'm³', reward: 1500, more: [[200, 3000], [600, 6000]], check: (g) => [g.jobs.stats.poured, 50] },
  { id: 'valley', icon: 'star', title: tk('Valley maker'), desc: tk('Build all six plots in a valley'), reward: 5000, check: (g) => [g.jobs.plots.filter((p) => p.state === 'done').length + (g.jobs.cycle || 0) * 6, 6] },
  { id: 'streak7', icon: 'gift', title: tk('Dedicated'), desc: tk('Play 7 days in a row'), reward: 3000, check: (g) => [g.meta.daily.streak, 7] },
  { id: 'perfect25', icon: 'target', title: tk('Precision crane'), desc: tk('Set {n} elements perfectly'), reward: 3000, more: [[100, 6000], [300, 12000]], check: (g) => [g.jobs.stats.perfect, 25] },
  { id: 'valley2', icon: 'school', title: tk('Moving on'), desc: tk('Start a second valley'), reward: 2000, check: (g) => [g.jobs.cycle || 0, 1] },
  { id: 'stars12', icon: 'star', title: tk('Star architect'), desc: tk('Finish a valley with {n} of 18 stars'), reward: 3000, more: [[15, 6000], [18, 12000]], check: (g) => [g.jobs.stats.bestValleyStars || 0, 12], open: starsLeft },
  { id: 'tycoon', icon: 'coin', title: tk('Tycoon'), desc: tk('Earn {n} in total'), unit: '$', reward: 10000, more: [[1500000, 20000], [4000000, 40000]], check: (g) => [g.jobs.earned, 500000] },
];
