// The career card: all named ranks with their equipment at any level, and the way there and back from the
// calendar. With a gamepad: tools/pad-menu-test.mjs. Run from tools/test-unit.mjs (plain Node, no renderer).
import assert from 'node:assert/strict';
import { Meta, rankFor } from '../src/game/meta.js';
import { Menus } from '../src/ui/menus.js';
import { ICON } from '../src/ui/glyphs.js';
import { formatMoney } from '../src/core/util.js';
import { RANK_GEAR } from '../src/vehicles/rank-gear.js';
import { El, makeDocument } from './mini-dom.mjs';

const RANKS = [[1, 'Apprentice'], [2, 'Labourer'], [4, 'Operator'], [6, 'Foreman'], [9, 'Site Manager'], [12, 'Contractor'], [16, 'Developer'], [21, 'Tycoon']];
const needs = (level) => 4000 * (level - 1) ** 1.6;
const before = new Map();
for (const [name, value] of Object.entries({ window: new EventTarget(), document: makeDocument(), location: { reload() {} } })) {
  before.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
  Object.defineProperty(globalThis, name, { value, configurable: true });
}

function career(earned) {
  const g = {
    jobs: { money: 0, earned, cycle: 0, stats: {}, plots: [], finds: [], payMultiplier: () => 1, findPlace: () => null },
    upgrades: {}, ownedPaints: ['yellow'], paint: 'yellow', sdk: { active: false, happytime() {} }, hud: { toast() {}, banner() {}, refreshMeta() {} },
    save: { mark() {} }, setPaused(on) { this.paused = on; }, vehicles: [],
  };
  g.meta = new Meta(g);
  g.meta.start(true);
  g.menus = new Menus(g);
  g.menus.box.view = 360;
  return g;
}

try {
  // level, ranks held so far, pieces worn, the level the bar leads to
  for (const [level, reached, worn, to] of [[1, 1, 0, 2], [2, 2, 0, 4], [4, 3, 1, 6], [8, 4, 2, 9], [9, 5, 3, 12], [20, 7, 5, 21], [21, 8, 6, 22], [30, 8, 6, 31]]) {
    const at = `level ${level}`, earned = level === 1 ? 0 : Math.ceil(needs(level)) + 100, g = career(earned), { menus } = g, { box } = menus;
    assert.equal(rankFor(earned).level, level);
    menus.openCareer();
    assert.equal(menus.open, 'career');
    const rows = box.querySelectorAll('.cr'), one = (r, sel) => r.querySelector(sel);
    assert.deepEqual(rows.map((r) => [one(r, '.cr-lv').textContent, one(r, 'b').textContent]), RANKS.map(([n, name]) => ['level ' + n, name]), at);
    rows.forEach((r, i) => {
      const kit = RANK_GEAR.find((p) => p.level === RANKS[i][0]);
      assert.equal(one(r, 'span').textContent, kit ? kit.title : 'No equipment yet');
      assert.ok(one(r, '.md-ic').querySelector('svg'), 'a drawing for each');
      assert.equal(!!one(r, '.md-r').querySelector('svg'), !!kit && kit.level <= level, `${at}: tick on ${RANKS[i][1]}`);
    });
    assert.equal(box.querySelectorAll('.md-r svg').length, worn, at);
    const now = rows.filter((r) => r.classList.contains('now'));
    assert.deepEqual(now.map((r) => rows.indexOf(r)), [reached - 1], `${at}: one current rank`);
    assert.equal(now[0].getAttribute('aria-current'), 'step');
    assert.equal(box.querySelectorAll('.bar').length, 1);
    assert.equal(one(now[0], '.cr-to').textContent, `${formatMoney(needs(to) - earned)} more earnings to level ${to}`);
    const { progress } = g.meta.career()[reached - 1], from = needs(level > 21 ? level : RANKS[reached - 1][0]);
    assert.ok(Math.abs(progress - (earned - from) / (needs(to) - from)) < 1e-9 && progress >= 0 && progress < 1);
  }
  assert.equal(new Set(RANK_GEAR.map((p) => ICON[p.id])).size, 6, 'six different drawings');

  // a level reached a moment ago: its piece gets the tick when the machines wear it
  {
    const g = career(0);
    g.jobs.earned = needs(4) + 1;
    assert.deepEqual(g.meta.career().filter((r) => r.now || r.worn).map((r) => [r.name, r.worn]), [['Operator', false]]);
    g.meta.checkRank();
    assert.deepEqual(g.meta.career().filter((r) => r.worn).map((r) => r.kit.id), ['stripes']);
  }

  // there and back: to the line it was opened from, the welcome card stays one, nothing is paid
  for (const [id, card] of [['d-career', 'career'], ['d-medals', 'medals']]) for (const welcome of [true, false]) {
    const g = career(30000), { menus } = g, { box } = menus, title = () => menus.header.querySelector('h2').textContent;
    menus.openDaily(welcome);
    const was = title(), html = box.textContent;
    box.scrollTop = 200;
    const { scrollTop } = box;
    assert.ok(scrollTop > 0);
    box.querySelector('#' + id).click();
    assert.deepEqual([menus.open, box.scrollTop], [card, 0]);
    box.querySelector('#m-back').click();
    assert.deepEqual([menus.open, title(), box.scrollTop, box.textContent], ['daily', was, scrollTop, html]);
    assert.deepEqual([g.jobs.money, g.meta.canClaimDaily(), g.paused], [0, true, true]);
    menus.close();
    assert.equal(g.paused, false);
  }
} finally {
  for (const [name, d] of before) if (d) Object.defineProperty(globalThis, name, d); else delete globalThis[name];
}
