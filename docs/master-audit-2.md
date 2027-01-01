# Stickman Studio 3.0 · Fase 30, tahap 2

Audit visual dan sinematografi pada V1627 dengan perbaikan di V1628. Pengujian memakai Chromium melalui Playwright dengan profil layar iPhone 13. Safari di iPhone fisik belum diuji. Hasil bersifat spesifik untuk adegan dan waktu yang diperiksa.

## Temuan dan perbaikan

Saat kamera mendekati HP, posisi subtitle pilihan pengguna bisa berubah otomatis agar tidak menutupi wajah. Mesin sebelumnya menghitung posisi kartu chat dari pilihan awal. Kartu akhirnya menutupi subtitle dalam beberapa komposisi, terutama saat posisi tengah dipilih.

Kamera dan penempatan subtitle kini memakai perhitungan ruang kartu yang sama. Subtitle menjaga jarak dari kartu sepanjang baris naskah, termasuk sebelum notifikasi. Zoom untuk posisi tengah dan atas disesuaikan agar HP dan wajah tetap terbaca pada contoh uji. Judul tetap muncul sendiri selama 2,2 detik. Tidak ada perubahan sintaks.

Uji pembanding memakai empat kamera, tiga isi pesan, tiga posisi dan dua gaya subtitle. Dari 72 kombinasi yang masing-masing diperiksa pada empat waktu, jumlah sampel dengan jarak kurang dari satu piksel CSS antara kedua panel turun dari 69 ke 0. Angka ini menghitung sampel, bukan jumlah naskah. Hanya kartu yang tampil dengan opasitas minimal 0,2 yang diperiksa jaraknya.

Uji regresi baru mencakup 724 pemeriksaan tampilan, termasuk batas akhir judul, putar mundur dan perpindahan ke adegan reaksi. Dari 314 sampel dengan kartu terlihat, jarak minimum sekitar 11 satuan pada panggung 360 × 640. Sembilan pemeriksaan tambahan menguji jarak wajah dan HP dari subtitle pada tiga posisi untuk contoh panduan. Uji ini mengukur persegi panjang latar kedua panel di browser. Keterbacaan hasil kompresi tetap perlu ditinjau pada perangkat tujuan.

## Cakupan lima bagian

| Bagian | Pemeriksaan |
|---|---|
| 6. Latar dan objek | 737 latar interior dalam uji skala, 28 profil ukuran, perspektif meja dan cangkir di empat lokasi, jalur taksi, skuter, sepeda serta tinggi lampu trotoar. |
| 7. Pencahayaan | Perubahan arah bayangan dari siang ke sore, kelembutan bayangan saat hujan, cahaya layar, lampu jalan, pencahayaan wajah dan pemulihan saat waktu digeser. |
| 8. Kamera | Kontinuitas 724 frame, peralihan ke HP, fokus, pembingkaian dan pengaturan posisi untuk 40 karakter. |
| 9. Kontinuitas | Delapan adegan kafe, identitas cangkir, kursi, pakaian, pesan yang berpindah pemilik, perangkat yang dimatikan dan 124 pemeriksaan pencarian waktu. |
| 10. Judul dan subtitle | Awal narasi dan suara setelah judul, tampilan kartu pesan, dua gaya subtitle serta posisi atas, tengah dan bawah. |

## Cara mengulang

Pilih subtitle tengah dan muat dua baris dari `masterAudit2.examples` di Panduan AI 690. Amati pembuka, kedatangan pesan dan adegan reaksi. Geser kembali ke detik kelima. Kartu chat serta subtitle harus terbaca terpisah.

Untuk uji otomatis, gunakan Playwright dan setel CHROMIUM_PATH ke lokasi Chromium. Jalankan dari akar repo.

```sh
for test in world-scale environment-2 environmental-depth object-evolution road-lighting scene-lighting dynamic-lighting lighting-3 portrait-lighting camera-continuity cinematic-camera advanced-camera phone smart-continuity smart-blocking visual-storytelling mobile-captions title-intro signature-typography dramatic-rhythm master-visual production-audit rendering-3
do
  node "tests/$test.cjs" || exit 1
done
```

Tahap 3 masih mencakup audit audio, performa, rendering, beban ekstrem dan integrasi akhir.
