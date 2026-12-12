# TASKS: Rihlah

Centang `[x]` saat selesai. Estimasi dalam jam kerja untuk satu orang, tidak termasuk waktu menunggu review.

Total estimasi: sekitar 51 jam untuk web dan episode 1, sekitar 30 jam untuk episode 2 sampai 6, dan sekitar 250 jam untuk musim 2 sampai 8. Angka kasar, ditinjau ulang setelah episode 1.

## Fase 0: Persiapan (2 jam)

- [x] T0.1 Inisialisasi Vite + React di folder `rihlah`. (0,5)
- [x] T0.2 Pasang `gsap`, `@gsap/react`, `react-router-dom`. (0,5)
- [x] T0.3 Siapkan repo GitHub dan workflow Pages (`base: '/Rihlah/'`). (0,5)
- [x] T0.4 Cek HyperFrames dan FFmpeg terpasang (`npx hyperframes doctor`). (0,5)

Selesai bila: halaman kosong tampil secara lokal dan di GitHub Pages.

## Fase 1: Naskah dan riset (11 jam)

- [ ] T1.1 Putuskan sumber VO dan reviewer naskah. (0,5)
- [ ] T1.2 Kumpulkan rujukan dan verifikasi tanggal keenam episode. (3) Sebagian: lihat `riset/rujukan.md`; nomor halaman kitab dan tahun Hijriah belum dicek.
- [x] T1.3 Tulis naskah episode 1, bagi per adegan, sertakan sumber tiap klaim. (3)
- [x] T1.4 Tulis judul dan ringkasan episode 2 sampai 6. (1,5)
- [ ] T1.5 Review naskah dan terapkan koreksi. (1)
- [x] T1.6 Susun outline musim 2 sampai 8: judul, rentang tahun, daftar episode, rujukan utama. (2)

Selesai bila: naskah episode 1 disetujui reviewer. VO belum boleh dibuat sebelum ini.

## Fase 2: Fondasi desain (4 jam)

- [x] T2.1 Token warna, huruf, jarak, gerak di `src/styles/tokens.css`. (1)
- [x] T2.2 Self-host Fraunces, Source Sans 3, Amiri. (1)
- [x] T2.3 Gaya dasar, fokus keyboard, `prefers-reduced-motion`. (1)
- [x] T2.4 Uji kontras warna. (1)

## Fase 3: Contoh video episode 1 (12 jam)

- [x] T3.1 Buat aset: peta SVG, lanskap, ikon benda. (3)
- [x] T3.2 Produksi VO per adegan dan kamus pelafalan. (2)
- [x] T3.3 Susun komposisi HyperFrames. (5) Sudah memakai VO; naskah belum direview.
- [x] T3.4 Skrip render, kompresi, poster, dan VTT. (1,5)
- [ ] T3.5 Tonton ulang: fakta, sinkron suara, keterbacaan di ponsel. (0,5)

Selesai bila: `e01.mp4` di bawah 15 MB, subtitle sinkron, disetujui.

## Fase 4: Web (15 jam)

- [x] T4.1 Layout, header, footer, `HashRouter`. (1,5)
- [x] T4.2 Struktur data episode dan validasinya. (1)
- [x] T4.3 `RouteMap` dengan garis rute yang mengikuti scroll. (4)
- [x] T4.4 Beranda dan `EpisodeCard`. (1,5)
- [x] T4.5 Halaman episode: `Player`, `ChapterList`, `Transcript`. (3)
- [x] T4.6 Linimasa, rujukan, tentang. (2)
- [x] T4.7 Data musim, pemilih musim, halaman musim, peta berpindah wilayah. (2)

Selesai bila: alur beranda, episode 1, linimasa, rujukan berjalan di ponsel dan desktop.

## Fase 5: Kualitas dan rilis (7 jam)

- [ ] T5.1 Uji aksesibilitas: keyboard, pembaca layar, reduced motion. (2) Sebagian: keyboard, reduced motion, dan Lighthouse Accessibility 100 sudah; pembaca layar belum diuji.
- [x] T5.2 Uji performa dan Lighthouse, tunda muat video. (2)
- [x] T5.3 Uji di Chrome, Firefox, Safari atau WebKit, ponsel. (1,5)
- [x] T5.4 README, lisensi aset, kredit sumber. (1)
- [x] T5.5 Deploy dan verifikasi versi live. (0,5)

Selesai bila: skor Lighthouse minimal 90 untuk Performance dan Accessibility, situs live.

## Fase 6: Episode 2 sampai 6 (sekitar 6 jam per episode)

Tiap episode: naskah, review, VO, komposisi, render, masuk data, uji. Produksi dicentang bila sudah tayang sebagai draf; review dicentang terpisah.

- [x] T6.1 Episode 2: Wahyu pertama dan dakwah awal: produksi (draf tayang)
- [ ] T6.1r Episode 2: Wahyu pertama dan dakwah awal: review fakta dan dengar ulang
- [x] T6.2 Episode 3: Ujian di Makkah: produksi (draf tayang)
- [ ] T6.2r Episode 3: Ujian di Makkah: review fakta dan dengar ulang
- [x] T6.3 Episode 4: Hijrah dan membangun Madinah: produksi (draf tayang)
- [ ] T6.3r Episode 4: Hijrah dan membangun Madinah: review fakta dan dengar ulang
- [x] T6.4 Episode 5: Badar, Uhud, Khandaq: produksi (draf tayang)
- [ ] T6.4r Episode 5: Badar, Uhud, Khandaq: review fakta dan dengar ulang
- [x] T6.5 Episode 6: Hudaibiyah sampai Haji Wada': produksi (draf tayang)
- [ ] T6.5r Episode 6: Hudaibiyah sampai Haji Wada': review fakta dan dengar ulang

## Fase 7: Musim 2 sampai 8 (sekitar 250 jam)

Tiap musim: tetapkan rujukan dan reviewer, naskah, review, produksi, rilis. Produksi musim 2 sampai 8 dikerjakan sekaligus tanpa review naskah; semuanya bertanda draf sampai task review dicentang.

- [x] T7.0 Penyimpanan video: tetap di repo (sekitar 1,5 MB per episode, 38 video sekitar 50 MB)
- [x] T7.1 Musim 2: Khulafaur Rasyidin (4 episode): produksi (draf tayang)
- [ ] T7.1r Musim 2: Khulafaur Rasyidin (4 episode): review fakta, rujukan, dan dengar ulang
- [x] T7.2 Musim 3: Umayyah dan Andalusia (5 episode): produksi (draf tayang)
- [ ] T7.2r Musim 3: Umayyah dan Andalusia (5 episode): review fakta, rujukan, dan dengar ulang
- [x] T7.3 Musim 4: Abbasiyah dan zaman keilmuan (5 episode): produksi (draf tayang)
- [ ] T7.3r Musim 4: Abbasiyah dan zaman keilmuan (5 episode): review fakta, rujukan, dan dengar ulang
- [x] T7.4 Musim 5: Fathimiyah sampai Mamluk (4 episode): produksi (draf tayang)
- [ ] T7.4r Musim 5: Fathimiyah sampai Mamluk (4 episode): review fakta, rujukan, dan dengar ulang
- [x] T7.5 Musim 6: Utsmani, Safawi, Mughal (5 episode): produksi (draf tayang)
- [ ] T7.5r Musim 6: Utsmani, Safawi, Mughal (5 episode): review fakta, rujukan, dan dengar ulang
- [x] T7.6 Musim 7: Islam di Nusantara (4 episode): produksi (draf tayang)
- [ ] T7.6r Musim 7: Islam di Nusantara (4 episode): review fakta, rujukan, dan dengar ulang
- [x] T7.7 Musim 8: Dunia Islam modern hingga kini (5 episode): produksi (draf tayang)
- [ ] T7.7r Musim 8: Dunia Islam modern hingga kini (5 episode): review fakta, rujukan, dan dengar ulang
