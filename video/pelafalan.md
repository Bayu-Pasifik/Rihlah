# Pelafalan dan cara membuat VO

## Suara

VO dibuat lokal dengan VoxCPM2 (Apache-2.0) lewat ComfyUI. Adegan 1 dibuat dengan deskripsi suara berikut, dengan `seed` 42, lalu disetujui:

> A middle-aged Indonesian male narrator, warm deep voice, calm storytelling pace, clear articulation

Adegan lain meniru suara adegan 1 (`episodes/e01/vo/s1.mp3`) agar konsisten:

```bash
node scripts/vo.mjs e01 2 3 4 5   # COMFY=http://127.0.0.1:8188, SEED=42
```

Teks yang diucapkan ada di `episodes/e01/vo/teks.json`, satu butir per adegan.

## Kamus pelafalan

Tulis di `teks.json` seperti kolom "Ditulis untuk VO". Tambahkan baris bila ada istilah yang salah ucap.

| Di layar | Ditulis untuk VO |
|----------|------------------|
| ﷺ | shallallahu 'alaihi wasallam |
| Al-Qur’an | Al-Qur'an (apostrof lurus) |

Istilah yang perlu didengar saat review: Makkah, Al-Qur'an, Ibrahim, Ismail, zamzam, Ka'bah, Quraisy, Qushay bin Kilab, Syam, Abrahah, Abu Thalib, Al-Amin, Hajar Aswad, Hira.

## Merapikan hasil

`scripts/vo.mjs` memanggil `scripts/rapikan-vo.mjs`, yang membuang bunyi sisa suara acuan (sekitar 0,2 detik di awal hasil kloning) dan meredam ujung. Bila sebuah potongan berakhir terpotong, buat ulang adegan itu dengan `SEED` lain, misalnya `SEED=7 node scripts/vo.mjs e02 4`.
