// Renders the CrazyGames preview video (and the covers, which are its opening frame) from staged,
// scripted gameplay: real machines driven by scripted stick inputs, stepped frame by frame.
// Needs a server on :8123 (`npm run serve -- 8123`), Playwright with Chromium, and ffmpeg.
// Usage: node tools/video.mjs <outDir> [landscape|portrait|square|all] [--preview] [--frames a-b] [--stills]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const out = path.resolve(process.argv[2] || 'release/promo');
const which = process.argv[3] || 'landscape';
const preview = process.argv.includes('--preview');
const stills = process.argv.includes('--stills');
const fr = process.argv.find((a) => /^\d+-\d+$/.test(a));
const FPS = 30;
const URL = process.env.URL || 'http://localhost:8123/index.html?dev=1&q=high';
fs.mkdirSync(out, { recursive: true });

const FORMATS = {
  landscape: { w: 1920, h: 1080, cover: 'cover-1920x1080.png', video: 'preview-1920x1080.mp4' },
  portrait: { w: 1080, h: 1620, cover: 'cover-800x1200.png', coverW: 800, coverH: 1200, video: 'preview-1080x1620.mp4' },
  square: { w: 800, h: 800, cover: 'cover-800x800.png', video: null },
};

// opening shot (and cover) framing per format, relative to the excavator
const SHOT1 = {
  landscape: { swing0: 1.6, boom0: 1.05, stick0: 0.9, fill: 1.8, preroll: 0.95, cam0: [-11.0, 2.2, 2.4], cam1: [-12.0, 3.0, -1.6], look0: [-0.6, 3.3, 5.6], look1: [-1.5, 2.6, 3.0] },
  portrait: { swing0: 1.6, boom0: 1.05, stick0: 0.9, fill: 1.8, preroll: 0.95, cam0: [-16.0, 2.8, 0.2], cam1: [-17.0, 3.8, -3.6], look0: [-0.8, 3.8, 4.3], look1: [-1.5, 3.0, 3.0] },
  square: { swing0: 1.6, boom0: 1.05, stick0: 0.9, fill: 1.8, preroll: 0.95, cam0: [-13.5, 2.4, 1.0], cam1: [-14.5, 3.3, -2.8], look0: [-0.7, 4.9, 4.6], look1: [-1.5, 2.8, 3.0] },
};

// ---------------------------------------------------------------- in-page director
function director([fmt, S]) {
  const g = window.__game;
  const THREE_V = g.camera.position.constructor;
  const J = g.jobs, T = g.world.terrain;
  const P = (i) => J.plots[i];
  const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
  const lerp = (a, b, t) => a + (b - a) * t;
  const L3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

  // scripted sticks for any machine
  const inputs = new Map();
  const stick = (v) => {
    if (!inputs.has(v)) {
      const ax = { move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 } };
      inputs.set(v, { ax, axis: (n) => ax[n] || { x: 0, y: 0 }, down: () => false, consume: () => false, fingerOn: () => false, pressed: () => false, held: () => false });
    }
    return inputs.get(v);
  };
  const set = (v, name, x, y) => { const a = stick(v).ax[name]; a.x = x; a.y = y; };
  const release = (v) => { const s = stick(v).ax; for (const k in s) { s[k].x = 0; s[k].y = 0; } };
  for (const v of g.vehicles) {
    const orig = v.update.bind(v);
    v.update = (dt, input) => orig(dt, inputs.has(v) ? inputs.get(v) : input);
  }

  const dig = (p, frac) => {
    T.levelRect(p.def.x - p.pit.hx, p.def.z - p.pit.hz, p.def.x + p.pit.hx, p.def.z + p.pit.hz, (k, x) => {
      const f = (x - (p.def.x - p.pit.hx)) / (p.pit.hx * 2);
      if (f < frac) { T.h[k] = T.h0[k] - p.pitDepth - 0.02 - Math.random() * 0.05; T.mat[k] = 1; }
    });
    T.relaxAround(p.def.x, p.def.z, Math.max(p.pit.hx, p.pit.hz) + 2, 6, 0.42);
  };
  const finishHouse = (p) => {
    if (p.state === 'locked') p.startDig();
    dig(p, 1);
    p.startPour();
    p.poured = p.pourTarget;
    p.updatePour(0);
    p.finishSlab();
    let guard = 0;
    p.startElements(0);
    while (guard++ < 12) {
      for (const el of p.activeElements()) if (el.state !== 'placed') { el.plot = p; p.place(el, true); }
      if (p.phaseIndex + 1 < p.phases.length) p.startElements(p.phaseIndex + 1);
      else break;
    }
    p.startFinish();
    for (let i = 0; i < 200 && !p.updateFinish(0.1); i++);
    p.state = 'done';
    for (const x of p.elements) if (x.ghost) x.ghost.visible = false;
  };

  // ---- the valley as it looks mid-game
  g.setSetting('quality', 'high');
  g.tutorial.off = true;
  if (g.tutorial.marker) g.tutorial.marker.group.visible = false;
  document.getElementById('ui').style.display = 'none';
  const tc = document.querySelector('.touch');
  if (tc) tc.style.display = 'none';
  g.guide.update = () => {};
  for (const k of Object.keys(g.guide)) { const o = g.guide[k]; if (o && o.isObject3D) o.visible = false; }
  g.save.update = () => {};
  g.save.write = () => {};
  g.watchStuck = () => {};
  // no gameplay markers in the shots: hide them after the simulation, just before each render
  const render = g.post.render.bind(g.post);
  g.post.render = (...a) => {
    if (window.__skipDraw) return;
    g.world.terrainMaterial.userData.uPitOn.value = 0;
    for (const p of J.plots) {
      if (p.strings) p.strings.visible = false;
      for (const x of p.elements) if (x.ghost) x.ghost.visible = false;
    }
    if (g.mixer.aimRing) g.mixer.aimRing.visible = false;
    if (g.tutorial.marker) g.tutorial.marker.group.visible = false;
    // no crew walking right through the lens
    const cp = g.camera.position;
    for (const w of g.crew?.workers || []) w.group.visible = Math.hypot(w.pos.x - cp.x, w.pos.z - cp.z) > 5;
    render(...a);
  };
  finishHouse(P(0));
  finishHouse(P(4));
  finishHouse(P(5));
  J.current = 2;
  for (const v of g.vehicles) v.engineOn = true;
  g.player.setPosition(P(0).def.x + 7, P(0).def.z + 9, 2.4);

  // narrow formats: pull the camera back along its line of sight so the subject still fits
  const pull = fmt === 'portrait' ? 1.55 : fmt === 'square' ? 1.2 : 1;
  const view = (cam, look) => {
    const k = pull;
    const c = [look[0] + (cam[0] - look[0]) * k, look[1] + (cam[1] - look[1]) * k, look[2] + (cam[2] - look[2]) * k];
    // never below the grass
    c[1] = Math.max(c[1], T.heightAt(c[0], c[2]) + 1.3);
    return { cam: c, look };
  };
  const rel = (c, d) => [c.x + d[0], c.y + d[1], c.z + d[2]];

  const shots = [];
  const shot = (dur, setup, tick) => shots.push({ dur, setup, tick });

  // 1 -- excavator swings a full bucket over the truck and dumps it (the cover is its first frame)
  let ex, tr;
  shot(4.6, () => {
    const p = P(2);
    p.startDig();
    J.current = 2;
    dig(p, 0.4);
    ex = g.excavator;
    tr = g.truck;
    ex.place(p.def.x + 7, p.def.z + 1.5, -Math.PI / 2);
    ex.setMode && ex.setMode('dig');
    ex.occupied = true;
    ex.swing = S.swing0; ex.boomElev = S.boom0; ex.stickAng = S.stick0; ex.bucketAng = 2.2;
    ex.applyArm();
    ex.fill = S.fill;
    ex._updateFill && ex._updateFill();
    tr.place(p.def.x + 6, p.def.z + 9.5, -Math.PI / 2);
    tr.heap.clear();
    for (let i = 0; i < 40; i++) tr.heap.addAt((Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 3.4, 0.2);
    tr.heap.dirty = true;
    // pre-roll: the bucket is already tipping when the video (and the cover) opens
    stick(ex);
    set(ex, 'tool', 1, 0);
    g.debugStep(S.preroll);
  }, (t) => {
    release(ex);
    if (t < 1.7) set(ex, 'tool', 1, 0);
    if (t > 1.9 && t < 3.9) set(ex, 'move', 1, -0.35);
    const c = ex.pos, k = ease(t / 4.6);
    return { cam: rel(c, L3(S.cam0, S.cam1, k)), look: rel(c, L3(S.look0, S.look1, k)) };
  });

  // 2 -- dump truck tips a full load into the spoil yard pit
  shot(3.4, () => {
    release(ex);
    inputs.delete(ex);
    // flat ground on the yard's north edge, rear to the pit
    tr.place(62, -45.5, 0);
    tr.heap.clear();
    for (let i = 0; i < 90; i++) tr.heap.addAt((Math.random() - 0.5) * 1.8, (Math.random() - 0.5) * 3.8, 0.11, 2.2);
    tr.heap.dirty = true;
    tr.tip = 0.38;
    stick(tr);
  }, (t) => {
    release(tr);
    set(tr, 'tool', 0, 1);
    const c = tr.pos, k = ease(t / 3.4);
    return view(L3([c.x - 7.2, c.y + 1.5, c.z - 4.6], [c.x - 6.4, c.y + 2.3, c.z - 6.6], k), [c.x - 0.3, c.y + 1.5, c.z - 3.4]);
  });

  // 3 -- concrete mixer pours the slab
  let mx;
  shot(3.4, () => {
    release(tr);
    inputs.delete(tr);
    tr.place(70, -40, 0.3);
    tr.tip = 0;
    const p = P(3);
    if (p.state === 'locked') p.startDig();
    dig(p, 1);
    p.startPour();
    p.poured = p.pourTarget * 0.62;
    p.updatePour(0);
    J.current = 3;
    mx = g.mixer;
    // rear (and chute) toward the formwork
    mx.place(p.def.x + 1.5, p.def.z - p.pit.hz - 4.3, Math.PI);
    mx.load = 8;
    mx.chuteYaw = -0.25;
    stick(mx);
  }, (t) => {
    release(mx);
    set(mx, 'tool', 0, 1);
    set(mx, 'aux', Math.sin(t * 1.4) * 0.55, 0);
    const p = P(3), y = p.slabTop;
    const k = ease(t / 3.4);
    return view(L3([p.def.x - 5.5, y + 1.7, p.def.z + 2.0], [p.def.x - 4.6, y + 2.3, p.def.z + 0.4], k), [p.def.x + 1.2, y + 0.4, p.def.z - p.pit.hz + 0.2]);
  });

  // 4 -- the crane swings a wall panel into place
  let cr, el;
  shot(3.6, () => {
    release(mx);
    inputs.delete(mx);
    const b = P(1);
    if (b.state === 'locked') b.startDig();
    dig(b, 1);
    b.startPour();
    b.poured = b.pourTarget;
    b.updatePour(0);
    b.finishSlab();
    b.startElements(0);
    const els = b.activeElements();
    els.slice(0, 3).forEach((e) => { e.plot = b; b.place(e, true); });
    J.current = 1;
    cr = g.crane;
    cr.place(b.def.x + 1, b.def.z + 12.5, Math.PI / 2);
    cr.mode = 'work';
    cr.outrig = cr.outrigTarget = 1;
    cr.controlScheme = 'pro';
    el = els[4];
    el.plot = b;
    const tx = (el.pos.x + el.slot.x) / 2, tz = (el.pos.z + el.slot.z) / 2;
    cr.update(0.016, null);
    cr.root.updateMatrixWorld(true);
    const loc = { ...cr.toLocal(tx, tz) };
    cr.slew = Math.atan2(loc.x, loc.z + 1.4) - 0.3;
    cr.applyBoom();
    cr.root.updateMatrixWorld(true);
    const foot = cr.boom.getWorldPosition(new THREE_V());
    const d = Math.hypot(tx - foot.x, tz - foot.z) - 0.75, H = b.slabTop + 14 - foot.y;
    cr.luff = Math.atan2(H, d);
    cr.ext = Math.max(0, Math.hypot(d, H) - 9.95);
    cr.applyBoom();
    cr.root.updateMatrixWorld(true);
    cr.ropeLen = 6.5;
    cr.resetHook();
    cr.load = el;
    el.state = 'hooked';
    cr.rigging = 1.4;
    el.yaw = el.slot.yaw + 0.5;
    for (let i = 0; i < 120; i++) cr.update(1 / 60, null);
    cr._slew0 = cr.slew;
  }, (t) => {
    const k = ease(t / 3.6);
    cr.slew = cr._slew0 + 0.3 * k;
    cr.applyBoom();
    cr.ropeLen = 6.5 + 1.4 * k;
    const b = P(1);
    const h = el.obj.getWorldPosition(new THREE_V());
    return view(L3([b.def.x - 9.5, b.slabTop + 1.3, b.def.z + 10], [b.def.x - 7.5, b.slabTop + 1.1, b.def.z + 8], k), [lerp(h.x, b.def.x, 0.35), b.slabTop + 5.2, lerp(h.z, b.def.z, 0.35)]);
  });

  // 5 -- the finished neighbourhood
  shot(4.0, () => {
    cr.load = null;
    finishHouse(P(1));
    finishHouse(P(3));
    cr.place(P(1).def.x + 13, P(1).def.z + 15, 0.4);
    cr.mode = 'drive';
    cr.outrig = cr.outrigTarget = 0;
    cr.luff = 0.08; cr.ext = 0; cr.slew = 0;
    cr.applyBoom();
    g.mixer.place(P(0).def.x + 14, P(0).def.z + 16, 2.2);
    J.current = 2;
  }, (t) => {
    const k = ease(t / 4.0);
    return view(L3([-40, 3.2, -2], [-14, 15, 10], k), L3([-30, 2.6, -24], [-16, 1, -26], k));
  });

  const total = shots.reduce((a, s) => a + s.dur, 0);
  g.renderer.setAnimationLoop(null);
  let clock = performance.now();
  let cur = -1, t0 = 0;
  window.__director = {
    total,
    frames: Math.round(total * 30),
    // advance the world to frame i (sequentially) and render it
    frame(i, fps) {
      const time = i / fps;
      let acc = 0, idx = 0;
      while (idx < shots.length - 1 && time >= acc + shots[idx].dur) acc += shots[idx++].dur;
      if (idx !== cur) {
        cur = idx;
        t0 = acc;
        shots[idx].setup();
        g.world.terrain.flush(1000);
        // settle the new set for a moment before the cut
        const skip = window.__skipDraw;
        window.__skipDraw = true;
        for (let k = 0; k < 40; k++) { g.last = clock; clock += 1000 / fps; const v = shots[idx].tick(0); g.debugView(...v.cam, ...v.look); g.frame(clock); }
        window.__skipDraw = skip;
      }
      const v = shots[idx].tick(time - t0);
      g.debugView(...v.cam, ...v.look);
      g.last = clock;
      clock += 1000 / fps;
      g.frame(clock);
      const bk = g.excavator.bucket.getWorldPosition(new THREE_V());
      return { shot: idx, t: +(time - t0).toFixed(2), bucket: [bk.x - g.excavator.pos.x, bk.y - g.excavator.pos.y, bk.z - g.excavator.pos.z].map((n) => +n.toFixed(1)), load: +g.truck.load().toFixed(2), poured: +P(3).poured.toFixed(2) };
    },
  };
}

// title drawn on a 2D canvas over the rendered frame, fading out after the opening
function grab(title, type) {
  const src = window.__game.renderer.domElement;
  const c = window.__grabCanvas || (window.__grabCanvas = document.createElement('canvas'));
  c.width = src.width; c.height = src.height;
  const x = c.getContext('2d');
  x.drawImage(src, 0, 0);
  if (title && title.alpha > 0) {
    const W = c.width, H = c.height;
    const size = title.size * W;
    x.save();
    x.globalAlpha = title.alpha;
    // soft dark band behind the title for contrast at thumbnail size
    const gy = title.y * H;
    const grad = x.createLinearGradient(0, 0, 0, gy + size * 2.4);
    grad.addColorStop(0, 'rgba(0,0,0,0.42)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = grad;
    x.fillRect(0, 0, W, gy + size * 2.4);
    x.font = `800 ${size}px 'Barlow Condensed', 'Arial Narrow', sans-serif`;
    x.textAlign = title.align;
    x.textBaseline = 'top';
    x.lineJoin = 'round';
    const tx = title.align === 'left' ? title.x * W : W / 2;
    const lines = title.text.split('\n');
    lines.forEach((ln, i) => {
      const y = gy + i * size * 0.88;
      x.fillStyle = '#1b1b1b';
      x.fillText(ln, tx, y + size * 0.07);
      x.lineWidth = size * 0.11;
      x.strokeStyle = '#1b1b1b';
      x.strokeText(ln, tx, y);
      const fg = x.createLinearGradient(0, y, 0, y + size * 0.8);
      fg.addColorStop(0, '#ffe066');
      fg.addColorStop(1, '#ffb703');
      x.fillStyle = fg;
      x.fillText(ln, tx, y);
    });
    x.restore();
  }
  return type === 'png' ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.95);
}

async function run(fmt) {
  const F = FORMATS[fmt];
  const scale = preview ? 0.4 : 1;
  const w = Math.round(F.w * scale), h = Math.round(F.h * scale);
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text()); });
  await page.goto(URL);
  await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 180000 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(director, [fmt, SHOT1[fmt] || SHOT1.landscape]);
  await page.evaluate(`window.__grab = ${grab.toString()}`);
  const { frames } = await page.evaluate(() => ({ frames: window.__director.frames }));
  const titleFor = (i) => {
    const t = i / FPS;
    const end = frames / FPS;
    const alpha = t < 1.6 ? 1 : t > end - 1.4 ? Math.min(1, (t - (end - 1.4)) / 0.6) : Math.max(0, 1 - (t - 1.6) / 0.5);
    if (fmt === 'landscape') return { text: 'HARDHAT\nVALLEY', size: 0.1, x: 0.045, y: 0.06, align: 'left', alpha };
    if (fmt === 'square') return { text: 'HARDHAT\nVALLEY', size: 0.165, x: 0.5, y: 0.045, align: 'center', alpha };
    return { text: 'HARDHAT\nVALLEY', size: 0.2, x: 0.5, y: 0.05, align: 'center', alpha };
  };
  const dir = path.join(out, 'frames-' + fmt);
  fs.mkdirSync(dir, { recursive: true });
  let [a, b] = fr ? fr.split('-').map(Number) : [0, frames - 1];
  if (fmt === 'square') b = 0;
  if (stills) b = Math.min(b, Math.max(...(process.env.STILLS || '569').split(',').map(Number)));
  const pick = stills ? new Set((process.env.STILLS || '0,40,80,120,140,180,220,245,280,320,350,400,440,452,500,569').split(',').map(Number)) : null;
  const t0 = Date.now();
  for (let i = 0; i <= b; i++) {
    const want = !(i < a || (pick && !pick.has(i)));
    // render and read back in the same task, before the browser clears the drawing buffer
    const { info, url } = await page.evaluate(([i, fps, title, want, type]) => {
      window.__skipDraw = !want;
      const info = window.__director.frame(i, fps);
      window.__skipDraw = false;
      return { info, url: want ? window.__grab(title, type) : null };
    }, [i, FPS, titleFor(i), want, i === 0 ? 'png' : 'jpg']);
    if (url) fs.writeFileSync(path.join(dir, String(i).padStart(4, '0') + (i === 0 ? '.png' : '.jpg')), Buffer.from(url.split(',')[1], 'base64'));
    if (i === 0 && url) {
      // the cover is the opening frame
      const cover = path.join(out, F.cover);
      fs.copyFileSync(path.join(dir, '0000.png'), cover);
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(dir, '0000.png'), '-q:v', '1', path.join(dir, '0000.jpg')]);
      if (F.coverW) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', cover, '-vf', `scale=${F.coverW}:${F.coverH}:flags=lanczos`, cover + '.tmp.png']), fs.renameSync(cover + '.tmp.png', cover);
      console.log('wrote', cover);
    }
    if (i % 30 === 0) console.log(fmt, 'frame', i, '/', b, info, Math.round((Date.now() - t0) / 1000) + 's');
  }
  await browser.close();
  if (F.video && !stills && !fr) {
    const mp4 = path.join(out, F.video);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, '%04d.jpg'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
    console.log('wrote', mp4, (fs.statSync(mp4).size / 1e6).toFixed(1) + ' MB');
  }
}

for (const f of which === 'all' ? ['landscape', 'portrait', 'square'] : [which]) await run(f);
