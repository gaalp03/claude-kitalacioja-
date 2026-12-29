// A fleet paint colours all four machines, both truck cabs included, and nothing else: finds, props, plant,
// traffic and the supplier's flatbed keep their colours. Hardhat Yellow is the stock look. Real valley,
// reload and next valley. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
const before = { document: globalThis.document, location: Object.getOwnPropertyDescriptor(globalThis, 'location') };
globalThis.document = makeDocument();
Object.defineProperty(globalThis, 'location', { value: { reload() {} }, configurable: true });

const { boot } = await import('./stand-world.mjs');
const { PAINTS } = await import('../src/ui/menus.js');
const { mats, setSurfaceDetail } = await import('../src/world/materials.js');
const { applyGrime } = await import('../src/vehicles/grime.js');
const { ROUGH_MEAN } = await import('../src/world/textures.js');

// the colours each machine leaves the factory in, and how many materials wear them
const STOCK = { excavator: [0xf0b21a], truck: [0xe8761c, 0xf0b21a], mixer: [0xeef0f0], crane: [0xf0b21a] };
const M = mats();

function start(disk = {}) {
  const g = boot(disk, { flatbed: true });
  // as in Game.boot(): worn copies for the machines, then the saved paint
  for (const v of [...g.vehicles, g.delivery]) applyGrime(v.root, g.world.tex.macro, v.mud);
  g.painted = Object.fromEntries(g.vehicles.map((v) => {
    const found = STOCK[v.type].map((hex) => [...materials(v.root)].filter((m) => m.isMeshPhysicalMaterial && m.color.getHex() === hex));
    for (const list of found) assert.equal(list.length, 1, `${v.type}: one material per stock colour`);
    return [v.type, found.flat()];
  }));
  g.applyPaint(g.paint);
  return g;
}
function materials(root) {
  const all = new Set();
  root.traverse((o) => { for (const m of [o.material].flat()) if (m) all.add(m); });
  return all;
}
const look = (m) => [m.color?.r, m.color?.g, m.color?.b, m.metalness, m.roughness, m.userData.surface?.rough];
const looks = (set) => new Map([...set].map((m) => [m, look(m)]));
const luminance = ({ r, g, b }) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

function checkPaint(g, p) {
  for (const v of g.vehicles) {
    for (const [i, m] of g.painted[v.type].entries()) {
      const label = `${p.id} on the ${v.type}`;
      assert.equal(m.color.getHex(), p.id === 'yellow' ? STOCK[v.type][i] : p.color, label);
      if (p.metal) assert.deepEqual([m.metalness, m.userData.surface.rough], [0.8, 0.28], label + ': metallic');
      else assert.ok(m.metalness < 0.2 && m.userData.surface.rough >= 0.4, label + ': plain finish');
      const [a, b] = [luminance(m.color), luminance(v.lettering.material.color)].sort((x, y) => y - x);
      if (p.id !== 'yellow') assert.ok((a + 0.05) / (b + 0.05) > 3, label + ': the lettering can be read');
    }
  }
}

const disk = {}, g = start(disk);
try {
  // the cab really is among the painted parts: straight ahead of the seat's door, on both trucks
  for (const [v, m] of [[g.truck, g.painted.truck[0]], [g.mixer, g.painted.mixer[0]]]) {
    let cab = false;
    v.root.updateMatrixWorld(true);
    v.root.traverse((o) => {
      if (o.material !== m) return;
      o.geometry.computeBoundingBox();
      const { min, max } = o.geometry.boundingBox;
      cab ||= min.z > 2 && max.z < 4.6 && max.y > 3.2 && max.x - min.x > 2.4;
    });
    assert.ok(cab, v.type + ': cab');
  }

  const machines = new Set(Object.values(g.painted).flat()), letters = new Set(g.vehicles.map((v) => v.lettering.material));
  const everything = new Set([...Object.values(M).filter((m) => m.isMaterial), ...materials(g.scene)]);
  const stock = looks(everything), rest = [...everything].filter((m) => !machines.has(m) && !letters.has(m));
  const versions = new Map([...everything].map((m) => [m, m.version]));
  assert.ok(rest.includes(M.paintYellow) && rest.includes(M.paintWhite) && rest.includes(M.paintOrange), 'finds and props are checked');
  assert.equal(machines.size, 5);
  assert.ok(!machines.has(g.delivery.lettering.material) && [...materials(g.delivery.root)].every((m) => rest.includes(m)), 'the flatbed is checked');

  const same = (list, label) => { for (const m of list) assert.deepEqual(look(m), stock.get(m), label); };
  assert.equal(PAINTS.length, 12);
  for (const p of [...PAINTS, ...PAINTS.toReversed()]) {
    g.applyPaint(p.id);
    assert.equal(g.paint, p.id);
    checkPaint(g, p);
    same(rest, p.id + ' changes nothing but the machines');
    g.applyPaint('yellow');
    same(everything, 'back in stock colours after ' + p.id);
  }
  assert.deepEqual(new Set([...Object.values(M).filter((m) => m.isMaterial), ...materials(g.scene)]), everything, 'no new materials');
  for (const m of everything) assert.equal(m.version, versions.get(m), 'nothing to compile again');

  // a graphics preset change keeps the paint, and the stock finish can still be found after it
  setSurfaceDetail(false);
  g.applyPaint('gold');
  setSurfaceDetail(true);
  for (const m of machines) assert.deepEqual([m.metalness, m.roughness], [0.8, 0.28 / ROUGH_MEAN]);
  g.applyPaint('yellow');
  same(everything, 'stock look after a preset change');

  // bought from the mixer's seat, kept by a reload and by the next valley
  const blue = PAINTS.find((p) => p.id === 'blue');
  g.resumeSeat(g.mixer);
  g.jobs.money = blue.price;
  assert.equal(g.buyPaint('blue'), true);
  assert.equal(g.jobs.money, 0);
  checkPaint(g, blue);
  g.save.write();
  const again = start(disk);
  assert.equal(again.paint, 'blue');
  checkPaint(again, blue);
  assert.equal(again.newValley(), true);
  const next = start(disk);
  assert.equal(next.jobs.cycle, 1);
  assert.deepEqual([next.paint, next.ownedPaints], ['blue', ['yellow', 'blue']]);
  checkPaint(next, blue);
  next.applyPaint('yellow');
  checkPaint(next, PAINTS[0]);
} finally {
  globalThis.document = before.document;
  if (before.location) Object.defineProperty(globalThis, 'location', before.location);
  else delete globalThis.location;
}
