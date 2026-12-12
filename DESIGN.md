# DESIGN: Rihlah

## 1. Arah desain

Atlas perjalanan yang hidup. Pengunjung mengikuti satu garis rute di peta, dari persinggahan ke persinggahan. Rasanya seperti membuka catatan perjalanan di malam hari: tenang, hangat, jelas.

Elemen khas: **garis rute**. Garis yang sama tergambar di beranda, menjadi progres di halaman episode, dan menjadi transisi di dalam video.

Hindari: kubah dan bulan sabit sebagai hiasan generik, gradien emas mengkilap, ornamen geometris yang memenuhi layar, gambar sosok manusia.

## 2. Token

### Warna

| Token | Nilai | Pakai |
|-------|-------|-------|
| `--malam` | `#120F2B` | latar utama |
| `--malam-2` | `#211B45` | panel |
| `--pasir` | `#FFF6EA` | teks utama, latar halaman baca |
| `--kuningan` | `#F4C65D` | garis rute, penanda aktif |
| `--zaitun` | `#6F8F72` | wilayah dan oasis di peta |
| `--bata` | `#B0563F` | peristiwa konflik, dipakai hemat |
| `--tinta` | `#1E2430` | teks di atas pasir |

Kontras tiap pasangan teks dan latar diuji pada Fase 2.

### Tipografi

| Peran | Font | Catatan |
|-------|------|---------|
| Judul | Young Serif | berkarakter, dipakai besar |
| Isi | Figtree | mudah dibaca di ponsel |
| Arab | Amiri | `lang="ar"`, `dir="rtl"`, `line-height` minimal 1.9 |

Semua font di-host sendiri dengan `font-display: swap`.

Skala (rem): 0.875, 1, 1.25, 1.563, 2.441, 3.815. Lebar baca maksimal 68 karakter.

### Gerak

- Easing: `power2.out` untuk masuk, `power1.inOut` untuk perjalanan garis.
- Durasi UI 200 sampai 450 ms. Garis rute mengikuti posisi scroll (scrub).
- `prefers-reduced-motion`: garis langsung penuh, tanpa parallax dan tanpa autoplay.

## 3. Struktur halaman

Rute memakai `HashRouter` agar aman di GitHub Pages.

| Rute | Isi |
|------|-----|
| `#/` | Beranda: delapan musim dan peta perjalanan |
| `#/musim/:id` | Peta dan episode satu musim |
| `#/episode/:slug` | Halaman episode |
| `#/linimasa` | Linimasa penuh |
| `#/rujukan` | Semua sumber |
| `#/tentang` | Tujuan proyek dan aturan konten |

### Beranda

Panorama kafilah (`src/panorama/`): gulir berarti berjalan melintasi semua episode, langit berubah dari fajar ke malam, peta kecil mengikuti posisi dan bisa dibuka penuh. Sketsa di bawah adalah susunan lama, kini hanya untuk halaman musim.

```
+----------------------------------+
| Rihlah          Linimasa Rujukan |
|                                  |
|  Kisah sejarah Islam,            |
|  adegan demi adegan.             |
|  [ Mulai perjalanan ]            |
|                                  |
|      o Makkah                    |
|      |   (garis tergambar)       |
|      o Habasyah                  |
|       \                          |
|        o Yatsrib / Madinah       |
|         [kartu episode]          |
+----------------------------------+
```

Di ponsel rute berjalan vertikal. Di desktop peta menempel (sticky) di kiri, kartu episode bergulir di kanan.

### Halaman episode

```
+----------------------------------+
| <- Peta        Episode 1 dari 6  |
| Makkah sebelum risalah           |
| 570-610 M                        |
| +------------------------------+ |
| |        video 16:9            | |
| +------------------------------+ |
| [bab 1] [bab 2] [bab 3]          |
| Narasi teks | Transkrip          |
| Rujukan                          |
| [Sebelumnya]        [Berikutnya] |
+----------------------------------+
```

### Musim dan peta

Satu peta dasar mencakup Andalusia sampai Nusantara. Tiap musim menyimpan bingkai pandangnya (`viewBox`), dan peta bergeser halus saat musim diganti. Garis rute di Musim 1 berupa perjalanan; di musim berikutnya berupa persebaran pusat-pusat peradaban. Musim yang belum tersedia tampil redup dengan label "Segera".

## 4. Komponen

| Komponen | Tugas |
|----------|-------|
| `RouteMap` | Peta SVG buatan sendiri, garis rute, titik persinggahan (tanpa batas negara modern) |
| `EpisodeCard` | Judul, tahun, durasi, tanda sudah ditonton |
| `Player` | `<video>` asli dengan poster, subtitle VTT, `preload="none"` |
| `ChapterList` | Lompat ke waktu tertentu |
| `Transcript` | Teks penuh, baris aktif disorot |
| `Timeline` | Linimasa Hijriah dan Masehi |
| `Term` | Tooltip glosarium, bisa dibuka lewat keyboard |
| `SourceList` | Rujukan |

## 5. Data

Daftar musim (judul, rentang tahun, `viewBox` peta, status) di `src/content/seasons.json`. Satu file per episode di `src/content/episodes/`:

```json
{
  "slug": "makkah-sebelum-risalah",
  "season": 1,
  "order": 1,
  "title": "Makkah sebelum risalah",
  "years": { "from": 570, "to": 610 },
  "place": { "name": "Makkah", "x": 512, "y": 640 },
  "video": "video/e01.mp4",
  "poster": "video/e01.webp",
  "captions": "video/e01.id.vtt",
  "chapters": [{ "t": 0, "title": "Lembah tanpa sungai" }],
  "paragraphs": [{ "text": "...", "sources": ["mubarakfuri-1"] }]
}
```

## 6. Video (HyperFrames)

- Komposisi 1280x720, 30 fps, satu folder per episode di `video/episodes/eNN/`.
- Adegan per episode: pembuka (judul dan tahun), peta, 3 sampai 5 adegan isi, penutup dengan rujukan.
- Animasi GSAP harus aman di-seek: timeline dibuat paused, tidak memakai waktu nyata atau nilai acak tanpa seed.
- Teks penting berada di area aman (margin 8 persen) dan cukup besar dibaca di ponsel.

## 7. Suara

- Nada narator: bercerita, tenang, tidak dramatis berlebihan. Sekitar 130 kata per menit.
- Sumber VO bebas (rekaman sendiri atau TTS), yang masuk pipeline hanya file `vo.wav` per adegan.
- Durasi adegan mengikuti durasi file suara, bukan sebaliknya.
- Kamus pelafalan untuk istilah Arab disimpan di `video/pelafalan.md`.
- Video tanpa musik. Situs punya instrumental latar yang dibuat di browser (`src/musik.js`), mati secara bawaan dan berhenti saat video diputar.

## 8. Alur produksi

```
naskah.md -> review -> VO per adegan -> timing (transcribe) -> komposisi HTML
-> render MP4 -> kompres + poster + VTT -> public/video/ -> React
```

Subtitle diambil dari teks naskah. Hasil transkripsi hanya dipakai untuk waktunya, supaya ejaan istilah tetap benar.
