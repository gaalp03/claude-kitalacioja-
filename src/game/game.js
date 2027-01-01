import { TrackMarks } from './track-marks.js';
import { listen, later, endSession } from '../core/session.js';
import { disposeTree } from '../world/dispose.js';
// The game: owns the renderer, the world, the machines, the jobs and the main loop.
import * as THREE from 'three';
import { Haptics } from '../core/haptics.js';
import { Input, deviceInUse } from '../core/input.js';
import { CameraRig } from '../core/camera.js';
import { AudioSystem } from '../core/audio.js';
import { Sdk } from '../core/sdk.js';
import { SaveSystem } from '../core/save.js';
import { Post } from '../core/post.js';
import { HqShow, hqItem } from './hq-show.js';
import { houseItem } from './extra-show.js';
import { houseColor } from './house-colors.js';
import { Uploads } from '../core/uploads.js';
import { FOLIAGE_TIME } from '../world/foliage.js';
import { GrassField } from '../world/grass.js';
import { lotHalf, segDist } from '../world/world.js';
import { applyGrime, paintMachine, setCabGlass } from '../vehicles/grime.js';
import { fitGear, hideGear, paintGear } from '../vehicles/rank-gear.js';
import { Cockpit } from '../core/cockpit.js';
import { World } from '../world/world.js';
import { showOutside } from '../world/geo.js';
import { LooseStores } from '../world/loose.js';
import { Sky } from '../world/sky.js';
import { initMaterials, setHouseColors, setSurfaceDetail, withoutSurfaceDetail } from '../world/materials.js';
import { lookFor } from '../world/looks.js';
import { Birds } from '../world/birds.js';
import { FindShow } from './finds.js';
import { nextValley } from '../ui/valley-card.js';
import { paintNextSurface } from '../world/textures.js';
import { StepDown } from '../core/step-down.js';
import { Player } from './player.js';
import { DirtSystem } from './dirt.js';
import { Jobs, drumReady } from './jobs.js';
import { digStand, nextStand, soilInReach, truckStand } from './parking.js';
import { Tutorial } from './tutorial.js';
import { Meta } from './meta.js';
import { takePhoto } from './photo.js';
import { Guide } from './guide.js';
import { pickQuality, presets, SAVER_SCALE } from '../core/gpu.js';
import { DeliveryTruck, ASIDE } from './delivery.js';
import { Traffic } from './traffic.js';
import { Crew } from './workers.js';
import { Excavator } from '../vehicles/excavator.js';
import { DumpTruck } from '../vehicles/truck.js';
import { Mixer } from '../vehicles/mixer.js';
import { Crane } from '../vehicles/crane.js';
import { Hud } from '../ui/hud.js';
import { Menus, UPGRADES, PAINTS, levelLocked } from '../ui/menus.js';
import { TouchControls } from '../ui/touch.js';
import { WorldMap } from '../ui/world-map.js';
import { Nav } from './nav.js';
import { Radio } from './radio.js';
import { pad } from '../ui/glyphs.js';
import * as L from '../world/layout.js';
import { HQ_STEPS } from '../world/headquarters.js';
import { t, tk, setLang, pickLang } from '../core/i18n.js';
import { formatMoney } from '../core/util.js';

// machines long enough to flatten grass at both ends: [half length, radius]
const FLATTEN_LONG = { truck: [2.3, 1.8], mixer: [2.3, 1.8], crane: [2.9, 1.9], delivery: [2.6, 1.8] };
const byD2 = (a, b) => a.d2 - b.d2;
const KIT_SPARKS = [[0.6, 2.4, 0.9], [2.4, 1.7, 0.4]]; // green like the money, and gold
const FIRST_MINUTE_S = 60; // of a new career: no technical messages
const DEFAULT_SETTINGS = { master: 0.85, sfx: 1, music: 0.45, radio: 0.6, station: 'brass', radioOn: false, quality: 'high', scheme: 'assist', hints: true, vibration: true, follow: true, lang: 'auto' };

function bootProgress(p, msg) {
  const f = document.getElementById('boot-fill');
  if (f) f.style.width = Math.round(p * 100) + '%';
  const m = document.getElementById('boot-msg');
  if (m && msg) m.textContent = msg;
}
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));

// Shown instead of the game when the browser can't draw 3D.
function noWebGL() {
  const m = document.getElementById('boot-msg');
  const bar = document.querySelector('.boot-bar');
  if (bar) bar.style.display = 'none';
  if (m) {
    m.style.maxWidth = '420px';
    m.style.textAlign = 'center';
    m.style.lineHeight = '1.5';
    m.textContent = t('Hardhat Valley needs 3D graphics (WebGL), which this browser has switched off. Turn on hardware acceleration in your browser settings, or try another browser.');
  }
  window.__noWebGL = true;
}

export class Game {
  constructor(container) {
    this.container = container;
    this.vehicles = [];
    this.active = null; // machine being driven, or null when on foot
    this.time = 0;
    this.playTime = 0;
    this.paused = false;
    this.debug = /[?&]dev=1/.test(location.search);
    this.settings = { ...DEFAULT_SETTINGS };
    this.upgrades = {};
    this.newKit = {}; // machine type -> upgrades bought since the player last sat in it
    this.paint = 'yellow';
    this.ownedPaints = ['yellow'];
    this.fps = 60;
    this.qualityNews = false; // the watchdog lowered the preset, and the player has not heard of it yet
    this.stepping = null; // a lower preset whose shaders are being prepared, see stepDown()
    this.resetFps();
  }

  async boot() {
    this.sdk = new Sdk();
    setLang(pickLang(navigator.language));
    bootProgress(0.05, t('Connecting…'));
    const connected = this.sdk.init().then(() => this.sdk.loadingStart());
    // loadingStop() must reach the platform whatever happens below (it is sent only once)
    try {
      // Only deterministic ground work can run before cloud settings and device info arrive.
      this.prepareGround();
      await connected;
      await this.bootGame();
    } finally {
      await connected;
      this.sdk.loadingStop();
    }
  }

  prepareGround() {
    this.world = new World();
    this.world.prepareGround();
  }

  async bootGame() {
    this.save = new SaveSystem(this);
    const savedSettings = this.save.loadSettings();
    if (savedSettings) Object.assign(this.settings, savedSettings);
    // language: the player's choice, else the platform's locale, else the browser's
    const urlLang = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1];
    setLang(pickLang(urlLang, this.settings.lang, this.sdk.locale(), navigator.language));
    // device: trust the platform's device detection, fall back to media queries
    const dt = this.sdk.deviceType();
    this.touch = dt ? dt !== 'desktop' : window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(hover: hover)').matches;
    if (/[?&]touch=1/.test(location.search)) this.touch = true;

    bootProgress(0.12, t('Pouring the foundations…'));
    await nextFrame();
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !this.touch, powerPreference: 'high-performance', stencil: false });
    } catch (e) {
      noWebGL();
      throw e;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.container.appendChild(renderer.domElement);
    this.renderer = renderer;
    // first run: pick the preset from the GPU (a ?q=low|medium|high link overrides, for testing)
    if (!savedSettings && !this.debug) this.settings.quality = pickQuality(renderer, { mobile: this.touch });
    const qp = /[?&]q=(low|medium|high)/.exec(location.search);
    if (!Object.hasOwn(presets, this.settings.quality)) this.settings.quality = pickQuality(renderer, { mobile: this.touch });
    this.preferredQuality = this.settings.quality;
    if (qp) this.settings.quality = qp[1];
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.22, 1800);
    this.input = new Input(renderer.domElement);
    if (this.touch) this.input.startWith('touch');
    this.haptics = new Haptics(this);
    this.input.onPadChange = () => {
      if (this.input.lastDevice === 'gamepad') this.haptics.stop();
      this.menus?.refreshVibration();
    };
    this.scene.add(this.camera); // the cab dashboard hangs off the camera
    this.cockpit = new Cockpit(this.camera);
    this.audio = new AudioSystem();
    this.audio.settings.master = this.settings.master;
    this.audio.settings.sfx = this.settings.sfx;
    this.audio.settings.music = this.settings.music;
    this.radio = new Radio(this);
    this.audio.sdkMuted = this.sdk.muteAudio;
    this.sdk.onSettings((s) => {
      this.audio.sdkMuted = !!(s && s.muteAudio);
      this.audio.applyVolumes();
    });
    initMaterials(presets[this.settings.quality].detail);
    this.sky = new Sky(this.scene);
    this.post = new Post(renderer);
    bootProgress(0.25, t('Shaping the valley…'));
    await nextFrame();
    const data = this.save.load();
    this.world.street = L.savedStreet(data); // signs and plots are made for its houses
    this.scene.add(this.world.group);
    this.world.build(renderer);
    bootProgress(0.6, t('Parking the machines…'));
    await nextFrame();
    this.dirt = new DirtSystem(this);
    this.rig = new CameraRig(this.camera, this.world.terrain);
    this.player = new Player(this);
    this.excavator = new Excavator(this);
    this.trackMarks = new TrackMarks(this.scene, this.world.terrain);
    this.truck = new DumpTruck(this);
    this.mixer = new Mixer(this);
    this.crane = new Crane(this);
    this.vehicles.push(this.excavator, this.truck, this.mixer, this.crane);
    this.delivery = new DeliveryTruck(this);
    for (const v of [...this.vehicles, this.delivery]) applyGrime(v.root, this.world.tex.macro, v.mud, v.type === 'crane' ? { lo: 0.4, hi: 2.2 } : {});
    this.delivery.makeTail(); // now, not in the middle of a build
    const S = L.SPAWNS;
    this.excavator.place(S.excavator.x, S.excavator.z, S.excavator.yaw);
    this.truck.place(S.truck.x, S.truck.z, S.truck.yaw);
    this.mixer.place(S.mixer.x, S.mixer.z, S.mixer.yaw);
    this.crane.place(S.crane.x, S.crane.z, S.crane.yaw);
    this.player.setPosition(S.player.x, S.player.z, S.player.yaw);
    this.rig.setOrbitBehind(S.player.yaw, 7.5);
    bootProgress(0.8, t('Reading the plans…'));
    await nextFrame();
    this.jobs = new Jobs(this);
    this.rig.workshopRoof = this.world.workshopRoof;
    this.rig.buildings = [this.world.hq.building, ...this.world.houses, ...this.jobs.plots.map((p) => p.building)];
    this.traffic = new Traffic(this);
    this.tutorial = new Tutorial(this);
    this.meta = new Meta(this);
    this.guide = new Guide(this);
    this.crew = new Crew(this);
    this.loose = new LooseStores(this);
    // restore progress
    if (data) this.restore(data);
    if (this.meta.hq) this.world.hq.set(this.meta.hq);
    if (!data || this.jobs.plots.every((p) => p.state === 'locked')) this.jobs.start();
    this.jobs.potholes.prepare();
    this.jobs.potholes.update(0);
    this.jobs.gravel.prepare();
    this.jobs.gravel.update(0);
    this.bringMachines(); // the page was closed before the result card opened
    this.finds = new FindShow(this);
    if (this.jobs.plot) this.finds.prepare(this.jobs.findIn(this.jobs.plot));
    this.uploads = new Uploads(this.scene); // from here on: what was restored is drawn behind the loading screen
    this.birds = new Birds(this);
    this.applyLook();
    this.meta.start(!data);
    this.applyUpgrades();
    this.truck.updateSuspension(this.truck.load()); // snap before the first frame with restored capacity
    this.applyRank();
    this.applyPaint(this.paint);
    // grass blades (built after the restore so they see the saved ground)
    this.grass = new GrassField(this.world, this.scene);
    this.grass.setHoles(L.PLOTS.map((p) => {
      const lh = lotHalf(p);
      return { x0: p.x - lh.hx - 0.5, z0: p.z - lh.hz - 0.5, x1: p.x + lh.hx + 0.5, z1: p.z + lh.hz + 0.5 };
    }));
    // UI
    this.nav = new Nav(this);
    this.map = new WorldMap(this);
    this.hud = new Hud(this);
    this.menus = new Menus(this);
    this.hqShow = new HqShow(this);
    this.touchUi = new TouchControls(this);
    this.touchUi.show(this.touch);
    this.applyQuality(this.settings.quality);
    this.excavator.controlScheme = ['pro', 'assist'].includes(this.settings.scheme) ? this.settings.scheme : 'simple';
    if (this.settings.scheme !== 'assist') this.settings.byHand = this.settings.scheme;
    this.crane.controlScheme = this.settings.byHand === 'pro' ? 'pro' : 'simple';
    this.bindContextEvents();
    this.bindGlobalEvents();
    this.onResize();
    bootProgress(1, t('Ready!'));
    // compile the shaders in parallel where the browser can (keeps the loading screen alive), paint
    // the surface textures meanwhile, then one render to warm up the rest before showing
    let compiled = null;
    try {
      this.camera.layers.enable(1);
      compiled = this.post.compileAsync(this.scene, this.camera).catch(() => {});
    } catch (_) { /* fall back to compiling on first use */ }
    this.camera.layers.disable(1);
    while (paintNextSurface()) await new Promise((r) => later(r, 0));
    await Promise.race([compiled, new Promise((r) => later(r, 6000))]);
    if (this.disposed) return;
    if (!this.contextLost) this.warmUp();
    this.last = performance.now();
    this.renderer.setAnimationLoop((t) => this.frame(t));
    this.ready = true;
    const boot = document.getElementById('boot');
    if (boot) boot.classList.add('hide');
    this.sdk.loadingStop();
    this.updatePause();
    // inside the portal's frame the keys go to the page around it until the game has the focus
    window.focus();
    // a new pit (the first one of a valley, or after a handover) starts in the excavator's seat, arm
    // ready; a running one goes on where the player left it
    if (this.jobs.upNext) this.startDigging();
    else this.resumeSeat(this.restoredSeat);
    if (data) this.greet();
  }

  // What a loaded save opens with: the banner, and for returning players the streak bonus and the rent
  // that came in while they were away.
  greet() {
    if (this.jobs.cycle && this.jobs.plots.every((p) => p.state !== 'done') && this.jobs.current === 0) this.hud.banner(t('A new valley'), t(this.look.title) + ' · ' + t('Contracts pay {p}% now. Your machines and upgrades came along.', { p: Math.round(this.jobs.payMultiplier() * 100) }), 5);
    else this.hud.banner(this.sdk.username() ? t('Welcome back, {name}', { name: this.sdk.username() }) : t('Welcome back'), this.jobs.objectives().title, 3.5);
    this.scheduleWelcome();
  }

  // One frame behind the loading screen. What first shows later on (lit windows and confetti at a
  // handover, the arrow and the beam to a far destination) is drawn along with it: the driver finishes a shader on its
  // first draw, which would stall the party. (The birds are in every frame, so in this one too.)
  // The same goes for the ranks' equipment, which nobody wears at first.
  warmUp() {
    const hide = this.reveal();
    this.post.render(this.scene, this.camera, 0, this.sky.sunDir);
    hide();
  }

  // Show what play still hides, for a warm-up. Returns the way back.
  reveal() {
    const pane = this.world.litPane, find = this.finds.mesh, { paper } = this.dirt, { arrow, beam } = this.guide, holes = this.jobs.potholes.art.mesh, dug = holes.visible, gravel = this.jobs.gravel.art.mesh, laid = gravel.visible;
    const seen = [find, pane, paper, arrow, beam].map((o) => o.visible), { count: papers } = paper;
    const [gear] = this.excavator.rankGear, geared = gear.visible, { count } = gear.geometry.drawRange;
    gear.visible = true;
    gear.frustumCulled = false;
    gear.geometry.setDrawRange(0, Infinity);
    find.visible = pane.visible = paper.visible = arrow.visible = beam.visible = holes.visible = gravel.visible = true;
    holes.frustumCulled = gravel.frustumCulled = false;
    paper.count = Math.max(1, papers);
    return () => {
      [find, pane, paper, arrow, beam].forEach((o, i) => { o.visible = seen[i]; });
      paper.count = papers;
      holes.visible = dug;
      gravel.visible = laid;
      holes.frustumCulled = gravel.frustumCulled = true;
      gear.visible = geared;
      gear.frustumCulled = true;
      gear.geometry.setDrawRange(0, count);
    };
  }

  scheduleWelcome() {
    if (!this.meta.wantsWelcome()) return;
    // a key tapped on the loading screen is not playing yet; one still held drives off right away
    this.input.hasPlayed = this.input.keys.size > 0;
    later(() => {
      if (this.paused || this.menus.open || this.menus.dailySeen || !this.meta.wantsWelcome()) return;
      if (!this.input.hasPlayed) this.menus.openDaily(true);
      // already back at work: say what is there and leave it in the calendar
      else this.hud?.toast(t('{v} is waiting for you', { v: formatMoney(this.meta.waiting()) }), t('Collect it from the calendar whenever you like.'), 'money', 4);
    }, 1200);
  }

  bindContextEvents() {
    const canvas = this.renderer.domElement;
    const ui = document.getElementById('ui');
    listen(canvas, 'webglcontextlost', (event) => {
      event.preventDefault();
      if (this.contextLost) return;
      this.contextLost = true;
      ui.inert = true;
      // Release old handles before Three installs a fresh WebGL context.
      // Every shader will be new then: a step down that was being prepared needs no more preparing.
      if (this.stepping) this.lowerTo(this.stepping.to);
      this.post.releaseTargets();
      this.sky.envTarget.dispose();
      const shadow = this.sky.sun.shadow;
      shadow.map?.dispose();
      shadow.map = null;
      this.audio.suspend();
      this.updatePause();
    });
    // Three registers its restore handler first. Rebuild GPU-only data after it
    // has recreated the renderer state, keeping the live world and camera.
    listen(canvas, 'webglcontextrestored', () => {
      if (!this.contextLost) return;
      this.sky.refreshEnvironment(this.scene, this.renderer);
      this.renderer.shadowMap.needsUpdate = true;
      this.contextLost = false;
      this.onResize();
      this.last = performance.now();
      this.input.reset();
      ui.inert = false;
      if (!this.inactive && !this.adPaused) this.audio.resume();
      this.updatePause();
    });
  }

  bindGlobalEvents() {
    listen(window, 'resize', () => this.onResize());
    const unlock = () => this.audio.unlock();
    listen(window, 'pointerdown', unlock);
    listen(window, 'keydown', unlock);
    listen(document, 'touchend', unlock);
    const updateFocus = () => {
      const inactive = document.hidden || this.blurred;
      if (!!inactive === !!this.inactive) return;
      this.inactive = !!inactive;
      if (inactive) {
        this.audio.suspend();
        if (!this.menus.open && !this.sdk.adRunning) this.menus.openPause();
      } else if (!this.contextLost && !this.adPaused) this.audio.resume();
      this.updatePause();
    };
    listen(window, 'blur', () => { this.blurred = true; updateFocus(); });
    listen(window, 'focus', () => { this.blurred = false; updateFocus(); });
    listen(document, 'visibilitychange', () => {
      updateFocus();
      if (document.hidden) this.save.write();
    });
    if (document.hidden) updateFocus();
    listen(window, 'pagehide', (event) => {
      this.haptics?.stop();
      try { this.save.write(); }
      finally { if (!event.persisted) this.dispose(); }
    });
  }

  // device pixels, capped by a pixel budget so big Retina / 4K screens stay smooth
  pixelRatio(q = this.stepping?.to ?? this.settings.quality) {
    const dpr = window.devicePixelRatio || 1;
    const { cap, pixels, scale } = presets[q];
    const area = Math.max(1, window.innerWidth * window.innerHeight);
    const ratio = Math.min(dpr * scale, cap, Math.sqrt(pixels / area));
    return Math.max(0.6, this.saver ? ratio * SAVER_SCALE : ratio);
  }

  onResize() {
    if (this.contextLost) return;
    const w = window.innerWidth, h = window.innerHeight;
    const prWanted = this.pixelRatio();
    if (Math.abs(this.renderer.getPixelRatio() - prWanted) > 0.01) this.renderer.setPixelRatio(prWanted);
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const pr = this.renderer.getPixelRatio();
    this.dirt.setScale(h * pr);
    if (this.post) this.post.setSize(w * pr, h * pr);
  }

  // ---------- settings / quality ----------
  setSetting(key, value) {
    this.settings[key] = value;
    if (key === 'vibration' && !value) this.haptics?.stop();
    if (key === 'master' || key === 'sfx' || key === 'music' || key === 'radio') {
      this.audio.settings[key] = value;
      this.audio.applyVolumes();
      if (key === 'music' && value > 0 && !this.audio.musicStarted) this.audio.startMusic();
    }
    if (key === 'quality') {
      this.preferredQuality = value;
      this.saver = this.qualityNews = false;
      this.applyQuality(value);
    }
    if (key === 'scheme') {
      this.settings.byHand = value === 'pro' ? 'pro' : 'simple';
      this.crane.controlScheme = this.settings.byHand;
      this.setDigScheme(['pro', 'assist'].includes(value) ? value : 'simple');
    }
    this.save.saveSettings({ ...this.settings, quality: this.preferredQuality });
  }

  setDigScheme(scheme) {
    const was = this.excavator.manual;
    this.excavator.setScheme(scheme);
    if (this.excavator.manual !== was) this.tutorial?.digSchemeChanged(was);
  }

  // The Auto / Manual switch. Manual brings back the player's own kind of controls (Simple or Pro), and
  // the crane keeps the ones it has.
  toggleAutoDig() {
    const s = this.settings;
    s.scheme = s.scheme !== 'assist' ? 'assist' : s.byHand === 'pro' ? 'pro' : 'simple';
    this.setDigScheme(s.scheme);
    this.audio?.play('uiClick');
    this.save?.saveSettings({ ...s, quality: this.preferredQuality });
  }

  applyQuality(q) {
    this.stepping?.dispose();
    this.stepping = null; // a choice in Settings wins over a step down that is still being prepared
    this.resetFps();
    for (const plot of this.jobs.plots) plot.clearRipples();
    this.sky.setQuality(q, this.saver);
    this.post.setQuality(q);
    // the post pass draws the haze itself; the simple path keeps three's fog
    this.scene.fog = this.post.enabled ? null : this.sky.fog;
    setSurfaceDetail(presets[q].detail);
    this.world?.setQuality(q);
    this.grass?.setQuality(q);
    this.trackMarks?.setQuality(q);
    this.birds?.setQuality(q);
    this.camera.far = q === 'low' ? 700 : 1800;
    this.camera.updateProjectionMatrix();
    this.onResize();
  }

  // The watchdog's step to a lower preset. Low has no post pass and no surface detail, so nearly every
  // shader is another one; Medium keeps the shaders of High, but has fewer samples, and many drivers build
  // each shader again for that. All in one frame would stop the picture for a second. So they are prepared
  // behind the present preset, which only gives up pixels and shadow updates until then.
  stepDown(to) {
    this.stepping = this.prepareStep(to);
    this.sky.saver = true;
    this.onResize();
  }

  prepareStep(to) {
    const { renderer, scene, camera } = this, now = presets[this.settings.quality], next = presets[to];
    if (now.detail === next.detail && !now.bloom === !next.bloom) { // same shaders
      return new StepDown(to, { renderer, scene, camera, as: (fn) => fn(), target: this.post.sceneTarget(8, 8, next.samples) });
    }
    return new StepDown(to, { renderer, scene, camera, as: (fn) => {
      const { fog } = scene;
      scene.fog = this.sky.fog;
      this.world.setQuality(to);
      try {
        withoutSurfaceDetail(fn);
      } finally {
        scene.fog = fog;
        this.world.setQuality(this.settings.quality);
      }
    } });
  }

  lowerTo(q) {
    this.settings.quality = q;
    this.applyQuality(q);
    this.qualityNews = true;
  }

  // Every valley has its own light, sky and house colours, chosen by its number alone, so a reload
  // finds the same ones. Runs once per boot, behind the loading screen.
  applyLook() {
    this.look = lookFor(this.jobs.cycle);
    setHouseColors(this.look.house);
    this.sky.setLook(this.look);
    this.post.setLook(this.look);
    this.birds?.setLook(this.look);
    this.sky.refreshEnvironment(this.scene, this.renderer);
  }

  // ---------- upgrades & paint ----------
  buyUpgrade(id) {
    const u = UPGRADES.find((x) => x.id === id);
    const lv = this.upgrades[id] || 0;
    if (!u || lv >= u.prices.length || levelLocked(lv, this.jobs.cycle)) return false;
    const price = u.prices[lv];
    if (this.jobs.money < price) return false;
    this.jobs.money -= price;
    this.upgrades[id] = lv + 1;
    this.applyUpgrades();
    this.audio.play('cashBig');
    for (const type of u.on) (this.newKit[type] ||= new Set()).add(u);
    this.save.mark(true);
    return true;
  }

  // A new upgrade shows on the machine itself, the moment the player sits in it (or closes the shop
  // in its seat): sparks rising all around it, a rev of the engine, and what it changed.
  showNewKit() {
    const v = this.active, kit = v && this.newKit[v.type];
    if (!kit) return;
    delete this.newKit[v.type];
    for (const u of kit) this.hud.toast(`${t(u.title)} ${u.show(u.at(this.upgrades[u.id]))}`, t('Upgrade installed'), 'money kit', 3);
    this.hud.glowMachine();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2, x = v.pos.x + Math.sin(a) * 2.6, z = v.pos.z + Math.cos(a) * 2.6;
      this.dirt.puff(x, v.y + 0.5, z, 6, 0.24, KIT_SPARKS[i % 2], 1, 3.6);
    }
    v.rpm = Math.max(v.rpm, 2100);
    this.rig.shake = Math.max(this.rig.shake || 0, 0.25);
    this.audio.play('perfect', { volume: 0.7 });
    this.audio.play('engineStart', { pos: v.pos, volume: 0.8 });
  }

  // The next extra for the finished house on plot `id`: it goes up when the shop closes.
  buyExtra(id) {
    const p = this.jobs.plots.find((x) => x.id === id), price = p ? this.jobs.extraPrice(p) : 0;
    if (!price || this.jobs.money < price) return false;
    this.jobs.money -= price;
    this.meta.onExtraBuilt(p);
    if (this.hqShow) {
      this.hqShow.bought(houseItem(this, p), price);
      p.extras++;
    } else p.addExtra();
    this.audio.play('cashBig');
    this.audio.play('placed', { volume: 0.8 });
    this.hud?.refreshMeta?.();
    this.save.mark(true);
    return true;
  }

  // Another colour for the finished house on plot `id`, null: the original again, for free. Like an extra
  // it goes on when the shop closes.
  buyColor(id, wanted) {
    const p = this.jobs.plots.find((x) => x.id === id && x.state === 'done'), color = houseColor(wanted)?.id ?? null;
    if (!p || p.color === color || (wanted && !color)) return false;
    const price = this.jobs.colorPrice(color);
    if (this.jobs.money < price) return false;
    this.jobs.money -= price;
    if (this.hqShow) {
      this.hqShow.bought(houseItem(this, p), price);
      p.color = color;
    } else {
      p.setColor(color);
      p.colorDust();
    }
    if (price) this.audio.play('cashBig');
    this.audio.play('placed', { volume: 0.8 });
    this.hud?.refreshMeta?.();
    this.save.mark(true);
    return true;
  }

  // The next step of the headquarters at the depot. It comes along to every valley.
  buyHq() {
    const M = this.meta, { hq } = this.world, price = M.hqPrice(), step = HQ_STEPS[M.hq];
    if (!price || this.jobs.money < price) return false;
    this.jobs.money -= price;
    this.hqShow?.bought(hqItem(this, M.hq), price); // shown when the shop closes
    M.onHqBuilt();
    hq.set(M.hq);
    // it may be going up right where a machine is parked
    for (const v of this.vehicles) {
      if (!v.colliders.some((c) => { const p = v.toWorld(c.x, c.z); return hq.touches(p.x, p.z, c.r + 0.2); })) continue;
      if (!this.moveAside(v)) this.moveAside(v, v.pos, 0);
      if (v === this.active) this.rig.snap();
    }
    this.audio.play('cashBig');
    this.audio.play('placed', { volume: 0.8 });
    const built = M.hq;
    M.news('toast', () => {
      if (!(this.hqShow?.told >= built)) this.hud?.toast(t(step.title), t('Your headquarters at the depot has grown'), 'money', 4);
    });
    this.hud?.refreshMeta?.();
    this.hud?.drawMapBase?.();
    this.sdk?.happytime?.();
    this.save.mark(true);
    return true;
  }

  buyPaint(id) {
    const p = PAINTS.find((x) => x.id === id);
    if (!p) return false;
    if (!this.ownedPaints.includes(id)) {
      if (p.price === null || this.jobs.money < p.price) return false;
      this.jobs.money -= p.price;
      this.ownedPaints.push(id);
      this.audio.play('cashBig');
    }
    this.applyPaint(id);
    this.save.mark(true);
    return true;
  }

  applyPaint(id) {
    const p = PAINTS.find((x) => x.id === id) || PAINTS[0];
    this.paint = p.id;
    const paint = p === PAINTS[0] ? null : p; // the first one is the stock look
    this.world?.hq?.setColor(p.color);
    for (const v of this.vehicles) {
      paintMachine(v, paint);
      paintGear(v, paint);
    }
  }

  // the machines wear what the builder ranks have brought so far
  applyRank() {
    for (const v of this.vehicles) fitGear(v, this.meta.rankShown);
  }

  applyUpgrades() {
    const u = Object.fromEntries(UPGRADES.map((x) => [x.id, x.at(this.upgrades[x.id] || 0)]));
    this.excavator.capacity = u.bucket;
    this.excavator.speedBoost = u.hydraulics;
    this.truck.capacity = u.body;
    this.truck.engineBoost = this.mixer.engineBoost = u.engine;
    this.mixer.capacity = u.drum;
    this.crane.winchBoost = u.winch;
    this.crane.boomBoost = u.boom;
    for (const machine of [this.excavator, this.truck, this.mixer, this.crane]) {
      machine.setUpgradeVisuals?.(this.upgrades);
    }
  }

  // ---------- machines ----------
  collideWithVehicles(pos, r, self) {
    let hit = false;
    for (const v of this.vehicles) {
      if (v === self || !v.collideCircle) continue;
      if (v.collideCircle(pos, r)) hit = true;
    }
    return hit;
  }

  nearestVehicle(maxDist = 4.5) {
    let best = null, bd = maxDist;
    for (const v of this.vehicles) {
      const d = v.doorWorld();
      const dist = Math.hypot(d.x - this.player.pos.x, d.z - this.player.pos.z);
      const centre = Math.hypot(v.pos.x - this.player.pos.x, v.pos.z - this.player.pos.z) - v.boundR * 0.6;
      const e = Math.min(dist, centre);
      if (e < bd) { bd = e; best = v; }
    }
    return best;
  }

  enterVehicle(v, quiet = false) {
    this.active = v;
    v.enter();
    this.clearMixer(); // behind the fade or the camera's jump into the cab
    this.player.setVisible(false);
    // every machine starts in the normal chase camera (the hook view looked straight down at the dirt)
    this.rig.mode = 'orbit';
    const heading = v === this.crane && v.mode === 'work' ? v.heading + v.slew : v.heading;
    this.rig.setOrbitBehind(heading, v.camDist);
    this.rig.snap();
    if (!quiet) this.audio.play('door', { pos: v.pos, volume: 0.6 });
    this.tutorial?.onEnter(v);
  }

  // A reloaded save puts the operator straight back in the seat they left, camera and controls ready.
  resumeSeat(v) {
    if (!v || this.active === v) return;
    if (this.active) this.exitVehicle(true);
    const d = v.doorWorld();
    this.player.setPosition(d.x, d.z, v.heading);
    this.enterVehicle(v, true);
  }

  exitVehicle(force = false) {
    const v = this.active;
    if (!v) return;
    if (!force && Math.abs(v.speed) > 3) {
      this.hint(t('Slow down to get out.'));
      return;
    }
    v.exit();
    this.active = null;
    // step out by the door; if a wall or another machine is in the way, try the other sides
    const d = v.doorWorld();
    const sides = [[d.x, d.z]];
    const dl = v.toLocal(d.x, d.z);
    const lx = dl.x, lz = dl.z;
    for (const [ax, az] of [[-lx, lz], [0, -(Math.abs(lz) + 3.5)], [0, Math.abs(lz) + 3.5]]) {
      const w = v.toWorld(ax, az);
      sides.push([w.x, w.z]);
    }
    const p = new THREE.Vector3(sides[0][0], 0, sides[0][1]);
    for (const [x, z] of sides) {
      p.set(x, 0, z);
      for (let k = 0; k < 4; k++) {
        this.world.collide(p, 0.4);
        this.collideWithVehicles(p, 0.4, null);
      }
      const q = { x: p.x, z: p.z };
      if (!this.world.collide(q, 0.38) && !this.collideWithVehicles({ x: p.x, z: p.z }, 0.38, null)) break;
    }
    this.player.setPosition(p.x, p.z, v.heading + Math.PI / 2);
    this.player.setVisible(true);
    this.rig.mode = 'orbit';
    this.rig.distTarget = 7.5;
    this.audio.play('door', { pos: v.pos, volume: 0.6 });
  }

  // Jump straight into a machine (with a quick fade).
  callMachine(v) {
    this.input.hasPlayed = true; // also when clicked or tapped in the fleet bar
    if (this.switching) { this.switching = v; return; } // another one during the fade: the last tap counts
    if (this.active === v) return;
    this.switching = v;
    this.hud.fade(true);
    later(() => {
      const next = this.switching;
      this.switching = null;
      this.hud.fade(false);
      if (next === this.active) return;
      if (this.active) this.exitVehicle(true);
      const d = next.doorWorld();
      this.player.setPosition(d.x, d.z, next.heading);
      this.enterVehicle(next);
      if (next === this.excavator && this.jobs?.truckWanted) this.parkCrew({ truck: truckStand(this.jobs.plot, next, this.truck) });
      this.rig.snap();
    }, 280);
  }

  // The bucket is full and the empty truck still in the yard (it was tipping when the player left it, say):
  // the crew brings it now, with a quick fade, or as soon as the last soil is out. False if it cannot.
  fetchTruck() {
    const { jobs, excavator: ex } = this, p = jobs?.plot;
    if (this.moving || (jobs?.yardNeeds?.() > 0 && jobs.truckAtYard() && this.truck.airborne > 0)) return true;
    if (this.switching || !jobs?.truckWanted || this.time < (this.fetchT ?? 0)) return false;
    const truck = truckStand(p, ex, this.truck);
    if (!truck) { this.fetchT = this.time + 8; return false; } // no room: look again later
    this.moving = true;
    this.hud.fade(true);
    later(() => {
      this.moving = false;
      if (!this.switching) this.hud.fade(false);
      if (this.active === ex && jobs.plot === p && jobs.truckWanted) this.parkCrew({ truck });
    }, 280);
    return true;
  }

  // Ground height including slabs and placed building elements (for aiming aids).
  groundAt(x, z) {
    const p = this.jobs?.plotNear(x, z);
    return p ? p.supportAt(x, z) : this.world.terrain.heightAt(x, z);
  }

  onConcrete(x, z) {
    const p = this.jobs?.plotNear(x, z);
    return !!(p && p.slabSupport && p.inPit(x, z));
  }

  // ---------- events from systems ----------
  onDeposit(x, z, vol, mat) {
    this.jobs.onDeposit(x, z, vol, mat);
    this.loose?.disturb(x, z);
  }
  onDug(vol, at) {
    this.jobs.onDug(vol, at);
    if (at) this.loose?.disturb(at.x, at.z);
  }
  // a bucketful just came out of the ground: show what it was worth right where it happened
  onScoop(vol, at) {
    const first = !this._scooped;
    this._scooped = true;
    this.hud?.floatText?.('+' + vol.toFixed(vol < 0.1 ? 2 : 1) + ' m³', at, 'float-dirt' + (first ? ' big' : ''), 1.2);
    // the very first scoop of a new game gets a little chime on top of the dig sounds
    if (first && this.tutorial && !this.tutorial.off && !this.tutorial.finished) this.audio?.play('uiConfirm', { volume: 0.45 });
  }
  onPoured(plot, vol) { this.jobs.onPoured(plot, vol); }
  onConcreteWasted(vol) { this.jobs.onConcreteWasted(vol); }
  onMixerLoading(hp, dt) {
    if (Math.random() < dt * 8) {
      this.dirt.puff(hp.x, hp.y, hp.z, 1, 0.9, [0.7, 0.7, 0.68], 0.35, -0.5);
    }
  }
  hint(text) { this.hud?.hint(text); }

  onPlotComplete(plot, pay, bonus = 0) {
    this.sdk.happytime();
    this.audio.play('fanfare');
    this.haptics?.play('handover');
    (this.handovers ??= []).push({ plot, pay, bonus, elapsed: 0, sounded: false });
    this.confetti(plot);
    this.hud.banner(t('Handed over!'), t('{name} is finished.', { name: t(plot.def.name) }), 3);
  }

  // The first moments of a handover: the picture must not stop now, so whatever can wait does.
  partyStarts() {
    return this.handovers?.at(-1)?.elapsed < 0.5;
  }

  updateHandover(dt) {
    const cue = this.handovers?.[0];
    if (!cue || this.paused || this.menus.open) return;
    cue.elapsed += dt;
    if (!cue.sounded && cue.elapsed >= 0.25) {
      cue.sounded = true;
      this.audio.play('confetti');
    }
    if (cue.elapsed >= 2.2) {
      this.handovers.shift();
      if (this.active && Math.abs(this.active.speed) > 1) this.active.speed = 0;
      this.bringMachines();
      this.hud.bannerTimer = 0; // the card says it from here on
      this.menus.openResult(cue.plot, cue.pay, cue.bonus);
    }
  }

  // While the result card is up, the crew brings excavator and truck (with its load) to the next pit.
  // A machine there is no room for stays where it is. The crane is folded up beside the finished house: it
  // is needed at the next one, and the player sits in the excavator from here on.
  bringMachines() {
    const { jobs, excavator, truck } = this;
    if (jobs?.upNext !== 'bring' || !excavator || !truck) return;
    jobs.upNext = 'seat';
    if (this.crane?.fold?.() && this.active === this.crane) this.rig.snap();
    this.parkCrew(digStand(jobs.plot, excavator, truck));
  }

  parkCrew(stand) {
    for (const v of [this.excavator, this.truck]) {
      if (!stand?.[v.type]) continue;
      this.park(v, stand[v.type]);
      if (v === this.active) this.rig.snap();
    }
    this.save?.mark(true);
  }

  // SCOOP with nothing left in reach: excavator and truck go to the next stand (with a quick fade)
  // and the arm digs on.
  moveToStand() {
    const { jobs, excavator: ex, truck } = this, p = jobs.plot;
    if (this.moving || this.switching || !p?.stand) return;
    this.moving = true;
    this.hud.fade(true);
    later(() => {
      this.moving = false;
      if (!this.switching) this.hud.fade(false);
      if (this.active !== ex || ex.mode !== 'dig' || jobs.plot !== p || p.state !== 'dig') return;
      const stand = nextStand(p, ex, truck);
      p.stand = null;
      if (!stand) return;
      this.parkCrew(stand);
      ex.setMode('dig');
      ex.assist.start();
    }, 280);
  }

  // A pit begins: the player sits in the excavator, ready to dig if it stands within reach.
  startDigging() {
    const { jobs, excavator: ex } = this;
    if (jobs.upNext !== 'seat' || !ex) return;
    jobs.upNext = null;
    if (this.switching) this.switching = ex; // a change of machine still fading in
    this.resumeSeat(ex);
    ex.setMode(soilInReach(jobs.plot, ex) > 0 ? 'dig' : 'drive');
    this.rig.snap();
    this.save?.mark(true);
  }

  confetti(plot) {
    let roof = plot.slabTop;
    for (const support of plot.placedSupports) roof = Math.max(roof, support.top);
    this.dirt.burst(plot.def.x, roof + 0.6, plot.def.z);
  }

  focusNextPlot() {
    const p = this.jobs.plot;
    if (!p) {
      this.sdk.happytime();
      this.hud.banner(t('Valley complete!'), t('Every plot is built. The next valley is waiting: {name}.', { name: t(nextValley(this).look.title) }), 6);
      return;
    }
    this.hud.banner(t('New contract'), t('{name} - plot {id}. Dig the pit!', { name: t(p.def.name), id: p.id }), 5);
  }

  // Every plot is handed over and the last result has been shown: the HUD offers the next valley.
  get valleyReady() {
    return !this.jobs.plot && !this.handovers?.length;
  }

  // ---------- ads ----------
  async showMidgameAd() {
    await this.showAd('midgame');
  }

  showRewardedAd() {
    return this.showAd('rewarded');
  }

  async showAd(type) {
    if (!this.sdk.active || this.adPending) return false;
    this.adPending = true;
    try {
      return await this.sdk.requestAd(type, {
        start: () => {
          this.audio.adMuted = true;
          this.audio.applyVolumes();
          this.setPaused(true, true);
        },
        end: () => {
          if (!this.adPaused) return; // unavailable before adStarted
          this.audio.adMuted = false;
          if (!this.contextLost && !this.inactive && this.audio.suspended) this.audio.resume();
          else this.audio.applyVolumes();
          this.setPaused(false, true);
        },
      });
    } finally {
      this.adPending = false;
    }
  }

  setPaused(p, forAd = false) {
    if (forAd) this.adPaused = p;
    else {
      this.menuPaused = p;
      if (!p) this.hqShow?.begin();
    }
    this.updatePause();
  }

  updatePause() {
    const before = this.paused, show = this.hqShow;
    const held = !!(this.contextLost || this.menuPaused || this.adPaused || this.inactive || this.menus?.open);
    if (held && show?.on) return show.end(); // comes back here
    this.paused = held || !!show?.on;
    if (before && !this.paused) this.resetFps(); // also after a restored WebGL context
    this.input?.setPaused(this.paused);
    this.audio?.setWorldPaused(this.paused);
    if (this.paused) {
      this.haptics?.stop();
      this.excavator?.assist?.endRow();
    }
    if (this.paused) this.sdk.gameplayStop();
    else this.sdk.gameplayStart();
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.stepping?.dispose();
    this.stepping = null;
    this.haptics?.stop();
    this.handovers = null;
    this.dirt?.clearConfetti();
    this.trackMarks?.clear();
    this.jobs?.plot?.clearRipples();
    this.renderer.setAnimationLoop(null);
    if (this.contextLost) document.getElementById('ui').inert = false;
    endSession();
    this.sdk.dispose();
    this.audio.dispose();
    this.post.dispose();
    // Terrain and grass inject these textures through onBeforeCompile.
    disposeTree(this.scene, { extraTextures: [...Object.values(this.world.tex), this.grass.tex] });
    this.scene.environment = null;
    this.sky.envTarget.dispose();
    this.scene.clear();
    this.renderer.dispose();
  }

  // All plots built: start a fresh valley, keeping money, upgrades and paint, with better pay.
  // The reload reads it back from the save; returns false (and plays on) when that was rejected.
  newValley() {
    const j = this.jobs;
    const data = {
      v: 1,
      t: Date.now(),
      jobs: { cur: 0, money: j.money, earned: j.earned, stats: j.stats, pr: j.perfectRun, haul: { row: j.haul?.row }, fi: j.finds, cycle: (j.cycle || 0) + 1, street: j.nextStreet, plots: [] },
      upgrades: this.upgrades,
      paint: this.paint,
      ownedPaints: this.ownedPaints,
      machines: null,
      player: null,
      terrain: '',
      tutorial: { d: this.tutorial.serialize().d, off: true },
      meta: this.meta.serialize(),
      // The player stays, so the reload must not greet them. Rent in the calendar goes on waiting there.
      move: { t: Date.now(), rent: this.meta.pendingRent },
      playTime: Math.round(this.playTime || 0),
    };
    if (!this.save.store(data)) return false;
    this.save.write = () => {};
    this.handovers = null;
    this.dirt?.clearConfetti();
    this.trackMarks?.clear();
    this.jobs?.plot?.clearRipples();
    location.reload();
    return true;
  }

  resetProgress() {
    if (this.mixer) this.mixer.stream.visible = false;
    this.save.clear();
    this.save.write = () => {};
    this.handovers = null;
    this.dirt?.clearConfetti();
    this.trackMarks?.clear();
    this.jobs?.plot?.clearRipples();
    location.reload();
  }

  // ---------- save / restore ----------
  // Each part is restored on its own: a damaged section is skipped with a warning and the rest
  // of the save still loads (and boot, including the SDK's loadingStop(), carries on).
  restore(data) {
    const warnings = [];
    const part = (name, fn) => {
      try { fn(); } catch (e) { warnings.push(name); console.warn(`restore: skipped ${name}`, e); }
    };
    part('settings', () => {
      this.upgrades = data.upgrades || {};
      this.paint = data.paint || 'yellow';
      this.ownedPaints = data.ownedPaints || ['yellow', this.paint];
      this.playTime = data.playTime || 0;
    });
    part('terrain', () => this.world.terrain.deserialize(data.terrain));
    part('jobs', () => this.jobs.restore(data.jobs));
    for (const v of this.vehicles) if (data.machines && data.machines[v.type]) part(v.type, () => v.restore(data.machines[v.type]));
    if (data.truckSoil) part('truck soil', () => this.save.restoreTruckSoil(data.truckSoil));
    if (data.player) part('player', () => this.player.setPosition(data.player.x, data.player.z, 0));
    // the machine being driven at save time; boot seats the operator once the UI is up
    this.restoredSeat = (data.active && this.vehicles.find((v) => v.type === data.active)) || null;
    part('tutorial', () => this.tutorial?.restore(data.tutorial)); // also when a save from before the training has none
    if (data.meta) part('meta', () => this.meta.restore(data.meta));
    if (data.move) this.meta.move = data.move;
    return warnings;
  }

  // ---------- loop ----------
  cameraInput(dt) {
    const mouse = this.input.takeMouse();
    // on foot the right stick (or arrow keys) turns the camera
    if (!this.active) {
      const t = this.input.axis('tool');
      mouse.dx += t.x * 260 * dt;
      mouse.dy -= t.y * 160 * dt;
    } else if (this.active === this.excavator) {
      // The excavator uses both sticks for the arm, leaving LB/RB and Q/E free.
      mouse.dx += this.input.axis('aux').x * 260 * dt;
    }
    return mouse;
  }

  frame(t) {
    if (this.contextLost) return;
    const elapsed = (t - this.last) / 1000;
    let dt = Math.min(0.1, Math.max(0, elapsed));
    this.last = t;
    if (this.debugFixedDt) dt = this.debugFixedDt;
    this.trackFps(elapsed);
    this.input.update(this.vehicles?.indexOf(this.switching || this.active));
    // Drain pause presses without dismissing the underlying menu or rendering behind an ad.
    if (this.adPaused || this.inactive) {
      this.input.endFrame();
      return;
    }
    const show = this.hqShow;
    if (show?.on) show.update(dt);
    if (!this.paused) this.handleGlobalInput();
    else if (this.menus.open) this.handleMenuInput();
    // the map covers the whole screen: nothing of the valley is drawn behind it
    if (this.menus.open === 'map') {
      this.map.update(dt);
      this.input.endFrame();
      return;
    }
    const steps = Math.max(1, Math.ceil(dt / (1 / 60) - 0.01));
    const h = dt / steps;
    // the result card is on screen since the last frame: now there is time for its picture
    // (a lost WebGL context is known here before its event arrives: the picture waits for the new one)
    if (this.menus.photoDue && !this.renderer.getContext().isContextLost()) this.menus.showPhoto(takePhoto(this, this.menus.photoDue));
    this.radio?.update();
    if (this.stepping?.update(elapsed)) this.lowerTo(this.stepping.to);
    this.updateHandover(dt);
    const mouse = this.cameraInput(dt);
    if (!this.paused && dt > 0) {
      for (let i = 0; i < steps; i++) this.step(h);
      this.playTime += dt;
      this.jobs.update(dt);
      this.trackMarks?.update(dt, this.excavator, this.truck, this.mixer);
      this.birds?.update(dt);
      this.tutorial.update(dt, mouse);
      this.nav?.update();
      this.meta.update(dt);
      this.showNewKit();
      this.watchStuck(dt);
      this.save.update(dt);
    }
    if (show?.on) {
      this.dirt.updateDust(dt);
      this.birds?.update(dt);
    }
    const focus = this.focusInfo(), lit = show?.focus || focus.pos;
    if (show?.on) show.place(this.camera);
    else if (!this.debugCam) this.rig.update(dt, this.paused ? { dx: 0, dy: 0, wheel: 0 } : mouse, focus, t);
    this.updateCabView(dt);
    this.traffic?.park(lit);
    const plot = this.jobs.plot;
    // Leave room in the GPU queue before the last placement, too.
    const shadowStage = plot?.state === 'finish' ? (plot.garden?.parent ? plot.garden : plot)
      : this.handovers?.[0]?.plot.house ?? plot?.nextHouse;
    this.sky.update(dt, this.debugFocus || lit, this.camera, shadowStage);
    FOLIAGE_TIME.value += dt;
    if (!show?.on) this.guide?.update(dt);
    if (this.grass) {
      this.grass.setFlatteners(this.grassFlatteners());
      this.grass.update(dt, this.camera);
    }
    // during the finishing touches ground, grass and new meshes take turns: together they stop the picture
    // After the nominal finish time, let pending meshes through even during continuous digging.
    const finishing = this.jobs.plot?.state === 'finish' && this.jobs.plot.finishTimer <= 2.2;
    const groundSent = this.world.terrain.flush(finishing ? 1 : 10);
    if ((this._lodT = (this._lodT || 0) + 1) % 10 === 0) this.updateGroundLod(this.camera);
    this.audio.update(this.camera);
    this.renderDt = dt;
    if (this.audio.ready && !this.paused) {
      for (const v of this.vehicles) this.audio.updateMachine(v, v === this.active, dt);
      this.audio.updateMachine(this.delivery, false, dt);
      if (this.delivery.tail) this.audio.updateMachine(this.delivery.tail, false, dt);
      this.audio.updateMachine(this.traffic.car, false, dt);
    }
    this.hud.update(dt);
    this.tellQuality();
    if (this.touch) this.touchUi.update();
    this.dirt.sync();
    this.loose?.sync();
    this.uploads.update(this.partyStarts() || (finishing && (groundSent || this.grass?.sent)));
    this.post.render(this.scene, this.camera, dt, this.sky.sunDir);
    this.input.endFrame();
  }

  updateGroundLod(camera) {
    this.world.terrain.updateLod(camera.position, this.settings.quality === 'low' ? 40 : this.settings.quality === 'medium' ? 55 : 72);
  }

  // things that press the grass down, nearest to the camera first (pooled: runs every frame)
  grassFlatteners() {
    const out = this._flat || (this._flat = []);
    const pool = this._flatPool || (this._flatPool = []);
    const c = this.camera.position;
    let n = 0;
    const add = (x, z, r) => {
      const f = pool[n] || (pool[n] = { x: 0, z: 0, r: 0, d2: 0 });
      f.x = x; f.z = z; f.r = r; f.d2 = (x - c.x) ** 2 + (z - c.z) ** 2;
      out[n++] = f;
    };
    const vs = this.vehicles;
    for (let i = 0; i <= vs.length; i++) {
      const v = i < vs.length ? vs[i] : this.delivery;
      if (!v || !v.pos) continue;
      const L2 = FLATTEN_LONG[v.type];
      if (!L2) { add(v.pos.x, v.pos.z, 2.5); continue; }
      const fx = Math.sin(v.heading) * L2[0], fz = Math.cos(v.heading) * L2[0];
      add(v.pos.x + fx, v.pos.z + fz, L2[1]);
      add(v.pos.x - fx, v.pos.z - fz, L2[1]);
    }
    if (!this.active) add(this.player.pos.x, this.player.pos.z, 0.6);
    const ws = this.crew?.workers;
    if (ws) for (const w of ws) if (w.group.visible) add(w.pos.x, w.pos.z, 0.5);
    out.length = n;
    out.sort(byD2);
    return out;
  }

  // Start measuring afresh: after boot, a quality change, a resume or a restored WebGL context.
  resetFps() {
    this.fpsAcc = this.fpsN = this.lowFpsTime = this.crawlTime = 0;
    this.fpsSettling = true;
  }

  trackFps(dt) {
    if (dt <= 0) return;
    if (this.paused || dt > 1) {
      this.resetFps();
      return;
    }
    this.fpsAcc += dt;
    this.fpsN++;
    if (this.fpsAcc >= 1) {
      this.fps = this.fpsN / this.fpsAcc;
      this.fpsAcc = this.fpsN = 0;
      // Shaders may still compile in the first second, so it never counts as crawling.
      const settling = this.fpsSettling;
      this.fpsSettling = false;
      const next = presets[this.settings.quality].next;
      if (this.stepping) return; // on its way
      if ((!next && (this.saver || !this.touch)) || this.debug) return;
      // Below 20 FPS the game is barely playable: two such seconds in a row are enough. (19.9 keeps
      // a screen locked to 20 FPS, which measures a hair less, on the slower rule.)
      this.crawlTime = !settling && this.fps < 19.9 ? this.crawlTime + 1 : 0;
      // Otherwise require sustained pressure. A healthy second cancels two slow ones.
      if (this.fps < 40) this.lowFpsTime++;
      else this.lowFpsTime = Math.max(0, this.lowFpsTime - 2);
      if (this.crawlTime >= 2 || this.lowFpsTime >= 7) {
        if (!next) { // a phone past the low preset: nothing to announce, the picture only gets a little softer
          this.saver = true;
          this.applyQuality(this.settings.quality);
          return;
        }
        this.stepDown(next);
      }
    }
  }

  // The watchdog lowers the preset at once; the player hears of it in a quiet moment, never during the
  // first scoops of a career. By then it names the preset in use, however many steps down that took.
  tellQuality() {
    if (!this.qualityNews || this.playTime < FIRST_MINUTE_S || !this.hud.quiet) return;
    this.qualityNews = false;
    this.hud.toast(this.settings.quality === 'low' ? t('Graphics set to low') : t('Graphics set to medium'), t('to keep things smooth · change it in Settings'));
  }

  handleMenuInput() {
    const inp = this.input;
    if (inp.pressed('pause') || (this.menus.open === 'map' && (inp.pressed('map') || inp.pressed('back')))) this.menus.dismiss();
    else if (this.menus.open === 'map') return; // reads the gamepad by itself
    else this.menus.nav?.update(inp);
  }

  handleGlobalInput() {
    const inp = this.input;
    if (inp.pressed('pause')) { this.menus.openPause(); return; }
    if (inp.pressed('help')) { this.menus.openHelp(); return; }
    if (inp.pressed('map')) { this.map?.open(); return; }
    if (inp.pressed('shop')) { this.menus.openShop(this.hud.goal?.id); return; }
    // Back opens the map; before that it frees a stuck machine or opens the card's question
    if (this.stuck && inp.pressed('view')) { inp.backSince = null; this.recoverVehicle(); return; }
    if (this.valleyReady && (inp.pressed('valley') || (inp.pressed('view') && !this.stuck))) { this.menus.openValley(); return; }
    if (inp.pressed('interact')) {
      if (this.active) this.exitVehicle();
      else {
        const v = this.nearestVehicle();
        if (v) this.enterVehicle(v);
      }
    }
    for (let i = 0; i < this.vehicles.length; i++) if (inp.pressed('v' + (i + 1))) this.callMachine(this.vehicles[i]);
    if (inp.pressed('camera') && this.active) {
      const a = this.active;
      const modes = a.type === 'crane' && a.mode === 'work' ? ['orbit', 'cab', 'hook'] : ['orbit', 'cab'];
      const i = modes.indexOf(this.rig.mode);
      this.rig.mode = modes[(i + 1) % modes.length];
      this.rig.snap();
      const names = { orbit: tk('Chase camera'), cab: tk('Cab view'), hook: tk('Hook camera') };
      const device = deviceInUse(this);
      this.hud.toast(t(names[this.rig.mode]), device === 'touch' ? t('tap CAMERA to switch') : t('press {key} to switch', { key: device === 'gamepad' ? pad('B') : this.input.keyLabel('KeyC') }));
    }
    if (inp.pressed('horn') && this.active) {
      this.soundHorn(this.active.pos);
    }
    if (inp.pressed('reset')) this.recoverVehicle();
    this.radio?.input(inp);
  }

  soundHorn(pos) {
    this.audio.play('horn', { pos, volume: 0.9, vary: false });
    for (const p of this.jobs.plots) p.home?.hearHorn(pos);
    this.birds?.hearHorn(pos);
  }

  // ---------- cab view ----------
  // Inside the cab: see-through windows, a wider lens, a near plane that clips the cab shell at
  // the eye, and the dashboard / pillars / roof frame drawn on top.
  updateCabView(dt) {
    const a = this.active;
    const on = !!a && this.rig.mode === 'cab' && !this.debugCam && !this.hqShow?.on;
    const key = on ? a.type + ':' + (a.mode || '') : '';
    if (key !== this._cabKey) {
      this._cabKey = key;
      setCabGlass(on);
      if (this._cabShell) showOutside(this._cabShell, true);
      hideGear(this._cabOf, false);
      this._cabOf = on ? a : null;
      hideGear(this._cabOf, true);
      this._cabShell = on ? a.cabShell : null;
      if (on) showOutside(this._cabShell, false);
      this.camera.near = on ? 0.45 : 0.22;
      this.camera.updateProjectionMatrix();
      this.cockpit.show(on, a && a.type, a && a.mode);
      this.post.cockpitOn = on;
    }
    const fov = this.hqShow?.on ? this.hqShow.fov : on ? 66 : 58 + (this.debugCam ? 0 : this.rig.lens);
    if (fov !== this.camera.fov) {
      this.camera.fov = fov;
      this.camera.updateProjectionMatrix();
    }
    if (on) {
      if (this.radio) this.cockpit.setRadio(this.radio.onAir);
      this.cockpit.update(dt, a, this.input);
    }
  }

  // ---------- getting unstuck ----------
  // Watch the machine in use: throttle held, going nowhere -> offer the rescue.
  watchStuck(dt) {
    const v = this.active;
    if (!v || this.paused) { this.stuckT = 0; this.stuck = false; return; }
    const mv = this.input.axis('move');
    const canDrive = !(v.type === 'crane' && v.mode !== 'drive') && !(v.type === 'excavator' && v.mode === 'dig');
    const p = this._stuckPos || (this._stuckPos = { x: v.pos.x, z: v.pos.z });
    const moved = Math.hypot(v.pos.x - p.x, v.pos.z - p.z);
    if (canDrive && Math.abs(mv.y) > 0.5 && Math.abs(v.speed) < 0.4 && moved < 0.6) this.stuckT = (this.stuckT || 0) + dt;
    else {
      this.stuckT = Math.max(0, (this.stuckT || 0) - dt * 2);
      if (moved > 2) { p.x = v.pos.x; p.z = v.pos.z; }
    }
    if (Math.abs(v.speed) > 1.2) { p.x = v.pos.x; p.z = v.pos.z; }
    this.stuck = this.stuckT > 2.2;
  }

  clearExcavation(plot) {
    for (const v of this.vehicles) {
      if (v.type !== 'excavator' && v.type !== 'truck') continue;
      // Include a fully extended boom, but leave a truck out hauling spoil alone.
      const reach = v.type === 'excavator' ? 10 : v.boundR;
      if (Math.abs(v.pos.x - plot.def.x) > plot.lot.hx + reach ||
          Math.abs(v.pos.z - plot.def.z) > plot.lot.hz + reach) continue;
      // Stage behind the lot, away from the driveway and prefab delivery route.
      const origin = plot.toWorld(v.type === 'truck' ? 7 : -7, -plot.def.lotD / 2 - 9);
      if (!this.moveAside(v, origin)) continue;
      if (this.active === v) {
        this.stuckT = 0;
        this.stuck = false;
        this.rig.snap();
      }
    }
  }

  // The formwork is up and the drum has too little for it: the crew parks the mixer in front of the plant's bay,
  // so the player only has to roll under the chute. Not on the first plot, where the training teaches the drive.
  // False if it stays where it is.
  stageMixer(plot) {
    const { mixer, player } = this, { x, z, heading } = L.PLANT_WAIT, plant = L.ZONES.plant;
    if (!mixer || !plot.index || this.active === mixer || this.switching === mixer || drumReady(mixer, plot)) return false;
    const { pos } = mixer;
    if (Math.abs(pos.x - plant.x) < plant.w / 2 && Math.abs(pos.z - plant.z) < plant.d / 2) return false; // there already
    // another machine or the player may be standing there
    const taken = mixer.colliders.some((c) => this.collideWithVehicles({ x: x + c.x, z: z + c.z }, c.r + 0.5, mixer));
    if (taken || (!this.active && Math.hypot(x - player.pos.x, z - player.pos.z) < mixer.boundR + 1)) return false;
    this.park(mixer, { x, z, heading });
    mixer.waiting = true;
    return true;
  }

  // The slab is poured and the player sits in another machine: the crew parks the mixer, with what is left
  // in its drum, off the lot and the driveway, where the crane has to stand.
  clearMixer() {
    const { mixer, jobs, active } = this, p = jobs?.plot;
    if (!mixer || !p || !active || active === mixer || this.switching === mixer) return;
    if (['locked', 'dig', 'pour', 'done'].includes(p.state) || !p.inYard(mixer.pos.x, mixer.pos.z, mixer.boundR)) return;
    if (this.moveAside(mixer, mixer.pos, ASIDE, true)) p.parkingPhase = null; // a mark chosen around it is out of date
  }

  // Park a machine at least `clearance` off the roads, driveways and lots, with its tools folded.
  // `yards`: off the ground between the lots and the road as well. Returns false if there is no room.
  moveAside(v, origin = v.pos, clearance = 6, yards = false) {
    const spot = this.findSafeSpot(v, origin, clearance, yards);
    if (!spot) return false;
    this.park(v, spot);
    return true;
  }

  // Put a machine down at { x, z, heading }, at rest and with its tools folded.
  park(v, spot) {
    v.accel = v.steer = v.yawRate = 0;
    v.place(spot.x, spot.z, spot.heading);
    v.resetTools();
  }

  // a flat, free spot near the machine, facing the same way
  findSafeSpot(v, origin = v.pos, clearance = 0, yards = false) {
    const T = this.world.terrain;
    const lim = L.BOUND - 6;
    const c = Math.cos(v.heading), sn = Math.sin(v.heading);
    const pos = { x: 0, z: 0 };
    const bearer = v.type === 'crane' && v.load?.bearer.pos;
    const pits = this.jobs.plots.filter((p) => p.state === 'dig' || p.state === 'pour');
    for (let r = 2; r <= 3 * L.BOUND; r += 2) {
      const n = Math.ceil(r * 1.4);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + r;
        const x = origin.x + Math.cos(a) * r, z = origin.z + Math.sin(a) * r;
        if (clearance) {
          if (L.ROADS.some(r => segDist(x, z, r).d < clearance + r.w / 2) ||
              L.DRIVES.some(r => segDist(x, z, r).d < clearance + r.w / 2)) continue;
          // Reserve the entire lot (including laydown), and room for the folded arm.
          if (this.jobs.plots.some(p => Math.abs(x - p.def.x) < p.lot.hx + clearance &&
              Math.abs(z - p.def.z) < p.lot.hz + clearance)) continue;
          if (yards && this.jobs.plots.some((p) => p.inYard(x, z, clearance))) continue;
          if (!this.active && Math.hypot(x - this.player.pos.x, z - this.player.pos.z) < clearance + 1) continue;
          if (this.vehicles.some(other => other !== v &&
              Math.hypot(x - other.pos.x, z - other.pos.z) < clearance + Math.max(6, other.boundR))) continue;
          if (this.world.collide({ x, z }, clearance, {})) continue;
        }
        if (Math.abs(x) > lim || Math.abs(z) > lim) continue;
        if (bearer && Math.hypot(x - bearer.x, z - bearer.z) < 12) continue;
        if (pits.some((p) => p.inPit(x, z, 2.5))) continue;
        // flat enough under every wheel
        let lo = Infinity, hi = -Infinity;
        for (const ct of v.contacts) {
          const h = T.heightAt(x + ct.x * c + ct.z * sn, z - ct.x * sn + ct.z * c);
          lo = Math.min(lo, h);
          hi = Math.max(hi, h);
        }
        if (hi - lo > 0.45) continue;
        // clear of buildings, props and the other machines
        let blocked = false;
        for (const col of v.colliders) {
          pos.x = x + col.x * c + col.z * sn;
          pos.z = z - col.x * sn + col.z * c;
          const q = { x: pos.x, z: pos.z };
          if (this.world.collide(q, (col.r || 1.2) + 0.3, {}) || this.collideWithVehicles({ x: pos.x, z: pos.z }, (col.r || 1.2) + 0.5, v)) { blocked = true; break; }
        }
        if (!blocked) return { x, z, heading: v.heading };
      }
    }
    return null;
  }

  recoverVehicle(v = this.active) {
    if (this.switching) return false;
    const player = this.player;
    const foot = { x: 0, z: 0, r: player.radius };
    const spot = this.findSafeSpot(v || {
      pos: player.pos, heading: player.heading, contacts: [foot], colliders: [foot],
    });
    if (!spot) {
      this.hint(t('No free spot nearby — try reversing out.'));
      return false;
    }
    // Move and reset in the same simulation tick so held controls, switching
    // seats or a valley reset cannot race a delayed teleport.
    if (v) this.park(v, spot);
    else {
      player.setPosition(spot.x, spot.z, spot.heading);
      player.speed = 0;
      player.onGround = true;
    }
    this.stuckT = 0;
    this.stuck = false;
    this._stuckPos = { x: spot.x, z: spot.z };
    this.rig.snap();
    this.audio.play('clunk', { pos: (v || player).pos, volume: 0.5 });
    return true;
  }

  step(dt) {
    this.time += dt;
    if (!this.active) this.player.update(dt, this.input, this.rig.yaw);
    for (const v of this.vehicles) v.update(dt, v === this.active ? this.input : null);
    this.delivery.update(dt);
    this.traffic?.update(dt);
    this.loose?.update(dt);
    this.crew.update(dt);
    for (const p of this.jobs.plots) p.home?.update(dt);
    this.dirt.update(dt);
    this.finds?.update(dt);
  }

  focusInfo() {
    if (this.active) {
      const f = this.active.focus();
      if (!this.settings.follow) f.follow = false;
      return f;
    }
    return { pos: this.player.pos, heading: this.player.heading, speed: this.player.speed, height: 1.5, follow: false };
  }

  // ---------- dev helpers ----------
  debugStep(seconds, dt = 1 / 60) {
    const n = Math.round(seconds / dt);
    for (let i = 0; i < n; i++) {
      this.input.update(this.vehicles?.indexOf(this.switching || this.active));
      this.handleGlobalInput();
      this.step(dt);
      this.jobs.update(dt);
      this.trackMarks?.update(dt, this.excavator, this.truck, this.mixer);
      this.input.endFrame();
    }
    this.world.terrain.flush(1000);
  }

  debugView(px, py, pz, tx, ty, tz) {
    this.debugCam = true;
    this.debugFocus = new THREE.Vector3(tx, ty, tz);
    this.camera.position.set(px, py, pz);
    this.camera.lookAt(tx, ty, tz);
  }
}
