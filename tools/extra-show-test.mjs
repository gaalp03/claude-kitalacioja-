// A new extra of a finished house is shown to the player who paid for it: when the shop closes the camera
// stands where the new part can be seen, first without it, then with it, and the view is back as it was.
// The real valley, machines, camera, menus, input and Game.frame() in plain Node (nothing is drawn).
// `--part=0`: how it runs, `--part=1`: what is in the picture (`--street2`: on the other street), all without it
import assert from 'node:assert/strict';
import { PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { DT, event, frame, g, log, media, near, pads, playOut, puffs, sdk, seat, show, toasts, view } from './show-game.mjs';
import { FLY, BEFORE, AFTER } from '../src/game/hq-show.js';
import { houseCamera } from '../src/game/extra-show.js';
import { housePoints } from '../src/game/photo.js';
import { formatMoney } from '../src/core/util.js';

const { jobs: J, world } = g, { hq } = world, part = process.argv.find((x) => x.startsWith('--part='))?.slice(7);
const TITLES = ['Garden', 'Terrace', 'Solar panels'], WHOLE = FLY * 2 + BEFORE + AFTER;
for (const p of J.plots) J.fastForward(p, { ph: 9, el: [] }, true);
J.current = 6;
const plot = (id) => J.plots.find((p) => p.id === id);
const allToasts = () => [...g.hud.toastsEl.children, ...g.hud.newsEl.children].map((d) => d.querySelectorAll('b, span').map((e) => e.textContent).join(' | '));
// every message of the next `n` frames
const said = (n = 500) => { const out = new Set(); for (let i = 0; i < n; i++) { frame(); allToasts().forEach((x) => out.add(x)); } return [...out]; };
const rent = (p) => `${p.def.name} now pays ${formatMoney(g.meta.houseRent(p))}/h in rent`;

// `have`: { A: 1 } extras that stand already, hq: its step, cycle: valleys finished before. Opens the shop, buys, closes it.
function visit(have, buy, before = () => {}) {
  for (const p of J.plots) p.setExtras(have[p.id] || 0);
  hq.set(g.meta.hq = have.hq || 0);
  g.hud.news.length = g.hud.newsWait = show.told = 0;
  g.hud.toastsEl.nodes = [];
  J.money = 1e7;
  J.cycle = have.cycle || 0;
  frame(40);
  g.menus.openShop();
  frame(3);
  puffs.length = 0;
  for (const id of buy) assert.ok(id === 'hq' ? g.buyHq() : g.buyExtra(id), id);
  assert.deepEqual([show.on, puffs.length], [false, 0], 'nothing behind the shop');
  log.length = 0;
  before();
  const was = { view: view(), seat: seat() };
  g.menus.close();
  return was;
}

if (part !== '1') {
  // ---------- order, length, exactly the view and seat of before ----------
  frame(5);
  assert.ok(BEFORE + AFTER > 2.5 && BEFORE + AFTER < 3.5, 'about three seconds in front of the house');
  for (const [id, from, n] of [['A', 0, 1], ['D', 1, 1], ['E', 2, 1], ['C', 1, 2], ['F', 0, 3]]) {
    const p = plot(id), was = visit({ [id]: from }, Array(n).fill(id)), label = `${id} ${from} + ${n}`, name = TITLES.slice(from, from + n).join(' · ');
    assert.ok(show.on && g.paused && !sdk.playing && document.body.classList.contains('hq-show'), label);
    near(view(), was.view);
    assert.deepEqual([p.extras, p.extrasUp, !!p.extraParts], [from + n, from, from > 0], label + ': first what was there before');
    const built = Math.round((FLY + BEFORE) / DT), old = p.extraParts;
    g.hud.toast('Paid', 'in the meantime', 'money');
    frame(built - 2);
    assert.deepEqual([p.extrasUp, p.extraParts === old, show.title.textContent, puffs.length, toasts().length], [from, true, '', 0, 0], label);
    frame(4);
    assert.deepEqual([p.extrasUp, show.title.textContent, show.text.textContent], [from + n, name, rent(p)], label + ': then the new part, its name and the rent');
    assert.ok(puffs.length >= n && log.includes('placed') && log.includes('stageDone'), 'with dust and sound');
    assert.ok(puffs.every(([x, , z]) => p.inLot(x, z, 0)), 'the dust goes up at that house');
    assert.ok(g.camera.position.distanceTo(show.shot.eye) < show.shot.dist * 0.07 + 0.01, 'the camera stands in front of it');
    assert.ok(Math.hypot(show.focus.x - p.def.x, show.focus.z - p.def.z) < 0.01, 'light and shadows are there');
    const total = (built + 2) * DT + playOut();
    assert.ok(Math.abs(total - WHOLE) < 0.05, `${total} s for ${WHOLE}`);
    assert.ok(!g.paused && sdk.playing && !document.body.classList.contains('hq-show'));
    near(view(), was.view, 1e-6);
    assert.deepEqual(seat().slice(0, 4), was.seat.slice(0, 4));
    assert.deepEqual(said(400), ['Paid | in the meantime'], 'the message that waited, and none about what was seen');
    g.menus.openShop();
    g.menus.close();
    assert.equal(show.on, false, 'shown once');
  }

  // ---------- any key, click, tap or gamepad button ends it, on the first frame too ----------
  const pad = { connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })) };
  for (const first of [true, false]) for (const [name, skip] of Object.entries({
    key: () => { event('keydown', { code: 'KeyF', key: 'f' }); event('keyup', { code: 'KeyF' }); },
    mouse: () => { event('pointerdown', { pointerType: 'mouse' }); event('pointerup', { pointerType: 'mouse' }); event('click'); },
    touch: () => { event('pointerdown', { pointerType: 'touch' }); event('pointerup', { pointerType: 'touch' }); event('click'); },
    gamepad: () => { pad.buttons[3] = { pressed: true, value: 1 }; },
  })) {
    if (name === 'gamepad') pads[0] = pad;
    const was = visit({ B: 1 }, ['B']);
    if (!first) frame(Math.round((FLY + BEFORE + 0.5) / DT));
    assert.ok(show.on, name);
    skip();
    frame();
    assert.equal(show.on, false, name);
    near(view(), was.view, 1e-6);
    assert.deepEqual([plot('B').extras, plot('B').extrasUp, g.menus.open, g.active, g.paused], [2, 2, null, g.excavator, false], name + ' does nothing else');
    pad.buttons[3] = { pressed: false, value: 0 };
    assert.deepEqual(said(), first ? ['Terrace | ' + rent(plot('B'))] : [], name + ': what was not shown is said');
    pads.length = 0;
    frame(2);
  }

  // ---------- several buildings in one visit: the dearest is shown, one message names the others ----------
  if (!process.argv.includes('--street2')) for (const [have, buy, shown, others] of [ // (there: other names and prices)
    [{}, ['A', 'C'], 'C', () => 'Garden | ' + rent(plot('A'))],
    [{ A: 2 }, ['C', 'A'], 'A', () => 'Garden | ' + rent(plot('C'))],
    [{}, ['A', 'C', 'A', 'A'], 'A', () => 'Garden | ' + rent(plot('C'))], // all that went into one house counts
    [{}, ['A', 'A', 'C', 'F', 'F'], 'F', () => 'New in your valley | Maple Bungalow: Garden, Terrace · Birch House: Garden'],
    [{ hq: 4 }, ['A', 'hq'], 'hq', () => 'Garden | ' + rent(plot('A'))],
    [{ hq: 0, cycle: 2 }, ['hq', 'F', 'F', 'F'], 'F', () => 'Brick office | Your headquarters at the depot has grown'],
  ]) {
    visit(have, buy);
    const label = buy.join();
    assert.equal(show.item.key, shown, label);
    for (const p of J.plots) if (p.id !== shown) assert.equal(p.extrasUp, p.extras, label + ': the others stand at once');
    assert.equal(hq.step, shown === 'hq' ? have.hq : g.meta.hq, label);
    assert.ok(puffs.length, 'and make their dust');
    assert.ok(Math.abs(playOut() - WHOLE) < 0.05, 'one show, not a row of them');
    assert.ok(J.plots.every((p) => p.extrasUp === p.extras) && hq.step === g.meta.hq, label);
    assert.deepEqual(said(), [others()], label);
    assert.equal(show.on, false);
  }
  // skipped at once: the message names all of them
  visit({ hq: 1 }, ['A', 'hq']);
  event('keydown', { code: 'KeyB', key: 'b' });
  let lines = said();
  assert.equal(lines.length, 1);
  for (const x of ['New in your valley', plot('A').def.name + ': Garden', 'Headquarters: Second storey']) assert.ok(lines[0].includes(x), lines[0]);
  // three and more: only where it was
  visit({}, ['A', 'B', 'C', 'hq']);
  event('keydown', { code: 'KeyB', key: 'b' });
  lines = said();
  assert.deepEqual(lines, [`New in your valley | ${[...'ABC'].map((id) => plot(id).def.name).join(' · ')} · Headquarters`]);

  // ---------- out of a cab, reduced motion, a turned phone ----------
  g.rig.mode = 'cab';
  g.rig.snap();
  let was = visit({}, ['D']);
  assert.ok(Math.abs(playOut() - BEFORE - AFTER) < 0.05, 'a cut out of the cab');
  near(view(), was.view, 0.02); // the operator breathes
  assert.equal(g.rig.mode, 'cab');
  g.rig.mode = 'orbit';
  media.reduced = true;
  was = visit({}, ['D']);
  frame();
  near(g.camera.position.toArray(), show.shot.eye.toArray(), 1e-6);
  frame(100);
  near(g.camera.position.toArray(), show.shot.eye.toArray(), 1e-6);
  assert.ok(Math.abs(playOut() + 101 * DT - BEFORE - AFTER) < 0.05, 'cuts, and stands as long');
  near(view(), was.view, 1e-6);
  media.reduced = false;
  visit({ E: 1 }, ['E']);
  frame(80);
  const wide = show.shot.dist;
  g.camera.aspect = 390 / 844;
  frame();
  assert.ok(show.shot.dist > wide * 1.2, 'turned: framed afresh');
  playOut();
  g.camera.aspect = 1280 / 720;

  // ---------- when it does not play: it stands at once, and a message names it and the house ----------
  for (const [name, on, off] of [
    ['a load on the hook', () => { g.crane.load = {}; }, () => { g.crane.load = null; }],
    ['handover', () => { g.handovers = [{ elapsed: 0 }]; g.updateHandover = () => {}; }, () => { g.handovers = []; delete g.updateHandover; }],
    ['ad asked for', () => { g.adPending = true; }, () => { g.adPending = false; }],
    ['flatbed unloading', () => { g.delivery.state = 'unloading'; }, () => { g.delivery.state = 'idle'; }],
    ['changing machines', () => { g.moving = true; }, () => { g.moving = false; }],
  ]) {
    visit({ B: 1 }, ['B', 'B'], on);
    assert.deepEqual([show.on, g.paused, plot('B').extrasUp], [false, false, 3], name);
    assert.ok(puffs.length >= 2, 'dust as before');
    off();
    assert.deepEqual(said(), ['Terrace · Solar panels | ' + rent(plot('B'))], name);
    assert.equal(show.on, false, name + ': not later either');
  }

  // ---------- a hidden tab, an ad or a menu in the middle of it ----------
  for (const [stop, go] of [
    [() => { g.inactive = true; g.updatePause(); }, () => { g.inactive = false; g.updatePause(); }],
    [() => g.setPaused(true, true), () => g.setPaused(false, true)],
    [() => g.menus.openPause(), () => g.menus.close()],
  ]) {
    was = visit({ F: 2 }, ['F']);
    frame(70);
    stop();
    assert.deepEqual([show.on, g.paused, plot('F').extrasUp, sdk.playing], [false, true, 3, 0]);
    near(view(), was.view, 1e-6);
    go();
    frame();
    assert.deepEqual([show.on, g.paused, sdk.playing], [false, false, 1]);
  }
  // paid for, but the page goes away before the shop closes: it is in the save
  for (const p of J.plots) p.setExtras(0);
  J.money = 1e6;
  g.menus.openShop();
  g.buyExtra('A');
  assert.deepEqual([plot('A').extrasUp, plot('A').serialize().x], [0, 1]);
  g.menus.close();
  playOut();
}

if (part !== '0') {
  // ---------- the picture: all of the house and the new part in it, above the caption, and in full view ----------
  const ray = new Raycaster(), v = new Vector3(), to = new Vector3(), trees = [];
  world.group.traverse((o) => { if (o.isInstancedMesh) trees.push(o); });
  // the corners of what stands there, in world space
  const corners = (p) => {
    const out = new Map();
    p.extraParts?.updateWorldMatrix(true, true);
    for (const m of p.extraParts?.children || []) {
      const a = m.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) out.set(v.fromBufferAttribute(a, i).toArray().map((x) => x.toFixed(3)).join(), v.clone().applyMatrix4(m.matrixWorld));
    }
    return out;
  };
  for (const crowd of [false, true]) for (const p of J.plots) {
    const { W, D } = p.design;
    // machines all around the house, or left where they were
    if (crowd) [[g.crane, 1, 0.8], [g.truck, -1, 0.8], [g.excavator, 0.1, 1.2], [g.mixer, 1.6, 1.2]].forEach(([m, x, z], i) => {
      const c = p.toWorld(x * (W / 2 + 6), z * (D / 2 + 7));
      m.place(c.x, c.z, p.yaw + i);
    });
    g.scene.updateMatrixWorld(true);
    world.group.updateMatrixWorld(true);
    const sets = [0, 1, 2, 3].map((n) => { p.setExtras(n); return corners(p); });
    for (const [from, n] of [[0, 1], [1, 2], [2, 3], [0, 3]]) {
      p.showExtras(from);
      // of the garden the part in front of the house: what lies behind that is not promised
      const garden = from ? null : sets[1], fresh = [...sets[n]].filter(([k, q]) => !sets[from].has(k) && !(garden?.has(k) && p.toLocal(q.x, q.z).z < D / 2)).map(([, q]) => q);
      assert.ok(fresh.length > 100);
      for (const [w, h, px] of [[1280, 720, 105], [900, 510, 88], [844, 390, 80], [390, 844, 110]]) {
        const label = `${p.id} ${p.def.design} ${from}>${n} ${w}x${h}${crowd ? ' among machines' : ''}`, shot = houseCamera(g, p, from, n, w / h);
        assert.equal(shot.hidden, 0, label);
        assert.ok(shot.eye.y > world.terrain.heightAt(shot.eye.x, shot.eye.z) + 1, label);
        const cam = new PerspectiveCamera(58, w / h, 0.22, 1800);
        cam.position.copy(shot.eye);
        cam.quaternion.copy(shot.quat);
        cam.updateMatrixWorld();
        const inside = (q) => { v.copy(q).project(cam); return Math.abs(v.x) < 1 && v.y < 1 && v.y > -1 + (2 * px) / h; };
        assert.ok(housePoints(p).every(inside), label + ': all of the house');
        const seen = fresh.filter(inside).length / fresh.length;
        assert.ok(seen > 0.93, `${label}: ${(seen * 100).toFixed(0)} % of the new part in the picture`);
        const others = [p.group, ...trees, ...J.plots.filter((x) => x !== p).map((x) => x.group), ...g.vehicles.map((x) => x.root).filter((r) => !shot.inTheWay.includes(r))];
        let covered = 0, count = 0;
        for (let i = 0; i < fresh.length; i += Math.ceil(fresh.length / 40)) {
          count++;
          ray.set(shot.eye, to.subVectors(fresh[i], shot.eye).normalize());
          ray.far = shot.eye.distanceTo(fresh[i]) - 0.15;
          if (ray.intersectObjects(others, true).some((x) => x.object.visible)) covered++;
        }
        assert.ok(covered <= count * 0.2, `${label}: ${covered} of ${count} points of the new part are covered`);
      }
    }
    p.setExtras(0);
  }
}
console.log('extra show: ok');
process.exit(0);
