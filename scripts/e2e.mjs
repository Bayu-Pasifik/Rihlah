// Uji alur utama di Chrome. Pakai: npm run build && npm run preview, lalu npm run e2e.
// BASE bisa diisi alamat lain, misalnya versi live.
import { readFileSync, readdirSync } from 'node:fs';
import * as pw from 'playwright-core';

const slugs = readdirSync('src/content/episodes').map((f) => JSON.parse(readFileSync(`src/content/episodes/${f}`, 'utf8')).slug);
const BASE = process.env.BASE ?? 'http://localhost:4173/Rihlah/';
// BROWSER=firefox atau webkit untuk uji lintas browser.
const engine = process.env.BROWSER ?? 'chromium';
const browser = await pw[engine].launch(
  process.env.BROWSER_PATH
    ? { executablePath: process.env.BROWSER_PATH }
    : engine === 'chromium' ? { channel: 'chrome' } : {},
);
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
  // tunggu sampai terpenuhi; WebKit dan Firefox tidak selalu merender secepat Chrome
  const until = (fn, arg) => page.waitForFunction(fn, arg, { timeout: 5000 }).then(() => true, () => false);
  const shows = (text) => until((t) => document.querySelector('h1')?.innerText.startsWith(t), text);
  const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

  await page.goto(BASE);
  check(await shows('Berjalanlah'), `${label}: beranda tampil`);
  check((await page.locator('.zaman button').count()) === 8, `${label}: delapan musim`);
  check(await until(() => !!document.querySelector('.mini .daratan')), `${label}: peta kecil tampil`);
  await page.locator('.mini').click();
  check((await page.locator('.peta-penuh .pos').count()) === 6, `${label}: peta penuh enam titik`);
  await page.getByRole('button', { name: 'Tutup' }).click();
  check((await page.getByRole('button', { name: 'Musik mati' }).count()) === 1, `${label}: musik mati secara bawaan`);
  await page.getByRole('button', { name: 'Musik mati' }).click();
  check((await page.getByRole('button', { name: 'Musik nyala' }).count()) === 1, `${label}: musik bisa dinyalakan`);
  check(await noOverflow(), `${label}: beranda tidak meluber`);

  await page.getByRole('button', { name: 'Berangkat' }).click();
  await page.getByRole('button', { name: 'Tonton episode 1 dari 6' }).click();
  await page.locator('.alinea').first().waitFor();
  check(await shows('Makkah sebelum risalah'), `${label}: buka episode 1`);
  check(await until(() => document.title.startsWith('Makkah')), `${label}: judul tab episode`);
  check((await page.locator('.alinea').count()) === 5, `${label}: lima adegan teks`);
  check(await page.locator('.peringatan').isVisible(), `${label}: tanda draf tampil`);
  check(await noOverflow(), `${label}: episode tidak meluber`);
  check((await page.locator('video track[kind=captions]').count()) === 1, `${label}: video dan subtitle terpasang`);
  await page.getByRole('button', { name: /Tahun Gajah/ }).click();
  check(await until(() => document.querySelector('video').currentTime > 46), `${label}: lompat ke bab`);
  check(await until(() => document.querySelector('.alinea.aktif h3')?.innerText === 'Tahun Gajah'), `${label}: transkrip mengikuti`);
  await page.locator('video').evaluate((v) => v.pause());

  await page.goBack();
  check(await shows('Berjalanlah'), `${label}: tombol kembali`);
  check(await until(() => scrollY > 100), `${label}: beranda ingat posisi`);

  await page.goto(`${BASE}#/musim/1`);
  await page.locator('.kartu').first().waitFor();
  const before = await page.locator('.peta').getAttribute('viewBox');
  await page.getByRole('link', { name: /Islam di Nusantara/ }).click();
  await page.waitForTimeout(1200);
  check(await shows('Islam di Nusantara'), `${label}: halaman musim 7`);
  check((await page.locator('.peta').getAttribute('viewBox')) !== before, `${label}: peta berpindah wilayah`);
  check(await noOverflow(), `${label}: musim tidak meluber`);

  for (const [link, title] of [['Linimasa', 'Linimasa'], ['Rujukan', 'Rujukan'], ['Tentang', 'Tentang Rihlah']]) {
    await page.getByRole('navigation', { name: 'Utama' }).getByRole('link', { name: link }).click();
    check(await shows(title), `${label}: halaman ${link}`);
    check(await noOverflow(), `${label}: ${link} tidak meluber`);
  }

  await page.goto(`${BASE}#/linimasa`);
  await page.locator('select').selectOption('2');
  check((await page.locator('.linimasa li').count()) === 4, `${label}: saring musim 2`);
  await page.locator('select').selectOption('1');
  check((await page.locator('.linimasa li').count()) === 13, `${label}: saring musim 1`);

  for (const path of ['#/episode/belum-ada', '#/musim/99', '#/tidak-ada']) {
    await page.goto(BASE + path);
    check(await shows('Persinggahan ini belum ada'), `${label}: ${path} ditangani`);
  }

  // setiap episode punya video, subtitle, dan file yang bisa diputar
  for (const slug of slugs) {
    await page.goto(`${BASE}#/episode/${slug}`);
    await page.locator('video').waitFor();
    const duration = await page.locator('video').evaluate((v) => new Promise((resolve) => {
      v.onloadedmetadata = () => resolve(v.duration);
      v.load();
      setTimeout(() => resolve(0), 8000);
    }));
    const track = await page.locator('video track').count();
    const parts = await page.locator('.alinea').count();
    check(duration > 60 && track === 1 && parts === 5 && (await noOverflow()), `${label}: ${slug} (${Math.round(duration)} detik)`);
  }

  for (let season = 1; season <= 8; season++) {
    await page.goto(`${BASE}#/musim/${season}`);
    await page.locator('.kartu').first().waitFor();
    check((await page.locator('.kartu a').count()) >= 4 && (await noOverflow()), `${label}: musim ${season} berisi episode`);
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
await calm.goto(`${BASE}#/musim/1`);
await calm.locator('.rute-topeng').waitFor({ state: 'attached' });
check(
  await calm.evaluate(() => getComputedStyle(document.querySelector('.rute-topeng')).strokeDashoffset === '0px'),
  'gerak dikurangi: garis rute langsung penuh',
);

await browser.close();
console.log(failed ? `${failed} gagal` : 'Semua lolos');
process.exit(failed ? 1 : 0);
