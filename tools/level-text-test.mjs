// What a level-up says, level 1 to 23 one by one and in every possible jump, in all languages: "new rank"
// exactly when the name changes, otherwise the way to the next name with its equipment, behind the last name
// only the bonus. The money and the order of everything around it stay. Run from tools/test-unit.mjs.
import assert from 'node:assert/strict';
import { Meta } from '../src/game/meta.js';
import { formatMoney } from '../src/core/util.js';
import { LANGS, setLang, t } from '../src/core/i18n.js';

// written out here on purpose: what the player is promised
const RANKS = [
  [1, 'Apprentice'], [2, 'Labourer'], [4, 'Operator', 'Side stripes'], [6, 'Foreman', 'Roof light bar'], [9, 'Site Manager', 'Guards in your fleet paint'],
  [12, 'Contractor', 'Chrome trim'], [16, 'Developer', 'Company sign'], [21, 'Tycoon', 'Gold edging'],
];
const TOP = 23;
const earnedFor = (level) => Math.ceil(4000 * (level - 1) ** 1.6) + 1;
const rankAt = (level) => RANKS.filter(([from]) => from <= level).pop();

function levelUp(from, to, mult = 1) {
  const log = [], waiting = [], original = globalThis.setTimeout;
  const jobs = { money: 0, earned: earnedFor(to), stats: {}, payMultiplier: () => mult };
  const g = {
    jobs, save: { mark: () => log.push('save') }, sdk: { happytime: () => log.push('happytime') }, applyRank: () => log.push('gear'),
    audio: { play: (id) => log.push('sound ' + id) },
    hud: {
      reward: (kind, show) => { log.push('queue ' + kind); waiting.push(show); },
      banner: (title, text, time, good) => log.push({ title, text, time, good }),
      toast: (title, text) => log.push('toast ' + title),
    },
  };
  const meta = new Meta(g);
  meta.rankShown = from;
  globalThis.setTimeout = (run) => { waiting.push(run); return 0; };
  try {
    meta.checkRank();
    meta.checkRank(); // a second later: nothing new
    while (waiting.length) waiting.shift()();
  } finally {
    globalThis.setTimeout = original;
  }
  const said = log.filter((x) => x.title);
  assert.equal(said.length, 1, `${from} to ${to}: one banner`);
  return { ...said[0], paid: jobs.money, log: log.map((x) => (x.title ? 'banner' : x)) };
}

try {
  let named = 0;
  for (const [lang] of LANGS) {
    setLang(lang);
    for (let from = 1; from < TOP; from++) for (let to = from + 1; to <= TOP; to++) {
      const { title, text, time, good, paid, log } = levelUp(from, to), at = `${lang}, level ${from} to ${to}: ${text}`;
      let bonus = 0;
      for (let level = from + 1; level <= to; level++) bonus += level * 500;
      assert.equal(paid, bonus, at);
      const v = formatMoney(bonus), rank = rankAt(to), next = RANKS.find(([level]) => level > to);
      const lines = [];
      if (rank !== rankAt(from)) {
        if (lang === 'en' && to === from + 1) named++;
        const kit = RANKS.filter(([level, , piece]) => piece && level > from && level <= to).map(([, , piece]) => t(piece)).join(', ');
        lines.push(t('Your new rank: {rank}. Bonus: {v}', { rank: t(rank[1]), v }));
        if (kit) lines.push(t('New on all your machines: {kit}', { kit }));
      } else {
        lines.push(t('Bonus: {v}', { v }));
        const n = next && next[0] - to;
        if (next) lines.push(t(n === 1 ? '1 more level to {rank}: {kit}' : '{n} more levels to {rank}: {kit}', { n, rank: t(next[1]), kit: t(next[2]) }));
      }
      assert.equal(text, lines.join('\n'), at);
      assert.ok(title === t('Level {n}!', { n: to }) && good, at);
      assert.equal(time, lines.length > 1 ? 5 : 3.5, at);
      assert.ok(!/[{}]|undefined|null|NaN/.test(text), at);
      assert.deepEqual(log, ['gear', 'happytime', 'queue banner', 'save', 'banner', 'sound fanfare', `toast +${v}`, 'sound cash'], at);
    }
  }
  assert.equal(named, 7, 'seven level-ups bring a new name');

  // the same in plain words, as the player reads it
  setLang('en');
  const say = (from, to) => levelUp(from, to).text;
  assert.equal(say(1, 2), 'Your new rank: Labourer. Bonus: $1,000');
  assert.equal(say(2, 3), 'Bonus: $1,500\n1 more level to Operator: Side stripes');
  assert.equal(say(3, 4), 'Your new rank: Operator. Bonus: $2,000\nNew on all your machines: Side stripes');
  assert.equal(say(6, 7), 'Bonus: $3,500\n2 more levels to Site Manager: Guards in your fleet paint');
  assert.equal(say(16, 19), 'Bonus: $27,000\n2 more levels to Tycoon: Gold edging');
  assert.equal(say(21, 22), 'Bonus: $11,000');
  assert.equal(levelUp(2, 3, 1.25).text.split('\n')[0], 'Bonus: $1,875', 'what a later valley pays');
  setLang('de');
  assert.match(say(2, 3), /^Bonus: .+\nNoch 1 Level bis zum Rang Maschinist: Seitenstreifen$/);
  setLang('es');
  assert.match(say(6, 7), /\nTe faltan 2 niveles para ser Jefe de obra: /);
  console.log('level-up texts passed');
} finally {
  setLang('en');
}
