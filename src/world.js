// Környezet: strand naplementében, homok, tenger, pálmafák, lelátó közönséggel, pálya és háló
import * as THREE from 'three';

function canvasTex(w, h, draw, repeat = null) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

function sandTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    const img = g.createImageData(w, h);
    for (let i = 0; i < w * h; i++) {
      const n = Math.random();
      const grain = n > 0.985 ? 40 : n < 0.02 ? -40 : 0;
      const v = (Math.random() - 0.5) * 22 + grain;
      img.data[i * 4] = 226 + v;
      img.data[i * 4 + 1] = 196 + v;
      img.data[i * 4 + 2] = 150 + v * 0.8;
      img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    // finom ripple-ök (szél nyomai)
    g.globalAlpha = 0.07;
    g.strokeStyle = '#7a5a30';
    for (let y = 0; y < h; y += 9) {
      g.beginPath();
      for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin((x / w) * Math.PI * 4 + y) * 3);
      g.stroke();
    }
  }, [60, 60]);
}

function netTexture() {
  const t = canvasTex(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = '#151515';
    g.lineWidth = 3;
    const step = 32;
    for (let x = 0; x <= w; x += step) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += step) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function stripeTexture(a, b, n = 10) {
  return canvasTex(16, 256, (g, w, h) => {
    for (let i = 0; i < n; i++) {
      g.fillStyle = i % 2 ? a : b;
      g.fillRect(0, (i * h) / n, w, h / n);
    }
  });
}

export class World {
  constructor(scene) {
    this.scene = scene;
    this.time = 0;
    this.courtGroup = new THREE.Group();
    scene.add(this.courtGroup);
    this.netAnim = 0;
    this.netAnimX = 0;
    this.buildSky();
    this.buildLights();
    this.buildGround();
    this.buildSea();
    this.buildPalms();
    this.buildStands();
    this.buildProps();
  }

  buildSky() {
    const geo = new THREE.SphereGeometry(400, 32, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        sunDir: { value: new THREE.Vector3(0.2, 0.16, -1).normalize() },
      },
      vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 sunDir; varying vec3 vDir;
        void main(){
          float h = clamp(vDir.y, -0.2, 1.0);
          vec3 top = vec3(0.12, 0.22, 0.48);
          vec3 mid = vec3(0.55, 0.52, 0.72);
          vec3 hor = vec3(1.0, 0.62, 0.36);
          vec3 col = mix(hor, mid, smoothstep(0.0, 0.18, h));
          col = mix(col, top, smoothstep(0.15, 0.7, h));
          float s = max(dot(normalize(vDir), sunDir), 0.0);
          col += vec3(1.0, 0.75, 0.45) * pow(s, 12.0) * 0.55;
          col += vec3(1.0, 0.9, 0.7) * smoothstep(0.9985, 0.9995, s);
          if (h < 0.0) col = mix(col, vec3(0.9,0.55,0.35), 0.5);
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    this.sky = new THREE.Mesh(geo, mat);
    this.sky.renderOrder = -10;
    this.scene.add(this.sky);
    // felhők – néhány lapos, átlátszó sprite
    const cloudTex = canvasTex(256, 128, (g, w, h) => {
      for (let i = 0; i < 18; i++) {
        const x = 40 + Math.random() * (w - 80), y = 50 + Math.random() * 30, r = 20 + Math.random() * 30;
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, 'rgba(255,225,200,0.55)');
        gr.addColorStop(1, 'rgba(255,200,170,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
      }
    });
    const cloudMat = new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false });
    const clouds = new THREE.InstancedMesh(new THREE.PlaneGeometry(70, 30), cloudMat, 7);
    const co = new THREE.Object3D();
    for (let i = 0; i < 7; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.6;
      co.position.set(Math.cos(ang) * 300, 40 + Math.random() * 50, Math.sin(ang) * 300);
      co.lookAt(0, co.position.y * 0.5, 0);
      co.updateMatrix();
      clouds.setMatrixAt(i, co.matrix);
    }
    clouds.frustumCulled = false;
    this.scene.add(clouds);
  }

  buildLights() {
    const hemi = new THREE.HemisphereLight(0xbfd8ff, 0xd9a86c, 1.25);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffd2a0, 2.1);
    sun.position.set(12, 18, -40);
    this.scene.add(sun);
    this.scene.fog = new THREE.Fog(0xe7a77d, 60, 260);
  }

  buildGround() {
    const mat = new THREE.MeshLambertMaterial({ map: sandTexture() });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), mat);
    ground.rotation.x = -Math.PI / 2;
    this.scene.add(ground);
    // homokdűnék a távolban (egyetlen instanced mesh)
    const duneMat = new THREE.MeshLambertMaterial({ color: 0xd9b27a });
    const dunes = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), duneMat, 9);
    const dm = new THREE.Object3D();
    for (let i = 0; i < 9; i++) {
      const side = i % 2 ? 1 : -1;
      dm.scale.set(8 + Math.random() * 10, 1 + Math.random() * 2, 6 + Math.random() * 6);
      dm.position.set(side * (30 + Math.random() * 40), 0, 10 + Math.random() * 50);
      dm.updateMatrix();
      dunes.setMatrixAt(i, dm.matrix);
    }
    this.scene.add(dunes);
  }

  buildSea() {
    const geo = new THREE.PlaneGeometry(600, 300, 1, 1);
    this.seaMat = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader: `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `
        uniform float time; varying vec3 vW;
        void main(){
          float d = clamp((-vW.z - 45.0) / 250.0, 0.0, 1.0);
          vec3 deep = vec3(0.10, 0.28, 0.45);
          vec3 shallow = vec3(0.18, 0.55, 0.62);
          vec3 col = mix(shallow, deep, smoothstep(0.0, 0.5, d));
          float w = sin(vW.x * 0.35 + time * 1.3) * sin(vW.z * 0.5 - time * 1.7) + sin(vW.x * 0.9 - time * 2.1) * 0.5;
          // napfény csík
          float streak = exp(-pow((vW.x - 0.2 * (-vW.z)) / (6.0 + 20.0 * d), 2.0)) * (0.5 + 0.5 * w);
          col += vec3(1.0, 0.7, 0.4) * streak * 0.55 * d;
          col += vec3(0.08) * w;
          // hullámtörés a parton
          float foam = smoothstep(0.035, 0.0, abs(d - 0.01 - 0.008 * sin(vW.x * 0.2 + time)));
          col = mix(col, vec3(0.95), foam * 0.8);
          col = mix(col, vec3(1.0, 0.68, 0.48), smoothstep(0.55, 1.0, d) * 0.55);
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    const sea = new THREE.Mesh(geo, this.seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(0, 0.02, -45 - 150);
    this.scene.add(sea);
    // távoli szigetek sziluettje
    const islandMat = new THREE.MeshBasicMaterial({ color: 0x6a5470, fog: false });
    [[-120, -330, 40, 18], [90, -340, 60, 26], [200, -320, 30, 12]].forEach(([x, z, r, h]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), islandMat);
      m.scale.set(r, h, r * 0.3);
      m.position.set(x, 0, z);
      this.scene.add(m);
    });
  }

  buildPalms() {
    // a pálmák instanced meshekből állnak (törzs, levelek, kókusz) – kevés rajzolási hívás a Questen
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x8a6a45 });
    const leafMat = new THREE.MeshLambertMaterial({ color: 0x3f8a3a, side: THREE.DoubleSide });
    const leafGeo = (() => {
      // hajlított, keskeny levél
      const segs = 8;
      const g = new THREE.BufferGeometry();
      const pos = [];
      const idx = [];
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const x = t * 2.6;
        const y = Math.sin(t * Math.PI * 0.8) * 0.6 - t * t * 1.3;
        const w = Math.sin(t * Math.PI) * 0.35 + 0.03;
        pos.push(x, y, -w, x, y - 0.05, w);
      }
      for (let i = 0; i < segs; i++) {
        const a = i * 2;
        idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    })();
    // egységes, enyhén hajlott törzs (1 m magas, skálázva)
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.03, 0.5, 0), new THREE.Vector3(0.15, 1, 0));
    const trunkGeo = new THREE.TubeGeometry(curve, 10, 0.03, 6, false);
    const spots = [[-9, -8], [9.5, -6], [-11, 4], [12, 6], [-8, 14], [10, 16], [-16, -14], [17, -12], [0, 22], [-20, 2], [21, 1]];
    const LEAVES = 8;
    this.palmTrunks = new THREE.InstancedMesh(trunkGeo, trunkMat, spots.length);
    this.palmLeaves = new THREE.InstancedMesh(leafGeo, leafMat, spots.length * LEAVES);
    this.palmCocos = new THREE.InstancedMesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshLambertMaterial({ color: 0x5a3d1e }), spots.length * 2);
    this.palms = [];
    const o = new THREE.Object3D();
    spots.forEach(([x, z], i) => {
      const h = 5 + Math.random() * 3;
      const yaw = Math.random() * Math.PI * 2;
      const lean = 0.7 + Math.random() * 0.6;
      o.position.set(x, 0, z);
      o.rotation.set(0, yaw, 0);
      o.scale.set(5.7 * lean, h, 5.7); // a törzs sugara ~0.17 m, a dőlés a skálából jön
      o.updateMatrix();
      this.palmTrunks.setMatrixAt(i, o.matrix);
      const topLocal = new THREE.Vector3(0.15, 1, 0).applyMatrix4(o.matrix);
      const leaves = [];
      for (let k = 0; k < LEAVES; k++) leaves.push({ ry: (k / LEAVES) * Math.PI * 2 + Math.random() * 0.3, rz: (Math.random() - 0.3) * 0.3 });
      this.palms.push({ top: topLocal, yaw, leaves, phase: Math.random() * 10, index: i });
    });
    this.palmTrunks.instanceMatrix.needsUpdate = true;
    this.scene.add(this.palmTrunks, this.palmLeaves, this.palmCocos);
    this.updatePalms(0);
  }

  updatePalms(time) {
    const o = World._po || (World._po = new THREE.Object3D());
    const top = World._pt || (World._pt = new THREE.Object3D());
    let li = 0;
    for (const p of this.palms) {
      top.position.copy(p.top);
      top.rotation.set(Math.sin(time * 0.6 + p.phase * 1.3) * 0.03, p.yaw, Math.sin(time * 0.8 + p.phase) * 0.04);
      top.updateMatrix();
      for (const lf of p.leaves) {
        o.position.set(0, 0, 0);
        o.rotation.set(0, lf.ry, lf.rz);
        o.scale.set(1, 1, 1);
        o.updateMatrix();
        o.matrix.premultiply(top.matrix);
        this.palmLeaves.setMatrixAt(li++, o.matrix);
      }
      for (let c = 0; c < 2; c++) {
        o.position.set(c ? -0.12 : 0.15, -0.15, c ? -0.1 : 0.1);
        o.rotation.set(0, 0, 0);
        o.updateMatrix();
        o.matrix.premultiply(top.matrix);
        this.palmCocos.setMatrixAt(p.index * 2 + c, o.matrix);
      }
    }
    this.palmLeaves.instanceMatrix.needsUpdate = true;
    this.palmCocos.instanceMatrix.needsUpdate = true;
  }

  buildStands() {
    // két lelátó a pálya két oldalán, közönség instanced dobozokkal
    const standMat = new THREE.MeshLambertMaterial({ color: 0x4d6e8f });
    const rows = 5, cols = 18;
    const dummy = new THREE.Object3D();
    const count = rows * cols * 2;
    const bodyGeo = new THREE.CapsuleGeometry(0.22, 0.45, 2, 6);
    const crowdMat = new THREE.MeshLambertMaterial();
    this.crowd = new THREE.InstancedMesh(bodyGeo, crowdMat, count);
    this.crowdBase = [];
    const colors = [0xe74c3c, 0xf1c40f, 0x3498db, 0xffffff, 0x2ecc71, 0xe67e22, 0x9b59b6, 0x1abc9c, 0xff6b9a];
    const c = new THREE.Color();
    let k = 0;
    const steps = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), standMat, rows * 2);
    let si = 0;
    for (const side of [-1, 1]) {
      const group = new THREE.Group();
      group.position.set(side * 8.5, 0, 1);
      if (side < 0) group.rotation.y = Math.PI;
      group.updateMatrixWorld();
      for (let r = 0; r < rows; r++) {
        const hh = 0.4 + r * 0.45;
        dummy.position.set(r * 0.9, hh / 2, 0);
        dummy.scale.set(0.9, hh, 13);
        dummy.updateMatrix();
        dummy.matrix.premultiply(group.matrixWorld);
        steps.setMatrixAt(si++, dummy.matrix);
      }
      dummy.scale.set(1, 1, 1);
      for (let r = 0; r < rows; r++) {
        for (let i = 0; i < cols; i++) {
          const local = new THREE.Vector3(r * 0.9, 0.4 + r * 0.45 + 0.45, -6 + (i / (cols - 1)) * 12 + (Math.random() - 0.5) * 0.2);
          const world = local.applyMatrix4(group.matrixWorld);
          if (Math.random() < 0.15) { // néhány üres hely
            dummy.position.set(0, -10, 0);
          } else {
            dummy.position.copy(world);
          }
          dummy.rotation.set(0, 0, 0);
          dummy.updateMatrix();
          this.crowd.setMatrixAt(k, dummy.matrix);
          c.setHex(colors[Math.floor(Math.random() * colors.length)]);
          this.crowd.setColorAt(k, c);
          this.crowdBase.push({ pos: dummy.position.clone(), phase: Math.random() * 6.28 });
          k++;
        }
      }
    }
    this.crowd.instanceMatrix.needsUpdate = true;
    this.scene.add(this.crowd, steps);
    // fejek
    this.heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 8, 6), new THREE.MeshLambertMaterial({ color: 0xd7a27c }), count);
    for (let i = 0; i < count; i++) {
      dummy.position.copy(this.crowdBase[i].pos).y += 0.5;
      dummy.updateMatrix();
      this.heads.setMatrixAt(i, dummy.matrix);
    }
    this.scene.add(this.heads);
    this.excite = 0;
  }

  buildProps() {
    // napernyők, törölközők (instanced, színes példányok)
    const umbrellaCols = [0xff5a5a, 0x4ab0ff, 0xffd24a];
    const spots = [[-6, 18], [6, 19], [-13, 10], [14, 12]];
    const n = spots.length;
    const poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.03, 2.3, 6), new THREE.MeshLambertMaterial({ color: 0xeeeeee }), n);
    const tops = new THREE.InstancedMesh(new THREE.ConeGeometry(1.3, 0.5, 10, 1, true), new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), n);
    const towelGeo = new THREE.PlaneGeometry(0.8, 1.8);
    towelGeo.rotateX(-Math.PI / 2);
    const towels = new THREE.InstancedMesh(towelGeo, new THREE.MeshLambertMaterial(), n);
    const o = new THREE.Object3D();
    const c = new THREE.Color();
    spots.forEach(([x, z], i) => {
      o.position.set(x, 1.15, z); o.updateMatrix(); poles.setMatrixAt(i, o.matrix);
      o.position.set(x, 2.3, z); o.updateMatrix(); tops.setMatrixAt(i, o.matrix);
      tops.setColorAt(i, c.setHex(umbrellaCols[i % 3]));
      o.position.set(x + 0.9, 0.01, z); o.updateMatrix(); towels.setMatrixAt(i, o.matrix);
      towels.setColorAt(i, c.setHex(umbrellaCols[(i + 1) % 3]));
    });
    this.scene.add(poles, tops, towels);
  }

  /** Pálya + háló felépítése az aktuális méretekkel. */
  buildCourt(w, d, netH) {
    const g = this.courtGroup;
    while (g.children.length) {
      const ch = g.children.pop();
      ch.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
    }
    this.court = { w, d, netH };
    // enyhén sötétebb, elsimított homok a pályán
    const inner = new THREE.Mesh(
      new THREE.PlaneGeometry(w + 2, 2 * d + 2),
      new THREE.MeshLambertMaterial({ color: 0xe8c48c, transparent: true, opacity: 0.35 }),
    );
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.003;
    g.add(inner);

    const lineMat = new THREE.MeshBasicMaterial({ color: 0x1f5fd1 });
    const lw = 0.05;
    const addLine = (x, z, sx, sz) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), lineMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.006, z);
      g.add(m);
    };
    // oldalvonalak és alapvonalak (a vonal a pályához tartozik → befelé)
    addLine(-w / 2 + lw / 2, 0, lw, 2 * d);
    addLine(w / 2 - lw / 2, 0, lw, 2 * d);
    addLine(0, -d + lw / 2, w, lw);
    addLine(0, d - lw / 2, w, lw);
    addLine(0, 0, w, lw * 0.6); // középvonal
    // támadóvonal (3m arányosan) – szaggatott helyett halvány
    const atk = Math.min(3, d / 3);
    const atkMat = new THREE.MeshBasicMaterial({ color: 0x1f5fd1, transparent: true, opacity: 0.45 });
    for (const s of [-1, 1]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, lw * 0.6), atkMat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(0, 0.006, s * atk);
      g.add(m);
    }
    // sarok jelölők (narancs bóják) – segítenek látni a játékteret
    const coneMat = new THREE.MeshLambertMaterial({ color: 0xff7a1a });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 8), coneMat);
      c.position.set(sx * (w / 2 + 0.12), 0.08, sz * (d + 0.12));
      g.add(c);
    }

    // háló
    const netDepth = 1.0;
    const hw = w / 2 + 0.5;
    const netTex = netTexture();
    netTex.repeat.set((2 * hw) / 0.1 / 8, netDepth / 0.1 / 8);
    const netGeo = new THREE.PlaneGeometry(2 * hw, netDepth, 24, 6);
    this.netMesh = new THREE.Mesh(
      netGeo,
      new THREE.MeshBasicMaterial({ map: netTex, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }),
    );
    this.netMesh.position.set(0, netH - netDepth / 2, 0);
    this.netBase = netGeo.attributes.position.array.slice();
    g.add(this.netMesh);
    const bandMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    const topBand = new THREE.Mesh(new THREE.BoxGeometry(2 * hw, 0.07, 0.012), bandMat);
    topBand.position.set(0, netH - 0.035, 0);
    g.add(topBand);
    const botBand = new THREE.Mesh(new THREE.BoxGeometry(2 * hw, 0.04, 0.01), bandMat);
    botBand.position.set(0, netH - netDepth + 0.02, 0);
    g.add(botBand);
    // oszlopok
    const postMat = new THREE.MeshLambertMaterial({ color: 0x2b3a4a });
    const padMat = new THREE.MeshLambertMaterial({ color: 0xd63a3a });
    for (const s of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, netH + 0.2, 10), postMat);
      post.position.set(s * (hw + 0.15), (netH + 0.2) / 2, 0);
      g.add(post);
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.5, 12), padMat);
      pad.position.set(s * (hw + 0.15), 0.75, 0);
      g.add(pad);
      // feszítő kötél
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 2 * hw + 0.3, 4), bandMat);
      rope.rotation.z = Math.PI / 2;
      rope.position.set(0, netH, 0);
      g.add(rope);
      // antenna a pálya szélén
      const ant = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 1.8, 6),
        new THREE.MeshBasicMaterial({ map: stripeTexture('#ffffff', '#e01e1e', 18) }),
      );
      ant.position.set(s * (w / 2), netH - netDepth + 0.9, 0);
      g.add(ant);
    }
    this.netInfo = { top: netH, bottom: netH - netDepth, hw };
    return this.netInfo;
  }

  /** Háló rezgése labda becsapódáskor. */
  hitNet(x, strength) {
    this.netAnim = Math.min(1, this.netAnim + strength * 0.12);
    this.netAnimX = x;
  }

  update(dt, cheer) {
    this.time += dt;
    this.seaMat.uniforms.time.value = this.time;
    // pálmák lengése
    this.updatePalms(this.time);
    // közönség
    this.excite = Math.max(cheer ? 1 : 0, this.excite - dt * 0.4);
    const dummy = World._dummy || (World._dummy = new THREE.Object3D());
    const n = this.crowdBase.length;
    for (let i = 0; i < n; i++) {
      const b = this.crowdBase[i];
      if (b.pos.y < -5) continue;
      const jump = this.excite > 0.05 ? Math.max(0, Math.sin(this.time * 9 + b.phase)) * 0.35 * this.excite : 0;
      const sway = Math.sin(this.time * 1.5 + b.phase) * 0.03;
      dummy.position.set(b.pos.x, b.pos.y + jump, b.pos.z + sway);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      this.crowd.setMatrixAt(i, dummy.matrix);
      dummy.position.y += 0.5;
      dummy.updateMatrix();
      this.heads.setMatrixAt(i, dummy.matrix);
    }
    this.crowd.instanceMatrix.needsUpdate = true;
    this.heads.instanceMatrix.needsUpdate = true;
    // háló rezgés
    if (this.netMesh && this.netAnim > 0.001) {
      this.netAnim *= Math.exp(-dt * 3.5);
      const pos = this.netMesh.geometry.attributes.position;
      const base = this.netBase;
      for (let i = 0; i < pos.count; i++) {
        const x = base[i * 3], y = base[i * 3 + 1];
        const fall = Math.exp(-Math.pow((x - this.netAnimX) / 0.9, 2)) * (0.5 - y) ;
        pos.array[i * 3 + 2] = Math.sin(this.time * 22) * this.netAnim * 0.12 * fall;
      }
      pos.needsUpdate = true;
    }
  }
}
