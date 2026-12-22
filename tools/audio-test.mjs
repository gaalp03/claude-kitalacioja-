// Machine sound follows gameplay: silent on every pause, back afterwards, and the same digging rhythm at
// any frame rate. Runs the real frame loop and mixer on a fake Web Audio graph with a manual clock that
// works out what every source sends to the speakers. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
import { Game } from '../src/game/game.js';
import { AudioSystem } from '../src/core/audio.js';
import { FIRST, LATER } from '../src/core/audioAssets.js';

class Param {
  constructor(ctx, value) { this.ctx = ctx; this.base = value; this.events = []; }
  add(type, v, t, tc) {
    let i = this.events.length;
    while (i && this.events[i - 1].t > t) i--;
    this.events.splice(i, 0, { type, v, t, tc });
  }
  set value(v) { this.base = v; }
  get value() {
    const now = this.ctx.currentTime;
    let v = this.base, from = 0, target = null;
    const settle = (t) => (target ? target.v + (v - target.v) * Math.exp(-(t - from) / target.tc) : v);
    for (const e of this.events) {
      if (e.type === 'ramp' && e.t > now) return v + (e.v - v) * (now - from) / (e.t - from);
      if (e.t > now) break;
      if (e.type === 'target') { v = settle(e.t); target = e; } else { v = e.v; target = null; }
      from = e.t;
    }
    return settle(now);
  }
  setValueAtTime(v, t) { this.add('set', v, t); }
  linearRampToValueAtTime(v, t) { this.add('ramp', v, t); }
  exponentialRampToValueAtTime(v, t) { this.add('ramp', v, t); }
  setTargetAtTime(v, t, tc) { this.add('target', v, t, tc); }
  cancelScheduledValues(t) { this.events = this.events.filter((e) => e.t < t); }
}

class FakeContext {
  constructor() {
    this.currentTime = 0;
    this.state = 'running';
    this.sources = [];
    this.destination = {};
    this.listener = { setPosition() {}, setOrientation() {} };
  }
  node(extra) {
    const n = { context: this, out: null, connect(to) { n.out = to; }, disconnect() { n.out = null; }, ...extra };
    return n;
  }
  createGain() { return this.node({ gain: new Param(this, 1) }); }
  createPanner() { return this.node({ setPosition() {} }); }
  createBiquadFilter() { return this.node({ frequency: {}, Q: {} }); }
  createDynamicsCompressor() { return this.node({ threshold: {}, ratio: {} }); }
  source(kind, extra) {
    const s = this.node({ kind, loop: false, end: Infinity, ...extra });
    s.start = (t = 0) => { s.begin = Math.max(t, this.currentTime); this.sources.push(s); };
    s.stop = (t = 0) => { s.end = Math.max(t, this.currentTime); };
    return s;
  }
  createBufferSource() { return this.source('buffer', { playbackRate: new Param(this, 1) }); }
  createOscillator() { return this.source('tone', { frequency: new Param(this, 440) }); }
  async suspend() { this.state = 'suspended'; }
  async resume() { this.state = 'running'; }
  // what a source sends to the speakers right now
  level(s) {
    if (this.state !== 'running' || this.currentTime < s.begin || this.currentTime >= s.end) return 0;
    let v = 1, n = s;
    for (; n && n !== this.destination; n = n.out) if (n.gain) v *= n.gain.value;
    return n ? Math.abs(v) : 0;
  }
}

const nop = () => {};
const MACHINES = {
  dig: { type: 'excavator', digRate: 1, hydraulicDemand: 1, trackL: 0.5, spillRate: 0.4 },
  tip: { type: 'truck', tipMoving: true, outRate: 1.2 },
  pour: { type: 'mixer', drumSpeed: 1.5, pour: 1 },
  reverse: { type: 'truck', speed: -2, reversing: true },
};
const WORLD_LOOPS = {
  dig: ['engine_idle', 'engine_load', 'engine_idle', 'engine_load', 'tracks', 'hydraulic', 'dirt_pour'],
  tip: ['engine_idle', 'engine_load', 'tip_hydraulic', 'dirt_pour'],
  pour: ['engine_idle', 'engine_load', 'mixer_drum', 'concrete_pour'],
  reverse: ['engine_idle', 'engine_load'],
};

async function makeGame(work) {
  const v = {
    pos: new Vector3(3, 0, 4), heading: 0, speed: 0, rpm: 1500, engineOn: true, engineLoad: 0.5, reversing: false,
    ...MACHINES[work], lastTeeth: new Vector3(5, 0, 5),
  };
  const g = Object.create(Game.prototype);
  const menus = { open: null, openPause() { this.open = 'pause'; g.setPaused(true); } };
  Object.assign(g, {
    vehicles: [v], active: v, menus, last: 0, time: 0, playTime: 0,
    delivery: { type: 'delivery', pos: new Vector3(), speed: 0, engineOn: false },
    traffic: { park: nop, car: { type: 'car', pos: new Vector3(), speed: 8, rpm: 1600, engineOn: work === 'dig' } },
    settings: { quality: 'high' }, camera: new PerspectiveCamera(), debug: true,
    step: nop, focusInfo: () => ({ pos: v.pos }), updateCabView: nop, showNewKit: nop, watchStuck: nop,
    input: { update: nop, endFrame: nop, setPaused: nop, pressed: () => false, takeMouse: () => ({ dx: 0, dy: 0, wheel: 0 }) },
    sdk: { gameplayStart: nop, gameplayStop: nop, active: true },
    jobs: { update: nop }, tutorial: { update: nop }, meta: { update: nop }, save: { update: nop, write: nop },
    rig: { update: nop, mode: 'orbit' }, sky: { update: nop }, hud: { update: nop }, dirt: { sync: nop }, uploads: { update: nop }, post: { render: nop },
    world: { terrain: { flush: nop, updateLod: nop } },
  });
  const a = g.audio = new AudioSystem();
  a.musicStarted = true;
  a.musicEl = { src: 'track', playing: true, pause() { this.playing = false; }, async play() { this.playing = true; } };
  for (const n of [...FIRST, ...LATER]) a.buffers[n] = { name: n, duration: 1 };
  a.unlock();
  await new Promise((r) => setImmediate(r)); // the ambience starts once everything is loaded
  const ctx = a.ctx;
  let clock = 0;
  g.run = (seconds, fps = 60, each) => {
    for (let i = Math.round(seconds * fps); i > 0; i--) {
      clock += 1 / fps;
      if (ctx.state === 'running') ctx.currentTime += 1 / fps;
      g.frame(clock * 1000);
      each?.();
    }
  };
  // everything out in the valley: all but ambience and interface sounds
  g.worldSources = () => ctx.sources.filter((s) => s.kind === 'tone' ? s.frequency.base === 1180 : !/^amb_/.test(s.buffer.name));
  g.worldLevel = () => Math.max(0, ...g.worldSources().map((s) => ctx.level(s)));
  g.loops = () => ctx.sources.filter((s) => s.loop && ctx.level(s) > 0.01 && !/^amb_/.test(s.buffer.name)).map((s) => s.buffer.name).sort();
  g.beeping = () => ctx.sources.some((s) => s.kind === 'tone' && s.frequency.base === 1180 && ctx.level(s) > 0.01);
  return g;
}

const saved = { window: globalThis.window, document: globalThis.document, random: Math.random };
globalThis.window = Object.assign(new EventTarget(), { AudioContext: FakeContext });
globalThis.document = new EventTarget();
try {
  const pauses = {
    menu: [(g) => g.menus.openPause(), (g) => { g.menus.open = null; g.setPaused(false); }],
    ad: [(g) => { g.sdk.requestAd = (type, cb) => { g.ad = cb; return new Promise(nop); }; g.showAd('midgame'); g.ad.start(); }, (g) => g.ad.end()],
  };
  for (const work of Object.keys(MACHINES)) {
    for (const [how, [pause, resume]] of Object.entries(pauses)) {
      const what = `${work}, ${how}`;
      const g = await makeGame(work), a = g.audio, ctx = a.ctx;
      let beeped = false;
      const listen = () => { beeped ||= g.beeping(); };
      g.run(2, 60, listen);
      const loops = g.loops();
      assert.deepEqual(loops, [...WORLD_LOOPS[work]].sort(), `${what}: the machine is heard at work`);
      assert.equal(beeped, work === 'reverse', `${what}: beeper`);
      const running = ctx.sources.filter((s) => s.loop);

      const before = ctx.sources.length;
      pause(g);
      assert.equal(g.paused, true);
      g.run(0.3);
      // far longer than the beeps scheduled ahead for one beeper (340 s)
      const quiet = () => assert.ok(g.worldLevel() < 0.001, `${what}: ${g.worldLevel()} still audible while paused`);
      g.run(3, 60, quiet);
      g.run(400, 5, quiet);
      a.play('engineStart', { pos: g.active.pos }); // a machine switch that finishes behind the menu
      assert.equal(ctx.sources.length, before, `${what}: nothing out in the valley starts while paused`);
      if (how === 'menu') {
        const amb = ctx.sources.filter((s) => s.loop && /^amb_/.test(s.buffer.name));
        assert.ok(amb.length === 2 && amb.every((s) => ctx.level(s) > 0.05), 'the valley ambience carries on');
        assert.equal(a.musicEl.playing, true, 'the music carries on');
        a.play('uiClick');
        a.play('cashBig');
        ctx.currentTime += 0.02;
        assert.ok(ctx.sources.slice(before).filter((s) => ctx.level(s) > 0.02).length >= 2, 'menu sounds are heard');
      }

      const from = ctx.sources.length;
      resume(g);
      assert.equal(g.paused, false);
      beeped = false;
      g.run(1.5, 60, listen);
      assert.deepEqual(g.loops(), loops, `${what}: the same loops are back`);
      assert.equal(beeped, work === 'reverse', `${what}: beeper after the pause`);
      const started = ctx.sources.slice(from).filter((s) => s.kind === 'buffer').map((s) => s.buffer.name);
      assert.ok(started.every((n) => work === 'dig' && /^dig_/.test(n)), `${what}: no restart, got ${started}`);
      assert.ok(running.every((s) => s.end === Infinity), `${what}: the running loops were kept`);
    }
  }

  // a quick tap on pause and back never leaves two beepers or a stuck mute
  {
    const g = await makeGame('reverse');
    g.run(1);
    for (let i = 0; i < 5; i++) { pauses.menu[0](g); g.run(0.05); pauses.menu[1](g); g.run(0.05); }
    g.run(0.5);
    const tones = g.audio.ctx.sources.filter((s) => s.kind === 'tone' && s.end > g.audio.ctx.currentTime);
    assert.equal(tones.length, 1);
    assert.deepEqual(g.loops(), ['engine_idle', 'engine_load']);
  }

  // leaving the tab: no scrap of the engine when the sound returns behind the pause menu
  {
    const g = await makeGame('dig');
    g.bindGlobalEvents();
    g.run(1);
    window.dispatchEvent(new Event('blur'));
    assert.equal(g.audio.ctx.state, 'suspended');
    window.dispatchEvent(new Event('focus'));
    assert.deepEqual([g.audio.ctx.state, g.paused, g.menus.open], ['running', true, 'pause']);
    g.run(1, 60, () => assert.ok(g.worldLevel() < 0.001, 'silent from the first frame'));
    pauses.menu[1](g);
    g.run(1);
    assert.ok(g.loops().includes('hydraulic'));
  }

  // the first click can land in a menu: the mixer is then built with the machines already silent
  {
    const g = await makeGame('dig');
    g.audio = Object.assign(new AudioSystem(), { musicStarted: true, buffers: g.audio.buffers });
    g.menus.openPause();
    g.audio.unlock();
    assert.equal(g.audio.worldBus.gain.value, 0);
    pauses.menu[1](g);
    g.audio.ctx.currentTime += 0.5;
    assert.ok(g.audio.worldBus.gain.value > 0.99);
  }

  // the digging rhythm belongs to game time, not to the screen's refresh rate
  {
    const g = await makeGame('dig');
    g.run(.2);
    g.audio.play = name => assert.notEqual(name, 'airBrake', 'cars have no air brakes');
    Object.assign(g.traffic.car, { speed: 0, engineOn: false });
    g.run(.2);
  }

  const counts = [30, 60, 144].map(async (fps) => {
    const g = await makeGame('dig');
    let seed = 7;
    Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.run(10, fps);
    Math.random = saved.random;
    return g.audio.ctx.sources.filter((s) => s.buffer && /^dig_/.test(s.buffer.name)).length;
  });
  const digs = await Promise.all(counts);
  assert.ok(Math.min(...digs) > 18 && Math.max(...digs) - Math.min(...digs) <= 1, `digs in 10 s at 30/60/144 FPS: ${digs}`);
} finally {
  Math.random = saved.random;
  for (const k of ['window', 'document']) {
    if (saved[k] === undefined) delete globalThis[k];
    else globalThis[k] = saved[k];
  }
}
