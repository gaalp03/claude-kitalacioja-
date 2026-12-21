// Belépési pont: renderer, jelenet, WebXR munkamenet, utófeldolgozás (asztali bloom), fő ciklus
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { World } from './world.js';
import { Ball } from './ball.js';
import { PlayerInput, DesktopControls } from './player.js';
import { Opponent } from './opponent.js';
import { MenuPanel, Scoreboard, Toast } from './ui.js';
import { GameAudio } from './audio.js';
import { FX } from './fx.js';
import { Game } from './game.js';
import { loadSettings, resolveQuality } from './config.js';

const params = new URLSearchParams(location.search);
const settings0 = loadSettings();
let quality = resolveQuality(params.get('q') || settings0.quality);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.xr.setFoveation(quality === 'high' ? 0.6 : 1);
document.getElementById('app').appendChild(renderer.domElement);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.05, 900);
const rig = new THREE.Group();
rig.add(camera);
scene.add(rig);

const world = new World(scene, renderer, {
  quality,
  time: params.get('time') || settings0.time,
  skySize: Number(params.get('sky')) || (quality === 'high' ? 1024 : 512),
});
const ball = new Ball(scene, quality);
const input = new PlayerInput(renderer, scene, camera, rig);
const desktop = new DesktopControls(renderer.domElement, rig, camera);
const ai = new Opponent(scene);
const audio = new GameAudio(camera);
const fx = new FX(scene, quality);
const game = new Game({
  scene, world, ball, input, desktop, ai, audio, fx, renderer, camera, rig,
  menu: new MenuPanel(), scoreboard: new Scoreboard(), toast: new Toast(),
});
game.recenter(false);
window.__game = game; // hibakereséshez

// ------------------------------------------------------------------ asztali bloom (VR-ban közvetlen renderelés)
let composer = null;
function buildComposer() {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.45, 0.55, 1.8);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  composer.setPixelRatio(renderer.getPixelRatio());
  composer.setSize(window.innerWidth, window.innerHeight);
}
function useBloom() { return quality === 'high' && params.get('bloom') !== '0'; }
if (useBloom()) buildComposer();

game.onGraphics = (s) => {
  const q = resolveQuality(s.quality);
  if (q !== quality) {
    quality = q;
    world.setQuality(q);
    fx.setQuality(q);
    ball.setQuality(q);
    renderer.xr.setFoveation(q === 'high' ? 0.6 : 1);
    if (useBloom() && !composer) buildComposer();
  }
  if (s.time !== world.timeMode) world.setTimeOfDay(s.time);
  fx.setNight(world.timeMode === 'night');
};
fx.setNight(world.timeMode === 'night');

// ------------------------------------------------------------------ felület
// pálya választó (kicsi / teljes) a kezdőoldalon
const seg = document.getElementById('court-seg');
function syncSeg() {
  for (const b of seg.querySelectorAll('button')) b.classList.toggle('active', b.dataset.mode === game.settings.courtMode);
}
seg.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  game.setCourtMode(b.dataset.mode, false);
  syncSeg();
});
game.onCourtMode = syncSeg;
syncSeg();

const overlay = document.getElementById('overlay');
const vrBtn = document.getElementById('vr-btn');
const deskBtn = document.getElementById('desk-btn');
const status = document.getElementById('vr-status');
const corner = document.getElementById('corner');
let session = null;

async function checkVR() {
  if (!('xr' in navigator)) {
    status.textContent = 'Ez a böngésző nem támogatja a WebXR-t. VR-hoz nyisd meg a Meta Quest (vagy más VR headset) böngészőjében, HTTPS-en.';
    vrBtn.disabled = true;
    return;
  }
  let ok = false;
  try { ok = await navigator.xr.isSessionSupported('immersive-vr'); } catch { ok = false; }
  if (!ok) {
    status.textContent = window.isSecureContext
      ? 'Nincs elérhető VR headset ezen az eszközön. Próbáld ki böngészőben, vagy nyisd meg a headset böngészőjében.'
      : 'A VR-hoz HTTPS kapcsolat kell (vagy localhost).';
    vrBtn.disabled = true;
  } else {
    status.textContent = 'VR headset észlelve – mehet!';
    status.classList.add('ok');
  }
}
checkVR();

vrBtn.addEventListener('click', async () => {
  audio.init(scene);
  if (session) { session.end(); return; }
  try {
    const s = await navigator.xr.requestSession('immersive-vr', {
      optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
    });
    await onSessionStarted(s);
  } catch (err) {
    status.textContent = `Nem sikerült elindítani a VR-t: ${err.message || err}`;
  }
});

deskBtn.addEventListener('click', () => {
  audio.init(scene);
  overlay.classList.add('hidden');
  corner.classList.remove('hidden');
  desktop.enabled = true;
  game.recenter(false);
  game.showMain();
});

corner.addEventListener('click', () => {
  desktop.enabled = false;
  desktop.unlock();
  overlay.classList.remove('hidden');
  corner.classList.add('hidden');
});

async function onSessionStarted(s) {
  let type = 'local-floor';
  try { await s.requestReferenceSpace('local-floor'); } catch { type = 'local'; }
  renderer.xr.setReferenceSpaceType(type);
  input.floorOffset = type === 'local' ? 1.6 : 0;
  s.addEventListener('end', onSessionEnded);
  await renderer.xr.setSession(s);
  session = s;
  desktop.enabled = false;
  desktop.unlock();
  overlay.classList.add('hidden');
  corner.classList.add('hidden');
  vrBtn.textContent = 'Kilépés a VR-ból';
  game.onXRStart(s);
}

function onSessionEnded() {
  session = null;
  vrBtn.textContent = 'VR indítása';
  overlay.classList.remove('hidden');
  game.onXREnd();
}

document.addEventListener('pointerlockchange', () => {
  document.getElementById('crosshair').classList.toggle('hidden', document.pointerLockElement !== renderer.domElement);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) composer.setSize(window.innerWidth, window.innerHeight);
});

// ------------------------------------------------------------------ fő ciklus
let last = null;
renderer.setAnimationLoop((t) => {
  if (last === null) last = t;
  const dt = Math.min(0.05, Math.max(0, (t - last) / 1000));
  last = t;
  const xr = renderer.xr.isPresenting;
  if (xr) {
    renderer.xr.updateCamera(camera);
    game.xrFrame(dt);
  } else {
    desktop.update(dt);
  }
  input.update(dt, xr, game.settings);
  game.update(dt);
  fx.update(dt);
  if (!xr && composer && useBloom()) composer.render(dt);
  else renderer.render(scene, camera);
});
