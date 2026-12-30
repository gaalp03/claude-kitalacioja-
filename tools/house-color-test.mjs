// The colours of finished houses: every design in every colour, paid once per change, kept across a reload,
// neighbours as they were, no material left over, and the camera show after the shop with the old colour first.
// The real valley, menus, input and Game.frame() in plain Node (nothing is drawn). `--street2`, `--street3`
// `--part=0`: colours, shop and show, `--part=1`: what the camera of the show sees (`--report` lists it),
// `--part=2`: reload and older saves, all without it
import assert from 'node:assert/strict';
import { MeshStandardMaterial, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { DT, event, frame, g, log, pads, playOut, puffs, show } from './show-game.mjs';
import { boot } from './stand-world.mjs';
import { FLY, BEFORE, AFTER } from '../src/game/hq-show.js';
import { houseCamera } from '../src/game/extra-show.js';
import { HOUSE_COLORS } from '../src/game/house-colors.js';
import { housePoints } from '../src/game/photo.js';
import { nextGoal } from '../src/game/goals.js';
import { LOOKS } from '../src/world/looks.js';
import { mats, setSurfaceDetail } from '../src/world/materials.js';
import { UPGRADES, PAINTS } from '../src/ui/menus.js';

const part = process.argv.find((x) => x.startsWith('--part='))?.slice(7);
// every copy made of a material, and those that are still in use
const copies = [], alive = new Set(), { clone } = MeshStandardMaterial.prototype;
MeshStandardMaterial.prototype.clone = function () {
  const m = clone.call(this);
  copies.push(m);
  alive.add(m);
  m.addEventListener('dispose', () => alive.delete(m));
  return m;
};

const { jobs: J, world, menus } = g, M = mats(), disk = {};
g.sdk.setItem = (k, v) => { disk.save = v; return true; };
for (const p of J.plots) J.fastForward(p, { ph: 9, el: [] }, true);
J.current = 6;
copies.length = 0;
alive.clear();
const IDS = HOUSE_COLORS.map((c) => c.id), plot = (id) => J.plots.find((p) => p.id === id);
const meshes = (p) => { const out = []; p.house.traverse((o) => { if (o.isMesh) out.push(o); }); return out; };
const looks = (p) => meshes(p).map((o) => o.material);
const hexes = (p) => meshes(p).map((o) => o.material.color.getHex());
const button = (id, color) => menus.box.querySelector(`[data-color="${id}-${color || ''}"]`);
const said = (n = 500) => { const out = new Set(); for (let i = 0; i < n; i++) { frame(); for (const d of [...g.hud.toastsEl.children, ...g.hud.newsEl.children]) out.add(d.querySelectorAll('b, span').map((e) => e.textContent).join(' | ')); } return [...out]; };
const shop = (...buy) => {
  g.hud.news.length = g.hud.newsWait = 0;
  g.hud.toastsEl.nodes = [];
  menus.openShop();
  for (const [id, color] of buy) button(id, color).click();
  puffs.length = log.length = 0;
  menus.close();
};

if (!part || part === '0') {
  // ---------- the colours themselves ----------
  assert.equal(HOUSE_COLORS.length, 5);
  {
    const rgb = (h) => [h >> 16, (h >> 8) & 255, h & 255], off = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
    HOUSE_COLORS.forEach((a, i) => HOUSE_COLORS.slice(i + 1).forEach((b) => assert.ok(off(a.wall, b.wall) > 40, `${a.id} and ${b.id} differ`)));
    for (const c of HOUSE_COLORS) {
      assert.ok(off(c.wall, c.roof) > 80, c.id + ': the roof stands out');
      for (const { id, house: h } of LOOKS) for (const wall of [h.plaster, h.plasterWarm, h.plasterGrey]) for (const roof of [h.roofRed, h.roofGrey, h.roofFlat]) {
        assert.ok(off(c.wall, wall) + off(c.roof, roof) > 45, `${c.id} is not what a house looks like anyway (${id})`);
      }
    }
  }

  // ---------- every design in every colour: only that house changes, with as many meshes as before ----------
  const around = [];
  world.group.traverse((o) => { if (o.isMesh) around.push([o, o.material, o.material.color?.getHex()]); });
  const shared = Object.values(M).filter((m) => m.isMaterial), stock = shared.map((m) => m.color.getHex());
  const untouched = (label) => {
    for (const [o, m, hex] of around) assert.ok(o.material === m && m.color?.getHex() === hex, label + ': background');
    shared.forEach((m, i) => assert.equal(m.color.getHex(), stock[i], label + ': shared materials'));
  };
  for (const p of J.plots) {
    const before = looks(p), shadows = meshes(p).map((o) => o.castShadow), others = J.plots.filter((x) => x !== p).map((x) => [x, looks(x)]);
    assert.deepEqual([p.color, p.paint], [null, null]);
    for (const c of HOUSE_COLORS) {
      const label = `${p.def.design} ${c.id}`;
      p.setColor(c.id);
      const now = meshes(p), wall = M[p.design.wallMat];
      assert.deepEqual([now.length, now.map((o) => o.castShadow)], [before.length, shadows], label + ': no draw call more');
      let walls = 0, roofs = 0;
      now.forEach((o, i) => {
        if (before[i] === wall) { walls++; assert.equal(o.material.color.getHex(), c.wall, label); }
        else if ([M.roofRed, M.roofGrey, M.roofFlat].includes(before[i])) { roofs++; assert.equal(o.material.color.getHex(), c.roof, label); }
        else assert.equal(o.material, before[i], label + ': windows, doors and gates stay');
      });
      assert.ok(walls === 1 && roofs >= 1, label);
      assert.equal(alive.size, 2, label + ': the copies before are gone');
      for (const m of alive) assert.ok(m.map && m.map === (m === p.paint.wall ? wall : M[p.design.roofMat]).map, label + ': the same texture');
      for (const [x, was] of others) assert.deepEqual(looks(x).map((m, i) => m === was[i]), was.map(() => true), label + ': neighbours');
      untouched(label);
    }
    p.setColor(null);
    assert.ok(looks(p).every((m, i) => m === before[i]) && !alive.size && !p.paint, p.id + ': the original again');
  }

  // ---------- twenty changes; the graphics preset reaches the copies in use and no others ----------
  {
    const p = plot('C');
    for (let i = 0; i < 20; i++) p.setColor(IDS[i % 5]);
    assert.equal(alive.size, 2);
    const versions = copies.map((m) => m.version);
    setSurfaceDetail(false);
    assert.ok(copies.every((m, i) => (m.version > versions[i]) === alive.has(m)));
    assert.equal(p.paint.wall.normalMap, null);
    setSurfaceDetail(true);
    assert.ok(p.paint.wall.normalMap);
    p.setColor(null);
    assert.equal(alive.size, 0);
  }

  // ---------- in the shop: price, too little money, double click, the mark, rent and goal ----------
  for (const cycle of [0, 2]) {
    J.cycle = cycle;
    const price = Math.round(1000 * J.payMultiplier()), rent = g.meta.rentPerHour();
    assert.equal(price, cycle ? 1500 : 1000);
    J.money = price * 2 + 5;
    menus.openShop();
    assert.equal(menus.box.querySelectorAll('.hc').length, 6);
    for (const p of J.plots) {
      const row = menus.box.querySelectorAll('[data-color]').filter((b) => b.dataset.color.startsWith(p.id + '-'));
      assert.deepEqual(row.map((b) => b.dataset.color), [null, ...IDS].map((id) => `${p.id}-${id || ''}`));
      assert.deepEqual(row.map((b) => b.classList.contains('on')), [true, false, false, false, false, false]);
    }
    button('B', 'sky').click();
    button('B', 'sky').click();
    assert.deepEqual([J.money, plot('B').color, plot('B').colorUp], [price + 5, 'sky', null], 'paid once, and on the walls when the shop closes');
    assert.ok(button('B', 'sky').classList.contains('on') && !button('B', null).classList.contains('on'));
    assert.equal(g.buyColor('B', 'sky'), false);
    button('B', 'sage').click();
    assert.deepEqual([J.money, plot('B').color], [5, 'sage']);
    assert.ok(button('B', 'cream').disabled && !button('B', null).disabled && !button('B', 'sage').disabled);
    J.money = price - 1;
    assert.equal(g.buyColor('B', 'cream'), false, 'too little money');
    assert.deepEqual([g.buyColor('B', 'pink'), g.buyColor('Z', 'sky')], [false, false]);
    assert.deepEqual([J.money, plot('B').color], [price - 1, 'sage']);
    J.money = 0;
    button('B', null).click();
    assert.deepEqual([J.money, plot('B').color], [0, null], 'back for free');
    assert.equal(g.meta.rentPerHour(), rent);
    menus.close();
    assert.deepEqual([show.on, show.items.length], [false, 0], 'as it was before: nothing to show');
  }
  J.cycle = 0;
  {
    const { state } = plot('F');
    plot('F').state = 'dig';
    J.money = 1e5;
    assert.equal(g.buyColor('F', 'sky'), false, 'not finished yet');
    menus.openShop();
    assert.equal(button('F', 'sky'), null);
    menus.close();
    plot('F').state = state;
    // with everything else bought the goal chip has no colour to point at
    const { upgrades, ownedPaints } = g, { hq } = g.meta;
    g.upgrades = Object.fromEntries(UPGRADES.map((u) => [u.id, u.prices.length]));
    g.ownedPaints = PAINTS.map((p) => p.id);
    g.meta.hq = 5;
    J.plots.forEach((p) => { p.extras = 3; });
    assert.equal(nextGoal(g).kind, 'level');
    J.plots.forEach((p) => { p.extras = 0; });
    Object.assign(g, { upgrades, ownedPaints });
    g.meta.hq = hq;
  }

  // ---------- the show: old colour first, then the new one ----------
  frame(40);
  said(300);
  J.money = 1e6;
  const WHOLE = FLY * 2 + BEFORE + AFTER, name = (id) => plot(id).def.name;
  for (const [from, to, title] of [[null, 'sky', 'Sky blue'], ['sky', 'slate', 'Slate'], ['slate', null, 'Original colours']]) {
    const p = plot('D'), was = hexes(p);
    shop(['D', to]);
    assert.ok(show.on && show.item.key === 'D', title);
    assert.deepEqual([p.color, p.colorUp, hexes(p)], [to, from, was], title + ': first what was there');
    const n = Math.round((FLY + BEFORE) / DT);
    frame(n - 2);
    assert.deepEqual([p.colorUp, puffs.length, show.title.textContent], [from, 0, '']);
    frame(4);
    assert.deepEqual([p.colorUp, show.title.textContent, show.text.textContent], [to, title, 'Fresh paint: ' + name('D')]);
    assert.ok(hexes(p).some((x, i) => x !== was[i]) && puffs.length && puffs.every(([x, , z]) => p.inLot(x, z)), 'with dust at that house');
    assert.ok(Math.abs((n + 2) * DT + playOut() - WHOLE) < 0.05);
    assert.deepEqual(said(300), [], 'and no message about what was seen');
  }
  // skipped: it is on, and said
  shop(['A', 'sage']);
  event('keydown', { code: 'KeyF', key: 'f' });
  assert.deepEqual([show.on, plot('A').colorUp], [false, 'sage']);
  assert.deepEqual(said(), ['Sage | Fresh paint: ' + name('A')]);
  // two in one visit, the last one counts; the dearest house is shown, a message names the other
  shop(['A', 'cream'], ['A', 'slate'], ['B', 'sky']);
  assert.deepEqual([show.item.key, plot('A').colorUp, plot('B').colorUp], ['A', 'sage', 'sky']);
  playOut();
  assert.equal(plot('A').colorUp, 'slate');
  assert.deepEqual(said(), ['Sky blue | Fresh paint: ' + name('B')]);
  // there and back in one visit is no change; a free one next to a paid one is not the one shown
  shop(['A', null], ['A', 'slate'], ['B', null], ['C', 'cream']);
  assert.deepEqual([show.item.key, plot('A').colorUp, plot('B').colorUp], ['C', 'slate', null]);
  playOut();
  assert.deepEqual(said(), ['Original colours | Fresh paint: ' + name('B')]);
  // an extra and a colour for the same house: one show with both
  menus.openShop();
  g.buyExtra('E');
  button('E', 'terracotta').click();
  menus.close();
  assert.deepEqual([show.item.key, plot('E').extrasUp, plot('E').colorUp], ['E', 0, null]);
  frame(Math.round((FLY + BEFORE) / DT) + 2);
  assert.deepEqual([plot('E').extrasUp, plot('E').colorUp, show.title.textContent], [1, 'terracotta', 'Garden · Terracotta']);
  assert.match(show.text.textContent, /in rent$/);
  playOut();
  said(300);
  // the camera is needed elsewhere: at once, with a message
  g.crane.load = {};
  shop(['F', 'sky']);
  assert.deepEqual([show.on, plot('F').colorUp], [false, 'sky']);
  g.crane.load = null;
  assert.deepEqual(said(), ['Sky blue | Fresh paint: ' + name('F')]);

  // ---------- with a gamepad: along the row, press, the ring stays, B closes ----------
  {
    const pad = { connected: true, axes: [0, 0, 0, 0], buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })) };
    pads[0] = pad;
    menus.openPause();
    menus.box.querySelector('#m-shop').click();
    const press = (i) => { for (const v of [1, 0]) { pad.buttons[i] = { pressed: !!v, value: v }; frame(3); } };
    press(12);
    menus.nav.focus(button('F', 'sky'));
    press(15);
    assert.equal(menus.nav.el, button('F', 'terracotta'));
    press(15);
    assert.equal(menus.nav.el, button('F', 'slate'));
    press(0);
    assert.equal(plot('F').color, 'slate');
    assert.equal(menus.nav.el, button('F', 'slate'), 'the ring is on the same colour of the new list');
    press(1);
    assert.equal(menus.open, 'pause');
    assert.equal(menus.nav.el, menus.box.querySelector('#m-shop'));
    assert.equal(show.on, false, 'the show waits until the pause menu closes');
    pads.length = 0;
    frame(2);
    menus.close();
    playOut();
  }

}

if (!part || part === '2') {
  // ---------- reload, older and damaged saves ----------
  {
    J.money = 1e6;
    J.plots.forEach((p, i) => p.setColor(['slate', null, 'cream', null, 'terracotta', 'slate'][i]));
    g.save.write();
    const { save } = disk, { money } = J, load = (text) => boot({ save: text });
    let h = load(save);
    assert.deepEqual([h.jobs.plots.map((p) => p.color), h.jobs.plots.map((p) => p.colorUp), h.jobs.money], [J.plots.map((p) => p.color), J.plots.map((p) => p.color), money]);
    assert.deepEqual(h.jobs.plots.map(hexes), J.plots.map(hexes), 'the same walls and roofs');
    // paid for, but the page goes away before the shop closes
    menus.openShop();
    button('B', 'sage').click();
    g.save.write();
    assert.equal(JSON.parse(disk.save).jobs.plots[1].c, 'sage');
    menus.close();
    playOut();
    const old = JSON.parse(save), odd = [undefined, null, 'pink', 7, {}, ''];
    assert.equal(old.jobs.plots.length, odd.length, 'each missing or invalid value gets its own plot');
    old.jobs.plots.forEach((p, i) => { if (odd[i] === undefined) delete p.c; else p.c = odd[i]; });
    h = load(JSON.stringify(old));
    h.jobs.plots.forEach((p, i) => {
      assert.ok(p.color === null && p.colorUp === null && !p.paint && p.state === 'done', `saved as ${odd[i]}`);
      assert.ok(!('c' in p.serialize()), 'and written as before');
    });
  }
}

if (!part || part === '1') {
  // ---------- the picture: the whole house in it, and the front not hidden by anything ----------
  const ray = new Raycaster(), v = new Vector3(), trees = [];
  world.group.traverse((o) => { if (o.isInstancedMesh) trees.push(o); });
  g.scene.updateMatrixWorld(true);
  world.group.updateMatrixWorld(true);
  for (const extras of [0, 3]) for (const p of J.plots) {
    p.setExtras(extras);
    p.group.updateMatrixWorld(true);
    for (const [w, h, px] of [[1280, 720, 105], [900, 510, 88], [844, 390, 80], [390, 844, 110]]) {
      const label = `${p.id} ${p.def.design} +${extras} ${w}x${h}`, shot = houseCamera(g, p, extras, extras, w / h), cam = new PerspectiveCamera(58, w / h, 0.22, 1800);
      cam.position.copy(shot.eye);
      cam.quaternion.copy(shot.quat);
      cam.updateMatrixWorld();
      assert.ok(housePoints(p).every((q) => { v.copy(q).project(cam); return Math.abs(v.x) < 1 && v.y < 1 && v.y > -1 + (2 * px) / h; }), label + ': all of the house');
      const others = [p.group, ...trees, ...J.plots.filter((x) => x !== p).map((x) => x.group), ...g.vehicles.map((x) => x.root).filter((r) => !shot.inTheWay.includes(r))];
      let covered = 0, count = 0;
      for (let i = 0; i < 9; i++) for (let y = 0.8; y < p.elements.find(({ e }) => e.kind === 'roof').e.pos[1] - 0.4; y += 0.6) {
        const at = p.toWorld((i / 8 - 0.5) * (p.design.W - 0.6), p.design.D / 2 + 0.2), q = new Vector3(at.x, p.lotLevel + y, at.z);
        count++;
        ray.set(shot.eye, v.subVectors(q, shot.eye).normalize());
        ray.far = shot.eye.distanceTo(q);
        if (ray.intersectObjects(others, true).some((x) => x.object.visible)) covered++;
      }
      if (process.argv.includes('--report')) console.log(label, [shot.turn, shot.tilt, Math.round(shot.dist)].join(), `${covered}/${count}`);
      else assert.ok(covered <= count * (extras ? 0.3 : 0.15), `${label}: ${covered} of ${count} points of the front are covered`);
    }
  }
}
console.log('house colours: ok');
process.exit(0);
