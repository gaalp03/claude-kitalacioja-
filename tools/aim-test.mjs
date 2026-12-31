// Before the first spill: a mixer that stops near the open formwork hears what brings the concrete inside -
// back up, pull forward, turn round or swing the chute - and that it can pour once the landing mark shows ✓.
// Following it works from every side, and a spill gives the same advice. Real valley and falling concrete.
// Run from tools/test-unit.mjs (plain Node, no renderer). `--report` prints how often each cue comes.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';
const previous = globalThis.document;
globalThis.document = makeDocument();
const { boot } = await import('./stand-world.mjs');
const { Hud } = await import('../src/ui/hud.js');
const { Potholes } = await import('../src/game/potholes.js');
const { setLang, t, LANGS } = await import('../src/core/i18n.js');

const DT = 1 / 60, report = process.argv.includes('--report');
const TEXT = {
  pour: ['Hold to pour', 'Hold the right stick up to pour'],
  left: ['Aim the chute at the formwork', 'Push the right stick left to aim the chute'],
  right: ['Aim the chute at the formwork', 'Push the right stick right to aim the chute'],
  back: ['Back up - formwork out of reach'], forward: ['Pull forward - too close to the formwork'], align: ['Turn the rear towards the formwork'],
};
const OUTSIDE = 'Concrete is landing outside the formwork';

try {
  const g = boot({}), m = g.mixer, J = g.jobs;
  const c = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 } };
  g.input = { fleetIndex: null, lastDevice: 'keyboard', keyLabel: (code) => code.replace('Key', ''), axis: (n) => c[n], down: () => false, consume: () => false };
  g.active = m;
  m.occupied = true;
  g.stuck = false;
  g.touch = true;
  for (const v of g.vehicles) if (v !== m) v.place(-60 - 9 * g.vehicles.indexOf(v), 38, 0);
  const hud = Object.assign(Object.create(Hud.prototype), { game: g, promptEl: document.createElement('div') });
  const prompt = () => { hud.updatePrompt(); return hud.promptEl.textContent; };
  // (the key with an arrow has a picture instead of a letter)
  const glyphs = () => ['.kc', '.pb', '.pst'].flatMap((s) => hud.promptEl.querySelectorAll(s)).map((e) => e.textContent.trim() || '↑');
  const step = (n = 1) => { while (n--) { g.time += DT; m.update(DT, g.input); g.dirt.update(DT); } };
  const idle = () => { for (const a of Object.values(c)) a.x = a.y = 0; };
  const put = (x, z, heading, yaw = 0, load = 6) => { idle(); m.resetTools(); m.load = load; m.place(x, z, heading); m.chuteYaw = yaw; step(); };
  const mark = () => (!m.aimRing.visible ? '' : m.hitMarker.visible ? 'hit' : 'miss');
  const says = (cue, what) => {
    assert.equal(m.aimCue, cue, what);
    const says = prompt();
    assert.ok(cue ? says.endsWith(TEXT[cue][0]) : says === '', `${what}: ${cue}, ${says}`);
    assert.equal(!!J.waypoint().there, cue === 'pour', what + ': the distance makes room for the prompt');
  };
  const open = (i) => {
    const p = J.plots[i];
    J.current = i;
    if (p.state === 'locked') p.startDig();
    g.clearExcavation(p);
    p.startPour();
    return p;
  };

  // ---------- plot B, where even the chute at its side does not reach ----------
  const p = open(1), { x: X, z: Z } = p.def;
  const EDGE = Z + p.pit.hz, shift = EDGE + 22; // (written down for the first street, where the edge is at -22)
  put(X, -14.27 + shift, 0);
  says('back', 'too far away');
  assert.equal(mark(), 'miss');
  for (const yaw of [-1.45, -0.7, 0.7, 1.45]) { put(X, -14.27 + shift, 0, yaw); says('back', 'chute at ' + yaw); }
  put(X, -16.54 + shift, 0);
  says('pour', 'at the formwork');
  assert.equal(mark(), 'hit');
  assert.deepEqual(glyphs(), ['↑', 'Z']);
  // the chute turned to one side: the key that brings it back, and nothing else
  for (const [yaw, cue, key, x] of [[1.45, 'right', 'E', 1], [-1.45, 'left', 'Q', -1]]) {
    put(X, -16.54 + shift, 0, yaw);
    says(cue, 'side miss');
    assert.deepEqual(glyphs(), [key]);
    c.aux.x = x;
    for (let i = 0; m.aimCue !== 'pour'; i++) { assert.ok(i < 90, 'reaches'); assert.equal(m.aimCue, cue); step(); }
    idle();
  }
  // nose first, and beside the formwork
  put(X, EDGE + 5.5, Math.PI); says('align', 'nose first');
  put(X, EDGE + 5.5, Math.PI / 2); says('align', 'broadside');
  // far away, or with nobody in the seat, or an empty drum
  put(X, -4 + shift, 0); says('', 'on the road');
  put(X, -14.27 + shift, 0); m.occupied = false; step(); assert.equal(m.aimCue, ''); m.occupied = true;
  put(X, -14.27 + shift, 0, 0, 0); assert.equal(m.aimCue, '');
  // driving past says nothing; after a stop the advice stays while the mixer shunts
  put(X, -14.27 + shift, 0);
  m.speed = 5; step(); assert.equal(m.aimCue, '', 'driving');
  m.speed = 2; step(); assert.equal(m.aimCue, '', 'not stopped yet');
  m.speed = 0; step(); assert.equal(m.aimCue, 'back');
  m.speed = -2; step(); assert.equal(m.aimCue, 'back', 'backing up');

  // as told: back up until it says pour, pour, and not a drop is lost
  p.wish = { kind: 'waste', state: 'open', hard: true, progress: 0 };
  put(X, -14.27 + shift, 0);
  c.move.y = -1;
  for (let i = 0; m.aimCue !== 'pour'; i++) { assert.ok(i < 60 * 8); step(); }
  c.move.y = 0;
  step(90);
  says('pour', 'stopped');
  c.tool.y = 1;
  step(60);
  assert.equal(prompt(), '', 'it runs: nothing left to say');
  assert.ok(J.waypoint().there);
  while (p.poured + m.airborne < p.pourTarget && m.load > 0) { step(); assert.notEqual(m.aimCue, 'back'); }
  idle();
  step(30);
  assert.ok(p.poured > 3);
  assert.deepEqual([p.wish.state, p.wish.progress, g.hints.length], ['open', 0, 0]);

  // ---------- the first spill gives the same advice, once ----------
  const spill = (x, z, h, yaw = 0, device = 'keyboard') => {
    g.input.lastDevice = device;
    J.notifiedWaste = false;
    g.hints.length = p.poured = 0;
    p.wish = { kind: 'waste', state: 'open', progress: 0 };
    put(x, z, h, yaw);
    c.tool.y = 1;
    step(20);
    idle();
    step(90);
    g.input.lastDevice = 'keyboard';
    if (report) console.log(x, z, h, yaw, p.wish.progress.toFixed(3), g.hints[0]);
    assert.ok(p.wish.progress > 0 && p.wish.progress <= 0.5 && p.wish.state === 'open', 'the wish counts ' + p.wish.progress);
    assert.ok(g.hints.length <= 1);
    return g.hints[0];
  };
  assert.equal(spill(X, -14.27 + shift, 0), OUTSIDE + ' · ' + TEXT.back[0]);
  assert.equal(spill(X, EDGE + 5.5, Math.PI), OUTSIDE + ' · ' + TEXT.align[0]);
  assert.equal(spill(X, -3 + shift, 0), OUTSIDE + ' · Stop with the rear at the formwork before you pour');
  assert.match(spill(X, -16.54 + shift, 0, 1.45), /aim the chute with Q \/ E/);
  assert.match(spill(X, -16.54 + shift, 0, 1.45, 'gamepad'), /aim the chute with LB \/ RB/);
  assert.match(spill(X, -16.54 + shift, 0, 1.45, 'touch'), /right stick sideways/);
  // put right while the concrete was still falling
  J.notifiedWaste = false;
  g.hints.length = 0;
  put(X, -16.54 + shift, 0);
  J.onConcreteWasted(0.02);
  assert.deepEqual([g.hints.length, J.notifiedWaste], [0, false]);

  // ---------- a full slab, and the potholes ----------
  const { state } = p;
  for (const done of ['cure', 'delivery', 'dig']) {
    p.state = done;
    for (const z of [-14.27, -16.54]) {
      put(X, z + shift, 0);
      assert.equal(m.aimCue, '', done);
      assert.equal(prompt(), '');
      J.onConcreteWasted(0.02);
      assert.deepEqual([g.hints.length, J.notifiedWaste], [0, false], done);
    }
  }
  const holes = J.potholes ||= new Potholes(J);
  p.state = 'cure';
  holes.holes = [{ x: X, z: -21.19 + shift, y: g.world.terrain.heightAt(X, -21.19 + shift), fill: 0, shown: 0, dry: 0 }];
  put(X, -14.27 + shift, 0);
  assert.match(prompt(), /^Fill the potholes/);
  assert.equal(mark(), 'hit');
  p.state = state;
  step();
  assert.notEqual(m.aimCue, 'pour', 'a pothole is not the formwork');
  holes.holes = [];
  // enough is on its way down
  p.poured = p.pourTarget - 0.01;
  put(X, -16.54 + shift, 0);
  g.dirt.falling = () => 0.02;
  assert.equal(prompt(), '');
  delete g.dirt.falling;
  p.poured = 0;

  // ---------- from every side of every plot: whatever it says works ----------
  const count = {};
  let blocked = 0;
  for (let i = 0; i < J.plots.length; i++) {
    const q = open(i), { hx, hz } = q.pit;
    for (const fill of [0, 0.9]) for (let dx = -hx - 9; dx <= hx + 9; dx += 3) for (let dz = -hz - 9; dz <= hz + 9; dz += 3) for (let h = 0; h < 8; h++) for (const yaw of h % 2 ? [0] : [-1.3, 0]) {
      const heading = h * Math.PI / 4 + 0.1, at = `${q.id} ${fill} ${dx} ${dz} ${h} ${yaw}`;
      q.poured = q.pourTarget * fill;
      if ([-2.8, 0, 3.3].some((k) => q.inPit(q.def.x + dx + Math.sin(heading) * k, q.def.z + dz + Math.cos(heading) * k, 1.25))) continue;
      put(q.def.x + dx, q.def.z + dz, heading, yaw);
      if (Math.hypot(m.pos.x - q.def.x - dx, m.pos.z - q.def.z - dz) > 0.01) continue; // no room to stand
      let bumped = false;
      const cue = m.aimCue;
      count[cue] = (count[cue] || 0) + 1;
      assert.equal(cue === 'pour', mark() === 'hit', at);
      const { x, z } = m._landing;
      if (cue === '') assert.ok(!q.inPit(x, z, 6), at + ': nothing said beside the formwork');
      else if (cue === 'left' || cue === 'right') {
        for (let k = 0; m.aimCue !== 'pour'; k++) {
          assert.ok(k < 60 && m.aimCue === cue, `${at}: ${cue}, then ${m.aimCue}`);
          m.chuteYaw += cue === 'left' ? 0.05 : -0.05;
          step();
        }
      } else if (cue === 'back' || cue === 'forward') {
        const s = cue === 'back' ? -0.25 : 0.25;
        for (let k = 0; m.aimCue === cue; k++) {
          assert.ok(k < 34, `${at}: ${cue} for ever`);
          const nx = m.pos.x + Math.sin(heading) * s, nz = m.pos.z + Math.cos(heading) * s;
          m.place(nx, nz, heading);
          step();
          if (Math.hypot(m.pos.x - nx, m.pos.z - nz) > 0.01) { bumped = true; break; } // a tree or a store in the way
        }
        if (bumped) blocked++;
        else assert.ok(['pour', 'left', 'right'].includes(m.aimCue), `${at}: ${cue}, then ${m.aimCue || 'nothing'}`);
      }
    }
  }
  if (report) console.log(count, blocked, 'blocked');
  for (const cue of ['pour', 'left', 'right', 'back', 'align']) assert.ok(count[cue] > 20, cue + ' ' + JSON.stringify(count));
  assert.ok(blocked < count.back / 3, blocked + ' blocked');

  // ---------- languages, devices and keyboards ----------
  J.current = 1;
  p.state = 'pour';
  const POSE = { pour: [-16.54, 0], left: [-16.54, -1.45], right: [-16.54, 1.45], back: [-14.27, 0] };
  const GLYPHS = { keyboard: { pour: ['↑', 'Z'], left: ['Q'], right: ['E'], back: [] }, gamepad: { pour: ['RS'], left: ['LB'], right: ['RB'], back: [] }, touch: { pour: [], left: [], right: [], back: [] } };
  for (const [lang] of LANGS) {
    setLang(lang);
    for (const [cue, texts] of Object.entries(TEXT)) for (const text of texts) if (lang !== 'en') assert.notEqual(t(text), text, `${lang} ${cue}`);
    for (const text of [OUTSIDE, 'Stop with the rear at the formwork before you pour']) if (lang !== 'en') assert.notEqual(t(text), text);
    for (const [cue, [z, yaw]] of Object.entries(POSE)) {
      put(X, z + shift, 0, yaw);
      for (const device of ['keyboard', 'gamepad', 'touch']) {
        g.input.lastDevice = device;
        const said = prompt(), at = `${lang} ${cue} ${device}: ${said}`;
        assert.ok(said.endsWith(t(TEXT[cue][device === 'touch' ? 1 : 0] || TEXT[cue][0])), at);
        assert.deepEqual(glyphs(), GLYPHS[device][cue], at);
      }
      g.input.lastDevice = 'keyboard';
    }
  }
  setLang('en');
  g.input.keyLabel = (code) => ({ KeyZ: 'W', KeyQ: 'A' })[code] || code.replace('Key', ''); // AZERTY
  put(X, -16.54 + shift, 0);
  assert.match(prompt(), /W Hold to pour$/);
  put(X, -16.54 + shift, 0, -1.45);
  assert.match(prompt(), /^A Aim/);
} finally {
  setLang('en');
  globalThis.document = previous;
}
console.log('pouring advice passed');
