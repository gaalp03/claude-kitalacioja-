// Játék beállítások, konstansok és mentés (localStorage)

export const BALL_R = 0.105;        // röplabda sugara (m) – kerület ~66 cm
export const GRAVITY = 9.81;
// Légellenállás: 0.5 * rho * Cd * A / m  (rho=1.2, Cd≈0.47, A=π·r², m=0.27 kg)
// Kicsit kisebbre vesszük, hogy VR-ban jobban irányítható legyen.
export const DRAG_K = 0.028;

// Pálya mód: kicsi (a szobádhoz igazított térfél) vagy teljes (szabványos 16×8 m strandpálya)
export const COURT_MODES = {
  small: { label: 'Kicsi (a szobádhoz)', short: 'KICSI' },
  full:  { label: 'Teljes (16×8 m)', short: 'TELJES' },
};
export const FULL_COURT = { w: 8.0, d: 8.0 };

// A kicsi pálya méretei
export const COURT_PRESETS = {
  auto:   { label: 'Automatikus (játéktér)', w: 3.5, d: 3.0 },
  small:  { label: 'Kicsi szoba 2,5×2,5 m', w: 2.5, d: 2.5 },
  medium: { label: 'Közepes 3,5×3 m', w: 3.5, d: 3.0 },
  large:  { label: 'Nagy 4,5×4 m', w: 4.5, d: 4.0 },
};

export const NET_HEIGHTS = {
  low:      { label: 'Alacsony 1,80 m', h: 1.8 },
  medium:   { label: 'Közepes 2,00 m', h: 2.0 },
  women:    { label: 'Női 2,24 m', h: 2.24 },
  official: { label: 'Férfi 2,43 m', h: 2.43 },
};

export const DIFFICULTIES = {
  easy: {
    label: 'Könnyű',
    timeScale: 0.62,     // lassított idő – több időd van mozogni
    assist: 0.7,         // ütés-rásegítés (0..1)
    rescue: 0.95,        // esély, hogy a hálóba/rossz irányba menő ütést átsegíti a hálón
    reach: 0.035,        // kéz ütközési sugár növelés
    aiSpeed: 2.0,        // AI futási sebesség (m/s, játékidőben)
    aiReaction: 0.35,
    aiError: 0.2,        // AI hibázási esély
    aiAttack: 0.15,      // esély, hogy 3 érintéssel támad (nyit-feladás-leütés)
    aiSpike: 0.0,        // leütés esélye a támadáson belül
    spread: [0.25, 0.9], // mennyire messze üt tőled az AI (m)
    lobTime: [1.5, 1.9],
  },
  normal: {
    label: 'Közepes',
    timeScale: 0.78,
    assist: 0.5,
    rescue: 0.75,
    reach: 0.02,
    aiSpeed: 2.8,
    aiReaction: 0.25,
    aiError: 0.12,
    aiAttack: 0.5,
    aiSpike: 0.45,
    spread: [0.5, 1.5],
    lobTime: [1.25, 1.6],
  },
  hard: {
    label: 'Nehéz',
    timeScale: 0.93,
    assist: 0.25,
    rescue: 0.35,
    reach: 0.01,
    aiSpeed: 3.8,
    aiReaction: 0.17,
    aiError: 0.06,
    aiAttack: 0.8,
    aiSpike: 0.75,
    spread: [0.8, 2.3],
    lobTime: [1.05, 1.4],
  },
};

export const QUALITY = {
  auto: { label: 'Automatikus' },
  high: { label: 'Magas (árnyék, bloom)' },
  normal: { label: 'Alap (gyorsabb)' },
};

export const TIMES = {
  sunset: { label: 'Naplemente' },
  night: { label: 'Éjszakai fények' },
};

/** Ha 'auto', a böngészőből tippeljük meg: Quest 3 / Pro / PC = magas, régebbi headsetek = alap. */
export function resolveQuality(q) {
  if (q !== 'auto') return q;
  const ua = navigator.userAgent || '';
  if (/Quest 3|Quest Pro/i.test(ua)) return 'high';
  if (/Quest|Pico|Android|Mobile/i.test(ua)) return 'normal';
  return 'high';
}

export const POINT_TARGETS = [11, 15, 21, 25];
export const SET_COUNTS = [1, 3];

const DEFAULTS = {
  difficulty: 'normal',
  courtMode: 'small', // 'small' | 'full'
  court: 'auto',
  net: 'medium',
  points: 15,
  sets: 1,
  marker: true,       // becsapódás jelző
  locomotion: false,  // joystick mozgás (alapból KI – mozogj a valóságban!)
  sound: true,
  quality: 'auto',
  time: 'sunset',
};

const KEY = 'vr-roplabda-settings-v1';
const BEST_KEY = 'vr-roplabda-best-v1';

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    const s = { ...DEFAULTS, ...JSON.parse(raw) };
    if (!DIFFICULTIES[s.difficulty]) s.difficulty = DEFAULTS.difficulty;
    if (s.court === 'full') { s.courtMode = 'full'; s.court = DEFAULTS.court; } // régi mentés
    if (!COURT_MODES[s.courtMode]) s.courtMode = DEFAULTS.courtMode;
    if (!COURT_PRESETS[s.court]) s.court = DEFAULTS.court;
    if (!NET_HEIGHTS[s.net]) s.net = DEFAULTS.net;
    if (!POINT_TARGETS.includes(s.points)) s.points = DEFAULTS.points;
    if (!SET_COUNTS.includes(s.sets)) s.sets = DEFAULTS.sets;
    if (!QUALITY[s.quality]) s.quality = DEFAULTS.quality;
    if (!TIMES[s.time]) s.time = DEFAULTS.time;
    return s;
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* privát mód */ }
}

export function loadBest() {
  try { return { training: 0, keepup: 0, wins: 0, ...JSON.parse(localStorage.getItem(BEST_KEY) || '{}') }; }
  catch { return { training: 0, keepup: 0, wins: 0 }; }
}

export function saveBest(b) {
  try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch { /* ignore */ }
}

/** Joystick mozgás: teljes pályán mindig bekapcsol (szobában nem lehet 8 métert gyalogolni). */
export function locomotionOn(s) {
  return !!s.locomotion || s.courtMode === 'full';
}

export function cycle(list, current, dir = 1) {
  const i = list.indexOf(current);
  return list[(i + dir + list.length) % list.length];
}
