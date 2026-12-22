// The result card: the photo of the finished house shows all of it from a front corner, whatever is
// parked around it, and leaves the game as it was; the stars and the money end on what was paid.
// Checked with the real valley, houses and machines. Run from tools/test-unit.mjs (no renderer).
import assert from 'node:assert/strict';
import { PerspectiveCamera, Raycaster, Scene, Vector3 } from 'three';
import { makeDocument } from './mini-dom.mjs';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Crew } from '../src/game/workers.js';
import { housePoints, photoCamera, takePhoto } from '../src/game/photo.js';
import { LOOKS } from '../src/world/looks.js';
import { World } from '../src/world/world.js';
import { Crane } from '../src/vehicles/crane.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { Menus } from '../src/ui/menus.js';
import { Reveal, starRate } from '../src/ui/reveal.js';
import { formatMoney } from '../src/core/util.js';

const saved = new Map();
for (const [name, value] of Object.entries({ window: new EventTarget(), document: makeDocument() })) {
  saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function makeValley() {
  const world = new World();
  world.prepareGround();
  world.build({ capabilities: { getMaxAnisotropy: () => 1 } });
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), world, vehicles: [], active: null, settings: { quality: 'high' }, upgrades: {}, time: 0,
    camera: new PerspectiveCamera(58, 16 / 9, 0.22, 1800), audio: { play() {} }, hint() {}, sdk: { happytime() {} },
    rig: { shake: 0 }, input: null, delivery: null, player: null,
    dirt: { receivers: new Set(), dustCount: 0, impact() {}, goldSparks() {}, puff() {}, burst() {} },
    sky: { sunDir: new Vector3() },
  });
  g.excavator = new Excavator(g);
  g.truck = new DumpTruck(g);
  g.crane = new Crane(g);
  g.vehicles.push(g.excavator, g.truck, g.crane);
  g.jobs = new Jobs(g);
  g.crew = new Crew(g);
  g.rig.buildings = [...world.houses, ...g.jobs.plots.map((p) => p.building)];
  g.scene.add(world.group);
  return g;
}

try {
  const g = makeValley(), ray = new Raycaster(), v = new Vector3();
  // spots around the house: sides, front corners, right in front of the door
  const PARKED = [[1, 0], [-1, 0], [1, 1], [-1, 1], [0.1, 1.1]];
  for (const p of g.jobs.plots) {
    g.jobs.fastForward(p, { ph: 3, el: [] }, true);
    const { W, D } = p.design, points = housePoints(p);
    PARKED.forEach(([sx, sz], k) => {
      const at = (i, more) => { const [x, z] = PARKED[i % PARKED.length]; return p.toWorld(x * (W / 2 + more), z * (D / 2 + more)); };
      const c = at(k, 6), tr = at(k + 2, 5), ex = at(k + 1, 11);
      g.crane.place(c.x, c.z, p.yaw + k);
      g.truck.place(tr.x, tr.z, p.yaw + 1 + k);
      g.excavator.place(ex.x, ex.z, p.yaw);
      g.sky.sunDir.fromArray(LOOKS[k % 3].sunDir).normalize();
      for (const aspect of [16 / 9, 3, 390 / 844]) {
        const label = `plot ${p.id}, machines ${k}, canvas ${aspect.toFixed(2)}`;
        const { camera, hidden, inTheWay } = photoCamera(g, p, aspect);
        assert.equal(hidden, 0, `${label}: nothing fixed in front of the house`);
        // in front of the house and off to one side: two walls show
        const eye = p.toLocal(camera.position.x, camera.position.z), turn = Math.abs(Math.atan2(eye.x, eye.z)) * 180 / Math.PI;
        assert.ok(turn > 9 && turn < 56, `${label}: ${turn.toFixed(0)} degrees off the front`);
        assert.ok(camera.position.y > g.world.terrain.heightAt(camera.position.x, camera.position.z) + 0.9, label);
        // the picture is 2:1, cut out of the middle of the canvas
        const kx = Math.max(1, aspect / 2), ky = Math.max(1, 2 / aspect);
        for (const q of points) {
          v.copy(q).project(camera);
          assert.ok(Math.abs(v.x * kx) < 0.97 && Math.abs(v.y * ky) < 0.97, `${label}: all of the house in the picture`);
        }
        if (aspect !== 16 / 9) continue;
        // against the real machines
        const roots = g.vehicles.map((m) => m.root).filter((r) => !inTheWay.includes(r));
        for (const r of roots) r.updateMatrixWorld(true);
        let hit = 0;
        for (const q of points) {
          ray.set(camera.position, v.copy(q).sub(camera.position).normalize());
          ray.far = camera.position.distanceTo(q) - 0.3;
          if (ray.intersectObjects(roots, true).length) hit++;
        }
        assert.ok(hit <= points.length * 0.02, `${label}: ${hit} of ${points.length} points behind a machine`);
      }
    });
  }

  // ---------- taking it: one frame, everything as before, and null when it fails ----------
  const shots = [];
  const pit = g.world.terrainMaterial.userData.uPitOn;
  const lost = { now: false };
  g.renderer = {
    domElement: { width: 1280, height: 720 }, toneMapping: 4, autoClear: true, shadowMap: { autoUpdate: true },
    getContext: () => ({ isContextLost: () => lost.now }), setRenderTarget() {},
  };
  g.sky.update = () => {};
  g.guide = { arrow: { visible: true }, beam: { visible: false } };
  g.post = { cockpitOn: true, render: (scene, camera) => {
    shots.push(camera);
    assert.deepEqual([g.guide.arrow.visible, g.post.cockpitOn, pit.value], [false, false, 0], 'no arrows and no dashboard in the picture');
    if (g.fail) { g.renderer.toneMapping = 0; g.renderer.autoClear = false; throw new Error('draw'); }
  } };
  pit.value = 1;
  const state = () => JSON.stringify([g.camera.matrixWorld, g.camera.fov, g.camera.near, g.camera.layers.mask, g.renderer.toneMapping, g.renderer.autoClear,
    g.renderer.shadowMap, g.guide, g.post.cockpitOn, pit.value, g.settings, g.vehicles.map((m) => m.root.visible)]);
  const before = state(), house = g.jobs.plots[2], warn = console.warn;
  const photo = takePhoto(g, house);
  assert.deepEqual([photo.width, photo.height, shots.length, shots[0] === g.camera, state()], [960, 480, 1, false, before]);
  console.warn = () => {};
  g.fail = true;
  assert.equal(takePhoto(g, house), null);
  console.warn = warn;
  assert.equal(state(), before, 'also after an error');
  lost.now = true;
  assert.equal(takePhoto(g, house), null);
  assert.equal(shots.length, 2, 'nothing is drawn without a context');

  // ---------- the card ----------
  const sounds = [];
  const m = Object.assign(Object.create(Game.prototype), {
    jobs: g.jobs, sdk: { active: true }, settings: {}, audio: { play: (name, o) => sounds.push([name, o?.rate]) }, setPaused() {},
    showMidgameAd: async () => {}, showRewardedAd: async () => true, focusNextPlot() {}, touch: true,
  });
  const J = g.jobs;
  Object.assign(J, { money: 0, earned: 0, current: 6, cycle: 0 });
  m.menus = new Menus(m);
  const menus = m.menus, box = menus.box;
  const big = () => box.querySelector('.result-big').textContent, stars = () => box.querySelector('.stars').textContent;
  const rung = () => sounds.filter(([n]) => n === 'perfect').map(([, rate]) => rate);
  const rate = (n) => house.elements.forEach((el, i) => { el.perfect = i < house.elements.length * [0, 0, 0.6, 1][n]; });
  for (const n of [1, 2, 3]) {
    rate(n);
    sounds.length = 0;
    const t0 = performance.now();
    menus.openResult(house, 12345, n > 1 ? 345 : 0);
    assert.deepEqual([big(), stars(), menus.photoDue], ['+$0', '☆☆☆', house]);
    assert.ok(box.querySelector('.ph').querySelector('polygon'), 'the drawing until the photo is there');
    while (!menus.reveal.done) { assert.ok(performance.now() - t0 < 1500, 'under 1.5 s'); await sleep(5); }
    assert.deepEqual([big(), stars()], ['+$12,345', '★'.repeat(n) + '☆'.repeat(3 - n)]);
    assert.deepEqual(rung(), [0, 1, 2].slice(0, n).map(starRate), `${n} stars, ${n} sounds, each higher`);
    menus.showPhoto(null);
    assert.deepEqual([menus.photoDue, !!box.querySelector('.ph').querySelector('polygon')], [null, true], 'no photo: the drawing stays');
    menus.close();
  }
  // any key, click or tap: the final state at once, no more sounds
  for (const type of ['keydown', 'pointerdown', 'click']) {
    sounds.length = 0;
    menus.openResult(house, 12345);
    await sleep(300);
    window.dispatchEvent(new Event(type));
    assert.deepEqual([big(), stars(), menus.open], ['+$12,345', '★★★', 'result'], type);
    await sleep(300);
    assert.equal(rung().length, 1);
    menus.close();
  }
  // closed early: silence
  sounds.length = 0;
  menus.openResult(house, 12345);
  box.querySelector('#m-next').click();
  assert.equal(menus.open, null);
  await sleep(400);
  assert.deepEqual(rung(), []);
  // the photo: once per card, the same one after the question about the next valley, freed at the end
  const pic = document.createElement('canvas');
  Object.assign(pic, { width: 960, height: 480 });
  menus.openResult(house, 12345);
  assert.equal(menus.photoDue, house);
  menus.showPhoto(pic);
  assert.equal(menus.photoDue, null);
  const ask = () => { box.querySelector('#m-valley').click(); assert.deepEqual([menus.open, menus.photoDue], ['valley', null]); menus.dismiss(); };
  sounds.length = 0;
  ask();
  assert.deepEqual([menus.open, menus.photoDue, big(), stars(), box.querySelector('canvas'), menus.reveal.done], ['result', null, '+$12,345', '★★★', pic, true]);
  // doubled: shows everything that was credited, also when it comes back
  const cash = J.money;
  box.querySelector('#m-double').click();
  await new Promise((r) => setImmediate(r));
  assert.equal(J.money - cash, 12345);
  window.dispatchEvent(new Event('keydown'));
  assert.equal(big(), '+' + formatMoney(24690));
  ask();
  assert.deepEqual([big(), box.querySelector('#m-double').disabled, box.querySelector('canvas')], ['+$24,690', true, pic]);
  await sleep(50);
  assert.deepEqual([rung(), pic.width], [[], 960]);
  menus.close();
  assert.deepEqual([pic.width, pic.height], [0, 0], 'the picture gives its memory back');

  // a long frame while the photo is taken does not swallow the pops
  const el = { textContent: '', offsetWidth: 180, style: {} }, s = [{}, {}, {}], heard = [];
  const r = new Reveal({ stars: s, money: el, to: 10, play: (x) => heard.push(x) });
  assert.equal(el.style.minWidth, '180px');
  const until = performance.now() + 700;
  while (performance.now() < until);
  await sleep(5);
  assert.ok(heard.length <= 1);
  r.finish();
  assert.equal(el.textContent, '+$10');
  assert.equal(el.style.minWidth, '', 'the final amount can resize');
  assert.deepEqual([r.money, r.stars, r.play], [null, null, null], 'release the old card');
} finally {
  for (const [name, d] of saved) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
