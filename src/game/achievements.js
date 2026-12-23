// Medals: small goals every few minutes early on, long ones for the weeks after. Each pays once.
import { tk } from '../core/i18n.js';
// check(g) returns [have, need]; the medal unlocks when have >= need.

const up = (g) => Object.values(g.upgrades || {}).reduce((a, b) => a + (b || 0), 0);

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
  { id: 'houses3', icon: 'house', title: tk('Street builder'), desc: tk('Finish 3 houses'), reward: 2000, check: (g) => [g.jobs.stats.built, 3] },
  { id: 'dug100', icon: 'dig', title: tk('Mole'), desc: tk('Dig 100 m³'), reward: 1500, check: (g) => [g.jobs.stats.dug, 100] },
  { id: 'haul100', icon: 'truck', title: tk('Haulage king'), desc: tk('Haul 100 m³ of spoil'), reward: 1500, check: (g) => [g.jobs.stats.hauled, 100] },
  { id: 'pour50', icon: 'pour', title: tk('Concrete jungle'), desc: tk('Pour 50 m³ of concrete'), reward: 1500, check: (g) => [g.jobs.stats.poured, 50] },
  { id: 'valley', icon: 'star', title: tk('Valley maker'), desc: tk('Build all six plots in a valley'), reward: 5000, check: (g) => [g.jobs.plots.filter((p) => p.state === 'done').length + (g.jobs.cycle || 0) * 6, 6] },
  { id: 'streak7', icon: 'gift', title: tk('Dedicated'), desc: tk('Play 7 days in a row'), reward: 3000, check: (g) => [g.meta.daily.streak, 7] },
  { id: 'perfect25', icon: 'target', title: tk('Precision crane'), desc: tk('Set 25 elements perfectly'), reward: 3000, check: (g) => [g.jobs.stats.perfect, 25] },
  { id: 'valley2', icon: 'school', title: tk('Moving on'), desc: tk('Start a second valley'), reward: 2000, check: (g) => [g.jobs.cycle || 0, 1] },
  { id: 'tycoon', icon: 'coin', title: tk('Tycoon'), desc: tk('Earn $500,000 in total'), reward: 10000, check: (g) => [g.jobs.earned, 500000] },
];
