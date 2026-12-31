// Getting the mixer's rear hopper under the plant's chute: the cue above the machine panel and the training
// card say what is left to do, from every side, and following it fills the drum. Real valley. Run from
// tools/test-unit.mjs (plain Node, no renderer). `--report` prints what the drivers were told.
import assert from 'node:assert/strict';
import { makeDocument, El } from './mini-dom.mjs';
const previous = { document: globalThis.document, window: globalThis.window };
globalThis.window = { addEventListener() {} };
globalThis.document = makeDocument();
document.body.append(new El('div', { id: 'ui' }));
const { boot } = await import('./stand-world.mjs');
const { Hud } = await import('../src/ui/hud.js');
const { Tutorial } = await import('../src/game/tutorial.js');
const { needsConcrete } = await import('../src/game/jobs.js');
const { PLANT_BAY } = await import('../src/world/layout.js');
const { setLang, t, LANGS } = await import('../src/core/i18n.js');

const report = process.argv.includes('--report'), DT = 1 / 60, { x: X, z: Z } = PLANT_BAY;
const TEXT = {
  forward: ['Pull forward - rear hopper under the chute'], back: ['Reverse - rear hopper under the chute'],
  align: ['Line the mixer up with the chute'], hold: ['Hold still - loading starts'],
  brake: ['Brake - the hopper is under the chute', 'Hold BRAKE - the hopper is under the chute'],
};
const CARD = { forward: /Pull forward/, back: /Reverse/, align: /Line the mixer up/, brake: /Brake and hold still/, hold: /Brake and hold still/, '': /until the hopper at the back is below it, then stop/ };

try {
  const g = boot({}), m = g.mixer, J = g.jobs, p = J.plot;
  const stick = { x: 0, y: 0 }, idle = { x: 0, y: 0 };
  let brake = false;
  g.input = { fleetIndex: null, lastDevice: 'keyboard', labelVersion: 0, keys: new Set(), axis: (n) => (n === 'move' ? stick : idle), down: (n) => n === 'action' && brake, consume: () => false, keyLabel: (c) => c.replace('Key', ''), fingerOn: () => false };
  let bumps = 0;
  g.audio = { play(id) { if (id === 'bump') bumps++; } };
  g.clearExcavation(p);
  p.startPour();
  p.pourTarget = 6;
  g.active = m;
  m.occupied = true;
  g.playTime = 100;
  g.upgrades = { engine: 1 };
  g.rig.yaw = 0;
  const hud = Object.assign(Object.create(Hud.prototype), { game: g, promptEl: document.createElement('div') });
  const T = g.tutorial = new Tutorial(g);
  const prompt = () => { hud.updatePrompt(); return hud.promptEl.textContent; };
  const card = () => { T.okTimer = 0; T.tick(); return document.body.querySelector('.tut-te').textContent; };
  const step = (n = 1) => { for (let i = 0; i < n; i++) { g.time += DT; m.update(DT, g.input); g.dirt.update(DT); J.update(DT); } };
  const put = (x, z, heading, load = 0) => {
    m.place(x, z, heading);
    m.resetTools();
    m.speed = stick.x = stick.y = 0;
    m.load = load;
    m.waiting = brake = false;
  };
  const told = (cue, name) => {
    assert.equal(m.bayCue, cue, name);
    assert.ok(prompt().endsWith(cue ? TEXT[cue][0] : '') && (cue || !prompt()), `${name}: ${prompt()}`);
    assert.match(card(), CARD[cue], name);
    assert.equal(T.cur.id, 'plant');
    assert.equal(J.waypoint().label, 'Concrete Plant', name);
    assert.deepEqual([J.waypoint().x, J.waypoint().z], [X, Z], name);
  };

  // the cab is under the chute, the hopper is not: nothing comes, and the driver hears why
  put(50, 44, 0);
  for (let i = 0; i < 5; i++) { step(60); assert.equal(m.load, 0); told('forward', 'cab under the chute'); }
  // the hopper is: 0.6 s to settle, then concrete until 6 m³ are aboard
  put(50, 47.55, 0);
  step();
  told('hold', 'hopper under the chute');
  step(34);
  assert.ok(!m.loading && m.load === 0, 'not before 0.6 s');
  told('hold', 'settling');
  step(3);
  assert.ok(m.loading && m.load > 0);
  assert.match(prompt(), /^Loading concrete… \d+%$/);
  while (m.load < 6) { assert.equal(J.waypoint().label, 'Concrete Plant'); step(); }
  assert.equal(J.waypoint().label, 'Formwork', 'off to the first slab with 6 m³');
  assert.match(prompt(), /^Enough for the slab/);
  T.tick();
  assert.equal(T.cur?.id ?? 'pour', 'pour');
  step(120);
  assert.match(prompt(), /^Drum full/, 'fills to the top by itself');
  T.done.delete('plant');
  T.cur = null;

  // the other way round, too far, too short, beside it, and out of reach
  put(50, 44, Math.PI); step(); told('forward', 'from the north, cab under the chute');
  put(50, 40.45, Math.PI); step(); told('hold', 'from the north');
  put(50, 53, 0); step(); told('back', 'overshot');
  put(50, 35, Math.PI); step(); told('back', 'overshot from the north');
  put(50, 36, Math.PI); step(); told('back', 'backing in');
  put(53, 40, 0); step(); told('align', 'beside the bay');
  put(48, 41, 0.6); step(); told('align', 'a post in the way');
  put(50, 33, 0); step(); told('', 'where the crew leaves it');
  put(0, 0, 0); step(); told('', 'out on the road');
  // rolling through
  put(50, 47.55, 0); m.speed = 2; step(); told('brake', 'rolling');
  put(50, 47.55, 0); m.speed = -2; step(); told('brake', 'rolling back');

  // leaving early with enough to pour is fine, and so is a full drum: no word about the hopper
  for (const [load, cue] of [[3, false], [0.6, false], [0.3, true], [8, false]]) for (const z of [44, 49, 53]) {
    put(50, z, 0, load);
    m.speed = 2;
    step();
    assert.equal(/hopper/.test(prompt()), cue, `${load} m³ at ${z}: ${prompt()}`);
  }
  // one the crew has left there fills up first
  put(50, 44, 0, 2.3);
  m.waiting = true;
  step();
  assert.ok(needsConcrete(m, p));
  told('forward', 'waiting mixer');
  // no slab to pour, no cue
  put(50, 44, 0);
  p.state = 'dig';
  step();
  assert.equal(prompt(), '');
  p.state = 'pour';

  // wherever it says forwards or backwards, that alone does it, and nothing is in the way
  const count = {};
  const others = g.vehicles.filter((v) => v !== m);
  for (const v of others) v.place(-60 - 9 * others.indexOf(v), 38, 0);
  for (let z = 32; z <= 56; z += 2) for (let x = 45; x <= 55; x += 1) for (let h = 0; h < 24; h++) {
    const heading = (h * Math.PI) / 12;
    put(x, z, heading);
    if (m.colliders.some((c) => { const w = m.toWorld(c.x, c.z); return g.world.collide({ x: w.x, z: w.z }, c.r); })) continue;
    const cue = m.bayCue;
    count[cue] = (count[cue] || 0) + 1;
    if (cue !== 'forward' && cue !== 'back') continue;
    const at = `${x}, ${z}, ${h * 15}°: ${cue}`, sign = cue === 'back' ? -1 : 1;
    let s = 0;
    while (m.bayCue === cue) {
      assert.ok((s += 0.1) < 11, at + ' never gets there');
      m.place(m.pos.x + Math.sin(heading) * 0.1 * sign, m.pos.z + Math.cos(heading) * 0.1 * sign, heading);
      for (const c of m.colliders) {
        const w = m.toWorld(c.x, c.z), hit = g.world.colliders.find((k) => !k.box && Math.hypot(k.x - w.x, k.z - w.z) < k.r + c.r && Math.abs(k.x - X) < 4 && Math.abs(k.z - Z) < 4);
        assert.ok(!hit, at + ' into a post');
      }
    }
    assert.equal(m.bayCue, 'hold', at);
  }
  if (report) console.log(count);
  assert.ok(count.forward > 40 && count.back > 40 && count.align > 100, JSON.stringify(count));

  // drivers who do as they are told, with the real drive
  for (const [name, x, z, heading] of [['from the south', 50, 38, 0], ['from the north', 50, 50, Math.PI], ['overshot', 50, 54, 0], ['backing in', 50, 36, Math.PI], ['a bit off', 51, 39, -0.1]]) {
    put(x, z, heading);
    bumps = 0;
    const heard = [];
    for (let i = 0; !m.loading; i++) {
      assert.ok(i < 60 * 15, name + ' never loads: ' + heard);
      const cue = m.bayCue;
      if (cue !== heard.at(-1)) heard.push(cue);
      stick.y = cue === 'forward' ? 1 : cue === 'back' ? -1 : 0;
      brake = cue === 'brake';
      step();
    }
    if (report) console.log(name, heard.join(' > '));
    assert.deepEqual(heard, [Math.abs(heading) > 3 === (z < 44) || z === 54 ? 'back' : 'forward', 'brake', 'hold'], name);
    assert.equal(bumps, 0, name);
  }

  // every language and device: the words and the picture of what the player holds
  const SPOTS = { forward: [50, 44, 0, 0], back: [50, 53, 0, 0], align: [53, 40, 0, 0], brake: [50, 47.55, 0, 2], hold: [50, 47.55, 0, 0] };
  g.touch = true;
  for (const [lang] of LANGS) {
    setLang(lang);
    document.body.querySelector('.tut')?.remove();
    const L = g.tutorial = new Tutorial(g);
    for (const [cue, [x, z, h, speed]] of Object.entries(SPOTS)) {
      put(x, z, h);
      m.speed = speed;
      const cards = new Set();
      for (const [device, key, own] of [['keyboard', '.kc', ['.kc']], ['gamepad', '.pb', ['.pb', '.pst']], ['touch', '', ['.tg-btn', '.tg-stick']]]) {
        g.input.lastDevice = device;
        const at = `${lang} ${cue} ${device}`, says = prompt(), text = TEXT[cue][device === 'touch' ? 1 : 0] || TEXT[cue][0];
        if (lang !== 'en') assert.notEqual(t(text), text, at);
        assert.ok(says.endsWith(t(text)), `${at}: ${says}`);
        assert.equal(hud.promptEl.querySelectorAll('.kc').length + hud.promptEl.querySelectorAll('.pb').length, cue === 'brake' && key ? 1 : 0, at);
        L.okTimer = 0;
        L.tick();
        const pic = document.body.querySelector('.tut-g');
        assert.ok(pic.children.length > 0, at);
        if (cue !== 'hold') assert.ok(own.some((s) => pic.querySelector(s)), at + ': the control');
        assert.equal(L.wants('action'), cue === 'brake', at);
        cards.add(document.body.querySelector('.tut-te').textContent);
      }
      assert.equal(cards.size, 1);
    }
  }
} finally {
  setLang('en');
  Object.assign(globalThis, previous);
}
console.log('plant bay passed');
