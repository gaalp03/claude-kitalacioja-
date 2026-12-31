// The first haul's card: first the road (drive, steer, follow the arrow), and only close to the Spoil Yard
// "turn round and back up". Driven from plot A on all three streets with keyboard, gamepad and touch; real
// valley and truck. Run from tools/test-unit.mjs. `--report` prints where the card changed.
import assert from 'node:assert/strict';
import { makeDocument, El } from './mini-dom.mjs';
const previous = { document: globalThis.document, window: globalThis.window };
globalThis.window = { addEventListener() {} };
globalThis.document = makeDocument();
document.body.append(new El('div', { id: 'ui' }));
const { boot } = await import('./stand-world.mjs');
const { Tutorial } = await import('../src/game/tutorial.js');
const { setLang, LANGS } = await import('../src/core/i18n.js');

const report = process.argv.includes('--report'), DT = 1 / 60, GATE = [66, -42];
const DEVICES = {
  keyboard: { far: [/^W gas, S brake \/ reverse, A D steer\. Follow the arrow/, 'KeyW'], near: [/^Turn round, then back up with S until/, 'KeyS'] },
  gamepad: { far: [/^RT gas, left stick steers\. Follow the arrow/, 'pb-RT'], near: [/^Turn round, then back up with LT until/, 'pb-LT'] },
  touch: { far: [/^Left stick ↑ drives, ← → steers\. Follow the arrow/, 'd-up'], near: [/^Turn round, then back up with left stick ↓ until/, 'd-down'] },
};
const el = (s) => document.body.querySelector(s);
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

try {
  for (const street of [0, 1, 2]) {
    const g = boot({}, { street }), J = g.jobs, tr = g.truck, start = { x: tr.pos.x, z: tr.pos.z, heading: tr.heading };
    const move = { x: 0, y: 0 }, idle = { x: 0, y: 0 };
    g.input = { fleetIndex: null, lastDevice: 'keyboard', labelVersion: 0, keys: new Set(), axis: (n) => (n === 'move' ? move : idle), down: () => false, consume: () => false, keyLabel: (c) => c.replace(/Key|Digit/, ''), fingerOn: () => false };
    g.playTime = 100;
    g.rig.yaw = 0;
    g.finds = null;
    g.active?.exit();
    g.active = tr;
    tr.enter();
    const before = ['look', 'walk', 'getin', 'digmode', 'auto', 'fillauto', 'totruck'];
    const course = (saved = { d: before, s: ['auto', 'fillauto', 'totruck'], bonus: true }) => {
      el('.tut')?.remove();
      g.tutorial = new Tutorial(g);
      g.tutorial.restore(JSON.parse(JSON.stringify(saved)));
      g.tutorial.tick();
      return g.tutorial;
    };
    const load = () => { tr.heap.h.fill(tr.capacity * 0.9 / tr.heap.h.length / tr.heap.cell ** 2); };
    const put = (x, z, heading = Math.PI) => { tr.place(x, z, heading); tr.speed = move.x = move.y = 0; };
    // 'far' or 'near', after checking text, picture and the unseen text that keeps the height
    const shown = (at) => {
      const { far, near } = DEVICES[g.input.lastDevice], text = el('.tut-te').textContent, says = far[0].test(text) ? 'far' : 'near';
      const [own, other] = says === 'far' ? [far, near] : [near, far];
      assert.match(text, own[0], at);
      assert.match(text, /Spoil Yard\.$/, at);
      assert.match(el('.tut-tw').textContent, other[0], at + ': room for the other text');
      const marks = el('.tut-g').all.map((e) => e.className + ' ' + (e.dataset.codes || '')).join(' ');
      assert.ok(marks.includes(own[1]), `${at}: ${own[1]} in ${marks}`);
      if (g.input.lastDevice !== 'keyboard') assert.ok(!marks.includes(other[1]), `${at}: no ${other[1]}`);
      return says;
    };
    const metres = () => Math.abs(tr.pos.x - GATE[0]) + Math.abs(tr.pos.z - GATE[1]);
    const step = () => { g.time += DT; tr.update(DT, g.input); g.dirt.update(DT); J.update(DT); };

    for (const device of Object.keys(DEVICES)) {
      const what = `street ${street + 1}, ${device}`;
      g.touch = device === 'touch';
      g.input.lastDevice = device;
      put(start.x, start.z, start.heading);
      load();
      let T = course();
      assert.equal(T.cur.id, 'haul');
      const count = el('.tut-n').textContent, title = el('.tut-ti').textContent, d0 = T.mem.d0;
      assert.match(count, /^4 \/ \d+$/);
      assert.equal(shown(what + ', at the pit'), 'far');

      // the drive, to a stop in front of the gate
      const changes = [];
      let last = 'far', n = 0;
      for (const [x, z] of [[-24, 0], [58, 0], [66, -10], [66, -39]]) {
        for (let i = 0; ; i++) {
          assert.ok(i < 60 * 30, `${what}: stuck at ${tr.pos.x.toFixed(1)}, ${tr.pos.z.toFixed(1)}`);
          const dx = x - tr.pos.x, dz = z - tr.pos.z, d = Math.hypot(dx, dz), err = wrap(Math.atan2(dx, dz) - tr.heading);
          if (d < (z === -39 ? 1.5 : 6)) break;
          const want = Math.min(Math.abs(err) > 0.4 ? 4 : 12, Math.sqrt(25 + 6 * d));
          move.y = tr.speed < want ? 1 : tr.speed > want + 0.7 ? -0.8 : 0;
          move.x = -Math.max(-1, Math.min(1, err * 2.5));
          step();
          if (n++ % 9) continue;
          T.tick();
          assert.equal(T.cur.id, 'haul', what);
          const now = shown(what);
          if (now !== last) changes.push(metres());
          last = now;
        }
      }
      if (report) console.log(what, 'changed at', changes.map((m) => m.toFixed(1)).join(', '), 'm');
      assert.equal(changes.length, 1, what + ': one change on the way');
      assert.ok(changes[0] <= 25 && changes[0] > 22, `${what}: at ${changes[0]} m`);
      assert.equal(last, 'near', what);
      assert.deepEqual([el('.tut-n').textContent, el('.tut-ti').textContent, T.mem.d0], [count, title, d0], what + ': still the same step');

      // back and forth between the two distances: whatever it said stays
      const shunt = (says) => {
        for (const m of [26, 34, 25.5, 30, 34.5, 25.2, 34.9]) {
          put(66, GATE[1] + m);
          T.tick();
          assert.equal(shown(`${what}, ${m} m`), says);
        }
      };
      shunt('near');
      put(66, GATE[1] + 35.5);
      T.tick();
      assert.equal(shown(what + ', driven away'), 'far');
      shunt('far');

      // a reload on the way
      for (const [m, says] of [[40, 'far'], [30, 'far'], [20, 'near'], [5, 'near']]) {
        put(66, GATE[1] + m);
        T.tick();
        const saved = T.serialize();
        T = course(saved);
        assert.equal(T.cur.id, 'haul');
        assert.equal(shown(`${what}, reload at ${m} m`), says);
        assert.equal(el('.tut-n').textContent, count, what);
      }

      // the rear inside: time to tip. Out of the seat neither text shows
      put(66, -46, 0);
      T.tick();
      assert.equal(T.cur.id, 'tip', what);
      assert.equal(el('.tut-tw').textContent, '', what);
      put(66, -30);
      T.tick();
      assert.equal(shown(what + ', out of the yard again'), 'near');
      g.active = g.excavator;
      T.tick();
      assert.match(el('.tut-te').textContent, /Get back into the dump truck/, what);
      assert.equal(el('.tut-tw').textContent, '', what);
      g.active = tr;
    }

    // later hauls for the same pit, and plot C, which is closer to the yard than its road
    const p = J.plot;
    p.dug = p.digTarget;
    const late = course({ d: [...before, 'haul', 'tip'], s: [], bonus: true });
    put(start.x, start.z, start.heading);
    late.tick();
    assert.deepEqual([late.cur.id, late.prompt.id, shown('last soil of the pit')], ['finishdig', 'haul', 'far']);
    put(66, -30);
    late.tick();
    assert.equal(shown('last soil, at the yard'), 'near');
    assert.match(late.prompt.title, /^Haul .* m³ of spoil$/);
    p.dug = 0;
    course();
    for (const x of [26, 34, 38]) {
      put(x, -31);
      g.tutorial.tick();
      assert.equal(shown('plot C, x ' + x), 'far');
    }

    // every language has its own words for both
    if (!street) for (const [lang] of LANGS) {
      setLang(lang);
      for (const device of Object.keys(DEVICES)) {
        g.touch = device === 'touch';
        g.input.lastDevice = device;
        const texts = [40, 10].map((m) => { put(66, GATE[1] + m); course(); return el('.tut-te').textContent; });
        assert.notEqual(...texts);
        for (const s of texts) {
          assert.doesNotMatch(s, /[{}]|undefined/);
          assert.equal(/Spoil Yard/.test(s), lang === 'en', `${lang}: ${s}`);
        }
      }
      setLang('en');
    }
  }
} finally {
  setLang('en');
  Object.assign(globalThis, previous);
}
console.log('first haul passed');
