// Help with the crane's hook leaves the screen as soon as the player has done what it says, so that it never
// contradicts the prompt. A real crane steered to a real part, with the real Hud.hint(), clearHint(),
// updatePrompt() and update(). Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
const { boot } = await import('./stand-world.mjs');
const { Hud } = await import('../src/ui/hud.js');
const { setLang, t } = await import('../src/core/i18n.js');
const { lugAt } = await import('../src/game/plot.js');
const { Game } = await import('../src/game/game.js');
const DT = 1 / 60, nop = () => {};
const HOOK = 'Bring the hook right above a lifting point (the steel lugs) to hook on.';
const REST = 'Lower the load until it rests, then release it.';
const STOW = 'Set the load down before stowing the outriggers.';
const LINE = 'Not quite - line it up with the blue outline.';
const OTHER = 'The delivery truck is waiting: clear the road.';

try {
  const g = boot({}, { flatbed: true }), { crane, jobs } = g;
  const p = jobs.plots[1];
  jobs.current = 1;
  jobs.fastForward(p, { ph: 0, el: [] }, false);
  g.stuck = false;
  g.touch = true;
  g.tutorial = null;
  g.crew.onPerfectFit = nop;
  delete g.hint; // the real one
  assert.equal(g.hint, Game.prototype.hint);

  // sticks and buttons
  const sticks = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 } }, pressed = new Set();
  g.input = { fleetIndex: null, lastDevice: 'touch', keyLabel: (code) => code.slice(3), axis: (n) => sticks[n], down: () => false, consume: (n) => pressed.delete(n) };
  const hud = g.hud = Object.assign(Object.create(Hud.prototype), {
    game: g, shownMoney: 0, hintTimer: 0, moneyEl: document.createElement('div'), hintEl: document.createElement('div'), promptEl: document.createElement('div'),
    radio: { update: nop }, toast: nop, floatMoney: nop, coinBurst: nop, banner: nop,
  });
  for (const part of ['updateContract', 'refreshValley', 'refreshGoal', 'refreshMeta', 'updateNews', 'stackLayout', 'updateFloaters', 'currentWaypoint', 'updateDigSwitch', 'updateKeys', 'updateMachine', 'updateWaypoint', 'updateFleet', 'updateMapButton', 'drawMap']) hud[part] = nop;
  const shown = () => (hud.hintEl.classList.contains('show') ? hud.hintEl.textContent : '');
  const step = () => { g.time += DT; crane.update(DT, crane.occupied ? g.input : null); hud.update(DT); };
  const press = (button = 'action') => { pressed.add(button); step(); };
  const wait = (s) => { for (let i = 0; i < Math.round(s * 60); i++) step(); };
  const until = (done, y = 0) => {
    sticks.tool.y = y;
    for (let n = 0; !done(); n++) { assert.ok(n < 1200, 'takes too long'); step(); }
    sticks.tool.y = 0;
  };
  // steer the hook over a point with the easy controls
  const steer = (to, near = 0.2) => {
    const limit = (v) => Math.max(-1, Math.min(1, v));
    for (let k = 0; ; k++) {
      assert.ok(k < 90 * 60, 'never gets there');
      const C = crane.toWorld(0, crane.pivotZ), h = crane.hook, want = Math.hypot(to.x - C.x, to.z - C.z);
      const turn = Math.atan2(to.x - C.x, to.z - C.z) - Math.atan2(h.x - C.x, h.z - C.z);
      sticks.move.y = limit((want - Math.hypot(h.x - C.x, h.z - C.z)) * 0.8);
      sticks.move.x = limit(-Math.atan2(Math.sin(turn), Math.cos(turn)) * want * 0.8);
      if (crane.simpleReady && Math.hypot(h.x - to.x, h.z - to.z) < near) break;
      step();
    }
    sticks.move.x = sticks.move.y = 0;
    wait(1);
  };
  // hang the load somewhere else without the trip there; `rests`: as if it stood on something
  const put = (el, { dx = 0, dy = 0, turn = 0, rests = false }) => {
    el.pos.set(el.slot.x + dx, el.slot.y + dy, el.slot.z);
    el.yaw = el.slot.yaw + turn;
    crane.resting = rests;
  };

  g.resumeSeat(crane);
  crane.controlScheme = 'simple';
  const spot = jobs.parkingSpot(crane);
  crane.place(spot.x, spot.z, spot.heading);
  crane.setMode('work');
  const parts = p.activeElements().filter((e) => e.state !== 'placed'), first = parts.at(-1);

  // ---------- a miss, another one, then the hook holds ----------
  steer(lugAt(first));
  until(() => crane.hook.y - lugAt(first).y > 3.6, 1);
  press();
  assert.ok(!crane.load);
  assert.equal(shown(), HOOK, 'too high');
  wait(3);
  press();
  wait(3);
  assert.equal(shown(), HOOK, 'a second miss starts the 4 s again');
  wait(1.1);
  assert.equal(shown(), '');
  press();
  assert.equal(shown(), HOOK, 'and a later one brings it back');
  until(() => jobs.pickupCandidate(crane.hook) && crane.hook.y - lugAt(jobs.pickupCandidate(crane.hook)).y < 1.6, -1);
  assert.equal(shown(), HOOK, 'not hooked on yet');
  press();
  const el = crane.load;
  assert.ok(el);
  assert.equal(shown(), '', 'gone with the part on the hook');
  assert.equal(hud._prompt, 'Push the right stick up to lift the load', 'only the prompt is left');

  // ---------- help from somewhere else ----------
  until(() => crane.resting, -1);
  press(); // set down where it stands
  assert.ok(!crane.load);
  until(() => crane.hook.y - lugAt(el).y > 3.6, 1);
  press();
  assert.equal(shown(), HOOK);
  g.hint(OTHER);
  until(() => jobs.pickupCandidate(crane.hook) && crane.hook.y - lugAt(jobs.pickupCandidate(crane.hook)).y < 1.6, -1);
  const left = hud.hintTimer;
  assert.ok(left > 1);
  press();
  assert.ok(crane.load === el);
  assert.equal(shown(), OTHER, 'not the crane\'s to take away');
  wait(left - 0.1);
  assert.equal(shown(), OTHER, 'its full time');
  wait(0.2);
  assert.equal(shown(), '');

  // ---------- refused releases, then a fit ----------
  until(() => el.pos.y > el.slot.y + 3, 1);
  press();
  assert.ok(crane.load === el);
  assert.equal(shown(), REST);
  wait(1);
  assert.equal(shown(), REST, 'still in the air');
  press('mode');
  assert.equal(crane.mode, 'work');
  assert.equal(shown(), STOW);
  // turned the way of its outline and over it, but too high (the real slot, the real help)
  steer(lugAt(el, el.slot), 0.1);
  until(() => p.checkSlot(el).aligned);
  press();
  assert.ok(crane.load === el);
  assert.equal(shown(), t('Lower the load'));
  until(() => p.checkSlot(el).ok, -1);
  hud.update(DT);
  assert.equal(shown(), '', 'low enough: the prompt says to release it');
  assert.equal(hud._prompt, 'Tap RELEASE - it fits!');
  press('mode');
  wait(0.5);
  assert.ok(p.checkSlot(el).ok);
  assert.equal(shown(), STOW, 'an answer to a press while it fits stays to be read');
  crane.toggleHook();
  hud.update(DT);
  assert.equal(el.state, 'placed');
  assert.equal(shown(), '');

  // ---------- wrong height, wrong turn, beside the outline: hooked again ----------
  const other = parts.find((e) => e !== el);
  other.plot = p;
  // the hook over its lugs, wherever it stands
  const grab = () => { const lug = lugAt(other); crane.hook.set(lug.x, lug.y + 1, lug.z); crane.toggleHook(); assert.ok(crane.load === other); hud.update(DT); };
  grab();
  for (const [where, text] of [
    [{ dy: 1.2 }, 'Lower the load'], [{ dy: -1.2 }, 'Raise the load'],
    [{ turn: 0.6 }, 'Not quite - turn the load with the "Turn" buttons to match the blue outline.'], [{ dx: 1.5 }, LINE],
  ]) {
    put(other, { ...where, rests: true });
    crane.toggleHook();
    hud.update(DT);
    assert.equal(other.state, 'free', text);
    assert.equal(shown(), text);
    grab();
    assert.equal(shown(), '', text + ': hooked again');

    // the same again, and something else to say in between
    put(other, { ...where, rests: true });
    crane.toggleHook();
    assert.equal(shown(), text, 'said again');
    g.hint(OTHER);
    grab();
    assert.equal(shown(), OTHER);
    hud.clearHint(OTHER);
  }
  // refused, then put down far from the outline: done as told, and nothing new to say
  put(other, { dx: 9, dy: 3 });
  crane.toggleHook();
  assert.equal(shown(), REST);
  crane.resting = true;
  crane.toggleHook();
  hud.update(DT);
  assert.equal(other.state, 'free');
  assert.equal(shown(), '');
  // refused, then set in its place
  grab();
  put(other, { dx: 9, dy: 3 });
  crane.toggleHook();
  assert.equal(shown(), REST);
  put(other, {});
  crane.toggleHook();
  hud.update(DT);
  assert.equal(other.state, 'placed');
  assert.equal(shown(), '');

  // ---------- leaving the crane ----------
  const miss = () => { crane.hook.y += 8; crane.toggleHook(); assert.equal(shown(), HOOK); };
  miss();
  g.exitVehicle(true);
  hud.update(DT);
  assert.equal(shown(), '', 'out of the seat');
  g.resumeSeat(crane);
  miss();
  g.resumeSeat(g.truck);
  hud.update(DT);
  assert.equal(shown(), '', 'in another machine');
  g.resumeSeat(crane);
  miss();
  g.hint(OTHER);
  g.exitVehicle(true);
  hud.update(DT);
  assert.equal(shown(), OTHER);
  hud.clearHint(OTHER);
  g.resumeSeat(crane);
  miss();
  press('mode');
  assert.equal(crane.mode, 'drive');
  assert.equal(shown(), '', 'outriggers stowed: there is no hook to steer');

  // ---------- another language in between ----------
  crane.setMode('work');
  miss();
  setLang('de');
  crane.untell();
  assert.equal(shown(), '', 'known by what was shown, not by its translation now');
} finally {
  setLang('en');
  globalThis.document = previous;
}
console.log('hook help passed');
