// The training card from the first scoop to the first wall, on Auto and by hand, with keyboard, gamepad
// and touch: always a picture in the box, and a counter that goes 1, 2, 3 ... up to its own total.
// Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { makeDocument, El } from './mini-dom.mjs';
import { Tutorial } from '../src/game/tutorial.js';
import { Jobs } from '../src/game/jobs.js';
import { ZONES } from '../src/world/layout.js';
import { setLang, LANGS } from '../src/core/i18n.js';
import { Game } from '../src/game/game.js';
import { SaveSystem } from '../src/core/save.js';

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
    input: { lastDevice: { kb: 'keyboard', pad: 'gamepad', touch: 'touch' }[dev], keyLabel: (c) => c.replace(/^(Key|Digit)/, ''), keys: new Set(), labelVersion: 0 },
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

  // ---------- the $500 for the first course, across return visits ----------
  // Money, course and lessons go through the real save and Game.restore(); the site stays as it was left.
  const store = (g, disk) => {
    g.hud.toast = (title, sub) => disk.toasts.push([title, sub]);
    g.sdk = { getItem: () => disk.save ?? null, setItem(k, v) { disk.save = v; disk.writes.push(JSON.parse(v)); return true; } };
    Object.assign(g, { vehicles: [], world: { terrain: { serialize: () => '', deserialize() {} } }, meta: { serialize: () => null, restore() {} } });
    g.jobs.serialize = function () { return { money: this.money, starters: this.starters, stats: this.stats }; };
    g.jobs.restore = function (d) { Object.assign(this, d); };
    g.save = new SaveSystem(g);
    return g;
  };
  const start = (dev, scheme) => {
    const disk = { toasts: [], writes: [] };
    return [store(makeGame(dev, scheme), disk), disk];
  };
  // leave the page (which saves, unless it crashed) and come back
  const revisit = (g, disk, { crash = false, edit } = {}) => {
    if (!crash) g.save.write();
    const n = store(makeGame(g.touch ? 'touch' : g.input.lastDevice === 'gamepad' ? 'pad' : 'kb', g.settings.scheme), disk);
    for (const v of ['excavator', 'truck', 'mixer', 'crane', 'player']) n[v] = g[v];
    n.active = g.active;
    n.jobs.plots = g.jobs.plots;
    const data = n.save.load();
    edit?.(data);
    assert.deepEqual(Game.prototype.restore.call(n, data), []);
    return n;
  };
  const bonusToasts = (disk) => disk.toasts.filter(([title]) => title === '+$500');
  // to the end of the course; the site itself leaves the player with $5000
  const end = (g, disk, paid, what) => {
    g.jobs.money = 5000;
    const from = disk.toasts.length;
    play(g);
    assert.equal(g.jobs.money, paid ? 5500 : 5000, what + ': bonus');
    assert.deepEqual(disk.toasts.slice(from), paid ? [['+$500', 'Training bonus']] : [], what + ': message');
    assert.equal(/\+\$500/.test(el('.tut-te').textContent), paid, what + ': final card');
    // one save holds the payment, the used up bonus and the end of the course
    const writes = disk.writes.length;
    g.save.update(0.02);
    assert.equal(disk.writes.length, writes + 1, what + ': saved at once');
    const { jobs, tutorial } = disk.writes.at(-1);
    assert.deepEqual([jobs.money, tutorial.fin, tutorial.bonus], [paid ? 5500 : 5000, true, false], what);
  };
  // whatever happens after the end, the money stays
  const neverAgain = (g, disk, what) => {
    const { money } = g.jobs, shown = disk.toasts.length;
    const same = (step) => {
      assert.equal(g.jobs.money, money, `${what}, ${step}: money`);
      assert.equal(disk.toasts.length, shown, `${what}, ${step}: message`);
    };
    for (const crash of [true, false]) {
      g = revisit(g, disk, { crash });
      assert.equal(g.tutorial.finished, true, what);
      g.tutorial.tick();
      g.save.update(0.02);
      same('reload after the end');
    }
    for (const reload of ['none', 'left at once', 'crashed after the next frame', 'on the way']) {
      g.tutorial.restart();
      if (reload === 'left at once') g = revisit(g, disk);
      if (reload === 'crashed after the next frame') {
        g.save.update(0.02);
        g = revisit(g, disk, { crash: true });
      }
      assert.deepEqual([g.tutorial.done.size, g.tutorial.finished, g.tutorial.bonus], [0, false, false], what);
      if (reload === 'on the way') {
        play(g, { stop: (id) => id === 'place' });
        g = revisit(g, disk);
      }
      play(g);
      assert.equal(el('.tut-te').textContent.includes('$500'), false);
      g.save.update(0.02);
      same('replay, reload: ' + reload);
      g = revisit(g, disk);
      g.tutorial.tick();
      same('after the replay, reload: ' + reload);
    }
  };
  for (const [dev, scheme] of [['kb', 'assist'], ['pad', 'simple'], ['touch', 'assist']]) {
    const second = scheme === 'assist' ? 'fillauto' : 'fill'; // the card after the first scoop
    for (const stops of [[], [second], ['haul'], ['plant'], ['place'], [second, 'haul', 'plant', 'place']]) {
      let [g, disk] = start(dev, scheme);
      const what = `${dev}, reloads: ${stops.join(' ') || 'none'}`;
      for (const at of stops) {
        play(g, { stop: (id) => id === at });
        assert.ok(g.tutorial.done.size > 0, what);
        g = revisit(g, disk);
        g.tutorial.tick();
        assert.equal(g.tutorial.cur.id, at, what);
        assert.equal(bonusToasts(disk).length, 0, what);
      }
      end(g, disk, true, what);
      neverAgain(g, disk, what);
      assert.equal(bonusToasts(disk).length, 1, what);
    }
  }
  // left before the first scoop, and in the moment between the last step and the final card
  for (const last of [false, true]) {
    let [g, disk] = start('kb', 'assist');
    if (last) {
      play(g, { stop: (id) => id === 'place' });
      ACTS.place[0](g);
      g.tutorial.tick();
      assert.deepEqual([g.tutorial.finished, g.tutorial.okTimer > 0], [false, true]);
    }
    g = revisit(g, disk);
    end(g, disk, true, last ? 'last step done' : 'nothing done');
    neverAgain(g, disk, 'edge ' + last);
  }
  // a crash before the save of the payment loses both, and the return visit pays once
  {
    let [g, disk] = start('kb', 'assist');
    play(g, { stop: (id) => id === 'place' });
    g.save.write();
    play(g);
    assert.equal(g.jobs.money, 5500);
    g = revisit(g, disk, { crash: true });
    assert.deepEqual([g.jobs.money, g.tutorial.finished, g.tutorial.bonus], [5000, false, true]);
    disk.toasts.length = 0;
    end(g, disk, true, 'crash before the save');
    neverAgain(g, disk, 'crash before the save');
  }
  // a new player's course goes on even if a house was finished in the meantime
  {
    let [g, disk] = start('kb', 'assist');
    play(g, { stop: (id) => id === 'plant' });
    g.jobs.plots.push({ state: 'done' });
    g = revisit(g, disk);
    assert.equal(g.tutorial.off, false);
    end(g, disk, true, 'a house already built');
  }
  // skipped, or started over in the middle: no bonus, neither at once nor after a reload
  for (const how of ['skip', 'restart']) for (const reload of [false, true]) {
    let [g, disk] = start('kb', 'assist');
    play(g, { stop: (id) => id === 'haul' });
    if (how === 'skip') {
      const press = () => el('.tut-skip').dispatchEvent(Object.assign(new Event('pointerdown'), { stopPropagation() {} }));
      press();
      assert.deepEqual([g.tutorial.off, g.tutorial.bonus], [false, true], 'asks first');
      press();
      assert.deepEqual([g.tutorial.off, g.tutorial.bonus], [true, false]);
      if (reload) g = revisit(g, disk);
      assert.equal(g.tutorial.off, true);
    }
    g.tutorial.restart();
    if (reload) g = revisit(g, disk);
    end(g, disk, false, `${how}, reload ${reload}`);
    neverAgain(g, disk, how);
  }
  // Saves from before the flag, damaged ones and those from before the training: nothing says that the bonus is due.
  for (const [what, tutorial] of Object.entries({
    'nothing done, or just started over': { d: [], s: [], off: false, fin: false },
    'on the way': { d: ['look', 'walk', 'getin', 'digmode', 'auto'], off: false, fin: false },
    'no training': null,
    'odd flag': { d: [], off: false, fin: false, bonus: 'yes' },
  })) {
    let [g, disk] = start('kb', 'assist');
    g = revisit(g, disk, { edit: (data) => { data.tutorial = tutorial; } });
    end(g, disk, false, 'older save, ' + what);
    neverAgain(g, disk, 'older save, ' + what);
  }
  for (const state of [{ off: true }, { fin: true }]) {
    const g = makeGame('kb', 'assist');
    g.tutorial.restore({ d: [], ...state, bonus: true });
    assert.equal(g.tutorial.bonus, false);
  }

  // ---------- a tablet with a keyboard or a gamepad ----------
  // Every step in the words of what the player has in hand, also when that changes in the middle of it.
  const DEVICES = { kb: 'keyboard', pad: 'gamepad', touch: 'touch' };
  const TAP = { en: /\b(tap|swipe|thumb)\b/i, de: /\b(tipp|antipp|wisch|daumen)/i, es: /\b(toca|desliza|dedo)\b/i, fr: /\b(touche|doigt|pouce)\b/i, it: /\b(tocca|scorri|dito|pollice)\b/i, pt: /\b(toque|deslize|dedo)\b/i };
  const OWN = { kb: ['.kc', '.kcl', '.ms'], pad: ['.pb', '.pst'], touch: ['.tg-btn', '.tg-stick'] };
  const bar = () => el('.tut-pr').querySelector('i').style.width;
  let switched = 0;
  const drawn = (e) => e.className + '(' + e.nodes.map((n) => (n instanceof El ? drawn(n) : n)).join('|') + ')';
  // the card as it stands, on each device in turn, and back on the one it was on
  const eachDevice = (g, what) => {
    const T = g.tutorial, cur = T.cur, mem = T.mem, was = g.input.lastDevice, state = [el('.tut-n').textContent, bar(), el('.tut-ti').textContent, el('.tut-pay').textContent, JSON.stringify(mem), T.preOk, T.stepTime];
    const cards = {};
    for (const dev of lang === 'en' ? ['touch', 'kb', 'pad', 'touch', 'pad', 'kb', 'touch'] : ['kb', 'pad', 'touch']) { // every change once
      g.input.lastDevice = DEVICES[dev];
      T.tick();
      const at = `${what}, ${dev}`, pic = el('.tut-g'), text = el('.tut-te').textContent;
      assert.equal(T.cur, cur, at);
      assert.equal(T.mem, mem, at + ': what was done so far');
      assert.deepEqual([el('.tut-n').textContent, bar(), el('.tut-ti').textContent, el('.tut-pay').textContent, JSON.stringify(mem), T.preOk, T.stepTime], state, at);
      picture(at);
      for (const [other, marks] of Object.entries(OWN)) if (other !== dev) for (const m of marks) assert.equal(pic.querySelectorAll(m).length, 0, `${at}: ${m} of ${other}`);
      assert.doesNotMatch(text, /[{}]|undefined/, at);
      if (dev !== 'touch') assert.doesNotMatch(text, TAP[lang], at);
      else assert.doesNotMatch(text, /\bTab\b|\b(LB|RB|LT|RT|Y|X)\b/, at);
      const card = drawn(pic) + drawn(el('.tut-te'));
      if (cards[dev]) assert.equal(card, cards[dev], at + ': the same card again');
      cards[dev] = card;
    }
    if (new Set(Object.values(cards)).size > 1) switched++;
    g.input.lastDevice = was;
    T.tick();
  };
  let lang;
  for ([lang] of LANGS) for (const scheme of ['assist', 'simple']) for (const dev of lang === 'en' ? ['kb', 'pad', 'touch'] : ['touch']) {
    setLang(lang);
    const g = makeGame(dev, scheme), seen = new Set();
    g.touch = true;
    Object.assign(g, { active: null, player: { pos: { x: 30, z: 30 } } });
    g.excavator.mode = 'drive';
    for (let turn = 0; !g.tutorial.finished; turn++) {
      const T = g.tutorial;
      assert.ok(turn < 60, 'the training ends');
      T.okTimer = 0;
      T.tick();
      if (T.finished) break;
      const { id } = T.cur, what = `${lang} ${scheme} ${id}`;
      seen.add(id);
      eachDevice(g, what);
      // out of the machine, or in another one: how to get back
      const { active } = g;
      for (const other of [null, g.mixer]) if ((active || id === 'getin') && active !== other && !['totruck', 'crane', 'wait', 'upgrade', 'mixer', 'digmode', 'fillauto', 'fill'].includes(id)) {
        g.active = other;
        T.tick();
        if (T.cur?.id === id) eachDevice(g, what + (other ? ' in the mixer' : ' on foot'));
        g.active = active;
        if (other && !seen.has('mixer')) T.done.delete('mixer'); // sitting in it counted as its step
        T.tick();
      }
      for (const act of ACTS[id]) {
        act(g);
        T.tick();
        if (T.cur?.id === id) eachDevice(g, `${what} after ${act}`);
      }
    }
    assert.deepEqual([...seen], ['look', 'walk', 'getin', 'digmode', ...(scheme === 'assist' ? AUTO : HAND), ...REST]);
  }
  assert.ok(switched > 500, switched + ' cards that differ by device');
  // the arm locked on: STOP is a button for fingers only, a mouse clicks the key on the card
  setLang(lang = 'en');
  {
    const g = makeGame('touch', 'assist');
    play(g, { stop: (id) => id === 'fillauto' });
    Object.assign(g.excavator.assist, { state: 'cut', auto: true });
    g.tutorial.tick();
    assert.match(el('.tut-te').textContent, /Tap STOP/);
    for (const [device, text] of [['gamepad', /^Hold A /], ['keyboard', /^Click or press Space /], ['touch', /Tap STOP/]]) {
      g.input.lastDevice = device;
      g.tutorial.tick();
      assert.match(el('.tut-te').textContent, text);
    }
    // a computer whose screen was touched has no such buttons
    g.touch = false;
    g.tutorial.tick();
    assert.match(el('.tut-te').textContent, /^Click or press Space /);
  }
} finally {
  setLang('en');
  Object.assign(globalThis, before);
}
