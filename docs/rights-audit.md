# Fase 1 · Hak cipta dan lisensi · V1630

Acuan awal adalah repositori pada fbd1c5a dan keluaran V1630 dengan karakter bawaan. Unggahan awal 1f718cc tidak membuktikan siapa pencipta setiap karya. Tidak ditemukan dokumen yang memberi izin komersial per aset untuk seluruh katalog. Status awal **belum diverifikasi** berarti bukti masih diperlukan. Pemilik dapat melengkapi bukti karya sendiri, kontrak atau lisensi pihak ketiga. Laporan ini tidak memberikan lisensi.

## Sebelum menerbitkan satu video

1. Di **Simpan, buka & panduan AI → Hak cipta & lisensi**, tekan **Muat & cek naskah**. Aplikasi memulai ulang pratinjau. Simpan daftar ID dari hasil pemeriksaan bersama versi proyek. Ulangi setelah mengganti naskah, karakter atau suara.
2. Unduh inventaris JSON. Cari pasangan kategori dan ID. Lengkapi pembuat, sumber atau berkas asli, ruang lingkup izin, kredit, bukti serta tanggal pemeriksaan di salinan sendiri. Catat versi desain jika karakter diubah. Unduhan baru selalu berupa formulir kosong.
3. Dahulukan musik, suara unggahan dan visual yang menampilkan karya pihak lain. Pastikan hak komposisi dan rekaman, persetujuan pengisi suara, wilayah, masa berlaku dan izin penggunaan komersial di platform tujuan. Hilangkan atau ganti bagian yang belum jelas. Jika musik dihapus dari naskah, periksa lagi suara otomatis.
4. Tonton hasil akhir dan cek dialog, merek, kostum, kemiripan tokoh, karya seni, bangunan dan kredit. Pemeriksaan naskah hanya membaca referensi utama di scene dan jadwal suara aktif. Komponen turunan, perubahan saat aksi, objek yang tertutup, serta isi rekaman perlu diperiksa manual.
5. Simpan bukti dan hasil ekspor per video. Izin untuk video dan izin membagikan aset mentah bisa berbeda. Kelayakan akun dan kebijakan orisinalitas platform perlu penilaian terpisah.

## Temuan katalog

| Kelompok | Sumber dalam index.html | Yang perlu dikonfirmasi |
|---|---|---|
| 40 desain, 280 SVG | CH, characterSVG, tampak depan, samping dan lima sudut lain | Sketsa, pembuat, acuan desain serta perubahan lokal |
| 1.123 latar | BG dan WORLD_LANDMARKS_V143 | 100 latar bertanda landmark diprioritaskan untuk tinjauan arsitektur, seni dan merek |
| 1.059 objek dan 162 properti | OD dan PROP | Asal bentuk, simbol dan kemasan |
| 43 ekspresi serta 58 gerak per arah depan dan samping | EX, MV, MVF | Asal rig dan pose |
| 180 musik | SoundEffects.catalog, storyScores dan filmScore | Komentar kode tentang orisinalitas dan sintesis lokal belum membuktikan hak komposisi |
| 60 suasana dan 105 efek lainnya | SoundEffects.catalog | Asal suara dan hak penggunaan serta distribusi |
| Font | SVG memakai sans-serif atau system-ui dengan fallback sans-serif. UI memakai font sistem | Tidak ditemukan font tertanam di SVG. Tinjau syarat font perangkat jika menyertakan file font |

Total 2.888 entri inventaris. Satu desain karakter dihitung sekali. Jalankan `AUDIT_OUT=/tmp/rights node tests/rights-audit.cjs` dengan Playwright dan Chromium untuk menghasilkan inventaris, panduan, contoh dan hasil pemindaian. Atur CHROMIUM_PATH bila memakai Chromium sistem.

Pada 2.624 SVG ekspor, pemindaian pola tidak mendeteksi tautan HTTP eksternal dalam href/url, gambar raster tertanam, script, foreignObject, @font-face, nilai NaN/Infinity atau kecocokan daftar terbatas nama merek pada ID dan teks langsung. Pemeriksaan ini tidak mengenali bentuk logo, kemiripan visual atau melodi, dan tidak mengakses Content ID.

## Jika membagikan aplikasi atau salinan HTML

Pertahankan pemberitahuan lisensi yang tertanam di index.html. Risiko distribusi kode perlu ditangani secara terpisah dari peninjauan video.

| Komponen | Bukti dalam salinan aplikasi | Tindakan |
|---|---|---|
| h264-mp4-encoder 1.0.12, revisi 6d177fd043157606224cef4702e134dd31f6adfa | Pemberitahuan MIT dan blok MPL 1.1 dengan nama encoder | Cocokkan cakupan kedua pemberitahuan dengan sumber build |
| libmp4v2 d49b4466ed76fc23b59e31a5f7f10f34b30ad7c4 | MPL 1.1 | Prioritas tinggi untuk akses kode sumber yang sesuai, termasuk modifikasi |
| minih264 25f441086ac8f2eef1c883476c095f9397843ac8 | CC0 1.0 | Pertahankan catatan sumber. Hak paten codec di luar pemeriksaan |
| MP4Box.js 0.5.4 dan mp4-muxer | BSD 3-Clause dan MIT Vanilagy | Sertakan pemberitahuan dan syarat distribusi terkait |
| canvg 4.0.3, performance-now 2.1.0, raf 3.4.1, rgbcolor 1.0.1, stackblur-canvas 2.7.0, svg-pathdata 6.0.3 | Pemberitahuan MIT atau opsi MIT di bagian renderer | Pertahankan juga pemberitahuan Microsoft dan dependensi terbundel |

[Arsip sumber yang dirujuk aplikasi](https://mesin-stickman-shorts-ekspor.retweet-lynxes-1e.chatgpt.site/software-encoder-source.tar.gz) mengembalikan HTTP 403 pada pemeriksaan dari lingkungan audit. Salinan arsip tidak ditemukan dalam repo. Verifikasi akses publik dari jaringan lain, cocokkan dengan build dan sediakan kembali arsip bila diperlukan. Inventaris dependensi transitif worker, termasuk buffer dan safe-buffer, masih memerlukan pencocokan dengan daftar paket build asli. Pemeriksaan ini belum menyatakan kepatuhan distribusi tuntas.
