// The game for the tests of the show after the shop (hq-show.js): the real valley, machines, camera, menus,
// messages, input and Game.frame() in plain Node (nothing is drawn).
import assert from 'node:assert/strict';
import { PerspectiveCamera, Vector3 } from 'three';
import { El, makeDocument } from './mini-dom.mjs';

export const nop = () => {}, pads = [], media = { reduced: false };
globalThis.window = Object.assign(new EventTarget(), { innerWidth: 1280, innerHeight: 720, matchMedia: () => ({ matches: media.reduced }) });
globalThis.document = makeDocument();
globalThis.location = { search: '', reload() {} };
Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => pads }, configurable: true });
const { boot } = await import('./stand-world.mjs');
const { Game } = await import('../src/game/game.js');
const { Meta } = await import('../src/game/meta.js');
const { Input } = await import('../src/core/input.js');
const { CameraRig } = await import('../src/core/camera.js');
const { Menus } = await import('../src/ui/menus.js');
const { Hud } = await import('../src/ui/hud.js');
const { HqShow } = await import('../src/game/hq-show.js');

export const g = boot({}), DT = 1 / 60, log = [];
const { world, jobs: J } = g, { hq } = world;
const quiet = () => new Proxy({}, { get: () => nop });
Object.assign(g, {
  camera: new PerspectiveCamera(58, 1280 / 720, 0.22, 1800), last: 0, playTime: 0, debugFixedDt: DT, touch: false,
  sky: { update: nop, sunDir: new Vector3(0.4, 0.6, 0.3).normalize() }, post: quiet(), uploads: quiet(), cockpit: quiet(),
  tutorial: { update: nop, onEnter: nop, serialize: () => ({ d: [] }) }, resetFps: nop, trackFps: nop, watchStuck: nop,
  renderer: { getContext: () => ({ isContextLost: () => true }) },
  audio: { settings: {}, play: (name) => log.push(name), setWorldPaused: nop, update: nop, updateMachine: nop },
});
world.terrain.flush = nop;
export const sdk = { playing: 0 };
Object.assign(g.sdk, { active: false, gameplayStart: () => { sdk.playing = 1; }, gameplayStop: () => { sdk.playing = 0; } });
g.input = new Input(new El('canvas'));
g.rig = new CameraRig(g.camera, world.terrain);
g.rig.buildings = [hq.building, ...world.houses, ...J.plots.map((p) => p.building)];
g.meta = new Meta(g);
g.meta.update = nop;
const el = (cls) => { const e = new El('div', { class: cls }); document.body.append(e); return e; };
g.hud = Object.assign(Object.create(Hud.prototype), {
  game: g, root: el('root'), toastsEl: el('toasts'), newsEl: el('news'), bannerEl: el('banner'), bannerTimer: 0, news: [], newsWait: 0, cardUp: null,
  refreshMeta: nop, drawMapBase: nop, hint: nop, fade: nop, update(dt) { this.updateNews(dt); },
});
g.menus = new Menus(g);
g.hqShow = new HqShow(g);
g.applyUpgrades();
g.enterVehicle(g.excavator, true);
export const show = g.hqShow;
export const puffs = [];
const { puff } = g.dirt;
g.dirt.puff = (...a) => { puffs.push(a); puff.apply(g.dirt, a); };

let clock = 1000;
export const frame = (n = 1) => { for (let i = 0; i < n; i++) g.frame(clock += DT * 1000); };
export const toasts = () => [...g.hud.toastsEl.children, ...g.hud.newsEl.children].map((d) => d.querySelector('b').textContent);
export const view = () => [...g.camera.position.toArray(), ...g.camera.quaternion.toArray(), g.camera.fov, g.camera.near];
export const seat = () => [g.active?.type, g.rig.mode, g.excavator.pos.toArray(), g.excavator.heading, g.excavator.speed, g.time];
export const near = (a, b, eps = 1e-9) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) <= eps, `${i}: ${v} for ${b[i]}`));
export const event = (type, more = {}) => { const e = Object.assign(new Event(type, { cancelable: true }), more); window.dispatchEvent(e); return e; };
export const playOut = () => { let n = 0; while (show.on && n < 1000) { frame(); n++; } return n * DT; };
