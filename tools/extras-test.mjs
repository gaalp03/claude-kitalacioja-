// Extras for finished houses: bought in order at the right price, raise the rent for good, come back
// after a reload without being charged again, and keep off the path, the resident and the driveway.
// Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Scene, Vector3, Vector4 } from 'three';
import { Traffic } from '../src/game/traffic.js';
import { Game } from '../src/game/game.js';
import { Jobs } from '../src/game/jobs.js';
import { Meta } from '../src/game/meta.js';
import { EXTRAS } from '../src/game/extras.js';
import { nextGoal } from '../src/game/goals.js';
import { SaveSystem } from '../src/core/save.js';
import { formatMoney } from '../src/core/util.js';
import { Menus, UPGRADES, PAINTS } from '../src/ui/menus.js';
import { Terrain, MAT } from '../src/world/terrain.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const flat = () => {
  const T = new Terrain();
  T.generate((x, z, o) => { o.h = 0; o.mat = MAT.GRASS; });
  return T;
};
// A page load: everything comes from what `store` holds.
function boot(store, street = 0) {
  const g = Object.assign(Object.create(Game.prototype), {
    scene: new Scene(), puffs: 0, sounds: [], vehicles: [], active: null, player: { pos: { x: 0, z: 0 } }, settings: { quality: 'high' },
    world: { street, terrain: flat(), colliders: [], terrainMaterial: { userData: { uPit: { value: new Vector4() }, uPitY: { value: 0 }, uPitOn: { value: 0 } } } },
    audio: { play: (id) => g.sounds.push(id) }, rig: { shake: 0 }, hint() {}, tutorial: { serialize: () => ({ d: [] }) },
    upgrades: {}, newKit: {}, paint: 'yellow', ownedPaints: ['yellow'], playTime: 0,
    sdk: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => !!store.set(k, v) },
  });
  g.dirt = { receivers: new Set(), impact() {}, goldSparks() {}, clearConfetti() {}, puff() { g.puffs++; } };
  g.jobs = new Jobs(g);
  g.meta = new Meta(g);
  g.save = new SaveSystem(g);
  const data = g.save.load();
  if (data) {
    g.jobs.restore(data.jobs);
    g.meta.restore(data.meta);
  }
  return g;
}
const build = (g, i) => {
  const p = g.jobs.plots[i];
  g.jobs.fastForward(p, { ph: 0, el: [] }, true);
  g.meta.onHouseBuilt(g.jobs.contractPay(p));
  return p;
};
const shape = (p) => p.extraParts.children.map((m) => Array.from(m.geometry.attributes.position.array));

// ---------- order, price, rent, too little money ----------
for (const cycle of [0, 2]) {
  const g = boot(new Map()), J = g.jobs;
  J.cycle = cycle;
  const p = build(g, 2), contract = Math.round(15000 * (1 + 0.25 * cycle)), base = g.meta.rentPerHour();
  assert.equal(base, Math.round(contract * 0.02));
  assert.equal(p.extras, 0);
  assert.equal(p.extraParts, null);
  assert.deepEqual(EXTRAS.map((x) => x.id), ['garden', 'terrace', 'solar']);
  [0.15, 0.25, 0.4].forEach((share, i) => {
    const price = Math.round(contract * share), colliders = g.world.colliders.length;
    J.money = price - 1;
    assert.equal(g.buyExtra('C'), false, 'too little money');
    assert.deepEqual([J.money, p.extras, g.puffs], [price - 1, i, g.puffs]);
    J.money = price + 5;
    g.puffs = 0;
    g.sounds.length = 0;
    g.save.urgent = false;
    const old = p.extraParts;
    let freed = 0;
    old?.children.forEach((m) => m.geometry.addEventListener('dispose', () => freed++));
    const parts = old?.children.length ?? 0;
    assert.equal(g.buyExtra('C'), true);
    assert.deepEqual([J.money, p.extras], [5, i + 1]);
    assert.ok(g.puffs > 0 && g.sounds.length > 0 && g.save.urgent, 'puff, sound and a save');
    assert.equal(freed, parts, 'the step before is released');
    assert.ok(!old || !old.parent);
    assert.equal(g.world.colliders.length, colliders, 'nothing solid');
    assert.ok(Math.abs(g.meta.rentPerHour() - contract * 0.02 * (1 + 0.5 * (i + 1))) <= 0.5, 'half of the base rent more');
    assert.equal(g.meta.houseRent(p), g.meta.rentPerHour());
  });
  J.money = 1e6;
  assert.equal(g.buyExtra('C'), false, 'nothing left');
  assert.equal(g.buyExtra('A'), false, 'not built yet');
  assert.equal(g.buyExtra('nope'), false);
  assert.equal(J.money, 1e6);
}

// rent that came in before the purchase is paid at the old rate
{
  const g = boot(new Map());
  build(g, 0);
  g.jobs.money = 1e5;
  g.meta.rent.last = Date.now() - 2 * 3.6e6;
  g.buyExtra('A');
  assert.ok(Math.abs(g.meta.rent.bank - 2 * 180) < 1);
}

function driveways(g) {
  g.camera = { position: new Vector3(80, 5, 80) };
  const traffic = new Traffic(g);
  traffic.park(new Vector3(80, 0, 81));
  return traffic.parked.filter(p => p.root.visible).map(({ root }) => {
    assert.equal(root.children.length, 1);
    return [root.position.toArray(), root.children[0].geometry.attributes.color.array];
  });
}

// ---------- reload, older saves, next valley ----------
{
  const store = new Map();
  let g = boot(store);
  for (let i = 0; i < 6; i++) build(g, i);
  g.jobs.current = 6;
  g.jobs.money = 1e5;
  for (const id of 'ABBFFF') assert.equal(g.buyExtra(id), true);
  const cars = driveways(g);
  assert.equal(cars.length, 6);
  const steps = [1, 2, 0, 0, 0, 3], { money } = g.jobs, rent = g.meta.rentPerHour(), looks = [0, 1, 5].map((i) => shape(g.jobs.plots[i]));
  for (let n = 0; n < 2; n++) {
    g.save.write();
    g = boot(store);
    assert.deepEqual(driveways(g), cars);
    assert.deepEqual(g.jobs.plots.map((p) => p.extras), steps);
    assert.deepEqual([g.jobs.money, g.meta.rentPerHour()], [money, rent], 'never charged or counted twice');
    assert.deepEqual([0, 1, 5].map((i) => shape(g.jobs.plots[i])), looks, 'the same extras in the same place');
  }
  const [key, text] = [...store][0], saved = JSON.parse(text);
  for (const [x, want] of [[undefined, 0], [null, 0], ['x', 0], [-1, 0], [99, 3]]) {
    const plots = saved.jobs.plots.map((p) => ({ ...p, x }));
    assert.deepEqual(boot(new Map([[key, JSON.stringify({ ...saved, jobs: { ...saved.jobs, plots } })]])).jobs.plots.map((p) => p.extras), Array(6).fill(want), `saved as ${x}`);
  }

  const { location } = globalThis;
  globalThis.location = { reload() {} };
  try {
    assert.equal(g.newValley(), true);
  } finally {
    if (location) globalThis.location = location; else delete globalThis.location;
  }
  g = boot(store);
  assert.deepEqual([g.jobs.cycle, g.jobs.money, g.meta.rentPerHour()], [1, money, rent], 'the rent comes along');
  assert.ok(g.jobs.plots.every((p) => p.extras === 0 && !p.extraParts), 'the houses do not');
  assert.deepEqual(driveways(g), []);
  const before = g.meta.portfolio;
  const p = build(g, 0);
  assert.equal(g.jobs.extraPrice(p), Math.round(11250 * 0.15), 'prices follow the contract');
  g.buyExtra('A');
  assert.equal(g.meta.portfolio, before + 11250 * 1.5);
}

// ---------- few meshes, inside the lot, off the path, the resident's spot and the driveway ----------
for (const street of [0, 1, 2]) {
  const g = boot(new Map(), street);
  for (let i = 0; i < 6; i++) {
    const p = build(g, i), { W, D } = p.design, v = new Vector3();
    p.setExtras(3);
    p.group.updateMatrixWorld(true);
    assert.ok(p.extraParts.children.length <= 3 && p.extraParts.children.filter((m) => m.castShadow).length <= 1, `${p.id}: at most 4 draws with the shadow`);
    const stand = p.toLocal(p.home.spot.x, p.home.spot.z);
    const gates = p.elements.filter(({ e }) => e.side === 'front' && e.kind === 'wall').flatMap(({ e }) => e.openings.filter((o) => o[4] !== 'window').map((o) => [e.pos[0] - e.len / 2 + o[0], o[1] / 2]));
    let roof = 0;
    for (const m of p.extraParts.children) {
      const { position } = m.geometry.attributes;
      for (let k = 0; k < position.count; k++) {
        v.fromBufferAttribute(position, k).applyMatrix4(m.matrixWorld);
        const { x, z } = p.toLocal(v.x, v.z), y = v.y - p.lotLevel, at = `${p.id}: ${x.toFixed(2)} ${y.toFixed(2)} ${z.toFixed(2)}`;
        assert.ok(Math.abs(x) <= p.def.lotW / 2 && Math.abs(z) <= p.def.lotD / 2, `${at} is outside the lot`);
        if (y > 2.6) { roof++; continue; }
        assert.ok(Math.abs(x) > W / 2 - 0.01 || Math.abs(z) > D / 2, `${at} is inside the house`);
        assert.ok(z < D / 2 || Math.abs(x) > 0.56, `${at} is on the garden path`);
        assert.ok(Math.hypot(x - stand.x, z - stand.z) > 0.45, `${at} is where the resident stands`);
        assert.ok(z < p.def.lotD / 2 - 1.5 || Math.abs(x) > 2.6, `${at} is on the driveway`);
        for (const [c, half] of gates) assert.ok(z < D / 2 || z > D / 2 + 1.5 || Math.abs(x - c) > half, `${at} blocks a door`);
      }
    }
    assert.ok(roof > 100, `${p.id}: panels on the roof`);
  }
}

// ---------- the goal chip and the shop ----------
{
  const g = boot(new Map());
  build(g, 0);
  build(g, 1);
  g.jobs.money = 1400;
  assert.equal(nextGoal(g).kind, 'upgrade', 'upgrades first');
  g.upgrades = Object.fromEntries(UPGRADES.map((u) => [u.id, u.prices.length]));
  assert.equal(nextGoal(g).kind, 'hq', 'then the headquarters');
  g.meta.hq = 5;
  let o = nextGoal(g);
  assert.deepEqual([o.kind, o.id, o.title, o.place, o.need, o.ready], ['extra', 'A', 'Garden', 'Maple Bungalow', 1350, true]);
  g.buyExtra('A');
  o = nextGoal(g);
  assert.deepEqual([o.id, o.need, o.ready], ['B', 1575, false]);
  g.jobs.plots.forEach((p) => { if (p.state === 'done') p.setExtras(2); });
  assert.deepEqual([nextGoal(g).kind, nextGoal(g).need], ['paint', 3000], 'a cheaper paint goes first');
  g.ownedPaints = PAINTS.map((p) => p.id);
  assert.deepEqual([nextGoal(g).kind, nextGoal(g).need], ['extra', 3600]);
  g.jobs.plots.forEach((p) => { if (p.state === 'done') p.setExtras(3); });
  assert.equal(nextGoal(g).kind, 'level');

  g.jobs.plots[0].setExtras(1);
  g.jobs.money = 2250;
  const input = { keyLabel: (code) => code.slice(3) };
  const menu = Object.assign(Object.create(Menus.prototype), { game: Object.assign(g, { input }), box: { querySelector: () => null, querySelectorAll: () => [] }, bind() {}, show(_, html) { this.html = html; } });
  menu.openShop(null, 'A');
  const rows = menu.html.match(/<div class="shop-item[\s\S]*?<\/button><\/div>/g).filter((r) => r.includes('data-extra'));
  assert.equal(rows.length, 2, 'finished houses only');
  assert.match(rows[0], /Maple Bungalow.*Terrace.*Level 1 \/ 3.*\$270 → <b>\$360\/h rent.*Built: Garden/s);
  assert.ok(rows[0].includes(`data-extra="A" >${formatMoney(2250)}<`));
  assert.match(rows[1], /Corner Garage.*Level 3 \/ 3.*disabled>Maxed/s);
  assert.ok(!(menu.game = Object.assign(boot(new Map()), { input }), menu.openShop(), menu.html).includes('Your houses'), 'no empty section');
}
