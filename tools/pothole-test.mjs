// Potholes on both streets, with the real mixer, falling concrete, saves and the real flatbed: every hole pays
// once, wish and smooth hauls stay as they were, and no delivery waits for a mixer that stands there.
// `--street=0` or `--street=1` runs one of them. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot } = await import('./stand-world.mjs');
  const { HOLE_VOL, HOLE_PAY, HOLES_BONUS, SPOTS, spotFor } = await import('../src/game/potholes.js');
  const { mapPlaces } = await import('../src/ui/world-map.js');
  const { PLANT_BAY } = await import('../src/world/layout.js');
  const DT = 1 / 60, ALL = 3 * HOLE_PAY + HOLES_BONUS;
  const only = process.argv.find((a) => a.startsWith('--street='))?.slice(9);

  for (let cycle = 0; cycle < 6; cycle++) {
    for (const i of [0, 1]) assert.equal(spotFor(i, cycle), null, 'nothing on plots A and B');
    for (const i of [2, 3, 4, 5]) assert.ok(SPOTS[spotFor(i, cycle)]);
    assert.notEqual(spotFor(5, cycle), 'birch', 'the last plot gets its deliveries through Birch Lane');
  }

  for (const street of only ? [+only] : [0, 1]) {
    const disk = {};
    let g, J, H, m, tool;
    const wire = (state) => {
      g = boot(state, { flatbed: true, street });
      J = g.jobs; H = J.potholes; m = g.mixer; tool = { x: 0, y: 0 };
      const none = { x: 0, y: 0 };
      g.input = { fleetIndex: null, axis: (n) => (n === 'tool' ? tool : none), down: () => false, consume: () => false, keyLabel: (c) => c, fingerOn: () => false };
      seat();
    };
    const seat = () => { g.active?.exit(); g.active = m; m.enter(); };
    const step = (n = 1) => { while (n--) { g.time += DT; m.update(DT, g.input); g.dirt.update(DT); J.update(DT); } };
    // park so that the chute points at the hole; `turn` is the heading
    const aim = (h, turn, dx = 0) => {
      m.place(h.x, h.z - Math.cos(turn) * 7, turn);
      for (let i = 0; i < 3; i++) { step(20); m.place(m.pos.x + h.x + dx - m._landing.x, m.pos.z + h.z - m._landing.z, turn); }
      step(20);
    };
    const pour = (most = 4) => {
      tool.y = 1;
      for (let i = 0; i < 60 * most; i++) step();
      tool.y = 0;
      for (let i = 0; i < 90; i++) step();
    };

    wire(disk);
    for (let i = 0; i < J.plots.length; i++) {
      const p = J.plots[i], at = `street ${street + 1}, plot ${p.id}`;
      if (i) { J.fastForward(J.plots[i - 1], { ph: 9, el: [] }, true); J.current = i; p.startDig(); }
      J.assignWish(p);
      step();
      if (i < 2) {
        assert.ok(!H.open && !H.spot && !mapPlaces(g).some((q) => q.id === 'holes'), at + ': nothing there');
        m.load = 5;
        assert.notEqual(J.waypoint()?.label, 'Potholes');
        continue;
      }
      p.wish = { kind: 'waste', state: 'open', progress: 0, hard: true };
      J.haul.row = 3;
      m.load = 0;
      assert.ok(H.open && H.holes.every((h) => h.fill === 0) && H.art.mesh.visible, at + ': three open holes from the start');
      assert.equal(H.art.pieces.length, 3, 'two cones and a sign');
      assert.ok(mapPlaces(g).some((q) => q.id === 'holes'));
      assert.notEqual(J.waypoint()?.label, 'Potholes', 'no marker with an empty drum');
      m.load = 0.6;
      assert.equal(J.waypoint().label, 'Potholes');
      const state = p.state;
      p.state = 'pour';
      assert.notEqual(J.waypoint()?.label, 'Potholes', 'the slab comes first');
      p.state = state;

      // a nearly empty drum: one and a half holes
      const k = J.payMultiplier(), turn = i % 2 ? 0 : Math.PI, money = () => Math.round((J.money - before) / k);
      let before = J.money;
      aim(H.holes[0], turn);
      assert.ok(m.aimRing.visible && m.hitMarker.visible, at + ': green over the hole');
      pour();
      assert.equal(money(), HOLE_PAY, at);
      assert.ok(Math.abs(m.load - 0.2) < 0.03, `${at}: the chute shuts over a full hole, ${m.load} m³ left`);
      aim(H.holes[1], turn);
      pour();
      assert.equal(money(), HOLE_PAY);
      assert.equal(m.load, 0);
      assert.ok(Math.abs(H.holes[1].fill - 0.2) < 0.03, `${at}: ${H.holes[1].fill}`);

      // the page is closed and opened again
      if (i % 2 === 0) {
        g.save.mark(true);
        const fills = H.holes.map((h) => h.fill), saved = JSON.parse(JSON.stringify(J.serialize())), wish = { ...p.wish };
        J.potholes.restore(saved.holes);
        J.haul.restore(saved.haul);
        assert.ok(H.holes.every((h, n) => Math.abs(h.fill - fills[n]) < 1e-3), at + ': kept on reload');
        assert.deepEqual(p.wish, wish);
        step(30);
        assert.equal(money(), HOLE_PAY, at + ': nothing pays again');
      }
      m.load = 3;
      aim(H.holes[0], turn);
      assert.ok(!m.hitMarker.visible && !m.missMarker.visible, 'a full hole needs no mark');
      aim(H.holes[1], turn);
      pour();
      aim(H.holes[2], turn);
      pour();
      assert.equal(money(), ALL, at + ': all three and the extra');
      assert.ok(Math.abs(m.load - 2.4) < 0.05, `${at}: ${m.load} m³ left`);
      assert.ok(!H.open && !H.art.stores && H.art.mesh.visible, 'smooth, without cones');
      assert.ok(!mapPlaces(g).some((q) => q.id === 'holes') && J.waypoint()?.label !== 'Potholes');
      assert.ok(p.wish.state === 'open' && p.wish.progress === 0, at + ': nothing wasted');
      assert.equal(J.haul.row, 3);
      aim(H.holes[1], turn, 2.2); // beside it: waste as ever
      pour(0.5);
      assert.equal(p.wish.state, 'missed', at + ': beside a hole it is waste');
      assert.equal(money(), ALL);

      // on a running trip to the slab: neither lost nor gained by it, even if the whole load goes in
      for (const load of [8, 1]) {
        H.begin(p);
        J.haul.restore({ row: 2 });
        p.wish = { kind: 'stores', state: 'open', progress: 0, hard: true };
        Object.assign(p, { state: 'pour', pourTarget: load, poured: 0 });
        m.load = 0;
        m.place(PLANT_BAY.x, PLANT_BAY.z + 3.55, 0);
        step(2);
        m.load = load; // in the bay
        step(2);
        m.place(PLANT_BAY.x, 33, 0);
        step(2);
        const { trip } = J.haul;
        assert.ok(trip?.ok, at + ': the trip runs');
        for (const h of H.holes) { aim(h, turn); pour(1); }
        assert.ok(p.wish.state === 'open' && J.haul.row === 2, at + ': the row and the wish are untouched');
        if (load === 8) assert.ok(J.haul.trip === trip && trip.ok && trip.left > trip.par - 1.5, `${at}: the clock waited, ${trip.left} of ${trip.par}`);
        else assert.ok(m.load === 0 && !J.haul.trip);
        J.haul.trip = null;
      }

      // the flatbed, with holes open: as fast as on an empty road, whichever way the mixer stands there
      H.begin(p);
      J.update(0);
      Object.assign(p, { state: 'pour', poured: p.pourTarget });
      m.load = 0;
      p.updatePour(0);
      p.finishSlab();
      p.pendingPhase = 0;
      p.state = 'delivery';
      for (const v of [g.excavator, g.truck, g.crane]) g.park ? v.place(-66 + g.vehicles.indexOf(v) * 6, 52, 0) : 0;
      const arrive = (place) => {
        place();
        let there = false, n = 0;
        g.delivery.dispatch(p, () => { there = true; });
        while (!there && n++ < 60 * 60) g.delivery.update(DT);
        assert.ok(there, at + ': the flatbed arrives');
        for (let i = 0; i < 60 * 40 && g.delivery.state !== 'idle'; i++) g.delivery.update(DT);
        return n;
      };
      const free = arrive(() => m.place(-48, 60, 0));
      for (const h of [H.holes[0], H.holes[2]]) for (const way of [0, Math.PI]) {
        const took = arrive(() => m.place(h.x, h.z + Math.cos(way) * 6.6, way));
        assert.equal(took, free, `${at}: the flatbed takes ${took / 60} s instead of ${free / 60}`);
      }
      m.load = 0;
    }
    const pieces = g.world.loose.length;
    J.current = J.plots.length;
    J.update(DT);
    assert.ok(!H.open && !H.art.mesh.visible && !H.art.stores && g.world.loose.length === pieces - 3, 'gone at the handover');

    // a real save through the disk, and one from before there were potholes
    for (const old of [false, true]) {
      const data = {};
      wire(data);
      for (const i of [0, 1]) J.fastForward(J.plots[i], { ph: 9, el: [] }, true);
      J.current = 2;
      J.plot.startDig();
      step();
      m.load = 0.6;
      aim(H.holes[2], 0);
      pour();
      aim(H.holes[0], 0);
      pour();
      const { money } = J, fills = H.holes.map((h) => h.fill);
      assert.ok(fills[2] === HOLE_VOL && fills[0] > 0.1 && fills[0] < 0.3 && fills[1] === 0);
      g.save.write();
      if (old) { const s = JSON.parse(data.save); delete s.jobs.holes; data.save = JSON.stringify(s); }
      wire(data);
      step(5);
      assert.equal(J.money, money, 'a reload pays nothing');
      assert.ok(H.holes.every((h, i) => Math.abs(h.fill - (old ? 0 : fills[i])) < 1e-3), `fills ${H.holes.map((h) => h.fill)}`);
      assert.ok(H.open && H.art.stores);
    }
    console.log(`potholes on street ${street + 1} passed`);
  }
} finally { globalThis.document = previous; }
