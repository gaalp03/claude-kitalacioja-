// The earth bank round the Spoil Yard's pit, with the real valley and machines: whatever has wheels comes to
// rest with every wheel above the rim and no bump, a load tipped there is credited in full, and a truck an older
// save left in the pit drives out. Run from tools/test-unit.mjs, in four parts side by side (`--part=0` to `3`, or
// all of them); `--report` prints where each drive ends.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot, fitAll } = await import('./stand-world.mjs');
  const { TIP_BANK, ZONES } = await import('../src/world/layout.js');
  const only = process.argv.find((a) => a.startsWith('--part='))?.slice(7), part = (n) => !only || +only === n;
  const report = process.argv.includes('--report'), DT = 1 / 60, { x: X, z: Z, pit } = ZONES.spoil, HX = pit.w / 2, HZ = pit.d / 2;
  const disk = {};
  let g, J, tr, bumps = 0, tip = false, tool = { x: 0, y: 0 };
  const move = { x: 0, y: 0 }, none = { x: 0, y: 0 };
  const wire = () => {
    g = boot(disk, { street: 0 });
    J = g.jobs; tr = g.truck;
    g.finds = null;
    g.input = { fleetIndex: null, axis: (n) => (n === 'move' ? move : n === 'tool' ? tool : none), down: () => false, consume: (n) => n === 'tip' && tip && !(tip = false), keyLabel: (c) => c, fingerOn: () => false };
    g.audio = { play: (id) => { if (id === 'bump') bumps++; } };
    seat(tr);
  };
  const seat = (v) => { g.active?.exit(); g.active = v; v.enter(); };
  const step = (v = tr) => { g.time += DT; v.update(DT, g.input); g.dirt.update(DT); J.update(DT); };
  const fill = (load) => { tr.heap.clear(); if (load) tr.heap.h.fill(load / tr.heap.h.length / tr.heap.cell ** 2); };
  // the wheel nearest to the pit: metres from the rim, negative past it
  const rim = (v = tr) => Math.min(...v.contacts.map((c) => {
    const w = v.toWorld(c.x, c.z), dx = Math.abs(w.x - X) - HX, dz = Math.abs(w.z - Z) - HZ;
    return dx > 0 || dz > 0 ? Math.hypot(Math.max(0, dx), Math.max(0, dz)) : Math.max(dx, dz);
  }));

  wire();
  const T = g.world.terrain;

  // the bank itself: knee-high all round, and nothing in front of it
  for (const [x, z, nx, nz] of [[X, Z + HZ, 0, 1], [X - 9, Z + HZ, 0, 1], [X, Z - HZ, 0, -1], [X - HX, Z, -1, 0], [X + HX, Z, 1, 0]]) {
    const foot = T.heightAt(x + nx * TIP_BANK.hold, z + nz * TIP_BANK.hold), high = T.heightAt(x, z) - foot;
    assert.ok(high > 0.3 && high < 0.6, `a bank ${high.toFixed(2)} m high at ${x}, ${z}`);
    assert.ok(Math.abs(T.heightAt(x + nx * 3, z + nz * 3) - foot) < 0.12, 'level ground in front of it');
    assert.ok(T.heightAt(x - nx * 4, z - nz * 4) < foot - 2, 'the pit behind it is as deep as ever');
  }

  // Full throttle towards the pit until it stands; `back`: rear first.
  function ram(name, x, z, heading, back, { v = tr, speed = 0, load = 8, stops = true } = {}) {
    if (v === tr) fill(load);
    v.place(x, z, heading);
    v.speed = speed;
    J.haul.row = 3;
    J.haul.trip = { type: 'truck', left: 60, par: 60, ok: true };
    J.plot.wish = { kind: 'stores', state: 'open', progress: 0, hard: true };
    bumps = g.rig.shake = 0;
    move.y = back ? -1 : 1;
    let near = Infinity, top = 0, jolt = 0;
    for (let n = 0; n < 60 * 12 && (stops || v.pos.x < X + 7); n++) { // (farther on there are boulders and trees)
      const was = Math.abs(v.speed);
      step(v);
      near = Math.min(near, rim(v));
      top = Math.max(top, Math.abs(v.speed));
      jolt = Math.max(jolt, was - Math.abs(v.speed));
    }
    move.y = 0;
    if (report) console.log(`${name}: top ${top.toFixed(1)} m/s, nearest wheel ${near.toFixed(2)} m, stands at ${v.pos.x.toFixed(1)}, ${v.pos.z.toFixed(1)}, ${v.speed.toFixed(3)} m/s, jolt ${jolt.toFixed(2)}, pitch ${(v.pitch * 57.3).toFixed(1)}`);
    assert.ok(near > TIP_BANK.hold - 0.05, `${name}: a wheel ${near} m from the rim`);
    assert.ok(bumps === 0 && g.rig.shake === 0, name + ': no bump');
    if (load) assert.ok(J.haul.trip?.ok && J.haul.row === 3 && J.plot.wish.state === 'open', name + ': smooth haul and wish as before');
    if (!stops) return;
    assert.ok(near < TIP_BANK.hold + 0.02 && Math.abs(v.speed) < 0.02, name + ': it rests against the bank');
    assert.ok(jolt < 1, `${name}: softly, not ${jolt} m/s in one frame`);
    assert.ok(Math.abs(v.pitch) < 0.05 && Math.abs(v.roll) < 0.05, name + ': level');
    if (v === tr && back) assert.ok(tr.canTip(), name + ': the load can be tipped here');
  }
  const S = Math.PI, E = Math.PI / 2; // headings: 0 is south, S north, E east
  for (const level of [0, 3].filter((l) => part(l ? 1 : 0))) {
    fitAll(g, level);
    const at = (s) => `engine ${level}, ${s}`, full = tr.drive.maxSpeed;
    assert.ok(level === 0 ? full === 15 : 15 * tr.engineBoost > 17);
    const max = 15 * (tr.engineBoost || 1);
    // from the entrance: straight, beside it, at angles, and at top speed
    for (const dx of [-3, 0, 3]) {
      ram(at(`forwards at ${dx}`), X + dx, -10, S, false);
      ram(at(`backwards at ${dx}`), X + dx, -28, 0, true);
    }
    ram(at('top speed'), X, -15, S, false, { speed: max });
    ram(at('top speed, empty'), X, -15, S, false, { speed: max, load: 0 });
    ram(at('top speed backwards'), X, -28, 0, true, { speed: -4.5 });
    for (const a of [0.15, 0.3, 0.5, 0.8]) {
      ram(at(`forwards at ${a} rad`), X - Math.sin(a) * 30, Z + HZ + Math.cos(a) * 30, S - a, false);
      ram(at(`backwards at ${a} rad`), X - Math.sin(a) * 20, Z + HZ + Math.cos(a) * 20, -a, true);
    }
    // both sides
    ram(at('west side'), X - 26, Z, E, false);
    ram(at('west side, backwards'), X - 24, Z, -E, true);
    ram(at('east side'), X + HX + 8.5, Z + 7, -E, false);
    ram(at('east side, backwards'), X + HX + 8.5, Z + 7, E, true);
    // close along it, touching it at a flat angle: on past it, not stuck
    for (const back of [false, true]) {
      ram(at(`along the south side${back ? ', backwards' : ''}`), X - 5, Z + HZ + 2.9, back ? -E - 0.12 : E + 0.12, back, { stops: false });
      assert.ok(tr.pos.x > X + 6 && Math.abs(tr.speed) > 1.5, at(`it slides along: ${tr.pos.x} at ${tr.speed} m/s`));
    }
  }
  fitAll(g, 0);

  if (part(2)) {
    // the mixer and the crane are held as well
    g.crane.place(-66, 40, 0);
    for (const v of [g.mixer, g.crane]) {
      seat(v);
      tr.place(-20, 0, E);
      v.place(X, -20, S);
      move.y = 1;
      let near = Infinity;
      for (let n = 0; n < 60 * 12; n++) { v.update(DT, g.input); near = Math.min(near, rim(v)); }
      move.y = 0;
      assert.ok(near > TIP_BANK.hold - 0.05, `${v.type}: ${near}`);
      v.place(-66, v === g.mixer ? 52 : 40, 0);
    }
    seat(tr);

    // Any driving around the pit: never a wheel past the rim, and always a way off again.
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    fill(0);
    tr.place(X, -40, S);
    for (let turn = 0; turn < 260; turn++) {
      if (Math.hypot(tr.pos.x - X, tr.pos.z - Z) > 34) tr.place(X + rnd() * 12 - 6, -40, S + rnd() * 2 - 1);
      move.y = rnd() < 0.6 ? 1 : -1;
      move.x = Math.max(-1, Math.min(1, rnd() * 3 - 1.5));
      for (let n = 30 + rnd() * 120; n > 0; n--) {
        tr.update(DT, g.input);
        assert.ok(rim() > 0.7, `turn ${turn}: a wheel ${rim()} m from the rim at ${tr.pos.x}, ${tr.pos.z}`);
      }
      if (turn % 20) continue;
      const from = tr.pos.clone();
      let far = 0;
      for (const way of [1, -1, 1]) for (move.y = way, move.x = way * 0.4, far = 0; far < 200; far++) tr.update(DT, g.input);
      move.x = 0;
      for (let n = 0; n < 200; n++) tr.update(DT, g.input);
      assert.ok(tr.pos.distanceTo(from) > 0.5, `turn ${turn}: stuck at ${from.x}, ${from.z}`);
    }
    move.x = move.y = 0;
  }
  if (part(3)) {
    // Rear to the pit at rest: the whole load ends up in the pit and on the account, several times over.
    J.plot.spoilTarget = 1e3;
    for (let n = 0; n < 3; n++) {
      ram(`tip ${n + 1}`, X, -30, 0, true, { load: 9 });
      const ground = Float32Array.from(T.h), had = J.plot.spoil, hauled = J.stats.hauled, load = tr.load();
      tool.y = 1;
      for (let i = 0; i < 60 * 40 && (tr.load() > 0 || tr.airborne > 0); i++) step();
      tool.y = -1;
      while (tr.tip > 0) step();
      tool.y = 0;
      for (let i = 0; i < 60 * 4; i++) step();
      assert.ok(tr.load() < 0.02, `tip ${n + 1}: ${tr.load()} m³ left`);
      const gone = load - tr.load();
      assert.ok(Math.abs(J.plot.spoil - had - gone) < 0.01 && Math.abs(J.stats.hauled - hauled - gone) < 0.01, `tip ${n + 1}: ${J.plot.spoil - had} of ${gone} m³ credited`);
      let inside = 0;
      T.forRect(X - HX, Z - HZ, X + HX, Z + HZ, (k) => { inside += (T.h[k] - ground[k]) * T.cellArea; });
      if (report) console.log(`tip ${n + 1}: ${inside.toFixed(2)} of ${gone.toFixed(2)} m³ in the pit`);
      assert.ok(inside > gone * (n ? 0.8 : 0.97), `tip ${n + 1}: ${inside} of ${gone} m³ in the pit`);
      assert.ok(Math.abs(tr.pitch) < 0.06, 'and the truck still stands level');
    }
    for (const [x, z] of [[X, Z + HZ], [X + 1, Z + HZ + 0.5]]) assert.ok(T.heightAt(x, z) >= T.h0[T.idx(Math.round(T.gi(x)), Math.round(T.gi(z)))] - 1e-6, 'soil never takes the bank along');

    // An older save with the truck in the pit, or half in it: out it goes, and then the bank holds.
    for (const [name, x, z, heading, back] of [
      ['on the floor, facing south', X, Z, 0, false], ['on the floor, facing west', X, Z, -E, false], ['on the floor, rear to the entrance', X, Z, S, true],
      ['nose down over the rim', X - 6, Z + HZ - 1, S, true], ['rear down over the rim', X - 6, Z + HZ + 1, 0, false], ['on the bank', X - 6, Z + HZ + 3.3, S, true],
    ]) for (const load of [0, 9]) {
      fill(load);
      tr.place(x, z, heading);
      g.save.write();
      wire();
      seat(tr);
      assert.ok(Math.hypot(tr.pos.x - x, tr.pos.z - z) < 0.1, name + ': where it was saved');
      bumps = 0;
      move.y = back ? -1 : 1;
      let n = 0;
      while (rim() < TIP_BANK.hold + 1 && n++ < 60 * 25) step();
      if (report) console.log(`${name}, ${load} m³: out in ${(n / 60).toFixed(1)} s`);
      assert.ok(rim() >= TIP_BANK.hold + 1, `${name}, ${load} m³: still at ${tr.pos.x.toFixed(1)}, ${tr.pos.z.toFixed(1)}`);
      assert.equal(bumps, 0);
      move.y *= -1;
      for (n = 0; n < 60 * 10; n++) step();
      move.y = 0;
      assert.ok(rim() > TIP_BANK.hold - 0.05, name + ': not back in');
    }
  }
} finally { globalThis.document = previous; }
console.log('spoil yard bank passed');
