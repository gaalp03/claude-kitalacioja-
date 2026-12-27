// Cab view dressing: a dashboard with live gauges, a steering wheel (or joysticks on the
// diggers), window pillars and a roof edge, all fixed to the camera and drawn last (layer 2),
// so the view from the seat is framed like a real cab instead of staring at the inside of the model.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const D = 0.9; // distance of the dashboard plane from the eye
const SWITCHES = 0.34; // middle of the switch panel, right of the dials
const LAMP_OFF = 0.13;

// `caption`: one or two short lines in the free space under the needle, clear of the first and last number
function dialTexture(caption, max, red) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(128, 128, 20, 128, 128, 128);
  g.addColorStop(0, '#1d2228');
  g.addColorStop(1, '#0b0d10');
  x.fillStyle = g;
  x.beginPath();
  x.arc(128, 128, 126, 0, Math.PI * 2);
  x.fill();
  x.strokeStyle = '#8c96a1';
  x.lineWidth = 6;
  x.beginPath();
  x.arc(128, 128, 120, 0, Math.PI * 2);
  x.stroke();
  // ticks over a 240 degree sweep
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * (0.75 + (i / 12) * 1.5);
    const big = i % 2 === 0;
    x.strokeStyle = red && i >= 10 ? '#ff4a3a' : '#e8edf2';
    x.lineWidth = big ? 5 : 3;
    x.beginPath();
    x.moveTo(128 + Math.cos(a) * (big ? 92 : 100), 128 + Math.sin(a) * (big ? 92 : 100));
    x.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112);
    x.stroke();
    if (big) {
      x.fillStyle = '#cfd6dd';
      x.font = 'bold 22px Arial';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(String(Math.round((i / 12) * max)), 128 + Math.cos(a) * 72, 128 + Math.sin(a) * 72);
    }
  }
  x.fillStyle = '#ffc21a';
  x.font = 'bold 20px Arial';
  x.textAlign = 'center';
  caption.forEach((line, i) => x.fillText(line, 128, 176 - (caption.length - 1 - i) * 19));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// share of the dial (as drawn) -> needle roll
const roll = (f) => -(Math.PI * (0.75 + 1.5 * Math.min(1, Math.max(0, f))) + Math.PI / 2);

// Tell-tale lamps side by side: engine, reverse, raised body. Dark symbols on a coloured lens.
const LAMPS = 3;
function lampTexture() {
  const c = document.createElement('canvas');
  c.width = 128 * LAMPS;
  c.height = 128;
  const x = c.getContext('2d');
  const shape = (...p) => {
    x.beginPath();
    for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]);
    x.closePath();
    x.fill();
  };
  ['#4dff7c', '#ffd23c', '#ff5a3c'].forEach((color, i) => {
    x.fillStyle = color;
    x.fillRect(i * 128, 0, 128, 128);
  });
  x.strokeStyle = x.fillStyle = '#0b0d10';
  x.lineWidth = 12;
  for (let i = 0; i < LAMPS; i++) {
    x.beginPath();
    x.arc(i * 128 + 64, 64, 58, 0, Math.PI * 2);
    x.stroke();
  }
  // engine block with its fan and filler cap
  shape(38, 50, 52, 50, 58, 42, 82, 42, 88, 52, 98, 52, 98, 82, 86, 82, 78, 90, 50, 90, 38, 78);
  x.fillRect(24, 52, 8, 26);
  x.fillRect(24, 61, 16, 8);
  x.fillRect(56, 30, 26, 7);
  x.fillRect(65, 34, 8, 10);
  x.font = 'bold 78px Arial';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText('R', 192, 68);
  // tipper with its body up
  shape(280, 62, 324, 30, 336, 46, 292, 76);
  x.fillRect(280, 78, 76, 7);
  shape(338, 58, 350, 58, 358, 70, 358, 85, 338, 85);
  for (const wx of [294, 344]) {
    x.beginPath();
    x.arc(wx, 91, 8, 0, Math.PI * 2);
    x.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// one geometry out of many boxes [w, h, d, x, y, z, tilt]
// The radio's display: frequency and name of the station, dark when it is off.
const RADIO_COLORS = { brass: '#ffb72e', chill: '#7fd8ff', country: '#ff9d6b' };
function paintRadio(x, station) {
  x.fillStyle = station ? '#10181c' : '#0b0d0f';
  x.fillRect(0, 0, 256, 80);
  x.textBaseline = 'middle';
  x.fillStyle = station ? RADIO_COLORS[station.id] : '#3d444b';
  x.font = "800 46px 'Barlow Condensed', Arial";
  x.textAlign = 'left';
  x.fillText(station ? station.mhz : 'FM', 12, 30);
  x.font = "600 24px 'Barlow Condensed', Arial";
  x.fillText(station ? station.name : '- - -', 12, 65);
  // a level meter at the right
  for (let i = 0; i < 5; i++) for (let k = 0; k < (station ? [3, 5, 4, 5, 2][i] : 1); k++) x.fillRect(172 + i * 15, 62 - k * 11, 11, 8);
}

const boxes = (list) => mergeGeometries(list.map(([w, h, d, x, y, z, tilt = 0]) =>
  new THREE.BoxGeometry(w, h, d).rotateX(tilt).translate(x, y, z)));

export class Cockpit {
  constructor(camera) {
    this.camera = camera;
    this.root = new THREE.Group();
    this.root.visible = false;
    camera.add(this.root);
    const mk = (geo, mat, order) => {
      const m = new THREE.Mesh(geo, mat);
      m.renderOrder = order;
      m.frustumCulled = false;
      m.layers.set(2);
      return m;
    };
    const opts = { depthTest: false, depthWrite: false, transparent: true };
    const plastic = new THREE.MeshStandardMaterial({ color: 0x48423a, emissive: 0x1a1612, roughness: 0.72, metalness: 0.05, ...opts });
    const leather = new THREE.MeshStandardMaterial({ color: 0x232325, emissive: 0x0b0b0c, roughness: 0.42, metalness: 0.05, ...opts });
    const plasticHi = new THREE.MeshStandardMaterial({ color: 0x4c4a46, emissive: 0x1a1816, roughness: 0.5, metalness: 0.1, ...opts });
    const trim = new THREE.MeshStandardMaterial({ color: 0x24282d, emissive: 0x0c0e10, roughness: 0.8, ...opts });
    const glassTint = new THREE.MeshBasicMaterial({ color: 0x0a1420, transparent: true, opacity: 0.32, depthTest: false, depthWrite: false });
    this.mats = [plastic, plasticHi, trim, leather];
    // dashboard: a wide rounded slab across the bottom, its top just visible
    this.dash = mk(new RoundedBoxGeometry(3.2, 0.5, 0.6, 3, 0.08), plastic, 60);
    this.root.add(this.dash);
    // on its top: a padded edge under the windscreen with a stitched seam, air vents, a switch panel
    const top = 0.25;
    const dark = [[3.2, 0.03, 0.1, 0, top, -0.225], [3.2, 0.004, 0.005, 0, top + 0.002, -0.162], [0.24, 0.012, 0.13, SWITCHES, top + 0.004, -0.075]];
    const light = [];
    for (let i = 0; i < 80; i++) light.push([0.022, 0.003, 0.004, (i - 39.5) * 0.04, top + 0.016, -0.19]);
    for (let i = 0; i < 5; i++) {
      if (i < 4) light.push([0.036, 0.014, 0.07, SWITCHES + (i - 1.5) * 0.054, top + 0.014, -0.075, i % 2 ? 0.16 : -0.16]);
      for (const x of [-0.84, 0.84]) dark.push([0.3, 0.008, 0.011, x, top + 0.004, -0.12 + i * 0.024]);
    }
    this.dash.add(mk(boxes(dark), trim, 60.2), mk(boxes(light), plasticHi, 60.4));
    // instrument hood with two dials in front of the driver
    this.hood = new THREE.Group();
    this.root.add(this.hood);
    this.hood.add(mk(new RoundedBoxGeometry(0.62, 0.2, 0.22, 3, 0.06), plasticHi, 61));
    const dialGeo = new THREE.CircleGeometry(0.085, 32);
    this.speedDial = mk(dialGeo, new THREE.MeshBasicMaterial({ map: dialTexture(['km/h'], 60, false), ...opts, toneMapped: true }), 62);
    this.rpmDial = mk(dialGeo, new THREE.MeshBasicMaterial({ map: dialTexture(['x100', 'rpm'], 24, true), ...opts }), 62);
    this.speedDial.position.set(-0.11, 0.0, 0.112);
    this.rpmDial.position.set(0.11, 0.0, 0.112);
    this.hood.add(this.speedDial, this.rpmDial);
    const needleGeo = new THREE.BoxGeometry(0.006, 0.07, 0.002);
    needleGeo.translate(0, 0.03, 0);
    const needleMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.35, 0.15), ...opts, toneMapped: false });
    this.speedNeedle = mk(needleGeo, needleMat, 63);
    this.rpmNeedle = mk(needleGeo, needleMat, 63);
    this.speedNeedle.position.set(-0.11, 0, 0.115);
    this.rpmNeedle.position.set(0.11, 0, 0.115);
    this.hood.add(this.speedNeedle, this.rpmNeedle);
    // tell-tales beside the dials, dim until the machine does what they stand for
    const lampMap = lampTexture();
    this.lamps = [];
    for (let i = 0; i < LAMPS; i++) {
      const geo = new THREE.CircleGeometry(0.021, 24);
      const uv = geo.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setX(k, (uv.getX(k) + i) / LAMPS);
      const lamp = mk(geo, new THREE.MeshBasicMaterial({ map: lampMap, ...opts }), 62);
      lamp.position.set(0.24, 0.054 - i * 0.049, 0.112);
      lamp.material.color.setScalar(LAMP_OFF);
      this.lamps.push(lamp);
      this.hood.add(lamp);
    }
    // steering wheel (wheeled machines)
    this.wheel = new THREE.Group();
    const rim = mk(new THREE.TorusGeometry(0.175, 0.019, 12, 48), leather, 64);
    const hub = mk(new THREE.CylinderGeometry(0.045, 0.05, 0.035, 20), plasticHi, 64);
    hub.rotation.x = Math.PI / 2;
    this.wheel.add(rim, hub);
    for (const a of [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]) {
      const spoke = mk(new THREE.BoxGeometry(0.026, 0.15, 0.01), trim, 64);
      spoke.position.set(Math.sin(a) * 0.088, -Math.cos(a) * 0.088, 0);
      spoke.rotation.z = a;
      this.wheel.add(spoke);
    }
    this.root.add(this.wheel);
    // joysticks (excavator, crane at work): each tilts about its base
    this.sticks = new THREE.Group();
    this.stickPivots = [];
    for (const sd of [-1, 1]) {
      const base = mk(new RoundedBoxGeometry(0.22, 0.1, 0.3, 2, 0.03), plastic, 61);
      base.position.set(sd * 0.42, 0, 0);
      const pivot = new THREE.Group();
      pivot.position.set(sd * 0.42, 0.05, 0);
      const rod = mk(new THREE.CylinderGeometry(0.012, 0.014, 0.16, 8), trim, 62);
      rod.position.y = 0.08;
      const knob = mk(new THREE.SphereGeometry(0.032, 12, 10), trim, 63);
      knob.position.y = 0.17;
      knob.scale.set(1, 1.4, 1);
      pivot.add(rod, knob);
      this.sticks.add(base, pivot);
      this.stickPivots.push(pivot);
    }
    this.root.add(this.sticks);
    // the radio: on the dashboard, or under the roof of the machines without one
    this.radio = new THREE.Group();
    this.radio.add(mk(new RoundedBoxGeometry(0.27, 0.092, 0.06, 2, 0.012), trim, 61));
    const face = document.createElement('canvas');
    face.width = 256;
    face.height = 80;
    this.radioFace = face.getContext('2d');
    this.radioMap = new THREE.CanvasTexture(face);
    this.radioMap.colorSpace = THREE.SRGBColorSpace;
    const screen = mk(new THREE.PlaneGeometry(0.176, 0.055), new THREE.MeshBasicMaterial({ map: this.radioMap, ...opts }), 62);
    screen.position.set(0, 0.008, 0.031);
    const knobs = [-0.113, 0.113].map((kx) => new THREE.CylinderGeometry(0.016, 0.018, 0.02, 16).rotateX(Math.PI / 2).translate(kx, 0.008, 0.036));
    const keysRow = [0, 1, 2, 3, 4].map((i) => new THREE.BoxGeometry(0.028, 0.009, 0.006).translate((i - 2) * 0.036, -0.032, 0.031));
    this.radio.add(screen, mk(mergeGeometries([...knobs, ...keysRow]), plasticHi, 62));
    this.root.add(this.radio);
    this.setRadio(null);
    // pillars and roof edge (placed per aspect ratio in layout())
    this.pillarL = mk(new THREE.BoxGeometry(0.09, 2.2, 0.06), trim, 60.6);
    this.pillarR = mk(new THREE.BoxGeometry(0.09, 2.2, 0.06), trim, 60.6);
    this.roof = mk(new THREE.BoxGeometry(4, 0.09, 0.1), trim, 60);
    this.visor = mk(new THREE.BoxGeometry(4, 0.12, 0.02), glassTint, 59); // shade band along the top of the windscreen
    this.root.add(this.pillarL, this.pillarR, this.roof, this.visor);
    this.aspect = 0;
    this.lean = new THREE.Vector2();
  }

  layout() {
    const cam = this.camera;
    const h = D * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const w = h * cam.aspect;
    this.aspect = cam.aspect;
    // dashboard top a fifth of the way up the screen, slab tilted so its top shows
    this.dash.position.set(0, -h - 0.25 + h * 0.42, -D);
    this.dash.rotation.x = 0.32;
    // a tall narrow screen gets smaller dials, in the middle and higher up, clear of the machine panel
    const room = w * (1 - 0.12 / D) * 0.98, size = Math.min(1, room / 0.31);
    const x = -Math.min(w * 0.18, Math.max(0, room - 0.31 * size));
    this.hood.scale.setScalar(size);
    this.hood.position.set(x, -h * 0.5 + (1 - size) * h * 0.55, -D + 0.12);
    this.hood.rotation.x = -0.25;
    // wheel low, so the dials show above its rim and the road stays clear
    this.wheel.position.set(x, -h * 0.79, -D + 0.34);
    this.wheel.rotation.x = -0.62;
    // diggers: floor-to-ceiling glass, just the two joysticks low in the corners
    this.sticks.position.set(0, -h * 0.86, -D + 0.3);
    this.sticks.children.forEach((c) => { if (c.position.x) c.position.x = Math.sign(c.position.x) * w * 0.62; });
    this.pillarL.position.set(-w * 0.97, 0, -D);
    this.pillarR.position.set(w * 0.97, 0, -D);
    this.pillarL.rotation.z = -0.14;
    this.pillarR.rotation.z = 0.14;
    this.roof.position.set(0, h - 0.02, -D);
    // no room for it beside the dials of an upright phone
    this.radio.visible = w > 0.8;
    if (this.dash.visible) this.radio.position.set(-w * 0.5 - 0.16, -h * 0.58 + 0.04, -D + 0.1);
    else this.radio.position.set(-w * 0.3, h - 0.1, -D + 0.04);
    this.radio.rotation.set(this.dash.visible ? -0.16 : 0.2, 0.16, 0);
    this.visor.position.set(0, h - 0.16, -D + 0.05);
  }

  show(on, type, mode) {
    this.root.visible = on;
    if (!on) return;
    const digger = type === 'excavator' || (type === 'crane' && mode === 'work');
    this.wheel.visible = !digger;
    this.dash.visible = !digger;
    this.hood.visible = !digger;
    this.visor.visible = !digger;
    this.sticks.visible = digger;
    this.lamps[2].visible = type === 'truck'; // the only one with a body to raise
    this.layout();
  }

  // station: what is on, or null
  setRadio(station) {
    if (station === this.station) return;
    this.station = station;
    paintRadio(this.radioFace, station);
    this.radioMap.needsUpdate = true;
  }

  update(dt, v, input) {
    if (!this.root.visible || !v) return;
    if (this.camera.aspect !== this.aspect) this.layout();
    const kmh = Math.abs(v.speed || 0) * 3.6;
    this.speedNeedle.rotation.z = roll(kmh / 60);
    this.rpmNeedle.rotation.z = roll((v.rpm || 0) / 2400);
    if (this.wheel.visible) this.wheel.rotation.z = (v.steer || 0) * 6;
    this.light(0, v.engineOn);
    this.light(1, v.engineOn && v.reversing);
    this.light(2, v.tip > 0.01);
    if (this.sticks.visible && input) {
      this.tilt(this.stickPivots[0], input.axis('move'), dt);
      this.tilt(this.stickPivots[1], input.axis('tool'), dt);
    }
  }

  light(i, on) {
    this.lamps[i].material.color.setScalar(on ? 1 : LAMP_OFF);
  }

  tilt(stick, ax, dt) {
    const k = Math.min(1, dt * 12);
    stick.rotation.x += (-ax.y * 0.35 - stick.rotation.x) * k;
    stick.rotation.z += (-ax.x * 0.35 - stick.rotation.z) * k;
  }
}
