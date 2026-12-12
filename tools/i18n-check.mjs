// Lists every translatable text (t('...') and tk('...') in src/) and checks each language file
// in src/lang/ for missing, unused and placeholder-mismatched entries.
// Usage: node tools/i18n-check.mjs            report, exit code 1 on missing entries
//        node tools/i18n-check.mjs --keys     print all keys as JSON
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src');
const files = [];
const scan = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) { if (f !== 'lang') scan(p); } else if (p.endsWith('.js') && !p.endsWith('i18n.js')) files.push(p);
  }
};
scan(src);
const keys = new Map();
const re = /(?<![\w$.])tk?\(\s*'((?:\\.|[^'\\])*)'/g;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  for (const m of s.matchAll(re)) {
    const k = m[1].replace(/\\'/g, "'").replace(/\\\\/g, '\\');
    if (!keys.has(k)) keys.set(k, path.relative(root, f));
  }
}
if (process.argv.includes('--keys')) {
  console.log(JSON.stringify([...keys.keys()], null, 1));
  process.exit(0);
}
const ph = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(',');
const tags = (s) => [...s.matchAll(/<\/?(\w+)/g)].map((m) => m[1]).sort().join(',');
let missingTotal = 0;
console.log(keys.size + ' texts');
for (const f of fs.readdirSync(path.join(src, 'lang')).sort()) {
  const mod = await import(url.pathToFileURL(path.join(src, 'lang', f)).href);
  const d = mod.default;
  const missing = [...keys.keys()].filter((k) => !(k in d) || !d[k]);
  const unused = Object.keys(d).filter((k) => !keys.has(k));
  const bad = Object.keys(d).filter((k) => keys.has(k) && d[k] && (ph(k) !== ph(d[k]) || tags(k) !== tags(d[k])));
  missingTotal += missing.length;
  console.log(`${f}: ${keys.size - missing.length}/${keys.size}` + (unused.length ? `, ${unused.length} unused` : '') + (bad.length ? `, ${bad.length} placeholder/markup mismatches` : ''));
  for (const k of missing.slice(0, 15)) console.log('   missing: ' + k);
  if (missing.length > 15) console.log(`   … and ${missing.length - 15} more`);
  for (const k of unused.slice(0, 10)) console.log('   unused: ' + k);
  for (const k of bad) console.log('   mismatch: ' + k + '  ->  ' + d[k]);
}
process.exit(missingTotal ? 1 : 0);
