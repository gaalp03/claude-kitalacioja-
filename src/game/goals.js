// The one thing to save up for next, for the HUD's goal chip: the cheapest upgrade that is left,
// then the cheapest paint job, then the next builder level - so there is always a goal on screen.
import { UPGRADES, PAINTS } from '../ui/menus.js';

const cheapest = (list, price) => {
  let best = null;
  for (const it of list) {
    const need = price(it);
    if (need > 0 && (!best || need < best.need)) best = { id: it.id, title: it.title, need };
  }
  return best;
};

// -> { kind: 'upgrade' | 'paint' | 'level', id, title (English key), have, need, progress 0..1, ready }
export function nextGoal(game) {
  const money = game.jobs.money, up = game.upgrades || {}, owned = game.ownedPaints || [];
  let kind = 'upgrade';
  let goal = cheapest(UPGRADES, (u) => u.prices[up[u.id] || 0]);
  if (!goal) {
    kind = 'paint';
    goal = cheapest(PAINTS, (p) => (owned.includes(p.id) ? 0 : p.price));
  }
  if (goal) {
    const ready = money >= goal.need;
    return { kind, ...goal, have: ready ? goal.need : money, progress: Math.min(1, money / goal.need), ready };
  }
  const r = game.meta.rank();
  return { kind: 'level', id: r.level + 1, title: r.name, have: game.jobs.earned, need: Math.ceil(r.next), progress: r.progress, ready: false };
}
