// Phones held sideways: messages about money and jobs stand over the machine card, which is back after the
// last of them; anything about the work itself comes at once, below that card. The real Hud.toast() and
// Hud.stackLayout() on a small stand-in DOM. Run from tools/test-unit.mjs in its own process.
import assert from 'node:assert/strict';
import { El, makeDocument } from './mini-dom.mjs';

let clock = 0, timers = [];
for (const [name, value] of Object.entries({
  window: Object.assign(new EventTarget(), { innerWidth: 844, innerHeight: 390 }), document: makeDocument(), navigator: { getGamepads: () => [] },
  setTimeout: (run, ms = 0) => { timers.push({ at: clock + ms, run }); return timers.at(-1); }, clearTimeout: (x) => { timers = timers.filter((o) => o !== x); },
})) Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
document.querySelector = (s) => document.body.querySelector(s);

const { Hud } = await import('../src/ui/hud.js');
const { Meta } = await import('../src/game/meta.js');

function boot({ touch = true, w = 844, h = 390 } = {}) {
  timers = [];
  Object.assign(window, { innerWidth: w, innerHeight: h });
  document.body.innerHTML = '<div id="ui"><div class="hud-tl"></div><div class="hud-tr"></div><div id="keys"></div><div class="show" id="machine"></div><div id="radio"></div><div id="hint"></div><div id="toasts"></div><div id="news"></div><div id="banner"></div></div>';
  document.body.className = '';
  const root = document.body.querySelector('#ui'), el = (id) => root.querySelector('#' + id);
  const game = { touch, active: {}, tutorial: null };
  const hud = Object.assign(Object.create(Hud.prototype), {
    game, root, toastsEl: el('toasts'), newsEl: el('news'), machineEl: el('machine'), keysEl: el('keys'), hintEl: el('hint'), bannerEl: el('banner'),
    radio: { el: el('radio') }, controls: { key: '' }, mVals: {}, cardUp: null, trackControlsUse() {}, touchLane: () => ({ right: h, floor: h, top: h }),
  });
  hud.stackLayout();
  return hud;
}
// the frames of Hud.update() that matter here
function run(hud, s, each) {
  for (let i = 0; i < Math.round(s * 60); i++) {
    clock += 1000 / 60;
    for (const x of timers.filter((o) => o.at <= clock)) { timers.splice(timers.indexOf(x), 1); x.run(); }
    hud._stackT = (hud._stackT || 0) - 1 / 60;
    if (hud._stackT <= 0) { hud._stackT = 0.2; hud.stackLayout(); }
    each?.();
  }
}
const texts = (el) => el.children.map((d) => d.querySelector('b').textContent);
const covered = (hud) => hud.root.classList.contains('news-on');

{ // the machine card makes room for two messages and is back after the last one
  const hud = boot(), meta = Object.assign(Object.create(Meta.prototype), { game: { hud } });
  hud.coinBurst = () => {};
  assert.equal(covered(hud), false);
  meta.celebratePayment(2500, 'Daily job done: Dig 10 m³', 'Weekly goal 4 / 10');
  run(hud, 1, () => assert.ok(covered(hud)));
  meta.celebratePayment(1000, 'Level 2 bonus');
  run(hud, 0.1);
  assert.deepEqual([texts(hud.newsEl), texts(hud.toastsEl)], [['+$2,500', '+$1,000'], []]);
  assert.equal(hud.newsEl.querySelector('.t-note').textContent, 'Weekly goal 4 / 10');
  run(hud, 2.1, () => assert.ok(covered(hud), 'the second message still stands there'));
  run(hud, 0.2);
  assert.equal(covered(hud), false, 'the card is back while the last message fades');
  run(hud, 1);
  assert.equal(hud.newsEl.children.length + hud.toastsEl.children.length, 0);
  assert.ok(hud.machineEl.classList.contains('show'));
}
{ // a warning is not held back, takes no place from the good news and does not hide the card
  const hud = boot();
  hud.toast('Could not save your progress', '', 'warn', 7);
  assert.deepEqual(texts(hud.toastsEl), ['Could not save your progress'], 'on the page at once');
  run(hud, 0.1);
  assert.equal(covered(hud), false);
  hud.toast('+$1', 'x', 'money');
  hud.toast('+$2', 'x', 'money');
  hud.toast('+$3', 'x', 'job');
  hud.toast('Wish missed', 'x');
  run(hud, 0.1);
  assert.deepEqual([texts(hud.newsEl), texts(hud.toastsEl)], [['+$2', '+$3'], ['Could not save your progress', 'Wish missed']]);
  assert.ok(parseFloat(hud.toastsEl.style.top) >= hud.machineEl.getBoundingClientRect().bottom, 'warnings stand below the card');
}
{ // an overload belongs to the card: it is back at once, the message moves below it
  const hud = boot();
  hud.toast('+$1', 'x', 'money', 5);
  run(hud, 0.1);
  hud.mVals.cls = 'over';
  run(hud, 0.25);
  assert.deepEqual([covered(hud), texts(hud.newsEl), texts(hud.toastsEl)], [false, [], ['+$1']]);
  hud.mVals.cls = '';
  run(hud, 0.25);
  assert.deepEqual([covered(hud), texts(hud.newsEl)], [true, ['+$1']]);
}
{ // the training card is never covered; its place is free once it is gone
  const hud = boot(), tut = new El('div', { class: 'tut show' });
  document.body.append(tut);
  hud.toast('+$500', 'Training bonus', 'money', 5);
  run(hud, 0.1);
  assert.deepEqual([covered(hud), texts(hud.toastsEl)], [false, ['+$500']]);
  tut.classList.remove('show');
  run(hud, 0.25);
  assert.deepEqual([covered(hud), texts(hud.newsEl)], [true, ['+$500']]);
  // turned upright: the usual column
  Object.assign(window, { innerWidth: 390, innerHeight: 844 });
  run(hud, 0.25);
  assert.deepEqual([covered(hud), texts(hud.newsEl), texts(hud.toastsEl)], [false, [], ['+$500']]);
}
{ // the radio takes the machine card's place on the smallest phones
  const hud = boot({ w: 640, h: 360 });
  hud.radio.el.classList.add('show');
  hud.stackLayout();
  hud.toast('+$1', 'x', 'money');
  assert.deepEqual([texts(hud.newsEl), texts(hud.toastsEl)], [[], ['+$1']]);
}
for (const o of [{ touch: false, w: 1280, h: 720 }, { touch: false, w: 900, h: 510 }, { w: 390, h: 844 }]) { // as before
  const hud = boot(o);
  hud.toast('+$1', 'job', 'money', 2.3, 'week');
  run(hud, 0.1);
  assert.deepEqual([covered(hud), texts(hud.toastsEl), hud.toastsEl.querySelector('span').textContent], [false, ['+$1'], 'job · week']);
}
console.log('toast-test: ok');
