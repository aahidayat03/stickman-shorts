# stickman-shorts

## V1630 · Pemeriksaan hak cipta

Buka **Simpan, buka & panduan AI → Hak cipta & lisensi** untuk memuat dan memeriksa referensi naskah secara lokal atau mengunduh inventaris seluruh katalog. [Catatan audit dan cara melengkapi bukti](docs/rights-audit.md) mencakup batas pemeriksaan dan tindak lanjut sumber encoder.

## Stickman Studio 3.0

Fase 1 **Anatomy 3.0** dirilis pada V1511. Gunakan gaya Kartun. Bentuk bahu, leher, dada, pinggang, pinggul dan anggota gerak menyesuaikan profil tubuh serta pose. Karakter lama tanpa tipe badan memakai profil normal. Format naskah tetap sama. Mode ringan menyederhanakan kontur pakaian dan celana.

Uji perubahan dengan `node tests/anatomy-3.cjs` menggunakan Playwright dan Chromium. Cek juga `tests/anatomy-2.cjs` untuk enam pose pada seluruh karakter.

Fase 2 **Face Evolution** dirilis pada V1521. Pilih gaya Kartun. Bandingkan wajah saat `diam:depan`, `diam:tiga_perempat_kanan` dan `diam:tiga_perempat_kiri`. Saat bicara, bagian bawah rahang mengikuti bukaan mulut tanpa menarik hidung di profil penuh. Detail cahaya wajah disederhanakan pada mode ringan. Naskah lama tetap memakai format yang sama.

Jalankan `node tests/face-evolution.cjs` untuk memeriksa simetri kontur, gerak rahang, pengulangan frame dan mode ringan.

Fase 3 **Eye Intelligence** dirilis pada V1531. Dalam gaya Kartun, gerak mata menyesuaikan jarak HP atau buku dan mengikuti jeda baca, ketikan serta guliran. Gunakan `bicara` dan `ke_ID` untuk dialog. Ekspresi `melirik_kiri` dan `melirik_kanan` tetap diutamakan. Pilih mode detail untuk melihat perubahan pupil akibat pencahayaan.

Jalankan `node tests/eye-intelligence.cjs` untuk menguji fokus dekat, waktu baca, pengulangan frame, gerak terbatas dan respons pupil.

Fase 4 **Hair Evolution** dirilis pada V1541. Coba Q7 di taman dengan angin berganti arah. Mode detail Kartun menampilkan lapisan poni, kilau ikal dan pantulan mengikuti tekukan rambut. Uji dengan `node tests/hair-evolution.cjs` dan `node tests/hair-physics.cjs`.

Fase 5 **Character DNA** dirilis pada V1551. Bandingkan A dan B dengan perubahan emosi yang sama dalam contoh Panduan AI 658. Di gaya Kartun, ID menentukan variasi wajah otomatis dan bagian yang lebih dulu bergerak saat tokoh bereaksi dalam diam. Pilihan wajah manual tetap berlaku. Jalankan `node tests/character-dna.cjs`.

### Human Motion

**V1607 — Audit ekstrem BAB 2.** Coba tujuh adegan di `extremeMotion.examples` dalam Panduan AI 669. Jalankan `node tests/extreme-motion.cjs` untuk memeriksa putaran membawa koper, langkah setelah bangkit dari kursi, kotak dua tangan, angin, perubahan sudut dan kesinambungan emosi. [Laporan audit](HUMAN-MOTION.md#audit-ekstrem-bab-2-pada-v1607).

[Lihat rincian gerak, batasan dan cara membandingkan dengan V1601](HUMAN-MOTION.md).

Jalankan `node tests/human-motion.cjs` dengan Playwright dan Chromium.

**Fase 6 — Motion Matching (V1561)**. Sambungan jalan dan lari mengikuti fase kaki dan laju langkah. Badan memimpin perubahan tempo, lalu siku menyusul. Jalur yang terhalang tetap memakai navigasi lama.

**Fase 7 — Physical Intelligence (V1571)**. Pada langkah profil Kartun, lutut menyerap beban dan dada mengimbangi barang bawaan. Bayangan kontak mengikuti tekanan tumit hingga ujung kaki dan berkurang saat kedua kaki terangkat.

**Fase 8 — Full Body IK (V1581)**. Jangkauan satu tangan yang kurang dibantu kemiringan dada dan tekukan lutut terbatas. Telapak tetap pada titik asal. Putaran lengan memilih sudut terpendek.

**Fase 9 — Secondary Motion (V1591)**. Gerakan kepala, bahu, siku, rambut, kain dan tas mengikuti sampel langkah sebelumnya. Panjang rambut, jenis baju dan beban memengaruhi jeda. Mode ringan melewati sampel detail tambahan.

**Fase 10 — Behavioral Animation (V1601)**. Tokoh gugup melenturkan jari, tokoh bosan berganti tumpuan dan tokoh sedih menunduk. Respons pendengar mengikuti aksen dialog dan ciri tokoh. Waktu gerak mengikuti naskah.

**V1602 — Sambungan gestur**. Gerak bebas memakai kecepatan akhir sendi, jarak ayun, arah siku dan tempo karakter. Diam sebelum aksi memberi waktu untuk ancang-ancang.

**V1603 — Keseimbangan barang bawaan**. Saat berdiri membawa beban, pinggul dan lutut mengimbangi posisi genggaman, berat dan bentuk benda.

**V1604 — Dua tangan pada satu benda**. Kedua tangan mendekati sisi kotak pendingin secara terpisah lalu mempertahankan jarak pegangan saat diangkat, dibawa dan diturunkan.

**V1605 — Respons kain dan aksesori**. Jaket, hoodie, rok, gamis, sarung dan kaus longgar memiliki respons gerak berbeda di mode detail.

**V1606 — Bahasa tubuh berbasis emosi**. Gunakan diam atau berdiri dengan tangan kosong. Intensitas halus dan kuat serta emosi campuran mengatur kepala, bahu, badan, siku, pergelangan dan jari.

Uji tambahan dengan `node tests/motion-depth.cjs` meliputi gestur, tumpuan, pegangan dua tangan, kain, emosi dan respons pendengar. Dalam dialog kelompok, gunakan `sutradara`, `bicara` dan `ke_ID` untuk mengarahkan penerima pesan. Pengamat mengikuti aksen dengan jeda dan kekuatan sesuai posisi mereka.

### Visual Revolution

**Fase 11 — Material 3.0 (V1608)**

Pilih gaya Kartun dan matikan mode ringan. Di Panduan AI 670, salin enam baris dari `material3.examples` secara berurutan. Naskah lama tetap dapat dipakai. Semua penyesuaian bahan berjalan otomatis.

| Detik | Adegan | Detail yang perlu dilihat |
|---|---|---|
| 0–6 | Adi di taman saat kering lalu hujan | Bandingkan kilau poni dan warna kaus. Gradasi kulit mengikuti arah cahaya pada wajah, leher dan lengan. |
| 6–9 | Jaket denim di kafe | Serat diagonal dan warna bahu di bawah lampu hangat. Efek basah luar ruangan harus hilang. |
| 9–12 | Meja dan kopi | Alur kayu membelok di sekitar mata kayu. Kilau keramik berbeda dari kayu. |
| 12–15 | Minum | Pita pantulan mengikuti kemiringan gelas dan tetap di dalam kontur. |
| 15–18 | Layar HP | Pantulan tepi logam mengikuti sudut HP tanpa melintasi teks. |

**Cakupan.** Lima jenis tekstur pakaian mengikuti model busana. Kaus memakai pola katun, hoodie memakai pola fleece, kemeja dan gamis memakai pola linen, jaket biasa memakai permukaan lebih licin dan denim memakai serat diagonal. Bekas pakai tambahan ditempatkan di sandaran kursi makan dan sisi belakang HP tertentu. Serat dan bekas pakai sengaja halus. Mode ringan menyembunyikan detail halus untuk mengurangi beban gambar.

**Batasan.** Mesin memakai gradasi SVG dan pantulan bergaya kartun. Kelembapan mengikuti kondisi lokasi luar ruangan, tanpa perhitungan terpisah untuk bagian tubuh yang terlindung payung. Perabot yang belum dikenali masih memakai perkiraan dari warna. Tidak semua aset punya tekstur khusus.

**Pengujian.** Jalankan `node tests/material-3.cjs` dengan Playwright dan Chromium. Tes memeriksa perpindahan waktu bolak-balik, pergantian mode ringan, batas pantulan gelas, pemisahan warna furnitur dan kesesuaian Panduan AI dengan basis data SVG.

#### Fase 12 — Environmental Depth (V1609)

Gunakan delapan baris `environmentalDepth.examples` dalam Panduan AI 671. Naskah ini berdurasi 24 detik. Coba putar, geser mundur dan lihat ulang pada waktu yang sama.

| Detik | Apa yang perlu diperhatikan |
|---|---|
| 0–6 | Gedung, trotoar dan pejalan kaki bergerak dengan kecepatan berbeda saat kamera bergeser. Garis ubin mengikuti perspektif jalan. |
| 6–9 | Jarak sambungan papan lantai kamar menyempit ke arah dinding. |
| 9–12 | Di kafe, meja tetap di tengah, kopi tetap di meja dan kursi tanpa posisi mendapat ruang di kiri. |
| 12–18 | Di taman, perhatikan kaki karakter D di belakang bilah bangku ketika menjauh, lalu saat kembali ke depan. |
| 18–21 | Saat taksi lewat, dasar tiang ikut berpindah dengan trotoar. Titik lampu tetap sejajar dengan sumber cahaya. |
| 21–24 | Kamera mendekati cangkir di meja belakang. Pada latar kafe, skala keduanya sekitar 79,5% dari ukuran di bidang utama sebelum zoom kamera. |

**Penempatan.** Untuk meminta kursi otomatis, tulis `kursi_makan:kecil`. Untuk menentukan sisi, tulis `kursi_makan:kanan:kecil`. Mesin mengatur meja dan kursi dalam ruangan yang tidak diberi posisi sebelum menghitung dudukan, benda di atas meja dan jalur gerak. Jika lantai penuh, lihat peringatan di aplikasi. Coba `lantai_jauh` atau kurangi jumlah furnitur.

**Batasan.** Ini proyeksi lapisan SVG. Bangku bawaan taman mengatur urutan gambar saat karakter lewat. Untuk aksi duduk, gunakan objek kursi yang mendukung interaksi. Posisi eksplisit tetap bisa bertumpuk. Respons jarak dan cuaca bergantung pada lapisan yang tersedia di setiap latar. Mode ringan mengurangi detail, dan pengaturan pengurangan gerakan menonaktifkan paralaks tambahan.

**Pengujian.** Jalankan `node tests/environmental-depth.cjs` dengan Playwright dan Chromium. Uji ini mencakup 40 sampel adegan, peralihan kamera dua arah, kontak roda, kaki pejalan kaki, skala belakang, penempatan dan peringatan ruang sempit. Uji pendamping ada di `tests/world-scale.cjs`, `tests/environment-2.cjs`, `tests/stage.cjs` dan `tests/cinematic.cjs`.

### Fase 13 — Object Evolution (V1610)

Pakai naskah lama untuk melihat detail otomatis. Perubahan gambar mencakup **31 objek lokasi dan 14 properti tangan**. Contohnya anyaman kursi, sambungan meja, lipatan kasur, keyboard laptop, roda kendaraan, isi mangkuk mi dan embun di gelas. Delapan jenis furnitur punya variasi bekas pakai yang tetap sama saat video diputar ulang. Tangan menyangga mangkuk dari bawah agar isi terlihat.

**Coba di aplikasi.** Unduh Panduan AI 672 dan salin baris dari `scriptGuide.objectEvolution.examples`. Sebelas adegan berdurasi 33 detik. Perhatikan laptop pada detik 6–12, HP pada 12–15, taksi dan skuter pada 15–21, lalu minuman, mi, tas dan kotak pendingin pada 21–33.

Untuk memilih kondisi awal, tambahkan satu token opsional di kolom objek.

| Objek | Pilihan |
| --- | --- |
| `laptop_besar` | `kondisi_tertutup`, `kondisi_terbuka`, `kondisi_mati`, `kondisi_aktif` |
| `komputer_desktop` | `kondisi_mati`, `kondisi_aktif` |
| `hp_besar` | `kondisi_mati`, `kondisi_terkunci`, `kondisi_aktif`, `kondisi_notifikasi` |
| `buku_terbuka` | `kondisi_tertutup`, `kondisi_terbuka` |
| `lampu_meja` | `kondisi_redup`, `kondisi_nyala`, `kondisi_mati` |

```text
3 | kantor | siang | D:tenang:diam | makro_objek:laptop_besar:cut | meja_belajar:tengah:besar, laptop_besar:tengah:sedang:meja:kondisi_tertutup
3 | kantor | siang | D:tenang:diam | makro_objek:laptop_besar:cut | meja_belajar:tengah:besar, laptop_besar:tengah:sedang:meja:kondisi_aktif
```

Pertahankan lokasi, ID, posisi, ukuran dan urutan benda sejenis untuk meneruskan kondisi ke baris berikutnya. Pisahkan kondisi awal dari aksi memakai benda. Hindari kombinasi dengan gerak fisika atau posisi atas. Untuk tas di tangan, tulis `A:tenang:diam:tas_punggung:tas_terbuka` dan ulangi penanda selama tas terbuka. Berlaku juga untuk `tas`.

**Batasan.** Perubahan tutup laptop dan buku berupa pergantian gambar antaradegan, tanpa gerakan tangan membuka engsel. Suspensi tambahan khusus taksi mengikuti laju dan dimatikan dalam mode ringan atau pengurangan gerakan. Lampu peringatan taksi mengikuti aksi pintu. Naskah tetap mengatur isi pesan melalui `@isi`.

**Pengujian.** Jalankan `node tests/object-evolution.cjs` dengan Playwright dan Chromium. Tes memeriksa batas gambar SVG, 22 cuplikan saat maju dan mundur, gerak roda dan bodi, mode ringan, pengurangan gerakan, 15 kondisi beserta kelanjutannya dan penolakan kondisi yang salah.

### Fase 14 — Lighting 3.0 (V1611)

Pilih gaya **Kartun**. Pencahayaan mengikuti waktu, cuaca, ekspresi dan posisi benda secara otomatis. Naskah lama bisa langsung dipakai. Panduan AI 673 dan database aset memuat sepuluh contoh di `scriptGuide.lighting3.examples`. Gabungkan dengan baris baru untuk memutar demo 31 detik.

| Detik | Yang bisa diperiksa |
| --- | --- |
| 0–6 | Bandingkan arah terang pada rambut dan panjang bayangan saat berjalan di taman siang dan sore. |
| 6–9 | Pantulan HP pada dagu dan mata saat membaca di kamar malam. |
| 9–19 | Di kanan meja kantor, layar laptop mati, lalu menyala dan dipakai mengetik. Perhatikan perubahan warna kulit dan lengan dekat layar. |
| 19–22 | Berkas lampu gantung berhenti di meja kafe. Bayangan pendek mengikuti arah cahaya di setiap kaki meja. |
| 22–25 | Lampu taksi memengaruhi bayangan orang di depan kendaraan di jalan basah. |
| 25–31 | Dengan latar dan waktu tetap, warna terang dan bayangan berubah saat ekspresi beralih dari sedih ke senang. |

**Sumber cahaya.** Lampu yang dominan menentukan arah gradasi pada karakter. Garis terang mengikuti kontur rambut yang bergerak. Material halus seperti kaca dan logam memberi pantulan tepi yang lebih kuat daripada kayu. Bayangan pose memakai arah lampu kendaraan di dekat kaki ketika malam.

**Kontrol layar.** Gunakan `laptop_besar:kanan:besar:meja:kondisi_mati` lalu ubah akhiran ke `kondisi_aktif` pada adegan berikutnya. Laptop tertutup juga padam. Layar HP besar terkunci lebih redup daripada layar dengan notifikasi. Saat karakter mulai mengetik, pakai aksi `mengetik_komputer:pakai_laptop_besar`. Untuk HP di tangan pakai `membaca_hp`.

**Batasan.** Cahaya merupakan simulasi SVG. Sumber layar tambahan berlaku pada objek lokasi `hp_besar`, `laptop_besar` dan `komputer_desktop` tanpa gerak fisika. Berkas gantung memperhitungkan penghalang pada sumbu tengahnya. Mode ringan menghilangkan sorotan rambut dan cahaya layar tambahan. Pengurangan gerak meniadakan peralihan warna emosi antaradegan selama 0,52 detik.

**Uji.** Jalankan `node tests/lighting-3.cjs` dengan Playwright dan Chromium. Tes membandingkan urutan maju dan mundur, sepuluh kondisi layar, penghalang berkas, arah lampu kendaraan, transisi emosi, mode ringan dan pengurangan gerak.

### Fase 15 — Atmospheric Rendering (V1612)

Pilih gaya **Kartun**. Salin sepuluh baris di `scriptGuide.atmosphericRendering.examples` dari Panduan AI 674 atau database aset. Tidak ada kolom naskah baru.

| Detik | Yang bisa diperiksa dalam demo |
| --- | --- |
| 0–9 | Di taman, perhatikan kabut dekat tanah, postur saat berjalan melawan angin, lalu kunang-kunang ketika angin mereda pada malam hari. |
| 9–15 | Kabut menyebarkan cahaya lampu jalan dan taksi. Percikan di aspal lebih tinggi daripada di tanah taman. |
| 15–21 | Hujan menjadi gerimis lalu berhenti. Riak mereda dan genangan menyusut dengan kecepatan berbeda. |
| 21–27 | Di kamar, hujan mengikuti arah angin di jendela. Kilat menerangi kaca dan ruangan sesaat. Tetesan tertinggal ketika pagi tiba. |
| 27–30 | Di hutan, latar jauh memudar dan kabut bergerak mengikuti angin. |

**Mengatur suasana.** Pakai `hujan` atau `gerimis`, lalu tambahkan `kabut` bila perlu. Gunakan satu arah seperti `angin_kiri` dengan `angin_kencang` dan `hembusan_angin`. Di jalan kota, angin kencang kini tidak otomatis memunculkan daun. Tulis `daun_gugur` untuk meminta efek itu secara eksplisit. Kunang-kunang otomatis muncul saat malam tenang di taman, hutan, kebun dan taman kupu-kupu. Pertahankan lokasi agar air di jalan atau kaca surut bertahap.

**Batasan.** Efek menggunakan lapisan SVG. Respons badan dan langkah diprioritaskan untuk karakter yang bebas bergerak. Aksi berpasangan, genggaman dan kendaraan mempertahankan pose interaksinya. Mode ringan menyederhanakan cuaca. Kilat dari `kilat` atau `badai` dinonaktifkan dalam mode ringan dan pengurangan gerak.

**Pengujian.** Jalankan `node tests/atmospheric-rendering.cjs` menggunakan Playwright dan Chromium. Uji mencakup sepuluh adegan, pemutaran ulang setelah pindah waktu, 144 sampel cuaca ekstrem, batas jumlah elemen efek dan pemisahan cuaca luar dari interior. Tes pendamping meliputi `tests/atmosphere.cjs`, `tests/wind.cjs`, `tests/ground-footsteps.cjs` dan `tests/stage.cjs`.

Bab 3 selesai. Bab 4 **Intelligent Acting** dimulai dengan fase 16.

### Fase 16 — Emotional Memory (V1613)

Gunakan gaya **Kartun**. Riwayat mengikuti ID setiap karakter dan waktu naskah. Emosi yang bertahan lama meninggalkan pengaruh lebih kuat daripada reaksi singkat. Setelah karakter keluar dari adegan, pengaruh itu berkurang selama ia tidak terlihat. Lokasi boleh berganti. Memuat ulang naskah menghitung ulang riwayat dari awal.

Coba contoh ini untuk melihat perbedaan antara senyum biasa dan senyum setelah menangis.

```text
3 | kamar | malam | A:menangis:diam:depan | reaksi:A:halus | | Hari ini ditolak lagi.
2 | kafe | sore | B:tenang:diam:depan | reaksi:B:halus | | Lalu ada pesan dari Ibu.
4 | kamar | malam | A:senang~halus:diam:depan | reaksi:A:halus | | Pulang aja dulu, Nak.
```

**Demo 30 detik.** Salin sepuluh baris di `scriptGuide.emotionalMemory.examples` dari Panduan AI 675 atau database aset.

| Detik | Yang bisa diperiksa |
| --- | --- |
| 0–12 | A menangis, keluar dari gambar dan kembali tersenyum. Amati alis dan sisa air mata. B punya riwayat sendiri. |
| 12–18 | Ekspresi campuran `senang+sedih` memberi jalan pada rasa lega. |
| 18–24 | B mereda setelah marah. Perhatikan ketegangan bibir, posisi bahu dan gerak napas. |
| 24–30 | Ketakutan A mereda setelah perubahan ekspresi dalam satu baris. |

**Kontrol dan batasan.** Gunakan `~halus` atau `~kuat`, maksimal tiga ekspresi per baris. Pembawaan karakter memengaruhi pemulihan. Pilih pose diam dengan tangan kosong agar respons terlihat jelas. Gerak mulut saat bicara, tatapan manual dan kontak benda diprioritaskan. `pasif` menonaktifkan lapisan ini pada baris tersebut tanpa menghapus riwayat. Mode pengurangan gerak mematikan lapisannya. Mesin mengikuti ekspresi tertulis, sehingga lompatan waktu dalam narasi tidak otomatis menghapus pengaruh adegan sebelumnya.

**Pengujian.** Jalankan `node tests/emotional-memory.cjs` dengan Playwright dan Chromium. Uji meliputi 40 karakter, perpindahan lokasi, kemunculan kembali, ekspresi beruntun, pemisahan aksi, putar mundur, prioritas dialog dan pemuatan naskah baru.

### Fase 17 — Micro Expression (V1614)

Pilih gaya **Kartun**, matikan mode ringan, lalu gunakan kamera `reaksi` atau `zoom_wajah`. Beri karakter waktu sekitar tiga detik untuk diam dengan tangan kosong. Aksen wajah muncul sesekali setelah respons utama. Waktu, sisi alis yang bergerak dulu dan kekuatannya mengikuti karakter. Pergantian kamera saat ekspresi yang sama berlanjut tidak memulai ulang gerakan.

**Demo 30 detik.** Salin sepuluh baris di `scriptGuide.microExpression.examples` dari Panduan AI 676 atau database aset. Untuk memeriksa satu gerakan, jeda video lalu gunakan tombol maju dan mundur satu frame.

| Detik perkiraan | Yang bisa diperiksa |
| --- | --- |
| 4,1–4,5 | Senyum Adi melemah sebentar setelah sedih. |
| 10,4–10,7 | Saat curiga, satu alis bergerak lebih dulu. |
| 13,3–13,7 | Lirikan dan ketegangan bibir saat gugup. |
| 16,5–16,8 | Tekanan bibir dan lekuk di sekitar rahang saat menahan marah. |
| 19,1–19,5 | Kelopak bawah menegang dan bibir bergetar saat menahan tangis. |
| 25,2–25,5 | Aksen di sekitar mata tetap bekerja saat bibir mengikuti dialog. |

**Kontrol.** Pakai `senang+sedih` untuk menyatakan perasaan campuran. Mesin juga menggunakan sisa emosi dari fase 16. Lirikan manual, arah tatapan ke lawan bicara, aksi dengan properti dan gerakan kontak diprioritaskan. Saat ada trek suara atau penanda `bicara`, lapisan baru tidak menggerakkan bibir. Untuk menonaktifkan aksen tambahan, gunakan `pasif` pada pose diam, mode ringan atau pengurangan gerak.

**Batasan.** Aksen mengikuti ekspresi tertulis dan riwayat karakter. Mesin tidak menyimpulkan kebohongan dari teks. Perubahan rahang menggunakan lekuk dan bayangan wajah kartun. Gerakan kecil paling mudah dilihat saat wajah menghadap kamera.

**Uji.** Jalankan `node tests/micro-expression.cjs` dengan Playwright dan Chromium. Tes mencakup 40 karakter, tujuh sudut, pergantian ekspresi, pemutaran ulang dari belakang, kedipan, perlindungan dialog dan kontrol gerak.

### Fase 18 — Social Intelligence (V1615)

Pilih gaya **Kartun** dengan mode ringan dan pengurangan gerak dimatikan. Tulis satu pembicara per baris. Gunakan `bicara:ke_B` untuk menyapa B. Dalam percakapan dua orang, mesin dapat memilih lawan bicara otomatis. Dalam grup, tulis tujuan sapaan agar pengamat bisa melirik penerima dan merespons lebih pelan.

Gunakan `B:netral:diam:depan` untuk melihat respons wajah. Karakter yang sudah punya ekspresi sendiri tetap bisa bereaksi lewat postur. Jarak memengaruhi seberapa jauh badan condong, tanpa menggeser kaki. Mesin menyimpan kehangatan, kekhawatiran dan ketegangan per pasangan ID sepanjang naskah. Pengaruhnya memudar seiring waktu. Arah tatapan manual, `pasif` dan pekerjaan tangan diutamakan.

**Demo 30 detik** tersedia di `scriptGuide.socialIntelligence.examples` dalam Panduan AI 677 dan database aset. Salin sepuluh baris ke kolom Naskah.

| Waktu | Yang bisa diperiksa |
| --- | --- |
| 0–9 detik | A dan B bergantian bicara. Perhatikan jeda sebelum pendengar menanggapi. |
| 9–15 detik | B marah lalu tenang. Sikap waspada A mereda perlahan. |
| 15–18 detik | B memanggil C dengan `ke_C`. Saat `membaca_hp`, C mengalihkan mata, menoleh, menurunkan HP sebentar lalu kembali membaca. |
| 18–30 detik | Bandingkan respons penerima dengan pengamat saat tujuan sapaan berubah. |

Respons panggilan HP memerlukan tujuan eksplisit dan waktu yang cukup (disarankan tiga detik). Mengetik dan menggulir tetap berjalan. Jalankan `node tests/social-intelligence.cjs` untuk memeriksa riwayat pasangan, urutan respons, pengulangan frame dan seluruh karakter.

### Fase 19 — Dialogue Performance (V1616)

Gunakan gaya **Kartun**. Matikan mode ringan dan pengurangan gerak untuk melihat detailnya. Pilih satu pembicara per baris, tambahkan `bicara:ke_B` untuk menyapa B, lalu gunakan kamera `sutradara` jika ingin fokus dan respons pendengar mengikuti percakapan.

```text
3 | kafe | sore | A:lelah:diam:depan:bicara:ke_B, B:netral:diam:depan | sutradara:A:halus | | Gue... sebenarnya udah **capek** banget.
```

- Tandai satu kata atau frasa dengan `**...**` per klausa. Mesin memperpanjang vokal yang ditekankan dalam waktu yang tersedia. Alis bergerak lebih dulu, diikuti kepala lalu tangan. Dalam mode sutradara, halaman subtitle, fokus kamera dan respons lawan bicara memakai waktu pengucapan yang sama dengan penyesuaian untuk keterbacaan dan jeda reaksi.
- Pakai `...` untuk ragu dan `?` untuk memberi aksen bertanya. Pengulangan seperti `Gue-gue` memberi jeda kecil di dalam frasa. Karakter diam dengan tangan kosong paling leluasa bereaksi. Gestur manual dan interaksi benda mendapat prioritas.
- Dengan rekaman aktif, intensitas suara, aksen dan jeda mengikuti rekaman. Bentuk bibir masih diperkirakan dari teks. Gunakan transkrip yang sesuai. Fitur ini tidak membuat sulih suara.
- Naskah lama tetap bisa dipakai. Untuk dialog padat, tambah durasi jika bentuk mulut atau pergantian subtitle terasa terlalu cepat.

**Demo 30 detik** tersedia di `scriptGuide.dialoguePerformance.examples` dalam Panduan AI 678 dan database aset. Periksa jeda dan kata *capek* pada detik 0–3, pengulangan pada detik 6–9, tekanan *pingsan* pada detik 9–12, dan pertanyaan pada detik 21–24.

Jalankan `node tests/dialogue-performance.cjs` dengan Playwright dan Chromium untuk menguji bentuk bibir, urutan aksen, jeda audio, dialog cepat dan panjang, pengulangan frame, mode ringan dan 40 karakter.

### Fase 20 — Silent Acting (V1617)

Dalam gaya **Kartun**, kosongkan kolom narasi dan hilangkan `bicara`, monolog serta suara impor. Matikan mode ringan dan pengurangan gerak. Contoh berikut memakai waktu perubahan emosi untuk menentukan kapan Adi menerima kabar buruk.

```text
8 | kamar | malam,lampu_hangat | A:senang~halus@1.2>sedih:membaca_hp:hp:depan | reaksi:A:halus
```

Mesin mengikuti emosi dalam naskah. Isi pesan di layar tidak dianalisis. Saat membaca, Adi berkedip, merapatkan bibir dan menarik napas. HP kemudian turun dan bahunya mengendur. Aksi mengetik serta menggulir tetap berjalan seperti biasa.

**Demo 30 detik** tersedia di `scriptGuide.silentActing.examples` dalam Panduan AI 679 dan database aset.

| Waktu | Gerakan yang bisa diperiksa |
| --- | --- |
| 0–8 detik | Perubahan ekspresi saat membaca HP dan genggaman ketika HP turun. |
| 8–14 detik | Jari menekuk, bibir menegang, lalu senyum terpaksa muncul. |
| 14–18 detik | Tatapan mencari arah sebelum kepala miring. Kamera `sutradara` mendekat perlahan. |
| 18–22 detik | Tangan mulai terangkat lalu ditarik kembali. |
| 22–30 detik | A mengarahkan tatapan ke B dengan `ke_B`. B melihat balik dan mengangguk. |

Gunakan `diam:depan` selama 3–4 detik dengan tangan bebas. Pertahankan ID, lokasi, aksi, arah dan emosi untuk menyambung reaksi di dua shot. Setelah emosi berat atau sapaan langsung, coba `netral` atau `tenang` untuk melihat sisa reaksi. Gunakan `pasif` untuk mematikan respons otomatis karakter.

Jalankan `node tests/silent-acting.cjs` dengan Playwright dan Chromium untuk memeriksa 40 karakter, pemutaran maju dan mundur, respons antarkarakter, transisi HP, kamera, dan batasan gerak.

Bab 4 selesai. Bab 5 **Cinematic Storytelling** dimulai dengan fase **21 — Cinematic Composition**.

### Fase 21 — Cinematic Composition (V1618)

Pilih gaya **Kartun** dan kamera `sutradara` tanpa ID target. Matikan mode ringan dan pengurangan gerak. Mesin memberi ruang ke arah pandang di potret tiga perempat, menahan bingkai bersama saat dua orang saling menatap, dan menjaga wajah peserta percakapan grup tetap terlihat.

```text
5 | kafe | sore | A:curiga:diam:depan:bicara:ke_C, B:netral:diam:depan, C:netral:diam:depan | sutradara | | Mereka suka kopi buatan gue?
```

- Untuk potret satu orang, gunakan `tiga_perempat_kanan` atau `tiga_perempat_kiri`. Tatapan manual yang bertahan cukup lama juga memengaruhi ruang pandang.
- Untuk dua orang tanpa dialog, gunakan `ke_ID` dan kosongkan narasi. Untuk 3–5 orang, gunakan maksimal satu pembicara per baris. Pertahankan aksi `diam` atau `berdiri` dengan tangan bebas selama setidaknya dua detik.
- Komposisi grup memakai posisi kepala dan kaki di beberapa waktu tetap. Mesin menghitung ulang ruang ketika letak subtitle berubah. Saat pergantian adegan, kamera tetap boleh bergerak untuk menyambut tokoh berikutnya.
- Komposisi grup otomatis tidak mengambil alih adegan dengan judul pembuka, kamera bertarget, gerakan berjalan, aktivitas benda atau rekaman suara.

**Demo 30 detik** tersedia di `scriptGuide.cinematicComposition.examples` dalam Panduan AI 680 dan database aset. Bandingkan arah potret pada detik 0–10, tatapan berdua pada detik 10–15 dan percakapan bertiga pada detik 15–30.

Jalankan `node tests/cinematic-composition.cjs` dengan Playwright dan Chromium.

### Fase 22 — Smart Blocking (V1619)

Dalam gaya **Kartun**, gunakan `masuk_kiri:ke_B` atau `masuk_kanan:ke_B` untuk mendatangi B. Matikan mode ringan dan pengurangan gerak. Biarkan B diam atau berdiri dengan tangan kosong. Urutan karakter tidak menentukan dari sisi mana A datang.

```text
5 | kafe | sore | B:tenang:diam:depan, A:senang:jalan:masuk_kiri:ke_B | sutradara | meja_kopi:tengah:sedang, kursi_makan:kiri:kecil
5 | kafe | sore | A:gugup:diam:depan:bicara:ke_B, B:netral:diam:depan | sutradara | meja_kopi:tengah:sedang, kursi_makan:kiri:kecil | Rahasia ya, besok teman kita ulang tahun.
```

- A memilih tempat di sisi kedatangannya jika ada ruang. Mesin memperhitungkan lebar tubuh, ruang untuk kepala, posisi B dan kedalaman furnitur. A memperlambat langkah dan menyisakan waktu untuk berhenti. B dapat mengikuti A dengan mata dan kepala saat datang atau pergi.
- Untuk percakapan baru dengan `sutradara` tanpa target kamera, kata seperti *rahasia*, *tenang aja*, *mundur* serta emosi awal membantu menentukan jarak. Pertahankan ID, lokasi dan penempatan benda untuk menyambung posisi. Dua orang yang sudah berdiri tidak bergeser hanya karena nada percakapan berubah.
- Untuk grup 3–5 orang, gunakan `diam` atau `berdiri` dan tangan kosong. Mesin mengatur barisan dan kedalaman pada awal pertemuan. Jika satu orang bergabung, mesin mencari celah di antara atau di sisi karakter yang sudah ada. Jika ruang tidak cukup, aturan navigasi biasa tetap berlaku.
- Kursi, gerakan kontak, instruksi arah dan properti tetap memakai pengaturan khususnya. Gunakan `duduk:pakai_kursi_makan` untuk menentukan kursi. Hindari menumpuk furnitur di jalur masuk.

**Demo 30 detik** tersedia di `scriptGuide.smartBlocking.examples` dalam Panduan AI 681 dan database aset. Amati pendekatan A pada detik 0–5, posisi saat berganti pembicara pada detik 5–15, kepergian A pada detik 15–20 dan kedatangan orang ketiga pada detik 25–30.

Jalankan `node tests/smart-blocking.cjs` dengan Playwright dan Chromium.

### Fase 23 — Advanced Camera (V1620)

Untuk memperlihatkan isi HP, pilih gaya **Kartun** dan kamera `sutradara` tanpa ID. Gunakan satu pembaca HP menghadap depan, pesan `@isi` dan perubahan ekspresi. Contoh ini bisa langsung ditempel.

```text
12 | kamar | malam,lampu_hangat | A:senang~halus@6.4>sedih:membaca_hp:hp:depan | sutradara | | | sfx:notifikasi@1.6:27 | @isi: A.hp=Maaf, kamu belum lolos seleksi.
```

Kamera membuka dengan suasana kamar, mendekati layar, menahan bingkai selama pesan dibaca, lalu kembali ke wajah Adi. Saat Adi menurunkan HP, kamera tetap memperlihatkan wajahnya. Kamera kemudian mundur untuk menutup adegan.

- Beri waktu 10–15 detik. Sisakan sekitar lima detik antara notifikasi dan perubahan ekspresi, lalu minimal tiga detik untuk reaksi. Tambahkan waktu untuk membaca pesan panjang. Jika waktunya kurang, mesin memakai urutan kamera sebelumnya.
- Naskah menentukan emosi. Tulis `tanpa_properti` di adegan berikutnya jika HP tidak lagi dibawa. Untuk kendali manual gunakan `dekati_objek:A.hp:halus` dan `reaksi:A:halus` di dua baris terpisah.
- Gerak kamera mengikuti arah langkah dan mereda saat pengereman. Dialog dua orang dapat menampilkan bahu lawan bicara jika bingkai cukup lebar. Arah fokus mengikuti pergantian pembicara.
- Pada potret tunggal, emosi menggeser garis mata. Perubahan ke `kaget`, `panik` atau `takut` dapat memiringkan gambar sesaat. Lapisan teks tetap tegak. Efek sudut dan kedalaman memakai komposisi 2D dan paralaks.
- Matikan mode ringan dan pengurangan gerak untuk melihat detail. Urutan pesan otomatis tidak mengambil alih judul pembuka, kamera bertarget atau rekaman suara impor. Saat zoom tinggi, latar jauh memakai pengurangan kontras untuk mengurangi beban filter.

**Demo 30 detik** tersedia di `scriptGuide.advancedCamera.examples` dalam Panduan AI 682 dan database aset. Periksa adegan HP pada detik 0–12, tracking pada detik 12–16, dialog pada detik 16–24 dan reaksi Adi pada detik 24–30.

Jalankan `node tests/advanced-camera.cjs` dengan Playwright dan Chromium.

### Fase 24 — Visual Storytelling (V1621)

Demo 20 detik ini memakai gambar dan pesan HP tanpa narasi. Pilih **Kartun** dan tempel tiga baris berikut.

```text
4 | kamar | malam,lampu_hangat | A:tenang:diam:depan | sutradara
12 | kamar | malam,lampu_hangat | A:senang~halus@6.4>sedih:membaca_hp:hp:depan | sutradara | | | sfx:notifikasi@1.6:27 | @isi: A.hp=Maaf, lamaran kerja kamu belum lolos seleksi.
4 | kamar | malam,lampu_hangat | A:sedih:diam:depan:tanpa_properti | sutradara
```

Di kamar, Adi melirik map CV sebelum notifikasi. Kamera memperlihatkan isi pesan, lalu wajahnya. Saat Adi kecewa, warna menjadi lebih dingin dan kamera mundur hingga map terlihat lagi. Coba ganti pesan dengan `Selamat, kamu lulus ujian.` dan kedua `sedih` dengan `lega` untuk melihat buku, warna hangat dan kamera yang mendekat.

Mesin mencocokkan kata kunci di `@isi` dengan satu tema (lamaran kerja, ujian atau tagihan). Emosi ditentukan penulis. Meja adalah dekorasi otomatis yang tidak bisa dipegang. Petunjuk dan reaksi memakai maksimal satu baris diam yang cocok di masing-masing sisi pesan. Pakai satu tokoh depan, kamera `sutradara` tanpa target dan kolom objek kosong. Hindari judul, dialog dan rekaman suara eksternal pada rangkaian ini. Mode ringan dan pengurangan gerak mempertahankan dekorasi tanpa tambahan gerak dan warna.

Contoh ada di `scriptGuide.visualStorytelling.examples` pada Panduan AI 683 dan database aset. Jalankan `node tests/visual-storytelling.cjs` dengan Playwright dan Chromium.

### Fase 25 — Dramatic Rhythm (V1622)

Pakai tiga baris atau lebih dengan kamera `sutradara` tanpa target, durasi tiap baris minimal 1,6 detik. Pertahankan setidaknya satu tokoh dari baris sebelumnya. Tempatkan perubahan emosi di baris tengah. Sisakan 0,72 detik sebelum perubahan dan 0,82 detik sesudahnya. Contoh 20 detik dari Panduan AI 684 dan database aset (`scriptGuide.dramaticRhythm.examples`).

```text
3 | kamar | malam,lampu_hangat | A:tenang:diam:depan | sutradara
12 | kamar | malam,lampu_hangat | A:senang~halus@6.4>sedih:membaca_hp:hp:depan | sutradara | | | sfx:notifikasi@1.4:27 | @isi: A.hp=Maaf, lamaran kerja kamu belum lolos seleksi.
5 | kamar | malam,lampu_hangat | A:sedih:diam:depan:tanpa_properti | sutradara
```

Notifikasi berbunyi pada detik 4,4. Ekspresi berubah pada detik 9,4 dan kamera menahan wajah sebelum mundur. Waktu bergerak lebih lambat di sekitar perubahan ini dan sedikit lebih cepat di bagian lain. Mesin mempertahankan batas setiap baris, waktu ekspresi dan efek suara. Jeda kamera tetap memberi ruang untuk gerak napas. Untuk menguji dampak serentak, coba rangkaian berikut.

```text
4 | taman | pagi | A:tenang:diam:depan | sutradara
4 | taman | pagi | A:tenang@2>kaget:diam:depan | sutradara | | Ternyata dia cuma bercanda! | sfx:bel@2:25
4 | taman | pagi | A:lega:diam:depan | sutradara
```

- Mesin memilih satu klimaks dari perubahan emosi yang memenuhi syarat. Pesan HP, bunyi dekat perubahan dan kata seperti “ternyata” menambah prioritas. Jika nilainya sama, perubahan terakhir menang.
- Profil memakai aturan kata kunci dan aksi. Urutannya Horor, Komedi, Romantis, Motivasi, Aksi, lalu Drama sebagai bawaan. Cek profil dan tahap di indikator tempo.
- Judul baru memulai rangkaian baru. Kamera manual, pergantian seluruh pemeran, gerak berurutan dalam satu baris dan tempo manual memisahkan rangkaian. Pakai `@tempo: normal` untuk mematikan pengaturan otomatis pada satu baris.
- Gerak napas dan penekanan kamera tambahan diprioritaskan untuk tokoh depan yang diam atau membaca HP. Mode ringan dan rekaman suara eksternal membatasi efek tambahan. Pengurangan gerak saat memuat naskah menonaktifkan ritme antarscene.

Jalankan `node tests/dramatic-rhythm.cjs` dengan Playwright dan Chromium. Bab 5 selesai.

### Fase 26 — Animation Optimizer (V1623)

Naskah lama tetap berlaku. Saat pemutaran berat, pratinjau otomatis lebih dulu membatasi laju gambar mendekati 30 fps. Bila masih lambat, detail ringan diaktifkan sementara. Kamera tetap memperlihatkan kartu pesan HP yang memenuhi syarat. Setelah beban turun, kualitas pulih bertahap. Jeda dan ekspor melewati pembatasan otomatis. Pilihan mode ringan manual tetap terpisah.

- Kamera memakai kembali sampel pose dan posisi kamera sebelumnya hanya selama satu frame. Teks HP dan dekorasi kamar membaca transformasi SVG lokal.
- Pratinjau dapat melewati animasi bagian jam, rotor, roda dan pendulum di luar bingkai. Saat terlihat kembali, posisinya dihitung dari waktu naskah. Kamera miring dan adegan bercermin dikecualikan.
- Pemuatan naskah melepas rig karakter yang tidak diperlukan. Menghapus naskah membersihkan adegan dan rig tanpa menghilangkan fitur Urungkan.

#### Pengujian performa

Dengan Playwright, Chromium dan `CHROMIUM_PATH` yang sesuai, jalankan perintah berikut dari akar repo.

```sh
node tests/animation-optimizer.cjs
git show a004ebb:index.html > /tmp/stickman-v1622.html
node tests/animation-benchmark.cjs /tmp/stickman-v1622.html
```

Tes pertama memeriksa perpindahan kualitas, kartu HP, animasi jam, 40 pergantian tokoh, 120 lompatan waktu dan penghapusan serta pemulihan proyek. Tes kedua mengukur waktu JavaScript dan tata letak SVG dengan viewport iPhone 13 di Chromium. Urutannya versi acuan, versi baru, versi baru dan versi acuan, masing-masing 180 frame setelah pemanasan per adegan. Tes ini tidak mengukur waktu pengecatan layar, enkode video atau FPS perangkat fisik.

Hasil satu pengujian di Chromium, 360 frame per adegan per versi. Waktu dalam milidetik. P95 menunjukkan batas waktu untuk 95% frame yang diukur. Beban mesin dapat mengubah hasil antarpercobaan.

| Adegan | Median V1622 | Median V1623 | P95 V1622 | P95 V1623 |
|---|---:|---:|---:|---:|
| Zoom HP | 7,9 | 6,7 | 11,4 | 10,0 |
| Tiga tokoh di kafe | 12,8 | 12,8 | 23,1 | 21,3 |
| Jalan saat hujan | 7,2 | 7,2 | 11,4 | 12,6 |

Sembilan gambar sampel identik. Zoom HP membaik dalam pengujian ini. Median kafe dan hujan tetap sama, sedangkan P95 hujan meningkat 1,2 ms. Periksa kembali adegan hujan di perangkat fisik sebelum menarik kesimpulan tentang kelancaran pemutaran.

Panduan AI 685 dan database aset memuat `scriptGuide.animationOptimizer`.

### Fase 27 — Smart Continuity (V1624)

Tulis `lanjut` pada kolom suasana mulai baris kedua untuk menyambung keadaan antaradegan. Tanpa penanda ini, naskah memakai perilaku sebelumnya. Contoh kafe 28 detik di bawah tersedia pada `scriptGuide.smartContinuity.examples` di Panduan AI 686 dan database aset.

```text
3 | kafe | malam,lampu_hangat | A:tenang:jalan:masuk_kiri:busana_denim_laut | sutradara | meja_kopi:tengah:sedang, kopi_besar:tengah:kecil, kursi_makan:kiri:sedang
4 | kafe | lanjut | A:tenang:mengambil:pakai_kopi_besar
4 | kafe | lanjut | A:tenang:duduk:pakai_kursi_makan
3 | kafe | lanjut | A:tenang:diam:bicara | sutradara | | Akhirnya bisa istirahat.
4 | kafe | lanjut | A:tenang:minum
2 | kafe | lanjut | A:lega:berdiri
4 | kafe | lanjut | A:lega:meletakkan:pakai_kopi_besar
4 | kafe | lanjut | A:lega:jalan:keluar_kanan
```

| Yang diatur | Cara menggunakannya |
|---|---|
| Suasana | Di lokasi yang sama, `lanjut` memakai suasana sebelumnya. `lanjut,pagi` mengganti seluruh suasana. Di lokasi baru, selalu sertakan suasana baru. |
| Objek panggung | Kosongkan kolom keenam untuk mempertahankan objek statis di lokasi yang sama. Daftar baru mengganti seluruh set. Tulis `-` untuk mengosongkan daftar. Ulangi kendaraan, hewan dan gerak fisika bila diperlukan. |
| Kopi dan kursi | Pertahankan kursi selama `diam`, `minum` atau `menoleh` dengan tampak tubuh yang sama. Sisipkan `berdiri` sebelum mendekati meja. Gunakan `meletakkan` untuk mengembalikan kopi. |
| Busana dan tampak | Busana mengikuti ID karakter. Gunakan `busana_bawaan` untuk kembali ke pakaian tersimpan. Tampak depan dapat diteruskan untuk pose yang cocok. |
| HP dan genggaman | Teks mengikuti HP yang sama saat berganti tangan atau setelah diterima karakter lain. Tulis `@isi` baru untuk menggantinya. Notifikasi baru mengakhiri teks lama. `tanpa_properti` melepas properti pribadi. |
| Kamera | Di lokasi yang sama, kolom kosong dapat mengikuti `sutradara`, `statis`, atau `luas`. Tulis ulang kamera dengan target khusus. |

Saat tokoh kembali setelah sisipan singkat di lokasi sama, mesin mencoba memakai posisi sebelumnya jika ruangnya cukup. Sisa napas setelah lari, postur setelah sedih dan efek basah mereda seiring waktu. Baris dengan arahan eksplisit tetap didahulukan. Periksa catatan di bawah video dan hasil audit jika kursi dihapus, dipindahkan atau dipakai orang lain.

Jalankan `node tests/smart-continuity.cjs` dengan Playwright dan Chromium.

### Fase 28 — Audio Intelligence 2.0 (V1625)

Gunakan contoh `audioIntelligence2.examples` di Panduan AI 687. Tempel tiga baris sekaligus. Di **Suara & efek**, aktifkan efek otomatis. Bila ada rekaman, pilih satu berkas dialog bersih dan tandai tokoh dengan `bicara`. Ucapkan baris pertama dalam enam detik. Untuk proyek dengan pembuka, rekaman tetap dimulai setelah pembuka.

- Analisis lokal per 20 milidetik mengukur energi, perubahan cepat dan kecerahan bunyi. Gerak rahang, bibir, gigi dan aksen gestur memadukan sinyal itu dengan teks serta ekspresi yang ditulis. Tanpa rekaman, gerak bicara tetap mengikuti naskah.
- Suara langkah memakai posisi kaki dan perkiraan permukaan. Taman terdengar lebih lembut, kafe punya pantulan pendek, dan hujan luar ruang mengubah warna pijakan. Suara minum dipicu saat kontak dan berhenti ketika minuman habis.
- Gerakan kendaraan mengikuti posisi panggung kiri dan kanan. Dengarkan taksi dengan headphone. Posisi ini tidak menghitung zoom kamera. Latar sejenis dengan volume sama menyambung. Satu `sfx` eksplisit tetap mengambil alih baris tersebut.
- Ekspor WebCodecs mencoba stereo lalu mono per codec. Campuran PCM membatasi puncak tinggi secara bertahap. Audit menandai rekaman yang sangat pelan atau sering mendekati batas amplitudo. Selalu dengarkan hasil di perangkat tujuan.

Jalankan `node tests/audio-intelligence.cjs`, `node tests/audio-intelligence-2.cjs` dan `node tests/production-audit.cjs` dengan Playwright dan Chromium.

### Fase 29 — Rendering 3.0 (V1626)

Buka **Ekspor video → Resolusi & format**. Untuk produksi coba 1080p / 30 fps. Gunakan dua baris contoh dari `rendering3.examples` di Panduan AI 688 untuk memeriksa zoom pesan dan gerak cepat. Format naskah tetap sama.

- **Perhalus garis dan gerak cepat** bersifat opsional. MP4 per frame dan bertahap menggambar 360p dari 720p, 720p dari 1080p, dan 1080p dari 1440p atau 1170p pada perangkat dengan memori terbatas dan iOS. Estimasi memori kanvas belum mencakup encoder, video akhir atau memori browser. Nonaktifkan opsi ini jika ekspor terasa berat.
- Zoom HP dan buku mengikuti waktu pemutaran. Saat kamera bergerak cepat secara horizontal, opsi penghalusan memberi sedikit blur pada tepi gambar dari raster yang sama. Bagian tengah, pita subtitle, judul dan adegan dengan isi pesan terlindungi. Mode pengurangan gerak menonaktifkan blur.
- SVG ekspor memakai interpolasi sRGB. Posisi teks menyesuaikan piksel keluaran. MP4 bertahap mempertajam tepi di posisi subtitle aktual dan membagi bitrate menurut isi tiap potongan termasuk teks, cuaca dan kendaraan.
- **Info ekspor** pada MP4 per frame dan bertahap membaca jumlah frame dan durasi trek dari tabel waktu MP4. Selisih di atas 80 ms memicu catatan. Sampel kontras tiap detik membantu menemukan gambar nyaris polos. Pemeriksaan ini tidak dapat menilai kecocokan ucapan atau ketajaman setiap detail.
- 1440p dan 4K memerlukan encoder browser yang mendukung di mode MP4 per frame. Cek resolusi aktual setelah ekspor. Mode bertahap dibatasi 1080p.

Uji dengan `node tests/rendering-3.cjs`, `node tests/professional-rendering.cjs` dan `node tests/phone.cjs` pada Playwright dengan Chromium.

### Fase 30 — Master Audit, tahap 1 (V1627)

[Laporan audit karakter dan gerakan](docs/master-audit-1.md) mencakup anatomi, wajah dan rambut, gerak, interaksi serta akting. Waktu putar balik dengan properti bergagang kini menyesuaikan beban dan waktu yang tersedia. Coba tiga baris `masterAudit1.examples` di Panduan AI 689.

### Fase 30 — Master Audit, tahap 2 (V1628)

[Laporan visual dan sinematografi](docs/master-audit-2.md) mencakup skala latar, cahaya, kamera, kontinuitas dan teks. Coba posisi subtitle tengah dengan dua baris `masterAudit2.examples` di Panduan AI 690. Kamera dan subtitle kini menyisakan ruang untuk kartu pesan sebelum notifikasi muncul.

### Fase 30 — Master Audit, tahap 3 (V1629)

[Laporan sistem dan produksi](docs/master-audit-3.md) mencakup audio, memori, ekspor, beban sampai 10 menit dan kompatibilitas JSON versi 1. Coba tiga baris `masterAudit3.examples` di Panduan AI 691. Proyek panjang menampilkan perkiraan durasi per bagian bila bitrate dibatasi. Durasi dan resolusi yang aman tetap bergantung pada perangkat.

Ketiga tahap audit menutup roadmap 3.0. Pengujian Safari di iPhone fisik dan ekspor penuh 3–10 menit belum tercakup.

### Roadmap 3.0

| Bab | Fase | Urutan |
|---|---|---|
| Character Revolution | 1–5 | Anatomy 3.0, Face Evolution, Eye Intelligence, Hair Evolution, Character DNA |
| Human Motion | 6–10 | Motion Matching, Physical Intelligence, Full Body IK, Secondary Motion, Behavioral Animation |
| Visual Revolution | 11–15 | Material 3.0, Environmental Depth, Object Evolution, Lighting 3.0, Atmospheric Rendering |
| Intelligent Acting | 16–20 | Emotional Memory, Micro Expression, Social Intelligence, Dialogue Performance, Silent Acting |
| Cinematic Storytelling | 21–25 | Cinematic Composition, Smart Blocking, Advanced Camera, Visual Storytelling, Dramatic Rhythm |
| Production Mastery | 26–30 | Animation Optimizer, Smart Continuity, Audio Intelligence 2.0, Rendering 3.0, Master Audit |

## Roadmap Stickman Studio 2.0

Lihat [riwayat perubahan](CHANGELOG.md) untuk fitur yang sudah dirilis. Setiap fase berikut mengikuti urutan roadmap proyek.

### Bab 2 — Motion Intelligence

| Fase | Versi | Fokus | Target |
|---|---|---|---|
| 6 | V1352–V1361 | Body Mechanics | Distribusi berat badan dan keseimbangan |
| 7 | V1362–V1371 | Natural Locomotion | Jalan, lari, berhenti dan berbelok |
| 8 | V1372–V1381 | Hand Interaction | Jari, genggaman dan kontak benda |
| 9 | V1382–V1391 | Acting Intelligence | Gestur sesuai maksud dialog |
| 10 | V1392–V1401 | Emotional Transition | Perubahan emosi bertahap dan natural |

### Bab 3 — Cinematic World

| Fase | Versi | Fokus | Target |
|---|---|---|---|
| 11 | V1402–V1411 | Environment 2.0 | Detail latar, perspektif dan skala objek |
| 12 | V1412–V1421 | Dynamic Lighting | Bayangan, pantulan dan sumber cahaya |
| 13 | V1422–V1431 | Living Environment | Aktivitas latar dan benda bergerak |
| 14 | V1432–V1441 | Cinematic Camera | Komposisi, kedalaman gambar dan perpindahan kamera |
| 15 | V1442–V1451 | Atmosphere | Cuaca, kabut, debu dan suasana lingkungan |

### Bab 4 — Automated Film Studio

| Fase | Versi | Fokus | Target |
|---|---|---|---|
| 16 | V1452–V1461 | Story Intelligence | Pemahaman konteks naskah |
| 17 | V1462–V1471 | Auto Director | Penyutradaraan otomatis |
| 18 | V1472–V1481 | Audio Intelligence | Sinkronisasi suara, ekspresi dan gerakan |
| 19 | V1482–V1491 | Professional Rendering | Ketajaman, performa dan stabilitas ekspor |
| 20 | V1492–V1501 | Final Production Audit | Audit menyeluruh dan perbaikan bug |

### Audio Intelligence di V1491a

Fase 18 dirilis setelah Fase 19. Di **Suara & efek**, unggah rekaman dialog bersih dan pilih satu karakter atau gunakan token `bicara` untuk berganti pembicara. Isi narasi sesuai rekaman. Jeda pembuka ditambahkan otomatis. Mesin memperkirakan bentuk mulut dari teks dan energi suara tanpa transkripsi atau sulih suara otomatis.

**Efek otomatis dari aksi dan latar** aktif untuk proyek baru. Saat membuka cadangan lama tanpa pengaturan ini, aktifkan sendiri bila diperlukan. Menulis `sfx:bel@1:15` di satu baris mengganti semua efek otomatis pada baris tersebut. Efek manual dan otomatis sama-sama mereda saat rekaman berbunyi.

### Audit produksi di V1501

1. Pilih format dan fps di **Ekspor video**, lalu ketuk **Cek kualitas**. Pemeriksaan juga berjalan sebelum ekspor.
2. Ketuk catatan atau pilih momen lalu ketuk **Lihat**. Periksa judul, dialog, kontak dengan benda, efek suara dan akhir scene. Catatan bersifat saran dan tidak menghalangi ekspor.
3. **Unduh laporan pemeriksaan (.json)** menyimpan jumlah sampel, frame, waktu, label momen dan catatan. Frame pertama bernomor 0. Laporan tidak menyertakan isi rekaman atau naskah.
4. Ulangi pemeriksaan setelah menyunting. Tonton video akhir untuk menilai gerak dan suara di antara sampel. Jika perangkat mengganti fps saat ekspor, periksa ulang dengan fps hasil.

Uji integrasi memakai Playwright dan Chromium dengan `node tests/production-audit.cjs`. Tes memeriksa panduan dalam database aset, rekaman uji, batas judul, subtitle, perpindahan fps dan isi laporan unduhan.
