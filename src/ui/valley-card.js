// The way from a finished valley into the next one: what the "Next valley" card says in the HUD, on the
// result screen and in the pause menu. It only reads from the game; the light, the colours and the pay
// of the valley being played stay as they are until the player starts the next one.
import { lookFor } from '../world/looks.js';
import { PLOTS, streetPlots } from '../world/layout.js';
import { DESIGNS } from '../game/designs.js';
import { houseSketch } from './blueprint.js';
import { t } from '../core/i18n.js';

const percent = (v) => Math.round(v * 100);

// null while a plot of this valley is still open, or its last handover is still being celebrated
// -> { look, pay and now (percent of the first valley's contracts), plot (the first one over there),
//      fresh (names of the buildings never built before), unlocks (the machines' third level goes on sale there, see levelLocked() in menus.js) }
export function nextValley(game) {
  const J = game.jobs;
  if (J.plot || game.handovers?.length) return null;
  const cycle = (J.cycle || 0) + 1, def = streetPlots(J.nextStreet)[0], design = DESIGNS[def.design];
  // what the career has not built yet: every handover leaves a time for its design
  const fresh = streetPlots(J.nextStreet).filter((d) => !PLOTS.some((p) => p.design === d.design) && !J.stats.bestTimes?.[d.design]).map((d) => d.name);
  return { look: lookFor(cycle), pay: percent(J.payMultiplier(cycle)), now: percent(J.payMultiplier()), plot: { def, design, phases: design.phases(), elements: [] }, unlocks: cycle === 1, fresh };
}

export function valleyText(v) {
  return `<em>${t('Next valley')} · ${t(v.plot.def.name)}</em><b>${t(v.look.title)}</b><span>${t('Contracts pay <b>{p}%</b> (now {q}%)', { p: v.pay, q: v.now })}</span>${v.unlocks ? `<span>${t('Unlocks <b>level 3</b> for your machines')}</span>` : ''}${v.fresh.length === 2 ? `<span class="v-new">${t('New: <b>{a} and {b}</b>', { a: t(v.fresh[0]), b: t(v.fresh[1]) })}</span>` : v.fresh.length ? `<span class="v-new">${t('New: <b>{a}</b>', { a: t(v.fresh[0]) })}</span>` : ''}<span>${t('Cash, machines and upgrades come along')}</span>`;
}

// the menus' version, with the first house drawn in the next valley's colours
export function valleyCard(v) {
  return `<div class="house-card valley">${houseSketch(v.plot, v.look.house)}<div>${valleyText(v)}</div></div>`;
}
