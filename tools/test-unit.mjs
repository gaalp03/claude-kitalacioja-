import { formatMoney } from '../src/core/util.js';
import { Input } from '../src/core/input.js';
import { Meta, dayKey } from '../src/game/meta.js';
import { LoadingStream } from '../src/game/loading-stream.js';
import { SaveSystem } from '../src/core/save.js';
import { TrackMarks } from '../src/game/track-marks.js';
import { Vehicle } from '../src/vehicles/vehicle.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { Object3D, Matrix4, Vector3 } from 'three';
import { Tutorial } from '../src/game/tutorial.js';
import { Jobs, pourProgress } from '../src/game/jobs.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Guide } from '../src/game/guide.js';
import { PLANT_BAY, ZONES } from '../src/world/layout.js';

// Plain Node tests for the simulation core: node tools/test-unit.mjs
import assert from 'node:assert/strict';
import { Game } from '../src/game/game.js';
import { AudioSystem } from '../src/core/audio.js';
import { Sdk } from '../src/core/sdk.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { Heap } from '../src/game/dirt.js';
import { readFileSync } from 'node:fs';
import { creditsHtml, Menus } from '../src/ui/menus.js';
import { DigAssist, ScoopFeel } from '../src/vehicles/dig-assist.js';

let passed = 0;
const failures = [];
// async tests run one after another, after the synchronous ones have been reported
let queue = Promise.resolve();
const test = (name, fn) => {
  const ok = () => { passed++; console.log('ok   ', name); };
  const fail = (e) => { failures.push(name); console.error('FAIL ', name, '\n', e); process.exitCode = 1; };
  if (fn.constructor.name === 'AsyncFunction') { queue = queue.then(fn).then(ok, fail); return; }
  try {
    const r = fn();
    if (r && typeof r.then === 'function') { queue = queue.then(() => r).then(ok, fail); return; }
    ok();
  } catch (e) {
    fail(e);
  }
};

for (const [method, reward, delay] of [
  ['checkRank', 1000, 600],
  ['checkAchievements', 200, 500],
  ['checkJobs', 3000], // its message only waits in the HUD
]) {
  test(method + ' saves the bonus once before celebration', () => {
    const original = globalThis.setTimeout;
    const pending = [];
    globalThis.setTimeout = (run, ms) => pending.push({ run, ms });
    try {
      let saved;
      function load(state) {
        const jobs = { money: 70, earned: 4000, stats: { dug: 1 }, payMultiplier: () => 1.25, ...state?.jobs };
        const meta = new Meta({ jobs, save: { mark() {
          saved = JSON.parse(JSON.stringify({ jobs, meta: meta.serialize() }));
        } } });
        meta.jobs = { day: '2026-12-22', list: [{ done: true }, { done: true }, { done: true }], all: false };
        meta.restore(state?.meta);
        return meta;
      }
      const live = load();
      live[method]();
      const total = 70 + reward * 1.25;
      assert.equal(saved.jobs.money, total);
      assert.equal(saved.jobs.earned, 4000);
      for (let i = 0; i < 2; i++) {
        const restored = load(saved);
        restored[method]();
        assert.equal(restored.game.jobs.money, total);
        assert.equal(restored.game.jobs.earned, 4000);
        restored.game.save.mark();
      }
      assert.deepEqual(pending.map(p => p.ms), delay ? [delay] : []);
      pending[0]?.run();
      assert.equal(live.game.jobs.money, total);
      assert.equal(live.game.jobs.earned, 4000);
    } finally {
      globalThis.setTimeout = original;
    }
  });
}

for (const [streak, paint, payout] of [[2, 'copper', 3000], [7, 'gold', 10500]]) {
  test(`unclaimed day ${streak} paint and cash survive a broken streak and reload exactly once`, () => {
    const last = new Date();
    last.setDate(last.getDate() - 3); // two days missed: more than the rain day forgives
    const owned = streak === 7 ? ['yellow', 'copper'] : ['yellow'];
    const game = { ownedPaints: [...owned], jobs: { money: 0, stats: {}, earned: 0, payMultiplier: () => 1 } };
    let meta = new Meta(game);
    meta.restore({ d: { last: dayKey(last), streak, claimed: false } });
    meta.checkDay();
    function reload() {
      const saved = JSON.parse(JSON.stringify(meta.serialize()));
      meta = new Meta(game);
      meta.restore(saved);
      meta.checkDay();
      assert.equal(meta.daily.streak, 1);
    }
    reload();
    assert.deepEqual(game.ownedPaints, owned);
    assert.equal(meta.claimDaily(), payout);
    assert.equal(meta.daily.streak, 1);
    assert.deepEqual(game.ownedPaints, [...owned, paint]);
    reload();
    assert.equal(meta.daily.keptPaintStreak, undefined);
    assert.equal(meta.claimDaily(), 0);
    assert.equal(game.jobs.money, payout);
    assert.deepEqual(game.ownedPaints, [...owned, paint]);
  });
}

import { ControlsPanel } from '../src/ui/controls.js';

test('keyboard labels agree across lessons, controls and Help in every language', () => {
  const azerty = { W: 'Z', A: 'Q', Q: 'A', Z: 'W' };
  const prompts = { walk: 'WASD', getin: 'F', lower: 'SI', scoop: 'KJ', swing: 'WIAD',
    dump: 'L', haul: 'WSAD', tip: 'ZX', upgrade: 'O', pour: 'ZQE', hook: 'WASDX', place: 'ZQE' };
  try {
    for (const [lang] of LANGS) for (const layout of [{}, azerty, { Z: 'Y', Y: 'Z' }, null]) {
      setLang(lang);
      const input = Object.assign(Object.create(Input.prototype), {
        labelVersion: 0, learnedLabels: new Map(), layoutMap: layout &&
          new Map(Object.entries(layout).map(([k, v]) => ['Key' + k, v.toLowerCase()])),
      });
      const game = { input, settings: { hints: true }, scene: { add() {} } };
      const tutorial = new Tutorial(game);
      const panel = new ControlsPanel(game, { classList: { toggle() {}, add() {}, remove() {} } });
      let draws = 0, help;
      panel.sync = { scan() { draws++; }, refresh() {} };
      panel.update();
      const labels = layout || { ...azerty, I: 'U', J: 'H', K: 'N', L: 'M', F: 'V', O: 'P' };
      const label = k => labels[k] || k;
      if (!layout) {
        for (const flag of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey', 'repeat', 'isComposing'])
          input.learnLabel({ code: 'KeyW', key: 'z', [flag]: true });
        for (const key of ['1', 'Dead', '!', ' ']) input.learnLabel({ code: 'KeyW', key });
        assert.equal(input.labelVersion, 0);
        for (const [k, key] of Object.entries(labels)) {
          input.learnLabel({ code: 'Key' + k, key: key.toLowerCase() });
          input.learnLabel({ code: 'Key' + k, key });
        }
        assert.equal(input.labelVersion, Object.keys(labels).length);
      } else input.learnLabel({ code: 'KeyW', key: 'u' });
      panel.update();
      panel.update();
      assert.equal(draws, layout ? 1 : 2);
      Menus.prototype.openHelp.call({ game, show(_, html) { help = html; }, bind() {} });
      let controls = panel.el.innerHTML;
      game.active = { type: 'excavator', mode: 'dig' };
      panel.update();
      controls += panel.el.innerHTML;
      for (const type of ['excavator', 'crane', 'mixer', 'truck']) {
        game.active = { type, mode: type === 'crane' ? 'work' : 'drive' };
        panel.update();
        controls += panel.el.innerHTML;
        if (type === 'excavator' || type === 'crane') {
          for (const pair of ['WS', 'AD', 'IK', 'JL'])
            assert.ok(panel.el.innerHTML.includes([...pair].map(label).join(' ')), lang + pair);
        }
      }
      for (const step of tutorial.steps) {
        const text = step.text.kb;
        assert.doesNotMatch(text, /[{]/);
        for (const k of prompts[step.id] || '') {
          const value = label(k), cap = new RegExp('data-codes="Key' + k + '[^"]*">' + value + '<');
          assert.ok(text.includes(value), lang + ' ' + step.id + ' ' + text);
          if (!(step.id === 'tip' && k === 'X')) assert.match(step.kb(), cap);
          if (k !== 'O') {
            assert.ok(help.includes('data-code="Key' + k + '">' + value + '<'));
            assert.match(controls, cap);
          }
        }
      }
    }
  } finally { setLang('en'); }
});

test('fractional rent survives repeated saves and pays whole dollars once', () => {
  const realNow = Date.now;
  let now = 1_700_000_000_000;
  Date.now = () => now;
  try {
    const game = { jobs: { money: 0 } };
    let meta = new Meta(game);
    const uninterrupted = new Meta({ jobs: { money: 0 } });
    meta.portfolio = uninterrupted.portfolio = 1800; // $36 per hour
    for (let i = 0; i < 10; i++) {
      now += 60_000;
      meta.accrueRent();
      const saved = JSON.parse(JSON.stringify(meta.serialize()));
      meta = new Meta(game);
      meta.restore(saved);
      if (i === 0) assert.equal(meta.rent.bank, 0.6);
    }
    assert.equal(uninterrupted.collectRent(), 6);
    assert.equal(meta.collectRent(), 6);
    assert.equal(meta.collectRent(), 0);
    assert.equal(game.jobs.money, 6);

    meta.restore({ pf: 1800, r: { b: 7, l: now, p: 2 } });
    now += 60_000;
    assert.equal(meta.collectRent(), 7);
    assert.equal(meta.rent.paid, 9);
    assert.equal(game.jobs.money, 13);
    now += 12 * 3_600_000;
    assert.equal(meta.collectRent(), 360);
  } finally {
    Date.now = realNow;
  }
});

test('silent medal reconciliation stays unpaid', () => {
  const jobs = { money: 70, earned: 0, stats: { dug: 1 }, payMultiplier: () => 1.25 };
  const meta = new Meta({ jobs });
  meta.checkAchievementsAll();
  assert.ok(meta.ach.includes('scoop'));
  meta.checkAchievements();
  assert.equal(jobs.money, 70);
  assert.equal(jobs.earned, 0);
});

const flat = () => {
  const T = new Terrain(40, 0.5);
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  return T;
};
const volume = (T) => T.h.reduce((a, b) => a + b, 0) * T.cellArea;
test('interrupted bucket spills retain their trajectory and conserve soil across swings', () => {
  const packets = [];
  const teeth = new Vector3(1, 0, 2);
  const e = Object.assign(Object.create(Excavator.prototype), {
    game: { time: 0, dirt: { emit: (...args) => packets.push(args), puff() {} } },
    fill: 0.1003, fillMat: MAT.SAND, spillAcc: 0, spillRate: 0,
    mouth: new Vector3(1, 0, 0), lastTeeth: new Vector3(),
    _teeth: () => teeth, dropPoint: out => out.copy(teeth),
    feel: new ScoopFeel(), vel: {}, root: new Object3D(), setMode() {}, applyArm() {}, place() {},
  });
  const initial = e.fill;
  e._spill(0.05, 0);
  const lost = initial - e.fill;
  assert.ok(lost > 0 && lost < 0.022 && e.fill > 0);
  assert.equal(packets.length, 0);
  teeth.set(10, 0, 12);
  e.fillMat = MAT.DIRT;
  e.mouth.set(0, 1, 0);
  e._spill(0.05, 0);
  e._spill(0.05, 0);
  assert.equal(packets.length, 1);
  assert.deepEqual(packets[0].slice(0, 6), [1.1, 0, 2, 3.35, -0.3, 6]);
  assert.ok(Math.abs(packets[0][6] - lost) < 1e-12);
  assert.equal(packets[0][7], MAT.SAND);
  e.mouth.set(0, -1, 0);
  e._spill(0.03, 0);
  assert.equal(packets[1][0], 10);
  assert.equal(e.fill, 0);
  assert.ok(Math.abs(packets.reduce((sum, p) => sum + p[6], 0) - initial) < 1e-12);

  for (const clear of [() => e.resetTools(), () => e.restore({ f: 0.2 })]) {
    e.fill = 0.2;
    e.mouth.set(1, 0, 0);
    e._spill(0.05, 0);
    assert.ok(e.spillAcc > 0);
    clear();
    e.mouth.set(0, 1, 0);
    e._spill(0.05, 0);
    assert.equal(packets.length, 2);
  }
});


test('digging removes exactly what goes into the bucket', () => {
  const T = flat();
  const v0 = volume(T);
  const r = T.carveSpheres([{ x: 0, y: 0.1, z: 0, r: 0.6 }, { x: 0.4, y: 0.05, z: 0, r: 0.5 }], 10, {});
  assert.ok(r.removed > 0.05, 'something was dug');
  assert.ok(Math.abs(volume(T) - (v0 - r.removed)) < 1e-3);
});

test('a full bucket takes nothing more', () => {
  const T = flat();
  const r = T.carveSpheres([{ x: 0, y: 0.1, z: 0, r: 0.6 }], 0, {});
  assert.equal(r.removed, 0);
  assert.ok(r.want > 0, 'but it reports how much it would take');
});

test('capacity limits the cut', () => {
  const T = flat();
  const r = T.carveSpheres([{ x: 0, y: -0.2, z: 0, r: 0.8 }], 0.05, {});
  assert.ok(Math.abs(r.removed - 0.05) < 1e-4);
});

test('dumped soil keeps its volume while it slumps', () => {
  const T = flat();
  const v0 = volume(T);
  T.deposit(2, 2, 3.0, 0.7, MAT.DIRT);
  for (let i = 0; i < 40; i++) T.relaxAround(2, 2, 5, 4, 0.4);
  assert.ok(Math.abs(volume(T) - (v0 + 3.0)) < 1e-3);
  // it spread out: the peak is lower than a single-cell column would be
  let peak = 0;
  for (const h of T.h) peak = Math.max(peak, h);
  assert.ok(peak < 3.0 / T.cellArea / 4);
});

test('roads and slabs cannot be dug below their floor', () => {
  const T = new Terrain(20, 0.5);
  T.generate((x, z, o) => { o.h = 0; o.hard = 1; o.mat = MAT.BASE; });
  const r = T.carveSpheres([{ x: 0, y: 0.1, z: 0, r: 0.6 }], 10, {});
  assert.equal(r.removed, 0);
  assert.ok(r.hardPen > 0, 'reports the collision');
  // loose dirt on a road can be scooped off again
  T.deposit(0, 0, 0.5, 0.6, MAT.DIRT);
  const r2 = T.carveSpheres([{ x: 0, y: 0.1, z: 0, r: 0.6 }], 10, {});
  assert.ok(r2.removed > 0.1);
  for (const h of T.h) assert.ok(h >= -1e-6);
});

test('terrain save round-trip', () => {
  const T = flat();
  T.carveSpheres([{ x: -3, y: 0, z: 1, r: 0.9 }], 10, {});
  T.deposit(4, -2, 1.5, 0.8, MAT.GRAVEL);
  const s = T.serialize();
  const T2 = flat();
  T2.deserialize(s);
  let maxErr = 0;
  for (let i = 0; i < T.h.length; i++) maxErr = Math.max(maxErr, Math.abs(T.h[i] - T2.h[i]));
  assert.ok(maxErr <= 0.0051, 'heights within 1 cm rounding, got ' + maxErr);
  for (let i = 0; i < T.mat.length; i++) assert.equal(T2.mat[i], T.mat[i]);
});

function spoilJobs(save) {
  const plot = { state: 'dig', spoil: 0, startDig() {}, measurePit() {},
    startPour() { this.state = 'pour'; }, updatePour() {},
    serialize() { return { st: this.state, sp: this.spoil, po: this.poured }; } };
  const jobs = Object.assign(Object.create(Jobs.prototype), {
    game: { world: { terrain: { heightAt: () => 3 } } }, plots: [plot], stats: { hauled: 0 }, _measureT: 0,
  });
  jobs.restore(save ?? { money: 10, earned: 100, cycle: 1 });
  return jobs;
}

test('truck guidance follows the completion allowance on the last spoil trip', () => {
  const jobs = spoilJobs();
  const p = jobs.plot;
  Object.assign(p, { def: { x: 1, z: 2 }, dug: 5, digTarget: 10, spoilTarget: 10, spoil: 0 });
  let load = 4;
  jobs.game.active = jobs.game.truck = { type: 'truck', capacity: 10, heap: { volume: () => load } };
  assert.equal(jobs.loadTarget(), 9);
  assert.equal(jobs.waypoint().label, 'Pit');
  load = 4.01;
  assert.equal(jobs.waypoint().label, 'Spoil Yard');

  p.spoil = 9.1;
  assert.equal(jobs.loadTarget(), 0.7);
  load = 0.7;
  assert.equal(jobs.waypoint().label, "Spoil Yard");
  load = 0.69;
  assert.equal(jobs.waypoint().label, 'Pit');
  load = 0.8;
  assert.equal(jobs.waypoint().label, 'Spoil Yard');

  load = 2;
  jobs.onDeposit(ZONES.spoil.x, ZONES.spoil.z, 0.69);
  assert.equal(jobs.waypoint().label, 'Spoil Yard');
  jobs.onDeposit(ZONES.spoil.x, ZONES.spoil.z, 0.02);
  assert.equal(jobs.waypoint().label, 'Pit');
  assert.equal(jobs.loadTarget(), 9);
  p.spoil = 9.8;
  assert.equal(jobs.waypoint().label, 'Pit');
});

const spoilTotals = (j) => [j.money, j.earned, j.stats.hauled, j.plot.spoil];
const reloadSpoil = (j) => spoilJobs(JSON.parse(JSON.stringify(j.serialize())));

test('contract labels and rounded bars respect completion thresholds across reload', () => {
  for (const complete of [false, true]) {
    const jobs = spoilJobs();
    const spoil = complete ? 2.8 : 2.79, poured = complete ? 5.96 : 5.955;
    Object.assign(jobs.plot, { spoil, poured });
    for (const state of ['dig', 'pour']) {
      jobs.plot.state = state;
      for (const j of [jobs, reloadSpoil(jobs)]) {
        // Terrain supplies the measured pit fraction again after loading.
        Object.assign(j.plot, { def: { name: 'Pit' }, dug: complete ? 1 : 0.996,
          digTarget: 1, spoilTarget: 3, pourTarget: 6 });
        const { items } = j.objectives();
        const labels = state === 'dig'
          ? [complete ? '100%' : '99%', complete ? '3.0 / 3 m³' : '2.8 / 3 m³']
          : [complete ? '6.0 / 6 m³' : '5.9 / 6 m³'];
        assert.deepEqual(items.map(item => item.label), labels);
        for (const item of items) {
          assert.equal(item.progress === 1, complete);
          assert.equal(Math.round(item.progress * 100) === 100, complete);
        }
        assert.equal(pourProgress(j.plot) === 1, complete);
        assert.equal(j.plot.spoil, spoil);
        assert.equal(j.plot.poured, poured);
      }
    }
  }
});


for (const contact of [1, 17]) {
  test('spoil payment survives two reloads at yard deposit ' + contact, () => {
    const uninterrupted = spoilJobs();
    let resumed = spoilJobs();
    const { x, z } = ZONES.spoil;
    for (let i = 1; i <= contact; i++) {
      for (const jobs of [uninterrupted, resumed]) {
        jobs.onDeposit(x, z, 0.25);
        if (i < contact) jobs.update(0.16);
      }
    }
    resumed = reloadSpoil(resumed);
    const step = (dt) => {
      uninterrupted.update(dt);
      resumed.update(dt);
      assert.deepEqual(spoilTotals(resumed), spoilTotals(uninterrupted));
    };
    step(0.1);
    resumed = reloadSpoil(resumed);
    if (contact > 1) {
      // Continuing the tip must still hit the original 1.4 s slice deadline.
      for (const jobs of [uninterrupted, resumed]) jobs.onDeposit(x, z, 0.25);
    }
    step(contact === 1 ? 0.49 : 0.17);
    assert.equal(resumed.money, contact === 1 ? 10 : 137);
    step(0.02);
    resumed = reloadSpoil(resumed);
    step(2);
    const pay = contact === 1 ? 14 : 127 + 127;
    const volume = contact === 1 ? 0.25 : 4.5;
    assert.deepEqual(spoilTotals(resumed), [10 + pay, 100 + pay, volume, volume]);
  });
}

test('legacy saves and new valleys clear unpaid spoil without paying hauled volume again', () => {
  for (const cycle of [0, 2]) {
    const jobs = spoilJobs();
    jobs.onDeposit(ZONES.spoil.x, ZONES.spoil.z, 1);
    jobs.restore({ cycle, stats: { hauled: 8 }, plots: [] });
    jobs.update(2);
    assert.equal(jobs.money, 0);
    assert.equal(jobs.earned, 0);
    assert.equal(jobs.serialize().pendingSpoil, null);
  }
});

for (const fps of [30, 60]) {
  test('bucket pays on contact once across measurements and reload at ' + fps + ' FPS', () => {
    const jobs = spoilJobs({});
    const game = jobs.game, cues = [];
    let volume = 0;
    game.jobs = jobs;
    game.audio = { play: name => cues.push(name) };
    game.truck = Object.assign(Object.create(DumpTruck.prototype), {
      game, capacity: 10, y: 0, toWorld: () => ({ x: 0, z: 0 }),
      pos: new Vector3(), bed: { matrixWorld: new Matrix4() },
      bedDim: { W: 2, L: 5, floor: 0 }, _lp: new Vector3(), _inv: new Matrix4(),
      heapHeight: () => 0, heap: { mesh: { scale: { z: 1 } },
        volume: () => volume, addAt(x, z, v) { volume += v; } },
    });
    const drop = (vol, x = 0) => game.truck.catchPacket({ x, y: 0, z: 2, mat: MAT.DIRT, vol });
    jobs.update(1 / fps);
    assert.ok(drop(.3));
    jobs.update(1 / fps);
    assert.equal(drop(.1, 8), false);
    assert.deepEqual([jobs.money, cues.length], [0, 0]);
    assert.ok(drop(.01));
    assert.deepEqual([jobs.money, cues], [250, ['cash', 'cashBig']]);
    for (let pass = 0; pass < 2; pass++) {
      if (pass) jobs.restore(JSON.parse(JSON.stringify(jobs.serialize())));
      assert.ok(drop(.1));
      for (let i = 0; i < fps; i++) jobs.update(1 / fps);
      assert.deepEqual([jobs.money, cues.length, jobs.starters], [250, 2, ['bucket']]);
    }
    assert.ok(drop(9));
    for (let i = 0; i < fps; i++) jobs.update(1 / fps);
    assert.deepEqual([jobs.money, jobs.starters], [500, ['bucket', 'load']]);
  });
}

test('truck impacts use heap contact and group sustained catches by gameplay time', () => {
  for (const fps of [30, 60]) {
    const sounds = [], puffs = [];
    const game = { time: 0, settings: { quality: 'high' },
      audio: { play(name, { pos }) { sounds.push([name, ...pos.toArray()]); } },
      dirt: { puff(...args) { puffs.push(args); } } };
    const truck = Object.assign(Object.create(DumpTruck.prototype), {
      game, nextImpact: 0, spills: [], pos: new Vector3(3, 1, 2), capacity: 10,
      bed: { matrixWorld: new Matrix4().makeTranslation(3, 1, 2) },
      bedDim: { W: 2, L: 5, floor: .25 }, _lp: new Vector3(), _inv: new Matrix4(),
      heap: { mesh: { scale: { z: 1 } }, nx: 1, nz: 1, cell: 1, h: [.5],
        volume: () => 1, addAt() { this.h[0] += .001; } },
    });
    const hit = { x: 3.5, y: 1.7, z: 4, mat: MAT.SAND, vol: .001 };
    assert.equal(truck.catchPacket({ ...hit, x: 6 }), false);
    assert.deepEqual([sounds.length, puffs.length], [0, 0]);
    const frames = [];
    for (let frame = 0; frame < fps * 3; frame++) {
      game.time = frame / fps;
      const before = sounds.length;
      assert.ok(truck.catchPacket(hit));
      assert.ok(truck.catchPacket(hit));
      assert.equal(sounds.length, puffs.length);
      assert.ok(sounds.length <= before + 1);
      if (sounds.length > before) frames.push(frame);
      assert.ok(frames.filter(f => f > frame - fps).length <= 5);
    }
    assert.ok(frames.length >= 12);
    assert.deepEqual(sounds[0], ['dirtThud', 3.5, 1.75, 4]);
    assert.deepEqual(puffs[0].slice(0, 3), sounds[0].slice(1));
    assert.equal(puffs[0][5], dustColor(MAT.SAND));
    truck.resetTools();
    game.settings.quality = 'low';
    assert.ok(truck.catchPacket(hit));
    assert.deepEqual([sounds.length, puffs.length], [frames.length + 1, frames.length]);
  }
});

test('mid-tip save restores only pending and airborne truck soil once', () => {
  let json;
  function boot(data) {
    const jobs = spoilJobs(data?.jobs);
    const game = jobs.game;
    const truck = Object.assign(Object.create(DumpTruck.prototype), {
      game, type: 'truck', heap: new Heap(9, 21, 0.25, null), tip: 0, outRate: 0,
      bed: { matrixWorld: new Matrix4() }, serialize: () => ({}),
    });
    truck.initOutflow();
    Object.assign(game, { jobs, truck, active: truck, vehicles: [truck], time: 0,
      sdk: { setItem(k, v) { json = v; return true; }, getItem: () => json },
      onDeposit: (...args) => jobs.onDeposit(...args),
    });
    Object.assign(game.world.terrain, { deposit() {}, serialize: () => '' });
    game.dirt = Object.assign(Object.create(DirtSystem.prototype), {
      game, paper: {}, packets: Array.from({ length: 10 }, () => ({ off: new Float32Array(35) })),
      packetCount: 0, dustCount: 0, puff() {}, _catch: () => false,
    });
    game.save = new SaveSystem(game);
    game.save.restoreTruckSoil(data?.truckSoil);
    return game;
  }
  function settle(g) {
    for (let i = 0; i < 120; i++) {
      g.truck.updateOutflow(1 / 60);
      g.dirt.update(1 / 60);
      g.jobs.update(1 / 60);
    }
    assert.equal(g.save.truckSoil(), undefined);
    return spoilTotals(g.jobs);
  }
  const g = boot({ v: 1 });
  const { x, z } = ZONES.spoil;
  g.jobs.onDeposit(x, z, 0.25);
  for (const slot of g.truck.spills) {
    slot.pos.set(x, 5, z);
    Object.assign(slot, { vol: 0.025, vx: 1, vz: -1 });
  }
  for (const vol of [0.2, 0.35]) g.dirt.emit(x, 5, z, 1, -1, 0, vol, MAT.SAND, g.truck);
  g.dirt.update(0.1);
  g.save.write();
  const legacy = g.save.load();
  for (const packet of legacy.truckSoil.packets) {
    delete packet.source;
    delete packet.pending;
  }
  const resumed = boot(legacy);
  assert.deepEqual(resumed.save.truckSoil(), g.save.truckSoil());
  const expected = settle(g);
  assert.ok(Math.abs(expected[3] - 0.875) < 0.001);
  assert.deepEqual(settle(resumed), expected);
  resumed.save.write();
  assert.deepEqual(settle(boot(resumed.save.load())), expected);
});

test('dump slots flush once at discharge and reset discards pending soil', () => {
  const heap = new Heap(9, 21, 0.25, null);
  const packets = [];
  const truck = Object.assign(Object.create(DumpTruck.prototype), {
    heap, bedDim: { W: 2.25 }, bed: { matrixWorld: new Matrix4() },
    _lp: new Vector3(), heading: 0, speed: 0, outRate: 0,
    game: { time: 0, dirt: { emit: (...args) => packets.push(args), puff() {} } },
  });
  truck.initOutflow();
  function discharge(height) {
    heap.h.fill(0);
    heap.h.fill(height, 0, 9);
    const before = heap.volume();
    truck.tip = 0.8;
    truck.updateOutflow(1 / 60);
    truck.tip = 0;
    assert.ok(truck.spills.every(s => s.vol > 0 && s.vol < 0.035));
    return before - heap.volume();
  }
  const loss = discharge(0.5);
  assert.equal(packets.length, 0);
  truck.bed.matrixWorld.makeTranslation(10, 0, 5);
  truck.speed = 4;
  for (let i = 0; i < 10; i++) truck.updateOutflow(1 / 60);
  assert.deepEqual(packets.map(p => [p[0], p[2], p[5]]),
    [-0.7, 0, 0.7].map(x => [x, -0.25, -1.1]));
  const total = () => packets.reduce((sum, p) => sum + p[6], 0);
  assert.ok(Math.abs(total() - loss) < 0.0001);
  packets.length = 0;
  discharge(0.4);
  truck.resetTools();
  truck.updateOutflow(1 / 60);
  assert.equal(packets.length, 0);
  const next = discharge(0.2);
  truck.updateOutflow(1 / 60);
  assert.ok(Math.abs(total() - next) < 0.0001);
});

test('truck body heap: loads and tipping conserve volume', () => {
  const H = new Heap(9, 21, 0.25, null);
  let added = 0;
  for (let i = 0; i < 40; i++) {
    H.addAt((i % 5) * 0.3 - 0.6, (i % 7) * 0.5 - 1.5, 0.1);
    added += 0.1;
  }
  assert.ok(Math.abs(H.volume() - added) < 1e-6);
  const out = [];
  let left = 0;
  for (let i = 0; i < 600; i++) {
    H.tip(1 / 60, 0.8, out);
    for (const o of out) left += o.vol;
  }
  assert.ok(Math.abs(H.volume() + left - added) < 1e-6, 'nothing created or lost');
  assert.ok(H.volume() < added * 0.15, 'most of it slid out');
});

test('bite feedback follows the cutting rate across refresh rates', () => {
  for (const hz of [60, 90, 120, 144]) {
    const f = new ScoopFeel();
    const dt = 1 / hz;
    assert.equal(f.update(dt, 0.05 * dt).bite, false, 'grazing at ' + hz);
    assert.equal(f.update(dt, 0.12 * dt).bite, true, 'cutting at ' + hz);
    assert.equal(f.update(dt, 0.12 * dt).bite, false, 'continued cut at ' + hz);
  }
});

test('first scoop feedback: one bite, throttled dust, one summed scoop, nibbles ignored', () => {
  const f = new ScoopFeel({ gap: 0.35, minScoop: 0.04 });
  const dt = 1 / 60;
  let bites = 0, dust = 0, scoops = [];
  const run = (frames, removed) => {
    for (let i = 0; i < frames; i++) {
      const o = f.update(dt, removed);
      if (o.bite) bites++;
      if (o.dust) dust++;
      if (o.scoop) scoops.push(o.scoop);
    }
  };
  run(60, 0.01); // one second of cutting: 0.6 m³
  assert.equal(bites, 1, 'the bite fires once, on the first frame soil comes in');
  assert.ok(dust >= 8 && dust <= 11, `dust is throttled (~9/s), got ${dust}`);
  assert.equal(scoops.length, 0, 'no number while still cutting');
  run(10, 0); // a short pause in the cut does not end the scoop
  run(30, 0.01);
  assert.equal(bites, 1);
  run(30, 0); // out of the ground
  assert.equal(scoops.length, 1);
  assert.ok(Math.abs(scoops[0] - 0.9) < 1e-9, 'the whole scoop is reported once');
  run(60, 0);
  assert.equal(scoops.length, 1, 'never twice');
  run(2, 0.01); // a nibble: re-armed bite, but too small to show a number
  run(30, 0);
  assert.equal(bites, 2);
  assert.equal(scoops.length, 1);
  run(20, 0.0002); // grazing the surface: no thud
  run(30, 0);
  assert.equal(bites, 2);
});

test('handover cues use active gameplay time and reset cancels both', () => {
  const events = [];
  const plot = { def: { name: 'Test' } };
  const g = Object.assign(Object.create(Game.prototype), {
    sdk: { happytime() {} }, audio: { play: sound => events.push(sound) },
    confetti() {}, hud: { banner() {} }, save: { clear() {} },
    dirt: { clearConfetti() { this.cleared = true; } },
    menus: { openResult: (p, pay) => events.push([p, pay]) },
  });
  const advance = ms => {
    for (let i = 0; i < ms; i += 10) g.updateHandover(0.01);
  };
  g.onPlotComplete(plot, 42);
  advance(100);
  g.paused = true;
  g.menus.open = 'pause';
  advance(3000);
  assert.equal(g.menus.open, 'pause');
  g.menus.open = null;
  advance(3000); // still suspended by focus loss or an ad
  g.paused = false;
  advance(140);
  assert.deepEqual(events, ['fanfare']);
  advance(10);
  assert.deepEqual(events, ['fanfare', 'confetti']);
  advance(1940);
  assert.equal(events.length, 2);
  advance(20);
  assert.deepEqual(events, ['fanfare', 'confetti', [plot, 42]]);
  advance(3000);
  assert.equal(events.length, 3);

  g.onPlotComplete(plot, 42);
  advance(100);
  const old = globalThis.location;
  try {
    globalThis.location = { reload() {} };
    g.resetProgress();
    assert.equal(g.dirt.cleared, true);
  } finally {
    if (old === undefined) delete globalThis.location;
    else globalThis.location = old;
  }
  advance(3000);
  assert.deepEqual(events.slice(3), ['fanfare']);
});

test('index.html is clean for CrazyGames iframe embedding', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(!/claude:/i.test(html), 'no non-standard claude:* meta tags');
  const urls = html.match(/https?:\/\/[^"'\s)]+/g) || [];
  assert.deepEqual(urls, ['https://sdk.crazygames.com/crazygames-sdk-v3.js'], 'only the CrazyGames SDK is external');
  assert.match(html, /<meta name="viewport" content="[^"]*width=device-width[^"]*user-scalable=no/);
  assert.equal((html.match(/<title>/g) || []).length, 1);
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  assert.match(css, /html, body \{[^}]*overscroll-behavior: none/);
  assert.match(css, /#game canvas \{[^}]*touch-action: none[^}]*user-select: none/);
});

test('ads preserve menu, focus and mute state on success and error', () => {
  globalThis.window = new EventTarget();
  globalThis.document = new EventTarget();
  try {
    for (const menu of [null, 'daily']) {
      const g = Object.create(Game.prototype);
      const audio = g.audio = new AudioSystem();
      let volume, playing, callbacks;
      const bus = { gain: { setTargetAtTime() {} } };
      audio.sfx = audio.ui = audio.musicBus = bus;
      audio.master = { gain: {
        setTargetAtTime(v) { volume = v; },
        setValueAtTime(v) { volume = v; },
      } };
      audio.ctx = { currentTime: 0, async suspend() {}, async resume() {} };
      audio.musicStarted = true;
      audio.musicEl = { src: 'track', pause() { playing = false; }, async play() { playing = true; } };
      g.sdk = new Sdk();
      g.sdk.sdk = { ad: { requestAd(type, cb) { callbacks = cb; } } };
      g.sdk._wantGameplay = on => { g.playing = on; };
      g.menus = { open: menu, openPause() { this.open = 'pause'; g.setPaused(true); } };
      g.bindGlobalEvents();
      if (menu) g.showRewardedAd();
      else g.showMidgameAd();
      callbacks.adStarted();
      let drained = 0;
      g.input = { update() {}, pressed: () => true, endFrame() { drained++; }, setPaused() {} };
      g.frame(100);
      assert.equal(drained, 1);
      assert.equal(g.menus.open, menu);
      assert.equal(g.paused, true);
      assert.equal(g.playing, false);
      assert.equal(volume, 0);
      window.dispatchEvent(new Event('blur'));
      assert.equal(audio.suspended, true);
      if (menu) {
        audio.sdkMuted = true;
        window.dispatchEvent(new Event('focus'));
        callbacks.adError();
      } else {
        audio.settings.master = 0;
        callbacks.adFinished();
        assert.equal(g.paused, true);
        assert.equal(audio.suspended, true);
        window.dispatchEvent(new Event('focus'));
      }
      assert.equal(g.paused, !!menu);
      assert.equal(g.playing, !menu);
      assert.equal(audio.adMuted, false);
      assert.equal(audio.suspended, false);
      assert.equal(volume, 0);
      assert.equal(playing, false);
      audio.sdkMuted = false;
      audio.settings.master = 1;
      window.dispatchEvent(new Event('blur'));
      assert.equal(g.menus.open, menu || 'pause');
      assert.equal(audio.suspended, true);
      window.dispatchEvent(new Event('focus'));
      assert.equal(g.paused, true);
      assert.equal(playing, true);
    }
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
});

// ---------- Sdk state machine (fake platform SDK, manual clock and timers) ----------
test('result waits for delayed rewarded callbacks before allowing navigation', async () => {
  for (const success of [true, false]) {
    const sdk = new Sdk();
    let callbacks, bonus = 0, midgames = 0, next = 0, valleys = 0;
    sdk.sdk = { ad: { requestAd(type, cb) {
      assert.equal(type, 'rewarded');
      callbacks = cb;
    } } };
    const game = Object.assign(Object.create(Game.prototype), {
      sdk, jobs: { earned: 42, stats: { built: 1 }, valleyWishes: { done: 0, total: 0 }, credit(n) { bonus += n; } },
      audio: { play() {}, applyVolumes() {} },
      setPaused(value, ad) { if (ad) this.adPaused = value; },
      showMidgameAd() { midgames++; }, focusNextPlot() { next++; },
    });
    const buttons = {};
    for (const id of ['#m-double', '#m-next', '#m-valley']) {
      buttons[id] = { click() { if (!this.disabled) this.onclick(); } };
    }
    const menu = Object.assign(Object.create(Menus.prototype), {
      game, dismissButton: {}, backButton: {}, wrap: { classList: { remove() {} } },
      box: { querySelector: id => buttons[id], querySelectorAll: () => Object.values(buttons) },
      show(name) { this.open = name; }, valleyOffer: () => '', openValley() { valleys++; },
    });
    menu.openResult({ id: 1, def: { name: 'Test' }, design: { W: 8, D: 6 }, phases: [], elements: [] }, 42);
    buttons['#m-double'].click();
    for (const button of Object.values(buttons)) button.click();
    menu.dismiss();
    menu.openPause();
    menu.openDaily();
    menu.openHelp();
    menu.openShop();
    assert.equal(menu.open, 'result');
    assert.equal(menu.dailySeen, undefined);
    assert.deepEqual([menu.dismissButton.disabled, menu.backButton.disabled], [true, true]);
    assert.deepEqual([midgames, next, valleys, bonus], [0, 0, 0, 0]);
    if (success) callbacks.adStarted();
    callbacks[success ? 'adFinished' : 'adError']();
    callbacks.adFinished();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(bonus, success ? 42 : 0);
    assert.deepEqual([menu.dismissButton.disabled, menu.backButton.disabled], [false, false]);
    assert.equal(buttons['#m-valley'].disabled, false);
    menu.dismiss();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(menu.open, null);
    assert.deepEqual([next, midgames], [1, success ? 0 : 1]);
  }
});

const withFakeSdk = (fn) => {
  const realST = globalThis.setTimeout, realCT = globalThis.clearTimeout, realNow = performance.now;
  let now = 1000, seq = 0;
  const timers = new Map();
  globalThis.setTimeout = (f, ms) => { const id = ++seq; timers.set(id, { f, at: now + ms }); return id; };
  globalThis.clearTimeout = (id) => { timers.delete(id); };
  performance.now = () => now;
  const advance = (ms) => {
    const end = now + ms;
    for (;;) {
      let next = null;
      for (const [id, tm] of timers) if (tm.at <= end && (!next || tm.at < next[1].at)) next = [id, tm];
      if (!next) break;
      timers.delete(next[0]);
      now = next[1].at;
      next[1].f();
    }
    now = end;
  };
  const calls = [];
  let adCb = null;
  const sdk = new Sdk();
  sdk.sdk = {
    game: {
      loadingStart: () => calls.push('loadingStart'),
      loadingStop: () => calls.push('loadingStop'),
      gameplayStart: () => calls.push('gameplayStart'),
      gameplayStop: () => calls.push('gameplayStop'),
      happytime: () => calls.push('happytime'),
    },
    ad: { requestAd: (type, cb) => { adCb = cb; } },
  };
  try {
    return fn({ sdk, calls, advance, ad: () => adCb });
  } finally {
    globalThis.setTimeout = realST;
    globalThis.clearTimeout = realCT;
    performance.now = realNow;
  }
};
const gameplayAlternates = (calls) => {
  const gp = calls.filter((c) => c.startsWith('gameplay'));
  gp.forEach((c, i) => assert.equal(c, i % 2 ? 'gameplayStop' : 'gameplayStart', 'gameplay events alternate: ' + gp.join(',')));
  return gp;
};

test('sdk: loadingStart/loadingStop are sent once each, in order', () => withFakeSdk(({ sdk, calls }) => {
  sdk.loadingStop(); // before start: ignored
  sdk.loadingStart();
  sdk.loadingStart();
  sdk.loadingStop();
  sdk.loadingStop();
  assert.deepEqual(calls, ['loadingStart', 'loadingStop']);
}));

test('sdk: no gameplayStart while loading; the wanted state goes out after loadingStop', () => withFakeSdk(({ sdk, calls, advance }) => {
  sdk.loadingStart();
  sdk.gameplayStart();
  sdk.gameplayStop();
  sdk.gameplayStart();
  advance(5000);
  assert.deepEqual(calls, ['loadingStart']);
  sdk.loadingStop();
  assert.deepEqual(calls, ['loadingStart', 'loadingStop', 'gameplayStart']);
  assert.equal(sdk.gameplay, true);
}));

test('sdk: a boot that pauses before loadingStop never starts gameplay', () => withFakeSdk(({ sdk, calls, advance }) => {
  sdk.loadingStart();
  sdk.gameplayStop();
  sdk.loadingStop();
  advance(5000);
  assert.deepEqual(calls, ['loadingStart', 'loadingStop']);
}));

test('sdk: rapid menu toggles settle and never send duplicate or out-of-order events', () => withFakeSdk(({ sdk, calls, advance }) => {
  sdk.loadingStart();
  sdk.loadingStop();
  sdk.gameplayStart();
  assert.equal(calls.at(-1), 'gameplayStart', 'the first start is immediate');
  for (let i = 0; i < 20; i++) { sdk.gameplayStop(); advance(50); sdk.gameplayStart(); advance(50); }
  advance(3000);
  assert.deepEqual(gameplayAlternates(calls), ['gameplayStart'], 'net state unchanged: nothing more sent');
  sdk.gameplayStop();
  sdk.gameplayStop();
  advance(3000);
  sdk.gameplayStart();
  advance(100);
  sdk.gameplayStop(); // closed again before the start settled
  advance(3000);
  assert.deepEqual(gameplayAlternates(calls), ['gameplayStart', 'gameplayStop']);
  // consecutive events keep at least ~1.1 s apart
  sdk.gameplayStart();
  for (let i = 0; i < 300 && calls.at(-1) !== 'gameplayStart'; i++) advance(10);
  sdk.gameplayStop(); // right after the start went out
  advance(1000);
  assert.equal(calls.at(-1), 'gameplayStart', 'held back for 1.1 s after the previous event');
  advance(200);
  assert.equal(calls.at(-1), 'gameplayStop');
  sdk.gameplayStart();
  advance(3000);
  assert.equal(calls.at(-1), 'gameplayStart');
  assert.equal(sdk.gameplay, true);
}));

test('sdk: repeated pause updates do not postpone a pending stop', () => withFakeSdk(({ sdk, calls, advance }) => {
  sdk.gameplayStart();
  for (let i = 0; i < 12; i++) {
    sdk.gameplayStop();
    advance(100);
  }
  assert.deepEqual(calls, ['gameplayStart', 'gameplayStop']);
}));

test('sdk: rejected platform promises are handled and ad cleanup runs once', async () => {
  const sdk = new Sdk();
  let ends = 0;
  sdk.sdk = {
    game: { loadingStart: async () => { throw new Error('disabled'); } },
    ad: { requestAd: async () => { throw new Error('unavailable'); } },
  };
  sdk.loadingStart();
  const result = sdk.requestAd('rewarded', { end: () => ends++ });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(ends, 1);
  assert.equal(await result, false);
});

test('sdk: a slow start is waited for in the CrazyGames frame, but never holds up a page of its own', async () => {
  const realST = globalThis.setTimeout;
  globalThis.setTimeout = (f, ms) => realST(f, ms / 100); // the same order, a hundred times faster
  try {
    for (const [ms, framed, active] of [[200, false, true], [200, true, true], [9000, true, true], [9000, false, false], [30000, true, false]]) {
      let ready = false; // like the real SDK: "uninitialized" until init() is done
      const cg = {
        init: () => new Promise((done) => setTimeout(() => { ready = true; done(); }, ms)),
        get environment() { return ready ? 'crazygames' : 'uninitialized'; },
        game: { addSettingsChangeListener() {} },
      };
      const window = globalThis.window = { CrazyGames: { SDK: cg } };
      window.parent = framed ? {} : window;
      assert.equal((await new Sdk().init()).active, active, `${ms} ms, ${framed ? 'framed' : 'a page of its own'}`);
    }
  } finally {
    globalThis.setTimeout = realST;
    delete globalThis.window;
  }
});

test('sdk: ads stop gameplay at once and hold back starts until the ad ends', () => withFakeSdk(({ sdk, calls, advance, ad }) => {
  sdk.loadingStart();
  sdk.loadingStop();
  sdk.gameplayStart();
  let started = 0, ended = 0, result;
  sdk.requestAd('rewarded', { start: () => started++, end: () => ended++ }).then((r) => { result = r; });
  assert.equal(calls.at(-1), 'gameplayStart', 'nothing changes until the ad actually starts');
  ad().adStarted();
  assert.equal(sdk.adRunning, true);
  assert.equal(calls.at(-1), 'gameplayStop', 'stopped immediately, no settle delay');
  sdk.gameplayStart(); // e.g. focus came back during the ad
  ad().adStarted(); // duplicate must not erase the pending start
  advance(5000);
  assert.equal(calls.at(-1), 'gameplayStop', 'no start while the ad is on screen');
  ad().adFinished();
  ad().adError(); // late duplicate callbacks are ignored
  assert.equal(sdk.adRunning, false);
  assert.equal(started, 1);
  assert.equal(ended, 1);
  advance(5000);
  assert.deepEqual(gameplayAlternates(calls), ['gameplayStart', 'gameplayStop', 'gameplayStart']);
  return Promise.resolve().then(() => assert.equal(result, true));
}));

test('sdk: an ad that errors before starting leaves gameplay untouched', () => withFakeSdk(({ sdk, calls, advance, ad }) => {
  sdk.loadingStart();
  sdk.loadingStop();
  sdk.gameplayStart();
  let ended = 0;
  sdk.requestAd('midgame', { end: () => ended++ });
  ad().adError();
  ad().adStarted(); // a stray start after the error must not pause anything
  advance(5000);
  assert.equal(sdk.adRunning, false);
  assert.equal(ended, 1);
  assert.deepEqual(gameplayAlternates(calls), ['gameplayStart']);
}));

test('sdk: a throwing ad hook still resolves and clears adRunning', () => withFakeSdk(({ sdk, ad }) => {
  const warn = console.warn;
  console.warn = () => {};
  try {
    sdk.requestAd('midgame', { start: () => { throw new Error('x'); }, end: () => { throw new Error('y'); } });
    ad().adStarted();
    ad().adFinished();
    assert.equal(sdk.adRunning, false);
  } finally {
    console.warn = warn;
  }
}));

test('sdk: happytime fires on celebrations but not twice for one moment', () => withFakeSdk(({ sdk, calls, advance }) => {
  sdk.happytime(); // plot handover
  sdk.happytime(); // the same payout ranks the player up
  assert.equal(calls.filter((c) => c === 'happytime').length, 1);
  advance(2500);
  sdk.happytime(); // valley complete, after the result screen
  assert.equal(calls.filter((c) => c === 'happytime').length, 2);
}));

test('sdk: every call is a safe no-op without the platform SDK', () => {
  const sdk = new Sdk();
  sdk.loadingStart();
  sdk.loadingStop();
  sdk.gameplayStart();
  sdk.gameplayStop();
  sdk.happytime();
  clearTimeout(sdk._gpT);
  assert.equal(sdk.active, false);
});

test('rank-up and valley completion trigger happytime', () => {
  const src = readFileSync(new URL('../src/game/meta.js', import.meta.url), 'utf8');
  assert.match(src, /checkRank\(\)[\s\S]*?this\.game\.sdk\?\.happytime\(\)/);
  let happy = 0, banner = null;
  const g = Object.create(Game.prototype);
  g.sdk = { happytime: () => happy++ };
  g.jobs = { plot: null, plots: [], cycle: 0, payMultiplier: Jobs.prototype.payMultiplier };
  g.hud = { banner: (...said) => { banner = said; } };
  g.focusNextPlot();
  assert.equal(happy, 1);
  assert.deepEqual(banner.slice(0, 2), ['Valley complete!', 'Every plot is built. The next valley is waiting: Summer noon.']);
});

test('a damaged save section is skipped and the rest still restores', () => {
  const warn = console.warn;
  const warned = [];
  console.warn = (m) => warned.push(m);
  try {
    const g = Object.create(Game.prototype);
    const got = [];
    g.world = { terrain: { deserialize() { throw new Error('bad terrain'); } } };
    g.jobs = { restore: (j) => got.push(['jobs', j]) };
    g.vehicles = [{ type: 'truck', restore() { throw new Error('bad truck'); } }, { type: 'crane', restore: (m) => got.push(['crane', m]) }];
    g.player = { setPosition: (x, z) => got.push(['player', x, z]) };
    g.tutorial = { restore: () => got.push(['tutorial']) };
    g.meta = { restore: () => got.push(['meta']) };
    const warnings = g.restore({ v: 1, upgrades: { dig: 2 }, terrain: 'x', jobs: { cur: 1 }, machines: { truck: {}, crane: { a: 1 } }, player: { x: 1, z: 2 }, tutorial: {}, meta: {} });
    assert.deepEqual(warnings, ['terrain', 'truck']);
    assert.equal(warned.length, 2);
    assert.deepEqual(g.upgrades, { dig: 2 });
    assert.deepEqual(got, [['jobs', { cur: 1 }], ['crane', { a: 1 }], ['player', 1, 2], ['tutorial'], ['meta']]);
  } finally {
    console.warn = warn;
  }
});

test('boot always reaches loadingStop, even when starting fails', async () => {
  const g = Object.create(Game.prototype);
  const calls = [];
  const realSdkInit = Sdk.prototype.init;
  const realStart = Sdk.prototype.loadingStart, realStop = Sdk.prototype.loadingStop;
  Sdk.prototype.init = async function () { calls.push('init'); return this; };
  Sdk.prototype.loadingStart = function () { calls.push('start'); };
  Sdk.prototype.loadingStop = function () { calls.push('stop'); };
  globalThis.navigator ??= { language: 'en' };
  const hadDoc = 'document' in globalThis;
  if (!hadDoc) globalThis.document = { getElementById: () => null };
  g.prepareGround = () => calls.push('ground');
  g.bootGame = async () => { calls.push('game'); throw new Error('boom'); };
  try {
    await assert.rejects(() => g.boot(), /boom/);
    assert.deepEqual(calls, ['init', 'ground', 'start', 'game', 'stop']);
    calls.length = 0;
    g.prepareGround = () => { throw new Error('terrain'); };
    await assert.rejects(() => g.boot(), /terrain/);
    assert.deepEqual(calls, ['init', 'start', 'stop']);
  } finally {
    Sdk.prototype.init = realSdkInit;
    Sdk.prototype.loadingStart = realStart;
    Sdk.prototype.loadingStop = realStop;
    if (!hadDoc) delete globalThis.document;
  }
});

test('credits: CC BY 4.0 attribution intact in CREDITS.md and in-game, with no clickable links', () => {
  const html = creditsHtml();
  const md = readFileSync(new URL('../CREDITS.md', import.meta.url), 'utf8');
  // The release ships CREDITS.md alongside the minified bundle.
  const threeLicense = readFileSync(new URL('../node_modules/three/LICENSE', import.meta.url), 'utf8');
  assert.ok(md.includes(threeLicense.trim()), 'include the full bundled three.js licence');
  // CC BY 4.0 needs title, author, source, licence and an indication of changes
  for (const s of ['Oculus Audio Pack 01', 'Oculus VR, LLC', 'developers.meta.com/vr/downloads/package/oculus-audio-pack-1',
    'CC BY 4.0', 'creativecommons.org/licenses/by/4.0', 'trimmed, faded, re-pitched, filtered and transcoded']) {
    assert.ok(html.includes(s), `in-game credits missing: ${s}`);
    assert.ok(md.includes(s), `CREDITS.md missing: ${s}`);
  }
  // every other credited source, author and licence is shown in the game too
  const authors = [...md.matchAll(/^\| `[^|]+` \| \[[^\]]+\]\([^)]+\) \| ([^|]+?) \|$/gm)].map((m) => m[1]);
  assert.equal(authors.length, 15, 'Freesound table parsed');
  for (const s of [...authors, 'Freesound.org', 'CC0 1.0', 'Kenney', 'Impact Sounds', 'Wyzowl SFX Kit', 'FreePD.com',
    'Alexander Nakarada', 'Kevin MacLeod', 'Bryan Teoh', 'Barlow Condensed', 'The Barlow Project Authors',
    'SIL Open Font License 1.1', 'three.js', 'three.js authors', 'esbuild', 'MIT License']) {
    assert.ok(html.includes(s), `in-game credits missing: ${s}`);
    assert.ok(md.includes(s), `CREDITS.md missing: ${s}`);
  }
  // inside the CrazyGames iframe nothing may be clickable to an external page
  assert.doesNotMatch(html, /<a[\s>]|href|https?:|window\.open|target=/i);
});

test('R recovers all machines and the worker, crane signals wall and roof alignment', async () => {
  await import('./rescue-test.mjs');
});
test('input: keyboard defaults, interruptions, pointer ownership and gamepad pause', async () => {
  await import('./input-test.mjs');
});
test('haptics: work cues, active device, interruption, rate limit and unplugging', async () => {
  await import('./haptics-test.mjs');
});
test('per-frame work: pooled scratch, skipped uploads, one realloc per quality step, FPS watchdog', async () => {
  await import('./perf-test.mjs');
});
test('surfaces: seamless PBR maps at real size, colour only on low, right shaders precompiled', async () => {
  await import('./surface-test.mjs');
});
test('career: plot progression and pay, save round-trip, perfect fits in a row, upgrades and shop, streak/rent/rank, ad pausing', async () => {
  await import('./progress-test.mjs');
});
test('daily card: nothing but the ad while it is pending, then exactly the shown amount, once', async () => {
  await import('./daily-ad-test.mjs');
});

test('login streak: one missed day forgiven, a clock set back keeps it, one bonus per calendar day, told on the card', async () => {
  await import('./streak-test.mjs');
});
test('weekly goal: every step once over clock changes, reloads and a clock set back, four paints in order, told on card and strip', async () => {
  await import('./week-test.mjs');
});
test('new valley: its banner instead of a welcome card, nothing lost or paid twice, the next visit greeted once', async () => {
  await import('./new-valley-test.mjs');
});
test('rent while playing: no message below the limit, nothing lost or paid twice, only the night counts as away', async () => {
  await import('./rent-test.mjs');
});
test('career card: eight ranks, ticks on what is worn, one current rank, and back to the line it was opened from', async () => {
  await import('./career-test.mjs');
});
test('way back: every card returns to the pause menu it was opened from, or to the game, with its button, close, Esc and B', async () => {
  await import('./back-test.mjs');
});
test('level-ups: "new rank" only with a new name, otherwise the way to the next one and its equipment, in all languages', async () => {
  await import('./level-text-test.mjs');
});
test('potholes: leftover concrete fills three holes from plot C on, each pays once, and wish, smooth hauls and flatbed never notice', async () => {
  await import('./pothole-test.mjs');
});
test('gravel: the dump truck fetches a load for the driveway on B, D and F of every street, paid once, no spoil, in nobody\'s way', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./gravel-test.mjs', import.meta.url));
  for (const level of [0, 3]) await Promise.all([0, 1, 2].map((street) => promisify(execFile)(process.execPath, [file, '--street=' + street, '--level=' + level]))); // side by side
});
test('gravel line: the contract card offers the job while the crane waits and follows it until it is paid, also after a reload', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./job-line-test.mjs', import.meta.url)), run = (...args) => promisify(execFile)(process.execPath, ['--expose-gc', file, ...args]);
  await Promise.all([0, 1, 2].map((part) => run('--street=0', '--part=' + part))); // side by side
  await Promise.all([1, 2].map((street) => run('--street=' + street)));
});
test('rank equipment: one piece per named rank on all four machines, kept on reload and in the next valley, room for moving parts', async () => {
  await import('./rank-test.mjs');
});
test('upgrades: felt on the machines, the first one affordable when the first pit is done', async () => {
  await import('./upgrade-test.mjs');
});
test('phone controls: thumb sticks, forgiving and lockable SCOOP, one-tap TIP, quick machine switches', async () => {
  await import('./touch-test.mjs');
});
test('phones: flat ground stays out of the shadow map, one saver step below low, first preset per GPU', async () => {
  await import('./mobile-test.mjs');
});
test('keys without arrows: Z X and I J K L work every tool, clash with nothing, shown in six languages', async () => {
  await import('./keys-test.mjs');
});
test('Help, close button and turning hints name the keys, gamepad buttons or touch buttons in use, in six languages', async () => {
  await import('./device-help-test.mjs');
});
test('prompts and the camera message name the key, gamepad button or touch button in use, also after a change of hands', async () => {
  await import('./prompt-test.mjs');
});
test('Auto / Manual digging: the switch, no automatic scoop by hand, a full cycle on Auto, legend and training', async () => {
  await import('./manual-test.mjs');
});
test('training card: a picture in every phase, numbers 1 to the total on Auto and by hand, also after a reload', async () => {
  await import('./training-test.mjs');
});
test('first haul: drive forward and follow the arrow, turn round and back up only close to the yard, on every street and device', async () => {
  await import('./first-haul-test.mjs');
});
test('chase camera: gives way to finished, half-built and neighbouring houses, unchanged in the open', async () => {
  await import('./camera-test.mjs');
});
test('speed view: camera and arrow open up while driving, same at every FPS, no jumps, own zoom kept', async () => {
  await import('./cruise-test.mjs');
});
test('homes: site gear leaves at the handover, lit windows, smoke and a resident who waves', async () => {
  await import('./home-test.mjs');
});
test('flatbed: gives way to machines and to the player, and still delivers once', async () => {
  await import('./road-test.mjs');
});
test('next delivery: waits down the road for the crane, 7 s at most, one load per phase, kept on reload', async () => {
  await import('./ahead-test.mjs');
});
test('next pit: crew parks excavator and truck in reach, first scoop lands without driving, kept on reload', async () => {
  await import('./stand-test.mjs');
});
test('big pit: next stand outlined, one press of SCOOP moves on until the pit is dug, by hand in Simple and Pro', async () => {
  await import('./next-stand-test.mjs');
});
test('spoil quota met: SCOOP finishes the pit onto heaps beside it when the truck is full or away', async () => {
  await import('./heap-test.mjs');
});
test('finds: one in every pit, all twelve in two valleys, paid once and kept', async () => {
  await import('./finds-test.mjs');
});
test('crew: cheers at the finished house until the card closes, then stands at the next plot', async () => {
  await import('./crew-test.mjs');
});
test('cab view: outside parts leave the picture and come back, lamps follow the machine, dials on screen', async () => {
  await import('./cab-test.mjs');
});
test('crane: W/S along the boom, A/D around the crane, the same from every view and camera angle', async () => {
  await import('./crane-test.mjs');
});
test('first delivery: the crane finds its parking spot while the flatbed is on the road, and keeps it', async () => {
  await import('./park-test.mjs');
});
test('between two houses the crane is folded up, and one set up out of reach says how to get on', async () => {
  const { execFile } = await import('node:child_process'), { promisify } = await import('node:util');
  const file = new URL('./stow-test.mjs', import.meta.url).pathname;
  await Promise.all([[], ['--street2'], ['--street3'], ['--cases']].map((args) => promisify(execFile)(process.execPath, [file, ...args]))); // side by side
});
test('roof and wall outlines, target distance and release prompt agree on all six plots', async () => {
  await import('./roof-test.mjs');
});
test('loose pieces: cones, barriers and reels give way to every machine, come to rest and leave with the site', async () => {
  await import('./loose-test.mjs');
});
test('birds: two flocks clear of houses and boom, roof birds go up once per horn or arrival, one mesh', async () => {
  await import('./birds-test.mjs');
});
test('valley looks: today\'s light first, a new one each valley, kept on reload, drawings match the houses', async () => {
  await import('./look-test.mjs');
});
test('next valley: offered once all plots are done, right look, pay and colours, asked once, on every device', async () => {
  await import('./valley-test.mjs');
});
test('street: other houses on the plots of the second valley, slabs, names and older saves', async () => {
  await import('./street-test.mjs');
});
test('street: the second valley keeps its houses through a reload in every phase', async () => {
  await import('./street-save-test.mjs');
});
test('third street: school and fire station from pit to handover, reloads, street order, news on the card', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./village-test.mjs', import.meta.url));
  for (const parts of [[1, 2, 4, 5], [0, 3]]) await Promise.all(parts.map((n) => promisify(execFile)(process.execPath, [file, '--part=' + n]))); // side by side
});
test('street: SCOOP alone digs every pit of the second valley', async () => {
  await import('./street-dig-test.mjs');
});
test('extras: garden, terrace and solar in order, right price and rent, kept on reload and in the next valley', async () => {
  await import('./extras-test.mjs');
});
test('result card: a clear photo of the whole house, stars and money end on what was paid', async () => {
  await import('./photo-test.mjs');
});
test('machine sound: silent on every pause, back without a restart, digging rhythm independent of FPS', async () => {
  await import('./audio-test.mjs');
});
test('mixer trips: load what the slab still needs, never back to the plant for a splash', async () => {
  await import('./mixer-test.mjs');
  await import('./workshop-test.mjs');
});
test('plant bay: cues bring the rear hopper under the chute from every side', async () => {
  await import('./bay-test.mjs');
});
test('pouring advice: back up, turn or aim before the first spill, on all three streets', async () => {
  const { execFile } = await import('node:child_process'), { promisify } = await import('node:util');
  const file = new URL('./aim-test.mjs', import.meta.url).pathname;
  await Promise.all([[], ['--street2'], ['--street3']].map((args) => promisify(execFile)(process.execPath, [file, ...args]))); // side by side
});
test('slab view: chute, stream and landing spot clear of the drum, one side per pour, on all three streets', async () => {
  const { execFile } = await import('node:child_process'), { promisify } = await import('node:util');
  const file = new URL('./pour-view-test.mjs', import.meta.url).pathname;
  await Promise.all([[], ['--street2'], ['--street3']].map((args) => promisify(execFile)(process.execPath, [file, ...args]))); // side by side
});
test('no false warnings: the landing mark waits for the formwork, a load just hooked on asks to be lifted', async () => {
  await import('./cue-test.mjs');
});
test('help with the hook: gone once the part hangs, is set or the crane is left, other hints keep their time', async () => {
  await import('./hook-help-test.mjs');
});
test('timed scoops: a press as the ring turns green speeds up the next scoop, holding stays as it was', async () => {
  await import('./timing-test.mjs');
});
test('locked scoops: a key or gamepad button held down takes over from the thumb, a short press stops', async () => {
  await import('./lock-test.mjs');
});
test('training: a part load at the pit sends the player back to the excavator, a full one or one driven off to the yard', async () => {
  const { execFile } = await import('node:child_process'), { promisify } = await import('node:util');
  const file = new URL('./fill-up-test.mjs', import.meta.url).pathname;
  await Promise.all([0, 1, 2, 3].map((n) => promisify(execFile)(process.execPath, [file, '--part=' + n]))); // side by side
});
test('repeated scoops: a click on the key of the card or a long touch stops at one truck load', async () => {
  await import('./repeat-test.mjs');
});
test('keys on the training cards: a click does what the one key does, and nothing on any other card', async () => {
  await import('./card-key-test.mjs');
});
test('long rows of perfect fits: medal steps at 10, 25 and 50, named in the contract card, and one message at the end', async () => {
  await import('./perfect-row-test.mjs');
});
test('smooth hauls: one bonus per load, a row that grows, missed by a bump, the clock or another machine', async () => {
  // Measure per-frame allocations without JIT feedback from earlier game fixtures.
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./haul-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
test('truck stands: at most a right angle away from the road on every plot of every street, none moved unnoticed', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./truck-stand-test.mjs', import.meta.url));
  await Promise.all([[], ['--street2'], ['--street3']].map((args) => promisify(execFile)(process.execPath, [file, ...args]))); // side by side
});
test('Spoil Yard bank: every machine on wheels rests against it without a bump, loads land in the pit, and a truck in there drives out', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./bank-test.mjs', import.meta.url));
  await Promise.all([0, 1, 2, 3].map((n) => promisify(execFile)(process.execPath, [file, '--part=' + n]))); // side by side
});
test('smooth hauls: driven along the roads from every plot, stock engines make the par with room to spare', async () => {
  await import('./haul-drive-test.mjs');
});
test('unloading: a full slab shuts the chute without waste, one arrow change and one message per tip', async () => {
  await import('./unload-test.mjs');
});
test('waiting parts: clear of the walls, the lot edge and the parked crane, and no jump when hooked on', async () => {
  await import('./laydown-test.mjs');
});
test('walls: a load that hangs too low is held back, asks to be raised and is never thrown up', async () => {
  await import('./wall-test.mjs');
});
test('client wishes: the normal or the hard one, every kind on every plot, pay, saves, card and gamepad', async () => {
  await import('./wish-test.mjs');
});
test('build times: from the first soil to the handover, the best per design for the career, 5% for beating it', async () => {
  await import('./record-test.mjs');
});
test('building seals: each earned alone and together, paid once, the weathervane, old and damaged saves', async () => {
  await import('./seal-test.mjs');
});
test('valley map: places match the world, waypoint, pause state, no stuck controls, gamepad Back', async () => {
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./map-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
test('radio: stations, volume, damaged settings, B on the gamepad, never together with the game music', async () => {
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./radio-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
test('crane view: hook and lifting point beside the boom on every plot, one side per lift, dragging left alone', async () => {
  // Its own process: it replaces the page.
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./lift-view-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
for (const street of [0, 1, 2]) for (const plots of ['ABC', 'DEF']) {
  test(`digging view: bucket and truck body in sight beside the arm, street ${street + 1}, plots ${plots}`, async () => {
    // Its own process: it replaces the page.
    const { execFileSync } = await import('node:child_process');
    const { fileURLToPath } = await import('node:url');
    execFileSync(process.execPath, [fileURLToPath(new URL('./dig-view-test.mjs', import.meta.url)), `--street=${street}`, `--plots=${plots}`], { stdio: 'inherit' });
  });
}
test('headquarters: five steps at a fixed price, a bigger rent box, kept over reloads and valleys, out of the way', async () => {
  // Its own process: it brings its own page.
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./hq-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
test('medal steps: order, pay, older saves, the menu and the result card', async () => {
  await import('./medal-test.mjs');
});
test('good news: paid at once, shown after the work and the result card, once each', async () => {
  // Its own process: it replaces the clock and the page.
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./news-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
test('phones held sideways: money and jobs over the machine card, warnings at once below it', async () => {
  // Its own process: it replaces the clock and the page.
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./toast-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
test('step to low graphics: shaders are prepared behind the present preset, a few per frame', async () => {
  // Game.dispose() ends the session permanently, including all later() callbacks.
  const { execFileSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(new URL('./step-down-test.mjs', import.meta.url))], { stdio: 'inherit' });
});
test('graphics message: the preset drops at once, the message waits for a quiet moment after the first minute', async () => {
  await import('./quality-news-test.mjs');
});
test('mixer: parked out of the crane\'s way once the slab is done, on every plot', async () => {
  await import('./mixer-aside-test.mjs');
});
test('mixer: waiting in front of the plant\'s bay when a pit is done, on plots B to F of every street', async () => {
  await import('./mixer-wait-test.mjs');
});
test('fleet paint: on all four machines and nothing else, stock look restored, kept on reload and in the next valley', async () => {
  await import('./paint-test.mjs');
});
test('upgrade offer: the result card sells what shortens the next house most, for all eight designs', async () => {
  await import('./offer-test.mjs');
});
test('goal chip: names the upgrade the result card recommends, for every plot of the three streets', async () => {
  await import('./goal-test.mjs');
});
test('big pits: paid in stages on the way, exactly what the pit pays, in every street', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./pit-pay-test.mjs', import.meta.url));
  await Promise.all([[], ['--street2'], ['--street3']].map((args) => promisify(execFile)(process.execPath, [file, ...args]))); // side by side
});
test('truck: the crew brings it back from the yard when the excavator is called, on every plot with more to haul', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./return-test.mjs', import.meta.url));
  await Promise.all([0, 1, 2, 3].map((n) => promisify(execFile)(process.execPath, [file, '--part=' + n]))); // side by side
});
test('last load: Auto stop, arrow, smooth haul and TIP agree on it, and one tap finishes the quota, also after a reload', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./last-load-test.mjs', import.meta.url));
  await Promise.all([0, 1].map((n) => promisify(execFile)(process.execPath, [file, '--part=' + n]))); // side by side
});
test('headquarters show: the camera goes to the new step and exactly back, any key ends it, not during a lift or a handover', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./hq-show-test.mjs', import.meta.url));
  await Promise.all([0, 1].map((n) => promisify(execFile)(process.execPath, [file, '--part=' + n]))); // side by side
});
test('extra show: a new garden, terrace or roof is seen from the right side on every plot of every street, one show and one message per visit', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./extra-show-test.mjs', import.meta.url));
  await Promise.all([['--part=0'], ['--part=1'], ['--part=1', '--street2'], ['--part=1', '--street3']].map((args) => promisify(execFile)(process.execPath, [file, ...args]))); // side by side
});
test('house colours: every design on every street, paid once per change, kept on reload, nothing left over, shown after the shop', async () => {
  const { execFile } = await import('node:child_process');
  const { promisify } = await import('node:util');
  const { fileURLToPath } = await import('node:url');
  const file = fileURLToPath(new URL('./house-color-test.mjs', import.meta.url));
  for (const part of ['--part=0', '--part=1', '--part=2']) await Promise.all(['', '--street2', '--street3'].map((street) => promisify(execFile)(process.execPath, [file, part, street]))); // side by side
});
test('finishdig restores either quota and Jobs pays once at the slack boundary', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    for (const digging of [true, false]) {
      let load = 0, payments = 0;
      const plot = { state: 'dig', pitVolume: 20, digTarget: 0.85, dug: digging ? 0.7875 : 0.85,
        spoilTarget: 10, spoil: digging ? 9.8 : 7.5, startPour() { this.state = 'pour'; }, updatePour() {} };
      const ex = { mode: 'dig', controlScheme: 'assist' };
      const game = { active: ex, excavator: ex, scene: { add() {} }, clearExcavation() {},
        input: { keyLabel: k => k }, truck: { pos: { x: 0, z: 0 }, load: () => load, canTip: () => false } };
      game.jobs = { game, plot, stats: {}, inSpoilYard: Jobs.prototype.inSpoilYard, _measureT: 1, payMultiplier: () => 1,
        spoilNeeded: Jobs.prototype.spoilNeeded, yardNeeds: Jobs.prototype.yardNeeds, soilForYard: Jobs.prototype.soilForYard,
        truckAtYard: () => false, pay: () => payments++ };
      let save, tut;
      for (let pass = 0; pass < 2; pass++) {
        tut = new Tutorial(game);
        tut.steps = tut.steps.filter(s => s.id === 'finishdig');
        tut.restore(save);
        tut.el = { classList, querySelectorAll: () => [] };
        tut.q = () => ({ style: {} });
        tut.sync.scan = () => {};
        tut.tick();
        assert.equal(tut.prompt.title, digging ? 'Dig 1.3 m³ of ground' : 'Haul 2.3 m³ of spoil');
        assert.equal(tut.prompt.text.kb, digging ? 'Dig out everything inside the <b>white outline</b>.' : 'Fill the truck');
        save = tut.serialize();
      }
      load = 2.3;
      tut.tick();
      if (digging) assert.match(tut.prompt.title, /^Dig/);
      else {
        assert.equal(tut.prompt.id, 'totruck');
        game.active = game.truck;
        tut.tick();
        assert.equal(tut.prompt.id, 'haul');
      }
      Jobs.prototype.update.call(game.jobs, 0.01);
      assert.equal(payments, 0);
      plot.dug = plot.digTarget;
      plot.spoil = 9.8;
      Jobs.prototype.update.call(game.jobs, 0.01);
      Jobs.prototype.update.call(game.jobs, 0.01);
      tut.steps.push({ id: 'next', ph: 3, done: () => false, kb: () => '', text: { kb: '' } });
      tut.tick();
      assert.equal(tut.cur.id, 'next');
      assert.equal(payments, 1);
    }
  } finally { globalThis.document = previous; }
});

test('first haul follows rear readiness and keeps unloading through the last trickle', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    const run = (initial, remainder, device, drive, tip) => {
      const plot = { state: 'dig', spoil: 0 };
      const game = { jobs: { plot, spoilNeeded: Jobs.prototype.spoilNeeded, inSpoilYard: Jobs.prototype.inSpoilYard }, scene: { add() {} },
        playTime: 10, input: { keyLabel: k => k, lastDevice: device === 'pad' ? 'gamepad' : device === 'touch' ? 'touch' : 'keyboard' }, touch: device === 'touch' };
      const yard = ZONES.spoil;
      let load = initial;
      const truck = game.active = game.truck = Object.assign(Object.create(DumpTruck.prototype), {
        game, pos: { x: yard.x, z: yard.z + 23 }, heading: Math.PI, load: () => load,
      });
      const tut = new Tutorial(game);
      tut.steps = tut.steps.filter(s => ['haul', 'tip', 'finishdig'].includes(s.id));
      tut.el = { classList, querySelectorAll: () => [] };
      const nodes = {};
      tut.q = selector => nodes[selector] ||= { style: {} };
      tut.sync.scan = () => {};
      const check = ready => {
        tut.tick();
        assert.equal(tut.cur.id, ready ? 'tip' : 'haul');
        assert.equal(tut.wants('tip'), ready);
        assert.equal(tut.preOk, true);
        assert.match(nodes['.tut-g'].innerHTML, ready ? tip : drive);
      };
      check(false);
      truck.heading = 0;
      truck.pos.z = yard.z + yard.d / 2 + 2 + 4.61;
      check(false);
      truck.pos.z -= 0.02;
      check(true);
      truck.pos.z += 0.02;
      check(false);
      truck.pos.z -= 0.02;
      check(true);
      if (game.touch) truck.autoTip = 'up';
      else truck.tip = 0.9;
      plot.spoil = initial - 0.33;
      load = 0.33;
      check(true);
      load = remainder;
      if (remainder) {
        truck.tip = 0;
        truck.autoTip = '';
      }
      plot.spoil = initial - remainder;
      tut.tick();
      assert.ok(tut.done.has('tip') && tut.done.has('haul'));
      tut.okTimer = 0;
      plot.dug = 0;
      plot.digTarget = plot.spoilTarget = 20;
      game.jobs.payMultiplier = () => 1;
      tut.tick();
      assert.equal(tut.cur.id, 'finishdig');
    };
    for (const device of [['kb', /KeyS/, /ArrowUp/], ['pad', /LT/, /RS/], ['touch', /d-down/, /TIP/i]]) {
      run(8, 0, ...device);
      run(8, 0.33, ...device);
      run(0.45, 0, ...device);
    }
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

import { DirtSystem, dustColor } from '../src/game/dirt.js';
import { Plot } from '../src/game/plot.js';
import { Mixer } from '../src/vehicles/mixer.js';
test('wet slab ripples sample accepted hits, freeze, recycle and clear', () => {
  const game = { settings: { quality: 'low' }, dirt: { puff() {}, receivers: new Set() } };
  const plot = Object.assign(Object.create(Plot.prototype), {
    game, state: 'pour', def: { x: 10, z: 0 }, pit: { hx: 4, hz: 3 },
    floorY: 0, slabTop: 1, poured: 1, pourTarget: 100, concrete: new Object3D(),
  });
  const packet = { x: 10, y: 0, z: 0, mat: 'concrete', vol: 0.01 };
  assert.ok(plot.catchPacket(packet));
  assert.equal(plot.concrete.children.length, 0);
  for (const quality of ['medium', 'high']) {
    game.settings.quality = quality;
    assert.equal(plot.catchPacket({ ...packet, x: 14 }), false);
    assert.equal(plot.concrete.children.length, 0);
    plot.catchPacket(packet);
    const { mesh, hits } = plot.ripples;
    assert.equal(hits.count, quality === 'high' ? 10 : 5);
    plot.updatePour(0);
    assert.equal(hits.getZ(0), 1);
    plot.updatePour(0.16);
    assert.ok(hits.getZ(0) < 1);
    for (let i = 0; i < 1000; i++) {
      packet.x = 7 + (i % 7);
      plot.catchPacket(packet);
      plot.updatePour(1 / 60);
    }
    assert.equal(plot.ripples.hits, hits);
    assert.equal(plot.concrete.children.length, 1);
    assert.equal(plot.concrete.scale.y, plot.concreteSurface());
    plot.updatePour(1);
    assert.equal(mesh.visible, false);
    plot.catchPacket(packet);
    assert.ok(mesh.visible);
    if (quality === 'medium') plot.clearRipples();
    else plot.startCure();
    assert.equal(mesh.parent, null);
  }
});


test('mixer preview matches concrete catches across all four edges and slab heights', () => {
  const game = { world: { terrain: { heightAt: () => 0 } } };
  const plot = Object.assign(Object.create(Plot.prototype), {
    game, state: 'pour', def: { x: 0, z: 0 }, pit: { hx: 4, hz: 3 },
    floorY: 0, slabTop: 1, pourTarget: 10,
  });
  game.jobs = { plot };
  const dirt = game.dirt = Object.assign(Object.create(DirtSystem.prototype), {
    game, paper: {}, packets: [{ off: new Float32Array(35) }], packetCount: 0,
    dustCount: 0, puff() {}, _catch: p => plot.catchPacket(p),
  });
  const mixer = { game, hitMarker: {}, missMarker: {}, pour: 0,
    aimRing: { scale: new Vector3(), position: new Vector3() } };
  for (const fps of [30, 60]) for (const fill of [0, 5]) {
    plot.poured = fill;
    const surface = plot.concreteSurface();
    let ticks = 0, y = 2;
    while (y > surface + 0.2) y -= (1 + 9.81 * ++ticks / 60) / 60;
    for (const axis of ['x', 'z']) for (const sign of [-1, 1])
      for (const speed of [0, 3]) for (const inside of [true, false]) {
        plot.poured = fill;
        const shot = { x: 0, y: 2, z: 0, vx: 0, vy: -1, vz: 0, age: 0, mat: 'concrete' };
        shot[axis] = sign * (plot.pit['h' + axis] - 0.05 + (inside ? -0.01 : 0.01) - speed * ticks / 60);
        shot['v' + axis] = sign * speed;
        dirt.emit(shot.x, shot.y, shot.z, shot.vx, shot.vy, shot.vz, 0.04, shot.mat);
        Mixer.prototype.predictLanding.call(mixer, shot);
        assert.equal(plot.poured, fill);
        assert.equal(mixer.hitMarker.visible, inside);
        assert.equal(mixer.missMarker.visible, !inside);
        assert.equal(shot.y, inside ? surface : 0);
        for (let i = 0; i < fps && dirt.packetCount; i++) dirt.update(1 / fps);
        assert.equal(dirt.packetCount, 0);
        assert.equal(plot.poured > fill, inside);
        assert.equal(dirt.packets[0][axis], shot[axis]);
      }
  }
});

test('plant refills animate one persistent mesh between outlet and hopper without pour packets', () => {
  const noop = () => {}, plantChute = new Object3D(), body = new Object3D();
  plantChute.position.set(PLANT_BAY.x, 4.6, PLANT_BAY.z);
  const stream = new LoadingStream(), geometry = stream.geometry, p = geometry.attributes.position;
  const mixer = Object.assign(Object.create(Mixer.prototype), {
    game: { world: { plantChute }, settings: {}, dirt: { emit: () => assert.fail('pour packet') } },
    stream, body, pos: body.position, _hopper: new Vector3(), heading: 0, speed: 0,
    baseUpdate: noop, driveWheeled: noop, poseChute: noop, _settle: noop, applyTransform: noop,
    updateWheels: noop, drive: {}, drum: { rotation: {} }, drumSpeed: 0, drumAngle: 0,
    aimRing: {}, capacity: 6,
  });
  const center = (offset) => {
    const point = new Vector3();
    for (let j = 0; j < 10; j++) point.add(new Vector3().fromBufferAttribute(p, offset + j));
    return point.multiplyScalar(0.1).add(stream.position);
  };
  for (const [quality, steps] of [['low', 8], ['medium', 16], ['high', 24]]) {
    mixer.game.settings.quality = quality;
    for (const offset of [0, 3.19]) {
      mixer.resetTools();
      mixer.load = 0;
      body.position.set(PLANT_BAY.x + offset, 0, PLANT_BAY.z + 3.55);
      mixer.update(0.5);
      assert.equal(stream.visible, false);
      mixer.update(0.15);
      assert.ok(stream.visible && stream.geometry === geometry && geometry.attributes.position === p);
      assert.equal(geometry.drawRange.count, steps * 60);
      assert.ok(center(0).distanceTo(plantChute.position) < 1e-6);
      assert.ok(center(steps * 10).distanceTo(mixer.hopperWorld()) < 1e-6);
      const old = p.getX(0);
      mixer.update(0.02);
      assert.notEqual(p.getX(0), old);
      body.position.x += 4;
      mixer.update(0.02);
      assert.equal(stream.visible, false);
      body.position.x -= 4;
      mixer.update(0.65);
      assert.ok(stream.visible);
      mixer.load = 5.98;
      mixer.update(0.01);
      assert.ok(mixer.loading && mixer.load < mixer.capacity, "keep filling the last fraction");
      mixer.update(0.02);
      assert.equal(mixer.load, mixer.capacity);
      assert.equal(stream.visible, false);
      mixer.load = 0;
      mixer.update(0.65);
      assert.ok(stream.visible);
      mixer.resetTools();
      assert.equal(stream.visible, false);
    }
  }
});

test('short mixer pours flush once at the last discharge and reset discards residue', () => {
  const packets = [], noop = () => {};
  let x = 0;
  const mixer = Object.assign(Object.create(Mixer.prototype), {
    game: { dirt: { puff: noop, emit: (...args) => packets.push(args) } },
    drive: {}, drum: { rotation: {} }, drumSpeed: 0, drumAngle: 0,
    baseUpdate: noop, driveWheeled: noop, poseChute: noop, pos: { x: 999, z: 0 }, stream: {},
    _settle: noop, applyTransform: noop, updateWheels: noop, root: { updateMatrixWorld: noop },
    chuteEnd: { matrixWorld: new Matrix4(), getWorldPosition: v => v.set(x, 2, 3) },
    _v: new Vector3(), _v2: new Vector3(), _discharge: { mat: 'concrete' }, _landing: {},
    aimRing: {}, occupied: true, predictLanding(shot) { shot.x = shot.vx = -999; },
    load: 5, heading: Math.PI / 2,
  });
  mixer.resetTools();
  for (const site of [4, 25, 50]) {
    const before = mixer.load;
    x = mixer.speed = site;
    mixer.pour = 0.021;
    mixer.update(1 / 120);
    assert.ok(mixer.pourAcc > 0 && mixer.pourAcc < 0.03);
    if (site === 50) mixer.resetTools();
    x = mixer.speed = 0;
    mixer.update(1 / 60);
    mixer.update(1 / 60);
    assert.equal(mixer.pourAcc, 0);
    if (site === 50) break;
    const packet = packets.at(-1);
    assert.deepEqual(packet.slice(0, 4), [site, 2, 3, site]);
    assert.ok(Math.abs(packet[6] - (before - mixer.load)) < 1e-12);
  }
  assert.equal(packets.length, 2);
});

import { Crane } from '../src/vehicles/crane.js';
import { Hud } from '../src/ui/hud.js';
import { LANGS, setLang, t } from '../src/core/i18n.js';

test('crane panel names the hook height, the touch button keeps its verb', () => {
  try {
    for (const [lang] of LANGS) {
      setLang(lang);
      const part = () => ({ style: {}, classList: { add() {}, remove() {} }, textContent: '', innerHTML: '' });
      const el = { ...part(), querySelector: part };
      const crane = { type: 'crane', hud: () => ({ mode: 'work', util: 0.5, radius: 9, boom: 12, hookH: 4, load: 1, capacity: 5 }) };
      Hud.prototype.updateMachine.call({ game: { active: crane }, machineEl: el, mKey: '', mVals: {} });
      const label = el.innerHTML.match(/<span>([^<]*)<\/span><b id="cr-h">/)[1];
      assert.equal(label, t('Hook height'));
      assert.notEqual(label, t('Hook'));
      if (lang !== 'en') assert.notEqual(label, 'Hook height');
    }
  } finally { setLang('en'); }
});

test('crane cues, missed releases and perfect payout share the slot tolerance', () => {
  try {
    for (const [lang] of LANGS) for (const device of ['keyboard', 'gamepad', 'touch']) {
      setLang(lang);
      const payments = [], hints = [];
      const game = { hint: msg => hints.push(msg), dirt: { impact() {}, goldSparks() {} }, touch: device === 'touch',
        input: { lastDevice: device, keyLabel: () => 'Space' } };
      game.jobs = Object.assign(Object.create(Jobs.prototype), {
        game, perfectRun: 0, stats: { lifted: 0, perfect: 0 }, pay: amount => payments.push(amount), pickupCandidate: () => null,
      });
      const plot = { checkSlot: Plot.prototype.checkSlot, addCollider() {}, place(el) { el.state = 'placed'; } };
      const el = { plot, pos: new Vector3(), slot: { x: 0, y: 0, z: 0, yaw: 0 }, yaw: 0, e: {} };
      const crane = game.active = Object.assign(Object.create(Crane.prototype), {
        game, type: 'crane', mode: 'work', load: el, hang: { x: 0, z: 0 }, wall: { x: 0, z: 0 }, hud: () => ({ slot: plot.checkSlot(el) }),
      });
      const hud = { game, promptEl: { classList: { remove() {}, toggle() {} } } };
      for (const y of [0.46, -0.46]) {
        el.pos.y = y;
        const cue = y > 0 ? t('Lower the load') : t('Raise the load');
        Hud.prototype.updatePrompt.call(hud);
        assert.equal(hud._prompt, cue);
        crane.toggleHook();
        assert.equal(crane.load, el);
        assert.equal(hints.pop(), cue);
        crane.resting = true;
        crane.toggleHook();
        assert.equal(hints.pop(), cue);
        assert.equal(el.state, 'free');
        crane.load = el;
        crane.resting = false;
      }
      el.pos.y = 0.44;
      Hud.prototype.updatePrompt.call(hud);
      assert.ok(hud._prompt.includes(game.touch ? t('Tap RELEASE - it fits!') : device === 'gamepad' ? 'data-pad="0"' : 'Space'));
      crane.toggleHook();
      assert.equal(el.state, 'placed');
      assert.equal(crane.load, null);
      assert.deepEqual(payments, [500]);
      assert.equal(game.jobs.stats.perfect, 1);
    }
  } finally { setLang('en'); }
});

test('crawler impressions follow ground travel, skip asphalt and lose support after excavation', () => {
  const terrain = flat(), scene = new Object3D();
  terrain.generate((x, z, o) => {
    o.hard = z >= 3 && z <= 5 ? 1 : 0;
    o.mat = o.hard ? MAT.BASE : MAT.DIRT;
  });
  const marks = new TrackMarks(scene, terrain);
  assert.equal(scene.children.length, 1);
  assert.ok(marks.mesh.isInstancedMesh && !Array.isArray(marks.mesh.material));
  const v = new Vehicle({ scene, world: { terrain } }, { type: 'excavator' });
  v.resolveCollisions = () => false;
  function drive(seconds, speed, turn = 0) {
    for (let i = 0; i < seconds * 60; i++) {
      v.driveTracked(1 / 60, speed, turn, 1.7, 0.55);
      marks.update(1 / 60, v);
    }
    return marks.mesh.count;
  }
  marks.setQuality('high');
  const forward = drive(5, 1);
  assert.ok(forward > 40);
  for (let i = 0; i < forward; i++) {
    const { x, z } = new Vector3().setFromMatrixPosition(marks.pool[i].matrix);
    assert.equal(x, i % 2 ? -1.15 : 1.15);
    assert.ok(z < 2.75 || z > 5.25);
  }
  terrain.carveSpheres([{ x: 1.15, y: 0, z: 1, r: 0.8 }], 10);
  marks.update(0, v);
  const cut = marks.mesh.count;
  assert.ok(cut < forward && cut > forward / 2);
  assert.ok(drive(3, -1) > cut);
  drive(1, 0);
  v.pos.z = -5; // pivot on intact dirt away from the crossing
  marks.clear();
  assert.equal(marks.mesh.count, 0);
  const pivot = drive(3, 0, 1);
  assert.ok(pivot >= 14);
  assert.ok(Math.abs(marks.pool[0].matrix.elements[14] - marks.pool[1].matrix.elements[14]) > 0.3);
  marks.clear();
  marks.setQuality('medium');
  assert.ok(drive(3, 0, 1) < pivot);
  marks.update(18, v);
  assert.ok(marks.colors.getW(0) < 0.42);
  const game = { settings: { quality: 'medium' }, fpsAcc: 0, fpsN: 0, lowFpsTime: 0,
    applyQuality: q => marks.setQuality(q), stepDown: Game.prototype.lowerTo };
  for (let i = 0; i < 140; i++) Game.prototype.trackFps.call(game, 0.05);
  assert.equal(game.settings.quality, 'low');
  assert.equal(drive(1, 1), 0);
  assert.equal(marks.mesh.visible, false);
});

test('manual swing prediction matches soil catches on every bed edge without gameplay effects', () => {
  for (const fps of [30, 60]) for (const initial of [0, 5]) {
    const steps = 60 / fps, dt = 1 / fps / steps;
    for (const [axis, edge, sign] of [['x', -1.59, -1], ['x', 1.59, 1], ['z', -0.15, -1], ['z', 5.45, 1]]) {
      // Moving outward from 52 cm inside clears an empty bed but strikes the raised heap.
      for (const [speed, inset, expected] of [[0, .01, true], [0, -.01, false],
        [6, .7, true], [6, .4, false], [6, .52, initial > 0]]) {
        let volume = initial, sounds = 0, rewards = 0;
        const game = { time: 0, world: { terrain: { heightAt: () => -1 } },
          settings: { quality: 'high' }, audio: { play() { sounds++; } }, onScoop() { rewards++; } };
        const truck = Object.assign(Object.create(DumpTruck.prototype), {
          game, nextImpact: 0, pos: new Vector3(), bed: { matrixWorld: new Matrix4() }, capacity: 10,
          bedDim: { W: 2.38, L: 5.35, floor: .12 }, _lp: new Vector3(), _inv: new Matrix4(),
          heap: { mesh: { scale: { z: 1 } }, nx: 1, nz: 1, cell: 1, h: [initial ? .6 : 0],
            volume: () => volume, addAt(x, z, v) { volume += v; } },
        });
        const dirt = game.dirt = Object.assign(Object.create(DirtSystem.prototype), {
          game, packets: [{ off: new Float32Array(35) }], packetCount: 0, dustCount: 0,
          paper: { visible: false }, puff() {}, _catch: p => truck.catchPacket(p), _land() {},
        });
        const teeth = new Vector3(0, 2.44, 2.6);
        teeth[axis] = edge - sign * inset;
        const ex = Object.assign(Object.create(Excavator.prototype), {
          game, fill: .5, fillMat: MAT.DIRT, spillAcc: 0, spillRate: 0,
          mouth: new Vector3(0, 1, 0), lastTeeth: teeth.clone(),
          _teeth: () => teeth, dropPoint: out => out.copy(teeth),
        });
        ex.lastTeeth[axis] -= sign * speed * dt;
        ex._spill(dt, 0);
        ex.lastTeeth.copy(teeth);
        const predicted = ex.predictsCatch(truck);
        assert.deepEqual([volume, sounds, rewards, ex.fill, dirt.packetCount], [initial, 0, 0, .5, 0]);

        // Also compare the exact open-mouth launch before advancing its live packet.
        ex.lastTeeth[axis] -= sign * speed * dt;
        ex.mouth.y = -1;
        ex._spill(dt, 0);
        ex.lastTeeth.copy(teeth);
        assert.equal(dirt.packetCount, 1);
        assert.equal(ex.predictsCatch(truck), predicted);
        assert.deepEqual([volume, sounds, rewards, dirt.packetCount], [initial, 1, 0, 1]);
        for (let frame = 0; frame < fps && dirt.packetCount; frame++) {
          for (let i = 0; i < steps; i++) dirt.update(dt);
        }
        const label = JSON.stringify({ fps, initial, edge, speed, inset });
        assert.equal(volume > initial, expected, label);
        assert.equal(predicted, volume > initial, label);
      }
    }
  }
});

test('pour recovery keeps the slab and routes controls and guide through mixer and plant', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    for (const dev of ['kb', 'pad', 'touch']) {
      const mixer = { type: 'mixer', pos: { x: 7, z: 8 }, capacity: 6, load: 1 };
      const plot = { state: 'pour', poured: 0.4, pourTarget: 4, def: { x: 1, z: 2 } };
      const game = { playTime: 10, mixer, active: mixer, scene: { add() {} }, touch: dev === 'touch',
        world: { terrain: { heightAt: () => 0 } },
        input: { keyLabel: k => k, lastDevice: { kb: 'keyboard', pad: 'gamepad', touch: 'touch' }[dev] } };
      game.jobs = { game, plot, payMultiplier: () => 1, waypoint: Jobs.prototype.waypoint };
      const tut = game.tutorial = new Tutorial(game);
      tut.steps = tut.steps.filter(s => ['mixer', 'plant', 'pour'].includes(s.id));
      tut.el = { classList, querySelectorAll: () => [] };
      const nodes = {};
      tut.q = selector => nodes[selector] ||= { style: {} };
      tut.sync.scan = () => {};
      const check = (id, dest, width) => {
        tut.tick();
        assert.equal(tut.cur.id, tut.done.has('plant') ? 'pour' : 'plant');
        assert.equal(tut.prompt.id, id);
        assert.equal(nodes['.tut-g'].innerHTML, tut.prompt[dev]());
        assert.equal(nodes['.tut-te'].innerHTML, tut.prompt.text[dev]);
        const { x, z } = Guide.prototype.target.call({ game });
        assert.deepEqual([x, z], [dest.x, dest.z]);
        if (game.active === mixer) {
          const waypoint = game.jobs.waypoint();
          assert.deepEqual([waypoint.x, waypoint.z], [dest.x, dest.z]);
        }
        if (width) assert.equal(nodes['.tut-pr i'].style.width, width);
      };
      check('pour', plot.def, '10%');
      mixer.load = 0.49;
      check('plant', PLANT_BAY, '14%');
      mixer.load = 0;
      game.active = {};
      check('mixer', mixer.pos);
      game.active = mixer;
      check('plant', PLANT_BAY, '0%');
      mixer.loading = true;
      mixer.load = 3;
      check('plant', PLANT_BAY, '83%');
      mixer.load = 6;
      check('pour', plot.def, '10%');
      mixer.loading = false;
      mixer.load = 0.5;
      check('pour', plot.def, '10%');
      mixer.capacity = 8;
      plot.poured = 0;
      plot.pourTarget = 6;
      for (const departure of [6, 3]) {
        tut.done.delete('plant');
        mixer.loading = true;
        mixer.load = 3;
        check('plant', PLANT_BAY, '50%');
        mixer.load = departure;
        mixer.loading = departure === 6;
        check('pour', plot.def, '0%');
      }
      plot.pourTarget = 11;
      mixer.loading = true;
      mixer.load = 7.8;
      check('plant', PLANT_BAY, '98%');
      mixer.load = 8;
      check('pour', plot.def);
      plot.poured = 8;
      mixer.load = 1.5;
      check('plant', PLANT_BAY, '50%');
      mixer.load = 3;
      check('pour', plot.def);
      plot.poured = 10.8;
      mixer.loading = false;
      mixer.load = 0.3;
      check('pour', plot.def);
      plot.poured = plot.pourTarget;
      plot.state = 'cure';
      tut.tick();
      assert.ok(tut.done.has('pour'));
    }
  } finally { globalThis.document = previous; }
});

test('handover previews the closest daily goal without awarding it', () => {
  const list = [{ id: 'earn', target: 8000 }, { id: 'dig', target: 10 }, { id: 'lift', target: 6 }]
    .map(j => ({ ...j, base: 0, done: false }));
  const meta = { jobs: { list }, mult: 2, rentPerHour: () => 0,
    statNow: key => ({ earned: 4000, dug: 7.5, lifted: 1 })[key],
    jobInfo: Meta.prototype.jobInfo, allBonus: Meta.prototype.allBonus, nearestMedal: () => null,
    weekAhead: () => ({ done: 4, step: { need: 6, cash: 900 } }) };
  const menu = Object.assign(Object.create(Menus.prototype), {
    game: { meta, jobs: { plot: { def: { name: "House" } } } }, houseCard: () => '', dailyStrip: () => '',
  });
  assert.match(menu.resultMeta(), /7\.5 m³ \/ 10 m³/);
  assert.match(menu.resultMeta(), /Weekly goal: 6 jobs <b>\$900<\/b> · 4 \/ 6/);
  assert.doesNotMatch(menu.resultMeta(), /All three done/);
  list[0].done = list[2].done = true;
  const before = JSON.stringify(meta), html = menu.resultMeta();
  assert.ok(html.includes('+' + formatMoney(4000)));
  assert.ok(html.includes('+' + formatMoney(6000)));
  assert.equal(menu.resultMeta(), html);
  assert.equal(JSON.stringify(meta), before);
  menu.game.jobs.plot = null;
  assert.doesNotMatch(menu.resultMeta(), /res-job/);
  menu.game.jobs.plot = { def: { name: "House" } };
  list[1].done = true;
  assert.doesNotMatch(menu.resultMeta(), /res-job/);
});

test('first assisted scoop waits for receipt on every device and demo', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    for (const demo of [false, true]) for (const dev of ['kb', 'pad', 'touch']) {
      let load = 0, paid = 0;
      const ex = { mode: 'dig', controlScheme: 'assist', capacity: 1, fill: 0 };
      const game = { active: ex, mixer: {}, excavator: ex, scene: { add() {} }, touch: dev === 'touch',
        input: { keyLabel: k => k, lastDevice: { kb: 'keyboard', pad: 'gamepad', touch: 'touch' }[dev] },
        truck: { pos: { x: 0, z: 0 }, canTip: () => false, load: () => load, toWorld: () => ({ x: 8, z: 0 }), y: 0 } };
      game.jobs = { starterPay: Jobs.prototype.starterPay, payStarters: Jobs.prototype.payStarters, game, starters: [],
        plot: { state: 'dig', def: { x: 2, z: 0 } }, payMultiplier: () => 1,
        loadTarget: () => 8, pay: amount => { paid += amount; } };
      ex.game = game;
      ex.assist = new DigAssist(ex);
      ex.assist.room = () => 8;
      ex.assist.pickDigSpot = () => ({});
      const tut = new Tutorial(game);
      tut.steps = tut.steps.filter(s => ['auto', 'fillauto', 'fill', 'totruck', 'haul'].includes(s.id));
      tut.el = { classList, querySelectorAll: () => [] };
      const nodes = {};
      tut.q = selector => nodes[selector] ||= { style: {} };
      tut.sync.scan = () => {};
      tut.tick();
      const hint = () => [nodes['.tut-te'].innerHTML, nodes['.tut-g'].innerHTML];
      const idle = hint();
      game.active = game.truck;
      tut.tick();
      assert.match(hint()[1], { kb: /Digit1/, pad: /pb-Y/, touch: /Excavator/ }[dev]);
      assert.equal(tut.wants('action'), false);
      assert.ok(tut.awaits('fillauto'));
      game.active = ex;
      tut.tick();
      assert.deepEqual(hint(), idle);
      ex.assist.start();
      tut.tick();
      ex.assist.cancel();
      tut.tick();
      assert.deepEqual(hint(), idle);
      assert.ok(tut.wants('action'));
      if (demo) tut.updateNudge(10);
      else ex.assist.drive(0.016, true, true, 0, game.touch);
      assert.equal(ex.assist.state, 'aim');
      for (const [state, label, width] of [
        ['aim', /Digging/, '20%'], ['cut', /Digging/, '20%'], ['scoop', /Digging/, '20%'],
        ['lift', /Lifting/, '50%'], ['swing', /Swinging/, '75%'], ['dump', /Dumping/, '90%'],
      ]) {
        ex.assist.state = state;
        if (state === 'lift') ex.fill = 1;
        tut.tick();
        assert.match(hint()[0], label);
        assert.match(hint()[1], new RegExp(`tg-scoop ${{ aim: 'cut', scoop: 'cut' }[state] || state}"`));
        assert.equal(tut.wants('action'), false);
        assert.equal(nodes['.tut-pr i'].style.width, width);
        assert.ok(!tut.done.has('auto'));
      }
      load = 0.3;
      game.jobs.payStarters(true);
      tut.tick();
      assert.equal(paid, 0);
      assert.ok(!tut.done.has('auto'));
      assert.equal(nodes['.tut-pay'].textContent, '+$250');
      load = 0.31;
      game.jobs.payStarters(true);
      tut.tick();
      assert.equal(nodes['.tut-pay'].textContent, '');
      assert.equal(nodes['.tut-pr i'].style.width, '100%');
      tut.okTimer = 0;
      tut.tick();
      game.jobs.payStarters();
      assert.equal(tut.cur.id, 'fillauto');
      assert.equal(paid, 250);
    }
  } finally { globalThis.document = previous; }
});

for (const controlScheme of ['assist', 'manual']) test(controlScheme + ' fill recovers across devices and allows partial hauling', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    for (const dev of ['kb', 'pad', 'touch']) {
      let load = 2, paid = 0;
      const ex = { mode: 'dig', controlScheme };
      const game = { active: ex, mixer: {}, excavator: ex, scene: { add() {} }, touch: dev === 'touch',
        input: { keyLabel: Input.prototype.keyLabel, learnedLabels: new Map(), lastDevice: { kb: 'keyboard', pad: 'gamepad', touch: 'touch' }[dev] },
        truck: { capacity: 10, pos: { x: 0, z: 0 }, canTip: () => false, load: () => load, toWorld: () => ({ x: 8, z: 0 }), y: 0 } };
      game.jobs = { inSpoilYard: Jobs.prototype.inSpoilYard, starterPay: Jobs.prototype.starterPay, payStarters: Jobs.prototype.payStarters, game, starters: [],
        plot: { state: 'dig', def: { x: 2, z: 0 }, spoil: 0, spoilTarget: 8.2 }, payMultiplier: () => 1, spoilNeeded: Jobs.prototype.spoilNeeded, soilForYard: v => v >= 8,
        loadTarget: () => 8, pay: amount => { paid += amount; } };
      const tut = new Tutorial(game);
      tut.steps = tut.steps.filter(s => ['auto', 'fillauto', 'fill', 'totruck', 'haul'].includes(s.id));
      tut.el = { classList, querySelectorAll: () => [] };
      const nodes = {};
      tut.q = selector => nodes[selector] ||= { style: {} };
      tut.sync.scan = () => {};
      game.jobs.payStarters();
      const step = controlScheme === 'assist' ? 'fillauto' : 'fill';
      const instruction = controlScheme === 'assist' ? /Hold/ : /Dig, swing, dump/;
      const check = pattern => {
        tut.tick();
        assert.equal(tut.cur.id, step);
        assert.match(nodes['.tut-te'].innerHTML, pattern);
        assert.equal(nodes['.tut-pr i'].style.width, '25%');
        assert.match(nodes['.tut-pay'].textContent, /250/);
        assert.equal(paid, 250);
      };
      check(instruction);
      if (controlScheme === 'assist') {
        ex.assist = { auto: true };
        check({ kb: /Click or press.*Space.*after this scoop/, pad: instruction, touch: /Lift your thumb.*STOP.*after this scoop/ }[dev]);
        ex.assist.auto = false;
        check(instruction);
      }
      ex.mode = 'drive';
      check({ kb: /Tab/, pad: />X</, touch: /DIG/ }[dev]);
      game.active = game.mixer;
      check({ kb: />1</, pad: />Y</, touch: /button at the bottom/ }[dev]);
      assert.match(nodes['.tut-g'].innerHTML, { kb: /Digit1/, pad: /pb-Y/, touch: /Excavator/ }[dev]);
      assert.equal(tut.wants('action'), false);
      game.active = ex;
      ex.mode = 'dig';
      check(instruction);
      game.active = game.truck;
      check({ kb: /2<\/b> of 8\.2 m³ loaded.*>1</, pad: /2<\/b> of 8\.2 m³ loaded.*>Y</, touch: /2<\/b> of 8\.2 m³ loaded.*Excavator/ }[dev]);
      assert.match(nodes['.tut-g'].innerHTML, { kb: /Digit1/, pad: /pb-Y/, touch: /Excavator/ }[dev]);
      assert.ok(!tut.done.has('totruck'));
      game.truck.pos.x = 25;
      tut.tick();
      assert.ok(tut.done.has(step));
      tut.okTimer = 0;
      tut.tick();
      assert.equal(tut.cur.id, 'haul');
      game.jobs.payStarters();
      assert.equal(paid, 250);
      load = 8;
      game.jobs.payStarters();
      game.jobs.payStarters();
      assert.equal(paid, 500);
    }
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

test('crane training follows incoming and active pieces through pickup and rehook', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    for (const [lang] of LANGS) for (const device of ['keyboard', 'touch', 'gamepad']) {
      setLang(lang);
      for (const [state, title, hook] of [
        ['walls', 'Set the wall panels', 'Hook a wall panel'],
        ['floor', 'Set the floor slabs', 'Hook a floor slab'],
        ['roof', 'Set the roof', 'Hook a roof section'],
        ['roof', 'Set the roof slabs', 'Hook a roof slab'],
      ]) {
        const piece = { yaw: 0, pos: { x: 8, y: 0, z: 0 }, slot: { x: 2, y: 4, z: 0 },
          built: { lift: { x: 0, y: 1, z: 0 } } };
        const crane = { type: 'crane', mode: 'drive', speed: 0, pos: { x: 40, z: 0 }, hook: { x: 0, z: 0 } };
        const plot = { state: state === 'floor' ? 'delivery' : state, def: { x: 0, z: 0 },
          phases: [{ title: 'Set the wall panels' }, { title }, { title: 'Set the upper walls' }],
          phaseIndex: state === 'floor' ? 0 : 1, pendingPhase: 1, activeElements: () => [piece] };
        const game = { crane, active: crane, playTime: 10, scene: { add() {} }, touch: device === 'touch',
          input: { keyLabel: k => k, lastDevice: device } };
        game.jobs = { game, plot, stats: { lifted: 4 }, money: 0, payMultiplier: () => 1,
          parkingSpot: () => null, waypoint: Jobs.prototype.waypoint };
        const tut = new Tutorial(game);
        if (state !== 'walls') tut.restart();
        tut.steps = tut.steps.filter(s => s.ph === 4 || s.id === 'wait');
        tut.el = { classList, querySelectorAll: () => [] };
        const nodes = {};
        tut.q = selector => nodes[selector] ||= { style: {} };
        tut.sync.scan = () => {};
        const check = (id, label, x) => {
          tut.okTimer = 0;
          tut.tick();
          if (tut.okTimer > 0) { tut.okTimer = 0; tut.tick(); }
          assert.equal(tut.prompt.id, id);
          if (label) assert.equal(nodes['.tut-ti'].textContent, t(label));
          if (x != null) assert.equal(tut.prompt.target().x, x);
        };
        check('park');
        assert.ok(nodes['.tut-te'].innerHTML.includes(t(title)));
        crane.pos.x = 5;
        check('setup');
        Object.assign(crane, { mode: 'work', outrig: 1 });
        if (state === 'floor') {
          check('hook', hook);
          assert.ok(nodes['.tut-te'].innerHTML.includes(t('The supplier is bringing the floor slabs.')));
          Object.assign(plot, { state, phaseIndex: 1, pendingPhase: 2 });
        }
        check('hook', hook, 8);
        crane.load = piece;
        check('place', title, 2);
        crane.load = null;
        piece.pos.x = 6;
        check('hook', hook, 6);
        crane.load = piece;
        check('place', title, 2);
        crane.load = null;
        game.jobs.stats.lifted++;
        tut.tick();
        tut.okTimer = 0;
        tut.tick();
        assert.ok(tut.finished);
        assert.equal(game.jobs.money, state === 'walls' ? 500 : 0);
      }
    }
  } finally {
    setLang('en');
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

test('first placement survives switching machines and resetting the crane', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    for (const dev of ['kb', 'pad', 'touch']) {
      const crane = { mode: 'work', outrig: 1, load: {}, speed: 0, pos: { x: 0, z: 0 } };
      const game = { crane, active: crane, excavator: {}, playTime: 10, scene: { add() {} },
        touch: dev === 'touch', input: { keyLabel: k => k, lastDevice: { kb: 'keyboard', pad: 'gamepad', touch: 'touch' }[dev] },
        jobs: { plot: { state: 'walls', def: { x: 0, z: 0 } }, stats: { lifted: 3 }, money: 0, payMultiplier: () => 1, parkingSpot: () => null } };
      const tut = new Tutorial(game);
      tut.fresh = true;
      tut.steps = tut.steps.filter(s => s.ph === 4);
      tut.el = { classList, querySelectorAll: () => [] };
      const nodes = {};
      tut.q = selector => nodes[selector] ||= { style: {} };
      tut.sync.scan = () => {};
      const check = (id, button) => {
        tut.tick();
        assert.equal(tut.cur.id, 'place');
        assert.equal(tut.mem.n, 3);
        assert.equal(tut.prompt.id, id);
        assert.equal(tut.wants('mode'), button === 'mode');
        assert.equal(tut.wants('action'), button === 'action');
      };
      check('place', 'action');
      game.active = game.excavator;
      check('crane');
      game.active = crane;
      check('place', 'action');
      Object.assign(crane, { mode: 'drive', outrig: 0, load: null });
      crane.pos.x = 40;
      check('park');
      crane.pos.x = 5;
      check('setup', 'mode');
      crane.mode = 'work';
      check('setup');
      assert.match(nodes['.tut-te'].innerHTML, /Setting up outriggers/);
      crane.outrig = 1;
      check('hook', 'action');
      crane.load = {};
      check('place', 'action');
      crane.load = null;
      game.jobs.stats.lifted++;
      tut.tick();
      assert.ok(tut.done.has('place'));
      for (let i = 0; i < 2; i++) {
        tut.okTimer = 0;
        tut.tick();
        assert.ok(tut.finished);
        assert.equal(game.jobs.money, 500);
      }
    }
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

test('manual dump retries keep course progress and first bucket pay across devices', () => {
  const previous = globalThis.document;
  const classList = { add() {}, remove() {}, toggle() {} };
  globalThis.document = { body: { classList } };
  try {
    for (const dev of ['kb', 'pad', 'touch']) {
      let aligned = true, load = 0, paid = 0;
      const ex = { mode: 'dig', capacity: 1, fill: 1, predictsCatch: () => aligned };
      const game = { active: ex, excavator: ex, scene: { add() {} }, touch: dev === 'touch',
        input: { keyLabel: k => k, lastDevice: { kb: 'keyboard', pad: 'gamepad', touch: 'touch' }[dev] },
        truck: { load: () => load, toWorld: () => ({ x: 8, z: 0 }), y: 0 } };
      game.jobs = { starterPay: Jobs.prototype.starterPay, payStarters: Jobs.prototype.payStarters, game, starters: [],
        plot: { state: 'dig', def: { x: 2, z: 0 } }, payMultiplier: () => 1,
        loadTarget: () => 8, pay: amount => { paid += amount; } };
      const tut = new Tutorial(game);
      tut.steps = tut.steps.filter(s => ['scoop', 'swing', 'dump'].includes(s.id));
      tut.el = { classList, querySelectorAll: () => [] };
      const nodes = {};
      tut.q = selector => nodes[selector] ||= { style: {} };
      tut.sync.scan = () => {};
      const check = id => {
        tut.tick();
        const prompt = tut.steps.find(s => s.id === id);
        assert.equal(tut.cur.id, 'dump');
        assert.equal(tut.prompt.target().x, id === 'scoop' ? 2 : 8);
        assert.equal(nodes['.tut-te'].innerHTML, prompt.text[dev]);
        assert.equal(nodes['.tut-g'].innerHTML, prompt[dev]());
        assert.equal(nodes['.tut-n'].textContent, '1 / 1'); // scooped and over the truck before the first card
        assert.match(nodes['.tut-pay'].textContent, /250/);
      };
      check('dump');
      const baseline = tut.mem;
      aligned = false;
      check('swing');
      ex.fill = 0;
      game.jobs.payStarters();
      check('scoop');
      ex.fill = .3;
      check('scoop');
      ex.fill = 1;
      check('swing');
      aligned = true;
      check('dump');
      assert.equal(tut.mem, baseline);
      assert.equal(paid, 0);
      load = 1;
      ex.fill = 0;
      game.jobs.payStarters();
      game.jobs.payStarters();
      tut.tick();
      assert.ok(tut.done.has('dump'));
      assert.equal(paid, 250);
    }
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

test('raised truck discharge groups ground impacts and respects Low dust capacity', () => {
  for (const fps of [30, 60]) {
    const hits = [], bursts = [], deposits = [];
    const game = { time: 0, settings: { quality: 'low' },
      world: { terrain: { heightAt: () => 1, deposit(x, z) { deposits.push({ x, y: 1, z }); } } },
      audio: { play(key, { pos }) {
        assert.equal(key, 'dirtThud');
        assert.deepEqual(pos, deposits.at(-1));
        assert.ok(pos.z < -0.5);
        if (hits.length) assert.ok(game.time - hits.at(-1) >= .3 - 1e-9);
        hits.push(game.time);
      } },
    };
    const truck = Object.assign(Object.create(DumpTruck.prototype), {
      game, type: 'truck', tip: .8, speed: 0, heading: 0, outRate: 0, nextGroundImpact: 0,
      bedDim: { W: 2.25 }, bed: { matrixWorld: new Matrix4().makeTranslation(0, 4, 0) },
      _lp: new Vector3(), heap: { mat: MAT.SAND, tip() {} },
    });
    truck.initOutflow();
    truck.flowOut.push({ x: -.7, vol: .04 }, { x: .7, vol: .04 });
    const dirt = game.dirt = Object.assign(Object.create(DirtSystem.prototype), {
      game, paper: {}, packetCount: 350, dustCount: 0, _catch: () => false,
      packets: Array.from({ length: 351 }, () => ({ off: new Float32Array(35) })),
      dustList: Array.from({ length: 160 }, () => ({ life: 0, max: 5, vx: 0, vy: 0, vz: 0 })),
      puff(x, y, z, n, size, color) {
        assert.deepEqual({ x, y, z }, deposits.at(-1));
        assert.deepEqual(color, dustColor(MAT.SAND));
        bursts.push(game.time);
        DirtSystem.prototype.puff.call(this, x, y, z, n, size, color);
      },
    });
    const dt = 1 / fps;
    truck.updateOutflow(dt); // overflow deposits silently
    assert.equal(deposits.length, 2);
    deposits.length = dirt.packetCount = 0;
    dirt._catch = () => true;
    truck.updateOutflow(dt);
    dirt.update(dt);
    assert.deepEqual([hits.length, bursts.length, deposits.length, dirt.packetCount], [0, 0, 0, 0]);
    dirt._catch = () => false;
    for (let i = 0; i < fps * 3; i++) {
      game.time = i * dt;
      truck.updateOutflow(dt);
      if (!deposits.length) dirt.dustCount = 159;
      dirt.update(dt);
      if (!deposits.length) assert.equal(hits.length, 0);
      else if (deposits.length === 2) assert.equal(dirt.dustCount, 160);
    }
    assert.ok(hits.length >= 7 && truck.outRate > 0);
    assert.deepEqual(bursts, hits);
  }
});

test('curing reload resumes HUD and pays once without replaying stageDone', () => {
  const events = [];
  const game = { dirt: { receivers: new Set() }, audio: { play: name => events.push(name) } };
  function boot(save) {
    const plot = Object.assign(Object.create(Plot.prototype), {
      game, def: { name: 'Test' }, elements: [], spoil: 0, poured: 1, pourTarget: 1,
      startPour() { this.state = 'pour'; game.dirt.receivers.add(this); },
      updatePour() {}, finishSlab() {},
    });
    const jobs = Object.assign(Object.create(Jobs.prototype), {
      game, plots: [plot], stats: {}, current: 0,
      pay(amount) { events.push(amount); },
      requestDelivery(p, phase) { events.push(['delivery', phase]); p.state = 'delivery'; },
    });
    plot.startPour();
    if (save) jobs.restore(save);
    return jobs;
  }
  const original = boot();
  original.update(0);
  original.update(1.5);
  const save = JSON.parse(JSON.stringify(original.serialize()));
  assert.deepEqual(events, ['stageDone']);
  for (const legacy of [false, true]) {
    events.length = 0;
    if (legacy) delete save.plots[0].cureTimer;
    const jobs = boot(save);
    assert.equal(jobs.objectives().items[0].progress, legacy ? 0 : .6);
    assert.equal(game.dirt.receivers.has(jobs.plot), false);
    assert.equal(jobs.plot.catchPacket({ mat: 'concrete' }), false);
    for (let i = 0; i < (legacy ? 149 : 59); i++) jobs.update(1 / 60);
    assert.deepEqual(events, []);
    jobs.update(1 / 60);
    jobs.update(1 / 60);
    assert.deepEqual(events, [1800, ['delivery', 0]]);
    for (let i = 0; i < 180; i++) jobs.update(1 / 60);
    assert.equal(events.length, 2);
  }
});

test('bucket and chute reload with airborne packets, flush once and earn one slab payout', () => {
  let json;
  function boot(data) {
    const game = { time: 0, world: { terrain: { heightAt: () => 0, serialize: () => '' } },
      sdk: { getItem: () => json, setItem(k, v) { json = v; return true; } } };
    const truck = game.truck = Object.assign(Object.create(DumpTruck.prototype), {
      game, type: 'truck', pos: new Vector3(), heading: 0, tip: 0, capacity: 10, place() {},
      bed: { matrixWorld: new Matrix4() }, bedDim: { W: 2, L: 5, floor: .25 },
      _lp: new Vector3(), _inv: new Matrix4(), heap: new Heap(9, 21, .25, null),
    });
    truck.heap.mesh = new Object3D();
    truck.initOutflow();
    truck.restore(data?.machines.truck);
    game.vehicles = [game.active = truck];
    game.excavator = Object.assign(Object.create(Excavator.prototype), {
      game, fill: 0, mouth: new Vector3(0, 1, 0), spillRate: 0,
    });
    game.mixer = Object.assign(Object.create(Mixer.prototype), { game, _discharge: { mat: 'concrete' } });
    const plot = Object.assign(Object.create(Plot.prototype), {
      game, def: { x: 10, z: 0 }, pit: { hx: 4, hz: 3 }, floorY: 0, slabTop: 1,
      state: 'pour', poured: .943, pourTarget: 1, elements: [], spoil: 0,
      startPour() {}, updatePour() {}, startCure() { this.state = 'cure'; this.cureTimer = 0; },
      finishSlab() {},
    });
    const jobs = game.jobs = Object.assign(Object.create(Jobs.prototype), {
      game, plots: [plot], stats: { poured: 0 },
      requestDelivery() { plot.state = 'delivery'; },
      fastForward(p, ps) { p.state = ps.st; },
    });
    jobs.restore(data?.jobs ?? { money: 10 });
    game.onPoured = (p, v) => jobs.onPoured(p, v);
    game.dirt = Object.assign(Object.create(DirtSystem.prototype), {
      game, paper: {}, packets: Array.from({ length: 8 }, () => ({ off: new Float32Array(35) })),
      packetCount: 0, dustCount: 0, puff() {},
      _catch: p => (p.source !== truck && truck.catchPacket(p)) || plot.catchPacket(p),
    });
    game.save = new SaveSystem(game);
    game.save.restoreTruckSoil(data?.truckSoil);
    return game;
  }
  function settle(g) {
    g.excavator._spill(1 / 60, 0);
    if (g.mixer.pourAcc) g.mixer.flushPour();
    for (let i = 0; i < 240; i++) {
      g.dirt.update(1 / 60);
      g.jobs.update(1 / 60);
    }
    assert.equal(g.save.truckSoil(), undefined);
    return [g.truck.load(), g.jobs.plot.poured, g.jobs.stats.poured, g.jobs.money, g.jobs.earned];
  }
  const g = boot();
  g.truck.heap.addAt(0, 0, .073);
  Object.assign(g.excavator, { spillAcc: .017, spillPoint: new Vector3(0, 3, 2),
    spillVx: .2, spillVz: .3, spillMat: MAT.SAND });
  g.mixer.pourAcc = .018;
  Object.assign(g.mixer._discharge, { x: 10, y: 3, z: 0, vx: .1, vy: -.5, vz: -1, age: 0 });
  g.dirt.emit(0, 3, 2, .2, -.3, .3, .04, MAT.SAND, g.excavator);
  g.dirt.emit(10, 3, 0, .1, -.5, -1, .04, 'concrete', g.mixer);
  g.dirt.update(.075);
  g.save.write();
  const resumed = boot(g.save.load());
  assert.deepEqual(resumed.save.truckSoil(), g.save.truckSoil());
  const expected = settle(g);
  assert.ok(Math.abs(expected[0] - .13) < .001 && Math.abs(expected[1] - 1.001) < .001);
  assert.ok(expected[4] > 0);
  assert.deepEqual(settle(resumed), expected);
  resumed.save.write();
  assert.deepEqual(settle(boot(resumed.save.load())), expected);
});

test('crane reload reconnects one rebuilt load, skips pickup and scores once', () => {
  const payments = [];
  function boot(saved, state = 'laydown') {
    const game = { dirt: { impact() {}, goldSparks() {} } };
    const el = { state, pos: new Vector3(), obj: new Object3D(), ghost: new Object3D(),
      slot: { x: 0, y: 0, z: 0, yaw: 0 }, yaw: 0, e: {}, built: { lift: new Vector3() }, collider: true };
    const plot = { id: 'lot', phaseIndex: 0, state: 'walls', elements: [el],
      phases: [{ id: 'walls', elements: [el.e] }], checkSlot: Plot.prototype.checkSlot,
      removeCollider(o) { o.collider = false; }, place(o) { o.state = 'placed'; } };
    game.jobs = Object.assign(Object.create(Jobs.prototype), {
      game, plots: [plot], current: 0, perfectRun: 0, stats: { lifted: 0, perfect: 0 },
      pay: amount => payments.push(amount), onHook: () => assert.fail('pickup replayed'),
    });
    const crane = Object.assign(Object.create(Crane.prototype), {
      game, mode: 'work', pos: new Vector3(), heading: 0, root: new Object3D(),
      hook: new Vector3(), hookVel: new Vector3(), load: null, hang: { x: 0, z: 0 }, wall: { x: 0, z: 0 }, ropeLen: 5,
      slew: 0, luff: 1, ext: 2, place() {}, applyBoom() {}, tipWorld: () => new Vector3(0, 7, 0),
    });
    if (saved) crane.restore(saved);
    return { crane, plot, el };
  }
  const { crane, plot, el } = boot();
  Object.assign(crane, { load: el, loadYawVel: .3, rigging: 1.5 });
  el.plot = plot;
  el.pos.set(2, 1, 0);
  el.yaw = .7;
  crane.hook.set(2, 3, 0);
  crane.hookVel.set(-1, .2, .4);
  const saved = JSON.parse(JSON.stringify(crane.serialize()));
  const swing = boot(saved);
  assert.equal(swing.crane.load, swing.el);
  assert.equal(swing.el.collider, false);
  assert.deepEqual(swing.el.obj.position, el.pos);
  assert.deepEqual(swing.crane.serialize().lift.velocity, saved.lift.velocity);
  assert.equal(swing.crane.slotCheck.ok, false);
  for (const patch of [{ plot: 'old' }, { phase: 1 }, { index: 5 }, { pos: null }]) {
    const stale = boot({ ...saved, lift: { ...saved.lift, ...patch } });
    assert.equal(stale.crane.load, null);
    assert.equal(stale.el.collider, true);
  }
  assert.equal(boot(saved, 'placed').crane.load, null);
  el.pos.set(0, .1, 0);
  el.yaw = 0;
  crane.hook.set(0, 2.1, 0);
  const fit = boot(JSON.parse(JSON.stringify(crane.serialize())));
  assert.equal(fit.crane.slotCheck.ok, true);
  fit.crane.toggleHook();
  assert.equal(fit.el.state, 'placed');
  assert.equal(boot(fit.crane.serialize(), 'placed').crane.load, null);
  assert.deepEqual(payments, [500]);
});

test('rear tire pairs follow curved hauls independently of frame rate and crawler budget', () => {
  for (const fps of [30, 60]) for (const dir of [-1, 1]) {
    const scene = new Object3D(), terrain = flat();
    terrain.generate((x, z, o) => {
      o.h = x * 0.04;
      o.hard = x < -5 ? 1 : 0;
      o.mat = MAT.DIRT;
    });
    const marks = new TrackMarks(scene, terrain);
    marks.setQuality('high');
    const crawler = { pos: { x: 0, z: 0 }, heading: 0, y: 0, roll: 0 };
    const v = { pos: {}, roll: 0, pitch: 0 };
    const step = (dt = 1/fps) => marks.update(dt, crawler, dir > 0 ? v : null, dir < 0 ? v : null);
    for (let i = 0; i <= fps; i++) {
      const a = v.heading = dir * i/fps;
      v.pos.x = 8*(1-Math.cos(a)) + 2.7*Math.sin(a);
      v.pos.z = 8*Math.sin(a) + 2.7*Math.cos(a);
      v.y = v.pos.x * 0.04;
      crawler.pos.z = i/fps;
      step();
    }
    const tires = marks.tires;
    assert.equal(tires.mesh.count, 58);
    let x = 0, z = 0;
    for (let i = 0; i < 58; i += 2) {
      const a = tires.pool[i].matrix.elements, b = tires.pool[i+1].matrix.elements;
      assert.ok(Math.abs(Math.hypot(a[12]-b[12], a[14]-b[14])-2.04) < 1e-6);
      assert.ok(Math.abs(a[13]-0.04*a[12]-0.004) < 1e-5);
      const nx = (a[12]+b[12])/2, nz = (a[14]+b[14])/2;
      assert.ok(Math.abs(Math.hypot(nx-x, nz-z)-0.27) < 0.001);
      x = nx; z = nz;
    }
    step();
    v.pos.x = -10;
    v.y = -0.4;
    step();
    for (let i = 0; i < 10; i++) { v.pos.z += 0.4; step(); }
    assert.equal(tires.mesh.count, 58);
    assert.ok(marks.mesh.count > 0);
    step(18);
    assert.ok(tires.colors.getW(0) < 0.42);
    marks.setQuality('medium');
    assert.equal(tires.limit, 96);
    marks.clear();
    assert.equal(tires.mesh.count, 0);
    marks.setQuality('low');
    step();
    assert.equal(tires.mesh.visible, false);
  }
});

test('first scoop waits nine idle seconds after camera input', () => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  const pad = { connected: true, axes: [0, 0, .12, -.12], buttons: [] };
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { getGamepads: () => [pad] } });
  try {
    class TestInput extends Input { _bind() {} }
    for (const device of ['idle', 'drag', 'wheel', 'swipe', 'pinch', 'bumper']) {
      const input = new TestInput();
      let demos = 0;
      const excavator = { assist: { start() { demos++; } } };
      const game = { input, active: excavator, excavator, rig: { yaw: 0 } };
      const tut = Object.assign(Object.create(Tutorial.prototype), {
        game, cur: { id: 'auto' }, firstCard: true, preOk: true, okTimer: 0,
      });
      const frame = () => {
        input.update(0);
        const mouse = Game.prototype.cameraInput.call(game, 1 / 32);
        game.rig.yaw += .001; // passive camera motion
        tut.updateNudge(1 / 32, mouse);
        input.endFrame();
        return mouse;
      };
      for (let i = 0; i < 8 * 32; i++) frame();
      if (device === 'drag') input.mouse.dx = 4;
      if (device === 'wheel') input.mouse.wheel = 1;
      if (device === 'swipe') input.touchLook(0, 3);
      if (device === 'pinch') input.touchZoom(-.2);
      if (device === 'bumper') pad.buttons[5] = { pressed: true };
      if (device !== 'idle') {
        const mouse = frame();
        assert.ok(mouse.dx || mouse.dy || mouse.wheel, device);
        pad.buttons.length = 0;
      }
      for (let i = 0; i < (device === 'idle' ? 1 : 9) * 32; i++) frame();
      assert.equal(demos, 0, device);
      frame();
      assert.equal(demos, 1, device);
    }
  } finally {
    if (prior) Object.defineProperty(globalThis, 'navigator', prior);
    else delete globalThis.navigator;
  }
});

test('first scoop waits nine idle seconds after a crawler pivot but ignores drift', () => {
  for (const pivot of [false, true]) {
    let demos = 0;
    const excavator = { speed: 0, assist: { start() { demos++; } } };
    const tut = Object.assign(Object.create(Tutorial.prototype), {
      game: { active: excavator, excavator }, cur: { id: 'auto' }, firstCard: true, preOk: true, okTimer: 0,
    });
    const run = (frames, trackSpeed) => {
      excavator.trackL = -trackSpeed;
      excavator.trackR = trackSpeed;
      for (let i = 0; i < frames; i++) tut.updateNudge(1 / 32);
    };
    run(8 * 32, .05);
    if (pivot) run(2 * 32, .6);
    run((pivot ? 9 : 1) * 32, .05);
    assert.equal(demos, 0);
    run(1, .05);
    assert.equal(demos, 1);
  }
});

test('client wishes rotate, survive saves and pay once on the result card', () => {
  for (const cycle of [0, 2]) for (let index = 1; index <= 5; index++) {
    for (const success of [true, false]) for (const stars of [true, false]) {
      const notices = [];
      let card;
      const game = {
        hint() {}, input: { keyLabel: (code) => code.slice(3) }, dirt: { goldSparks() {}, impact() {} }, sdk: {},
        hud: { toast(title) { if (title.startsWith('Wish ')) notices.push(title); }, coinBurst() {} },
        onPlotComplete(plot, pay, bonus) {
          const menu = Object.assign(Object.create(Menus.prototype), {
            game, result: { plot, paid: pay, bought: [] }, bind() {}, valleyOffer: () => '',
            show(_, html) { card = html; },
          });
          menu.openResult(plot, pay, bonus);
        },
      };
      const p = Object.assign(Object.create(Plot.prototype), {
        index, id: 'B', state: 'dig', def: { name: 'Test' }, design: { pay: 10000, W: 8, D: 6 },
        phases: [{ elements: Array(12).fill({ pos: [0, 0, 0], roof: true, W: 1, D: 1 }) }], elements: [], spoil: 0,
        startDig() {}, moveIn() {}, checkSlot: el => ({ ok: true, perfect: el.perfect }), place() {},
      });
      const j = game.jobs = Object.assign(Object.create(Jobs.prototype), {
        game, plots: [p], current: 0, cycle, money: 0, earned: 0, perfectRun: 8,
        stats: { lifted: 0, perfect: 0, built: 0, bestValleyStars: 0 },
      });
      const reload = () => {
        const save = JSON.parse(JSON.stringify(j.serialize()));
        p.wish = null;
        j.restore(save);
      };
      reload();
      assert.equal(p.wish, null);
      j.cycle++;
      j.assignWish(p);
      const next = p.wish.kind;
      j.cycle--;
      j.assignWish(p);
      assert.notEqual(p.wish.kind, next);
      const fit = perfect => j.onRelease({ plot: p, perfect });
      if (p.wish.kind === 'waste') {
        j.onConcreteWasted(0.3);
        reload();
        j.onConcreteWasted(success ? 0.2 : 0.201);
        assert.equal(j.wishGoal(p), success ? 'Concrete waste 0.50/0.5 m³' : 'Concrete waste > 0.5 m³');
      } else if (p.wish.kind === 'fits') {
        fit(true);
        fit(true);
        reload();
        assert.equal(p.wish.progress, 2);
        fit(success);
        assert.equal(p.wish.progress, success ? 3 : 0);
      } else {
        j.onStoreMoved('A');
        reload();
        if (!success) j.onStoreMoved('B');
      }
      const before = { ...p.wish };
      reload();
      assert.deepEqual(p.wish, before);
      p.elements = Array.from({ length: 12 }, (_, i) => ({ state: 'placed', perfect: stars || (success && before.kind === 'fits' && i < 3) }));
      const balance = j.money;
      j.completePlot(p);
      const contract = cycle ? 15000 : 10000;
      const expected = contract + (stars ? contract / 4 : 0) + (success ? contract / 10 : 0) + p.sealed.pay; // a flawless house earns its seal
      assert.equal(j.money - balance, expected);
      assert.ok(card.includes('class="result-big">+' + formatMoney(expected)));
      assert.ok(card.includes(`Client wish ${success ? 1 : 0}/1</span><b>${success ? '+' + formatMoney(contract / 10) : '✗'}</b>`));
      assert.equal(card.includes('Star bonus'), stars);
      assert.deepEqual(notices, [success ? 'Wish fulfilled' : 'Wish missed']);
    }
  }
});

await queue;
console.log(`\n${passed} passed`);
if (failures.length) console.error(`${failures.length} failed:\n  ${failures.join('\n  ')}`);
