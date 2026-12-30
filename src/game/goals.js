// The one thing to save up for next, for the HUD's goal chip: the cheapest upgrade that is left,
// then the next step of the headquarters, then the cheapest paint job or extra for a finished house, then the next builder level - so there is
// always a goal on screen.
import { UPGRADES, PAINTS, levelLocked } from '../ui/menus.js';
import { EXTRAS } from './extras.js';
import { HQ_STEPS } from '../world/headquarters.js';

// a need of 0 (or none) means there is nothing to buy
const cheapest = (list) => list.reduce((best, it) => (it.need > 0 && !(best?.need <= it.need) ? it : best), null);

// -> { kind: 'upgrade' | 'hq' | 'paint' | 'extra' | 'level', id (of the plot for an extra), title (English key),
//      place (extra: the plot's name, English key), have, need, progress 0..1, ready }
export function nextGoal(game) {
  const money = game.jobs.money, up = game.upgrades || {}, owned = game.ownedPaints || [];
  const upgrade = (u) => {
    const lv = up[u.id] || 0;
    return { kind: 'upgrade', id: u.id, title: u.title, need: levelLocked(lv, game.jobs.cycle) ? 0 : u.prices[lv] };
  };
  const step = HQ_STEPS[game.meta?.hq || 0], hq = step && { kind: 'hq', id: 'hq', title: step.title, need: step.price };
  const goal = cheapest(UPGRADES.map(upgrade)) || hq || cheapest([
    ...PAINTS.map((p) => ({ kind: 'paint', id: p.id, title: p.title, need: owned.includes(p.id) ? 0 : p.price })),
    ...game.jobs.plots.map((p) => ({ kind: 'extra', id: p.id, title: EXTRAS[p.extras]?.title, place: p.def.name, need: game.jobs.extraPrice(p) })),
  ]);
  if (goal) {
    const ready = money >= goal.need;
    return { ...goal, have: ready ? goal.need : money, progress: Math.min(1, money / goal.need), ready };
  }
  const r = game.meta.rank();
  return { kind: 'level', id: r.level + 1, title: r.name, have: game.jobs.earned, need: Math.ceil(r.next), progress: r.progress, ready: false };
}
