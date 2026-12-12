# PRD: Rihlah

Web storytelling sejarah Islam: perjalanan dari satu tempat ke tempat lain di peta, tiap persinggahan berisi video bernarasi dan teks pendukung.

Tagline: "Kisah sejarah Islam, adegan demi adegan."

## 1. Latar belakang

Materi sejarah Islam di web umumnya berupa teks panjang atau video lepas tanpa urutan dan rujukan yang jelas. Rihlah menyajikannya sebagai perjalanan berurutan: ringkas, visual, dan setiap klaim bisa ditelusuri sumbernya.

## 2. Tujuan

1. Pengunjung memahami urutan peristiwa sirah dan tempat kejadiannya.
2. Satu episode selesai dinikmati dalam 3 sampai 5 menit (video ditambah bacaan).
3. Setiap episode mencantumkan rujukan.
4. Situs statis, gratis di-host di GitHub Pages.

## 3. Pengguna

- Utama: pelajar dan dewasa muda (15 sampai 30 tahun), mayoritas membuka lewat ponsel.
- Kedua: guru dan orang tua yang butuh bahan ajar singkat.

## 4. Ruang lingkup

### Cakupan penuh: dari sebelum risalah hingga kini

Sejarah dibagi menjadi musim, dirilis bertahap. Jumlah episode dan batas tahun masih draf.

| Musim | Tema | Rentang (perkiraan, Masehi) | Episode |
|-------|------|------------------------------|---------|
| 1 | Sirah Nabawiyah | 570 sampai 632 | 6 |
| 2 | Khulafaur Rasyidin | 632 sampai 661 | 4 |
| 3 | Umayyah di Damaskus dan Andalusia | 661 sampai 1492 | 5 |
| 4 | Abbasiyah dan zaman keilmuan | 750 sampai 1258 | 5 |
| 5 | Fathimiyah, Seljuk, Perang Salib, Mongol, Mamluk | 909 sampai 1517 | 4 |
| 6 | Utsmani, Safawi, Mughal | 1299 sampai 1857 | 5 |
| 7 | Islam di Nusantara | abad ke-13 sampai 1945 | 4 |
| 8 | Dunia Islam modern hingga kini | 1800 sampai sekarang | 5 |

Total draf: 38 episode. Rentang antarmusim sengaja tumpang tindih karena peristiwanya berlangsung bersamaan di wilayah berbeda. Sejarah Islam di Afrika Barat, Asia Tengah, dan Tiongkok dimasukkan ke musim yang sezaman saat outline disusun.

Gambaran musim 8: kolonialisme, gerakan pembaruan, berakhirnya Kesultanan Utsmani (1924), kemerdekaan negara-negara Muslim, dan umat Islam di dunia masa kini.

### Versi 1: Musim 1, Sirah Nabawiyah

| No | Episode | Rentang (perkiraan, Masehi) |
|----|---------|-----------------------------|
| 1 | Makkah sebelum risalah | 570 sampai 610 |
| 2 | Wahyu pertama dan dakwah awal | 610 sampai 615 |
| 3 | Ujian di Makkah: Habasyah, pemboikotan, tahun duka | 615 sampai 621 |
| 4 | Hijrah dan membangun Madinah | 622 sampai 623 |
| 5 | Badar, Uhud, Khandaq | 624 sampai 627 |
| 6 | Hudaibiyah sampai Haji Wada' | 628 sampai 632 |

Tanggal dan urutan di atas masih draf dan wajib diverifikasi pada Fase 1.

Episode 1 diproduksi penuh lebih dulu sebagai contoh. Episode 2 sampai 6 menyusul setelah alurnya disetujui.

### Di luar versi 1

Musim 2 sampai 8 dirilis menyusul, satu musim per rilis. Versi 1 sudah menampilkan kedelapan musim di beranda, dengan musim yang belum tersedia ditandai "Segera".

Di luar proyek untuk saat ini: akun pengguna, komentar, kuis bernilai, multibahasa, CMS.

## 5. Fitur

| ID | Fitur | Prioritas |
|----|-------|-----------|
| F1 | Beranda dengan peta perjalanan; garis rute tergambar saat digulir | Wajib |
| F2 | Halaman episode: video, narasi teks, penanda bab | Wajib |
| F3 | Pemutar video dengan subtitle Indonesia dan transkrip penuh | Wajib |
| F4 | Linimasa dengan tahun Hijriah dan Masehi (tahun sebelum hijrah ditandai "SH") | Wajib |
| F5 | Daftar rujukan per episode | Wajib |
| F6 | Navigasi episode sebelumnya dan berikutnya | Wajib |
| F7 | Ingat episode yang sudah ditonton (localStorage) | Sebaiknya |
| F8 | Glosarium istilah (tooltip) | Sebaiknya |
| F9 | Bagikan tautan episode | Opsional |
| F10 | Pemilih musim di beranda, peta menyesuaikan wilayah tiap musim | Wajib |
| F11 | Linimasa bisa disaring per musim dan wilayah | Sebaiknya |

## 6. Aturan konten

1. Tidak menggambarkan wajah atau sosok para nabi. Para sahabat dan keluarga Nabi juga tidak digambarkan.
2. Visual memakai peta, lanskap, arsitektur, benda, kaligrafi, dan tipografi. Tidak memakai gambar manusia hasil AI untuk tokoh sejarah.
3. Tulisan ayat Al-Qur'an disalin dari sumber mushaf tepercaya, tidak diketik ulang dari ingatan atau dibuat AI, dan tidak dianimasikan dengan cara yang memecah atau mendistorsi huruf.
4. Ayat tidak dibacakan oleh suara sintetis. Narator hanya membaca terjemahan, dengan sumber terjemahan dicantumkan.
5. Riwayat yang diperselisihkan ditandai sebagai demikian.
6. Rujukan awal: Ar-Raheeq Al-Makhtum (Al-Mubarakfuri) dan Sirah Ibnu Hisyam. Hadis disertai nomor dan derajatnya.
7. Naskah direview orang yang paham sejarah periodenya sebelum VO direkam.
8. Perselisihan politik dan mazhab (misalnya masa fitnah, hubungan Sunni dan Syiah) disajikan berimbang, tanpa vonis terhadap tokoh atau kelompok.
9. Rujukan tiap musim ditetapkan sebelum naskah ditulis, memakai sumber klasik dan kajian sejarah akademik.
10. Peristiwa masa kini dibatasi pada fakta yang sudah mapan, tidak memihak dalam konflik yang masih berlangsung, dan diberi keterangan "diperbarui sampai [bulan, tahun]".
11. Larangan penggambaran sosok di poin 1 berlaku untuk nabi, sahabat, dan keluarga Nabi. Untuk tokoh periode sesudahnya, versi ini juga tidak memakai gambar rekaan. Foto dokumenter periode modern hanya dipakai bila lisensinya jelas.

## 7. Kebutuhan non-fungsional

- Responsif, dirancang untuk lebar 360 px ke atas.
- LCP di bawah 2,5 detik pada 4G. Video tidak dimuat sebelum diminta.
- Video per episode: 60 sampai 120 detik, 720p, maksimal 15 MB.
- Aksesibilitas: subtitle, transkrip, navigasi keyboard, `prefers-reduced-motion`, kontras minimal 4,5:1.
- Tanpa pelacakan pengguna.

## 8. Ukuran keberhasilan

- Skor Lighthouse Performance dan Accessibility minimal 90 di ponsel.
- 5 penguji bisa menyebutkan urutan peristiwa episode 1 setelah menonton sekali.
- Tidak ada klaim sejarah tanpa rujukan.

## 9. Risiko

| Risiko | Penanganan |
|--------|-----------|
| Kesalahan fakta atau sensitivitas | Aturan konten dan review naskah sebelum produksi |
| TTS lokal HyperFrames (Kokoro) tidak mendukung bahasa Indonesia | VO dibuat sebagai file audio dari sumber lain |
| Ukuran video membengkak di repo (batas file GitHub 100 MB, situs Pages 1 GB) | Target 15 MB per episode, kompresi otomatis |
| Produksi video lebih lama dari perkiraan | Rilis bertahap, episode 1 dulu |
| Cakupan 38 episode terlalu besar untuk satu orang | Rilis per musim, templat adegan dipakai ulang |
| 38 video dapat mendekati 600 MB dan riwayat git membengkak | Pindahkan video ke penyimpanan terpisah (misalnya GitHub Releases atau object storage) sebelum musim 3, setelah diuji bisa diputar dari sana |
| Materi modern sensitif secara politik | Aturan konten poin 8 dan 10, review tambahan |

## 10. Keputusan yang masih terbuka

1. Sumber VO: rekam suara sendiri, ElevenLabs, atau HeyGen. Saran: rekam sendiri bila sanggup, karena pelafalan istilah Arab paling terkontrol.
2. Siapa yang mereview naskah.
3. Domain sendiri atau `github.io`.
