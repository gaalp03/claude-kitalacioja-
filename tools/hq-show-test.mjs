// A new step of the headquarters is shown to the player who paid for it: when the shop closes the camera
// flies there, the old building stands, the new part goes up, and the view is back as it was. The real
// valley, machines, camera, menus, input and Game.frame() in plain Node (nothing is drawn).
import assert from 'node:assert/strict';
import { PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { El, makeDocument } from './mini-dom.mjs';

const nop = () => {}, pads = [];
let reduced = false;
globalThis.window = Object.assign(new EventTarget(), { innerWidth: 1280, innerHeight: 720, matchMedia: () => ({ matches: reduced }) });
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
const { HqShow, hqCamera, FLY, BEFORE, AFTER } = await import('../src/game/hq-show.js');

const g = boot({}), { world, jobs: J } = g, { hq } = world, DT = 1 / 60;
const quiet = () => new Proxy({}, { get: () => nop }), log = [];
Object.assign(g, {
  camera: new PerspectiveCamera(58, 1280 / 720, 0.22, 1800), last: 0, playTime: 0, debugFixedDt: DT, touch: false,
  sky: { update: nop, sunDir: new Vector3(0.4, 0.6, 0.3).normalize() }, post: quiet(), uploads: quiet(), cockpit: quiet(),
  tutorial: { update: nop, onEnter: nop, serialize: () => ({ d: [] }) }, resetFps: nop, trackFps: nop, watchStuck: nop,
  renderer: { getContext: () => ({ isContextLost: () => true }) },
  audio: { settings: {}, play: (name) => log.push(name), setWorldPaused: nop, update: nop, updateMachine: nop },
});
world.terrain.flush = nop;
let playing = 0;
Object.assign(g.sdk, { active: false, gameplayStart: () => { playing = 1; }, gameplayStop: () => { playing = 0; } });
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
const show = g.hqShow, setStep = hq.set.bind(hq);
hq.set = (n) => { log.push('hq' + n); setStep(n); };
const puffs = [], { puff } = g.dirt;
g.dirt.puff = (...a) => { puffs.push(a); puff.apply(g.dirt, a); };

let clock = 1000;
const frame = (n = 1) => { for (let i = 0; i < n; i++) g.frame(clock += DT * 1000); };
const toasts = () => [...g.hud.toastsEl.children, ...g.hud.newsEl.children].map((d) => d.querySelector('b').textContent);
const view = () => [...g.camera.position.toArray(), ...g.camera.quaternion.toArray(), g.camera.fov, g.camera.near];
const seat = () => [g.active?.type, g.rig.mode, g.excavator.pos.toArray(), g.excavator.heading, g.excavator.speed, g.time];
const near = (a, b, eps = 1e-9) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) <= eps, `${i}: ${v} for ${b[i]}`));
const event = (type, more = {}) => { const e = Object.assign(new Event(type, { cancelable: true }), more); window.dispatchEvent(e); return e; };
// from step `at`: opens the shop, buys `n` steps, closes it
function visit(at, n) {
  setStep(g.meta.hq = at);
  g.hud.news.length = g.hud.newsWait = show.told = 0; // (in the game no step is ever sold again)
  g.hud.toastsEl.nodes = [];
  J.money = 1e6;
  frame(40);
  g.menus.openShop();
  frame(3);
  puffs.length = 0; // no more exhaust
  for (let i = 0; i < n; i++) assert.ok(g.buyHq());
  assert.equal(show.on, false, 'not behind the shop');
  assert.equal(puffs.length, 0);
  log.length = 0;
  const before = { view: view(), seat: seat() };
  g.menus.close();
  return before;
}
const playOut = () => { let n = 0; while (show.on && n < 1000) { frame(); n++; } return n * DT; };

// `--part=0`: how it runs, `--part=1`: what is in the picture (all without it)
const part = process.argv.find((x) => x.startsWith('--part='))?.slice(7);
if (part !== '1') {
  // ---------- one step and two steps: order, length, exactly the view and seat of before ----------
  frame(5);
  const whole = FLY * 2 + BEFORE + AFTER;
  assert.ok(BEFORE + AFTER > 2.5 && BEFORE + AFTER < 3.5, 'about three seconds in front of the building');
  for (const [at, n, name] of [[0, 1, 'Brick office'], [1, 2, 'Second storey · Glass front'], [4, 1, 'Clock tower']]) {
    const before = visit(at, n);
    assert.ok(show.on && g.paused && !playing && document.body.classList.contains('hq-show'));
    near(view(), before.view);
    assert.deepEqual([log.join(), hq.step], ['uiClose,hq' + at, at], 'first what was there before');
    const built = Math.round((FLY + BEFORE) / DT);
    g.hud.toast('Paid', 'in the meantime', 'money'); // must not run out unseen
    frame(built - 2);
    assert.equal(hq.step, at);
    assert.deepEqual([show.title.textContent, puffs.length], ['', 0]);
    assert.deepEqual(toasts(), []);
    frame(4);
    assert.deepEqual([hq.step, show.title.textContent], [at + n, name], 'then the new part with its name');
    assert.ok(puffs.length > 5 && log.includes('placed') && log.includes('stageDone'), 'with dust and sound');
    assert.equal(log.filter((x) => x.startsWith('hq')).join(), `hq${at},hq${at + n}`, 'once, from the first state to the last');
    assert.ok(g.camera.position.distanceTo(show.shot.eye) < show.shot.dist * 0.07 + 0.01, 'the camera stands in front of it');
    const dust = g.dirt.dustList[g.dirt.dustCount - 1], { life } = dust;
    frame();
    assert.ok(dust.life > life, 'the dust moves');
    assert.deepEqual(seat(), before.seat, 'the machine stands still');
    const total = (built + 3) * DT + playOut();
    assert.ok(Math.abs(total - whole) < 0.05, `${total} s for ${whole}`);
    assert.ok(!g.paused && playing && !document.body.classList.contains('hq-show'));
    near(view(), before.view, 1e-6);
    assert.deepEqual(seat().slice(0, 4), before.seat.slice(0, 4));
    assert.deepEqual(toasts(), ['Paid'], 'the other message has its time now');
    frame(400);
    assert.ok(!toasts().includes(name.split(' · ').at(-1)), 'its name was told');
    g.menus.openShop();
    g.menus.close();
    assert.equal(show.on, false, 'shown once');
  }

  // ---------- any key, click, tap or gamepad button ends it, even on the first frame, and does nothing else ----------
  const pad = { connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })) };
  const press = (i, on) => { pad.buttons[i] = { pressed: on, value: +on }; };
  const canvas = g.input.dom, skips = {
    'key F (get out)': () => { event('keydown', { code: 'KeyF', key: 'f' }); return () => event('keyup', { code: 'KeyF' }); },
    'Escape (pause)': () => { event('keydown', { code: 'Escape', key: 'Escape' }); return () => event('keyup', { code: 'Escape' }); },
    'key M (map)': () => { event('keydown', { code: 'KeyM', key: 'm' }); return () => event('keyup', { code: 'KeyM' }); },
    'key W (drive)': () => { event('keydown', { code: 'KeyW', key: 'w' }); return () => event('keyup', { code: 'KeyW' }); },
    'a key without a job': () => { event('keydown', { code: 'KeyB', key: 'b' }); return nop; },
    ...Object.fromEntries(['mouse', 'touch'].map((pointerType) => [pointerType, () => {
      let reached = 0;
      const count = () => reached++, types = ['pointerdown', 'pointerup', 'click'];
      for (const type of types) window.addEventListener(type, count);
      event('pointerdown', { pointerType, pointerId: 1 });
      return () => {
        event('pointerup', { pointerType, pointerId: 1 });
        event('click');
        assert.equal(reached, 0, 'no button below gets the press');
        event('pointerdown', { pointerType, pointerId: 1 });
        event('click');
        assert.equal(reached, 2, 'the next one works again');
        for (const type of types) window.removeEventListener(type, count);
      };
    }])),
    ...Object.fromEntries([0, 1, 3, 7, 8, 9, 14].map((i) => ['gamepad button ' + i, () => { press(i, true); return () => press(i, false); }])),
  };
  for (const first of [true, false]) for (const [name, skip] of Object.entries(skips)) {
    if (name.startsWith('gamepad')) pads[0] = pad;
    const before = visit(2, 1);
    if (!first) frame(Math.round((FLY + BEFORE + 0.5) / DT));
    assert.ok(show.on, name);
    const release = skip();
    frame();
    assert.equal(show.on, false, name);
    near(view(), before.view, 1e-6);
    assert.equal(hq.step, 3, name);
    frame(3);
    release();
    frame(3);
    assert.deepEqual([g.menus.open, g.active, g.paused, g.switching, g.rig.mode], [null, g.excavator, false, null, 'orbit'], name + ' does nothing else');
    assert.ok(Math.hypot(...before.seat[2].map((v, i) => v - g.excavator.pos.getComponent(i))) < 1e-3, name + ' moves nothing');
    frame(200);
    assert.equal(toasts().includes('Glass front'), first, 'what was not shown is said');
    pads.length = 0;
    frame(2);
  }
  // the button that closed the shop is still down: that is no press
  pads[0] = pad;
  press(1, true);
  frame();
  visit(2, 1);
  frame(5);
  assert.ok(show.on);
  press(1, false);
  frame(5);
  event('keydown', { code: 'Enter', key: 'Enter', repeat: true });
  assert.ok(show.on);
  playOut();
  pads.length = 0;

  // ---------- the other views, on foot, reduced motion, a turned phone ----------
  for (const mode of ['cab', 'hook']) {
    if (mode === 'hook') { g.enterVehicle(g.crane, true); g.crane.setMode?.('work'); }
    g.rig.mode = mode;
    g.rig.snap();
    const before = visit(0, 1);
    if (mode === 'hook') near(view(), before.view); // out of the cab it is a cut
    const s = playOut();
    assert.ok(Math.abs(s - (mode === 'cab' ? BEFORE + AFTER : whole)) < 0.05, mode + ' ' + s);
    near(view(), before.view, 0.02); // the operator breathes
    assert.equal(g.rig.mode, mode);
    g.rig.mode = 'orbit';
  }
  g.enterVehicle(g.excavator, true);
  reduced = true;
  let before = visit(0, 1);
  frame();
  near(g.camera.position.toArray(), show.shot.eye.toArray(), 1e-6);
  frame(100);
  near(g.camera.position.toArray(), show.shot.eye.toArray(), 1e-6);
  assert.ok(Math.abs(playOut() + 101 * DT - BEFORE - AFTER) < 0.05, 'cuts, and stands as long');
  near(view(), before.view, 1e-6);
  reduced = false;
  visit(4, 1);
  frame(80);
  const wide = show.shot.dist;
  g.camera.aspect = 390 / 844;
  frame();
  assert.notEqual(show.shot.dist, wide, 'turned: framed afresh');
  playOut();
  g.camera.aspect = 1280 / 720;

  // ---------- when it does not play: the text alone, nothing later ----------
  g.enterVehicle(g.excavator, true);
  const cases = {
    'a load on the hook': [() => { g.crane.load = {}; }, () => { g.crane.load = null; }],
    handover: [() => { g.handovers = [{ elapsed: 0 }]; g.updateHandover = nop; }, () => { g.handovers = []; delete g.updateHandover; }],
    'ad asked for': [() => { g.adPending = true; }, () => { g.adPending = false; }],
    'flatbed unloading': [() => { g.delivery.state = 'unloading'; }, () => { g.delivery.state = 'idle'; }],
    'changing machines': [() => { g.moving = true; }, () => { g.moving = false; }],
  };
  for (const [name, [on, off]] of Object.entries(cases)) {
    setStep(g.meta.hq = 1);
    show.told = 0;
    frame(200);
    g.hud.toastsEl.nodes = [];
    J.money = 1e6;
    g.menus.openShop();
    assert.ok(g.buyHq() && g.buyHq());
    on();
    puffs.length = 0;
    g.menus.close();
    assert.equal(show.on, false, name);
    assert.deepEqual([hq.step, g.paused], [3, false], name);
    assert.ok(puffs.length, 'dust as before');
    off();
    const said = new Set();
    for (let i = 0; i < 400; i++) { frame(); toasts().forEach((x) => said.add(x)); }
    assert.deepEqual([...said], ['Second storey', 'Glass front'], name);
    assert.equal(show.on, false, name + ': not later either');
  }

  // ---------- a hidden tab, an ad or a menu in the middle of it ----------
  for (const [stop, go] of [
    [() => { g.inactive = true; g.updatePause(); }, () => { g.inactive = false; g.updatePause(); }],
    [() => g.setPaused(true, true), () => g.setPaused(false, true)],
    [() => g.menus.openPause(), () => g.menus.close()],
  ]) {
    before = visit(3, 1);
    frame(70);
    stop();
    assert.deepEqual([show.on, g.paused, hq.step, playing], [false, true, 4, 0]);
    near(view(), before.view, 1e-6);
    go();
    frame();
    assert.deepEqual([show.on, g.paused, playing], [false, false, 1]);
  }
}

if (part !== '0') {
  // ---------- the picture: every point of the building inside it, above the caption, nothing in front ----------
  const ray = new Raycaster(), v = new Vector3(), to = new Vector3();
  const CROWD = [[-66, 40, Math.PI], [-73, 36, 0.6], [-70, 33, 1.5], [-80, 34, -0.7]];
  for (const [w, h, px] of [[1280, 720, 120], [900, 510, 100], [844, 390, 96], [390, 844, 130]]) {
    const cam = new PerspectiveCamera(58, w / h, 0.22, 1800);
    for (const crowd of [false, true]) {
      if (crowd) [g.crane, g.truck, g.mixer, g.excavator].forEach((m, i) => m.place(...CROWD[i]));
      for (let step = 1; step <= 5; step++) {
        const shot = hqCamera(g, step - 1, step, w / h), label = `${w}x${h} step ${step} ${crowd}`;
        assert.equal(shot.hidden, 0, label);
        cam.position.copy(shot.eye);
        cam.quaternion.copy(shot.quat);
        cam.updateMatrixWorld();
        for (const s of [step - 1, step]) {
          setStep(s);
          hq.group.updateMatrixWorld(true);
          for (const m of hq.group.children) {
            const p = m.geometry.attributes.position;
            for (let i = 0; i < p.count; i++) {
              v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld);
              if (i % 97 === 0 && s === step) {
                ray.set(shot.eye, to.subVectors(v, shot.eye).normalize());
                ray.far = shot.eye.distanceTo(v) - 0.3;
                const machines = g.vehicles.map((x) => x.root).filter((r) => !shot.inTheWay.includes(r));
                const hit = ray.intersectObjects(machines, true)[0];
                assert.ok(!hit, label + ' machine in front');
              }
              v.project(cam);
              assert.ok(Math.abs(v.x) < 1 && v.y < 1 && v.y > -1 + (2 * px) / h, `${label} (${s}): ${v.x.toFixed(2)} ${v.y.toFixed(2)}`);
            }
          }
        }
      }
    }
  }
}
console.log('headquarters show: ok');
process.exit(0);
