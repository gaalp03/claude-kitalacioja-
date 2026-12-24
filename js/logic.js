// Tiszta számítások: dátum, kalória, napi haladás, sorozat. Nincs DOM, így Node-ból tesztelhető.

/* ---------- Dátum (mindig helyi idő szerint, 'ÉÉÉÉ-HH-NN' kulccsal) ---------- */

const pad = n => String(n).padStart(2, '0');
export const toKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const toDate = key => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
};
export const today = () => toKey(new Date());
export const addDays = (key, n) => {
  const d = toDate(key);
  d.setDate(d.getDate() + n);
  return toKey(d);
};
export const diffDays = (a, b) => Math.round((toDate(b) - toDate(a)) / 864e5);
export const isKey = key => /^\d{4}-\d{2}-\d{2}$/.test(key) && toKey(toDate(key)) === key;
export const weekday = key => (toDate(key).getDay() + 6) % 7; // hétfő = 0
export const weekStart = key => addDays(key, -weekday(key));

/* ---------- Számformázás ---------- */

export const fmt = (n, digits = 1) =>
  Number(n).toLocaleString('hu-HU', { maximumFractionDigits: digits });
export const signed = (n, digits = 1) => {
  const r = Number(n.toFixed(digits));
  return r === 0 ? '0' : (r > 0 ? '+' : '−') + fmt(Math.abs(r), digits);
};
export const parseNum = text => {
  const n = parseFloat(String(text).replace(/\s/g, '').replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};

/* ---------- Séta ---------- */

// Tempós séta sík terepen: 5,6 km/h, 4,3 MET; egy lépés kb. 0,71 m.
const KMH = 5.6;
const MET = 4.3;
const STEPS_PER_KM = 1400;

export const UNITS = {
  min: { label: 'Perc', unit: 'perc', step: 5, max: 600, digits: 0 },
  km: { label: 'Km', unit: 'km', step: 0.5, max: 60, digits: 1 },
  steps: { label: 'Lépés', unit: 'lépés', step: 500, max: 80000, digits: 0 },
};

const toKm = { min: v => (v / 60) * KMH, km: v => v, steps: v => v / STEPS_PER_KM };
const fromKm = { min: k => (k / KMH) * 60, km: k => k, steps: k => k * STEPS_PER_KM };

// A legpontosabb megadott adatból számol: km, aztán lépés, végül perc.
export const walkKm = walk => {
  const unit = ['km', 'steps', 'min'].find(u => walk?.[u] > 0);
  return unit ? toKm[unit](walk[unit]) : 0;
};
export const walkIn = (walk, unit) => (walk?.[unit] > 0 ? walk[unit] : fromKm[unit](walkKm(walk)));
export const walkKcal = (walk, weight) => Math.round((walkKm(walk) / KMH) * MET * weight);
export const walkRatio = (walk, goals) =>
  Math.min(1, Math.max(0, ...Object.keys(UNITS).map(u => (walk?.[u] || 0) / goals[u])));

/* ---------- Napi haladás ---------- */

export const FOOD = [
  { id: 'noSoda', label: 'Nem ittam cukros üdítőt' },
  { id: 'noSnack', label: 'Nem nassoltam' },
  { id: 'protein', label: 'Ettem fehérjét és zöldséget' },
];
export const ITEM_COUNT = FOOD.length + 3; // + séta, víz, alvás

export function dayStatus(day, settings) {
  const parts = {
    walk: walkRatio(day?.walk, settings.walkGoal),
    water: Math.min(1, (day?.water || 0) / settings.waterGoal),
    sleep: Math.min(1, (day?.sleep || 0) / settings.sleepGoal),
  };
  for (const f of FOOD) parts[f.id] = day?.[f.id] ? 1 : 0;
  const values = Object.values(parts);
  const done = values.filter(v => v >= 1).length;
  const sum = values.reduce((a, b) => a + b, 0);
  return {
    parts,
    done,
    // 100% csak akkor, ha tényleg minden megvan.
    percent: done === values.length ? 100 : Math.min(99, Math.floor((sum / values.length) * 100)),
    complete: done >= settings.dayGoal,
  };
}

// A mai, még nem teljes nap nem töri meg a sorozatot.
export function streak(days, settings, now = today()) {
  const ok = key => dayStatus(days[key], settings).complete;
  let key = ok(now) ? now : addDays(now, -1);
  let n = 0;
  while (ok(key)) {
    n++;
    key = addDays(key, -1);
  }
  return n;
}

export function bestStreak(days, settings) {
  let best = 0, run = 0, prev = null;
  for (const key of Object.keys(days).sort()) {
    if (!dayStatus(days[key], settings).complete) continue;
    run = prev && diffDays(prev, key) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = key;
  }
  return best;
}

export function weekWorkouts(days, key) {
  const start = weekStart(key);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i)).filter(k => days[k]?.workout).length;
}

/* ---------- 30 napos kör ---------- */

export const PERIOD = 30;
export const periodOf = (startDate, key) => Math.floor(diffDays(startDate, key) / PERIOD);
export const periodDays = (startDate, n) =>
  Array.from({ length: PERIOD }, (_, i) => addDays(startDate, n * PERIOD + i));

/* ---------- Mérések ---------- */

export const lastMeasure = (measures, field) =>
  Object.keys(measures).filter(k => !field || measures[k][field]).sort().at(-1) || null;
export function measureDue(measures, now = today()) {
  const last = lastMeasure(measures);
  return last ? Math.max(0, 7 - diffDays(last, now)) : 0;
}

// Fogyási ütem havi (30 napos) értékre vetítve; egy hétnél rövidebb adatból nem számol.
export function monthlyPace(points) {
  if (points.length < 2) return null;
  const a = points[0], b = points.at(-1);
  const span = diffDays(a.key, b.key);
  return span < 7 ? null : ((b.value - a.value) / span) * PERIOD;
}

/* ---------- Edzés ---------- */

export const EXERCISES = {
  squat: { names: ['Guggolás'], type: 'reps', value: 15, step: 1, min: 3, max: 100 },
  pushup: { names: ['Fekvőtámasz'], type: 'reps', value: 10, step: 1, min: 1, max: 100 },
  plank: { names: ['Plank'], type: 'time', value: 30, step: 5, min: 10, max: 300 },
  abs: { names: ['Hasprés', 'Lábemelés'], type: 'reps', value: 15, step: 1, min: 3, max: 100 },
};
export const EXERCISE_IDS = Object.keys(EXERCISES);

export const exerciseName = (id, plan) => EXERCISES[id].names[id === 'abs' && plan.legRaise ? 1 : 0];

export function buildSteps(plan) {
  const steps = [];
  for (let round = 1; round <= plan.rounds; round++) {
    for (const id of EXERCISE_IDS) {
      if (steps.length) steps.push({ kind: 'rest', id, round, seconds: plan.rest });
      const { type } = EXERCISES[id];
      steps.push({ kind: type, id, round, [type === 'time' ? 'seconds' : 'reps']: plan[id] });
    }
  }
  return steps;
}

// Ismétlésenként kb. 4 mp, időre végzett gyakorlat előtt 5 mp felkészülés.
export const PREP = 5;
export const planMinutes = plan =>
  Math.round(buildSteps(plan).reduce(
    (sum, s) => sum + (s.kind === 'reps' ? s.reps * 4 : s.seconds + (s.kind === 'time' ? PREP : 0)), 0) / 60);
