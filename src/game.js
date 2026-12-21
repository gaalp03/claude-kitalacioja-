// Játéklogika: menük, meccs szabályok, edzés, dekázás, fizika futtatás, ütközés a kezekkel
import * as THREE from 'three';
import {
  BALL_R, COURT_PRESETS, COURT_MODES, FULL_COURT, NET_HEIGHTS, DIFFICULTIES, POINT_TARGETS, SET_COUNTS, QUALITY, TIMES,
  loadSettings, saveSettings, loadBest, saveBest, cycle, resolveQuality, locomotionOn,
} from './config.js';
import {
  stepBall, collideNet, predictLanding, solveShot, solveOverNet, flightTimeForApex, closestOnSegment, heightAtNet,
} from './physics.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rand = (a, b) => a + Math.random() * (b - a);
const _palm = new THREE.Vector3();
const _elbow = new THREE.Vector3();
const _start = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();
const _vh = new THREE.Vector3();
const _ray = new THREE.Raycaster();
const _mat = new THREE.Matrix4();
const _col = new THREE.Color();
const _n = new THREE.Vector3();

export class Game {
  constructor(ctx) {
    Object.assign(this, ctx);
    this.settings = loadSettings();
    this.best = loadBest();
    this.mode = 'menu';
    this.phase = 'menu';
    this.time = 0;
    this.xr = false;
    this.playArea = null;
    this.touchCooldown = 0;
    this.touches = { player: 0, ai: 0 };
    this.lastToucher = null;
    this.servePending = null;
    this.score = { player: 0, ai: 0 };
    this.sets = { player: 0, ai: 0 };
    this.server = 'player';
    this.cheer = false;
    this.menuStack = [];
    this.pokeCooldown = 0;

    this.scene.add(this.menu.mesh, this.scoreboard.mesh, this.toast.mesh);
    this.buildTrainingProps();
    if (this.fx) this.fx.audio = this.audio;
    this.applyCourt();
    this.audio.enabled = this.settings.sound;

    // bemenet események
    this.input.on('selectstart', (h) => this.onSelect(h));
    this.input.on('squeezestart', (h) => this.onSqueeze(h, true));
    this.input.on('squeezeend', (h) => this.onSqueeze(h, false));
    this.input.on('menu', () => this.togglePause());
    this.input.on('recenter', () => this.recenter(true));
    const dk = this.desktop;
    dk.on('click', (e) => this.onDesktopClick(e));
    dk.on('hit', () => this.desktopHit('attack'));
    dk.on('bump', () => this.desktopHit('pass'));
    dk.on('set', () => this.desktopHit('set'));
    dk.on('serve', () => this.desktopServe());
    dk.on('menu', () => this.togglePause());
    document.addEventListener('pointerlockchange', () => {
      if (!this.xr && !document.pointerLockElement && this.isPlaying()) this.pause();
    });

    this.showMain();
  }

  get diff() { return DIFFICULTIES[this.settings.difficulty]; }

  isPlaying() { return ['serve', 'rally', 'point'].includes(this.phase); }

  // ---------------------------------------------------------------- pálya
  courtDims() {
    const s = this.settings;
    if (s.courtMode === 'full') return { w: FULL_COURT.w, d: FULL_COURT.d, netH: NET_HEIGHTS[s.net].h, full: true };
    let { w, d } = COURT_PRESETS[s.court];
    if (s.court === 'auto') {
      if (this.playArea) { w = this.playArea.w; d = this.playArea.d; }
      else { w = COURT_PRESETS.medium.w; d = COURT_PRESETS.medium.d; }
    }
    return { w, d, netH: NET_HEIGHTS[s.net].h };
  }

  applyCourt() {
    const c = this.courtDims();
    // VR-ban a szobád közepe maradjon a térfeled közepe, ha a pálya mérete változik
    if (this.court && this.xr && Math.abs(this.court.d - c.d) > 1e-3) this.rig.position.z += (c.d - this.court.d) * 0.5;
    this.court = c;
    this.net = this.world.buildCourt(c.w, c.d, c.netH);
    this.ai.diffKey = this.settings.difficulty;
    this.ai.setup(c, this.diff);
    // eredményjelző a túloldalon, a távolsághoz méretezve
    const sc = clamp((c.d * 1.5 + 0.9) / 4.2, 0.85, 2.6);
    this.scoreboard.place(0, c.netH + 1.3, -c.d - 0.9, sc);
    this.toast.mesh.position.set(0, c.netH + 0.62, -0.25);
    // labdagép
    this.machine.position.set(0, 0, -c.d + 0.15);
  }

  /** Kicsi / teljes pálya váltás (menüből vagy a kezdőoldalról). */
  setCourtMode(mode, announce = true) {
    if (!COURT_MODES[mode]) return;
    const changed = mode !== this.settings.courtMode;
    this.settings.courtMode = mode;
    saveSettings(this.settings);
    if (changed && ['menu', 'over'].includes(this.phase)) {
      this.applyCourt();
      this.recenter(false);
    }
    if (this.onCourtMode) this.onCourtMode(mode);
    if (this.menu.visible && this.menu.page && this.menu.page.id === 'main') this.showMain();
    if (announce && changed) {
      const full = mode === 'full';
      this.toast.show(full ? 'TELJES PÁLYA' : 'KICSI PÁLYA', full ? '16×8 m · joystickkal is mozoghatsz' : 'A térfeled a szobádhoz igazodik', '#7fe3ff', 2);
    }
  }

  playerSpot() { return new THREE.Vector3(0, 0, this.court.d * 0.5); }

  playerPos() {
    const h = this.input.head;
    return new THREE.Vector3(h.x, 0, h.z);
  }

  recenter(announce = false) {
    if (this.xr) {
      this.input.recenter(this.playerSpot(), this.anchorLocal || null);
    } else {
      const s = this.playerSpot();
      this.rig.position.set(s.x, 0, s.z);
      this.rig.rotation.set(0, 0, 0);
      this.desktop.yaw = 0;
      this.camera.rotation.set(this.desktop.pitch, 0, 0);
    }
    this.input.updateHead(); // a frissen elhelyezett fejpozícióval számoljon a többi (pl. dekázás labda)
    if (announce) {
      this.toast.show('KÖZÉPRE ÁLLÍTVA', 'A pályád a játékteredhez igazodik', '#7fe3ff', 1.6);
      this.audio.play('click');
    }
  }

  // ---------------------------------------------------------------- kellékek
  buildTrainingProps() {
    const m = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.7, 0.6), new THREE.MeshStandardMaterial({ color: 0x2d3e50, roughness: 0.5 }));
    body.position.y = 0.55;
    m.add(body);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.6, 16), new THREE.MeshStandardMaterial({ color: 0xf2b134, roughness: 0.4 }));
    barrel.rotation.x = Math.PI / 2 - 0.5;
    barrel.position.set(0, 1.0, 0.18);
    m.add(barrel);
    for (const s of [-1, 1]) {
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 16), new THREE.MeshStandardMaterial({ color: 0x111111 }));
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(s * 0.33, 0.17, 0);
      m.add(wheel);
    }
    m.visible = false;
    this.scene.add(m);
    this.machine = m;

    const tgt = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40), new THREE.MeshBasicMaterial({ color: 0xff3b6b, transparent: true, opacity: 0.9, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2;
    tgt.add(ring);
    const fill = new THREE.Mesh(new THREE.CircleGeometry(0.85, 40), new THREE.MeshBasicMaterial({ color: 0xff3b6b, transparent: true, opacity: 0.25, depthWrite: false }));
    fill.rotation.x = -Math.PI / 2;
    tgt.add(fill);
    const bull = new THREE.Mesh(new THREE.CircleGeometry(0.3, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false }));
    bull.rotation.x = -Math.PI / 2;
    bull.position.y = 0.001;
    tgt.add(bull);
    tgt.position.y = 0.011;
    tgt.visible = false;
    this.scene.add(tgt);
    this.target = tgt;
  }

  /** Konfetti (az effekt rendszeren át). */
  burstConfetti(at, count = 260) {
    if (this.fx) this.fx.confetti(at, count);
  }

  // ---------------------------------------------------------------- menük
  placeMenu() {
    const h = this.input.head;
    const f = this.input.fwd;
    const m = this.menu.mesh;
    const dist = this.xr ? 1.15 : 1.5;
    m.position.set(h.x + f.x * dist, clamp(h.y - 0.1, 1.0, 1.9), h.z + f.z * dist);
    m.lookAt(h.x, m.position.y, h.z);
  }

  openPage(page, push = false) {
    if (push && this.menu.page) this.menuStack.push(this.menu.page.id);
    this.menu.show(page);
    this.placeMenu();
    this.input.setLaser(true);
    if (!this.xr) this.desktop.unlock();
  }

  closeMenu() {
    this.menu.hide();
    this.input.setLaser(false);
  }

  showMain() {
    this.mode = 'menu';
    this.phase = 'menu';
    this.menuStack = [];
    this.ai.setVisible(true);
    this.machine.visible = false;
    this.target.visible = false;
    this.ball.setVisible(true);
    this.ball.marker.visible = false;
    this.ai.goHome();
    this.ai.serveState = null;
    const tip = this.settings.courtMode === 'full'
      ? 'Teljes pálya (16×8 m): sétálj, és a joystickkal\nis mozoghatsz. Kisebb szobához: Pálya → Kicsi.'
      : this.xr
      ? 'Állj a szobád közepére, nézz a háló felé.\nA pálya a valódi mozgásodhoz igazodik.'
      : 'Asztali mód: egér + WASD. VR-ban az igazi!';
    this.openPage({
      id: 'main',
      title: 'VR RÖPLABDA',
      subtitle: tip,
      items: [
        { label: 'Meccs a gép ellen', primary: true, action: () => this.startMatch() },
        { label: 'Edzés – labdagép', action: () => this.startTraining() },
        { label: 'Dekázás (labdaemelgetés)', action: () => this.startKeepup() },
        { label: 'Pálya', value: COURT_MODES[this.settings.courtMode].label, action: (d) => this.setCourtMode(cycle(Object.keys(COURT_MODES), this.settings.courtMode, d)) },
        { label: 'Beállítások', action: () => this.showSettings() },
        { label: 'Hogyan játssz?', action: () => this.showHelp() },
        ...(this.xr ? [{ label: 'Középre állás', action: () => this.recenter(true) }] : []),
      ],
      footer: `Rekordok – edzés: ${this.best.training} pont · dekázás: ${this.best.keepup} · győzelmek: ${this.best.wins}`,
    });
  }

  showSettings() {
    const s = this.settings;
    const courtLabel = () => {
      if (s.court !== 'auto') return COURT_PRESETS[s.court].label;
      const c = this.courtDims();
      return this.playArea ? `Auto ${c.w.toFixed(1)}×${c.d.toFixed(1)} m` : 'Auto (közepes)';
    };
    const change = (fn) => (side) => {
      fn(side);
      saveSettings(s);
      if (this.phase === 'menu') this.applyCourt();
      this.audio.setEnabled(s.sound);
      this.showSettings();
    };
    const gfx = (fn) => (side) => {
      fn(side);
      saveSettings(s);
      if (this.onGraphics) this.onGraphics(s);
      this.showSettings();
    };
    this.openPage({
      id: 'settings',
      title: 'Beállítások',
      subtitle: 'Kattints a sor bal/jobb felére a lapozáshoz',
      items: [
        { label: 'Nehézség', value: DIFFICULTIES[s.difficulty].label, action: change((d) => { s.difficulty = cycle(Object.keys(DIFFICULTIES), s.difficulty, d); }) },
        { label: 'Pálya', value: COURT_MODES[s.courtMode].label, action: (d) => { this.setCourtMode(cycle(Object.keys(COURT_MODES), s.courtMode, d)); this.showSettings(); } },
        ...(s.courtMode === 'small' ? [{ label: 'Pályaméret', value: courtLabel(), action: change((d) => { s.court = cycle(Object.keys(COURT_PRESETS), s.court, d); }) }] : []),
        { label: 'Háló', value: NET_HEIGHTS[s.net].label, action: change((d) => { s.net = cycle(Object.keys(NET_HEIGHTS), s.net, d); }) },
        { label: 'Szett pontig', value: String(s.points), action: change((d) => { s.points = cycle(POINT_TARGETS, s.points, d); }) },
        { label: 'Szettek', value: s.sets === 1 ? '1 szett' : '3-ból 2', action: change((d) => { s.sets = cycle(SET_COUNTS, s.sets, d); }) },
        { label: 'Becsapódás jelző', value: s.marker ? 'BE' : 'KI', action: change(() => { s.marker = !s.marker; }) },
        { label: 'Joystick mozgás', value: s.courtMode === 'full' ? 'BE (teljes pálya)' : s.locomotion ? 'BE' : 'KI', action: change(() => { if (s.courtMode !== 'full') s.locomotion = !s.locomotion; }) },
        { label: 'Hang', value: s.sound ? 'BE' : 'KI', action: change(() => { s.sound = !s.sound; }) },
        { label: 'Grafika', value: s.quality === 'auto' ? `Auto · ${QUALITY[resolveQuality('auto')].label.split(' ')[0]}` : QUALITY[s.quality].label, action: gfx((d) => { s.quality = cycle(Object.keys(QUALITY), s.quality, d); }) },
        { label: 'Napszak', value: TIMES[s.time].label, action: gfx((d) => { s.time = cycle(Object.keys(TIMES), s.time, d); }) },
        { label: 'Vissza', primary: true, action: () => (this.phase === 'paused' ? this.showPause() : this.showMain()) },
      ],
    });
  }

  showHelp() {
    this.openPage({
      id: 'help',
      title: 'Hogyan játssz?',
      subtitle: this.xr
        ? 'Mozogj a valóságban a labda alá! Kezek = ütőfelület.\nAlás: két kezed összeérintve, deréktájon.\nFeladás: két kéz a fejed fölött. Leütés: lendítsd a kezed!'
        : 'WASD mozgás, egér nézés. Szóköz/jobb klikk = alás,\nF = feladás, bal klikk = ütés oda, ahová nézel.\nE = adogatás feldobás, majd bal klikk. Esc = szünet.',
      items: [
        { label: 'Adogatás: grip = fogd, engedd = dobd', disabled: true, action: () => {} },
        { label: 'vagy ravasz = automatikus feldobás', disabled: true, action: () => {} },
        { label: 'Max 3 érintés, aztán át a hálón!', disabled: true, action: () => {} },
        { label: 'A/X gomb = szünet, kar lenyomás = középre', disabled: true, action: () => {} },
        { label: 'Vissza', primary: true, action: () => this.showMain() },
      ],
    });
  }

  showPause() {
    this.openPage({
      id: 'pause',
      title: 'Szünet',
      subtitle: this.mode === 'match' ? `Te ${this.score.player} : ${this.score.ai} Gép` : '',
      items: [
        { label: 'Folytatás', primary: true, action: () => this.resume() },
        ...(this.xr ? [{ label: 'Középre állás', action: () => { this.recenter(true); this.resume(); } }] : []),
        { label: 'Újrakezdés', action: () => this.restartMode() },
        { label: 'Beállítások', action: () => this.showSettings() },
        { label: 'Kilépés a menübe', action: () => this.showMain() },
      ],
    });
  }

  togglePause() {
    if (this.phase === 'paused') this.resume();
    else if (this.isPlaying()) this.pause();
  }

  pause() {
    if (!this.isPlaying()) return;
    this.pausedPhase = this.phase;
    this.phase = 'paused';
    this.showPause();
  }

  resume() {
    if (this.phase !== 'paused') return;
    this.phase = this.pausedPhase;
    this.closeMenu();
    if (!this.xr) this.desktop.lock();
  }

  restartMode() {
    if (this.mode === 'training') this.startTraining();
    else if (this.mode === 'keepup') this.startKeepup();
    else this.startMatch();
  }

  // ---------------------------------------------------------------- módok indítása
  beginMode(mode) {
    this.applyCourt();
    this.mode = mode;
    this.closeMenu();
    this.audio.play('whistle', null, 0.5);
    this.touches = { player: 0, ai: 0 };
    this.lastToucher = null;
    this.servePending = null;
    this.ball.setVisible(true);
    this.ball.spin.set(0, 0, 0);
    if (!this.xr) {
      this.recenter(false);
      this.desktop.lock();
    }
  }

  startMatch() {
    this.beginMode('match');
    this.ai.setVisible(true);
    this.machine.visible = false;
    this.target.visible = false;
    this.score = { player: 0, ai: 0 };
    this.sets = { player: 0, ai: 0 };
    this.server = 'player';
    this.toast.show('MECCS!', `${this.settings.points} pontig · ${DIFFICULTIES[this.settings.difficulty].label}`, '#ffd25a', 2);
    this.setupServe();
  }

  startTraining() {
    this.beginMode('training');
    this.ai.setVisible(false);
    this.machine.visible = true;
    this.train = { left: 20, score: 0, wait: 1.5, streak: 0 };
    this.phase = 'point';
    this.pointTimer = 1.5;
    this.ball.pos.set(0, -5, 0);
    this.ball.vel.set(0, 0, 0);
    this.toast.show('EDZÉS', 'Üsd vissza a labdát – célozd a piros kört!', '#ff8fb0', 2.2);
  }

  startKeepup() {
    this.beginMode('keepup');
    this.ai.setVisible(false);
    this.machine.visible = false;
    this.target.visible = false;
    this.keep = { count: 0 };
    this.spawnKeepupBall();
    this.toast.show('DEKÁZÁS', 'Tartsd a levegőben minél tovább!', '#9dffb0', 2);
  }

  spawnKeepupBall() {
    const p = this.playerPos();
    this.ball.pos.set(p.x + this.input.fwd.x * 0.35, this.input.head.y + 0.9, p.z + this.input.fwd.z * 0.35);
    this.ball.vel.set(0, 0.5, 0);
    this.ball.resetTrail();
    this.phase = 'rally';
    this.keep.count = 0;
  }

  // ---------------------------------------------------------------- adogatás
  setupServe() {
    this.phase = 'serve';
    this.touches = { player: 0, ai: 0 };
    this.lastToucher = null;
    this.servePending = null;
    this.rallyTime = 0;
    this.ball.vel.set(0, 0, 0);
    this.ball.spin.set(0, 0, 0);
    this.ball.marker.visible = false;
    this.hadAiTouch = false;
    if (this.server === 'player') {
      this.serveStage = 'float';
      this.heldBy = null;
      this.ai.goHome();
      this.floatPoint(this.ball.pos);
      this.ball.resetTrail();
    } else {
      this.serveStage = 'ai';
      this.ai.startServe(this.ball.pos);
    }
  }

  floatPoint(out) {
    const h = this.input.head;
    const f = this.input.fwd;
    return out.set(h.x + f.x * 0.45, Math.max(0.9, h.y - 0.3), h.z + f.z * 0.45);
  }

  onSelect(h) {
    // menü kattintás (lézer)
    if (this.menu.visible) {
      const hit = this.rayMenu(h.controller);
      if (hit && hit.index >= 0) this.activateItem(hit.index, hit.uv);
      return;
    }
    if (this.phase === 'serve' && this.serveStage === 'float') this.autoToss();
  }

  autoToss() {
    this.floatPoint(this.ball.pos);
    this.ball.vel.set(0, 4.3, 0).addScaledVector(this.input.fwd, 0.15);
    this.serveStage = 'toss';
    this.audio.play('whoosh', this.ball.pos, 0.5);
  }

  onSqueeze(h, down) {
    if (this.phase !== 'serve' || !h.active) return;
    if (down && this.serveStage === 'float' && h.palm.distanceTo(this.ball.pos) < 0.35) {
      this.serveStage = 'held';
      this.heldBy = h;
      this.input.pulse(h, 0.3, 40);
    } else if (!down && this.serveStage === 'held' && this.heldBy === h) {
      const v = h.vel.clone().divideScalar(this.diff.timeScale);
      if (v.length() > 9) v.setLength(9);
      if (v.y < 1.2) v.y = Math.max(v.y, 2.8); // ha csak elengedi, akkor is kicsit feldobjuk
      this.ball.vel.copy(v);
      this.serveStage = 'toss';
      this.heldBy = null;
      this.ignoreHand = h;
      this.ignoreTimer = 0.35;
    }
  }

  desktopServe() {
    if (this.phase !== 'serve' || this.server !== 'player') return;
    if (this.serveStage === 'float') this.autoToss();
    else if (this.serveStage === 'toss') this.desktopHit('attack');
  }

  // ---------------------------------------------------------------- asztali ütés
  onDesktopClick(e) {
    if (this.menu.visible) {
      const hit = this.mouseMenu(e);
      if (hit && hit.index >= 0) this.activateItem(hit.index, hit.uv);
      return;
    }
    if (this.isPlaying()) this.desktop.lock();
  }

  desktopHit(kind) {
    if (this.xr) return;
    const inServe = this.phase === 'serve' && this.serveStage === 'toss';
    if (this.phase !== 'rally' && !inServe) return;
    const head = this.input.head;
    const chest = head.clone().add(new THREE.Vector3(0, -0.45, 0));
    const reach = kind === 'attack' ? 1.45 : 1.35;
    const dist = Math.min(this.ball.pos.distanceTo(chest), this.ball.pos.distanceTo(head));
    if (dist > reach || this.ball.pos.y > head.y + 1.1) {
      this.audio.play('whoosh', null, 0.4);
      return;
    }
    const p = this.ball.pos;
    let v;
    if (kind === 'attack' || inServe) {
      // oda üt, ahova nézel
      const dir = new THREE.Vector3();
      this.camera.getWorldDirection(dir);
      let tgt;
      if (dir.y < -0.02) {
        const t = -head.y / dir.y;
        tgt = head.clone().addScaledVector(dir, t);
      } else {
        tgt = new THREE.Vector3(head.x + dir.x * 6, 0, head.z + dir.z * 6);
      }
      tgt.y = BALL_R;
      if (tgt.z > -0.4) tgt.z = -this.court.d * 0.6;
      // rásegítés: a pályán kívüli célt a pálya felé húzzuk
      const { w, d } = this.court;
      const inX = clamp(tgt.x, -w / 2 + 0.25, w / 2 - 0.25), inZ = clamp(tgt.z, -d + 0.25, -0.5);
      tgt.x += (inX - tgt.x) * this.diff.assist;
      tgt.z += (inZ - tgt.z) * this.diff.assist;
      const err = (1 - this.diff.assist) * 0.6;
      tgt.x += rand(-err, err);
      tgt.z += rand(-err, err);
      const T = clamp(p.distanceTo(tgt) / (this.settings.difficulty === 'hard' ? 9 : 7), 0.55, 1.6);
      v = solveOverNet(p, tgt, T, this.net.top, 0.08).v;
    } else {
      const pp = this.playerPos();
      const tgt = kind === 'set'
        ? new THREE.Vector3(clamp(pp.x, -this.court.w / 2 + 0.3, this.court.w / 2 - 0.3), head.y + 0.3, clamp(pp.z - 0.6, 0.4, this.court.d))
        : new THREE.Vector3(clamp(pp.x + rand(-0.3, 0.3), -this.court.w / 2 + 0.3, this.court.w / 2 - 0.3), head.y + 0.1, clamp(pp.z - 0.4, 0.4, this.court.d));
      if (this.mode === 'keepup') tgt.set(pp.x, head.y, pp.z - 0.2);
      const T = flightTimeForApex(p.y, tgt.y, Math.max(p.y, tgt.y) + (kind === 'set' ? 1.4 : 1.2));
      v = solveShot(p, tgt, T);
    }
    const dv = v.distanceTo(this.ball.vel);
    this.ball.vel.copy(v);
    this.ball.spin.set(rand(-8, 8), rand(-3, 3), rand(-8, 8));
    this.touchFx(dv, null);
    this.onPlayerTouch({ kind: kind === 'attack' ? 'hand' : 'platform', desktop: true });
  }

  // ---------------------------------------------------------------- menü interakció
  rayMenu(obj) {
    if (!this.menu.visible || !obj) return null;
    obj.updateMatrixWorld();
    _mat.identity().extractRotation(obj.matrixWorld);
    _ray.ray.origin.setFromMatrixPosition(obj.matrixWorld);
    _ray.ray.direction.set(0, 0, -1).applyMatrix4(_mat);
    const hits = _ray.intersectObject(this.menu.mesh, false);
    if (!hits.length) return null;
    return { index: this.menu.itemAt(hits[0].uv), uv: hits[0].uv, distance: hits[0].distance };
  }

  mouseMenu(e) {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = -(e.clientY / window.innerHeight) * 2 + 1;
    _ray.setFromCamera(new THREE.Vector2(x, y), this.camera);
    const hits = _ray.intersectObject(this.menu.mesh, false);
    if (!hits.length) return null;
    return { index: this.menu.itemAt(hits[0].uv), uv: hits[0].uv };
  }

  activateItem(index, uv) {
    const it = this.menu.items[index];
    if (!it || it.disabled) return;
    this.audio.play('click');
    it.action(this.menu.sideAt(uv));
  }

  updateMenu(dt) {
    if (!this.menu.visible) return;
    this.pokeCooldown -= dt;
    let hover = -1;
    if (this.xr) {
      for (const h of this.input.hands) {
        if (!h.connected) continue;
        const hit = this.rayMenu(h.controller);
        if (hit && hit.index >= 0) {
          hover = hit.index;
          h.laser.scale.z = hit.distance;
        } else h.laser.scale.z = 3;
        // "bökés": kéz hozzáér a panelhez
        if (h.active && this.pokeCooldown <= 0) {
          const local = this.menu.mesh.worldToLocal(h.palm.clone());
          if (Math.abs(local.z) < 0.04 && Math.abs(local.x) < this.menu.width / 2 && Math.abs(local.y) < this.menu.height / 2) {
            const uv = new THREE.Vector2(local.x / this.menu.width + 0.5, local.y / this.menu.height + 0.5);
            const idx = this.menu.itemAt(uv);
            if (idx >= 0) {
              this.pokeCooldown = 0.7;
              this.input.pulse(h, 0.4, 30);
              this.activateItem(idx, uv);
              return;
            }
          }
        }
      }
    } else if (this.desktop.mouseX !== undefined && !this.desktop.locked) {
      const hit = this.mouseMenu({ clientX: (this.desktop.mouseX + 1) / 2 * window.innerWidth, clientY: (1 - this.desktop.mouseY) / 2 * window.innerHeight });
      if (hit) hover = hit.index;
    }
    this.menu.setHover(hover);
  }

  // ---------------------------------------------------------------- fizika és ütközés
  physicsStep(gdt, allowRules) {
    const ball = this.ball;
    const n = clamp(Math.ceil(gdt / (1 / 480)), 1, 16);
    const h = gdt / n;
    let replan = false;
    for (let i = 1; i <= n; i++) {
      const rules = allowRules && this.phase === 'rally';
      const prevZ = ball.pos.z;
      stepBall(ball.pos, ball.vel, h);
      const impact = collideNet(ball.pos, ball.vel, this.net);
      if (impact > 0) {
        if (Math.abs(ball.pos.z) < 0.02 && ball.pos.y > this.net.top) ball.vel.z += (Math.random() - 0.5) * 0.6;
        if (impact > 0.6) {
          this.audio.play('net', ball.pos, clamp(impact / 8, 0.2, 1));
          this.world.hitNet(ball.pos.x, impact);
        }
        ball.spin.multiplyScalar(0.5);
        if (rules && impact > 0.25) replan = true;
      }
      if (rules && this.mode !== 'keepup' && prevZ !== 0 && Math.sign(prevZ) !== Math.sign(ball.pos.z)) {
        this.onCross(prevZ);
        replan = false;
      }
      if (this.xr) this.collidePlayer(i / n);
      if (ball.pos.y <= BALL_R) {
        ball.pos.y = BALL_R;
        if (ball.vel.y < -0.8) {
          this.audio.play('sand', ball.pos, clamp(-ball.vel.y / 8, 0.15, 0.9));
          if (this.fx) this.fx.sand(ball.pos, Math.hypot(ball.vel.x * 0.5, ball.vel.y, ball.vel.z * 0.5));
        }
        const landedNow = ball.vel.y < 0;
        ball.vel.y = -ball.vel.y * 0.22;
        ball.vel.x *= 0.45;
        ball.vel.z *= 0.45;
        ball.spin.multiplyScalar(0.5);
        if (Math.abs(ball.vel.y) < 0.35) ball.vel.y = 0;
        if (allowRules && this.phase === 'rally' && landedNow) { this.onLand(); replan = false; }
        if (this.phase === 'serve' && this.serveStage === 'toss') {
          this.toast.show('ÚJRA!', 'Dobd fel még egyszer', '#ffffff', 1.2);
          this.serveStage = 'float';
          return;
        }
      }
    }
    if (replan && this.phase === 'rally') this.afterBallChange();
    // kis gördülés-súrlódás a homokon
    if (ball.pos.y <= BALL_R + 1e-3) {
      ball.vel.x *= Math.exp(-gdt * 3);
      ball.vel.z *= Math.exp(-gdt * 3);
    }
  }

  collidePlayer(alpha) {
    if (this.contactIgnore > 0) return; // az előző érintés után a labda épp elhagyja a kezet
    const ball = this.ball;
    const reach = this.diff.reach;
    const setPose = this.input.setPose;
    const platform = this.input.platform;
    // feladás: a két kéz egy "kosarat" alkot a fej fölött – egyetlen ütközőként kezeljük
    if (setPose && !(this.serveStage === 'held' && this.phase === 'serve')) {
      const [a, b] = this.input.hands;
      _palm.lerpVectors(a.palmPrev, a.palm, alpha).add(_c.lerpVectors(b.palmPrev, b.palm, alpha)).multiplyScalar(0.5);
      _palm.y += 0.04;
      const r = 0.13 + reach;
      _d.subVectors(ball.pos, _palm);
      const dist = _d.length();
      if (dist < BALL_R + r) {
        _vh.addVectors(a.vel, b.vel).multiplyScalar(0.5);
        this.resolveContact(a.vel.lengthSq() > b.vel.lengthSq() ? a : b, _palm, _d, dist, BALL_R + r, _vh, 'set');
      }
      return;
    }
    for (const hd of this.input.hands) {
      if (!hd.active) continue;
      if (this.serveStage === 'held' && this.phase === 'serve') continue;
      if (hd === this.ignoreHand && this.ignoreTimer > 0) continue;
      _palm.lerpVectors(hd.palmPrev, hd.palm, alpha);
      _elbow.lerpVectors(hd.elbowPrev, hd.elbow, alpha);
      const rPalm = (setPose ? 0.1 : 0.075) + reach;
      const rArm = 0.05 + reach;
      _d.subVectors(ball.pos, _palm);
      let dist = _d.length();
      if (dist < BALL_R + rPalm) {
        this.resolveContact(hd, _palm, _d, dist, BALL_R + rPalm, hd.vel, setPose ? 'set' : platform.active ? 'platform' : 'hand');
        continue;
      }
      _start.copy(_palm);
      closestOnSegment(ball.pos, _start, _elbow, _c);
      _d.subVectors(ball.pos, _c);
      dist = _d.length();
      if (dist < BALL_R + rArm) {
        const s = clamp(_c.distanceTo(_start) / Math.max(1e-3, _elbow.distanceTo(_start)), 0, 1);
        _vh.lerpVectors(hd.vel, hd.elbowVel, s);
        this.resolveContact(hd, _c, _d, dist, BALL_R + rArm, _vh, platform.active ? 'platform' : 'arm');
      }
    }
  }

  resolveContact(hd, point, d, dist, minDist, vHandReal, kind) {
    const ball = this.ball;
    const n = dist > 1e-6 ? d.clone().divideScalar(dist) : new THREE.Vector3(0, 1, 0);
    if (kind === 'platform') {
      const pn = this.input.platform.normal;
      if (n.dot(pn) > -0.3) n.copy(pn);
    }
    ball.pos.copy(point).addScaledVector(n, minDist + 0.001);
    const ts = this.diff.timeScale;
    const vh = vHandReal.clone().divideScalar(ts);
    if (vh.length() > 16) vh.setLength(16);
    vh.multiplyScalar(1.08);
    // a lebegő (adogatásra váró) labda áll
    if (this.phase === 'serve' && this.serveStage === 'float') ball.vel.set(0, 0, 0);
    const vrel = ball.vel.clone().sub(vh);
    const vn = vrel.dot(n);
    if (vn >= 0) return;
    const e = kind === 'set' ? 0.35 : kind === 'hand' ? 0.62 : kind === 'platform' ? 0.72 : 0.55;
    const vt = vrel.clone().addScaledVector(n, -vn);
    const before = ball.vel.clone();
    ball.vel.copy(vh).addScaledVector(vt, 0.75).addScaledVector(n, -e * vn);
    // pörgés az érintő irányú csúszásból
    ball.spin.crossVectors(n, vt).multiplyScalar(-1 / 0.105 * 0.4);
    if (ball.spin.length() > 40) ball.spin.setLength(40);
    const dv = before.distanceTo(ball.vel);
    if (this.phase === 'serve' && this.serveStage === 'float' && dv < 2.5) { ball.vel.set(0, 0, 0); return; }
    if (this.touchCooldown <= 0 && dv > 0.6) {
      this.touchCooldown = 0.2;
      this.contactIgnore = 0.12;
      this.touchFx(dv, hd, n, kind);
      this.onPlayerTouch({ kind, hand: hd });
    }
  }

  touchFx(dv, hd, n = null, kind = 'hand') {
    const name = dv > 10 ? 'spike' : dv > 4.5 ? 'hit' : 'bump';
    this.audio.play(name, this.ball.pos, clamp(dv / 10, 0.35, 1), rand(0.95, 1.08));
    if (hd) {
      this.input.pulse(hd, clamp(dv / 12, 0.25, 1), dv > 8 ? 90 : 50);
      if (this.input.flash) this.input.flash(hd, clamp(dv / 9, 0.35, 1.2));
    }
    if (this.fx) {
      if (n) _n.copy(n); else _n.copy(this.ball.vel).normalize();
      if (kind === 'set') _col.setRGB(1.6, 1.25, 0.3);
      else if (kind === 'platform') _col.setRGB(0.35, 1.6, 0.6);
      else if (dv > 10) _col.setRGB(2.0, 0.7, 0.2);
      else _col.setRGB(0.4, 0.9, 1.6);
      this.fx.impact(this.ball.pos, _n, dv, _col);
    }
  }

  // ---------------------------------------------------------------- szabályok
  onPlayerTouch(info) {
    if (this.phase === 'serve' && (this.serveStage === 'float' || this.serveStage === 'toss')) {
      // adogatás!
      this.phase = 'rally';
      this.servePending = 'player';
      this.touches.player = 1;
      this.lastToucher = 'player';
      this.applyAssist('attack', true, info.kind);
      this.afterBallChange();
      return;
    }
    if (this.phase !== 'rally') return;
    if (this.mode === 'keepup') {
      this.keep.count++;
      this.lastToucher = 'player';
      this.applyAssist('pass', false, info.kind);
      if (this.keep.count % 10 === 0) { this.audio.play('cheer', null, 0.4); this.cheer = true; }
      return;
    }
    if (this.mode === 'match' && this.servePending === 'player') {
      this.endRally('ai', 'KÉTSZERI ÉRINTÉS', 'Adogatás után nem érhetsz újra a labdához');
      return;
    }
    this.touches.player++;
    this.lastToucher = 'player';
    if (this.touches.player > 3) {
      if (this.mode === 'match') this.endRally('ai', 'NÉGY ÉRINTÉS!', 'Legfeljebb 3-szor érhetsz a labdához');
      else this.trainResult(0, 'NÉGY ÉRINTÉS!');
      return;
    }
    this.applyAssist(null, false, info.kind);
    this.afterBallChange();
  }

  /** Ütés-rásegítés: a szándékot felismerve a labdát a jó irányba tereli. */
  applyAssist(forced, serve = false, kind = 'hand') {
    const ball = this.ball;
    const v = ball.vel;
    const p = ball.pos;
    const { w, d } = this.court;
    const diff = this.diff;
    let a = diff.assist;
    const head = this.input.head;
    const pp = this.playerPos();
    // merre menne magától?
    const natural = predictLanding(p, v, this.net);
    const goesOver = natural.landed && natural.pos.z < -0.05 && this.clearsNet(p, v);
    let intent = forced;
    if (!intent) {
      if (this.touches.player >= 3) intent = 'attack';          // harmadik érintés: át kell menni
      else if (goesOver) intent = 'attack';                     // amúgy is átmegy – csak finomítunk
      else if (kind === 'set' || kind === 'platform' || kind === 'arm') intent = 'pass'; // alás/feladás → magadnak
      else if (v.z < -3) intent = 'attack';                     // kézzel előre csapott labda
      else if (v.y > 0.8) intent = 'pass';
      else intent = 'attack';
    }
    let vDes;
    if (intent === 'pass') {
      let tgt;
      if (this.mode === 'keepup') {
        tgt = new THREE.Vector3(pp.x + this.input.fwd.x * 0.25, head.y + 0.05, pp.z + this.input.fwd.z * 0.25);
        a = Math.max(a, 0.45);
      } else {
        // magadnak passzolsz: az érintés helyéhez közel, kicsit a háló felé
        tgt = new THREE.Vector3(
          clamp(p.x * 0.85 + pp.x * 0.15, -w / 2 + 0.3, w / 2 - 0.3),
          head.y + 0.15,
          clamp(p.z - 0.3, 0.45, d - 0.3),
        );
      }
      const apexAdd = { easy: 1.5, normal: 1.25, hard: 1.0 }[this.settings.difficulty];
      const T = flightTimeForApex(p.y, tgt.y, Math.max(p.y, tgt.y) + apexAdd);
      vDes = solveShot(p, tgt, T);
      a = clamp(a + 0.22, 0, 0.92);
      if (kind === 'set') a = Math.max(a, 0.8);           // feladás VR-ban nehéz – erős segítség
      else if (v.y < 0 && kind === 'hand') a = Math.min(a, 0.5); // lefelé csapott labda – kevés segítség
      // vízszintesen erősebben irányítunk (magadnak passzolsz), függőlegesen a te erőd számít
      const aH = Math.max(a, 0.85);
      v.x += (vDes.x - v.x) * aH;
      v.z += (vDes.z - v.z) * aH;
      v.y += (vDes.y - v.y) * a;
    } else {
      // támadás: a labdát a gép térfelére
      const land = natural.landed ? natural : predictLanding(p, v, null);
      const tgt = land.pos.clone();
      const inside = goesOver && Math.abs(tgt.x) < w / 2 - 0.05 && tgt.z > -d + 0.05;
      if (!goesOver) {
        // a megütött irányt megtartva, de a háló túloldalára
        const dir = new THREE.Vector3(v.x, 0, Math.min(v.z, -0.5)).normalize();
        const dist = clamp(Math.hypot(v.x, v.z) * 0.35, 1, d * 0.8);
        tgt.set(p.x + dir.x * dist, BALL_R, Math.min(p.z + dir.z * (dist + p.z), -0.8));
      }
      tgt.x = clamp(tgt.x, -w / 2 + 0.25, w / 2 - 0.25);
      tgt.z = clamp(tgt.z, -d + 0.25, -0.5);
      tgt.y = BALL_R;
      const speed = Math.max(4, v.length());
      let T = clamp(goesOver ? natural.t : p.distanceTo(tgt) / speed + 0.35, 0.5, 2.2);
      if (!goesOver) T = Math.max(T, 1.0); // mentett labda: inkább íves
      vDes = solveOverNet(p, tgt, T, this.net.top, 0.12).v;
      if (inside) a *= 0.3; // ha amúgy is jó, alig nyúlunk bele
      if (kind === 'platform' || kind === 'arm') a += 0.15; // alás pontatlanabb
      if (serve) a = Math.max(a, 0.35);
      if (v.z > 0.5 && !serve && this.touches.player < 3) a *= 0.4; // hátrafelé ütött labda
      a = clamp(a, 0, 0.95);
      v.lerp(vDes, a);
      // "háló mentő": ha így nem menne át, a nehézségtől függő eséllyel átsegítjük (gyenge, íves labda)
      if (!this.clearsNet(p, v) && Math.random() < diff.rescue + (serve ? 0.15 : 0)) v.copy(vDes);
    }
    if (v.length() > 25) v.setLength(25);
  }

  clearsNet(p, v) {
    const h = heightAtNet(p, v);
    if (h === null || h < this.net.top + BALL_R) return false;
    const land = predictLanding(p, v, this.net);
    return land.landed && land.pos.z < -0.05;
  }

  afterBallChange() {
    if (this.phase !== 'rally') return;
    const ball = this.ball;
    const land = predictLanding(ball.pos, ball.vel, this.net);
    // becsapódás jelző a te térfeleden
    if (this.settings.marker && land.landed && land.pos.z > 0 && this.mode !== 'keepup') {
      const { w, d } = this.court;
      const inCourt = Math.abs(land.pos.x) <= w / 2 + 0.02 && land.pos.z <= d + 0.02;
      this.ball.showMarker(land.pos, inCourt);
    } else if (this.settings.marker && this.mode === 'keepup' && land.landed) {
      this.ball.showMarker(land.pos, true);
    } else this.ball.showMarker(null);

    if (this.mode !== 'match') return;
    const headingToAI = ball.pos.z < 0 || (land.landed && land.pos.z < 0) || (land.cross && ball.vel.z < 0);
    if (this.servePending === 'ai' && ball.pos.z < 0) { this.ai.goHome(); return; }
    if (headingToAI && this.touches.ai < 3) {
      this.ai.replan(ball.pos, ball.vel, this.touches.ai + 1, { net: this.net, playerPos: this.playerPos() });
    } else if (ball.pos.z > 0) {
      this.ai.goHome();
    }
  }

  onCross(prevZ) {
    const ball = this.ball;
    const toAI = prevZ > 0;
    const { w } = this.court;
    const sender = toAI ? 'player' : 'ai';
    if (this.mode === 'match' && this.lastToucher === sender) {
      if (Math.abs(ball.pos.x) > w / 2 + BALL_R * 0.5) {
        this.endRally(sender === 'player' ? 'ai' : 'player', 'ANTENNÁN KÍVÜL!', sender === 'player' ? 'A labda az antennán kívül ment át' : 'A gép antennán kívül ütötte');
        return;
      }
      if (ball.pos.y < this.net.bottom) {
        this.endRally(sender === 'player' ? 'ai' : 'player', 'HÁLÓ ALATT!', '');
        return;
      }
    }
    this.touches.player = 0;
    this.touches.ai = 0;
    this.servePending = null;
    if (this.mode === 'match') this.afterBallChange();
  }

  onLand() {
    const p = this.ball.pos;
    const { w, d } = this.court;
    const inside = Math.abs(p.x) <= w / 2 + 0.02 && Math.abs(p.z) <= d + 0.02;
    this.ball.showMarker(null);
    if (this.mode === 'keepup') {
      this.keepupOver();
      return;
    }
    if (this.mode === 'training') {
      if (p.z < 0 && this.lastToucher === 'player') {
        const tp = this.target.position;
        const r = this.targetR;
        const dist = Math.hypot(p.x - tp.x, p.z - tp.z);
        if (dist <= r) this.trainResult(dist < r * 0.35 ? 50 : 30, dist < r * 0.35 ? 'TELITALÁLAT!' : 'CÉLBA TALÁLT!');
        else if (inside) this.trainResult(10, 'JÓ ÜTÉS!');
        else this.trainResult(0, 'KINT');
      } else this.trainResult(0, p.z > 0 ? 'ELMENT...' : 'KINT');
      return;
    }
    if (p.z >= 0) {
      if (inside) this.endRally('ai', 'PONT A GÉPNEK', 'A labda a te térfeleden ért földet');
      else if (this.lastToucher === 'ai') this.endRally('player', 'KINT!', 'A gép kiütötte – a tiéd a pont');
      else this.endRally('ai', 'KINT!', 'Kiütötted a labdát');
    } else if (inside) {
      const ace = this.lastToucher === 'player' && this.touches.ai === 0 && this.servedThisRally === 'player' && !this.hadAiTouch;
      this.endRally('player', ace ? 'ÁSZ!' : 'PONT!', ace ? 'Közvetlen pont adogatásból' : 'A labda leért a gép térfelén');
    } else if (this.lastToucher === 'player') this.endRally('ai', 'KINT!', 'Kiütötted a labdát');
    else this.endRally('player', 'KINT!', 'A gép kiütötte – a tiéd a pont');
  }

  endRally(winner, title, sub) {
    if (this.phase !== 'rally') return;
    this.phase = 'point';
    this.pointTimer = 2.4;
    this.ai.goHome();
    this.ball.showMarker(null);
    this.score[winner]++;
    this.server = winner;
    const good = winner === 'player';
    this.toast.show(title, sub, good ? '#7dffa2' : '#ff8a7a', 2.2);
    this.audio.play('whistle', null, 0.45);
    if (good) {
      this.audio.play('cheer', null, 0.7);
      this.cheer = true;
      this.burstConfetti(new THREE.Vector3(this.input.head.x, this.input.head.y + 1.2, this.input.head.z - 1.5));
      if (this.fx && this.world.timeMode === 'night') this.fx.fireworks(2, 0.6);
    } else this.audio.play('groan', null, 0.5);
    this.ai.celebrate(!good);
    this.checkSet();
  }

  checkSet() {
    const s = this.score;
    const target = this.settings.points;
    const lead = Math.abs(s.player - s.ai);
    if ((s.player >= target || s.ai >= target) && lead >= 2) {
      const w = s.player > s.ai ? 'player' : 'ai';
      this.sets[w]++;
      const need = this.settings.sets === 1 ? 1 : 2;
      if (this.sets[w] >= need) {
        this.matchOver = w;
      } else {
        this.setBreak = true;
      }
    }
  }

  // ---------------------------------------------------------------- edzés
  launchMachineBall() {
    const { d } = this.court;
    const mouth = new THREE.Vector3(0, 1.15, -d + 0.4);
    this.ball.pos.copy(mouth);
    this.ball.resetTrail();
    const tgt = this.ai.pickTarget(this.playerPos(), 0.9);
    const T = rand(this.diff.lobTime[0], this.diff.lobTime[1]) * 1.05;
    this.ball.vel.copy(solveOverNet(mouth, tgt, T, this.net.top, 0.3).v);
    this.ball.spin.set(rand(-5, 5), 0, rand(-5, 5));
    this.lastToucher = 'machine';
    this.touches.player = 0;
    this.phase = 'rally';
    this.audio.play('hit', mouth, 0.6, 0.7);
    // új célpont
    const { w } = this.court;
    this.targetR = { easy: 0.55, normal: 0.42, hard: 0.32 }[this.settings.difficulty];
    this.target.position.set(rand(-w / 2 + this.targetR + 0.1, w / 2 - this.targetR - 0.1), 0.011, -rand(Math.max(0.6, this.targetR + 0.4), d - this.targetR - 0.15));
    this.target.scale.set(this.targetR, 1, this.targetR);
    this.target.visible = true;
    this.afterBallChange();
  }

  trainResult(points, title) {
    if (this.phase !== 'rally') return;
    this.train.score += points;
    this.train.streak = points > 0 ? this.train.streak + 1 : 0;
    this.phase = 'point';
    this.pointTimer = 1.4;
    this.toast.show(title, points ? `+${points} pont` : '', points ? '#7dffa2' : '#ff8a7a', 1.3);
    if (points >= 30) {
      this.audio.play('cheer', null, 0.6);
      this.cheer = true;
      this.burstConfetti(new THREE.Vector3(this.target.position.x, 0.5, this.target.position.z));
    }
  }

  // ---------------------------------------------------------------- vége
  keepupOver() {
    this.phase = 'over';
    const c = this.keep.count;
    const rec = c > this.best.keepup;
    if (rec) { this.best.keepup = c; saveBest(this.best); }
    this.audio.play(c >= 10 ? 'cheer' : 'groan', null, 0.5);
    if (rec && c >= 5) this.burstConfetti(new THREE.Vector3(this.input.head.x, this.input.head.y + 1.2, this.input.head.z - 1.3), 320);
    this.showResult(rec ? 'ÚJ REKORD!' : 'Leesett!', `${c} érintés · rekord: ${this.best.keepup}`);
  }

  showResult(title, subtitle) {
    this.openPage({
      id: 'result',
      title,
      subtitle,
      items: [
        { label: 'Újra', primary: true, action: () => this.restartMode() },
        { label: 'Főmenü', action: () => this.showMain() },
      ],
    });
  }

  // ---------------------------------------------------------------- frame
  update(dt) {
    this.time += dt;
    const gdt = dt * this.diff.timeScale;
    this.touchCooldown -= dt;
    this.contactIgnore = (this.contactIgnore || 0) - dt;
    this.ignoreTimer = (this.ignoreTimer || 0) - dt;
    this.updateMenu(dt);

    switch (this.phase) {
      case 'menu': this.updateMenuDemo(gdt); break;
      case 'serve': this.updateServe(gdt); break;
      case 'rally': {
        this.rallyTime += gdt;
        this.physicsStep(gdt, true);
        this.updateAIHit(gdt);
        this.retryAI(dt);
        // beragadt labda (pl. nem mozdul) → újrajátszás
        this.stuckTime = this.ball.vel.lengthSq() < 0.01 ? (this.stuckTime || 0) + dt : 0;
        if ((this.stuckTime > 3 || this.rallyTime > 240) && this.phase === 'rally') {
          this.stuckTime = 0;
          if (this.mode === 'match') { this.phase = 'point'; this.pointTimer = 1; this.toast.show('ÚJRAJÁTSZÁS', '', '#ffffff', 1.2); }
          else if (this.mode === 'training') this.trainResult(0, 'ÚJRA');
          else this.keepupOver();
        }
        break;
      }
      case 'point': {
        this.physicsStep(gdt, false);
        this.pointTimer -= dt;
        if (this.pointTimer <= 0) this.nextAfterPoint();
        break;
      }
      case 'over':
        this.physicsStep(gdt, false);
        break;
      default: break;
    }
    if (this.phase !== 'paused') this.ai.update(gdt, this.ball.pos);
    // biztonsági háló: ha valahogy kiesik a labda
    if (this.ball.pos.y < -2 || this.ball.pos.length() > 80) {
      this.ball.pos.set(0, 1, 0.5);
      this.ball.vel.set(0, 0, 0);
      if (this.phase === 'rally') this.onLand();
    }
    this.ball.updateVisual(this.phase === 'paused' ? 0 : gdt, this.time);
    this.toast.update(dt);
    this.scoreboard.update(dt);
    this.world.update(dt, this.cheer);
    this.cheer = false;
    this.updateScoreboard();
  }

  updateMenuDemo(gdt) {
    // a gép dekázik, amíg a menüben vagy
    const ai = this.ai;
    const b = this.ball;
    if (b.pos.z > -0.3 || b.pos.y < 0.2) {
      b.pos.set(ai.pos.x, 1.6, ai.pos.y + 0.38);
      b.vel.set(0, 0, 0);
    }
    stepBall(b.pos, b.vel, gdt);
    if (b.pos.y < 1.0 && b.vel.y < 0) {
      const tgt = new THREE.Vector3(ai.home.x + rand(-0.3, 0.3), 1.0, ai.home.y + 0.38 + rand(-0.2, 0.2));
      b.vel.copy(solveShot(b.pos, tgt, flightTimeForApex(b.pos.y, 1.0, 2.6 + Math.random() * 0.6)));
      b.spin.set(rand(-4, 4), 0, rand(-4, 4));
      ai.pose = 'bump';
      ai.poseTimer = 0.35;
      this.audio.play('bump', b.pos, 0.25);
    }
    ai.target.set(b.pos.x, b.pos.z - 0.38);
  }

  updateServe(gdt) {
    if (this.serveStage === 'ai') {
      const r = this.ai.updateServe(gdt, this.ball, this.net, this.playerPos());
      if (r === 'toss') stepBall(this.ball.pos, this.ball.vel, gdt);
      else if (r && r.hit) {
        this.ball.vel.copy(r.hit);
        this.ball.spin.set(rand(-10, 10), 0, rand(-4, 4));
        this.audio.play('hit', this.ball.pos, 0.8);
        this.phase = 'rally';
        this.servePending = 'ai';
        this.servedThisRally = 'ai';
        this.touches.ai = 1;
        this.lastToucher = 'ai';
        this.rallyTime = 0;
        this.afterBallChange();
      }
      return;
    }
    this.servedThisRally = 'player';
    const hint = this.xr
      ? 'ADOGATÁS: fogd meg (grip), dobd fel és üsd át!\nVagy ravasz = automatikus feldobás'
      : 'ADOGATÁS: E = feldobás, majd bal klikk = ütés';
    this.hint = hint;
    if (this.serveStage === 'float') {
      const fp = this.floatPoint(new THREE.Vector3());
      this.ball.pos.lerp(fp, Math.min(1, gdt * 6));
      this.ball.vel.set(0, 0, 0);
      this.ball.pos.y += Math.sin(this.time * 3) * 0.0015;
      if (this.xr) this.collidePlayer(1);
    } else if (this.serveStage === 'held' && this.heldBy) {
      this.ball.pos.copy(this.heldBy.palm).add(new THREE.Vector3(0, 0.12, 0));
      this.ball.vel.set(0, 0, 0);
    } else if (this.serveStage === 'toss') {
      this.physicsStep(gdt, false);
    }
  }

  /** Ha a gép nem érte volna el a labdát, menet közben újratervez (hátha mégis odaér). */
  retryAI(dt) {
    if (this.mode !== 'match' || this.phase !== 'rally') return;
    const plan = this.ai.plan;
    if (!plan || !plan.miss || this.servePending === 'ai' || this.touches.ai >= 3) return;
    this.aiRetryTimer = (this.aiRetryTimer || 0) - dt;
    if (this.aiRetryTimer > 0) return;
    this.aiRetryTimer = 0.12;
    const b = this.ball;
    if (b.pos.z > 0 && b.vel.z >= 0) return;
    this.ai.replan(b.pos, b.vel, this.touches.ai + 1, { net: this.net, playerPos: this.playerPos(), retry: true });
  }

  updateAIHit(gdt) {
    if (this.mode !== 'match' || this.phase !== 'rally') return;
    const plan = this.ai.plan;
    if (!plan || plan.leave || plan.miss) return;
    if (plan.elapsed < plan.t - gdt * 0.5) return;
    const standErr = this.ai.pos.distanceTo(plan.stand);
    const ballErr = this.ball.pos.distanceTo(plan.contact);
    if (standErr < 0.45 && ballErr < 0.6 && this.ball.pos.z < 0) {
      const { v, kind } = this.ai.computeHit(this.ball.pos, this.net, this.playerPos());
      const dv = v.distanceTo(this.ball.vel);
      this.ball.vel.copy(v);
      this.ball.spin.set(rand(-8, 8), rand(-2, 2), rand(-8, 8));
      this.audio.play(kind === 'spike' ? 'spike' : dv > 5 ? 'hit' : 'bump', this.ball.pos, clamp(dv / 10, 0.4, 1));
      if (this.fx) {
        _col.setRGB(kind === 'spike' ? 2.0 : 1.7, kind === 'spike' ? 0.55 : 0.5, kind === 'spike' ? 0.2 : 0.45);
        this.fx.impact(this.ball.pos, _n.copy(v).normalize(), dv, _col);
      }
      this.ai.pose = kind === 'spike' ? 'spike' : plan.kind;
      this.ai.poseTimer = 0.3;
      this.ai.plan = null;
      this.touches.ai++;
      this.lastToucher = 'ai';
      this.hadAiTouch = true;
      this.afterBallChange();
    } else {
      this.ai.plan = { miss: true };
    }
  }

  nextAfterPoint() {
    if (this.mode === 'training') {
      if (this.train.left <= 0) {
        const rec = this.train.score > this.best.training;
        if (rec) { this.best.training = this.train.score; saveBest(this.best); }
        this.phase = 'over';
        this.target.visible = false;
        this.showResult(rec ? 'ÚJ REKORD!' : 'Edzés vége', `${this.train.score} pont · rekord: ${this.best.training}`);
        return;
      }
      this.train.left--;
      this.launchMachineBall();
      return;
    }
    if (this.mode !== 'match') return;
    if (this.matchOver) {
      const w = this.matchOver;
      this.matchOver = null;
      this.phase = 'over';
      if (w === 'player') {
        this.best.wins++;
        saveBest(this.best);
        this.audio.play('cheer', null, 1);
        this.cheer = true;
        if (this.fx) { this.fx.fireworks(10, 1.2); this.burstConfetti(new THREE.Vector3(this.input.head.x, this.input.head.y + 1.5, this.input.head.z - 1.2), 420); }
      }
      this.showResult(w === 'player' ? 'GYŐZTÉL!' : 'Vereség', `Szettek ${this.sets.player} : ${this.sets.ai} · utolsó szett ${this.score.player} : ${this.score.ai}`);
      return;
    }
    if (this.setBreak) {
      this.setBreak = false;
      this.toast.show('SZETT VÉGE', `${this.score.player} : ${this.score.ai}`, '#ffd25a', 2.2);
      if (this.fx && this.score.player > this.score.ai) this.fx.fireworks(5, 0.9);
      this.score = { player: 0, ai: 0 };
    }
    this.setupServe();
  }

  updateScoreboard() {
    let st;
    if (this.mode === 'match') {
      st = { kind: 'match', p: this.score.player, a: this.score.ai, ps: this.sets.player, as: this.sets.ai, target: this.settings.points, server: this.server };
      if (this.phase === 'serve' && this.server === 'player') st.hint = this.hint;
      else if (this.phase === 'rally') st.hint = `Érintések: ${this.touches.player}/3`;
    } else if (this.mode === 'training') {
      st = { kind: 'other', title: 'EDZÉS', big: `${this.train.score} pont`, small: `Hátralévő labda: ${this.train.left} · rekord: ${this.best.training}` };
      if (this.phase === 'rally') st.hint = `Érintések: ${this.touches.player}/3 – célozd a piros kört!`;
    } else if (this.mode === 'keepup') {
      st = { kind: 'other', title: 'DEKÁZÁS', big: String(this.keep.count), small: `Rekord: ${this.best.keepup}` };
    } else {
      st = { kind: 'other', title: 'VR RÖPLABDA', big: 'Strand Kupa', small: 'Válassz játékmódot a menüben', hint: this.xr ? 'Mozogj a valóságban – ez itt a te pályád!' : '' };
    }
    this.scoreboard.set(st);
  }

  // ---------------------------------------------------------------- XR
  onXRStart(session) {
    this.xr = true;
    this.anchorLocal = null;
    // a ‘bounded-floor’ (őrkeret) méretéből automatikus pályaméret
    session.requestReferenceSpace('bounded-floor').then((space) => {
      const pts = space.boundsGeometry;
      if (!pts || pts.length < 3) return;
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (const p of pts) { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z); }
      const side = clamp(Math.min(maxX - minX, maxZ - minZ) - 0.3, 1.8, 9);
      this.playArea = { w: side, d: side };
      this.boundedSpace = space;
      this.boundsCenter = new THREE.Vector3((minX + maxX) / 2, 0, (minZ + maxZ) / 2);
      if (this.phase === 'menu') { this.applyCourt(); this.pendingAnchor = true; }
    }).catch(() => { /* nem támogatott */ });
    this.pendingRecenter = 0.4;
    this.showMain();
  }

  /** Bounded-floor középpont átszámítása a használt referencia térbe. */
  computeAnchor() {
    const frame = this.renderer.xr.getFrame();
    const ref = this.renderer.xr.getReferenceSpace();
    if (!frame || !ref || !this.boundedSpace) return;
    const pose = frame.getPose(this.boundedSpace, ref);
    if (!pose) return;
    const m = new THREE.Matrix4().fromArray(pose.transform.matrix);
    this.anchorLocal = this.boundsCenter.clone().applyMatrix4(m);
  }

  onXREnd() {
    this.xr = false;
    this.camera.position.set(0, 1.65, 0);
    this.camera.quaternion.identity();
    this.rig.rotation.set(0, 0, 0);
    this.recenter(false);
    this.input.setLaser(false);
    this.showMain();
  }

  xrFrame(dt) {
    if (this.pendingAnchor && this.boundedSpace) { this.computeAnchor(); this.pendingAnchor = false; if (this.anchorLocal) this.pendingRecenter = 0.05; }
    if (this.pendingRecenter > 0) {
      this.pendingRecenter -= dt;
      if (this.pendingRecenter <= 0) {
        this.recenter(false);
        if (this.menu.visible) this.placeMenu();
      }
    }
  }
}
