// The new extra of a finished house for the show after the shop (see HqShow in hq-show.js): what it is
// called, where its dust goes up, and the side from which it can be seen.
import * as THREE from 'three';
import { makeSolid } from '../world/sightline.js';
import { EXTRAS, extraView, gardenTrees } from './extras.js';
import { housePoints, obstacles, partSolids } from './photo.js';
import { showCamera } from './hq-show.js';
import { formatMoney } from '../core/util.js';
import { t } from '../core/i18n.js';

const REACH = 55; // m around the house in which something could stand in front of it
// Angles off the front, the best ones first: further round than at the headquarters, a terrace may lie beside the house.
const TURNS = [26, -26, 34, -34, 18, -18, 44, -44, 10, -10, 54, -54, 0, 64, -64, 74, -74, 50, -50]; // (the last two for a gap between the trees)
// Above the ground. Panels on a flat roof only show from higher up.
const LOW = [15, 19, 24, 11, 30, 37, 44, 51], HIGH = [38, 34, 42, 30, 47, 51, 55];

// The camera for the house on `plot` with its extras from step `from` up to `to` in full view.
export function houseCamera(game, plot, from, to, aspect) {
  const T = game.world.terrain, seen = [], points = housePoints(plot), own = [...plot.building.solids];
  const at = ([x, y, z]) => { const w = plot.toWorld(x, z); return new THREE.Vector3(w.x, plot.lotLevel + y, w.z); };
  for (let step = from; step < to; step++) {
    const view = extraView(plot, step);
    seen.push(...view.seen.map(at));
    points.push(...view.edge.map(at));
  }
  points.push(...seen);
  for (const [x, z] of gardenTrees(plot)) {
    const w = plot.toWorld(x, z);
    own.push(makeSolid(w.x, plot.lotLevel, w.z, plot.yaw, 0.95, -0.95, 0.95, 1.1, 2.85));
  }
  const blocks = obstacles(game, plot.def, plot.building, REACH), near = (o, r = REACH) => Math.hypot(o.x - plot.def.x, o.z - plot.def.z) < r;
  // walls, slabs and roofs that wait beside another house
  for (const { state, elements } of game.jobs.plots) {
    if (state !== 'done') for (const el of elements) if (el.state === 'laydown' && el.obj?.visible && near(el.pos)) partSolids(el.obj, blocks[0].solids);
  }
  // cars: the one on the road, and those of the residents (Traffic.park() decides about these in every frame)
  const { car, parked = [] } = game.traffic || {};
  const add = (root, x, z, yaw) => blocks.push({ movable: [root], solids: [makeSolid(x, T.heightAt(x, z), z, yaw, 1.05, -2.1, 2.1, 0, 1.6)] });
  if (car?.root.visible && near(car.pos)) add(car.root, car.pos.x, car.pos.z, car.heading);
  for (const p of parked) if (p.plot.state === 'done' && near(p)) add(p.root, p.x, p.z, p.plot.yaw);
  const high = to > 2 && plot.elements.find(({ e }) => e.kind === 'roof').e.roof !== 'gable';
  return showCamera(game, { front: plot.yaw, points, seen, blocks, own, turns: TURNS, tilts: high ? HIGH : LOW, aspect });
}

// What the show needs to know of the house, see hqItem() in hq-show.js.
export function houseItem(game, plot, from) {
  return {
    key: plot.id,
    from,
    get to() { return plot.extras; },
    at: new THREE.Vector3(plot.def.x, plot.slabTop, plot.def.z),
    set: (step) => plot.showExtras(step),
    camera(aspect) { return houseCamera(game, plot, from, this.to, aspect); },
    dust() { for (let step = from; step < this.to; step++) plot.extraDust(step); },
    get place() { return t(plot.def.name); },
    get titles() { return EXTRAS.slice(from, this.to).map((x) => t(x.title)); },
    get text() { return t('{name} now pays {v}/h in rent', { name: this.place, v: formatMoney(game.meta.houseRent(plot)) }); },
  };
}
