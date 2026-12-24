// A service worker verzióját a gyorsítótárazott fájlok tartalmából számolja, így nem felejthető el.
// `node tools/version.js` beírja; a teszt ellenőrzi, hogy friss-e.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const sw = new URL('sw.js', root);

export function check() {
  const text = readFileSync(sw, 'utf8');
  const files = [...text.match(/const FILES = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m => (m[1] === './' ? 'index.html' : m[1]));
  const hash = createHash('sha256');
  for (const f of files) hash.update(f).update(readFileSync(new URL(f, root)));
  return { files, expected: hash.digest('hex').slice(0, 12), actual: text.match(/const VERSION = '([^']*)'/)[1], text };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { expected, text } = check();
  writeFileSync(sw, text.replace(/const VERSION = '[^']*'/, `const VERSION = '${expected}'`));
  console.log('sw.js verzió:', expected);
}
