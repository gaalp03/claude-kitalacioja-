// Headless boot smoke test: node tools/smoke.mjs
// Serves the repo with tools/serve.mjs, boots index.html in headless Chromium (playwright-core),
// plays ~10 s (excavator, scoop, Pause / Settings / Shop via Esc, embed + portrait resizes) and
// fails on any console error, page error or unhandled rejection. Without a Chromium binary it
// prints a skip notice and exits 0. Set CHROMIUM_PATH to use a specific browser binary.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LAUNCH_ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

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
