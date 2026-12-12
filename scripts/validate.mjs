// Memastikan data episode lengkap dan setiap paragraf punya sumber.
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const seasons = read('src/content/seasons.json');
const sources = read('src/content/sources.json');
const errors = [];
const slugs = new Set();

for (const file of readdirSync('src/content/episodes')) {
  const e = read(`src/content/episodes/${file}`);
  const fail = (m) => errors.push(`${file}: ${m}`);
  for (const key of ['slug', 'title', 'summary', 'place']) if (!e[key]) fail(`${key} kosong`);
  if (!seasons.some((s) => s.id === e.season)) fail('musim tidak dikenal');
  if (slugs.has(e.slug)) fail('slug ganda');
  slugs.add(e.slug);
  if (e.years.to !== null && e.years.from > e.years.to) fail('rentang tahun terbalik');
  for (const p of e.paragraphs) {
    if (!p.sources?.length) fail(`paragraf tanpa sumber: ${p.text.slice(0, 40)}`);
    for (const s of p.sources ?? []) if (!sources[s]) fail(`sumber tidak dikenal: ${s}`);
  }
  for (const key of ['video', 'poster', 'captions']) {
    if (e[key] && !existsSync(`public/${e[key]}`)) fail(`file tidak ada: ${e[key]}`);
  }
}

errors.forEach((m) => console.error(m));
console.log(errors.length ? `${errors.length} masalah` : `OK: ${slugs.size} episode`);
process.exit(errors.length ? 1 : 0);
