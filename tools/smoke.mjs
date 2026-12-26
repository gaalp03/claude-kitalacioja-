// Headless boot smoke test: node tools/smoke.mjs
// Serves the repo with tools/serve.mjs, boots index.html in headless Chromium (playwright-core),
// plays ~10 s (excavator, scoop, Pause / Settings / Shop via Esc, embed + portrait resizes) and
// fails on any console error, page error or unhandled rejection. Without a Chromium binary it
// prints a skip notice and exits 0. Set CHROMIUM_PATH to use a specific browser binary, and
// SMOKE_ANGLE=gl-egl (or gl, vulkan, metal, d3d11) to render on the GPU, several times faster.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ANGLE = process.env.SMOKE_ANGLE || 'swiftshader';
const LAUNCH_ARGS = ['--use-gl=angle', `--use-angle=${ANGLE}`, '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

function skip(reason) {
  console.log(`smoke: SKIPPED - ${reason}`);
  console.log('smoke: install a browser with `npx playwright-core install chromium` (or set CHROMIUM_PATH) to run it.');
  process.exit(0);
}

// Prefer an explicit binary, then Playwright's own download, then a system Chromium/Chrome.
function findExecutable() {
  if (process.env.CHROMIUM_PATH) return existsSync(process.env.CHROMIUM_PATH) ? process.env.CHROMIUM_PATH : null;
  if (existsSync(chromium.executablePath())) return chromium.executablePath();
  const system = [path.join(root, 'node_modules/chromium'), '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium', '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  return system.find((p) => existsSync(p));
}

const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.once('error', reject);
  srv.listen(0, '127.0.0.1', () => { const { port } = srv.address(); srv.close(() => resolve(port)); });
});

function startServer(port) {
  const child = spawn(process.execPath, [path.join(root, 'tools/serve.mjs'), String(port), root], { stdio: ['ignore', 'pipe', 'inherit'] });
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => { child.kill(); reject(new Error('static server did not start')); }, 10000);
    child.once('exit', (code) => { clearTimeout(timer); reject(new Error(`static server exited (${code})`)); });
    child.stdout.on('data', (d) => { if (/serving/.test(String(d))) { clearTimeout(timer); resolve(child); } });
  });
}

const executablePath = findExecutable();
if (executablePath === null) skip('no Chromium binary found');

const errors = [];
let browser, server;
const step = (msg) => console.log(`smoke: ${msg}`);
const fail = (msg) => { errors.push(msg); };

try {
  try {
    browser = await chromium.launch({ executablePath, args: LAUNCH_ARGS });
  } catch (e) {
    if (!executablePath && /Executable doesn't exist/.test(e.message)) skip('no Chromium binary found');
    throw e;
  }
  const port = await freePort();
  server = await startServer(port);
  const origin = `http://127.0.0.1:${port}`;

  const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 0.6 });
  page.on('console', (m) => { if (m.type() === 'error') fail(`console.error: ${m.text()}`); });
  page.on('pageerror', (e) => fail(`pageerror: ${e.message}`));
  // Run off-platform and offline: the CrazyGames SDK script becomes an empty stub (every wrapper call
  // is then a no-op) and any other non-local request is refused so it shows up as a failure.
  await page.route('**/*', (route) => {
    const url = route.request().url();
    if (url.startsWith(origin + '/')) return route.continue();
    if (url.startsWith('https://sdk.crazygames.com/')) return route.fulfill({ status: 200, contentType: 'text/javascript', body: '' });
    fail(`external request: ${url}`);
    return route.abort();
  });
  // unhandled rejections are not always reported as page errors; record them explicitly
  await page.addInitScript(() => {
    window.addEventListener('unhandledrejection', (e) => {
      const r = e.reason;
      console.error('unhandledrejection: ' + (r && (r.stack || r.message) || String(r)));
    });
  });

  step('booting index.html');
  await page.goto(`${origin}/index.html?q=low`, { waitUntil: 'domcontentloaded', timeout: 120000 });
  await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 120000 });

  page.setDefaultTimeout(120000);
  const tap = (key) => page.keyboard.press(key);
  const expectMenu = (name) => page.waitForFunction((wanted) => {
    const g = window.__game;
    return g.menus.open === wanted && g.paused === Boolean(wanted);
  }, name);
  const dismiss = async () => {
    await tap('Escape');
    await expectMenu(null);
  };

  await page.waitForTimeout(1500);
  if (await page.evaluate(() => window.__game.menus.open)) await dismiss();

  step('entering the excavator');
  // New players start seated. Exercise both exit and re-entry.
  if (await page.evaluate(() => window.__game.active)) {
    await tap('KeyF');
    await page.waitForFunction(() => !window.__game.active);
  }
  await tap('KeyF');
  await page.waitForFunction(() => window.__game.active === window.__game.excavator);

  step('scooping');
  const start = await page.evaluate(() => window.__game.time);
  await tap('Space');
  await page.waitForTimeout(5500);
  // SwiftShader may advance only a few simulation frames in that time.
  // Catch up via the game's fixed-step helper, keeping the real keyboard input.
  await page.evaluate((start) => {
    const game = window.__game;
    const remaining = 5.5 - (game.time - start);
    if (!game.paused && remaining > 0) game.debugStep(remaining);
    if (!game._scooped) throw new Error('Space did not produce a scoop');
  }, start);

  step('Pause -> Settings -> Esc, Shop -> Esc');
  await tap('Escape');
  await expectMenu('pause');
  // Exercise the same batches even on the Low smoke preset, while simulation is frozen.
  await page.evaluate(() => {
    const g = window.__game, car = g.traffic.car, programs = g.renderer.info.programs.length;
    car.start(1);
    car.pos.x = -32;
    car.update(1 / 60);
    const x = car.pos.x;
    g.camera.position.set(-25, 4, 8);
    g.camera.lookAt(car.pos);
    let draws = 0;
    car.root.traverse(o => { if (o.isMesh) o.onAfterRender = () => draws++; });
    g.post.render(g.scene, g.camera, 0, g.sky.sunDir);
    car.root.traverse(o => { if (o.isMesh) delete o.onAfterRender; });
    if (draws !== 2 || programs !== g.renderer.info.programs.length) throw Error('traffic rendering budget ' + draws);
    if (!g.audio.worldPaused || x !== car.pos.x) throw Error('traffic pause');
    car.leave();
  });
  await dismiss();
  await tap('Escape');
  await expectMenu('pause');
  await page.locator('#m-settings').click();
  await expectMenu('settings');
  await dismiss();
  await tap('KeyO');
  await expectMenu('shop');
  await dismiss();

  for (const [width, height] of [[900, 510], [390, 844]]) {
    step(`resizing to ${width}x${height}`);
    await page.setViewportSize({ width, height });
    await page.waitForFunction(([w, h]) => {
      const c = window.__game.renderer.domElement;
      return c.clientWidth === w && c.clientHeight === h;
    }, [width, height]);
    await page.waitForTimeout(1500);
  }
  await tap('Escape');
  await expectMenu('pause');
  await dismiss();

  // ---------- reloads keep the seat: each machine, on foot, legacy saves, fresh games ----------
  await page.setViewportSize({ width: 960, height: 540 });
  const reload = async () => {
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 120000 });
    await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 120000 });
    // Past the returning player's welcome popup. Waiting inside the page queues behind the game's own
    // 1.2 s timer, so slow software rendering cannot open the popup after the check below.
    await page.evaluate(() => new Promise((r) => setTimeout(r, 1600)));
    if (await page.evaluate(() => window.__game.menus.open)) await dismiss();
  };
  // seat the operator without a fleet switch (pagehide saves on reload)
  const seatFor = (type, mode) => page.evaluate(([type, mode]) => {
    const g = window.__game;
    if (g.active) g.exitVehicle(true);
    const v = type && g[type];
    if (v) {
      g.resumeSeat(v);
      if (mode) v.setMode(mode);
    }
  }, [type, mode]);
  const seatState = () => page.evaluate(() => {
    const g = window.__game, a = g.active;
    return {
      type: a ? a.type : null, mode: a ? a.mode : null, rig: g.rig.mode,
      panel: g.hud.machineEl.classList.contains('show') ? g.hud.mKey : '',
      fleet: a ? a._fleetBtn.classList.contains('active') : null,
      player: g.player.group.visible,
    };
  });
  // hold a key for a second of simulation and report what moved
  const drive = async (key) => {
    const before = await page.evaluate(() => { const g = window.__game, a = g.active || g.player; return { x: a.pos.x, z: a.pos.z, sw: a.swing ?? 0 }; });
    await page.keyboard.down(key);
    await page.evaluate(() => window.__game.debugStep(1));
    await page.keyboard.up(key);
    return page.evaluate((b) => {
      const g = window.__game, a = g.active || g.player;
      return Math.hypot(a.pos.x - b.x, a.pos.z - b.z) + Math.abs((a.swing ?? 0) - b.sw);
    }, before);
  };
  for (const [type, mode, key] of [['excavator', 'dig', 'KeyA'], ['truck', null, 'KeyW'], ['mixer', null, 'KeyW'], ['crane', null, 'KeyW']]) {
    step(`reloading from the ${type} seat`);
    await seatFor(type, mode);
    await reload();
    const s = await seatState();
    if (s.type !== type) fail(`${type}: reloaded as ${s.type || 'on foot'}`);
    else {
      if (mode && s.mode !== mode) fail(`${type}: mode ${s.mode}, wanted ${mode}`);
      if (s.rig !== 'orbit') fail(`${type}: camera ${s.rig}`);
      if (!s.panel.startsWith(type + '|')) fail(`${type}: machine HUD shows "${s.panel}"`);
      if (!s.fleet) fail(`${type}: fleet button not highlighted`);
      if (s.player) fail(`${type}: operator still visible outside`);
      const moved = await drive(key);
      if (!(moved > 0.05)) fail(`${type}: ${key} did not move the machine after reload (${moved})`);
    }
  }
  step('checking machinery under power');
  await page.evaluate(() => {
    const g = window.__game;
    const input = {
      move: { x: 0, y: 0 }, tool: { x: 0, y: 0 }, aux: { x: 0, y: 0 },
      axis(name) { return this[name]; }, consume: () => false, down: () => false, fingerOn: () => false,
    };
    for (const v of g.vehicles) {
      if (g.active) g.exitVehicle(true);
      g.resumeSeat(v);
      v.setMode?.('drive');
      if (!v.root.getObjectByProperty("material", v.lenses)) throw Error(v.type + " disconnected lenses");
      const spin = v.rotors[0].rotation.y, mud = v.mud.value;
      const run = (frames, drive, tool, swing = 0) => {
        input.move.y = drive;
        input.tool.y = tool;
        input.tool.x = swing;
        for (let i = 0; i < frames; i++) v.update(1 / 60, input);
      };
      run(30, 1, 0);
      if (!(v.mud.value > mud && v.lenses.emissiveIntensity > 0 && v.rotors[0].rotation.y > spin))
        throw Error(v.type + ' drive effects');
      v.speed = 0;
      if (v === g.truck) {
        run(60, 0, 1);
        if (!(v.tip > 0.1)) throw Error('bed lift');
      } else if (v === g.mixer) {
        const { barrel, rod } = v.swingRam;
        const fixedLength = barrel.scale.z;
        for (const direction of [1, -1]) {
          for (let i = 0; i < 220; i++) {
            run(1, 0, 0, direction);
            if (barrel.scale.z !== fixedLength || rod.position.z <= fixedLength ||
                rod.scale.z > fixedLength) throw Error('mixer cylinder outside stroke');
          }
          if (v.chuteYaw * direction > -1.44) throw Error('incomplete chute swing');
        }
        v.resetTools();
        v.load = 2;
        run(45, 0, 1, 1);
        if (!(v.load < 2 && v.chuteYaw < -0.3)) throw Error('pour');
      } else if (v === g.crane) {
        v.setMode('work');
        run(300, 0, -1);
        const length = v.ropeLen;
        run(90, 0, 1);
        if (!(v.ropeLen < length)) throw Error('hoist');
      } else {
        v.setMode('dig');
        run(35, 1, 0);
      }
      for (const ram of Object.values(v.rams || [v.ram || v.swingRam || v.luffRam])) {
        if (!(ram.rod.position.z > 0 && ram.barrel.scale.z > 0 && Number.isFinite(ram.group.quaternion.w)))
          throw Error(v.type + ' invalid ram');
      }
    }
  });
  step('reloading on foot');
  await seatFor(null);
  await reload();
  let s = await seatState();
  if (s.type !== null || s.panel) fail(`on foot: reloaded into ${s.type}, HUD "${s.panel}"`);

  if (!s.player || !(await drive('KeyW') > 0.05)) fail('on foot: operator hidden or unable to walk');

  step('loading a legacy save (no seat field) and a fresh game');
  await seatFor('truck');
  await page.evaluate(() => {
    const g = window.__game;
    g.save.write();
    g.save.write = () => {}; // keep the doctored save through pagehide
    const key = 'hardhat-valley-save-v1';
    const data = JSON.parse(localStorage.getItem(key));
    delete data.active;
    localStorage.setItem(key, JSON.stringify(data));
  });
  await reload();
  s = await seatState();
  if (s.type !== null) fail(`legacy save: loaded into ${s.type}`);
  await page.evaluate(() => {
    window.__game.save.write = () => {};
    localStorage.removeItem('hardhat-valley-save-v1');
  });
  await reload();
  s = await seatState();
  if (s.type !== 'excavator' || s.mode !== 'dig') fail(`fresh game: started as ${s.type}/${s.mode}`);
  step('clearing excavation equipment before formwork on every plot');
  await page.evaluate(() => {
    const g = window.__game, jobs = g.jobs;
    for (const p of jobs.plots) {
      jobs.current = p.index;
      if (p.state !== 'dig') p.startDig();
      const machines = [g.excavator, g.truck];
      for (const v of machines) v.place(p.def.x, p.def.z, p.yaw);
      p.dugVol = p.pitVolume;
      p.spoil = p.spoilTarget;
      jobs._measureT = 0;
      jobs.update(0.1);
      if (p.state !== 'pour' || g.active !== g.excavator) throw Error('transition ' + p.id);
      for (const v of machines) {
        const local = p.toLocal(v.pos.x, v.pos.z);
        if (Math.abs(local.x) < p.def.lotW / 2 + 5.99 && Math.abs(local.z) < p.def.lotD / 2 + 5.99)
          throw Error(v.type + ' still in work zone ' + p.id);
      }
      if (g.excavator.pos.distanceTo(g.truck.pos) < 12) throw Error('parking overlap ' + p.id);
      p.poured = p.pourTarget;
      jobs.update(0.1);
      if (p.state !== 'cure') throw Error('cure ' + p.id);
    }
  });
} catch (e) {
  fail(`smoke run failed: ${e.stack}`);
} finally {
  await browser?.close().catch(() => {});
  server?.kill();
}

if (errors.length) {
  console.error(`smoke: FAILED with ${errors.length} problem(s):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log('smoke: OK - booted, played and resized with zero console errors, page errors or unhandled rejections');
