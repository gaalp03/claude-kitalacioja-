// Állapot + localStorage. Minden módosítás az update()-en megy át, és azonnal mentődik.
import { useState, useEffect } from '../vendor/preact-htm.js';
import { today, isKey, lastMeasure, EXERCISES, EXERCISE_IDS, UNITS, FOOD } from './logic.js';

const KEY = 'rutin30';
const APP = 'rutin30';

/* ---------- Alapértékek és ellenőrzés ---------- */

export const LIMITS = {
  weight: [30, 250], waist: [40, 200], waterGoal: [500, 6000], glass: [100, 1000],
  sleepGoal: [4, 12], dayGoal: [3, 6], weeklyWorkouts: [1, 7], rounds: [1, 8], rest: [10, 180],
};

export const defaults = () => ({
  settings: {
    startDate: today(),
    weight: 64,
    walkGoal: { min: 45, km: 5, steps: 8000 },
    walkUnit: 'min',
    waterGoal: 2000,
    glass: 250,
    sleepGoal: 7,
    dayGoal: 5,
    weeklyWorkouts: 3,
    sound: true,
    vibrate: true,
  },
  plan: {
    rounds: 3,
    rest: 45,
    legRaise: false,
    ...Object.fromEntries(EXERCISE_IDS.map(id => [id, EXERCISES[id].value])),
  },
  days: {},
  measures: {},
});

const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const num = (v, [min, max], fallback) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : fallback;
const bool = (v, fallback) => (typeof v === 'boolean' ? v : fallback);

// Bármilyen (régi, hiányos vagy kézzel szerkesztett) adatból érvényes állapotot csinál.
export function normalize(raw) {
  const out = defaults();
  if (!isObj(raw)) return out;

  const s = isObj(raw.settings) ? raw.settings : {};
  const d = out.settings;
  for (const k of ['weight', 'waterGoal', 'glass', 'sleepGoal', 'dayGoal', 'weeklyWorkouts']) d[k] = num(s[k], LIMITS[k], d[k]);
  for (const u of Object.keys(UNITS)) d.walkGoal[u] = num(s.walkGoal?.[u], [UNITS[u].step, UNITS[u].max], d.walkGoal[u]);
  for (const k of ['sound', 'vibrate']) d[k] = bool(s[k], d[k]);
  if (Object.hasOwn(UNITS, s.walkUnit)) d.walkUnit = s.walkUnit;
  if (typeof s.startDate === 'string' && isKey(s.startDate)) d.startDate = s.startDate;

  const p = isObj(raw.plan) ? raw.plan : {};
  for (const k of ['rounds', 'rest']) out.plan[k] = num(p[k], LIMITS[k], out.plan[k]);
  for (const id of EXERCISE_IDS) out.plan[id] = num(p[id], [EXERCISES[id].min, EXERCISES[id].max], out.plan[id]);
  out.plan.legRaise = bool(p.legRaise, false);

  for (const [key, v] of Object.entries(isObj(raw.days) ? raw.days : {})) {
    if (!isKey(key) || !isObj(v)) continue;
    const day = {};
    const walk = {};
    for (const u of Object.keys(UNITS)) {
      const n = num(v.walk?.[u], [0, UNITS[u].max], 0);
      if (n) walk[u] = n;
    }
    if (Object.keys(walk).length) day.walk = walk;
    for (const f of FOOD) if (v[f.id] === true) day[f.id] = true;
    const water = num(v.water, [0, 10000], 0);
    const sleep = num(v.sleep, [0, 24], 0);
    if (water) day.water = water;
    if (sleep) day.sleep = sleep;
    if (isObj(v.workout)) day.workout = { min: num(v.workout.min, [0, 600], 0), rounds: num(v.workout.rounds, [0, 8], 0) };
    if (Object.keys(day).length) out.days[key] = day;
  }

  for (const [key, v] of Object.entries(isObj(raw.measures) ? raw.measures : {})) {
    if (!isKey(key) || !isObj(v)) continue;
    const m = {};
    for (const k of ['weight', 'waist']) {
      const n = num(v[k], LIMITS[k], null);
      if (n !== null) m[k] = n;
    }
    if (Object.keys(m).length) out.measures[key] = m;
  }
  return out;
}

/* ---------- Tárolás ---------- */

let state;
let saveFailed = false;
const listeners = new Set();
const emit = () => listeners.forEach(fn => fn());

function read() {
  let text = null;
  try {
    text = localStorage.getItem(KEY);
    return normalize(text ? JSON.parse(text) : null);
  } catch {
    // Sérült mentés: félretesszük, hogy ne vesszen el nyomtalanul.
    try { if (text) localStorage.setItem(KEY + '.serult', text); } catch {}
    return defaults();
  }
}

function write() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    saveFailed = false;
  } catch {
    saveFailed = true;
  }
}

export function init() {
  state = read();
  write(); // a kezdőnap már az első megnyitáskor rögzüljön
  addEventListener('storage', e => {
    if (e.key === KEY || e.key === null) { state = read(); emit(); }
  });
  navigator.storage?.persist?.().catch(() => {});
}

export const getState = () => state;
export const hasSaveError = () => saveFailed;

export function replace(next) {
  state = next;
  write();
  emit();
}

export function update(fn) {
  const next = structuredClone(state);
  fn(next);
  replace(next);
}

export const updateDay = (key, fn) =>
  update(s => {
    const day = (s.days[key] ??= {});
    fn(day);
    for (const [k, v] of Object.entries(day)) if (!v) delete day[k];
    if (!Object.keys(day).length) delete s.days[key];
  });

export function saveMeasure(key, m) {
  update(s => {
    s.measures[key] = m;
    // A legfrissebb mért súllyal számolja tovább a kalóriát.
    const last = lastMeasure(s.measures, 'weight');
    if (last) s.settings.weight = s.measures[last].weight;
  });
}

export function useStore() {
  const [, tick] = useState(0);
  useEffect(() => {
    const fn = () => tick(n => n + 1);
    listeners.add(fn);
    return () => listeners.delete(fn);
  }, []);
  return state;
}

/* ---------- Biztonsági mentés ---------- */

export const exportText = () =>
  JSON.stringify({ app: APP, version: 1, exported: new Date().toISOString(), ...state }, null, 2);

export function parseBackup(text) {
  let raw;
  try { raw = JSON.parse(text); } catch { throw new Error('Ez nem érvényes JSON.'); }
  if (!isObj(raw) || raw.app !== APP) throw new Error('Ez nem a Rutin 30 mentése.');
  return normalize(raw);
}

/* ---------- Félbehagyott edzés ---------- */

const ACTIVE = KEY + '.edzes';
export const session = {
  get() {
    try {
      const a = JSON.parse(localStorage.getItem(ACTIVE));
      return isObj(a) && Number.isInteger(a.i) && Date.now() - a.startedAt < 2 * 36e5 ? a : null;
    } catch { return null; }
  },
  set(a) { try { localStorage.setItem(ACTIVE, JSON.stringify(a)); } catch {} },
  clear() { try { localStorage.removeItem(ACTIVE); } catch {} },
};
