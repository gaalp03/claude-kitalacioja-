// No warning while the player does everything right: the mixer's landing mark waits for the formwork, and a
// load that was just hooked on asks to be lifted, not to be put down. Real machines, falling concrete and
// saves. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
const { boot } = await import('./stand-world.mjs');
const { Hud } = await import('../src/ui/hud.js');
const { setLang, t, LANGS } = await import('../src/core/i18n.js');
const { lugAt } = await import('../src/game/plot.js');
const { PLANT_BAY } = await import('../src/world/layout.js');
const DT = 1 / 60;

// Sit down with a stick for the machine and one for its tool.
function seat(g, type) {
  const c = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, idle: { x: 0, y: 0 } };
  g.input = { fleetIndex: null, lastDevice: 'keyboard', keyLabel: (code) => code.slice(3), axis: (n) => c[n] || c.idle, down: () => false, consume: () => false };
  g.active = g[type];
  g.active.occupied = true;
  return c;
}

try {
  // ---------- the landing mark ----------
  {
    const g = boot({}), m = g.mixer, c = seat(g, 'mixer');
    const mark = () => (!m.aimRing.visible ? '' : m.hitMarker.visible ? 'hit' : m.missMarker.visible ? 'miss' : '');
    const step = () => { g.time += DT; m.update(DT, g.input); g.dirt.update(DT); };
    let last = null;
    for (const i of [0, 3, 5]) {
      const p = g.jobs.plots[i], name = `plot ${p.id}`;
      if (last) g.dirt.receivers.delete(last);
      last = p;
      g.jobs.current = i;
      if (p.state === 'locked') p.startDig();
      g.clearExcavation(p);
      p.startPour();
      const off = () => { // m from where the concrete would land to the formwork
        const { x, z } = m.aimRing.position;
        return Math.max(Math.abs(x - p.def.x) - p.pit.hx, Math.abs(z - p.def.z) - p.pit.hz);
      };
      // filled up under the chute
      m.load = 7.9;
      m.place(PLANT_BAY.x, PLANT_BAY.z + 3.55, 0);
      for (let k = 0; k < 90; k++) { step(); assert.equal(mark(), '', name + ': none at the plant'); }
      assert.equal(m.load, m.capacity);
      // to the avenue, along it, up to the plot, and back to the formwork
      const end = p.def.z + p.pit.hz + 6.75;
      const way = [[PLANT_BAY.x, PLANT_BAY.z + 3.55], [PLANT_BAY.x, 0], [p.def.x, 0], [p.def.x, end + 25], [p.def.x, end]];
      let far = 0, miss = 0, hit = 0;
      for (let k = 1; k < way.length; k++) {
        const [x0, z0] = way[k - 1], [x1, z1] = way[k], n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.5);
        const heading = k === way.length - 1 ? 0 : Math.atan2(x1 - x0, z1 - z0);
        for (let s = 1; s <= n; s++) {
          m.place(x0 + (x1 - x0) * s / n, z0 + (z1 - z0) * s / n, heading);
          step();
          const d = off(), at = `${name}, ${d.toFixed(1)} m off`;
          if (d > 6) { far++; assert.equal(mark(), '', at); }
          else if (d > 0) { miss++; assert.equal(mark(), 'miss', at); }
          else if (d < -0.1) { hit++; assert.equal(mark(), 'hit', at); }
        }
      }
      assert.ok(far > 100 && miss > 5 && hit > 0, `${name}: ${far}, ${miss}, ${hit}`);
      assert.equal(mark(), 'hit');

      // the chute turned past the edge
      m.place(p.def.x, end + 3, 0);
      step();
      assert.equal(mark(), 'miss', name + ': too far back');

      // a spill on the road is marked for as long as it runs
      m.place(p.def.x + 40, 0, Math.PI / 2);
      step();
      assert.equal(mark(), '');
      c.tool.y = 1;
      for (let k = 0; k < 40; k++) step();
      assert.equal(mark(), 'miss', name + ': spilled on the road');
      c.tool.y = 0;
      for (let k = 0; k < 120; k++) step();
      assert.equal(mark(), '', name + ': shut again');

      // a full slab wants no mark, with the chute shut or open
      p.poured = p.pourTarget;
      p.state = 'cure';
      m.place(p.def.x, end, 0);
      for (const y of [0, 1]) {
        c.tool.y = y;
        for (let k = 0; k < 60; k++) { step(); assert.equal(mark(), '', name + ': full'); }
      }
      c.tool.y = 0;
      m.occupied = false;
      p.state = 'pour';
      step();
      assert.equal(mark(), '', name + ': nobody in the seat');
      m.occupied = true;
    }
  }

  // ---------- the prompt after hooking on ----------
  const disk = {}, KEYS = { en: 'Z', az: 'W' };
  let g, c, p, hud;
  const sit = () => {
    c = seat(g, 'crane');
    p = g.jobs.plot;
    hud = Object.assign(Object.create(Hud.prototype), { game: g, promptEl: document.createElement('div') });
    g.stuck = false;
    g.touch = true;
  };
  const step = () => { g.time += DT; g.crane.update(DT, g.input); };
  const glyphs = () => [...hud.promptEl.querySelectorAll('.kc'), ...hud.promptEl.querySelectorAll('.pb'), ...hud.promptEl.querySelectorAll('.pst')].map((e) => e.textContent.trim()).filter(Boolean);
  // all devices and languages say the same thing: 'lift', 'down', 'fits' or nothing
  const TEXTS = {
    lift: ['Lift the load', 'Push the right stick up to lift the load'],
    down: ['Put it down - not in place yet', 'Not in place yet - tap RELEASE to put it down'],
    fits: ['Release - it fits!', 'Tap RELEASE - it fits!'],
  };
  function says(what, name) {
    for (const [lang] of LANGS) {
      setLang(lang);
      for (const dev of ['keyboard', 'azerty', 'gamepad', 'touch']) {
        g.input.lastDevice = dev === 'azerty' ? 'keyboard' : dev;
        g.input.keyLabel = (code) => (code === 'KeyZ' ? (dev === 'azerty' ? KEYS.az : KEYS.en) : code === 'Space' ? 'Space' : code.slice(3));
        hud.updatePrompt();
        const html = hud._prompt, at = `${name}, ${lang}, ${dev}: ${html}`;
        const text = TEXTS[what][dev === 'touch' ? 1 : 0];
        if (lang !== 'en') assert.notEqual(t(text), text, at);
        assert.ok(html.endsWith(t(text)), at);
        assert.doesNotMatch(html, /[{}]|undefined/, at);
        const keys = what === 'lift' ? { keyboard: ['Z'], azerty: ['W'], gamepad: ['RS'] } : { keyboard: ['Space'], azerty: ['Space'], gamepad: ['A'] };
        assert.deepEqual(glyphs(), keys[dev] || [], at);
        if (what === 'lift' && (dev === 'keyboard' || dev === 'azerty')) assert.match(html, /data-codes="ArrowUp/, at);
      }
    }
    setLang('en');
    g.input.lastDevice = 'keyboard';
  }
  const prompt = () => { hud.updatePrompt(); return hud._prompt; };
  const reload = () => {
    assert.ok(g.save.write() !== false && disk.save);
    const from = g.crane.load.pos.clone();
    g = boot(disk, { flatbed: true });
    sit();
    assert.ok(g.crane.load && g.crane.load.pos.distanceTo(from) < 1e-6, 'the load is back on the hook');
    step();
    return g.crane.load;
  };
  const hoist = (y, until, limit = 15) => {
    c.tool.y = y;
    let n = 0;
    while (!until()) { assert.ok(n++ < limit * 60, 'hoisting takes too long'); step(); }
    c.tool.y = 0;
    for (let k = 0; k < 30; k++) step();
  };
  // steer the hook over a point with the easy controls
  const steer = (to) => {
    const { crane } = g;
    for (let k = 0; ; k++) {
      assert.ok(k < 90 * 60, `never gets there: ${JSON.stringify([to, crane.hook])}`);
      const C = crane.toWorld(0, crane.pivotZ), h = crane.hook;
      const r = Math.hypot(h.x - C.x, h.z - C.z), want = Math.hypot(to.x - C.x, to.z - C.z);
      let turn = Math.atan2(to.x - C.x, to.z - C.z) - Math.atan2(h.x - C.x, h.z - C.z);
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      const clamp = (v) => Math.max(-1, Math.min(1, v));
      c.move.y = clamp((want - r) * 0.8);
      c.move.x = clamp(-turn * want * 0.8);
      if (crane.simpleReady && Math.hypot(h.x - to.x, h.z - to.z) < 0.25) break;
      step();
    }
    c.move.x = c.move.y = 0;
    for (let k = 0; k < 60; k++) step();
  };

  g = boot(disk, { flatbed: true });
  sit();
  const i = 1;
  g.jobs.current = i;
  g.jobs.fastForward(g.jobs.plots[i], { ph: 0, el: [] }, false);
  p = g.jobs.plot;
  const kinds = [];
  for (let ph = 0; ph < p.phases.length; ph++) {
    const kind = p.phases[ph].id;
    if (ph) {
      for (const el of p.activeElements()) if (el.state !== 'placed') p.place(el, true);
      p.startElements(ph);
    }
    if (kinds.includes(kind)) continue;
    kinds.push(kind);
    const { crane } = g;
    crane.controlScheme = 'simple';
    if (!ph) { // set up once, as in the game
      const spot = g.jobs.parkingSpot(crane);
      crane.place(spot.x, spot.z, spot.heading);
      crane.setMode('work');
    }
    let el = p.activeElements().filter((e) => e.state !== 'placed').at(-1);
    const name = `${p.id} ${kind}`;
    steer(lugAt(el));
    el = null;
    hoist(-1, () => crane.hook.y - lugAt(g.jobs.pickupCandidate(crane.hook) || { pos: crane.hook, yaw: 0, built: { lift: { x: 0, y: -99, z: 0 } } }).y < 1.6);
    assert.match(prompt(), /Hook on/, name);
    crane.toggleHook();
    el = crane.load;
    assert.ok(el, name);
    const y0 = el.pos.y;
    step();
    says('lift', name + ' just hooked on');
    hoist(-1, () => crane.resting); // the player lowers on: still nothing to put down
    says('lift', name + ' resting in the stack');
    el = reload();
    says('lift', name + ' reloaded in the stack');
    // an older save does not say whether it was lifted
    const text = disk.save;
    disk.save = text.replace(/,"from":[-\d.e]+/, '');
    assert.notEqual(disk.save, text);
    g = boot(disk, { flatbed: true });
    sit();
    step();
    says('lift', name + ' from an older save');
    el = g.crane.load;

    hoist(1, () => el.pos.y > y0 + 3);
    assert.equal(prompt(), '', name + ': on its way');
    el = reload();
    assert.equal(prompt(), '', name + ': on its way after a reload');
    hoist(-1, () => g.crane.resting);
    says('down', name + ' put down again');
    el = reload();
    says('down', name + ' put down, reloaded');
    // let go and hooked on once more: it has to be lifted once more
    g.crane.toggleHook();
    assert.equal(el.state, 'free', name);
    g.crane.toggleHook();
    assert.equal(g.crane.load, el, name);
    step();
    says('lift', name + ' hooked on again');
    hoist(1, () => el.pos.y > y0 + 3);

    // into its place: the texts for the slot come first
    el.pos.set(el.slot.x, el.slot.y, el.slot.z);
    el.yaw = el.slot.yaw;
    g.crane.slotCheck = p.checkSlot(el);
    says('fits', name + ' in place');
    p.place(el, true);
    g.crane.load = null;
  }
  assert.deepEqual(kinds, p.phases.map((ph) => ph.id), 'panels, floor slab, panels upstairs, roof');
} finally {
  setLang('en');
  globalThis.document = previous;
}
console.log('cues passed');
