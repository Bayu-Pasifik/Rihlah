// Uji alur utama di Chrome. Pakai: npm run build && npm run preview, lalu npm run e2e.
// BASE bisa diisi alamat lain, misalnya versi live.
import { chromium } from 'playwright-core';

const BASE = process.env.BASE ?? 'http://localhost:4173/Rihlah/';
const browser = await chromium.launch({ channel: 'chrome' });
let failed = 0;
const check = (ok, name) => {
  if (!ok) failed++;
  console.log(`${ok ? 'OK   ' : 'GAGAL'} ${name}`);
};

for (const [label, viewport] of [['ponsel', { width: 360, height: 740 }], ['desktop', { width: 1280, height: 800 }]]) {
  const page = await browser.newPage({ viewport });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  const h1 = () => page.locator('h1').innerText();
  const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

  await page.goto(BASE);
  check((await h1()).startsWith('Kisah sejarah'), `${label}: beranda tampil`);
  check((await page.locator('.musim li').count()) === 8, `${label}: delapan musim`);
  check((await page.locator('.kartu').count()) === 6, `${label}: enam episode`);
  check(await noOverflow(), `${label}: beranda tidak meluber`);

  await page.getByRole('link', { name: 'Mulai perjalanan' }).click();
  await page.locator('.alinea').first().waitFor();
  check((await h1()) === 'Makkah sebelum risalah', `${label}: buka episode 1`);
  check((await page.title()).startsWith('Makkah'), `${label}: judul tab episode`);
  check((await page.locator('.alinea').count()) === 5, `${label}: lima adegan teks`);
  check(await page.locator('.peringatan').isVisible(), `${label}: tanda draf tampil`);
  check(await noOverflow(), `${label}: episode tidak meluber`);

  await page.goBack();
  check((await h1()).startsWith('Kisah sejarah'), `${label}: tombol kembali`);

  const before = await page.locator('.peta').getAttribute('viewBox');
  await page.getByRole('link', { name: /Islam di Nusantara/ }).click();
  await page.waitForTimeout(1200);
  check((await h1()) === 'Islam di Nusantara', `${label}: halaman musim 7`);
  check((await page.locator('.peta').getAttribute('viewBox')) !== before, `${label}: peta berpindah wilayah`);
  check(await noOverflow(), `${label}: musim tidak meluber`);

  for (const [link, title] of [['Linimasa', 'Linimasa'], ['Rujukan', 'Rujukan'], ['Tentang', 'Tentang Rihlah']]) {
    await page.getByRole('navigation', { name: 'Utama' }).getByRole('link', { name: link }).click();
    check((await h1()) === title, `${label}: halaman ${link}`);
    check(await noOverflow(), `${label}: ${link} tidak meluber`);
  }

  await page.goto(`${BASE}#/linimasa`);
  await page.locator('select').selectOption('2');
  check((await page.locator('.linimasa li').count()) === 0, `${label}: saring musim tanpa data`);
  await page.locator('select').selectOption('1');
  check((await page.locator('.linimasa li').count()) === 13, `${label}: saring musim 1`);

  for (const path of ['#/episode/wahyu-pertama', '#/musim/99', '#/tidak-ada']) {
    await page.goto(BASE + path);
    check((await h1()) === 'Persinggahan ini belum ada', `${label}: ${path} ditangani`);
  }

  const fresh = await browser.newPage({ viewport });
  await fresh.goto(BASE);
  await fresh.locator('h1').waitFor();
  await fresh.keyboard.press('Tab');
  await fresh.keyboard.press('Enter');
  check(await fresh.evaluate(() => document.activeElement.tagName === 'MAIN'), `${label}: lewati ke isi`);
  check(fresh.url() === BASE || fresh.url() === `${BASE}#/`, `${label}: lewati ke isi tidak mengubah rute`);
  await fresh.close();

  check(errors.length === 0, `${label}: tanpa error konsol ${errors.join(' | ')}`);
  await page.close();
}

const calm = await browser.newPage({ reducedMotion: 'reduce' });
await calm.goto(BASE);
check(
  await calm.evaluate(() => getComputedStyle(document.querySelector('.rute-topeng')).strokeDashoffset === '0px'),
  'gerak dikurangi: garis rute langsung penuh',
);

await browser.close();
console.log(failed ? `${failed} gagal` : 'Semua lolos');
process.exit(failed ? 1 : 0);
