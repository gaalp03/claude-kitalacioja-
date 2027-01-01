// Between two houses the crane is folded up while the result card is on the screen, and a crane that is set up
// where it reaches nothing says how to get on. Real valley, real machines and flatbed, real saves.
// Run from tools/test-unit.mjs (plain Node, no renderer), one process per street. `--street2`, `--street3`: the
// handovers there, `--cases`: prompt, arrow and button instead. `--report` prints the distances.
import assert from 'node:assert/strict';
import { PerspectiveCamera } from 'three';
import { makeDocument } from './mini-dom.mjs';

const before = { document: globalThis.document, window: globalThis.window };
globalThis.document = makeDocument();
globalThis.window = { addEventListener() {}, innerWidth: 844, innerHeight: 390 };
const { boot } = await import('./stand-world.mjs');
const { Guide } = await import('../src/game/guide.js');
const { Hud } = await import('../src/ui/hud.js');
const { TouchControls } = await import('../src/ui/touch.js');
const { setLang, t, LANGS } = await import('../src/core/i18n.js');

const report = process.argv.includes('--report'), DT = 1 / 30, MARK = 'Park by the house';
const still = { x: 0, y: 0 };

function start(disk, training = false) {
  const g = boot(disk, { flatbed: true });
  Object.assign(g, { confetti() {}, soundHorn() {}, camera: new PerspectiveCamera(), guide: new Guide(g), touch: false });
  g.meta.teaseTomorrow = () => {};
  g.tutorial.finished = !training;
  g.sticks = { move: { ...still }, tool: { ...still }, aux: { ...still } };
  g.input = { fleetIndex: null, lastDevice: 'keyboard', keyLabel: (c) => c, axis: (n) => g.sticks[n] || still, down: () => false, consume: () => false, fingerOn: () => false, resetHandlers: [], enabled: true };
  return g;
}
// only the crane and the flatbed move
function tick(g, n = 1) {
  for (let i = 0; i < n; i++) {
    g.time += DT;
    g.crane.update(DT, g.active === g.crane ? g.input : null);
    g.delivery.update(DT);
    g.jobs.update(DT);
  }
}
function until(g, done, what, limit = 60) {
  let n = 0;
  for (; !done(); n++) { assert.ok(n < limit / DT, what); tick(g); }
}
// plot `i` in its last crane phase with the crane set up at the mark, as the player leaves it
function building(g, i) {
  const J = g.jobs, p = J.plots[i];
  J.current = i;
  J.fastForward(p, { ph: p.phases.length - 1, el: [] }, false);
  g.delivery.state = 'idle';
  g.resumeSeat(g.crane);
  const spot = J.parkingSpot() || p.parking;
  g.crane.place(spot.x, spot.z, spot.heading);
  g.crane.setMode('work');
  until(g, () => g.crane.simpleReady && g.crane.outrig === 1, p.id + ': set up');
  return p;
}
// the last part is set, the house is finished and handed over
function handOver(g, p) {
  for (const el of p.activeElements()) p.place(el, true);
  p.startFinish();
  p.levelLot();
  p.addGarden();
  g.jobs.completePlot(p);
}
// the slab of plot `i` has cured and the supplier sets off
function order(g, i) {
  const J = g.jobs, p = J.plots[i];
  J.upNext = null;
  J.fastForward(p, { ph: 0, el: [] }, false, true);
  g.mixer.place(-60, 60, 0);
  J.requestDelivery(p, 0);
  return p;
}
function checkFolded(crane, name) {
  assert.deepEqual([crane.mode, crane.outrig, crane.outrigTarget, crane.luff, crane.ext, crane.slew], ['drive', 0, 0, 0, 0, 0], name);
  assert.ok(crane.folded && crane.outriggers.every((o) => Math.abs(o.beam.position.x) < 1e-9 && o.pad.position.y === -0.95), name + ': beams in, pads up');
  assert.ok(Math.abs(crane.boom.rotation.x) < 1e-9 && Math.abs(crane.house.rotation.y) < 1e-9 && !crane.load, name + ': boom down');
  assert.ok([crane.y, crane.pitch, crane.roll, crane.speed, ...crane.hook.toArray(), ...crane.hookVel.toArray()].every(Number.isFinite), name);
  const tip = crane.tipWorld();
  assert.ok(Math.hypot(tip.x - crane.hook.x, tip.z - crane.hook.z) < 0.1 && tip.y - crane.hook.y < 2.2, name + ': hook under the tip');
}
const isMark = (w, p) => w === p.parking && w?.label === MARK && Number.isFinite(w.heading);

// ---------- all six plots of a street, one after the other ----------
function handovers() {
  const disk = {}, g = start(disk), { crane, jobs: J } = g;
  for (let i = 0; i < 6; i++) {
    const p = building(g, i), { x, z } = crane.pos, h = crane.heading, name = `${p.id} ${p.def.design}`;
    handOver(g, p);
    g.updateHandover(1);
    assert.ok(crane.mode === 'work' && crane.luff > 0.2, name + ': not in front of the player during the celebration');
    if (i === 2) { // the page is closed before the card opens
      g.save.write();
      const r = start({ save: disk.save });
      assert.ok(r.active === r.excavator && Math.hypot(r.crane.pos.x - x, r.crane.pos.z - z) < 0.01, name);
      checkFolded(r.crane, name + ' after a reload');
    }
    g.updateHandover(2);
    assert.equal(g.menus.open, 'result', name);
    if (i === 5) {
      assert.ok(crane.mode === 'work' && crane.luff > 0.2 && crane.outrig === 1, 'after the last house it stays as it is');
      break;
    }
    checkFolded(crane, name);
    assert.ok(Math.hypot(crane.pos.x - x, crane.pos.z - z) < 1e-6 && crane.heading === h, name + ': where it stands');
    g.menus.open = null;
    g.paused = false;
    g.startDigging();
    assert.equal(g.active, g.excavator, name);

    // the next house: mark and machine ready from the first moment
    const q = order(g, i + 1), to = `to ${q.id}`;
    g.resumeSeat(crane);
    assert.equal(q.state, 'delivery');
    assert.ok(isMark(J.waypoint(), q), to + ': marked at once');
    g.guide.update(DT);
    assert.ok(g.guide.parking.visible && !J.craneAway(crane), to);
    const from = crane.pos.clone(), far = Math.hypot(from.x - q.parking.x, from.z - q.parking.z);
    g.sticks.move.y = 1;
    let s = 0;
    for (; s < 1 && Math.hypot(crane.pos.x - from.x, crane.pos.z - from.z) < 0.3; s += DT) tick(g);
    assert.ok(s < 1 && crane.speed > 0.5, `${to}: rolls after ${s.toFixed(2)} s`);
    g.sticks.move.y = 0;
    if (report) console.log(`${name} -> ${q.id}: ${far.toFixed(0)} m, rolls after ${s.toFixed(2)} s`);
  }
}

// ---------- set up where it reaches nothing ----------
function cases() {
  const DEVICES = { keyboard: 'Tab', gamepad: 'X', touch: '' };
  const see = (g, device = 'keyboard') => {
    g.touch = device === 'touch';
    g.input.lastDevice = device;
    g.ui ??= Object.assign(Object.create(Hud.prototype), { game: g, promptEl: document.createElement('div') });
    g.tc ??= new TouchControls(Object.assign(g, { renderer: { domElement: document.createElement('canvas') } }));
    g.ui.updatePrompt();
    g.tc.update();
    g.guide.update(DT);
    const w = g.jobs.waypoint(), { mode } = g.tc.btn;
    return { text: g.ui._prompt.replace(/<[^>]+>/g, ''), label: w?.label, hot: mode.classList.contains('hot'), mark: !!w && w === g.jobs.plot.parking, outline: g.guide.parking.visible };
  };
  const says = (g, name) => {
    for (const [device, key] of Object.entries(DEVICES)) {
      const s = see(g, device), want = device === 'touch' ? t('Tap STOW, then drive to the mark') : key + ' ' + t('Stow, then drive to the mark');
      assert.deepEqual(s, { text: want, label: MARK, hot: true, mark: true, outline: true }, `${name}, ${device}`);
    }
  };
  const quiet = (g, name, label) => {
    for (const device of Object.keys(DEVICES)) {
      const s = see(g, device);
      assert.ok(!/stow/i.test(s.text) && !s.hot && !s.outline && !s.mark && s.label === label, `${name}, ${device}: ${JSON.stringify(s)}`);
    }
  };
  const again = (g, disk) => { // a real save and reload
    g.save.write();
    const r = start(disk);
    assert.equal(r.active, r.crane, 'back in the same seat');
    return r;
  };
  const putUp = (g, { x, z, heading }) => {
    const { crane } = g;
    crane.resetTools();
    crane.place(x, z, heading);
    crane.setMode('work');
  };

  const disk = {};
  let g = start(disk), J = g.jobs;
  let p = building(g, 0);
  const old = { x: g.crane.pos.x, z: g.crane.pos.z, heading: g.crane.heading };
  handOver(g, p);
  g.handovers.length = 0;
  J.upNext = null; // an older version left it like this

  // the older save, in the middle of the next pit: nobody touches the crane, and it says nothing yet
  g = again(g, disk);
  J = g.jobs;
  assert.ok(g.crane.mode === 'work' && J.plot.state === 'dig');
  g.bringMachines();
  assert.equal(g.crane.mode, 'work', 'only with a handover');
  quiet(g, 'pit', 'Pit');

  p = order(g, 1);
  says(g, 'flatbed on the road');
  g = again(g, disk);
  says(g, 'flatbed on the road, reloaded');
  for (const [lang] of LANGS) { setLang(lang); says(g, lang); }
  setLang('en');
  J = g.jobs;
  p = J.plot;
  until(g, () => p.state === p.phases[0].id, 'unloaded');
  says(g, 'parts there');
  g = again(g, disk);
  says(g, 'parts there, reloaded');
  J = g.jobs;
  p = J.plot;
  const { crane } = g;

  // the other seats and the training are as before
  g.resumeSeat(g.excavator);
  assert.ok(!/stow/i.test(see(g).text) && J.waypoint().label === p.def.name);
  g.resumeSeat(crane);
  g.tutorial.finished = false;
  quiet(g, 'training', 'Next element');
  g.tutorial.off = true;
  says(g, 'training skipped');
  Object.assign(g.tutorial, { off: false, finished: true });

  // stowed as it says: free to go, no more prompt
  crane.setMode('drive');
  until(g, () => crane.outrig === 0, 'stowed', 5);
  assert.deepEqual(see(g, 'touch'), { text: '', label: MARK, hot: false, mark: true, outline: true });

  // on the mark: the parts are in reach
  const spot = p.parking;
  putUp(g, spot);
  assert.equal(see(g).text, t('Setting up outriggers…'));
  quiet(g, 'setting up in reach', 'Next element');
  until(g, () => crane.simpleReady, 'boom up');
  quiet(g, 'in reach', 'Next element');
  g = again(g, disk);
  quiet(g, 'in reach, reloaded', 'Next element');

  // with a load on the hook, in reach and carried off as far as can be
  {
    const { crane, jobs: J } = g, p = J.plot, el = p.activeElements().at(-1), { lugAt } = lugs;
    const lug = lugAt(el);
    crane.hook.set(lug.x, lug.y + 0.6, lug.z);
    crane.toggleHook();
    assert.equal(crane.load, el);
    quiet(g, 'load', 'Target');
    const r = again(g, disk);
    assert.ok(r.crane.load);
    quiet(r, 'load, reloaded', 'Target');
    crane.place(old.x, old.z, old.heading);
    quiet(g, 'load, out of reach', 'Target');
    crane.resetTools(); // puts it back
    putUp(g, old);
    says(g, 'without it');

    // one part in reach is enough; once that is set, the others count
    const at = { x: crane.pos.x + crane.pivotZ * Math.sin(crane.heading), z: crane.pos.z + crane.pivotZ * Math.cos(crane.heading) };
    const ahead = (m) => ({ x: at.x + m * Math.sin(crane.heading), z: at.z + m * Math.cos(crane.heading) });
    const keep = el.pos.clone(), slot = { ...el.slot };
    const near = () => { const a = ahead(9); el.pos.x = a.x; el.pos.z = a.z; el.slot.x = a.x + 3; el.slot.z = a.z; J._away = null; };
    near();
    quiet(g, 'one in reach', 'Next element');
    el.slot.x = slot.x;
    J._away = null;
    says(g, 'in reach, but not its place');
    near();
    assert.equal(J.craneAway(crane), false);
    el.state = 'placed';
    J.stats.lifted++;
    says(g, 'that one is set');
    el.state = 'laydown';
    el.pos.copy(keep);
    Object.assign(el.slot, slot);

    // a mark that is of no use for the parts that are left is looked for again
    p.setParking(p.phaseIndex, { ...old, ring: false });
    J._away = null;
    says(g, 'useless mark');
    assert.ok(Math.hypot(p.parking.x - spot.x, p.parking.z - spot.z) < 4, 'back by the house');
    // no room for it anywhere: nothing to send the player to
    const collide = g.world.collide;
    g.world.collide = () => true;
    p.setParking(p.phaseIndex, null);
    J._away = null;
    quiet(g, 'no room', 'Next element');
    g.world.collide = collide;
    J._away = null;

    // the longer boom counts at once
    says(g, 'stock boom');
    const { capacityTable: table } = crane;
    crane.boomBoost = 60;
    crane.capacityTable = { ...table, k: 1e5 };
    quiet(g, 'very long boom', 'Next element');
    crane.boomBoost = 0;
    crane.capacityTable = table;
    says(g, 'stock boom again');
    // and no work per frame while nothing changes
    const parts = J.craneParts;
    let n = 0;
    J.craneParts = function (q) { n++; return parts.call(this, q); };
    for (let i = 0; i < 20; i++) J.craneAway(crane);
    assert.equal(n, 0);
    delete J.craneParts;
  }

  // a later load of the same house: the flatbed first, the mark once its parts are there
  for (const el of g.jobs.plot.activeElements()) g.jobs.plot.place(el, true);
  g.delivery.state = 'idle';
  g.jobs.requestDelivery(g.jobs.plot, 1);
  putUp(g, old);
  quiet(g, 'second load on the road', 'Delivery');
  until(g, () => g.jobs.plot.phaseIndex === 1, 'second load there');
  says(g, 'second load there');

  // nothing to fold: no sound, no jump of the picture
  const sounds = [];
  g.audio.play = (id) => sounds.push(id);
  g.crane.resetTools();
  sounds.length = 0;
  assert.ok(!g.crane.fold() && !sounds.length);
  // half stowed by the player
  g.crane.setMode('work');
  tick(g, 200);
  g.crane.setMode('drive');
  tick(g, 20);
  assert.ok(g.crane.outrig > 0 && g.crane.fold());
  checkFolded(g.crane, 'half stowed');
}

const lugs = await import('../src/game/plot.js');
try {
  if (process.argv.includes('--cases')) cases();
  else handovers();
} finally {
  Object.assign(globalThis, before);
}
