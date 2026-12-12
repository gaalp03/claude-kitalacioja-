// Medals: small goals every few minutes early on, long ones for the weeks after. Each pays once.
// check(g) returns [have, need]; the medal unlocks when have >= need.

const up = (g) => Object.values(g.upgrades || {}).reduce((a, b) => a + (b || 0), 0);

export const ACHIEVEMENTS = [
  { id: 'scoop', icon: 'dig', title: 'First scoop', desc: 'Dig your first cubic metre', reward: 200, check: (g) => [g.jobs.stats.dug, 1] },
  { id: 'fullload', icon: 'truck', title: 'Full load', desc: 'Fill the dump truck to the brim', reward: 300, check: (g) => [g.truck.load() >= g.truck.capacity * 0.95 ? 1 : 0, 1] },
  { id: 'tip', icon: 'tip', title: 'Tipping point', desc: 'Haul 5 m³ of spoil to the yard', reward: 300, check: (g) => [g.jobs.stats.hauled, 5] },
  { id: 'pit', icon: 'dig', title: 'Hole in one', desc: 'Finish a foundation pit', reward: 500, check: (g) => [Math.max(g.jobs.stats.pits || 0, g.jobs.stats.built || 0), 1] },
  { id: 'pour', icon: 'pour', title: 'Liquid stone', desc: 'Pour 5 m³ of concrete', reward: 400, check: (g) => [g.jobs.stats.poured, 5] },
  { id: 'lift', icon: 'hook', title: 'Up she goes', desc: 'Set your first element with the crane', reward: 400, check: (g) => [g.jobs.stats.lifted, 1] },
  { id: 'house', icon: 'house', title: 'Keys handed over', desc: 'Finish your first house', reward: 1000, check: (g) => [g.jobs.stats.built, 1] },
  { id: 'paint', icon: 'wrench', title: 'Fresh coat', desc: 'Give the fleet a new paint job', reward: 500, check: (g) => [(g.ownedPaints || []).length > 1 || (g.paint && g.paint !== 'yellow') ? 1 : 0, 1] },
  { id: 'perfect5', icon: 'target', title: 'Laser eye', desc: 'Set 5 elements perfectly', reward: 800, check: (g) => [g.jobs.stats.perfect, 5] },
  { id: 'upg3', icon: 'wrench', title: 'Kitted out', desc: 'Buy 3 upgrades', reward: 1000, check: (g) => [up(g), 3] },
  { id: 'streak3', icon: 'calendar', title: 'Regular', desc: 'Play 3 days in a row', reward: 1000, check: (g) => [g.meta.daily.streak, 3] },
  { id: 'houses3', icon: 'house', title: 'Street builder', desc: 'Finish 3 houses', reward: 2000, check: (g) => [g.jobs.stats.built, 3] },
  { id: 'dug100', icon: 'dig', title: 'Mole', desc: 'Dig 100 m³', reward: 1500, check: (g) => [g.jobs.stats.dug, 100] },
  { id: 'haul100', icon: 'truck', title: 'Haulage king', desc: 'Haul 100 m³ of spoil', reward: 1500, check: (g) => [g.jobs.stats.hauled, 100] },
  { id: 'pour50', icon: 'pour', title: 'Concrete jungle', desc: 'Pour 50 m³ of concrete', reward: 1500, check: (g) => [g.jobs.stats.poured, 50] },
  { id: 'valley', icon: 'star', title: 'Valley maker', desc: 'Build all six plots in a valley', reward: 5000, check: (g) => [g.jobs.plots.filter((p) => p.state === 'done').length + (g.jobs.cycle || 0) * 6, 6] },
  { id: 'streak7', icon: 'gift', title: 'Dedicated', desc: 'Play 7 days in a row', reward: 3000, check: (g) => [g.meta.daily.streak, 7] },
  { id: 'perfect25', icon: 'target', title: 'Precision crane', desc: 'Set 25 elements perfectly', reward: 3000, check: (g) => [g.jobs.stats.perfect, 25] },
  { id: 'valley2', icon: 'school', title: 'Moving on', desc: 'Start a second valley', reward: 2000, check: (g) => [g.jobs.cycle || 0, 1] },
  { id: 'tycoon', icon: 'coin', title: 'Tycoon', desc: 'Earn $500,000 in total', reward: 10000, check: (g) => [g.jobs.earned, 500000] },
];
