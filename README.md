# Rihlah

Kisah sejarah Islam, adegan demi adegan: dari Makkah sebelum risalah hingga dunia Islam masa kini.

Situs: https://bayu-pasifik.github.io/Rihlah/

> Naskah masih draf dan belum direview ahli sirah. Jangan dijadikan rujukan sebelum review selesai.

## Menjalankan

```bash
npm ci
npm run dev        # server pengembangan
npm run build      # validasi data lalu build
npm run preview    # sajikan hasil build di port 4173
```

## Pemeriksaan

```bash
npm run validate   # setiap paragraf episode punya sumber
npm run contrast   # kontras warna
npm run e2e        # perlu npm run preview berjalan
```

`e2e` memakai Chrome. Untuk browser lain: `npx playwright-core install firefox webkit`, lalu jalankan dengan `BROWSER=firefox` atau `BROWSER=webkit`. `BASE=<alamat>` menguji situs lain, misalnya versi live.

## Membuat video episode

Episode 2 dan seterusnya bersumber dari `video/episodes/eNN/adegan.json`.

```bash
node scripts/episode.mjs teks e02       # naskah, teks VO
node scripts/vo.mjs e02 1 2 3 4 5       # perlu ComfyUI dengan node VoxCPM2
node scripts/episode.mjs video e02      # komposisi
node scripts/render-video.mjs e02 --publish
```

Episode 1 memakai komposisi tulisan tangan di `video/episodes/e01/index.html`.

## Struktur

| Folder | Isi |
|--------|-----|
| `src/content/` | Musim, episode, dan sumber dalam JSON |
| `src/pages/`, `src/components/` | Halaman dan komponen React |
| `video/` | Naskah dan komposisi video |
| `riset/` | Rujukan, pengecekan tanggal, outline musim |
| `scripts/` | Pembuat peta, validasi, uji |

Dokumen rencana: [PRD](PRD.md), [DESIGN](DESIGN.md), [TASKS](TASKS.md).

## Kredit dan lisensi aset

| Aset | Sumber | Lisensi |
|------|--------|---------|
| Bentuk daratan peta | [Natural Earth](https://www.naturalearthdata.com/) lewat `world-atlas` | Domain publik (data), ISC (paket) |
| Fraunces, Source Sans 3, Amiri | Fontsource | SIL Open Font License 1.1 |
| GSAP | gsap.com | Lisensi standar GSAP |
| Suara narator | [VoxCPM2](https://github.com/OpenBMB/VoxCPM) (suara AI, dibuat lokal) | Apache-2.0 |

Posisi titik di peta bersifat ilustratif; titik yang berdekatan digeser agar terbaca.

Kode proyek ini belum diberi lisensi.
