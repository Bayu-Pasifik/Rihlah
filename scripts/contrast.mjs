// Uji kontras WCAG untuk pasangan warna yang dipakai di situs.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');
const token = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-f]{6})`, 'i'))[1];

const lum = (hex) =>
  [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);

const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [teks, latar, minimum]
const pairs = [
  ['pasir', 'malam', 4.5],
  ['pasir', 'malam-2', 4.5],
  ['kuningan', 'malam', 4.5],
  ['kuningan', 'malam-2', 4.5],
  ['tinta', 'pasir', 4.5],
  ['tinta', 'kuningan', 4.5],
  ['zaitun', 'malam', 3], // hanya elemen grafis
  ['bata', 'malam', 3], // hanya elemen grafis
];

let failed = 0;
for (const [fg, bg, min] of pairs) {
  const r = ratio(token(fg), token(bg));
  if (r < min) failed++;
  console.log(`${r >= min ? 'OK   ' : 'GAGAL'} ${fg} di atas ${bg}: ${r.toFixed(2)} (min ${min})`);
}
process.exit(failed ? 1 : 0);
