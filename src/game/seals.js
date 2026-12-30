// Three seals to earn for every design, for the whole career: set every element perfectly, fulfil the hard
// wish and build within the target time. A seal pays once; all three put a weathervane on the house.
import { tk } from '../core/i18n.js';
import { DESIGNS } from './designs.js';
import { streetPlots } from '../world/layout.js';
import { UPGRADES } from '../ui/menus.js';
import { buildSeconds } from './build-estimate.js';

export const SEALS = [
  { id: 'flawless', bit: 1, title: tk('Flawless'), how: tk('Set every element perfectly') },
  { id: 'client', bit: 2, title: tk('Demanding client'), how: tk('Fulfil the hard wish') },
  { id: 'time', bit: 4, title: tk('On schedule'), how: tk('Build in {time} or less') },
];
export const ALL_SEALS = 7;
export const SEAL_SHARE = 0.1; // of the contract, for each new seal

const LEVEL = 2, SLACK = 1.15; // a normal build with the machines of level 2 may take 15% more than the estimate

// The estimate wants a plot's pit, spoil, slab and lifts; the street's plot definitions have all of it.
function profile(def) {
  const d = DESIGNS[def.design], pitVolume = d.W * d.D * d.pitDepth;
  let digTarget = d.digTarget || 0.9;
  if (def.maxDigVolume) digTarget = Math.min(digTarget, def.maxDigVolume / pitVolume);
  return { def, phases: d.phases(), pitVolume, digTarget, spoilTarget: Math.round(pitVolume * (d.spoilFactor || 0.5)), pourTarget: d.concrete };
}

const targets = {};

// s to build `design` in, on any plot it stands on: the estimate with the machines of level 2 on the
// slower plot, with 15% to spare, up to a whole five seconds.
export function sealSeconds(design) {
  if (targets[design] === undefined) {
    const levels = Object.fromEntries(UPGRADES.map((u) => [u.id, Math.min(LEVEL, u.prices.length)]));
    const defs = [0, 1, 2].flatMap((s) => streetPlots(s)).filter((d) => d.design === design);
    targets[design] = Math.ceil(Math.max(...defs.map((d) => buildSeconds(profile(d), levels))) * SLACK / 5) * 5;
  }
  return targets[design];
}

// The seals (bits) that a finished house earns. `time`: whole seconds of the build, 0 when it was not timed.
export function sealsEarned({ perfect, total, hard, time, design }) {
  return (total > 0 && perfect === total ? 1 : 0) | (hard ? 2 : 0) | (time > 0 && time <= sealSeconds(design) ? 4 : 0);
}

export const sealCount = (mask) => (mask & 1) + (mask >> 1 & 1) + (mask >> 2 & 1);

// What the career has to hold: a whole number of bits for every design, nothing else.
export function cleanSeals(raw, bestTimes) {
  const out = {};
  for (const id of Object.keys(DESIGNS)) {
    const v = raw?.[id];
    let mask = Number.isInteger(v) && v > 0 && v <= ALL_SEALS ? v : 0;
    if (bestTimes?.[id] > 0 && bestTimes[id] <= sealSeconds(id)) mask |= 4; // an old best time counts
    if (mask) out[id] = mask;
  }
  return out;
}
