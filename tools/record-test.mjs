// Build times: the clock runs from the first soil dug to the handover and only while the game does, the best
// time per design lasts for the whole career, and beating it pays 5% of the contract once. Through the real
// Game.frame(), saves, menus and ads. Run from tools/test-unit.mjs (plain Node, no renderer).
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
  const rest = (g) => {
    const J = g.jobs, p = J.plot;
    p.poured = p.pourTarget;
    for (let i = 0; i < 99 && p.state !== 'done'; i++) {
      for (const el of p.state === p.phases[p.phaseIndex]?.id ? p.activeElements() : []) {
        if (el.state === 'placed') continue;
        el.plot = p;
        el.pos.set(el.slot.x + 0.3, el.slot.y, el.slot.z);
        el.yaw = el.slot.yaw;
        J.onRelease(el);
      }
      g.frames(1);
    }
    assert.equal(p.state, 'done');
    return p;
  };
  const rows = (g) => g.menus.box.querySelectorAll('.res-pay div').map((d) => d.textContent);
  const line = (g) => g.menus.box.querySelector('.res-time')?.textContent ?? null;
  const upNext = (g) => g.menus.box.querySelector('.hc-time')?.textContent ?? null;
  // Builds the design with `idle` seconds of dawdling, then checks pay, card and career.
  function build(g, design, idle, { prior, pays, middle = nop }) {
    let p = turnTo(g, design);
    g.frames(50);
    assert.equal(p.time, 0, 'driving up is free');
    scoop(g);
    g.frames(idle);
    assert.equal(p.time, idle);
    g = middle(g) ?? g;
    p = g.jobs.plot;
    pit(g);
    const J = g.jobs, contract = J.contractPay(p);
    rest(g);
    const { plot, pay, bonus } = g.handovers.at(-1), time = Math.round(p.time), wish = p.wish?.bonus || 0;
    assert.ok(plot === p);
    assert.ok(time > idle && time < idle + 60, `${time} s after ${idle}`);
    const record = pays ? Math.round(contract * 0.05) : 0;
    assert.equal(pay, contract + bonus + wish + record + p.sealed.pay, `${design} after ${idle} s: credited`);
    assert.deepEqual(p.timed, { time, prior, bonus: record });
    assert.equal(J.stats.bestTimes[design], prior ? Math.min(prior, time) : time);
    g.frames(3); // the card comes by itself
    assert.equal(g.menus.open, 'result');
    const card = () => {
      assert.equal(line(g), `Build time ${formatTime(time)} · Previous best ${prior ? formatTime(prior) : '—'}`);
      assert.deepEqual(rows(g).filter((r) => /record/.test(r)), record ? [`New record!+${formatMoney(record)}`] : []);
      if (rows(g).length) assert.equal(rows(g)[0], 'Contract' + formatMoney(contract));
    };
    card();
    g.menus.openResult(plot, pay, bonus); // back from the question about the next valley
    card();
    return { g, p, pay, time, record };
  }
  const next = (g, disk) => { assert.equal(g.newValley(), true); return boot(disk); };

  // ---------- one design in five valleys: set, beaten, missed, equalled, beaten again ----------
  assert.deepEqual([5, 60, 754, 3599, 3600, 3754].map(formatTime), ['0:05', '1:00', '12:34', '59:59', '1:00:00', '1:02:34']);
  const design = streetPlots(0)[0].design, disk = {};
  assert.notEqual(streetPlots(1)[0].design, design, 'on another plot in the second valley');
  let g = boot(disk);
  assert.deepEqual(g.jobs.stats.bestTimes, {});
  g.menus.openPause();
  assert.equal(upNext(g), null, 'nothing to beat, not begun');
  g.menus.close();

  // the first build is reloaded in the middle, paused, and interrupted by an ad; none of it counts
  const first = build(g, design, 300, { prior: 0, pays: false, middle: (g) => {
    const t0 = g.jobs.plot.time;
    for (const open of ['openPause', 'openShop', 'openSettings', 'openDaily', 'openMedals', 'openHelp']) {
      g.menus[open]();
      assert.equal(g.paused, true, open);
      g.frames(100);
      if (open === 'openPause') assert.equal(upNext(g), `Build time ${formatTime(300)}`);
      g.menus.close();
      assert.equal(g.paused, false, open);
    }
    g.setPaused(true);
    g.frames(100);
    g.setPaused(false);
    for (const type of ['midgame', 'rewarded']) {
      g.sdk.active = true;
      g.sdk.requestAd = async (_, ad) => { ad.start(); g.frames(100); ad.end(); return true; };
      g.showAd(type);
      assert.equal(g.adPaused, false);
    }
    g.sdk.active = false;
    assert.equal(g.jobs.plot.time, t0, 'the clock stood');
    const again = reload(g, disk);
    assert.equal(again.jobs.plot.time, t0, 'and goes on from there after a reload');
    again.frames(10);
    assert.equal(again.jobs.plot.time, t0 + 10);
    return again;
  } });
  ({ g } = first);
  const stay = g.jobs.plots.find((p) => p.state === 'done');
  g.menus.close();
  g.frames(20);
  assert.equal(stay.time, first.p.time, 'stopped at the handover');
  assert.equal(g.jobs.plot.time, 0, 'and the next one has not begun');
  const money = g.jobs.money, best = { [design]: first.time };
  g = reload(g, disk);
  g.frames(5);
  assert.deepEqual([g.jobs.money, g.jobs.stats.bestTimes, g.handovers?.length ?? 0], [money, best, 0], 'nothing again after a reload');
  assert.ok(Math.abs(g.jobs.plots[0].time - first.p.time) < 0.01, 'saved with the plot');

  let prior = first.time;
  for (const [idle, pays] of [[200, true], [400, false], [200, false], [100, true]]) {
    g = next(g, disk);
    const p = turnTo(g, design);
    assert.equal(g.jobs.stats.bestTimes[design], prior, 'carried into the next valley');
    g.menus.openPause();
    assert.equal(upNext(g), `Time to beat ${formatTime(prior)}`);
    g.menus.close();
    const was = g.jobs.stats.built;
    // equal: exactly as long as the best is no record
    const r = build(g, design, idle, { prior, pays, middle: pays ? (g) => reload(g, disk) : nop });
    ({ g } = r);
    assert.equal(g.jobs.stats.built, was + 1);
    if (r.time === prior) assert.equal(r.record, 0);
    // the ad doubles the record with the rest
    if (pays) {
      const before = g.jobs.money;
      g.sdk.active = true;
      g.menus.watchAd = async () => true;
      g.menus.adUsedFor = null;
      g.menus.openResult(r.p, r.pay, 0);
      await g.menus.box.querySelector('#m-double').onclick({});
      assert.equal(g.jobs.money - before, r.pay, 'doubled in full');
      const after = g.jobs.money;
      g.sdk.active = false;
      g = reload(g, disk);
      g.frames(5);
      assert.equal(g.jobs.money, after, 'paid once');
    }
    prior = Math.min(prior, r.time);
    assert.equal(g.jobs.stats.bestTimes[design], prior);
  }

  // ---------- the card of the plot before names the time to beat ----------
  {
    const own = {}, J = (g = boot(own)).jobs, [a, b] = J.plots;
    J.stats.bestTimes = { [b.def.design]: 754 };
    build(g, a.def.design, 20, { prior: 0, pays: false });
    assert.equal(upNext(g), 'Time to beat 12:34');
    J.stats.bestTimes = {};
    g.menus.openResult(a, 1, 0);
    assert.equal(upNext(g), null, 'only once there is one');
  }

  // ---------- saves from before builds were timed ----------
  const older = (s) => { delete s.jobs.stats.bestTimes; for (const p of s.jobs.plots) delete p.tm; };
  for (const at of ['dig', 'pour', 'walls', 'untouched']) {
    const own = {};
    g = boot(own);
    if (at !== 'untouched') { scoop(g); g.frames(30); }
    if (at === 'pour' || at === 'walls') pit(g);
    if (at === 'walls') { g.jobs.plot.poured = g.jobs.plot.pourTarget; for (let i = 0; i < 9 && g.jobs.plot.phaseIndex < 0; i++) g.frames(1); assert.equal(g.jobs.plot.state, 'walls'); }
    g = reload(g, own, older);
    const J = g.jobs, p = J.plot;
    assert.deepEqual([p.time, J.stats.bestTimes], [at === 'untouched' ? 0 : null, {}], at);
    if (at === 'untouched') continue; // timed from its first scoop, like a new one
    J.stats.bestTimes = { [p.def.design]: 9999 };
    g = reload(g, own); // and stays without a time in the saves that follow
    g.menus.openPause();
    assert.equal(upNext(g), null, at);
    g.menus.close();
    const contract = g.jobs.contractPay(g.jobs.plot);
    if (at === 'dig') pit(g);
    const done = rest(g), { pay, bonus } = g.handovers.at(-1);
    assert.equal(pay, contract + bonus, at);
    assert.deepEqual([done.time, done.timed, g.jobs.stats.bestTimes], [null, undefined, { [done.def.design]: 9999 }], at);
    g.frames(3);
    assert.deepEqual([g.menus.open, line(g)], ['result', null], at);
    assert.ok(!g.menus.box.innerHTML?.includes('New record!'));
    assert.equal(g.jobs.plot.time, 0, 'the next contract is timed');
  }
  // damaged times are left out
  {
    const own = {};
    g = boot(own);
    scoop(g);
    g.frames(5);
    g = reload(g, own, (s) => { s.jobs.plots[0].tm = 'x'; s.jobs.stats.bestTimes = { [design]: -4, nonsense: 5, [streetPlots(0)[1].design]: 1.5, [streetPlots(0)[2].design]: 80 }; });
    assert.deepEqual([g.jobs.plot.time, g.jobs.stats.bestTimes], [null, { [streetPlots(0)[2].design]: 80 }]);
    for (const bad of [null, 'x', 7]) assert.deepEqual(reload(g, own, (s) => { s.jobs.stats.bestTimes = bad; }).jobs.stats.bestTimes, {});
  }
} finally {
  for (const [name, d] of saved) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
console.log('build times passed');
