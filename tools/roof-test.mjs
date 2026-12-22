// The outline of every element against the element set in its slot, and the last metres of every roof half:
// marker, distance and prompt must tell the same story. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Vector3 } from 'three';
import { makeDocument } from './mini-dom.mjs';

globalThis.document = makeDocument();
const { boot } = await import('./stand-world.mjs');
const { Hud } = await import('../src/ui/hud.js');
const { SLOT_R, lugAt } = await import('../src/game/plot.js');

const g = boot({}), J = g.jobs, crane = g.crane, FPS = 60;
g.crew.onPerfectFit = () => {};
g.input.lastDevice = 'keyboard';
g.input.label = g.input.keyLabel = () => 'Space';
const hud = Object.assign(Object.create(Hud.prototype), { game: g, promptEl: { innerHTML: '', classList: { add() {}, remove() {}, toggle() {} } } });
const show = () => {
  hud._prompt = undefined;
  hud.updatePrompt();
  const w = hud.currentWaypoint();
  return { w, prompt: hud._prompt, label: hud.waypointLabel(w, w.dist) };
};
const corners = (root) => {
  root.updateMatrixWorld(true);
  const all = [], v = new Vector3();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const a = o.geometry.attributes.position;
    for (let i = 0; i < a.count; i++) all.push(v.fromBufferAttribute(a, i).applyMatrix4(o.matrixWorld).toArray());
  });
  return all;
};

// the boom tip is held by the test, everything below it is the crane's own
const tip = new Vector3();
crane.tipWorld = (out = new Vector3()) => out.copy(tip);
crane.controlScheme = 'simple';
crane.occupied = true;
crane.mode = 'work';
crane.outrig = 1;
g.active = crane;

function hang(el, side, height) {
  const lug = lugAt(el, el.slot);
  crane.rigging = 1.6;
  crane.ropeLen = 8;
  // `side` metres off the slot, up the slope towards the ridge
  tip.set(lug.x - Math.sin(el.slot.yaw) * side, lug.y + crane.rigging + height + crane.ropeLen, lug.z - Math.cos(el.slot.yaw) * side);
  crane.hook.set(tip.x, tip.y - crane.ropeLen, tip.z);
  crane.hookVel.set(0, 0, 0);
  crane.hookInit = true;
  crane._lastTip = null;
  crane.slotCheck = null;
  crane.resting = crane._wasResting = false;
  crane.load = el;
  el.plot.removeCollider(el);
  el.state = 'hooked';
  el.yaw = el.slot.yaw + Math.PI / 2; // the way it lay on the timber
  J.prepareHook(el);
}

let gables = 0;
for (const p of J.plots) {
  J.current = J.plots.indexOf(p);
  p.phases.forEach((phase, i) => {
    p.startElements(i);
    for (const el of p.activeElements()) {
      el.plot = p;
      const name = `plot ${p.id}, ${phase.id}, ${el.e.side}`;
      const ghost = corners(el.ghost), gable = el.e.roof === 'gable';
      if (phase.id !== 'roof') {
        p.place(el, true);
      } else {
        gables += gable;
        // a hand's breadth too far up the slope, where the inner feet stand over the other half
        hang(el, 0.3, 5);
        let w = show().w;
        const lug = lugAt(el, el.slot);
        assert.deepEqual([w.x, w.y, w.z], [lug.x, lug.y, lug.z], name + ': marked where the hook has to go');
        let fits = 0;
        for (let k = 0; k < 24 * FPS; k++) {
          if (k > 5 * FPS && !crane.resting) crane.ropeLen += 0.5 / FPS;
          crane.updateHook(1 / FPS, 0);
          const s = show(), fit = p.checkSlot(el);
          w = s.w;
          assert.equal(w.label, 'Target');
          assert.ok(Math.abs(w.dist - fit.dist) < 1e-9, name + ': one distance');
          if (/it fits/.test(s.prompt)) {
            fits++;
            assert.ok(w.dist <= SLOT_R && s.label === 'Target', `${name}: "${s.prompt}" with "${s.label}"`);
          }
          if (/ m$/.test(s.label)) assert.ok(!fit.aligned && !/it fits|Lower|Raise/.test(s.prompt), `${name}: "${s.prompt}" with "${s.label}"`);
        }
        assert.ok(crane.resting, name + ': comes to rest');
        assert.ok(fits > FPS && p.checkSlot(el).perfect, `${name}: the crew guides it into a perfect fit ${JSON.stringify(p.checkSlot(el))}`);
        crane.toggleHook();
        assert.equal(el.state, 'placed', name);
      }
      const set = corners(el.obj);
      assert.equal(ghost.length, set.length, name);
      ghost.forEach((v, n) => assert.ok(Math.hypot(v[0] - set[n][0], v[1] - set[n][1], v[2] - set[n][2]) < 1e-6, `${name}: outline lies as the element is set`));
      if (gable) {
        const top = set.reduce((a, b) => (b[1] > a[1] ? b : a)), low = set.reduce((a, b) => (b[1] < a[1] ? b : a));
        const off = (v) => Math.hypot(...[p.toLocal(v[0], v[2]).z]);
        assert.ok(off(top) < 0.5 && off(low) > p.design.D / 2, name + ': high at the ridge, low at the eaves');
      }
      assert.ok(!el.ghost.visible);
    }
  });
}
assert.equal(gables, 8, 'four gable roofs');

// put down in the wrong place: nothing reads like the right spot
{
  const p = J.plots[0], el = p.activeElements()[0];
  J.current = 0;
  el.state = 'laydown';
  hang(el, 0, 5);
  tip.x += 9;
  crane.hook.x += 9;
  for (let k = 0; k < 30 * FPS && !crane.resting; k++) { crane.ropeLen += 0.5 / FPS; crane.updateHook(1 / FPS, 0); }
  const s = show();
  assert.ok(crane.resting && !crane.slotCheck?.ok);
  assert.match(s.label, /^Target · 9 m$/);
  assert.match(s.prompt, /not in place yet/);
}
