// Cab view dressing: a dashboard with live gauges, a steering wheel (or joysticks on the
// diggers), window pillars and a roof edge, all fixed to the camera and drawn last (layer 2),
// so the view from the seat is framed like a real cab instead of staring at the inside of the model.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const D = 0.9; // distance of the dashboard plane from the eye

function dialTexture(label, max, red) {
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
  x.fillText(label, 128, 178);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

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
    // instrument hood with two dials in front of the driver
    this.hood = new THREE.Group();
    this.root.add(this.hood);
    this.hood.add(mk(new RoundedBoxGeometry(0.62, 0.2, 0.22, 3, 0.06), plasticHi, 61));
    const dialGeo = new THREE.CircleGeometry(0.085, 32);
    this.speedDial = mk(dialGeo, new THREE.MeshBasicMaterial({ map: dialTexture('km/h', 60, false), ...opts, toneMapped: true }), 62);
    this.rpmDial = mk(dialGeo, new THREE.MeshBasicMaterial({ map: dialTexture('x100 rpm', 24, true), ...opts }), 62);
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
    // pillars and roof edge (placed per aspect ratio in layout())
    this.pillarL = mk(new THREE.BoxGeometry(0.09, 2.2, 0.06), trim, 60);
    this.pillarR = mk(new THREE.BoxGeometry(0.09, 2.2, 0.06), trim, 60);
    this.roof = mk(new THREE.BoxGeometry(4, 0.09, 0.1), trim, 60);
    this.visor = mk(new THREE.BoxGeometry(0.7, 0.12, 0.02), glassTint, 59);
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
    this.hood.position.set(-w * 0.18, -h + h * 0.5, -D + 0.12);
    this.hood.rotation.x = -0.25;
    // wheel low, so the dials show above its rim and the road stays clear
    this.wheel.position.set(-w * 0.18, -h * 0.79, -D + 0.34);
    this.wheel.rotation.x = -0.62;
    // diggers: floor-to-ceiling glass, just the two joysticks low in the corners
    this.sticks.position.set(0, -h * 0.86, -D + 0.3);
    this.sticks.children.forEach((c) => { if (c.position.x) c.position.x = Math.sign(c.position.x) * w * 0.62; });
    this.pillarL.position.set(-w * 0.97, 0, -D);
    this.pillarR.position.set(w * 0.97, 0, -D);
    this.pillarL.rotation.z = -0.14;
    this.pillarR.rotation.z = 0.14;
    this.roof.position.set(0, h - 0.02, -D);
    this.visor.position.set(-w * 0.18, h - 0.16, -D + 0.05);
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
    this.layout();
  }

  update(dt, v, input) {
    if (!this.root.visible || !v) return;
    if (this.camera.aspect !== this.aspect) this.layout();
    const kmh = Math.abs(v.speed || 0) * 3.6;
    // dial angle a (as drawn) -> needle roll
    const roll = (f) => -(Math.PI * (0.75 + 1.5 * Math.min(1, Math.max(0, f))) + Math.PI / 2);
    this.speedNeedle.rotation.z = roll(kmh / 60);
    this.rpmNeedle.rotation.z = roll((v.rpm || 0) / 2400);
    if (this.wheel.visible) this.wheel.rotation.z = (v.steer || 0) * 6;
    if (this.sticks.visible && input) {
      const axes = [input.axis('move'), input.axis('tool')];
      this.stickPivots.forEach((pv, i) => {
        const ax = axes[i];
        pv.rotation.x += (-ax.y * 0.35 - pv.rotation.x) * Math.min(1, dt * 12);
        pv.rotation.z += (-ax.x * 0.35 - pv.rotation.z) * Math.min(1, dt * 12);
      });
    }
  }
}
