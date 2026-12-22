// Start node tools/serve.mjs 18765 and close other browsers, then run
// node tools/handover-test.mjs [terrain|grass|shadow|strings|confetti|house] [plot].
// With one effect disabled, run only the first High trial for diagnosis.
import { chromium } from 'playwright-core';
import path from 'node:path';

const suspect = process.argv[2];
if (suspect && !['terrain', 'grass', 'shadow', 'strings', 'confetti', 'house'].includes(suspect)) {
  throw new Error('Unknown effect ' + suspect);
}

function setup([id, effect]) {
  const g = window.__game, j = g.jobs;
  j.current = j.plots.findIndex(p => p.id === id);
  for (let i = 0; i < j.current; i++) j.fastForward(j.plots[i], {}, true);
  const p = j.plot;
  if (effect === 'strings' && j.plots[j.current + 1]) j.plots[j.current + 1].buildStringLines = () => new p.group.constructor();
  if (effect === 'house') {
    // Skip only the new house buffers and draw. Keep the garden,
    // resident and existing panels on their usual schedule.
    const build = p.buildHouse.bind(p);
    p.buildHouse = () => {
      const house = build();
      house.visible = false;
      return house;
    };
    const upload = p.upload.bind(p);
    p.upload = (root, done) => {
      if (root !== p.nextHouse) upload(root, done);
    };
  }
  const flags = p.phases.flatMap(ph => ph.elements.map(() => 1));
  flags.pop();
  j.fastForward(p, { ph: p.phases.length - 1, el: flags }, false);
  const { x, z } = p.def;
  g.debugView(x + 19, p.slabTop + 14, z + 23, x, p.slabTop + 3, z);
  const gl = g.renderer.getContext();
  return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL);
}

function measure(effect) {
  const g = window.__game, j = g.jobs, p = j.plot;
  if (effect === 'terrain') p.levelLot = () => {};
  if (effect === 'grass') g.grass.update = () => {};
  if (effect === 'shadow') g.renderer.shadowMap.autoUpdate = false;
  if (effect === 'confetti') g.confetti = () => {};
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Handover timed out')), 30000);
    let start, last, end, party;
    const gaps = [];
    function frame() {
      const now = performance.now();
      if (!start) {
        start = last = now;
        p.place(p.elements.at(-1), false);
      }
      if (!end && p.state === 'done') {
        end = now;
        party = g.dirt.paper.visible && g.dirt.paper.count > 0;
      }
      gaps.push([Math.round(now - start), now - last]);
      last = now;
      if (!end || now - end < 2000) return requestAnimationFrame(frame);
      clearTimeout(timeout);
      if (!effect && (!party || p.house?.parent !== p.group || p.garden?.parent !== p.group ||
          (j.plot && (j.plot.state !== 'dig' || j.plot.strings?.parent !== j.plot.group)))) {
        return reject(new Error('Missing handover scenery or confetti'));
      }
      resolve({ quality: g.settings.quality, done: Math.round(end - start),
        worst: gaps.sort((a, b) => b[1] - a[1]).slice(0, 4) });
    }
    requestAnimationFrame(frame);
  });
}

const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || path.resolve('node_modules/chromium'),
  args: ['--use-gl=angle', '--use-angle=vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface', '--ignore-gpu-blocklist'],
});
const fail = e => { console.error(String(e)); process.exitCode = 1; };
try {
  for (const q of suspect ? ['high'] : ['high', 'low']) {
    for (const id of suspect ? [process.argv[3] || 'A'] : ['A', 'C', 'F']) {
      for (let n = 0; n < (suspect ? 1 : 3); n++) {
        const page = await browser.newPage({ viewport: { width: 900, height: 510 } });
        page.on('pageerror', fail);
        page.on('console', m => { if (m.type() === 'error') fail(m.text()); });
        await page.addInitScript(() => window.addEventListener('unhandledrejection', e => console.error(e.reason)));
        await page.route('https://sdk.crazygames.com/**', r => r.fulfill({ body: '' }));
        await page.goto('http://localhost:18765/?dev=1&q=' + q);
        await page.waitForFunction(() => window.__game?.ready);
        if (await page.evaluate(() => !!window.__game.menus.open)) await page.keyboard.press('Escape');
        const gpu = await page.evaluate(setup, [id, suspect]);
        if (/swiftshader|llvmpipe/i.test(gpu)) throw new Error('Software rendering on ' + gpu);
        if (!n && (suspect || id === 'A')) console.log(gpu);
        await page.waitForFunction(() => !window.__game.uploads.queue.length && !window.__game.paused);
        await page.waitForTimeout(1200);
        const result = await page.evaluate(measure, suspect);
        console.log(q, id, n + 1, suspect || '', JSON.stringify(result));
        if (result.quality !== q || result.worst[0][1] > 60) process.exitCode = 1;
        await page.close();
      }
    }
  }
} finally {
  await browser.close();
}
