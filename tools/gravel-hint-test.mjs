// node tools/gravel-hint-test.mjs after npm run build. Two fresh careers, one per trigger. `--size=844x390` or
// `1280x720` runs one of them, so that both can run side by side; SMOKE_ANGLE=vulkan uses the graphics card.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';

const executablePath = process.env.CHROMIUM_PATH || [chromium.executablePath(), 'node_modules/chromium', '/usr/bin/chromium'].find(existsSync);
const only = process.argv.find((a) => a.startsWith('--size='))?.slice(7), angle = process.env.SMOKE_ANGLE || 'swiftshader';
for (const [width, height] of [[844, 390], [1280, 720]].filter((s) => !only || s.join('x') === only)) {
  const browser = await chromium.launch({ executablePath, timeout: 0, args: ['--use-gl=angle', '--use-angle=' + angle, '--enable-unsafe-swiftshader'] });
  try {
    const touch = width === 844;
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: touch, locale: 'en-US' });
    // no wall-clock limits besides the game's own readiness below: a busy machine only makes everything slower
    page.setDefaultTimeout(0);
    page.setDefaultNavigationTimeout(0);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.hostname === 'sdk.crazygames.com') return route.fulfill({ contentType: 'text/javascript', body: '' });
      if (url.hostname !== 'localhost') return route.abort();
      return route.fulfill({ path: '.' + url.pathname });
    });
    await page.goto('http://localhost/index.html?q=low' + (touch ? '&touch=1' : ''), { waitUntil: 'commit' });
    await page.waitForFunction(() => window.__game?.ready, null, { timeout: 600000, polling: 250 });
    const phase = await page.evaluate(async seatFirst => {
      const g = window.__game, J = g.jobs, H = g.hud;
      g.renderer.setAnimationLoop(null);
      g.tutorial.off = true;
      g.tutorial.hide();
      J.fastForward(J.plot, { ph: 9, el: [] }, true);
      J.current = 1;
      const p = J.plot;
      J.assignWish(p);
      p.startDig();
      g.truck.heap.clear();
      g.resumeSeat(g.mixer);
      p.dugVol = p.pitVolume;
      p.spoil = p.spoilTarget;
      p.time = 60;
      J._measureT = 0;
      let offers = 0;
      const hint = H.hint.bind(H);
      H.hint = (text, ...args) => {
        if (text.includes('Extra job')) offers++;
        hint(text, ...args);
      };
      // Toasts leave on real-time timers, which a slow machine outlasts while the game steps on: count them as they arrive.
      let clockNotices = 0;
      new MutationObserver(list => {
        for (const m of list) for (const n of m.addedNodes) if (n.classList?.contains('toast') && n.innerText.includes('Build clock paused')) clockNotices++;
      }).observe(document.body, { childList: true, subtree: true });
      const visible = el => el.offsetWidth && +getComputedStyle(el).opacity > 0;
      // Let the browser paint the real fades, sampling both elements on every frame.
      async function run(seconds) {
        let last = performance.now();
        while (seconds > 0) {
          const now = await new Promise(requestAnimationFrame);
          const dt = Math.min(0.1, Math.max(0, now - last) / 1000);
          last = now;
          seconds -= dt;
          g.time += dt;
          g.delivery.update(dt);
          J.update(dt);
          H.update(dt);
          if (visible(H.bannerEl) && visible(H.hintEl) && H.hintEl.textContent.includes('Extra job')) throw Error('banner overlap');
        }
      }
      await run(6);
      if (p.state !== 'pour' || offers) throw Error('unexpected offer at pit completion');
      if (seatFirst) {
        g.resumeSeat(g.truck);
        g.truck.heading = -Math.PI / 2;
        g.truck.speed = 3;
      } else p.poured = p.pourTarget;
      await run(seatFirst ? 1 : 7.5);
      const phase = p.state;
      await new Promise(r => setTimeout(r, 0)); // let the observer deliver
      if (clockNotices !== Number(seatFirst)) throw Error('unexpected clock message count ' + clockNotices);
      if (offers !== 1 || !visible(H.hintEl) || !H.hintEl.innerText.includes('Extra job')) throw Error('missing gravel hint in ' + phase);
      const r = H.hintEl.getBoundingClientRect();
      if (r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) throw Error('hint outside viewport');
      H.banner('Delivery!', 'Ready', 1);
      if (visible(H.hintEl)) throw Error('hint still visible when banner starts');
      g.resumeSeat(g.mixer);
      await run(0.5);
      g.resumeSeat(g.truck);
      await run(2);
      if (offers !== 1 || !J.stats.gravelTold) throw Error('offer count ' + offers);
      return phase;
    }, touch);
    assert.equal(phase, touch ? 'pour' : 'delivery');
    assert.deepEqual(errors, []);
    console.log(width + 'x' + height, phase, 'one gravel hint, clear of banners');
  } finally {
    await browser.close();
  }
}
