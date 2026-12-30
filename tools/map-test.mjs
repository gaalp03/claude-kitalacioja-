// The map and its waypoint in plain Node: node tools/map-test.mjs
// Markers against the real valley (every street), making room, progress, the waypoint's way, opening and
// closing with the pause state it found, and the gamepad's Back button.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const pads = [null];
globalThis.document = makeDocument({ documentElement: {} });
globalThis.window = Object.assign(new EventTarget(), { innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1 });
Object.defineProperty(globalThis, 'navigator', { value: { getGamepads: () => pads }, configurable: true });
const { boot } = await import('./stand-world.mjs');
const { WorldMap, mapPlaces, plotProgress, spread } = await import('../src/ui/world-map.js');
const { Nav } = await import('../src/game/nav.js');
const { Guide } = await import('../src/game/guide.js');
const { Menus } = await import('../src/ui/menus.js');
const { Input } = await import('../src/core/input.js');
const { Game } = await import('../src/game/game.js');
const L = await import('../src/world/layout.js');

let n = 0;
const test = (name, fn) => {
  try { fn(); n++; console.log('ok   ', name); } catch (e) { console.error('FAIL ', name, '\n', e); process.exitCode = 1; }
};
const near = (a, b, m, text) => assert.ok(Math.hypot(a.x - b.x, a.z - b.z) <= m, `${text}: ${a.x},${a.z} / ${b.x},${b.z}`);

for (const street of [0, 1, 2]) {
  const g = boot({}, { street, flatbed: true }), places = () => mapPlaces(g), at = (id) => places().find((p) => p.id === id);
  g.nav = new Nav(g);
  test(`street ${street}: every marker stands where the world has the thing`, () => {
    for (const p of g.jobs.plots) { near(at('plot-' + p.id), p.def, 0, p.id); assert.equal(at('plot-' + p.id).label, p.def.name); }
    assert.ok(g.jobs.inSpoilYard(at('spoil').x, at('spoil').z));
    near(at('plant'), L.PLANT_BAY, 0, 'loading bay');
    for (const v of g.vehicles) if (v !== g.active) near(at(v.type), v.pos, 0, v.type);
    assert.ok(!at(g.active.type), 'the machine in use is the player');
    assert.ok(!at('delivery'), 'no flatbed on the way');
    const p = g.jobs.plot, drop = at('drop');
    p.prepareElements(0);
    near(drop, p.laydownCentre, 0.01, 'where the parts are dropped');
  });
  test(`street ${street}: houses, yards and trees come from the world`, () => {
    const w = g.world;
    assert.equal(w.houses.length, 10);
    for (const h of w.houses) {
      assert.ok(h.plan.w > 7 && h.plan.roof.color, 'outline and roof');
      const c = w.colliders.find((o) => o.box && o.x === h.x && o.z === h.z);
      assert.ok(Math.abs(c.hx - h.plan.w / 2) < 0.4 && c.yaw === h.plan.yaw);
      assert.ok(!w.footprints.includes(c), 'drawn once, as a house');
    }
    assert.ok(w.footprints.length > 30 && w.footprints.every((c) => !c.tree && !c.store));
    for (const c of w.colliders) if (c.tree) assert.ok(w.woods.some((it) => it.x === c.x && it.z === c.z), 'tree on the map');
  });
  test(`street ${street}: the progress only grows, from 0 to 1`, () => {
    const p = g.jobs.plot, next = g.jobs.plots[1];
    assert.equal(plotProgress(next), 0);
    const seen = [plotProgress(p)];
    const put = (set) => { Object.assign(p, set); seen.push(plotProgress(p)); };
    put({ dug: p.digTarget, spoil: 0 }); put({ spoil: p.spoilTarget }); put({ state: 'pour', poured: 1 }); put({ poured: p.pourTarget });
    put({ state: 'cure' }); put({ state: 'delivery' });
    const parts = p.phases.flatMap((ph) => ph.elements);
    p.elements = parts.map(() => ({ state: 'laydown' }));
    p.state = p.phases[0].id;
    for (const el of p.elements) { el.state = 'placed'; seen.push(plotProgress(p)); }
    put({ state: 'finish' }); put({ state: 'done' });
    for (let i = 1; i < seen.length; i++) assert.ok(seen[i] >= seen[i - 1], seen.join(' '));
    assert.ok(seen[0] < 0.01 && seen.at(-1) === 1);
    p.elements = [];
    p.state = 'dig';
  });
}

test('markers make room for each other, the player stays put', () => {
  const list = [{ px: 100, py: 100, r: 11, w: 1e6 }, ...Array.from({ length: 6 }, (_, i) => ({ px: 100 + i % 2, py: 100 + (i >> 1), r: 15, w: i ? 1 : 6 }))];
  spread(list);
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const a = list[i], b = list[j];
    assert.ok(Math.hypot(a.px - b.px, a.py - b.py) >= a.r + b.r, `${i} and ${j}`);
  }
  assert.ok(Math.hypot(list[0].px - 100, list[0].py - 100) < 0.1);
});

// ---------- the whole thing: menus, input and game ----------
const g = boot({}, { flatbed: true }), toasts = [];
g.paused = false;
g.touch = false;
g.input = new Input(Object.assign(new EventTarget(), { hasPointerCapture: () => false }));
g.audio = { play() {}, setWorldPaused() {} };
g.sdk = Object.assign(g.sdk, { gameplayStart() { this.playing = true; }, gameplayStop() { this.playing = false; } });
g.hud = { toast: (...a) => toasts.push(a), fade() {}, goal: null };
g.rig.yaw = 0;
g.resetFps = () => {};
g.nav = new Nav(g);
g.menus = new Menus(g);
g.map = new WorldMap(g);
const guide = Object.assign(Object.create(Guide.prototype), { game: g });
const press = (code) => window.dispatchEvent(Object.assign(new Event('keydown'), { code, key: code }));
const lift = (code) => window.dispatchEvent(Object.assign(new Event('keyup'), { code, key: code }));
const frame = () => {
  g.input.update();
  if (!g.paused) g.handleGlobalInput();
  else if (g.menus.open) g.handleMenuInput();
  if (g.menus.open === 'map') g.map.update(1 / 60);
  g.input.endFrame();
};
const shown = () => document.body.querySelector('.wmap').classList.contains('show');

test('M opens and closes it, Escape closes it, and the game goes on without a stuck key', () => {
  for (const shut of ['KeyM', 'Escape']) {
    press('KeyW'); press('KeyM'); lift('KeyM'); frame();
    assert.ok(shown() && g.paused && g.menus.open === 'map' && g.sdk.playing === false);
    frame();
    assert.ok(shown(), 'one press does not close it again');
    press('KeyD'); frame(); frame();
    assert.ok(g.map.x > 0, 'D moves the view');
    press(shut); frame();
    assert.ok(!shown() && !g.paused && !g.menus.open && g.sdk.playing === true, shut);
    frame();
    assert.deepEqual([g.input.axis('move').x, g.input.axis('move').y], [0, 0]);
    assert.ok(!g.menus.open, 'and stays closed');
    lift(shut); lift('KeyW'); lift('KeyD');
    press('KeyW'); frame();
    assert.equal(g.input.axis('move').y, 1);
    lift('KeyW');
  }
});

test('from the pause menu it leads back there', () => {
  g.menus.openPause = function () { this.show('pause', '<h2>x</h2>'); };
  g.menus.openPause();
  g.map.open(() => g.menus.openPause());
  assert.ok(shown() && g.paused);
  press('KeyM'); frame(); lift('KeyM');
  assert.ok(!shown() && g.menus.open === 'pause' && g.paused);
  assert.equal(g.map.open(), false, 'not on top of a menu');
  g.menus.close();
  assert.ok(!g.paused);
});

test('no map while an ad is on its way', () => {
  g.adPending = true;
  assert.equal(g.map.open(), false);
  g.adPending = false;
  assert.ok(!g.paused && !g.menus.open);
});

test('a waypoint leads the arrow until it is reached or taken away', () => {
  g.exitVehicle(true);
  const job = guide.target();
  assert.ok(job && !job.nav);
  g.map.open();
  g.map.select('spoil');
  g.map.confirm();
  assert.equal(guide.target().label, 'Spoil Yard');
  assert.ok(guide.target().nav);
  g.map.confirm();
  assert.ok(!guide.target().nav, 'pressed again: gone');
  g.map.selectPoint(500, -20); // off the valley
  g.map.confirm();
  assert.ok(guide.target().x < L.BOUND);
  g.map.close();
  g.nav.update();
  assert.ok(g.nav.spot, 'still on the way');
  g.player.pos.set(g.nav.spot.x - 3, 0, g.nav.spot.z);
  g.nav.update();
  assert.ok(!g.nav.spot && toasts.at(-1)[0] === 'Waypoint reached');
  assert.equal(guide.target().nav, undefined);
});

test('a waypoint on a machine ends on board, and never hides what the arm or the hook works at', () => {
  g.nav.set(mapPlaces(g).find((p) => p.id === 'mixer'));
  g.mixer.pos.x += 5;
  g.nav.update();
  assert.equal(guide.target().x, g.mixer.pos.x);
  g.enterVehicle(g.mixer, true);
  g.nav.update();
  assert.ok(!g.nav.spot);
  g.exitVehicle(true);
  g.nav.set({ id: 'point', x: 60, z: 60, label: 'Waypoint' });
  g.enterVehicle(g.excavator, true);
  g.excavator.setMode('dig');
  assert.ok(!guide.target()?.nav);
  g.excavator.setMode('drive');
  assert.ok(guide.target().nav);
  g.nav.clear();
});

test('gamepad: a tap on Back opens and closes the map, holding it frees a machine, held triggers wait', () => {
  let now = 1000;
  const real = performance.now;
  performance.now = () => now;
  const pad = (...down) => { pads[0] = { connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, (_, i) => ({ pressed: down.includes(i), value: down.includes(i) ? 1 : 0 })) }; frame(); now += 50; };
  let freed = 0;
  g.recoverVehicle = () => { freed++; };
  try {
    pad(); pad(8); assert.ok(!shown()); pad(); assert.ok(shown(), 'a tap');
    pad(8); assert.ok(!shown()); pad(8); pad(); pad(); assert.ok(!shown(), 'closing does not open it again');
    pad(8); now += 700; pad(8); assert.equal(freed, 1); pad(); assert.ok(!shown(), 'held: freed, no map');
    g.stuck = true; pad(8); assert.equal(freed, 2); g.stuck = false; pad(); assert.ok(!shown(), 'stuck: at once');
    pad(8); pad(); pad(7); pad(7);
    assert.ok(g.map.s > g.map.fit, 'RT zooms');
    pad(7, 1); assert.ok(!shown() && !g.paused);
    pad(7); assert.equal(g.input.axis('move').y, 0, 'the held trigger does not drive off');
    pad(); pad(7); assert.equal(g.input.axis('move').y, 1);
    pad();
  } finally {
    performance.now = real;
    delete g.recoverVehicle;
    pads[0] = null;
  }
});
assert.equal(Game.prototype.handleMenuInput.length, 0);
console.log(n + ' passed');
