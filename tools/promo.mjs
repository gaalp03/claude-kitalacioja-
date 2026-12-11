// Renders the README screenshot and the CrazyGames cover images from a staged scene.
// Needs `npm run serve -- 8123` (or any server on that port) and Playwright with Chromium.
// Usage: node tools/promo.mjs [outDir]
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const out = process.argv[2] || 'docs';
fs.mkdirSync(out, { recursive: true });
const URL = process.env.URL || 'http://localhost:8123/index.html?dev=1';

const stage = () => {
  const g = window.__game;
  g.paused = true;
  g.setSetting('quality', 'high');
  const T = g.world.terrain;
  const J = g.jobs;
  const dig = (p, frac) => {
    T.levelRect(p.def.x - p.pit.hx, p.def.z - p.pit.hz, p.def.x + p.pit.hx, p.def.z + p.pit.hz, (k, x) => {
      const f = (x - (p.def.x - p.pit.hx)) / (p.pit.hx * 2);
      if (f < frac) { T.h[k] = T.h0[k] - p.pitDepth - 0.02 - Math.random() * 0.06; T.mat[k] = 1; }
    });
    T.relaxAround(p.def.x, p.def.z, Math.max(p.pit.hx, p.pit.hz) + 2, 6, 0.42);
  };
  // plot A: finished house
  const a = J.plots[0];
  dig(a, 1);
  a.spoil = a.spoilTarget;
  J._measureT = 0;
  J.update(0.1);
  a.poured = a.pourTarget;
  for (let i = 0; i < 40; i++) J.update(0.1);
  a.state = 'walls';
  let guard = 0;
  while (a.state !== 'finish' && guard++ < 10) {
    if (!a.activeElements().length) a.startElements(a.phaseIndex < 0 ? 0 : a.phaseIndex);
    for (const el of a.activeElements()) if (el.state !== 'placed') { el.plot = a; a.place(el, true); }
    if (a.phaseIndex + 1 < a.phases.length) a.startElements(a.phaseIndex + 1);
    else a.startFinish();
  }
  a.finishTimer = 0.6;
  a.updateFinish(0);
  a.state = 'done';
  J.current = 1;
  // plot B: walls going up, crane lifting one
  const b = J.plots[1];
  dig(b, 1);
  b.startPour();
  b.poured = b.pourTarget;
  b.updatePour(0);
  b.finishSlab();
  b.startElements(0);
  const els = b.activeElements();
  els.slice(0, 3).forEach((el) => { el.plot = b; b.place(el, true); });
  const c = g.crane;
  c.place(b.def.x + 1, b.def.z + 12.5, Math.PI / 2);
  c.mode = 'work';
  c.outrig = c.outrigTarget = 1;
  c.controlScheme = 'pro';
  const el = els[4];
  el.plot = b;
  // put the boom over a point between the rack and the slot and hang the panel there
  const tx = (el.pos.x + el.slot.x) / 2, tz = (el.pos.z + el.slot.z) / 2;
  c.update(0.016, null);
  c.root.updateMatrixWorld(true);
  const loc = { ...c.toLocal(tx, tz) };
  c.slew = Math.atan2(loc.x, loc.z + 1.4);
  c.applyBoom();
  c.root.updateMatrixWorld(true);
  const foot = c.boom.getWorldPosition(new (g.camera.position.constructor)());
  const d = Math.hypot(tx - foot.x, tz - foot.z) - 0.75, H = b.slabTop + 14 - foot.y;
  c.luff = Math.atan2(H, d);
  c.ext = Math.max(0, Math.hypot(d, H) - 9.95);
  c.applyBoom();
  c.root.updateMatrixWorld(true);
  c.ropeLen = 5.5;
  c.resetHook();
  c.load = el;
  el.state = 'hooked';
  c.rigging = 1.4;
  el.yaw = el.slot.yaw + 0.4;
  for (let i = 0; i < 240; i++) c.update(1 / 60, null);
  for (const x of b.elements) if (x.ghost) x.ghost.visible = false;
  // plot C: excavator digging, truck being loaded
  const p3 = J.plots[2];
  p3.startDig();
  dig(p3, 0.35);
  const e = g.excavator;
  e.place(p3.def.x + 7, p3.def.z + 1.5, -Math.PI / 2);
  e.swing = -0.15; e.boomElev = 0.62; e.stickAng = 1.35; e.bucketAng = 2.0;
  e.applyArm();
  e.fill = 1.1;
  e._updateFill && e._updateFill();
  const tr = g.truck;
  tr.place(p3.def.x + 6, p3.def.z + 9.5, -Math.PI / 2);
  for (let i = 0; i < 30; i++) tr.heap.addAt((Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 3.5, 0.24);
  tr.heap.dirty = true;
  // mixer arriving between the plots
  g.mixer.place(b.def.x + 13, b.def.z + 9, -Math.PI * 0.75);
  // no gameplay overlays on promo shots
  g.world.terrainMaterial.userData.uPitOn.value = 0;
  for (const p of J.plots) for (const x of p.elements) if (x.ghost) x.ghost.visible = false;
  if (p3.strings) p3.strings.visible = false;
  g.player.setPosition(a.def.x + 6, a.def.z + 7.5, 2.4);
  for (const v of g.vehicles) v.engineOn = true;
  g.world.terrain.flush(1000);
  for (const v of [e, tr, g.mixer]) v.update(1 / 60, null);
  e.applyArm();
  document.getElementById('ui').style.display = 'none';
  g.tutorial.off = true;
  g.tutorial.marker.group.visible = false;
  const tc = document.querySelector('.touch');
  if (tc) tc.style.display = 'none';
  g.paused = false;
  g.paused = true;
};

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
async function render(w, h, cam, title, file, titleStyle = {}) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  await page.goto(URL);
  await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
  await page.evaluate(stage);
  await page.evaluate(([c]) => { window.__game.debugView(...c); }, [cam]);
  if (title) {
    await page.evaluate(([t, st]) => {
      const d = document.createElement('div');
      d.innerHTML = `<div style="font-family:'Barlow Condensed',Arial Narrow,sans-serif;font-weight:800;color:#ffd23f;font-size:${st.size}px;line-height:.86;letter-spacing:2px;text-transform:uppercase;-webkit-text-stroke:${st.stroke}px #1b1b1b;paint-order:stroke fill;text-shadow:0 ${st.size / 12}px 0 #1b1b1b,0 ${st.size / 6}px ${st.size / 3}px rgba(0,0,0,.45)">${t.replace(' ', '<br>')}</div>`;
      d.style.cssText = `position:fixed;z-index:100;text-align:center;${st.pos}`;
      document.body.appendChild(d);
    }, [title, titleStyle]);
  }
  await page.waitForTimeout(2500);
  await page.screenshot({ path: file, type: file.endsWith('.jpg') ? 'jpeg' : 'png', quality: file.endsWith('.jpg') ? 88 : undefined });
  await page.close();
  console.log('wrote', file);
}

const A = { x: -32, z: -24 }, B = { x: -4, z: -26 };
// wide hero view over plots A, B and C from the south-east
const hero = [19, 10, 3, 11, 1.5, -24];
await render(1600, 900, hero, null, `${out}/screenshot.jpg`);
await render(1920, 1080, [19, 8.5, 2, 10, 2.5, -24], 'Hardhat Valley', `${out}/cover-1920x1080.png`, { size: 150, stroke: 10, pos: 'left:60px;top:46px;text-align:left' });
await render(800, 1200, [B.x + 9, 8.5, B.z + 21, B.x - 1, 4.5, B.z - 2], 'Hardhat Valley', `${out}/cover-800x1200.png`, { size: 128, stroke: 8, pos: 'left:0;right:0;top:60px' });
await render(800, 800, [B.x + 12, 8, B.z + 17, B.x + 2.5, 3, B.z - 1], 'Hardhat Valley', `${out}/cover-800x800.png`, { size: 112, stroke: 7, pos: 'left:0;right:0;top:40px' });
await browser.close();
