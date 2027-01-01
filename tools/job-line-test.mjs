// The gravel job in the contract card: a real valley, the real card and the real truck on plots B, D and F of
// all three streets. Offer while the crane waits, one press into the truck, fetch, load, bring and tip with a
// reload at every step, paid and gone. None on A, C and E or during the pit, nothing written while the text
// stays the same. `--street=0` to `2` runs one of them, `--part=0` to `2` only A and B, C and D or E and F. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
const doc = globalThis.document = makeDocument();
const { boot, fitAll } = await import('./stand-world.mjs');
const { Hud } = await import('../src/ui/hud.js');
const { setLang } = await import('../src/core/i18n.js');
const { GRAVEL_LOAD, GRAVEL_NEED, SPOTS } = await import('../src/game/gravel.js');
const { GRAVEL_BAY } = await import('../src/world/layout.js');
const { MAT } = await import('../src/world/terrain.js');
const { formatMoney } = await import('../src/core/util.js');
const DT = 1 / 60, nop = () => {};
const only = process.argv.find((a) => a.startsWith('--street='))?.slice(9);
const part = process.argv.find((a) => a.startsWith('--part='))?.slice(7);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// the real card, without the rest of the interface
function card(g) {
  const root = doc.createElement('div');
  root.innerHTML = '<div id="contract"><button id="c-job" hidden><span class="j-ic"></span><span class="j-tx"><em></em><b></b></span><span class="j-v"></span><span class="j-k"></span></button></div>';
  const box = root.querySelector('#c-job');
  const hud = Object.assign(Object.create(Hud.prototype), {
    game: g, contractEl: root.querySelector('#contract'), hintTimer: 0,
    jobEl: { box, name: box.querySelector('b'), val: box.querySelector('.j-v'), key: box.querySelector('.j-k') },
    job: { stage: '', pct: 0, pay: 0, device: '', label: '', seat: '' },
  });
  box.onclick = () => g.callMachine(g.truck);
  for (const k of ['toast', 'hint', 'banner', 'coinBurst', 'floatMoney', 'floatText', 'fade', 'clearHint']) hud[k] = nop;
  Object.defineProperty(hud, 'quiet', { value: false });
  return hud;
}

try {
  setLang('en');
  for (const street of only ? [+only] : [0, 1, 2]) {
    const disk = {};
    let g, J, G, tr, tip = false;
    const wire = (off = true) => {
      g = boot(disk, { flatbed: true, street });
      fitAll(g, 0);
      J = g.jobs; G = J.gravel; tr = g.truck;
      g.finds = null;
      g.tutorial.off = off;
      g.meta.teaseTomorrow = nop;
      const none = { x: 0, y: 0 };
      g.input = { fleetIndex: null, lastDevice: 'keyboard', axis: () => none, down: () => false, consume: (n) => n === 'tip' && tip && !(tip = false), keyLabel: (c) => c.slice(5), fingerOn: () => false };
      g.hud = card(g);
    };
    const step = (n = 1, dt = DT) => { while (n--) { g.time += dt; g.active?.update(dt, g.input); g.dirt.update(dt); g.delivery.update(dt); J.update(dt); g.hud.updateJob(); } };
    const SLOW = 0.05; // the game's longest frame, for the flatbed's drive
    const line = () => { g.hud.updateJob(); const { box, name, val } = g.hud.jobEl; return box.hidden ? '' : name.textContent + ' ' + val.textContent; };
    const seat = (v) => { g.active?.exit(); g.active = v; v.enter(); step(); };
    // The whole valley from the save. That takes seconds, so on the second and third street most steps only
    // send the job itself through the save.
    const reload = (at, whole = !street) => {
      const was = line();
      if (whole) { g.save.write(); wire(); } else G.restore(JSON.parse(JSON.stringify({ g: G.serialize() })).g);
      step();
      assert.equal(line(), was, at + ': the same line after a reload');
    };
    const place = (x, z, h) => { tr.place(x, z, h); tr.resetTools(); step(2); };
    const begin = (i) => {
      const p = J.plots[i];
      if (i && J.plots[i - 1].state !== 'done') J.fastForward(J.plots[i - 1], { ph: 9, el: [] }, true);
      if (i) { J.current = i; J.assignWish(p); p.startDig(); G.begin(p); }
      step();
      return p;
    };
    // the real slab: poured full, cured, and the real flatbed on its way
    const slab = (p) => {
      p.poured = p.pourTarget;
      step(2);
      assert.equal(p.state, 'cure');
    };
    wire();
    for (let i = 0; i < 6; i++) {
      if (part && i >> 1 !== +part) { if (i < part * 2) J.fastForward(J.plots[i], { ph: 9, el: [] }, true); continue; }
      let p = begin(i);
      const at = `street ${street + 1}, plot ${p.id}`, pay = '+' + formatMoney(Math.round(1200 * J.payMultiplier()));
      const offer = 'Gravel for the driveway ' + pay;
      assert.equal(line(), '', at + ': nothing during the pit');
      g.mixer.place(-48, 38, Math.PI); // out of the flatbed's way
      g.crane.place(-66, 40, 0);
      g.excavator.place(-72, 40, 0);
      tr.place(-60, 44, 0);
      seat(g.mixer);
      p.startPour();
      p.time = 60;
      step(10);
      assert.equal(line(), '', at + ': nothing while there is concrete to pour');
      slab(p);
      if (!SPOTS[p.id]) {
        for (let n = 0; n < 20 * 90 && p.state !== p.phases[0].id; n++) { step(1, SLOW); assert.equal(line(), '', at + ': no gravel on this contract'); }
        assert.equal(p.state, p.phases[0].id);
        continue;
      }

      // the offer, its words and keys
      const { box, key } = g.hud.jobEl;
      assert.equal(line(), offer, at);
      assert.ok(g.hud.contractEl.classList.contains('has-job') && !box.disabled);
      assert.equal(box.getAttribute('aria-label'), 'Switch to the dump truck. Extra job: Gravel for the driveway, ' + pay);
      assert.match(key.textContent, /2/);
      g.input.lastDevice = 'gamepad'; line();
      assert.match(key.textContent, /Y/);
      g.touch = true; g.input.lastDevice = 'touch'; line();
      assert.equal(key.textContent, '', 'no key for a finger');
      g.touch = false; g.input.lastDevice = 'keyboard';
      g.tutorial.off = false;
      assert.equal(line(), '', at + ': not beside the training');
      g.tutorial.off = true;
      for (let n = 0; p.state === 'cure'; n++) { assert.ok(n < 400); step(); }
      assert.equal(p.state, 'delivery');
      assert.equal(line(), offer, at + ': while the flatbed is on the road');
      reload(at + ', offer');
      p = J.plot;

      // nobody takes it: gone with the first parts
      if (!street) {
        const kept = disk.save;
        seat(g.crane);
        let waited = 0;
        for (; p.state === 'delivery'; waited++) { assert.ok(waited < 20 * 90); assert.equal(line(), offer, at); step(1, SLOW); }
        assert.equal(line(), '', at + ': gone once there is something to lift');
        disk.save = kept; wire(); step(); p = J.plot;
      }

      // one press leads into the truck, more of them do no harm
      const clock = p.time;
      seat(g.crane);
      g.hud.jobEl.box.click();
      g.hud.jobEl.box.click();
      assert.equal(g.switching, tr);
      await sleep(320);
      assert.ok(g.active === tr && !g.switching, at + ': in the truck');
      step();
      assert.equal(line(), 'Fetch the gravel ' + pay);
      assert.ok(g.hud.jobEl.box.disabled && !g.hud.jobEl.key.textContent, 'no button once there');
      assert.ok(!g.hud.jobEl.box.getAttribute('aria-label').includes('Switch'));
      assert.equal(J.waypoint().label, 'Gravel Pit', 'the arrow leads there');
      g.hud.jobEl.box.click(); g.callMachine(tr);
      assert.ok(g.active === tr && !g.switching, at + ': a second press');
      assert.ok(!G.taken);
      reload(at + ', in the truck');
      p = J.plot;
      seat(g.crane);
      assert.equal(line(), offer, at + ': only looked at the truck');
      seat(tr);
      tr.speed = 3; step(3); tr.speed = 0;
      assert.ok(G.taken, at + ': on the way');
      seat(g.crane);
      assert.equal(line(), 'Fetch the gravel ' + pay, at + ': it stays from now on');
      reload(at + ', on the way', true);
      p = J.plot;
      assert.ok(p.time - clock < 1, 'the build clock runs as before');

      // the walls are being set meanwhile
      for (let n = 0; p.state !== p.phases[0].id; n++) { assert.ok(n < 20 * 90); step(1, SLOW); }
      assert.equal(line(), 'Fetch the gravel ' + pay, at + ': beside the walls');
      assert.ok(g.hud.contractEl.classList.contains('lifting'));

      // under the chute
      seat(tr);
      assert.ok(!g.hud.contractEl.classList.contains('lifting'));
      place(GRAVEL_BAY.x, GRAVEL_BAY.z + 1.1, 0);
      const seen = new Set();
      for (let n = 0; tr.load() < GRAVEL_LOAD / 2 || tr.heap.mat !== MAT.GRAVEL; n++) { assert.ok(n < 1200); step(); seen.add(line()); }
      assert.ok(seen.size > 20 && [...seen].slice(1).every((s) => /^Loading gravel… \d+%$/.test(s)), at + ': ' + [...seen].slice(0, 4));
      g.save.write(); wire(); step(); p = J.plot;
      assert.match(line(), /^Loading gravel… (4|5)\d%$/, at + ': half full after a reload');
      for (let n = 0; tr.load() < GRAVEL_LOAD - 0.02; n++) { assert.ok(n < 1200); step(); }
      step(60);
      assert.equal(line(), 'Deliver the gravel ' + pay, at);

      // nothing is written and hardly anything allocated while the text stays
      const { box: b, name, val } = g.hud.jobEl, writes = [];
      for (const el of [b, name, val, g.hud.jobEl.key]) { el.setAttribute = () => writes.push(el); Object.defineProperty(el, 'textContent', { configurable: true, get: () => '', set: () => writes.push(el) }); Object.defineProperty(el, 'innerHTML', { configurable: true, set: () => writes.push(el) }); }
      g.hud.contractEl.classList.toggle = () => writes.push('class');
      if (globalThis.gc) {
        let least = Infinity; // the first rounds are not compiled yet
        for (let round = 0; round < 6; round++) {
          globalThis.gc();
          const before = process.memoryUsage().heapUsed;
          for (let n = 0; n < 1e4; n++) g.hud.updateJob();
          least = Math.min(least, (process.memoryUsage().heapUsed - before) / 1e4);
        }
        if (process.argv.includes('--report')) console.log(at, least.toFixed(1), 'bytes per frame');
        assert.ok(least < 64, `${at}: ${least.toFixed(1)} bytes per frame`); // a few boxed numbers, no text and no object
      } else for (let n = 0; n < 100; n++) g.hud.updateJob();
      assert.equal(writes.length, 0, at + ': nothing written');
      g.hud = card(g);
      reload(at + ', full');
      p = J.plot;
      seat(g.crane);
      assert.equal(line(), 'Deliver the gravel ' + pay, at + ': also from the crane');
      seat(tr);

      // at the spot
      const { spot } = G;
      place(spot.x + 4.6 * Math.sin(spot.yaw), spot.z + 4.6 * Math.cos(spot.yaw), spot.yaw);
      J.haul.trip = null; // brought here by hand, so no smooth haul
      assert.equal(line(), 'Tip the gravel ' + pay, at);
      reload(at + ', at the spot');
      p = J.plot;
      J.haul.trip = null;
      const money = J.money;
      tip = true;
      for (let n = 0; !G.done; n++) { assert.ok(n < 60 * 20); assert.equal(line(), 'Tip the gravel ' + pay, at + ': until it is paid'); step(); }
      assert.equal(J.money - money, Math.round(1200 * J.payMultiplier()), at + ': paid');
      assert.equal(line(), '', at + ': done');
      step(20 * 12, SLOW);
      assert.ok(line() === '' && !g.hud.contractEl.classList.contains('has-job'));
      reload(at + ', paid');

      // lost on the way: no second trip, no line
      const again = () => { // the same contract with the job still to do
        tr.heap.clear(); tr.heap.mat = MAT.GRAVEL; tr.heap.addAt(0, 0, GRAVEL_LOAD);
        place(-20, 0, 0);
        J.haul.trip = null;
        G.restore({ taken: true });
        step();
        assert.equal(line(), 'Deliver the gravel ' + pay, at);
      };
      again();
      G.returning = true;
      tr.heap.clear();
      step(2);
      assert.ok(G.spent && G.open && line() === '', at + ': spent');
      reload(at + ', spent');

      // the handover closes it, with gravel aboard as well
      again();
      p = J.plot;
      J.fastForward(p, { ph: 9, el: [] }, true);
      assert.ok(p.state === 'done' && G.fill < GRAVEL_NEED);
      assert.equal(line(), '', at + ': closed by the handover');
      reload(at + ', handed over');
    }
  }
  console.log('ok - gravel job in the contract card');
} finally {
  globalThis.document = previous;
}
