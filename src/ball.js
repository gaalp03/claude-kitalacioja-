// A labda: megjelenés (procedurális panelminta), árnyék, becsapódás-jelző, csík
import * as THREE from 'three';
import { BALL_R } from './config.js';

function ballTexture() {
  const W = 512, H = 256;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const img = g.createImageData(W, H);
  const pal = {
    x: [[245, 196, 30], [28, 78, 190]],   // sárga külső, kék közép
    y: [[28, 78, 190], [250, 250, 245]],  // kék külső, fehér közép
    z: [[250, 250, 245], [245, 196, 30]], // fehér külső, sárga közép
  };
  for (let py = 0; py < H; py++) {
    const theta = ((py + 0.5) / H) * Math.PI;
    for (let px = 0; px < W; px++) {
      const phi = ((px + 0.5) / W) * Math.PI * 2;
      const x = -Math.cos(phi) * Math.sin(theta);
      const y = Math.cos(theta);
      const z = Math.sin(phi) * Math.sin(theta);
      const ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z);
      let face, t, a1, a2;
      if (ax >= ay && ax >= az) { face = 'x'; t = y / ax; a1 = ax; a2 = Math.max(ay, az); }
      else if (ay >= az) { face = 'y'; t = z / ay; a1 = ay; a2 = Math.max(ax, az); }
      else { face = 'z'; t = x / az; a1 = az; a2 = Math.max(ax, ay); }
      const band = Math.abs(t) < 1 / 3 ? 1 : 0;
      let col = pal[face][band];
      let shade = 1;
      // varratok
      const edge = (a1 - a2) / a1;
      if (edge < 0.025 || Math.abs(Math.abs(t) - 1 / 3) < 0.022) shade = 0.55;
      const i = (py * W + px) * 4;
      img.data[i] = col[0] * shade;
      img.data[i + 1] = col[1] * shade;
      img.data[i + 2] = col[2] * shade;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function radialTexture(inner, outer) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, outer);
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export class Ball {
  constructor(scene) {
    this.pos = new THREE.Vector3(0, 1.5, 1);
    this.vel = new THREE.Vector3();
    this.spin = new THREE.Vector3();
    this.mesh = new THREE.Mesh(
      new THREE.SphereGeometry(BALL_R, 32, 20),
      new THREE.MeshStandardMaterial({ map: ballTexture(), roughness: 0.55, metalness: 0.0 }),
    );
    scene.add(this.mesh);

    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: radialTexture('rgba(40,25,10,0.75)', 'rgba(40,25,10,0)'), transparent: true, depthWrite: false }),
    );
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.renderOrder = 1;
    scene.add(this.shadow);

    // becsapódás jelző
    this.marker = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x33ff88, transparent: true, opacity: 0.85, depthWrite: false });
    this.markerRing = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.17, 32), ringMat);
    this.markerRing.rotation.x = -Math.PI / 2;
    this.marker.add(this.markerRing);
    this.markerDot = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), ringMat);
    this.markerDot.rotation.x = -Math.PI / 2;
    this.marker.add(this.markerDot);
    this.marker.position.y = 0.012;
    this.marker.visible = false;
    this.marker.renderOrder = 2;
    scene.add(this.marker);

    // csík gyors labdánál
    const N = 14;
    this.trailN = N;
    this.trailPts = [];
    for (let i = 0; i < N; i++) this.trailPts.push(new THREE.Vector3());
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    const cols = new Float32Array(N * 4);
    for (let i = 0; i < N; i++) { cols[i * 4] = 1; cols[i * 4 + 1] = 1; cols[i * 4 + 2] = 1; cols[i * 4 + 3] = (1 - i / N) * 0.6; }
    geo.setAttribute('color', new THREE.BufferAttribute(cols, 4));
    this.trail = new THREE.Line(geo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false }));
    this.trail.frustumCulled = false;
    scene.add(this.trail);
    this.trailTimer = 0;
  }

  setVisible(v) {
    this.mesh.visible = v;
    this.shadow.visible = v;
    if (!v) { this.marker.visible = false; this.trail.visible = false; }
  }

  resetTrail() {
    for (const p of this.trailPts) p.copy(this.pos);
  }

  showMarker(point, inCourt) {
    if (!point) { this.marker.visible = false; return; }
    this.marker.visible = true;
    this.marker.position.x = point.x;
    this.marker.position.z = point.z;
    this.markerRing.material.color.setHex(inCourt ? 0x33ff88 : 0xff4444);
  }

  /** Látvány frissítése (pozíció, pörgés, árnyék, csík). */
  updateVisual(dt, time) {
    this.mesh.position.copy(this.pos);
    const w = this.spin.length();
    if (w > 1e-3) {
      const axis = this.spin.clone().divideScalar(w);
      this.mesh.rotateOnWorldAxis(axis, w * dt);
    }
    const h = Math.max(0, this.pos.y - BALL_R);
    const s = 0.22 + h * 0.06;
    this.shadow.scale.set(s, s, 1);
    this.shadow.position.set(this.pos.x, 0.008, this.pos.z);
    this.shadow.material.opacity = Math.max(0.18, 0.9 - h * 0.12);
    if (this.marker.visible) {
      const p = 1 + Math.sin(time * 10) * 0.12;
      this.markerRing.scale.set(p, p, 1);
    }
    // csík
    this.trailTimer += dt;
    if (this.trailTimer > 1 / 60) {
      this.trailTimer = 0;
      for (let i = this.trailN - 1; i > 0; i--) this.trailPts[i].copy(this.trailPts[i - 1]);
      this.trailPts[0].copy(this.pos);
      const arr = this.trail.geometry.attributes.position.array;
      for (let i = 0; i < this.trailN; i++) {
        arr[i * 3] = this.trailPts[i].x; arr[i * 3 + 1] = this.trailPts[i].y; arr[i * 3 + 2] = this.trailPts[i].z;
      }
      this.trail.geometry.attributes.position.needsUpdate = true;
    }
    this.trail.visible = this.mesh.visible && this.vel.length() > 7;
  }
}
