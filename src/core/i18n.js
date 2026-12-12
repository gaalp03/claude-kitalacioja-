// Localisation. The English source text is the key; a missing translation falls back to English,
// so the game never shows a raw key. `{name}` placeholders are filled from the vars object.
// The language is fixed for a page load (changing it in Settings reloads the game).
// tk() only marks a string for tools/i18n-check.mjs where the text is translated later with t().
import pt from '../lang/pt.js';
import es from '../lang/es.js';
import de from '../lang/de.js';
import fr from '../lang/fr.js';
import it from '../lang/it.js';

export const LANGS = [
  ['en', 'English'],
  ['pt', 'Português'],
  ['es', 'Español'],
  ['de', 'Deutsch'],
  ['fr', 'Français'],
  ['it', 'Italiano'],
];
const DICTS = { pt, es, de, fr, it };

let cur = 'en';
let dict = null;

export function setLang(id) {
  cur = DICTS[id] ? id : 'en';
  dict = DICTS[cur] || null;
  try { document.documentElement.lang = cur; } catch (_) { /* no document */ }
}

export function lang() {
  return cur;
}

// first supported language among the candidates ('pt-BR', 'de_DE', 'auto' ...), else English
export function pickLang(...cands) {
  for (const c of cands) {
    if (!c || c === 'auto') continue;
    const id = String(c).toLowerCase().slice(0, 2);
    if (id === 'en' || DICTS[id]) return id;
  }
  return 'en';
}

export function t(s, vars) {
  let out = (dict && dict[s]) || s;
  if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  return out;
}

export const tk = (s) => s;
