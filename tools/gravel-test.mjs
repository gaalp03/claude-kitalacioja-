// Gravel for the driveway on plots B, D and F of all three streets: the real truck drives along the roads to
// the Gravel Pit, fills under the chute and tips beside the driveway, with stock machines and all upgrades.
// Exactly one payment, no spoil, saves in between, a handover with gravel aboard, and a free way for
// flatbed, crane and mixer. `--street=0` to `2` and `--level=0` or `3` run one of them, `--report`
// prints the times.
// Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot, fitAll } = await import('./stand-world.mjs');
  const { GRAVEL_PAY, GRAVEL_LOAD, GRAVEL_NEED, SPOTS } = await import('../src/game/gravel.js');
  const { haulPay } = await import('../src/game/haul.js');
  const { mapPlaces } = await import('../src/ui/world-map.js');
  const { GRAVEL_BAY, ZONES } = await import('../src/world/layout.js');
  const { MAT } = await import('../src/world/terrain.js');
  const DT = 1 / 60, report = process.argv.includes('--report');
  const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
  const only = arg('street'), kit = arg('level');
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

  // straight to the chute, on around the middle pile, and back beside the driveway
  const IN = [[-66, -1], [-74, -12], [-74, -44], [-80, -53], [GRAVEL_BAY.x, GRAVEL_BAY.z - 1.1]];
  const OUT = [[-82, -69], [-76, -72.5], [-69, -68], [-68.5, -60], [-73, -49], [-74, -38], [-74, -12], [-64, 0]];
  const WAYS = {
    B: { leave: [[3, -4], [-8, -2]], past: [[17, -0.5]], back: [[9, -2.5], [5.5, -8.9]] },
    D: { leave: [[-22, 4], [-30, 1]], past: [[-8, 0.5]], back: [[-16.5, 2.5], [-20, 10.4]] },
    F: { leave: [[-49, -48], [-50, -10], [-60, -1]], past: [[-58, -0.5], [-50, -10], [-50, -65]], back: [[-48.5, -57], [-43.1, -53]] },
  };

  // Finish identical builds from the two saves on either side of the drive. The crew brings
  // each phase straight away and each lift takes one second in both builds.
  function handover(save) {
    const game = boot({ save }), jobs = game.jobs, plot = jobs.plot;
    game.delivery = null;
    game.active = game.crane;
    plot.poured = plot.pourTarget;
    for (let n = 0; n < 150 && plot.state !== 'done'; n++) {
      if (plot.state === plot.phases[plot.phaseIndex]?.id) {
        const part = plot.activeElements().find((el) => el.state !== 'placed');
        if (part) plot.place(part, true);
      }
      jobs.update(1);
    }
    assert.equal(plot.state, 'done');
    assert.equal(plot.timed.time, jobs.stats.bestTimes[plot.def.design]);
    assert.ok(plot.sealed.won & 4, plot.id + ': on schedule');
    return plot.timed.time;
  }

  // A separate run from the pit on B, with long frames to exercise the exact limit.
  function clockChecks(save) {
    const disk = { save }, game = boot(disk, { flatbed: true }), jobs = game.jobs, plot = jobs.plot;
    const truck = game.truck, messages = [];
    game.meta.teaseTomorrow = () => {};
    game.tutorial.off = true;
    game.hud = {
      quiet: true, toast(s) { if (s === 'Build clock paused') messages.push(s); },
      hint: (s) => messages.push(s), banner() {}, coinBurst() {},
    };
    game.active = truck;
    const design = plot.def.design;
    jobs.stats.bestTimes[design] = 37;
    jobs.stats.seals[design] = 7;
    delete jobs.stats.gravelTold;
    truck.heading = Math.PI / 2;
    truck.speed = 4;
    const before = plot.time;
    jobs.update(2);
    assert.equal(plot.time, before + 2, 'driving away from the Gravel Pit');
    truck.heading = -Math.PI / 2;
    truck.speed = 0;
    const start = plot.time;
    jobs.update(6);
    assert.equal(plot.time, start + 6, 'parking');
    assert.equal(messages.length, 0, 'no offer on a timer or in a truck full of soil');
    truck.speed = 4;
    jobs.update(13.25);
    truck.speed = 0;
    jobs.update(3);
    assert.equal(plot.time, start + 9, 'parking mid-trip');
    truck.speed = 4;
    game.active = game.mixer;
    jobs.update(5);
    assert.equal(plot.time, start + 14, 'leaving the seat');
    game.active = truck;
    plot.startCure();
    jobs.update(2);
    game.hud.quiet = false;
    jobs.update(1);
    assert.equal(plot.state, 'delivery');
    jobs.update(4);
    assert.deepEqual(messages, ['Build clock paused'], 'the dispatch banner has the screen to itself');
    game.hud.quiet = true;
    jobs.update(1);
    assert.match(messages[1], /Extra job/);
    assert.equal(plot.time, start + 22, 'curing and delivery count in full');
    game.save.write();
    const after = boot(disk, { flatbed: true }), J = after.jobs;
    assert.equal(J.stats.bestTimes[design], 37);
    assert.equal(J.stats.seals[design], 7);
    assert.equal(J.gravel.held, 13.25);
    assert.equal(J.plot.time, plot.time);
    after.hud = game.hud;
    after.tutorial.off = true;
    after.active = after.truck;
    after.truck.speed = 4;
    J.unloaded(J.plot, 0);
    J.update(2);
    assert.equal(J.gravel.held, 13.25, 'a flatbed still driving with an early shipment');
    after.delivery.early = true;
    after.delivery.holdAt = after.delivery.routeDistance();
    J.update(3);
    assert.equal(J.gravel.held, 16.25, 'an early delivery waiting for the crane has stopped advancing');
    after.delivery.state = 'leaving';
    J.update(80);
    assert.equal(J.gravel.held, 90);
    assert.ok(Math.abs(J.plot.time - plot.time - 8.25) < 1e-6, 'only the remainder is free');
    assert.equal(messages.length, 2, 'neither the hint nor the clock message repeats');
    J.plot.time = null;
    J.update(1);
    assert.equal(J.plot.time, null, 'older untimed build');
  }

  // Rolling out from under the chute and back in, half full or full, is one trip. Leaving with too little is not.
  function chuteChecks(save) {
    const game = boot({ save }, { flatbed: true }), jobs = game.jobs, plot = jobs.plot, job = jobs.gravel, truck = game.truck;
    game.active = truck;
    truck.heap.clear();
    truck.heap.mat = MAT.GRAVEL;
    const roll = (dz, speed = 2) => { truck.place(GRAVEL_BAY.x, GRAVEL_BAY.z + 1.1 + dz, 0); truck.speed = speed; const t = plot.time; job.hold(0); jobs.update(0.5); return plot.time - t; };
    for (const vol of [3, 3]) {
      truck.heap.addAt(0, 0, vol);
      for (const dz of [-6, 0, 8, 0]) assert.equal(roll(dz), 0, `${truck.load()} m³ aboard, ${dz} m from the chute`);
      assert.ok(!job.spent && !job.returning);
    }
    assert.equal(roll(20), 0, 'on the way back with a full load');
    assert.ok(job.returning && !job.spent);
    truck.heap.clear();
    truck.heap.addAt(0, 0, 3);
    assert.equal(roll(21), 0.5, 'too little left aboard');
    assert.ok(job.spent);
  }

  for (const street of only ? [+only] : [0, 1, 2]) for (const level of kit ? [+kit] : [0, 3]) {
    let disk = {};
    let g, J, G, tr, time = 0, tip = false, brake = false, hints = [];
    const move = { x: 0, y: 0 }, none = { x: 0, y: 0 };
    const wire = (data) => {
      g = boot(data, { flatbed: true, street });
      if (level) fitAll(g, level);
      J = g.jobs; G = J.gravel; tr = g.truck;
      g.finds = null;
      g.tutorial.off = true;
      hints = [];
      g.hud = new Proxy({ quiet: true, hintTimer: 0, hint: (s) => hints.push(s) }, { get: (hud, k) => hud[k] ?? (() => {}) });
      g.input = { fleetIndex: null, axis: (n) => (n === 'move' ? move : none), down: (n) => n === 'action' && brake, consume: (n) => n === 'tip' && tip && !(tip = false), keyLabel: (c) => c, fingerOn: () => false };
      seat(tr);
    };
    const seat = (v) => { g.active?.exit(); g.active = v; v.enter(); };
    const step = (n = 1) => { while (n--) { g.time += DT; time += DT; g.active.update(DT, g.input); g.dirt.update(DT); J.update(DT); } };
    const drive = (points, back = false) => {
      points.forEach(([x, z], i) => {
        const last = i === points.length - 1;
        for (let n = 0; n < 60 * 25; n++) {
          const dx = x - tr.pos.x, dz = z - tr.pos.z, d = Math.hypot(dx, dz), err = wrap(Math.atan2(dx, dz) - tr.heading - (back ? Math.PI : 0));
          if (d < (last ? 0.8 : 5) || (last && d < 3 && Math.abs(err) > 1.4)) return;
          const sp = Math.abs(tr.speed), want = Math.min(back ? 3.5 : 15, Math.abs(err) > 0.4 ? 4 : 15, Math.sqrt((last ? 0 : 5) ** 2 + 8 * Math.max(0, d - (last ? 0.6 : 4))) + 0.3);
          move.y = (back ? -1 : 1) * (sp < want ? 1 : sp > want + 0.7 ? -0.8 : 0);
          move.x = (back ? 1 : -1) * Math.max(-1, Math.min(1, err * 2.5));
          step();
        }
        assert.fail(`never reached ${x}, ${z}: stuck at ${tr.pos.x.toFixed(1)}, ${tr.pos.z.toFixed(1)}`);
      });
      move.x = move.y = 0;
      brake = true;
      for (let n = 0; n < 300 && tr.speed; n++) step();
      brake = false;
    };
    const place = (x, z, h) => { tr.place(x, z, h); tr.resetTools(); };
    const toSpot = () => { const s = G.spot; place(s.x + 4.6 * Math.sin(s.yaw), s.z + 4.6 * Math.cos(s.yaw), s.yaw); step(2); };
    const toChute = () => { place(GRAVEL_BAY.x, GRAVEL_BAY.z + 1.1, 0); step(2); };
    const tipOut = () => { tip = true; step(60 * 14); };
    const gravel = () => (tr.heap.mat === MAT.GRAVEL ? tr.load() : 0);
    const spoil = () => { const { hauled, smoothHauls, bestSmoothRun, dug } = J.stats; return JSON.stringify([hauled, smoothHauls, bestSmoothRun, dug, J.plot.spoil, J.haul.row, J.pendingSpoil, J.plot.wish]); };
    const flat = (at) => { const T = g.world.terrain; for (let a = -5; a <= 5; a++) for (let b = -5; b <= 5; b++) assert.ok(Math.abs(T.raisedAt(G.spot.x + a / 1.5, G.spot.z + b / 1.5)) < 0.35, at + ': the heap is gone'); };

    wire(disk);
    for (let i = 0; i < 6; i++) {
      const p = J.plots[i], at = `street ${street + 1}, level ${level}, plot ${p.id}`, k = J.payMultiplier();
      if (i && p.state === 'locked') { if (J.plots[i - 1].state !== 'done') J.fastForward(J.plots[i - 1], { ph: 9, el: [] }, true); J.current = i; J.assignWish(p); p.startDig(); G.begin(p); }
      step();
      assert.ok(!G.open && !mapPlaces(g).some((q) => q.id === 'gravel'), at + ': nothing before the pit is finished');
      g.mixer.place(-48, 38, Math.PI);
      g.crane.place(-66, 40, 0);
      g.excavator.place(-72, 40, 0);
      if (!SPOTS[p.id]) {
        p.startPour();
        step(400);
        assert.ok(!G.open && !G.target(tr), at + ': none on this contract');
        assert.equal(G.prompt(tr), '');
        continue;
      }
      p.wish = { kind: 'stores', state: 'open', progress: 0, hard: true };
      J.haul.row = 2;
      tr.heap.clear();
      tr.heap.mat = MAT.DIRT;
      p.startPour();
      p.time = 60;
      const before = J.money, numbers = spoil(), earned = () => J.money - before, way = WAYS[p.id];
      const { spot } = G;
      place(spot.x + 4 * Math.sin(spot.yaw), spot.z + 4 * Math.cos(spot.yaw), spot.yaw);
      step();
      assert.ok(G.open && J.waypoint().label === 'Gravel Pit' && J.waypoint().x === GRAVEL_BAY.x, at);
      const places = mapPlaces(g);
      assert.ok(places.some((q) => q.id === 'gravel' && q.x === spot.x) && places.find((q) => q.id === 'quarry').text !== 'Gravel and sand', at + ': both ends on the map');
      seat(g.excavator);
      assert.notEqual(J.waypoint().label, 'Gravel Pit', at + ': only while the player sits in the truck');
      G.update(0);
      assert.equal(G.art.mesh.geometry.drawRange.start, G.art.marks, 'no marks on the ground either');
      assert.ok(!hints.some((h) => /Extra job/.test(h)), at + ': no offer right after the pit');
      tr.heap.addAt(0, 0, 0.3); // crumbs too few to tip: still an empty truck
      seat(tr);
      G.update(0);
      assert.equal(hints.filter((h) => /Extra job/.test(h)).length, i === 1 ? 1 : 0, at + ': back in the empty truck');
      tr.heap.addAt(0, 0, 2.7); // soil nobody needs any more
      assert.equal(G.art.mesh.geometry.drawRange.start, 0);

      // there and back
      time = 0;
      const start = p.time;
      let skipped;
      if (!street && !level) { g.save.write(); skipped = disk.save; }
      drive([...way.leave, ...IN]);
      assert.ok(G.atChute(tr), at + ': under the chute');
      while (gravel() < GRAVEL_LOAD - 0.02 && time < 90) step();
      const full = time;
      step(60);
      time = full; // (only to see that no more comes)
      assert.ok(Math.abs(gravel() - GRAVEL_LOAD) < 0.1 && !G.loading && G.enough(gravel()), `${at}: ${gravel()} m³ aboard after ${full} s, ${tr.load()}`);
      assert.equal(spoil(), numbers, at + ': loading counts for nothing');
      assert.equal(J.waypoint().x, spot.x);
      drive([...OUT, ...way.past]);
      assert.ok(J.haul.trip?.gravel, at + ': the smooth haul runs');
      const { trip } = J.haul;
      drive(way.back, true);
      assert.ok(tr.canTip() && /Tip the gravel here/.test(G.prompt(tr)), `${at}: ready to tip at ${tr.pos.x.toFixed(1)}, ${tr.pos.z.toFixed(1)}`);
      tip = true;
      while (J.haul.trip && time < 150) step();
      const back = time, spare = trip.par / (trip.par - trip.left) - 1;
      while (!G.done && time < 150) step();
      assert.ok(p.time - start <= 3, at + ': only ' + (p.time - start) + ' s on the build clock');
      if (skipped) {
        if (p.id === 'B') { clockChecks(skipped); chuteChecks(skipped); }
        g.save.write();
        const without = handover(skipped), withJob = handover(disk.save);
        if (report) console.log(at, 'build seconds without and with gravel:', without, withJob);
        assert.ok(Math.abs(withJob - without) <= 3, at + ': ' + withJob + ' vs ' + without);
      }
      if (report) console.log(at, `full after ${full.toFixed(1)} s, tipping after ${back.toFixed(1)} s, paid after ${time.toFixed(1)} s, haul ${Math.round(spare * 100)}% to spare`);
      if (i === 1) assert.ok(time < 75, `${at}: ${time} s there and back`);
      assert.ok(trip.ok && spare > 0.2 && spare < 1.4, `${at}: smooth and in time, ${spare}`);
      const pay = Math.round(GRAVEL_PAY * k) + Math.round(haulPay(3) * k);
      assert.equal(earned(), pay, at + ': gravel and smooth haul');
      const paidAt = p.time;
      step(60 * 14);
      assert.ok(Math.abs(p.time - paidAt - 14) < 1e-6, 'clock runs again as soon as the job is done');
      assert.ok(tr.load() < 0.9 && tr.tip === 0 && G.grown === 1, `${at}: empty, body down, driveway laid, ${tr.load()} m³ left`);
      flat(at);
      assert.equal(earned(), pay, at + ': paid once');
      assert.equal(spoil(), numbers, at + ': no spoil, wish and row untouched');
      assert.ok(!G.open && !mapPlaces(g).some((q) => q.id === 'gravel') && J.waypoint()?.label !== 'Gravel Pit');
      assert.equal(hints.filter((h) => /Extra job/.test(h)).length, i === 1 ? 1 : 0, at + ': one hint per career');
      toChute(); step(240);
      assert.ok(tr.load() < 0.9, 'the chute stays shut');

      // reloads: after tipping, with half a load under the chute and with a full one
      const load = (then) => { g.save.write(); const saved = JSON.parse(disk.save); then?.(saved); disk = { save: JSON.stringify(saved) }; wire(disk); step(); };
      load();
      assert.ok(G.done && !G.open && G.drives.includes(p.id) && G.art.laid > 0, at + ': the driveway stays');
      J.money = before;
      load((s) => { s.jobs.gravel = { dr: s.jobs.gravel.dr.slice(0, -1) }; });
      assert.ok(G.open, at);
      for (let n = 0; n < 2; n++) {
        toChute();
        while (gravel() < (n ? GRAVEL_LOAD - 0.02 : GRAVEL_LOAD / 2)) step();
        step(n ? 60 : 0);
        const had = gravel(), held = G.held;
        load();
        assert.ok(held > 0 && G.held >= held && G.held <= held + DT, at + ': held time survives a reload');
        assert.ok(Math.abs(gravel() - had) < 0.1 && G.open, `${at}: ${gravel()} of ${had} m³ after the reload`);
      }
      // tipped anywhere else, and in the yard: no money and no spoil
      const same = spoil(), yard = ZONES.spoil;
      place(yard.x, yard.z + 14, Math.PI);
      tipOut();
      assert.ok(J.money === before && spoil() === same && G.fill === 0, at + ': worth nothing in the Spoil Yard');
      const second = J.plot.time;
      tr.speed = 4;
      J.update(2);
      assert.equal(J.plot.time, second + 2, 'no second free trip after dumping the gravel elsewhere');
      // half of it, a reload, then the rest
      J.haul.trip = null;
      tr.heap.clear(); tr.heap.mat = MAT.GRAVEL; tr.heap.addAt(0, 0, 3);
      toSpot(); tipOut();
      assert.ok(G.fill > 2.6 && G.open && J.money === before, `${at}: ${G.fill} m³ there, ${J.money - before} paid`);
      const fill = G.fill;
      load();
      assert.ok(Math.abs(G.fill - fill) < 1e-3 && G.open, at);
      tr.heap.clear(); tr.heap.mat = MAT.GRAVEL; tr.heap.addAt(0, 0, GRAVEL_NEED - fill + 0.4);
      toSpot(); tipOut();
      assert.equal(J.money - before, Math.round(GRAVEL_PAY * k), at + ': one payment for both halves');
      step(60 * 8);
      flat(at);

      // the crane's marks and the mixer's way with the truck still at the spot, and the flatbed as fast as ever
      Object.assign(J.plot, { state: 'pour' });
      toSpot();
      const q = J.plot, out = tr.colliders.map((c) => ({ ...tr.toWorld(c.x, c.z), r: c.r }));
      const lane = { x: Math.sign(q.def.x - q.def.access.x), z: Math.sign(q.def.z - q.def.access.z) };
      for (let m = 0; m < 14; m += 0.5) for (const c of out) {
        const x = q.def.access.x + (p.id === 'F' ? lane.x * m : 0), z = q.def.access.z + (p.id === 'F' ? 0 : lane.z * m);
        assert.ok(Math.hypot(c.x - x, c.z - z) > c.r + 2, at + ': the mixer can back in');
      }
      q.poured = q.pourTarget; q.updatePour(0); q.finishSlab();
      q.pendingPhase = 0;
      q.state = 'delivery';
      const arrive = () => {
        let there = false, n = 0;
        g.delivery.dispatch(q, () => { there = true; });
        while (!there && n++ < 60 * 60) g.delivery.update(DT);
        assert.ok(there, at + ': the flatbed arrives');
        for (let j = 0; j < 60 * 40 && g.delivery.state !== 'idle'; j++) g.delivery.update(DT);
        return n;
      };
      const blocked = arrive();
      place(-58, 48, 0);
      const free = arrive();
      assert.ok(Math.abs(blocked - free) < 6, `${at}: the flatbed takes ${blocked} instead of ${free} steps`);
      toSpot();
      for (let ph = 0; ph < q.phases.length; ph++) {
        q.startElements(ph);
        q.parkingPhase = null;
        const mark = J.parkingSpot(g.crane), s = Math.sin(mark.heading), c = Math.cos(mark.heading);
        assert.equal(mark.count, q.activeElements().length, at + ': all parts in reach');
        const feet = [...g.crane.colliders, ...g.crane.outriggers.map((o) => ({ x: o.s * 3.2, z: o.z, r: 0.45 }))];
        for (const f of feet) assert.ok(Math.hypot(mark.x + f.x * c + f.z * s - spot.x, mark.z - f.x * s + f.z * c - spot.z) > f.r + 2.2, `${at}: the crane stands clear of the spot in phase ${ph}`);
        for (const el of q.activeElements()) {
          assert.ok(Math.hypot(el.pos.x - spot.x, el.pos.z - spot.z) > 4, at + ': so do the parts');
          q.place(el, true);
        }
      }

      // ignored to the end, with gravel aboard
      G.done = false; G.drives.length = 0; G.fill = 0;
      place(-58, 48, 0);
      tr.heap.clear(); tr.heap.mat = MAT.GRAVEL; tr.heap.addAt(0, 0, 6);
      G.fill = 2;
      assert.ok(G.open);
      const { money } = J, cost = JSON.stringify(q.wish);
      q.state = 'finish';
      J.completePlot(q);
      const next = JSON.parse((g.save.write(), disk.save));
      assert.ok(tr.load() === 0 && tr.heap.mat === MAT.DIRT && !G.open && !next.jobs.gravel?.f, at + ': the next pit starts with an empty truck');
      assert.ok(J.money > money && G.drives.length === 0 && cost.includes('"open"'), at + ': no penalty');
      g.handovers = null;
      if (J.plot) { J.upNext = null; J.plot.state = 'locked'; J.current = i; }
    }
  }
  console.log('gravel for the driveway passed');
} finally { globalThis.document = previous; }
