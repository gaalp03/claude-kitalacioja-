import assert from 'node:assert/strict';
import { PerspectiveCamera } from 'three';
import { CameraRig } from '../src/core/camera.js';
import { makeDocument } from './mini-dom.mjs';

const previous = globalThis.document;
globalThis.document = makeDocument();
try {
  const { boot } = await import('./stand-world.mjs');
  for (const aspect of [1280 / 720, 844 / 390]) {
    const g = boot({}), roof = g.world.workshopRoof;
    const rig = g.rig = new CameraRig(new PerspectiveCamera(58, aspect, 0.22, 900), g.world.terrain);
    rig.workshopRoof = roof;
    rig.buildings = [...g.world.houses, ...g.jobs.plots.map(p => p.building)];
    g.settings.follow = true;
    g.callMachine(g.vehicles[2]);
    await new Promise(resolve => setTimeout(resolve, 300));
    assert.equal(g.active, g.mixer);
    const reference = new CameraRig(rig.camera.clone(), g.world.terrain);
    reference.buildings = rig.buildings;
    reference.setOrbitBehind(g.mixer.heading, g.mixer.camDist);
    reference.snap();
    const move = { x: 0, y: 0 }, idle = { x: 0, y: 0 };
    g.input.axis = n => n === 'move' ? move : idle;
    let now = 0, opacity;
    function frame(throttle, dx = 0) {
      move.y = throttle;
      g.mixer.update(1 / 60, g.input);
      now += 1000 / 60;
      reference.mode = rig.mode;
      for (const r of [rig, reference]) r.update(1 / 60, { dx, dy: 0, wheel: 0 }, g.focusInfo(), now);
      assert.ok(rig.camera.position.equals(reference.camera.position));
      assert.ok(rig.camera.quaternion.equals(reference.camera.quaternion));
      const alpha = roof.children[0].material.opacity;
      if (opacity != null) assert.ok(Math.abs(alpha - opacity) < 0.15);
      opacity = alpha;
      if (g.mixer.pos.z >= 30 && rig.mode === 'orbit') assert.equal(roof.visible, false);
    }
    for (let i = 0; i < 365; i++) frame(1);
    assert.ok(g.mixer.pos.z < 15, String(g.mixer.pos.z));
    assert.equal(opacity, 1);
    assert.equal(rig.yielding, false);
    for (let i = 0; i < 800 && g.mixer.pos.z < 37; i++) frame(-1);
    assert.ok(g.mixer.pos.z >= 37);
    for (let i = 0; i < 240; i++) frame(0, 12);
    rig.mode = 'cab';
    opacity = null;
    frame(0);
    assert.equal(opacity, 1);
    assert.ok(rig.camera.position.distanceTo(g.focusInfo().cab.pos) < 0.1);
  }
} finally {
  globalThis.document = previous;
}
