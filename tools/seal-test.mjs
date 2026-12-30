// Building seals: three per design for the whole career (every element perfect, the hard wish, a build time under
// the target of the design). Each pays once, all three put a weathervane on the house. Through the real
// Game.frame(), saves and menus. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector4 } from 'three';
import { Terrain, MAT } from '../src/world/terrain.js';
import { ZONES, savedStreet, streetPlots } from '../src/world/layout.js';
import { formatMoney, formatTime } from '../src/core/util.js';
import { El, makeDocument } from './mini-dom.mjs';

const saved = new Map(), nop = () => {};

try {
  for (const [name, value] of Object.entries({ window: new EventTarget(), document: makeDocument(), navigator: { getGamepads: () => [] }, location: { reload() {} } })) {
    saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
    Object.defineProperty(globalThis, name, { value, writable: true, configurable: true });
  }
  const { Game } = await import('../src/game/game.js');
  const { Jobs } = await import('../src/game/jobs.js');
  const { Meta } = await import('../src/game/meta.js');
  const { SaveSystem } = await import('../src/core/save.js');
  const { Input } = await import('../src/core/input.js');
  const { Menus } = await import('../src/ui/menus.js');

  // what Game.bootGame() does with the save on `disk`; everything drawn or heard is left out
  function boot(disk) {
    globalThis.window = new EventTarget();
    globalThis.document = makeDocument();
    const terrain = new Terrain();
    terrain.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
    const data = disk.save && JSON.parse(disk.save);
    const quiet = () => new Proxy({}, { get: () => nop });
    const g = Object.assign(Object.create(Game.prototype), {
      scene: new Scene(), world: { street: savedStreet(data), terrain, colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
      dirt: { receivers: new Set(), puff() {}, impact() {}, goldSparks() {}, burst() {}, clearConfetti() {}, sync() {} }, rig: { shake: 0, mode: 'orbit', snap() {} },
      audio: { settings: {}, musicStarted: true, play() {}, applyVolumes() {}, setWorldPaused() {}, resume() {}, update() {} }, hud: quiet(), sky: quiet(), post: quiet(),
      sdk: { active: false, happytime() {}, gameplayStart() {}, gameplayStop() {}, getItem: () => disk.save ?? null, setItem(k, v) { disk.save = v; return true; } },
      hint() {}, trackFps() {}, resetFps() {}, step() {}, cameraInput() {}, updateCabView() {}, watchStuck() {}, showNewKit() {}, updateGroundLod() {}, handleGlobalInput() {}, handleMenuInput() {},
      focusInfo: () => ({ pos: { x: 0, z: 0 } }), debugCam: true, debugFixedDt: 1, last: 0, playTime: 0, camera: {},
      settings: {}, newKit: {}, upgrades: {}, paint: 'yellow', ownedPaints: ['yellow'], vehicles: [], active: null, player: { pos: { x: 0, z: 0 }, setPosition() {} },
      tutorial: { update() {}, serialize: () => ({ d: [] }), restore() {} }, nearestVehicle: () => null, renderer: { getContext: () => ({ isContextLost: () => true }) }, // no picture of the house
    });
    g.jobs = new Jobs(g);
    g.meta = new Meta(g);
    g.meta.update = nop;
    g.save = new SaveSystem(g);
    if (data) assert.deepEqual(g.restore(g.save.load()), []);
    if (!data || g.jobs.plots.every((p) => p.state === 'locked')) g.jobs.start();
    g.input = new Input(new El('canvas'));
    g.menus = new Menus(g);
    g.menus.box.view = 360;
    terrain.flush = nop; // no meshes
    g.uploads = { update: nop, add: (_, done) => done?.() };
    g.frames = (n) => { for (let i = 0; i < n; i++) g.frame(0); }; // a second each
    return g;
  }
  const reload = (g, disk, change = nop) => {
    g.save.write();
    const s = JSON.parse(disk.save);
    change(s);
    disk.save = JSON.stringify(s);
    return boot(disk);
  };
  // the plot with this design is up, wherever this valley's street has it
  function turnTo(g, design) {
    const J = g.jobs, i = J.plots.findIndex((p) => p.def.design === design);
    if (i !== J.current) { J.current = i; J.plot.startDig(); }
    return J.plot;
  }
  const scoop = (g) => { const p = g.jobs.plot; g.jobs.onDug(0.4, { x: p.def.x, y: 0, z: p.def.z }); };
  const pit = (g) => {
    const p = g.jobs.plot;
    p.dugVol = p.pitVolume;
    g.jobs.onDeposit(ZONES.spoil.x, ZONES.spoil.z, p.spoilTarget);
    for (let i = 0; i < 9 && p.state === 'dig'; i++) g.frames(1);
    assert.equal(p.state, 'pour');
  };
  // from the slab to the handover
  // from the slab to the handover, every element `off` m beside its place (0: perfect)
  const rest = (g, off) => {
    const J = g.jobs, p = J.plot;
    p.poured = p.pourTarget;
    for (let i = 0; i < 99 && p.state !== 'done'; i++) {
      for (const el of p.state === p.phases[p.phaseIndex]?.id ? p.activeElements() : []) {
        if (el.state === 'placed') continue;
        el.plot = p;
        el.pos.set(el.slot.x + off, el.slot.y, el.slot.z);
        el.yaw = el.slot.yaw;
        J.onRelease(el);
      }
      g.frames(1);
    }
    assert.equal(p.state, 'done');
    return p;
  };
  const { sealSeconds, sealsEarned } = await import('../src/game/seals.js');
  const { buildSeconds } = await import('../src/game/build-estimate.js');
  const { UPGRADES } = await import('../src/ui/menus.js');
  const { DESIGNS } = await import('../src/game/designs.js');
  const rate = (g, p) => Math.round(g.jobs.contractPay(p) * 0.1);
  const marks = (p) => p.mark ? p.mark.children.filter((o) => o.isMesh).length : 0;

  // Builds the design on the plot it stands on: `perfect`, `hard` wish and `fast` decide which seals it earns.
  function build(g, design, { perfect = false, hard = false, fast = false } = {}) {
    const p = turnTo(g, design), J = g.jobs, before = J.sealMask(design);
    g.frames(50);
    if (!p.wish) J.assignWish(p); // (jumping to a plot does not hand out its wish)
    if (hard) assert.equal(J.chooseWish(p, true), !!p.index, 'the hard wish is chosen before the first scoop');
    scoop(g);
    g.frames(fast ? 5 : sealSeconds(design) + 30);
    pit(g);
    const contract = J.contractPay(p);
    rest(g, perfect ? 0 : 0.3);
    const { pay, bonus } = g.handovers.at(-1), time = Math.round(p.time);
    const earned = (perfect ? 1 : 0) | (hard && p.index ? 2 : 0) | (fast ? 4 : 0);
    assert.equal(fast ? time <= sealSeconds(design) : time > sealSeconds(design), true, `${design}: ${time} s against ${sealSeconds(design)}`);
    const won = earned & ~before, n = (won & 1) + (won >> 1 & 1) + (won >> 2 & 1);
    assert.equal(J.sealMask(design), before | earned, design);
    assert.deepEqual([p.sealed.won, p.sealed.pay], [won, n * rate(g, p)], design);
    assert.equal(pay, contract + bonus + (p.wish?.bonus || 0) + (p.timed.bonus || 0) + n * rate(g, p), 'credited with the seals');
    g.frames(3);
    assert.equal(g.menus.open, 'result');
    return { g, p, pay, bonus, won, n };
  }
  const next = (g, disk) => { assert.equal(g.newValley(), true); return boot(disk); };
  const text = (g) => g.menus.box.textContent.replace(/\s+/g, ' ');

  // ---------- the targets: level 2 machines reach them with a normal build, stock machines do not ----------
  const levels = (n) => Object.fromEntries(UPGRADES.map((u) => [u.id, Math.min(n, u.prices.length)]));
  const probe = boot({}), seen = new Set();
  for (const street of [0, 1, 2]) for (const def of streetPlots(street)) {
    seen.add(def.design);
    const p = new Jobs({ ...probe, world: { ...probe.world, street } }).plots.find((q) => q.def.id === def.id), target = sealSeconds(def.design);
    assert.ok(buildSeconds(p, levels(2)) * 1.1 <= target, `${def.id} in street ${street}: level 2 in ${buildSeconds(p, levels(2)).toFixed(0)} s, target ${target}`);
    assert.ok(buildSeconds(p, levels(0)) > target, `${def.id} in street ${street}: stock in ${buildSeconds(p, levels(0)).toFixed(0)} s, target ${target}`);
    assert.equal(target % 5, 0);
  }
  assert.deepEqual([...seen].sort(), Object.keys(DESIGNS).sort());
  assert.equal(sealsEarned({ perfect: 6, total: 6, hard: false, time: 0, design: 'garage' }), 1);
  assert.equal(sealsEarned({ perfect: 5, total: 6, hard: true, time: sealSeconds('garage') + 1, design: 'garage' }), 2);
  assert.equal(sealsEarned({ perfect: 0, total: 6, hard: false, time: sealSeconds('garage'), design: 'garage' }), 4);
  assert.equal(sealsEarned({ perfect: 0, total: 0, hard: false, time: 0, design: 'garage' }), 0);

  // ---------- each seal alone, on both plots a design stands on, and all together ----------
  const disk = {};
  let g = boot(disk);
  const bungalow = 'bungalow', cottage = 'cottage', garage = 'garage';
  assert.equal(g.jobs.plots.find((p) => p.def.design === bungalow).index, 0, 'the training house on plot A');
  g.menus.openPause();
  assert.match(text(g), /Demanding client: when this house stands on another plot/);
  g.menus.close();
  // the training house: no wish to fulfil, so the seal is not within reach there
  let r = build(g, bungalow, { perfect: true, hard: true, fast: true });
  assert.ok(!r.p.wish);
  assert.equal(g.jobs.sealMask(bungalow), 5);
  assert.ok(r.n === 2 && r.won === 5);
  assert.equal(g.menus.box.querySelectorAll('.seal.new').length, 2);
  assert.equal(g.menus.box.querySelectorAll('.seal.got').length, 2);
  assert.match(g.menus.box.querySelector('.ph-seals').textContent, /^\+\$\d/);
  assert.equal(marks(r.p), 0);
  // doubling the payout pays the cash twice, never the seals again
  {
    const before = g.jobs.money, mask = g.jobs.sealMask(bungalow);
    g.sdk.active = true;
    g.menus.watchAd = async () => true;
    g.menus.adUsedFor = null;
    g.menus.openResult(r.p, r.pay, r.bonus);
    await g.menus.box.querySelector('#m-double').onclick({});
    assert.deepEqual([g.jobs.money - before, g.jobs.sealMask(bungalow)], [r.pay, mask]);
    g.sdk.active = false;
  }
  // a reload gives the seals back and pays nothing
  const money = g.jobs.money;
  g = reload(g, disk);
  g.frames(5);
  assert.deepEqual([g.jobs.money, g.jobs.sealMask(bungalow)], [money, 5]);
  // other designs, one seal each, in the same valley
  const garageRun = build(g, garage, { fast: true });
  assert.equal(g.jobs.sealMask(garage), 4);
  g = garageRun.g;
  // a second valley: the bungalow on plot D has a client wish, the hard one finishes the set
  g = next(g, disk);
  assert.deepEqual([g.jobs.sealMask(bungalow), g.jobs.sealMask(garage)], [5, 4], 'kept for the whole career');
  assert.equal(g.jobs.plots.find((p) => p.def.design === bungalow).index, 3, 'on plot D now');
  r = build(g, bungalow, { hard: true });
  assert.equal([r.won, r.n].join(), '2,1');
  assert.equal(g.jobs.sealMask(bungalow), 7);
  assert.equal(marks(r.p), 1, 'the weathervane stands at once, as one mesh');
  assert.equal(r.p.mark.children.length, 1);
  assert.equal(r.p.mark.children[0].castShadow, false);
  assert.equal(g.menus.box.querySelectorAll('.seal.got').length, 3);
  // ... and after a reload
  g = reload(g, disk);
  const again = g.jobs.plots.find((p) => p.def.design === bungalow);
  assert.equal(again.state, 'done');
  assert.equal(marks(again), 1, 'after a reload');
  assert.equal(marks(g.jobs.plots.find((p) => p.def.design === garage)), 0, 'not for a design without all three');
  // the third valley: the same design again, even a poor build gets the mark; no seal pays twice
  g = next(g, disk);
  assert.equal(g.jobs.sealMask(bungalow), 7);
  const money3 = g.jobs.money;
  r = build(g, bungalow, {});
  assert.deepEqual([r.won, r.n, r.p.sealed.pay], [0, 0, 0]);
  assert.equal(marks(r.p), 1, 'in the next valley');
  assert.equal(g.menus.box.querySelector('.ph-seals b'), null, 'no seal money');
  assert.ok(g.jobs.money > money3);
  // the garage on plot C of the second street earns the other two seals, each once
  g = next(g, disk);
  g = reload(g, disk);
  r = build(g, garage, { perfect: true, hard: true });
  assert.equal(g.jobs.sealMask(garage), 7);
  assert.equal(marks(r.p), 1);
  // the page: all eight designs with what is missing
  g.menus.openMedals();
  assert.match(text(g), /Building seals \d+ \/ 24/);
  g.menus.box.querySelector('#md-seals').onclick({ currentTarget: g.menus.box.querySelector('#md-seals') });
  assert.equal(g.menus.open, 'seals');
  assert.equal(g.menus.box.querySelectorAll('.sl').length, 8);
  assert.match(text(g), /Flawless: Set every element perfectly/);
  assert.match(text(g), /All three seals: a weathervane on the house/);
  assert.match(text(g), new RegExp(`On schedule: Build in ${formatTime(sealSeconds('villa'))} or less`));
  assert.equal(g.menus.box.querySelectorAll('.sl')[0].querySelectorAll('.seal.got').length, 3);

  // ---------- old and damaged saves ----------
  {
    const own = {};
    g = boot(own);
    scoop(g);
    const best = (id) => sealSeconds(id);
    g = reload(g, own, (s) => { s.jobs.stats.bestTimes = { [garage]: best(garage), [cottage]: best(cottage) + 1 }; delete s.jobs.stats.seals; });
    assert.deepEqual(g.jobs.stats.seals, { [garage]: 4 }, 'a stored best time under the target counts');
    for (const bad of [null, 'x', 7, [], { [garage]: 'x', [cottage]: 99, [bungalow]: -1, nonsense: 3, villa: 1.5, school: 3 }]) {
      g = reload(g, own, (s) => { s.jobs.stats.seals = bad; s.jobs.stats.bestTimes = {}; });
      assert.deepEqual(g.jobs.stats.seals, bad && typeof bad === 'object' && !Array.isArray(bad) ? { school: 3 } : {}, JSON.stringify(bad));
    }
  }
} finally {
  for (const [name, d] of saved) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
console.log('building seals passed');
