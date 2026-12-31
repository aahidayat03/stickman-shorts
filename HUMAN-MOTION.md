# Uji gerak V1602–V1606

Bandingkan dengan V1601 memakai naskah, rasio, gaya Kartun, mode detail dan waktu putar yang sama. Setiap fase memiliki satu commit. Nomor versi menunjukkan rilis per fase.

## 6. Sambungan gestur

Coba diam, melambai, menunjuk, mengangguk, angkat tangan dan diam masing-masing 1,6 detik. Perhatikan perubahan sebelum dan sesudah batas adegan.

- Mesin memeriksa lokasi, arah hadap dan aktivitas sebelum menyambung pose. Potongan eksplisit dan interaksi terarah tetap memakai jalur khusus.
- Persiapan meliputi arah kepala, kemiringan dada, penurunan bahu, tekukan siku dan ayunan berlawanan saat mulai bergerak.
- Saat menyambung, mesin mengukur kecepatan sendi dari dua waktu di naskah. Batas kecepatan berbeda untuk bahu, siku, kepala dan dada. Perubahan arah memperpendek sisa ayunan.
- Jarak gerak menentukan waktu penyelesaian. Sudut siku mengikuti lebar sapuan. Lambaian panjang mendapat waktu ekstensi lebih banyak. Aksi singkat mempertahankan penjadwalan sebelumnya.

## 7. Tumpuan dengan beban

Coba diam membawa koper kecil dari depan dan samping. Periksa pergeseran sol terhadap lantai sambil mengamati posisi pinggul.

- Posisi pergelangan menentukan lengan momen. Untuk kotak, gunakan titik tengah pegangan. Untuk benda lain, perhitungkan ukuran, pusat gambar, sudut dan pembalikan aset.
- Massa relatif mempertimbangkan jenis tubuh dan beban. Gabungkan dengan perkiraan pusat massa tubuh, kemudian batasi koreksi pinggul sesuai bidang tumpuan.
- Setelah pengereman, respons pertama diikuti gerak balik yang lebih kecil. Beban kaki mengatur tinggi panggul, tekukan lutut dan tekanan bayangan.
- Jangkauan kaki dihitung ulang untuk kedua tepi panggul. Solver depan dan profil berbeda. Angka beban bersifat relatif, tanpa satuan kilogram.

## 8. Kontak dua tangan

Gunakan contoh kotak pendingin pada panduan. Bandingkan adegan angkat, bawa dan letakkan. Periksa juga mengambil kopi dari meja.

- Dua titik genggam mengikuti satu orientasi benda. Batas jangkauan kedua lengan diproyeksikan ke koordinat tangan utama. Radius luar mencegah siku terkunci lurus dan radius dalam menjaga jarak dari bahu.
- Tangan mendekati sisi yang berlawanan. Tangan kedua sedikit tertinggal lalu menyusul sebelum jari menutup. Bahu bergerak bersama saat sasaran berada di luar jangkauan nyaman. Kepala mengimbangi kemiringan dada.
- Saat membawa, koreksi pegangan utama hanya aktif saat diperlukan. Saat meletakkan, kedua pergelangan mempertahankan jarak sampai pelepasan.
- Untuk benda di meja, pemilihan tekuk siku menimbang jarak lengan dari wajah dan tepi meja pada tiga ketinggian tambahan. Proyeksi ini belum menjamin bebas tabrakan untuk setiap bentuk benda atau skala yang tidak terjangkau.

## 9. Gerak susulan

Bandingkan berlari lalu berhenti sambil membawa tas belanja. Ulangi dengan pakaian berbeda dan geser pemutar mundur.

- Mesin membaca perubahan kecepatan pada delapan interval hingga 1,16 detik ke belakang. Waktu dihitung dari naskah agar perubahan fps tidak mengganti respons.
- Jaket, hoodie, rok, gamis, sarung dan kaus longgar memakai frekuensi dan redaman yang berbeda. Rambut memperhitungkan panjang, sedangkan ayunan tas memperhitungkan beban.
- Ekor baju bergelombang, kemiringan dan lengkung rok berubah, ujung dasi tertinggal, dan ransel berputar di sekitar tali. Tas selempang memiliki batas putaran berbeda.
- Ini simulasi gerak teredam. Mode ringan melewati perhitungan tambahan, mode gerak terbatas meniadakan ayunan.

## 10. Bahasa tubuh

Bandingkan marah kuat, marah bercampur sedih dengan intensitas halus, lega dan gugup. Coba juga dialog tiga orang.

- Profil emosi memengaruhi periode gerak, kepala, elevasi bahu, kemiringan badan, siku, bukaan telapak, pergeseran tumpuan dan ketegangan pergelangan.
- Mesin memadukan ekspresi utama dan kedua, menerapkan intensitas lalu mengatur jeda berdasarkan karakter. Urutan kepala dan bahu mengikuti profil pemeran.
- Gerakan mereda sebelum pergantian ekspresi. Aksen spontan untuk kaget, ide dan takjub hanya muncul sekali. Gerak lain berganti sisi dan kekuatan saat ditahan lama.
- Saat kamera sutradara aktif, penerima pesan merespons lebih kuat. Jarak dan urutan pengamat memengaruhi respons alis, pupil, kepala dan bahu. Lirikan manual, mode pasif dan interaksi tangan dilindungi.

## Menjalankan pemeriksaan

Gunakan Playwright dan Chromium. Atur CHROMIUM_PATH bila peramban berada di lokasi khusus.

```sh
node tests/motion-depth.cjs
node tests/human-motion.cjs
node tests/motion-benchmark.cjs
```

Untuk membandingkan versi lama, jalankan benchmark dengan lokasi HTML lama sebagai argumen pertama dan folder tangkapan sebagai argumen kedua. Jalankan satu per satu pada komputer yang sama. Empat skenario berurutan menguji gestur, tas, kotak dan ekspresi. Tiap skenario memakai 12 sampel pemanasan dan 60 sampel pengukuran. Waktu mencakup pembaruan SVG dan tata letak di Chromium dengan ukuran layar iPhone 13. Pengukuran ini tidak mencakup seluruh proses tampilan layar, Safari asli atau enkode video.

## Hasil pengukuran V1606

Pada skenario gestur A dari depan, perubahan sudut terbesar per 1/30 detik pada sendi bahu atau siku turun dari 27,35° menjadi 21,47°. Perbandingan ini memakai urutan enam aksi yang sama pada dua versi. Ukuran ini tidak mencakup kualitas seluruh animasi.

Hasil pengukuran ulang berurutan dalam milidetik, dengan waktu lebih kecil berarti lebih cepat.

| Skenario | Median V1601 | Median V1606 | P95 V1601 | P95 V1606 |
|---|---:|---:|---:|---:|
| Gestur | 5,9 | 6,6 | 7,5 | 9,3 |
| Lari dengan tas | 6,4 | 7,2 | 8,1 | 18,8 |
| Mengangkat kotak | 8,2 | 7,2 | 10,0 | 9,1 |
| Ekspresi | 5,7 | 5,6 | 9,7 | 10,5 |

Waktu berubah antarpengulangan. Pada pengukuran awal, P95 saat mengangkat kotak mencapai 47,3 ms di V1606 dan 41,2 ms di V1601. Periksa kembali beban animasi tas dan kotak pada perangkat tujuan sebelum menyimpulkan perubahan fps.
