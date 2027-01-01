# Stickman Studio 3.0 · Fase 30, tahap 3

Uji produksi V1629 memakai Chromium Linux melalui Playwright. Sebagian pengujian memakai profil ukuran layar dan identitas browser iPhone 13. Pengujian ini tidak mengukur Safari di iPhone fisik. Dua laporan sebelumnya membahas [karakter](master-audit-1.md) dan [visual](master-audit-2.md).

## 11. Audio

V1628 memindai semua efek setiap kali menyusun satu blok sampel. V1629 mengindeks efek per detik, mempertahankan urutan campuran dan memasukkan efek yang melintasi batas waktu. Pemutar melepaskan referensi sumber suara yang selesai. Pengaturan manual dan jeda pembuka tetap berlaku.

Uji lari bolak-balik 10 menit menghasilkan 1.682 efek otomatis, termasuk latar yang terus berbunyi. Uji membandingkan 96 blok pendek berisi 1.024 sampel dengan bagian yang sama dari campuran linear panjang pada dua kanal. Semua sampel cocok. Uji tambahan meliputi perubahan suara, jeda, penurunan volume latar, lip-sync, efek minum dan arah suara kendaraan.

Dalam pengukuran akhir berurutan, satu putaran terdiri dari 2.400 blok PCM dan pemeriksaan isi sampel. Setelah satu pemanasan, tiga putaran V1628 memerlukan 117, 132 dan 122 ms. V1629 memerlukan 54, 61 dan 52 ms. Nilai pemeriksaan kedua versi sama, 373671464. Perbaikan median dari 122 ke 54 ms berlaku untuk tolok ukur ini saja. Waktu ekspor video juga dipengaruhi penggambaran dan kompresi.

## 12. Performa

Pengukuran JavaScript dan tata letak SVG memakai 180 frame per skenario setelah pemanasan.

| Adegan | Median | Persentil 95 |
|---|---:|---:|
| HP | 7,8 ms | 10,9 ms |
| Kafe dengan tiga karakter | 11,6 ms | 19,9 ms |
| Hujan | 6,1 ms | 10,1 ms |

Angka ini mengecualikan pengecatan layar dan encoding. Dalam empat putaran tambahan pada naskah lari, jumlah elemen SVG di titik kembali tetap 1.908. Heap JavaScript setelah permintaan pembersihan memori tercatat 34,6 / 35,4 / 35,7 / 35,7 MiB pada satu pengujian. Ini tidak mencakup seluruh RAM browser. Ekspor native dapat menggunakan jauh lebih banyak memori. Hasil ini belum membuktikan aplikasi bebas kebocoran memori.

## 13. Ekspor

Demo Panduan AI 691 memakai MP4 bertahap, 360 × 640 pada 24 fps dengan efek otomatis dan notifikasi. Sebanyak 293 frame dihasilkan. Durasi audio dan video 12,2 detik. Salinan unduhan menggunakan audio AAC untuk kompatibilitas. File asli Chromium memakai Opus.

Uji klip satu detik pada 720p, 1080p, 1440p dan 2160p menghasilkan 24 dari 24 frame pada masing-masing resolusi. Uji 1080p memakai MP4 bertahap dengan audio. Tiga resolusi lainnya memakai WebCodecs tanpa audio. Dukungan 4K pada browser ini tidak menjamin dukungan pada semua perangkat.

Uji penuh lain menghasilkan video tanpa audio 60 detik, 360 × 640 dan 24 fps melalui WebCodecs dengan renderer SVG. FFprobe membaca 1.440 frame H.264 dari berkas akhir. Enam pola adegan diulang dua kali. Proses Chromium selama ekspor ini teramati melampaui 3 GiB RSS, termasuk sumber daya browser. Ini pengamatan penggunaan RAM proses, bukan ukuran file atau ukuran heap JavaScript. Pengujian tidak menjamin proyek panjang akan selesai di HP.

Untuk proyek panjang, buka **Resolusi & format**. Estimasi membedakan beban bitrate dan ukuran kanvas. Bila memori terbatas, uji satu bagian terlebih dahulu. MP4 bertahap dan pemisahan naskah dapat mengurangi beban. Saran durasi dihitung dari anggaran data dan bitrate, sehingga hasil aktual dapat berbeda.

## 14. Beban panjang

| Menit | Adegan | Frame pada 30 fps, dihitung | Efek | Sampel maju dan mundur |
|---:|---:|---:|---:|---:|
| 1 | 12 | 1.800 | 68 | 24 |
| 3 | 36 | 5.400 | 200 | 72 |
| 5 | 60 | 9.000 | 332 | 120 |
| 10 | 120 | 18.000 | 662 | 240 |

Enam pola adegan memadukan hujan, kendaraan, tiga tokoh, dialog, HP, minum dan koper. Pemeriksaan membandingkan kamera, subtitle dan status kartu pesan pada titik waktu yang sama. Naskah 3, 5 dan 10 menit diuji memakai sampel, tanpa ekspor penuh. Batas unggah rekaman 8 MB dan 120 detik serta batas 256 efek manual tetap berlaku.

## 15. Integrasi

Ditemukan teks dan label aksesibilitas yang masih menyimpan narasi sebelumnya saat masuk ke adegan tanpa narasi. Teks sudah tersembunyi secara visual. V1629 membersihkan teks, label dan informasi halaman agar hasil maju dan mundur sama.

Uji membuka contoh minimal proyek JSON versi 1, mengunduh ulang dan membukanya lagi. Versi tidak dikenal ditolak tanpa mengganti naskah aktif. Panduan AI 691 diperiksa terhadap database ekspor, termasuk 40 karakter dan 280 SVG. Ini belum mencakup setiap variasi proyek lama.

## Uji ulang

Jalankan dari akar repo dengan Playwright dan CHROMIUM_PATH yang sesuai. Uji satu menit memerlukan Chromium dengan encoder H.264 WebCodecs.

```sh
for test in audio-intelligence audio-intelligence-2 title-intro mobile-captions master-visual playback pacing animation-optimizer production production-audit final-review professional-rendering rendering-3 master-production
do
  node "tests/$test.cjs" || exit 1
done
node tests/audio-benchmark.cjs
node tests/animation-benchmark.cjs
node tests/export-minute.cjs
```
