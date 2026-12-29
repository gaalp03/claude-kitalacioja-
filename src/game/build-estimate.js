// Which upgrade shortens a house most? An estimate of the time it takes with the given machines, from the
// plot's pit, spoil trips, slab and lifts. Only what an upgrade can change has to be right in here.
import { UPGRADES, levelLocked } from '../ui/menus.js';
import { tripMetres } from './haul.js';

// Measured with the real machines in Auto mode, pits B to F at levels 0 to 2 (2026-12-29).
const DIG_S = 9; // s per m³ with the stock excavator
const DIG_IDLE = 0.08; // the share of it that neither bucket nor pump shortens
const BUCKET_FILL = 0.9; // a wider bucket is not filled as well: 1.33 times the size digs 1.3 times as much
const MPS = 8, ENGINE_FELT = 0.55; // m/s on the road, and how much of a stronger engine is left after the corners
const BODY_FULL = 0.9, SPOIL_SLACK = 0.2; // see Jobs.loadTarget() and spoilNeeded()
const TIP_S = 20; // s per spoil trip besides the road: line up, tip and go back to the excavator
const POUR_S = 27; // s per concrete trip besides the road: line up at the plant and at the chute
const HOOK_S = 5, LIFT_S = 6; // s per element at the hook and the outline, and hoisting and slewing with the stock winch
const HOIST = 2.6; // m/s

const specs = (levels) => Object.fromEntries(UPGRADES.map((u) => [u.id, u.at(levels?.[u.id] || 0)]));

// s for the whole house on `plot`. The boom is not in it: the stock one reaches every element.
export function buildSeconds(plot, levels) {
  const u = specs(levels), stock = specs(), road = (type) => tripMetres(type, plot) / (MPS * u.engine ** ENGINE_FELT);
  const pace = (u.bucket / stock.bucket) ** BUCKET_FILL * u.hydraulics;
  const dig = plot.pitVolume * plot.digTarget * DIG_S * (DIG_IDLE + (1 - DIG_IDLE) / pace);
  const loads = Math.ceil((plot.spoilTarget - SPOIL_SLACK) / (u.body * BODY_FULL)); // the crew brings the empty truck back
  const drums = Math.ceil(plot.pourTarget / u.drum);
  let lift = 0;
  for (const { elements } of plot.phases) for (const e of elements) lift += HOOK_S + (LIFT_S + 2 * e.pos[1] / HOIST) / u.winch;
  return dig + loads * (TIP_S + road('truck')) + drums * POUR_S + (2 * drums - 1) * road('mixer') + lift;
}

// The next level that saves the most time on `plot` and can be paid now, or null.
// -> { upgrade (of UPGRADES), level (before buying), price, saves (s) }
export function upgradeOffer(plot, levels, money, cycle) {
  if (!plot) return null;
  const now = buildSeconds(plot, levels);
  let best = null;
  for (const upgrade of UPGRADES) {
    const level = levels?.[upgrade.id] || 0, price = upgrade.prices[level];
    if (!price || price > money || levelLocked(level, cycle)) continue;
    const saves = now - buildSeconds(plot, { ...levels, [upgrade.id]: level + 1 });
    if (saves > (best?.saves || 1e-6)) best = { upgrade, level, price, saves };
  }
  return best;
}
