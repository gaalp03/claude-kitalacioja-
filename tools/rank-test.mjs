// The builder ranks' equipment: a career from level 1 to 21 on a real valley with the real Meta. Every named
// rank from Operator on brings one piece, once, on all four machines; also after a jump, a reload and in the
// next valley. Fits past every moving part and stays out of the cab view. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
const before = { document: globalThis.document, location: Object.getOwnPropertyDescriptor(globalThis, 'location') };
globalThis.document = makeDocument();
Object.defineProperty(globalThis, 'location', { value: { reload() {} }, configurable: true });

const { Box3, Vector3 } = await import('three');
const { boot, fitAll } = await import('./stand-world.mjs');
const { Meta, rankFor } = await import('../src/game/meta.js');
const { RANK_GEAR, nextGear } = await import('../src/vehicles/rank-gear.js');
const { PAINTS } = await import('../src/ui/menus.js');
const { applyGrime } = await import('../src/vehicles/grime.js');
const { Game } = await import('../src/game/game.js');

const MACHINES = ['excavator', 'truck', 'mixer', 'crane'], LEVELS = [4, 6, 9, 12, 16, 21];
const earnedFor = (level) => Math.ceil(4000 * (level - 1) ** 1.6) + 1;

// as in Game.bootGame(): worn copies, the career from the save, then the equipment and the paint
function start(disk, saved = null) {
  const g = boot(disk, { flatbed: true });
  for (const v of [...g.vehicles, g.delivery]) applyGrime(v.root, g.world.tex.macro, v.mud);
  g.banners = [];
  g.hud = new Proxy({}, { get: (_, k) => (k === 'reward' ? (kind, show) => show() : k === 'banner' ? (title, text) => g.banners.push({ title, text }) : () => {}) });
  g.meta = new Meta(g);
  if (saved) g.meta.restore(saved);
  g.meta.start(!saved);
  g.applyRank();
  g.applyPaint(g.paint);
  return g;
}
// what a machine shows right now: ids of the pieces, from what is drawn of its meshes
function worn(v) {
  const ids = [];
  for (const m of v.rankGear) {
    const { count } = m.geometry.drawRange;
    if (!m.visible) continue;
    for (const p of m.userData.gear.pieces) {
      if (p.start + p.count <= count) ids.push(p.id);
      else assert.ok(p.start >= count, `${v.type}: ${p.id} is not cut in half`);
    }
  }
  return [...new Set(ids)];
}
const due = (level) => RANK_GEAR.filter((p) => p.level <= level).map((p) => p.id);
const check = (g, level, label) => {
  for (const type of MACHINES) assert.deepEqual(worn(g[type]).sort(), due(level).sort(), `${label}: ${type} at level ${level}`);
};

try {
  assert.deepEqual(RANK_GEAR.map((p) => p.level), LEVELS);
  for (const { level } of RANK_GEAR) assert.notEqual(rankFor(earnedFor(level)).name, rankFor(earnedFor(level - 1)).name, 'a piece comes with a new rank name');

  // ---------- level by level ----------
  let g = start({});
  check(g, 1, 'new player');
  assert.equal(nextGear(1).level, 4);
  for (let level = 2; level <= 21; level++) {
    const had = worn(g.truck);
    g.banners.length = 0;
    g.jobs.earned = earnedFor(level);
    g.meta.checkRank();
    g.meta.checkRank(); // one second later: nothing new
    check(g, level, 'career');
    const piece = RANK_GEAR.find((p) => p.level === level);
    assert.deepEqual(worn(g.truck).filter((id) => !had.includes(id)), piece ? [piece.id] : []);
    assert.equal(g.banners.length, 1);
    for (const p of RANK_GEAR) assert.equal(g.banners[0].text.includes('New on all your machines: ' + p.title), p === piece, `the banner of level ${level} and ${p.id}`);
  }
  assert.equal(nextGear(21), null);
  for (const v of g.vehicles) {
    const all = v.rankGear.flatMap((m) => m.userData.gear.pieces.map((p) => p.id));
    assert.deepEqual([...new Set(all)].sort(), due(21).sort());
    assert.ok(v.rankGear.length <= 2, v.type + ': at most two draw calls');
    for (const m of v.rankGear) assert.ok(!m.castShadow && !Array.isArray(m.material), 'none of them in the shadow pass');
  }
  assert.ok(!g.delivery.rankGear, 'the flatbed belongs to somebody else');

  // ---------- the guards follow the paint, nothing else does ----------
  for (const id of ['blue', 'gold', 'yellow']) {
    g.applyPaint(id);
    const p = PAINTS.find((x) => x.id === id);
    for (const v of g.vehicles) for (const m of v.rankGear) {
      const { color } = m.geometry.attributes, { fleet } = m.userData.gear, want = v.livery[0].color.clone();
      if (id !== 'yellow') want.setHex(p.color);
      for (const [from] of fleet) assert.ok(Math.abs(color.getX(from) - want.r) + Math.abs(color.getZ(from) - want.b) < 1e-5, `${v.type} guards in ${id}`);
    }
  }

  // ---------- room for everything that moves ----------
  // boxes of the pieces themselves, in the frame of the machine half they sit on
  const boxes = (m) => {
    const p = m.geometry.attributes.position, out = [];
    for (const piece of m.userData.gear.pieces) {
      const b = new Box3(), at = new Vector3();
      for (let i = piece.start; i < piece.start + piece.count; i++) b.expandByPoint(at.fromBufferAttribute(p, i));
      out.push({ id: piece.id, b });
    }
    return out;
  };
  for (const v of [g.excavator, g.crane]) {
    const [low, top] = v.rankGear;
    const reach = v === g.crane ? 3.75 : 2.55, axis = v === g.crane ? -1.4 : 0; // of the slewing house, from its axis
    const p = low.geometry.attributes.position, floor = v.house.position.y + (v === g.crane ? -0.03 : 0);
    for (let i = 0; i < p.count; i++) {
      const under = Math.hypot(p.getX(i), p.getZ(i) - axis) < reach;
      if (under) assert.ok(p.getY(i) < floor, `${v.type}: the house slews over the chassis' equipment (${p.getY(i).toFixed(3)})`);
    }
    for (const { id, b } of boxes(top)) assert.ok(b.min.y > (v === g.crane ? 0.1 : 0), `${v.type} ${id}: clear of the chassis`);
    // the boom moves up and down in its own slot
    const slot = v === g.crane ? [-0.25 - 0.47, -0.25 + 0.47, -1.5] : [-0.2 - 0.29, -0.2 + 0.29, 0.6], q = top.geometry.attributes.position;
    for (let i = 0; i < q.count; i++) assert.ok(!(q.getX(i) > slot[0] && q.getX(i) < slot[1] && q.getZ(i) > slot[2]), v.type + ': clear of the boom');
  }
  // dump truck: at every tip and body level the bed stays clear of the equipment on the cab
  for (const level of [0, 3]) {
    fitAll(g, level);
    for (const tip of [0, 0.2, 0.5, 0.9]) {
      g.truck.bed.rotation.x = -tip;
      g.truck.root.updateMatrixWorld(true);
      const inv = g.truck.body.matrixWorld.clone().invert();
      let front = -Infinity;
      g.truck.bed.traverse((o) => {
        if (!o.isMesh || !o.visible || o === g.truck.heap.mesh) return;
        const p = o.geometry.attributes.position, m = inv.clone().multiply(o.matrixWorld), at = new Vector3();
        for (let i = 0; i < p.count; i++) if (at.fromBufferAttribute(p, i).applyMatrix4(m).y > 3.2) front = Math.max(front, at.z);
      });
      assert.ok(front < 2.44, `level ${level}, tipped ${tip}: the bed ends at ${front.toFixed(2)}, the sign starts at 2.44`);
    }
    g.truck.bed.rotation.x = 0;
  }

  // ---------- cab view: the seat's own machine takes it off, the others keep it ----------
  Object.assign(g, { active: g.truck, camera: { updateProjectionMatrix() {} }, cockpit: { show() {}, update() {} }, post: {} });
  g.rig.mode = 'cab';
  g.updateCabView(0);
  assert.deepEqual(worn(g.truck), []);
  assert.deepEqual(worn(g.crane).sort(), due(21).sort());
  g.applyRank(); // a new rank meanwhile does not put it back
  assert.deepEqual(worn(g.truck), []);
  g.rig.mode = 'chase';
  g.updateCabView(0);
  check(g, 21, 'back outside');

  // ---------- a jump over several ranks, then a reload and an older save ----------
  g = start({});
  g.jobs.earned = earnedFor(13);
  g.meta.checkRank();
  check(g, 13, 'jump');
  assert.equal(g.banners.length, 1);
  for (const p of RANK_GEAR) assert.equal(g.banners[0].text.includes(p.title), p.level <= 13, 'one banner names them all: ' + p.id);
  const saved = JSON.parse(JSON.stringify(g.meta.serialize()));
  const jobs = g.jobs.serialize();
  for (const [label, meta] of [['reload', saved], ['a save from before the equipment', { ...saved, rk: 13 }]]) {
    const next = start({}, meta);
    next.jobs.earned = jobs.earned ?? earnedFor(13);
    check(next, 13, label);
    next.meta.checkRank();
    check(next, 13, label + ', a second later');
    assert.equal(next.banners.length, 0, label + ': no banner');
  }

  // ---------- the next valley, through the real save ----------
  const disk = {};
  g = start(disk);
  g.jobs.earned = earnedFor(9);
  g.meta.checkRank();
  for (const p of g.jobs.plots) p.state = 'done';
  let reloads = 0;
  Object.defineProperty(globalThis, 'location', { value: { reload() { reloads++; } }, configurable: true });
  Game.prototype.newValley.call(g);
  const data = JSON.parse(disk.save);
  assert.ok(reloads === 1 && data.jobs && data.meta, 'the next valley is saved');
  g = start(disk, data.meta);
  check(g, 9, 'next valley');
  g.meta.checkRank();
  assert.equal(g.banners.length, 0, 'next valley: no banner for what they already wear');
  console.log('rank equipment passed');
} finally {
  globalThis.document = before.document;
  if (before.location) Object.defineProperty(globalThis, 'location', before.location);
  else delete globalThis.location;
}
