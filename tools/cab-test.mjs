// The view from the seat: outside parts of the machine leave the picture only while its cab view is on,
// and the tell-tales on the dashboard follow the machine. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { PerspectiveCamera, Scene } from 'three';
import { Game } from '../src/game/game.js';
import { Cockpit } from '../src/core/cockpit.js';
import { Excavator } from '../src/vehicles/excavator.js';
import { DumpTruck } from '../src/vehicles/truck.js';
import { Mixer } from '../src/vehicles/mixer.js';
import { Crane } from '../src/vehicles/crane.js';

const ctx = new Proxy({}, { get: (_, key) => key === 'getImageData'
  ? (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) })
  : () => ctx });
globalThis.document ??= { createElement: () => ({ getContext: () => ctx }) };

const camera = new PerspectiveCamera(66, 16 / 9, 0.2, 100);
const still = { x: 0, y: 0 };
const g = Object.assign(Object.create(Game.prototype), {
  scene: new Scene(), camera, active: null, rig: { mode: 'orbit', lens: 0 }, post: {}, _cabKey: '',
  dirt: { receivers: new Set() }, input: { axis: () => still }, settings: {}, cockpit: new Cockpit(camera),
});
const machines = [new Excavator(g), new DumpTruck(g), new Mixer(g), new Crane(g)];
const [excavator, truck, mixer, crane] = machines;

// meshes of a machine that are not drawn whole right now
const cut = (root) => {
  const list = [];
  root.traverse((o) => { if (o.isMesh && o.geometry.drawRange.count !== Infinity) list.push(o); });
  return list;
};
const view = (v, mode = 'cab') => {
  g.active = v;
  g.rig.mode = mode;
  g.updateCabView(1 / 60);
};
const only = (v, what) => {
  for (const m of machines) assert.equal(cut(m.root).length > 0, m === v, `${what}: ${m.type}`);
};

for (const v of machines) {
  view(v);
  only(v, 'in the ' + v.type);
  for (const { geometry: { drawRange, attributes: { position } } } of cut(v.root)) {
    assert.ok(drawRange.count < position.count && drawRange.count % 3 === 0, v.type + ': whole triangles');
  }
}
view(mixer);
only(mixer, 'straight from one seat to the next');
view(mixer, 'orbit');
only(null, 'camera switched');
view(truck);
view(null);
only(null, 'got out');

// nothing of the visor (y 3.27 and up, ahead of the windscreen) is left in the driver's picture
for (const v of [truck, mixer]) {
  view(v);
  let left = 0, outside = 0;
  for (const { geometry: { drawRange, attributes: { position: p } } } of cut(v.root)) {
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 3.2 && p.getZ(i) > 4.16) i < drawRange.count ? left++ : outside++;
  }
  assert.equal(left, 0, v.type + ': visor out of the picture');
  assert.ok(outside > 0, v.type + ': visor kept for the outside');
}

// the crane has two cabs: at work the empty one down on the carrier keeps its roof
view(crane);
const low = cut(crane.root).length;
crane.mode = 'work';
view(crane);
const up = cut(crane.root);
assert.ok(up.length && up.length < low);
assert.equal(cut(crane.house).length, up.length, 'only the operator cab is opened');
crane.mode = 'drive';
view(crane, 'orbit');
only(null, 'out of the crane');

// tell-tales: engine, reverse, raised body
const lit = () => g.cockpit.lamps.map((l) => (l.visible ? Number(l.material.color.r === 1) : '-')).join('');
truck.engineOn = true;
view(truck);
assert.equal(lit(), '100');
truck.speed = -2;
view(truck);
assert.equal(lit(), '110');
truck.speed = 0;
truck.tip = 0.5;
view(truck);
assert.equal(lit(), '101');
truck.tip = 0;
truck.engineOn = false;
view(truck);
assert.equal(lit(), '000');
mixer.engineOn = true;
view(mixer);
assert.equal(lit(), '10-', 'no body to raise');

// dials stay inside the picture on every screen shape
for (const aspect of [390 / 844, 0.75, 1, 900 / 510, 21 / 9]) {
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
  view(mixer);
  camera.updateMatrixWorld(true);
  for (const dial of [g.cockpit.speedDial, g.cockpit.rpmDial]) for (const s of [-1, 1]) {
    const at = dial.position.clone();
    at.x += s * 0.085;
    dial.parent.localToWorld(at).project(camera);
    assert.ok(Math.abs(at.x) < 0.97, `dial off the screen at ${aspect.toFixed(2)}: ${at.x}`);
  }
}
view(null);
