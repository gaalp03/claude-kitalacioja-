// The training card from the first scoop to the first wall, on Auto and by hand, with keyboard, gamepad
// and touch: always a picture in the box, and a counter that goes 1, 2, 3 ... up to its own total.
// Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { makeDocument, El } from './mini-dom.mjs';
import { Tutorial } from '../src/game/tutorial.js';
import { Jobs } from '../src/game/jobs.js';
import { ZONES } from '../src/world/layout.js';

const before = { document: globalThis.document, window: globalThis.window };
globalThis.window = { addEventListener() {} };

const AUTO = ['auto', 'fillauto'], HAND = ['lower', 'scoop', 'swing', 'dump', 'fill'];
const REST = ['totruck', 'haul', 'tip', 'finishdig', 'upgrade', 'mixer', 'plant', 'pour', 'wait', 'crane', 'park', 'setup', 'hook', 'place'];

// a first game: seated in the excavator, in dig mode
function makeGame(dev, scheme) {
  globalThis.document = makeDocument();
  document.body.append(new El('div', { id: 'ui' }));
  const at = (x, z) => ({ x, z });
  const g = {
    touch: dev === 'touch', playTime: 10, scene: { add() {} }, settings: { scheme }, hud: { toast() {}, bannerTimer: 0 }, upgrades: {},
    input: { lastDevice: dev === 'pad' ? 'gamepad' : 'keyboard', keyLabel: (c) => c.replace(/^(Key|Digit)/, ''), keys: new Set(), labelVersion: 0 },
    rig: { yaw: 0 }, player: { pos: at(30, 30) },
    excavator: { type: 'excavator', pos: at(0, 0), mode: 'dig', controlScheme: scheme, capacity: 1, fill: 0, over: false, predictsCatch() { return this.over; }, assist: { state: 'idle', auto: false } },
    truck: { type: 'truck', pos: at(8, 0), y: 0, soil: 0, capacity: 8, tip: 0, inYard: false, load() { return this.soil; }, canTip() { return this.inYard; }, toWorld: () => at(8, 0) },
    mixer: { type: 'mixer', pos: at(20, 0), load: 0, capacity: 6 },
    crane: { type: 'crane', pos: at(60, 0), mode: 'drive', outrig: 0, load: null, speed: 0 },
  };
  const plot = { state: 'dig', def: at(2, 0), dug: 0, digTarget: 10, spoil: 0, spoilTarget: 8.2, poured: 0, pourTarget: 5 };
  g.jobs = Object.assign(Object.create(Jobs.prototype), { game: g, current: 0, plots: [plot], starters: [], stats: { lifted: 0 }, money: 0, payMultiplier: () => 1, waypoint: () => null });
  g.active = g.excavator;
  g.tutorial = new Tutorial(g);
  return g;
}

// what the player does on each card; several entries are several moments on the same card
const STATES = ['aim', 'cut', 'scoop', 'lift', 'swing', 'dump', 'rest'];
const ACTS = {
  look: [(g) => { g.tutorial.yawAcc = 2; }],
  walk: [(g) => { g.player.pos = { x: 1, z: 1 }; }],
  getin: [(g) => { g.active = g.excavator; g.excavator.mode = 'drive'; }],
  digmode: [(g) => { g.excavator.mode = 'dig'; }],
  auto: [...STATES.map((s) => (g) => { g.excavator.assist.state = s; }), (g) => { g.truck.soil = 1; g.excavator.assist.state = 'idle'; }],
  fillauto: [(g) => { g.excavator.assist.state = 'cut'; g.excavator.assist.auto = true; }, (g) => { g.truck.soil = 8; g.excavator.assist = { state: 'idle', auto: false }; }],
  lower: [(g) => { g.excavator.fill = 0.1; }],
  scoop: [(g) => { g.excavator.fill = 1; }],
  swing: [(g) => { g.excavator.over = true; }],
  dump: [(g) => { g.excavator.fill = 0; }, (g) => { g.truck.soil = 1; }],
  fill: [(g) => { g.truck.soil = 8; }],
  totruck: [(g) => { g.active = g.truck; }],
  haul: [(g) => { g.truck.pos = { x: ZONES.spoil.x, z: ZONES.spoil.z }; g.truck.inYard = true; }],
  tip: [(g) => { g.truck.soil = 0; g.jobs.plot.spoil = 6; }],
  finishdig: [(g) => { g.active = g.excavator; }, (g) => { Object.assign(g.jobs.plot, { state: 'pour', dug: 10, spoil: 8 }); g.jobs.money = 5000; }],
  upgrade: [(g) => { g.upgrades.speed = 1; }],
  mixer: [(g) => { g.active = g.mixer; }],
  plant: [(g) => { g.mixer.load = 6; }],
  pour: [(g) => { g.jobs.plot.poured = 5; g.jobs.plot.state = 'cure'; }],
  wait: [(g) => { g.jobs.plot.state = 'walls'; }],
  crane: [(g) => { g.active = g.crane; }],
  park: [(g) => { g.crane.pos = { x: 5, z: 0 }; }],
  setup: [(g) => { g.crane.mode = 'work'; }, (g) => { g.crane.outrig = 1; }],
  hook: [(g) => { g.crane.load = {}; }],
  place: [(g) => { g.crane.load = null; g.jobs.stats.lifted++; }],
};

const el = (sel) => document.body.querySelector(sel);
const count = () => el('.tut-n').textContent.split(' / ').map(Number);
const picture = (what) => assert.ok(el('.tut-g').children.length > 0, 'empty picture: ' + what);

// play on until the training ends or stop(id) says so; returns the cards as [id, number, total]
function play(g, { reload = false, stop = () => false, cards = [] } = {}) {
  for (let turn = 0; turn < 60; turn++) {
    let T = g.tutorial;
    T.okTimer = 0;
    T.tick();
    if (T.finished) { picture('final card'); return cards; }
    const id = T.cur.id;
    if (cards.at(-1)?.[0] !== id) cards.push([id, ...count()]);
    if (stop(id)) return cards;
    if (reload) {
      const saved = JSON.parse(JSON.stringify(T.serialize())), shown = count();
      document.body.querySelector('.tut').remove();
      T = g.tutorial = new Tutorial(g);
      T.restore(saved);
      T.tick();
      assert.equal(T.cur.id, id, 'the same card after a reload');
      assert.deepEqual(count(), shown, 'the same number after a reload: ' + id);
    }
    for (const act of ACTS[id]) {
      picture(id);
      const [n] = count();
      act(g);
      T.tick();
      picture(id + ' after ' + act);
      if (T.cur?.id === id) assert.equal(count()[0], n);
    }
  }
  assert.fail('the training does not end: ' + cards.join(' | '));
}

// 1, 2, 3 ... and the last card is the total. The total itself stays put unless the path changes.
function checkCount(cards, ids, first = 1) {
  assert.deepEqual(cards.map((c) => c[0]), ids);
  cards.forEach(([id, n, of], i) => {
    assert.equal(n, first + i, 'number of ' + id);
    assert.equal(of, first + ids.length - 1, 'total on ' + id);
  });
}

try {
  for (const dev of ['kb', 'pad', 'touch']) for (const [scheme, lessons] of [['assist', AUTO], ['simple', HAND], ['pro', HAND]]) {
    for (const reload of [false, true]) checkCount(play(makeGame(dev, scheme), { reload }), [...lessons, ...REST]);

    // replayed from the menu on foot, once everything is built up to the walls: only what is left to do
    const g = makeGame(dev, scheme);
    play(g);
    g.tutorial.restart();
    assert.deepEqual(play(g).map((c) => c[1]), [1, 2], 'hook and place, the crane still stands ready');
    // and in a new pit, out of the machine
    const again = makeGame(dev, scheme);
    play(again, { stop: (id) => id === 'totruck' });
    again.tutorial.restart();
    Object.assign(again, { active: null, player: { pos: { x: 30, z: 30 } } });
    again.excavator.mode = 'drive';
    again.excavator.fill = 0;
    again.excavator.over = false;
    again.truck.soil = 0;
    checkCount(play(again), ['look', 'walk', 'getin', 'digmode', ...lessons, ...REST]);
  }

  // steps that are already done before their card would come up are not on the path
  {
    const g = makeGame('kb', 'assist');
    g.upgrades.speed = 1;
    g.mixer.load = 6;
    const cards = play(g);
    assert.deepEqual(cards.map((c) => c[0]), [...AUTO, ...REST].filter((id) => id !== 'upgrade' && id !== 'plant'));
    assert.deepEqual(cards.map((c) => c[1]), cards.map((_, i) => i + 1));
    assert.equal(cards.at(-1)[1], cards.at(-1)[2]);
    assert.ok(cards.every((c, i) => !i || c[2] <= cards[i - 1][2]), 'the total only shrinks');
  }

  // the driver leaves the yard before tipping: one number back with the card, and on as before
  {
    const g = makeGame('touch', 'assist'), cards = play(g, { stop: (id) => id === 'tip' });
    assert.deepEqual(cards.at(-1), ['tip', 5, 16]);
    g.truck.inYard = false;
    g.tutorial.tick();
    assert.equal(g.tutorial.cur.id, 'haul');
    assert.deepEqual(count(), [4, 16]);
    assert.deepEqual(play(g).map((c) => c[1]), Array.from({ length: 13 }, (_, i) => i + 4));
  }

  // Auto <-> Manual on the way
  const toggle = (g, scheme) => {
    const auto = g.excavator.controlScheme === 'assist';
    g.excavator.controlScheme = g.settings.scheme = scheme;
    g.tutorial.digSchemeChanged(!auto);
    g.tutorial.okTimer = 0;
    g.tutorial.tick();
  };
  {
    const g = makeGame('kb', 'assist');
    play(g, { stop: (id) => id === 'auto' });
    assert.deepEqual(count(), [1, 16]);
    toggle(g, 'simple');
    assert.equal(g.tutorial.cur.id, 'lower');
    assert.deepEqual(count(), [1, 19]);
    play(g, { stop: (id) => id === 'scoop' });
    assert.deepEqual(count(), [2, 19]);
    toggle(g, 'assist');
    assert.equal(g.tutorial.cur.id, 'auto');
    assert.deepEqual(count(), [2, 17], 'lowering the bucket was a step, the rest by hand is gone');
    checkCount(play(g), [...AUTO, ...REST], 2);
  }
  {
    const g = makeGame('pad', 'assist');
    play(g, { stop: (id) => id === 'fillauto' });
    toggle(g, 'pro');
    assert.equal(g.tutorial.cur.id, 'fill');
    checkCount(play(g), ['fill', ...REST], 2);
  }
  {
    // while a card stays up, its total follows the switch
    const g = makeGame('kb', 'assist');
    g.excavator.mode = 'drive';
    play(g, { stop: (id) => id === 'digmode' });
    assert.deepEqual(count(), [1, 17]);
    toggle(g, 'simple');
    assert.equal(g.tutorial.cur.id, 'digmode');
    assert.deepEqual(count(), [1, 20]);
  }

  // a save from before the counter followed the player: same steps, bonuses and progress, a fitting number
  for (const [scheme, lessons] of [['assist', AUTO], ['simple', HAND]]) {
    const g = makeGame('kb', scheme);
    g.active = g.truck;
    g.truck.soil = 8;
    g.jobs.starters = ['bucket', 'load'];
    const old = { d: ['look', 'walk', 'getin', 'digmode', ...AUTO, ...HAND, 'totruck'], off: false, fin: false };
    g.excavator.controlScheme = 'simple'; // the setting reaches the excavator after the restore
    g.tutorial.restore(JSON.parse(JSON.stringify(old)));
    g.excavator.controlScheme = scheme;
    assert.deepEqual(g.tutorial.serialize().d, old.d);
    checkCount(play(g), REST.slice(1), lessons.length + 2);
    assert.deepEqual(g.jobs.starters, ['bucket', 'load']);
  }
  for (const s of [{ d: [], off: true }, { d: ['look'], off: false, fin: true }]) {
    const g = makeGame('kb', 'assist');
    g.tutorial.restore(s);
    assert.equal(g.tutorial.off, s.off);
    assert.equal(g.tutorial.finished, !!s.fin);
  }
} finally {
  Object.assign(globalThis, before);
}
