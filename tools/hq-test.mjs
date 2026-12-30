// The headquarters at the depot: five steps at a fixed price, a bigger rent box with each, kept over
// reloads and new valleys, never in the way of machines or roads. In a real valley in plain Node.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

globalThis.document = makeDocument();
globalThis.location = { search: '', reload() {} };
const { boot } = await import('./stand-world.mjs');
const { Meta } = await import('../src/game/meta.js');
const { nextGoal } = await import('../src/game/goals.js');
const { Menus, UPGRADES, PAINTS } = await import('../src/ui/menus.js');
const { segDist } = await import('../src/world/world.js');
const { ROADS, DRIVES, SPAWNS, ZONES } = await import('../src/world/layout.js');
const { HQ_STEPS } = await import('../src/world/headquarters.js');

const H = 3.6e6, PRICES = [20000, 45000, 90000, 160000, 250000], HOURS = [10, 12, 14, 16, 20, 24];
const disk = {}, g = boot(disk), { world, jobs: J } = g, { hq } = world;
g.meta = new Meta(g);
g.dirt.puff = () => {};
const others = world.colliders.filter((c) => !hq.solids.includes(c)), cabins = structuredClone(hq.solids);
const free = (v) => v.colliders.every((c) => { const p = v.toWorld(c.x, c.z); return !hq.touches(p.x, p.z, c.r); });

// ---------- buying, prices, what is built and freed ----------
J.cycle = 2; // the valley multiplier leaves the price alone
g.truck.place(-73, 53, Math.PI / 2); // behind the cabins, where the office will stand
assert.ok(free(g.truck));
for (let step = 0; step < 5; step++) {
  assert.deepEqual([g.meta.hqPrice(), g.meta.rentHours()], [PRICES[step], HOURS[step]]);
  J.money = PRICES[step] - 1;
  assert.equal(g.buyHq(), false, 'a dollar short');
  assert.deepEqual([J.money, hq.step], [PRICES[step] - 1, step]);
  const old = [...hq.group.children.map((m) => m.geometry), ...(hq.face ? [hq.face, hq.face.map] : [])], gone = new Set();
  for (const r of old) r.addEventListener('dispose', () => gone.add(r));
  J.money = PRICES[step] + 7;
  assert.equal(g.buyHq(), true);
  assert.deepEqual([J.money, g.meta.hq, hq.step, g.meta.rentHours()], [7, step + 1, step + 1, HOURS[step + 1]]);
  assert.equal(gone.size, old.length, 'what stood there is freed');
  assert.ok(hq.group.children.length <= 4 && hq.group.children.every((m) => m.isMesh), 'at most four draw calls');
  assert.equal(world.group.children.filter((o) => o === hq.group).length, 1);
  assert.deepEqual(world.colliders.filter((c) => !hq.solids.includes(c)), others, 'nothing else moved');
  assert.ok(hq.solids.every((c) => world.colliders.includes(c) && world.footprints.includes(c)));
  assert.ok(free(g.truck), 'the truck was moved out of the way');
  // off the roads, the drives, the parking bays and the machines' places
  const depot = ZONES.depot;
  for (const c of hq.solids) {
    const hx = c.hx || c.r, hz = c.hz || c.r;
    assert.ok(c.x - hx > depot.x - depot.w / 2 && c.z + hz < depot.z + depot.d / 2, 'inside the depot');
    for (const x of [-hx, 0, hx]) for (const z of [-hz, 0, hz]) {
      for (const r of [...ROADS, ...DRIVES]) assert.ok(segDist(c.x + x, c.z + z, r).d > r.w / 2 + 4, 'clear of ' + r.id);
      assert.ok(c.x + x < depot.x - 10.3 || c.z + z > depot.z, 'clear of the parking bays');
    }
  }
  for (const v of [g.mixer, g.crane]) {
    v.place(SPAWNS[v.type].x, SPAWNS[v.type].z, SPAWNS[v.type].yaw);
    assert.ok(v.colliders.every((c) => { const p = v.toWorld(c.x, c.z); return !hq.touches(p.x, p.z, c.r + 0.5); }), v.type + ' starts clear of it');
  }
}
J.money = 1e6;
assert.equal(g.buyHq(), false, 'all built');
assert.equal(J.money, 1e6);
g.player.pos.set(-73, 0, 51); // someone standing where it goes up is pushed out
world.collide(g.player.pos, 0.38);
assert.ok(!hq.touches(g.player.pos.x, g.player.pos.z, 0.37));
const print = hq.face.map.version;
hq.setColor(PAINTS[3].color);
assert.ok(hq.face.map.version > print, 'the sign follows the fleet paint');

// ---------- reload, new valley, older and damaged saves ----------
const load = (meta) => { const M = new Meta(g); M.restore(meta); return M; };
g.save.write();
assert.equal(load(JSON.parse(disk.save).meta).hq, 5, 'reload');
assert.equal(g.newValley(), true);
assert.deepEqual([JSON.parse(disk.save).jobs.cycle, load(JSON.parse(disk.save).meta).hq], [3, 5], 'new valley');
hq.set(0);
assert.deepEqual(hq.solids, cabins, 'the cabins stand as before');
for (const [saved, step] of [[undefined, 0], [-2, 0], ['x', 0], [2.7, 2], [99, 5]]) assert.equal(load({ hq: saved }).hq, step);

// ---------- the rent box ----------
const away = (M, h) => { M.rent.last = Date.now() - h * H; M.accrueRent(); return Math.round(M.rent.bank); };
const M = g.meta = load({ pf: 10000, h: 1, r: { b: 0, l: Date.now(), p: 0 } });
assert.deepEqual([M.rentPerHour(), M.rentCap(), away(M, 48)], [200, 2000, 2000], 'an older save: ten hours');
M.rent.last = Date.now() - 48 * H;
for (const price of PRICES) { J.money = price; assert.ok(g.buyHq()); }
assert.equal(Math.round(M.rent.bank), 2000, 'time before the purchase went into the small box');
assert.equal(away(M, 4), 2800, 'on top of what was in it');
assert.equal(away(M, 48), 4800, 'twenty-four hours');
assert.equal(M.tomorrow().rent, 4800);

// ---------- goal chip, shop and calendar ----------
M.hq = 0;
J.money = 21000;
g.upgrades = {};
assert.equal(nextGoal(g).kind, 'upgrade');
g.upgrades = Object.fromEntries(UPGRADES.map((u) => [u.id, u.prices.length]));
let o = nextGoal(g);
assert.deepEqual([o.kind, o.id, o.title, o.need, o.ready], ['hq', 'hq', 'Brick office', 20000, true]);
M.hq = 4;
o = nextGoal(g);
assert.deepEqual([o.title, o.need, o.have, o.ready], ['Clock tower', 250000, 21000, false]);
M.hq = 5;
assert.notEqual(nextGoal(g).kind, 'hq');
const menu = Object.assign(Object.create(Menus.prototype), { game: Object.assign(g, { input: { keyLabel: (code) => code.slice(3) } }), box: { querySelector: () => null, querySelectorAll: () => [] }, bind() {}, show(_, html) { this.html = html; } });
const row = (step, money, bought) => {
  M.hq = step;
  J.money = money;
  menu.openShop(null, bought);
  return menu.html.match(/<div class="shop-item[^>]*><div class="si-hq">[\s\S]*?<\/button><\/div>/)[0];
};
assert.match(row(0, 20000), /Headquarters.*Brick office.*Level 0 \/ 5.*10 h → <b>12 h of rent while away.*data-hq="hq" >\$20,000</s);
assert.match(row(3, 159999, 'hq'), /bought.*Forecourt.*16 h → <b>20 h.*Built: Glass front.*disabled>\$160,000</s);
assert.match(row(5, 1e6), /Clock tower.*Level 5 \/ 5.*24 h of rent.*disabled>Maxed/s);
g.sdk.active = false;
M.checkDay();
for (const step of [0, 5]) {
  M.hq = step;
  menu.openDaily();
  assert.ok(menu.html.includes(`up to ${HOURS[step]} hours`), 'the calendar names the real hours');
}
assert.equal(HQ_STEPS.length, 5);
console.log('headquarters: ok');
