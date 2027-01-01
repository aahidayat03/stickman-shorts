# Stickman Studio 3.0 · Fase 30, tahap 1

Audit karakter dan gerakan pada V1626, dengan perbaikan pada V1627. Pengujian otomatis memakai Playwright dan Chromium dengan profil layar iPhone 13. Angka di bawah adalah sampel skenario tertentu, bukan jaminan untuk setiap kombinasi naskah atau perangkat.

## Temuan

Saat karakter berlari membawa koper lalu berbalik, perubahan posisi pegangan antarframe terlalu besar pada H, N, Q8, Q9 dan R5. Uji lama mengukur koper yang terlihat hanya pada A. Pengujian diperluas ke semua 40 karakter dengan sampel tiap 1/60 detik, termasuk sebelum dan sesudah putaran. Posisi diukur dalam koordinat panggung sebelum zoom.

Pada contoh Q8 di Panduan AI 689, durasi putaran bertambah dari 0,580 menjadi 0,723 detik. Mesin memakai sebagian waktu langkah sesuai beban properti bergagang yang sama. Durasi adegan tetap. Waktu minimum untuk mulai melangkah tetap tersedia. Perpindahan puncak seluruh pemeran turun dari 9,27 menjadi 7,83 satuan panggung per sampel, dengan batas regresi 8,5.

Dalam uji kotak pendingin, Pak Joko dan Bu Ratna perlu waktu lebih lama untuk mendekat. Pada adegan tiga detik, mesin memberi catatan dan tidak membuat kotak muncul di tangan. Pada pengulangan dengan lima detik untuk mengambil, keduanya berhasil. Perilaku ini dipertahankan.

## Cakupan

| Bagian | Bukti uji |
|---|---|
| Anatomi | 40 karakter × 6 pose untuk leher, bahu, lutut dan geometri. Uji gabungan memeriksa dua siluet sepatu per pose. |
| Wajah dan rambut | 280 pasang sampel wajah, 288 sampel mata. Pemeriksaan proyeksi rambut pada rig dengan lapisan poni dan tekstur, termasuk saat arah angin berubah dan saat memutar mundur. |
| Gerak | 2.360 sampel pivot, 320 pemeriksaan beban antarscene dan 840 sampel kaki tumpu saat bangkit. |
| Interaksi | 12.739 pemeriksaan kontak dua tangan pada kotak. Uji gabungan mencakup 160 pemeriksaan kontak bibir dengan tepi gelas. Ada tes tersendiri untuk pintu, ponsel, buku dan serah terima. |
| Akting | Uji gabungan memeriksa 160 sampel dialog dengan lawan bicara. Tes terpisah mencakup respons sosial, transisi emosi, akting diam dan ritme dialog. |

## Cara mengulang

Gunakan Playwright dan setel CHROMIUM_PATH ke lokasi Chromium. Jalankan dari akar repo.

```sh
for test in anatomy-3 anatomy-2 neckline character-dna face-evolution hair-evolution hair-physics eye-intelligence extreme-motion natural-locomotion ground-footsteps weight-distribution hand-interaction hand-props interactions physical-interaction acting-intelligence dialogue-performance emotional-transition social-intelligence silent-acting secondary master-characters
do
  node "tests/$test.cjs" || exit 1
done
```

Untuk tinjauan visual, muat tiga baris dari `masterAudit1.examples`. Geser mendekati detik ketiga, lalu maju dan mundur satu frame. Perhatikan tangan pembawa koper, pijakan kaki dan perpindahan arah badan. Periksa lagi pada perangkat target sebelum produksi. Tahap 2 dan 3 masih terpisah.
