// Static smoke check: every element id referenced in js/app.js must exist
// in index.html. Run: node scripts/smoke-check.mjs
import { readFileSync } from 'node:fs';

const js = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

const used = new Set([...js.matchAll(/\$\(\s*['"]([\w-]+)['"]\s*\)/g)].map((m) => m[1]));
const defined = new Set([...html.matchAll(/id="([\w-]+)"/g)].map((m) => m[1]));

const missing = [...used].filter((id) => !defined.has(id));
console.log(`ids used in JS: ${used.size}, ids defined in HTML: ${defined.size}`);
if (missing.length) {
  console.error(`MISSING ids in index.html: ${missing.join(', ')}`);
  process.exit(1);
}
console.log('OK: all ids referenced in js/app.js exist in index.html');
