// Plain Node tests for the simulation core: node tools/test-unit.mjs
import assert from 'node:assert/strict';
import { Game } from '../src/game/game.js';
import { AudioSystem } from '../src/core/audio.js';
import { Sdk } from '../src/core/sdk.js';
import { Terrain, MAT } from '../src/world/terrain.js';
import { Heap } from '../src/game/dirt.js';
import { readFileSync } from 'node:fs';

let passed = 0;
const test = (name, fn) => {
  try {
    fn();
    passed++;
    console.log('ok   ', name);
  } catch (e) {
    console.error('FAIL ', name, '\n', e);
    process.exitCode = 1;
  }
};

const flat = () => {
  const T = new Terrain(40, 0.5);
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  return T;
};
const volume = (T) => T.h.reduce((a, b) => a + b, 0) * T.cellArea;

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
      g.showRewardedAd();
      callbacks.adStarted();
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

console.log(`\n${passed} passed`);
