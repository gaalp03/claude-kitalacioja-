// The new extra or colour of a finished house for the show after the shop (see HqShow in hq-show.js): what it is
// called, where its dust goes up, and the side from which it can be seen.
import * as THREE from 'three';
import { makeSolid } from '../world/sightline.js';
import { EXTRAS, extraView, gardenTrees } from './extras.js';
import { houseColor, ORIGINAL } from './house-colors.js';
import { housePoints, obstacles, partSolids } from './photo.js';
import { showCamera } from './hq-show.js';
import { formatMoney } from '../core/util.js';
import { t } from '../core/i18n.js';

const REACH = 55; // m around the house in which something could stand in front of it
// Angles off the front, the best ones first: further round than at the headquarters, a terrace may lie beside the house.
const TURNS = [26, -26, 34, -34, 18, -18, 44, -44, 10, -10, 54, -54, 0, 64, -64, 74, -74, 50, -50]; // (the last two for a gap between the trees)
// Above the ground. Panels on a flat roof only show from higher up.
const LOW = [15, 19, 24, 11, 30, 37, 44, 51], HIGH = [38, 34, 42, 30, 47, 51, 55];

// Where new colours show, [x, height above the lot, z] in building coordinates: the front wall, and the
// slope of a gable roof.
function colorView(plot) {
  const { W, D } = plot.design, roof = plot.elements.find(({ e }) => e.kind === 'roof').e, top = roof.pos[1] - 0.7;
  const wall = [-W / 2 + 0.5, 0, W / 2 - 0.5].flatMap((x) => [[x, 1.2, D / 2 + 0.15], [x, top, D / 2 + 0.15]]);
  return roof.roof === 'gable' ? [...wall, ...extraView(plot, 2).seen] : wall;
}

// The camera for the house on `plot` with its extras from step `from` up to `to` in full view, or its front
// when there are no new ones.
export function houseCamera(game, plot, from, to, aspect) {
  const T = game.world.terrain, seen = [], points = housePoints(plot), own = [...plot.building.solids];
  const at = ([x, y, z]) => { const w = plot.toWorld(x, z); return new THREE.Vector3(w.x, plot.lotLevel + y, w.z); };
  for (let step = from; step < to; step++) {
    const view = extraView(plot, step);
    seen.push(...view.seen.map(at));
    points.push(...view.edge.map(at));
  }
  if (from === to) seen.push(...colorView(plot).map(at));
  points.push(...seen);
  if (to > 0) for (const [x, z] of gardenTrees(plot)) {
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
  const high = from < 3 && to > 2 && plot.elements.find(({ e }) => e.kind === 'roof').e.roof !== 'gable';
  return showCamera(game, { front: plot.yaw, points, seen, blocks, own, turns: TURNS, tilts: high ? HIGH : LOW, aspect });
}

// What the show needs to know of the house as it is before the purchase, see hqItem() in hq-show.js.
export function houseItem(game, plot) {
  const from = { extras: plot.extras, color: plot.color };
  return {
    key: plot.id,
    from,
    get to() { return { extras: plot.extras, color: plot.color }; },
    get changed() { return plot.extras !== from.extras || plot.color !== from.color; },
    at: new THREE.Vector3(plot.def.x, plot.slabTop, plot.def.z),
    set({ extras, color }) {
      plot.showExtras(extras);
      plot.showColor(color);
    },
    camera(aspect) { return houseCamera(game, plot, from.extras, plot.extras, aspect); },
    dust() {
      for (let step = from.extras; step < plot.extras; step++) plot.extraDust(step);
      if (plot.color !== from.color) plot.colorDust();
    },
    get place() { return t(plot.def.name); },
    get titles() {
      const names = EXTRAS.slice(from.extras, plot.extras).map((x) => t(x.title));
      if (plot.color !== from.color) names.push(t(houseColor(plot.color)?.title ?? ORIGINAL));
      return names;
    },
    get text() {
      if (plot.extras === from.extras) return t('Fresh paint: {name}', { name: this.place });
      return t('{name} now pays {v}/h in rent', { name: this.place, v: formatMoney(game.meta.houseRent(plot)) });
    },
  };
}
