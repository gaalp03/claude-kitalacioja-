// Gépi ellenfél: avatar animációval + döntéshozatal (fogadás, feladás, leütés, adogatás)
import * as THREE from 'three';
import { BALL_R } from './config.js';
import { simulate, solveShot, solveOverNet, flightTimeForApex } from './physics.js';

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerpAngle = (a, b, t) => a + (b - a) * t;

function limb(len, r, mat) {
  const pivot = new THREE.Group();
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len - 2 * r, 4, 8), mat);
  m.position.y = -len / 2;
  pivot.add(m);
  return pivot;
}

export class Opponent {
  constructor(scene) {
    this.root = new THREE.Group();
    scene.add(this.root);
    const skin = new THREE.MeshStandardMaterial({ color: 0xc98b62, roughness: 0.7 });
    const jersey = new THREE.MeshStandardMaterial({ color: 0xe0463a, roughness: 0.6 });
    const shorts = new THREE.MeshStandardMaterial({ color: 0x1d2a44, roughness: 0.7 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.9 });

    this.body = new THREE.Group();
    this.root.add(this.body);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.42, 4, 10), jersey);
    torso.position.y = 1.22;
    torso.scale.set(1.15, 1, 0.75);
    this.body.add(torso);
    const hips = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.1, 4, 10), shorts);
    hips.position.y = 0.93;
    hips.scale.set(1.1, 1, 0.8);
    this.body.add(hips);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), skin);
    head.position.y = 1.67;
    this.body.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), hairMat);
    hair.position.y = 1.69;
    this.body.add(hair);
    // szemek (merre néz)
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
    for (const s of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.015, 6, 6), eyeMat);
      e.position.set(s * 0.045, 1.69, 0.11);
      this.body.add(e);
    }
    // mez szám
    const numC = document.createElement('canvas');
    numC.width = numC.height = 128;
    const ng = numC.getContext('2d');
    ng.fillStyle = '#fff';
    ng.font = 'bold 96px Arial';
    ng.textAlign = 'center';
    ng.textBaseline = 'middle';
    ng.fillText('7', 64, 70);
    const numTex = new THREE.CanvasTexture(numC);
    const num = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.18), new THREE.MeshBasicMaterial({ map: numTex, transparent: true }));
    num.position.set(0, 1.27, 0.15);
    this.body.add(num);

    this.armL = limb(0.64, 0.05, skin);
    this.armR = limb(0.64, 0.05, skin);
    this.armL.position.set(-0.24, 1.47, 0);
    this.armR.position.set(0.24, 1.47, 0);
    this.body.add(this.armL, this.armR);
    this.legL = limb(0.9, 0.07, skin);
    this.legR = limb(0.9, 0.07, skin);
    this.legL.position.set(-0.1, 0.92, 0);
    this.legR.position.set(0.1, 0.92, 0);
    this.body.add(this.legL, this.legR);

    // árnyék
    const sc = document.createElement('canvas');
    sc.width = sc.height = 64;
    const sg = sc.getContext('2d');
    const gr = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(30,20,10,0.6)');
    gr.addColorStop(1, 'rgba(30,20,10,0)');
    sg.fillStyle = gr;
    sg.fillRect(0, 0, 64, 64);
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
    this.shadow.rotation.x = -Math.PI / 2;
    this.shadow.position.y = 0.007;
    scene.add(this.shadow);

    this.pos = new THREE.Vector2(0, -2);
    this.vel = new THREE.Vector2();
    this.target = new THREE.Vector2(0, -2);
    this.facing = 0;
    this.jump = 0;
    this.pose = 'ready';
    this.poseTimer = 0;
    this.animT = 0;
    this.arm = { l: 0.3, r: 0.3, lz: 0, rz: 0 };
    this.plan = null;
    this.mood = 0;
    this.serveState = null;
  }

  setup(court, diff) {
    this.court = court;
    this.diff = diff;
    this.home = new THREE.Vector2(0, -court.d * 0.55);
    this.pos.copy(this.home);
    this.target.copy(this.home);
    this.vel.set(0, 0);
    this.plan = null;
    this.serveState = null;
    this.pose = 'ready';
    this.jump = 0;
  }

  setVisible(v) { this.root.visible = v; this.shadow.visible = v; }

  /** Kéz (érintési pont) magassága adott pózban. */
  contactOffset(kind) {
    // az avatar előtt mennyivel legyen a labda (z irányban, +z = a játékos felé)
    if (kind === 'bump') return 0.38;
    if (kind === 'set') return 0.12;
    return 0.3; // spike / serve
  }

  /**
   * A labda mozgásának változásakor hívódik. touchNo = hányadik érintés jön az AI oldalán.
   * ctx: { net, playerPos, fromPlayer }
   */
  replan(ballPos, ballVel, touchNo, ctx) {
    const retry = !!ctx.retry;
    this.plan = null;
    if (touchNo > 3) return;
    const { w, d } = this.court;
    const diff = this.diff;

    // hova érkezne?
    const land = simulate(ballPos, ballVel, { net: ctx.net, maxT: 6 });
    if (land.landed && land.pos.z > 0.05) { this.goHome(); return; } // nálunk nem ér földet
    if (touchNo === 1 && land.landed && !retry) {
      const out = Math.abs(land.pos.x) > w / 2 + 0.06 || land.pos.z < -d - 0.06;
      const margin = Math.min(Math.abs(Math.abs(land.pos.x) - w / 2), Math.abs(-land.pos.z - d));
      const misjudge = margin < 0.35 && Math.random() < diff.aiError * 1.2;
      if (out !== misjudge) {
        // kimegy (vagy azt hiszi) – elengedi
        this.plan = { leave: true, land: land.pos };
        this.target.set(clamp(land.pos.x * 0.6, -w / 2, w / 2), clamp(land.pos.z + 0.8, -d, -0.4));
        return;
      }
    }

    // milyen ütést tervez
    let kind;
    let attackSeq = this.attackSeq;
    if (touchNo === 1) {
      if (!retry) this.attackSeq = Math.random() < diff.aiAttack;
      attackSeq = this.attackSeq;
      kind = 'bump';
    } else if (touchNo === 2) kind = 'set';
    else kind = Math.random() < diff.aiSpike ? 'spike' : 'set';
    const pref = kind === 'bump' ? 0.95 : kind === 'set' ? 2.05 : 2.55 + 0.25;
    const maxReach = kind === 'spike' ? 3.0 : 2.35;

    // mintavételezés a pályán
    const samples = [];
    simulate(ballPos, ballVel, {
      net: ctx.net, maxT: 5, dt: 1 / 60,
      cb: (t, p, v) => {
        if (p.z < -0.18 && p.z > -d - 2.0 && Math.abs(p.x) < w / 2 + 1.5 && p.y > 0.3 && p.y < maxReach) {
          samples.push({ t, p: p.clone(), v: v.clone() });
        }
        return false;
      },
    });
    const off = this.contactOffset(kind);
    let best = null;
    let bestScore = Infinity;
    for (const s of samples) {
      const standX = s.p.x;
      const standZ = clamp(s.p.z - off, -d - 2.0, -0.35);
      const dist = Math.hypot(standX - this.pos.x, standZ - this.pos.y);
      const need = (retry ? 0.05 : diff.aiReaction) + dist / diff.aiSpeed;
      if (need > s.t) continue;
      const desc = s.v.y < 0 ? 0 : 0.6;
      const score = Math.abs(s.p.y - pref) * 2 + desc + s.t * 0.15;
      if (score < bestScore) { bestScore = score; best = { ...s, standX, standZ }; }
    }
    if (!best) {
      // nem éri el – azért megpróbálja (vetődés)
      const lp = land.pos || ballPos;
      this.plan = { miss: true, land: lp };
      this.target.set(clamp(lp.x, -w / 2 - 1, w / 2 + 1), clamp(lp.z - 0.3, -d - 1.5, -0.35));
      return;
    }
    if (kind === 'spike' && best.p.y < 2.2) kind = 'set';
    if (kind === 'bump' && best.p.y > 1.7) kind = 'set';
    this.plan = {
      kind, touchNo, attackSeq,
      t: best.t, elapsed: 0,
      contact: best.p,
      stand: new THREE.Vector2(best.standX, best.standZ),
      playerPos: ctx.playerPos.clone(),
    };
    this.target.copy(this.plan.stand);
  }

  goHome() {
    this.plan = null;
    this.target.copy(this.home);
  }

  /** Cél pont a játékos térfelén – a játékostól adott távolságra, hogy mozognod kelljen. */
  pickTarget(playerPos, spreadMul = 1) {
    const { w, d } = this.court;
    const [r0, r1] = this.diff.spread;
    for (let i = 0; i < 12; i++) {
      const ang = Math.random() * Math.PI * 2;
      const r = rand(r0, r1) * spreadMul;
      const x = playerPos.x + Math.cos(ang) * r;
      const z = playerPos.z + Math.sin(ang) * r;
      if (Math.abs(x) < w / 2 - 0.25 && z > 0.45 && z < d - 0.25) return new THREE.Vector3(x, BALL_R, z);
    }
    return new THREE.Vector3(clamp(playerPos.x + rand(-0.6, 0.6), -w / 2 + 0.3, w / 2 - 0.3), BALL_R, clamp(d * 0.55 + rand(-0.6, 0.6), 0.5, d - 0.3));
  }

  /** Ütés végrehajtása: visszaadja az új sebességet. */
  computeHit(ballPos, net, playerPos) {
    const p = this.plan;
    const { w, d } = this.court;
    const diff = this.diff;
    const netTop = net.top;
    const err = Math.random() < diff.aiError;

    const overNet = (kind) => {
      let target = this.pickTarget(playerPos);
      let T;
      if (kind === 'spike') {
        const speed = { easy: 6.5, normal: 8.5, hard: 11 }[this.diffKey] || 8.5;
        T = Math.max(0.45, ballPos.distanceTo(target) / speed);
      } else {
        T = rand(diff.lobTime[0], diff.lobTime[1]);
      }
      if (err) {
        if (Math.random() < 0.5) {
          // kiüt
          const sx = Math.random() < 0.5 ? -1 : 1;
          if (Math.random() < 0.5) target.x = sx * (w / 2 + rand(0.25, 0.8));
          else target.z = d + rand(0.25, 0.9);
        } else {
          // hálóba
          const tgt = new THREE.Vector3(ballPos.x + rand(-0.3, 0.3), netTop - rand(0.15, 0.5), 0.02);
          return { v: solveShot(ballPos, tgt, Math.max(0.35, Math.abs(ballPos.z) / 5)), kind };
        }
      }
      const sol = solveOverNet(ballPos, target, T, netTop, kind === 'spike' ? 0.04 : 0.25);
      return { v: sol.v, kind };
    };

    if (p.kind === 'bump') {
      if (!p.attackSeq) return overNet('free');
      // nyitás a feladó helyre
      const spot = new THREE.Vector3(clamp(ballPos.x * 0.4, -w / 2 + 0.4, w / 2 - 0.4), 2.05, -Math.min(0.85, d * 0.3));
      const T = flightTimeForApex(ballPos.y, spot.y, Math.max(ballPos.y, spot.y) + rand(1.2, 1.6));
      return { v: solveShot(ballPos, spot, T), kind: 'bump' };
    }
    if (p.kind === 'set' && (p.touchNo === 2 || (p.touchNo === 1 && p.attackSeq))) {
      const spike = Math.random() < diff.aiSpike;
      const spot = new THREE.Vector3(clamp(ballPos.x + rand(-0.8, 0.8), -w / 2 + 0.35, w / 2 - 0.35), spike ? 2.8 : 2.1, -Math.min(0.55, d * 0.22));
      const T = flightTimeForApex(ballPos.y, spot.y, Math.max(ballPos.y, spot.y) + rand(0.9, 1.3));
      return { v: solveShot(ballPos, spot, T), kind: 'set' };
    }
    if (p.kind === 'spike') return overNet('spike');
    return overNet('free');
  }

  startServe(ballPos) {
    const { w, d } = this.court;
    this.plan = null;
    this.serveState = { phase: 'walk', timer: 0 };
    this.target.set(rand(-w / 2 + 0.3, w / 2 - 0.3), -d - 0.35);
  }

  /** Adogatás – a labdát a kezében tartja, feldobja, majd üt. Visszaad: 'hold' | 'toss' | {hit:v} */
  updateServe(dt, ball, net, playerPos) {
    const s = this.serveState;
    if (!s) return null;
    s.timer += dt;
    const hand = new THREE.Vector3(this.pos.x + 0.12, 1.25 + this.jump, this.pos.y + 0.3);
    if (s.phase === 'walk') {
      ball.pos.copy(hand);
      ball.vel.set(0, 0, 0);
      if (this.pos.distanceTo(this.target) < 0.05 && s.timer > 1.3) { s.phase = 'ready'; s.timer = 0; }
      return 'hold';
    }
    if (s.phase === 'ready') {
      ball.pos.copy(hand);
      ball.vel.set(0, 0, 0);
      this.pose = 'ready';
      if (s.timer > 0.8) {
        s.phase = 'toss';
        s.timer = 0;
        ball.vel.set(0, 4.6, 0.25);
        this.pose = 'serveToss';
        return 'toss';
      }
      return 'hold';
    }
    if (s.phase === 'toss') {
      if (ball.vel.y < 0 && ball.pos.y < 2.45) {
        this.pose = 'spike';
        this.poseTimer = 0.4;
        const err = Math.random() < this.diff.aiError * 0.6;
        let target = this.pickTarget(playerPos, 1.1);
        if (err) target.z = this.court.d + rand(0.3, 0.9);
        const T = rand(this.diff.lobTime[0], this.diff.lobTime[1]) * 0.95;
        let v;
        if (err && Math.random() < 0.5) v = solveShot(ball.pos, new THREE.Vector3(ball.pos.x, net.top - 0.3, 0.02), 0.9);
        else v = solveOverNet(ball.pos, target, T, net.top, 0.25).v;
        this.serveState = null;
        return { hit: v };
      }
      return 'toss';
    }
    return null;
  }

  celebrate(good) {
    this.pose = good ? 'cheer' : 'sad';
    this.poseTimer = 1.6;
  }

  update(dt, ballPos) {
    // mozgás
    const to = new THREE.Vector2().subVectors(this.target, this.pos);
    const dist = to.length();
    const maxSpeed = this.diff ? this.diff.aiSpeed : 2.5;
    const desired = dist > 0.02 ? to.multiplyScalar(Math.min(maxSpeed, dist * 6) / dist) : to.set(0, 0);
    const acc = 14;
    const dv = new THREE.Vector2().subVectors(desired, this.vel);
    const dvl = dv.length();
    if (dvl > acc * dt) dv.multiplyScalar((acc * dt) / dvl);
    this.vel.add(dv);
    this.pos.addScaledVector(this.vel, dt);

    // tervezett érintés időzítés
    let poseWanted = 'ready';
    if (this.plan && !this.plan.leave && !this.plan.miss) {
      this.plan.elapsed += dt;
      const left = this.plan.t - this.plan.elapsed;
      if (left < 0.55) poseWanted = this.plan.kind;
      if (this.plan.kind === 'spike') {
        const t0 = 0.45;
        this.jump = left < t0 && left > -0.35 ? Math.max(0, Math.sin(((t0 - left) / (t0 + 0.35)) * Math.PI) * 0.45) : Math.max(0, this.jump - dt * 2);
      }
    } else if (this.plan && this.plan.miss) {
      const sp = this.vel.length();
      if (sp > 1) poseWanted = 'dive';
    } else {
      this.jump = Math.max(0, this.jump - dt * 2);
    }
    if (this.poseTimer > 0) { this.poseTimer -= dt; poseWanted = this.pose; }
    if (this.serveState) poseWanted = this.pose;

    // test elhelyezés
    this.root.position.set(this.pos.x, this.jump, this.pos.y);
    // a labda felé néz (vagy a játékos felé)
    let face = 0;
    if (ballPos) face = Math.atan2(ballPos.x - this.pos.x, ballPos.z - this.pos.y);
    face = clamp(face, -1.2, 1.2);
    this.facing = lerpAngle(this.facing, face, Math.min(1, dt * 6));
    this.root.rotation.y = this.facing;
    this.shadow.position.set(this.pos.x, 0.007, this.pos.y);
    const ss = 1 - this.jump * 0.6;
    this.shadow.scale.set(ss, ss, 1);

    // animáció
    this.animT += dt;
    const speed = this.vel.length();
    const stride = Math.sin(this.animT * (6 + speed * 3)) * Math.min(0.8, speed * 0.35);
    this.legL.rotation.x = stride;
    this.legR.rotation.x = -stride;
    const bob = Math.abs(stride) * 0.04;
    this.body.position.y = -bob;
    let tl = -0.25 - stride * 0.5, tr = -0.25 + stride * 0.5, lz = 0.12, rz = -0.12, lean = speed * 0.04;
    switch (poseWanted) {
      case 'bump': tl = -1.15; tr = -1.15; lz = -0.25; rz = 0.25; lean = 0.25; this.legL.rotation.x = -0.3; this.legR.rotation.x = -0.3; break;
      case 'set': tl = -2.75; tr = -2.75; lz = 0.25; rz = -0.25; break;
      case 'spike': tl = -2.6; tr = this.plan && this.plan.t - this.plan.elapsed > 0.05 ? -3.5 : -1.0; lz = 0.2; rz = -0.1; break;
      case 'serveToss': tl = -2.4; tr = -2.9; break;
      case 'dive': tl = -1.4; tr = -1.4; lean = 0.55; break;
      case 'cheer': tl = -2.9 + Math.sin(this.animT * 12) * 0.25; tr = -2.9 - Math.sin(this.animT * 12) * 0.25; lz = 0.4; rz = -0.4; break;
      case 'sad': tl = 0.1; tr = 0.1; lean = 0.3; break;
      default: break;
    }
    const k = Math.min(1, dt * 14);
    this.arm.l = lerpAngle(this.arm.l, tl, k);
    this.arm.r = lerpAngle(this.arm.r, tr, k);
    this.arm.lz = lerpAngle(this.arm.lz, lz, k);
    this.arm.rz = lerpAngle(this.arm.rz, rz, k);
    this.armL.rotation.set(this.arm.l, 0, -this.arm.lz);
    this.armR.rotation.set(this.arm.r, 0, -this.arm.rz);
    this.body.rotation.x = lean;
  }
}
