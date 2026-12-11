// Headless screenshot helper: node tools/shot.mjs out.png [w h] [js-to-run-after-load]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [out = 'shot.png', w = '1280', h = '720', script = '', wait = '1500'] = process.argv.slice(2);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => logs.push(m.type() + ': ' + m.text()));
page.on('pageerror', (e) => logs.push('PAGEERROR: ' + e.message + '\n' + e.stack));
const url = process.env.URL || 'http://localhost:8123/index.html?dev=1';
await page.goto(url);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 120000 }).catch((e) => logs.push('wait failed: ' + e.message));
if (script) {
  try { const r = await page.evaluate(script); if (r !== undefined) logs.push('eval: ' + JSON.stringify(r)); } catch (e) { logs.push('EVAL ERROR: ' + e.message); }
}
await page.waitForTimeout(+wait);
await page.screenshot({ path: out });
console.log(logs.join('\n'));
await browser.close();
