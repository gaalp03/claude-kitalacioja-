import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import * as L from '../js/logic.js';
import { normalize, defaults, parseBackup } from '../js/store.js';
import { check } from '../tools/version.js';

const settings = defaults().settings;
const full = { walk: { min: 45 }, water: 2000, sleep: 7, noSoda: true, noSnack: true, protein: true };

test('dátum: hónap- és óraátállítás-határon is jól lép', () => {
  assert.equal(L.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(L.addDays('2026-03-28', 2), '2026-03-30');
  assert.equal(L.diffDays('2026-10-20', '2026-10-30'), 10);
  assert.equal(L.weekday('2026-12-24'), 3);
  assert.equal(L.weekStart('2026-12-27'), '2026-12-21');
  assert.equal(L.isKey('2026-02-30'), false);
});

test('séta: a perc, km és lépés egymással összevethető, a kalória a súllyal nő', () => {
  assert.equal(L.walkKcal({ min: 60 }, 64), 275);
  assert.equal(L.walkKcal({ km: 5.6 }, 64), 275);
  assert.equal(L.walkKcal({ min: 60 }, 80), 344);
  assert.equal(L.walkKcal(undefined, 64), 0);
  assert.ok(Math.abs(L.walkKm({ steps: 8000 }) - 5.7) < 0.1);
  assert.equal(L.walkKm({ min: 60, km: 4 }), 4); // a km pontosabb
});

test('napi haladás: 100% csak akkor, ha minden megvan', () => {
  assert.deepEqual(L.dayStatus(undefined, settings).percent, 0);
  assert.equal(L.dayStatus(full, settings).percent, 100);
  const almost = L.dayStatus({ ...full, water: 1999 }, settings);
  assert.equal(almost.percent, 99);
  assert.equal(almost.done, 5);
  assert.equal(almost.complete, true);
  assert.equal(L.dayStatus({ ...full, water: 0, sleep: 5 }, settings).complete, false);
});

test('bármelyik sétacél elérése elég', () => {
  assert.equal(L.walkRatio({ km: 5 }, settings.walkGoal), 1);
  assert.equal(L.walkRatio({ steps: 8000 }, settings.walkGoal), 1);
  assert.ok(L.walkRatio({ min: 44 }, settings.walkGoal) < 1);
});

test('sorozat: a mai befejezetlen nap nem töri meg, a kihagyott igen', () => {
  const days = { '2026-12-20': full, '2026-12-22': full, '2026-12-23': full };
  assert.equal(L.streak(days, settings, '2026-12-24'), 2);
  assert.equal(L.streak({ ...days, '2026-12-24': full }, settings, '2026-12-24'), 3);
  assert.equal(L.streak(days, settings, '2026-12-25'), 0);
  assert.equal(L.bestStreak(days, settings), 2);
});

test('30 napos körök', () => {
  assert.equal(L.periodOf('2026-12-01', '2026-12-30'), 0);
  assert.equal(L.periodOf('2026-12-01', '2026-12-31'), 1);
  assert.equal(L.periodOf('2026-12-01', '2026-11-30'), -1);
  assert.equal(L.periodDays('2026-12-01', 0).at(-1), '2026-12-30');
});

test('mérés esedékessége és havi ütem', () => {
  assert.equal(L.measureDue({}, '2026-12-24'), 0);
  assert.equal(L.measureDue({ '2026-12-20': { weight: 64 } }, '2026-12-24'), 3);
  assert.equal(L.measureDue({ '2026-12-01': { weight: 64 } }, '2026-12-24'), 0);
  assert.equal(L.monthlyPace([{ key: '2026-12-01', value: 64 }, { key: '2026-12-04', value: 63 }]), null);
  assert.equal(L.monthlyPace([{ key: '2026-12-01', value: 64 }, { key: '2026-12-16', value: 63 }]), -2);
});

test('edzés: 3 kör × 4 gyakorlat, köztük pihenő, a végén nem', () => {
  const { plan } = defaults();
  const steps = L.buildSteps(plan);
  assert.equal(steps.filter(s => s.kind !== 'rest').length, 12);
  assert.equal(steps.filter(s => s.kind === 'rest').length, 11);
  assert.notEqual(steps.at(-1).kind, 'rest');
  assert.deepEqual(steps[4], { kind: 'time', id: 'plank', round: 1, seconds: 30 });
  assert.ok(Math.abs(L.planMinutes(plan) - 20) <= 3);
});

test('számbevitel tizedesvesszővel', () => {
  assert.equal(L.parseNum('5,2'), 5.2);
  assert.equal(L.parseNum('8 000'), 8000);
  assert.equal(L.parseNum('abc'), null);
});

test('import: a hibás adat kiesik, a jó megmarad', () => {
  const s = normalize({
    settings: { weight: 9999, waterGoal: 'sok', walkUnit: 'constructor', startDate: '2026-02-31' },
    plan: { squat: 20, rounds: -1 },
    days: { '2026-12-01': { ...full, workout: { min: 18, rounds: 3 }, extra: '<b>' }, rossz: full, '2026-12-02': { noSoda: 'igen' } },
    measures: { '2026-12-01': { weight: 64, waist: 'x' }, '2026-12-02': {} },
  });
  assert.equal(s.settings.weight, 250);
  assert.equal(s.settings.waterGoal, 2000);
  assert.equal(s.settings.walkUnit, 'min');
  assert.equal(s.plan.squat, 20);
  assert.equal(s.plan.rounds, 1);
  assert.deepEqual(s.days, { '2026-12-01': { ...full, workout: { min: 18, rounds: 3 } } });
  assert.deepEqual(s.measures, { '2026-12-01': { weight: 64 } });
  assert.deepEqual(normalize(s), s);
  assert.throws(() => parseBackup('{'), /JSON/);
  assert.throws(() => parseBackup('{"a":1}'), /Rutin 30/);
});

test('service worker: minden fájl benne van és a verzió friss (npm run sw)', () => {
  const { files, expected, actual } = check();
  for (const f of readdirSync(new URL('../js', import.meta.url))) assert.ok(files.includes(`js/${f}`), f);
  assert.equal(actual, expected);
});
