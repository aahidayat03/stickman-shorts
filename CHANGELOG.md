# Riwayat perubahan Stickman Shorts

## V1630 — Kesiapan monetisasi, fase 1

- Pemeriksaan lokal karakter, latar, objek, properti dan suara aktif per naskah.
- Inventaris hak terpisah, di database dan ZIP. Panduan AI 692 memuat aturan penggunaan komersial.
- [Catatan lisensi dan batas pemindaian SVG](docs/rights-audit.md).

## V1629 — Master Audit, tahap 3 dari 3

- Indeks efek per detik mempercepat pencarian suara untuk pratinjau dan ekspor. Sumber pratinjau yang sudah selesai dilepas.
- Bersihkan label dan isi subtitle saat adegan tanpa narasi, termasuk ketika waktu digeser mundur.
- Tambahkan saran panjang potongan ketika bitrate terbatas dan peringatan pemakaian RAM untuk ekspor panjang.
- Perbarui Panduan AI 691 dan database. Tambahkan [laporan produksi](docs/master-audit-3.md), tolok ukur audio, uji ekspor satu menit dan uji proyek panjang.

## V1628 — Master Audit, tahap 2 dari 3

- Cegah kartu pesan HP menutupi subtitle yang berpindah otomatis untuk menghindari wajah. Sesuaikan zoom HP untuk posisi subtitle tengah dan atas.
- Uji 72 kombinasi kamera, isi pesan, posisi dan gaya teks, termasuk putar mundur dan akhir judul.
- Panduan AI 690 dan database menyertakan contoh uji notifikasi. Lihat [laporan tahap 2](docs/master-audit-2.md).

## V1627 — Master Audit, tahap 1 dari 3

- Perhalus putar balik dengan properti bergagang sambil mempertahankan durasi adegan dan waktu untuk mulai melangkah.
- Perluas pengujian koper, kaki tumpu dan genggaman ke 40 karakter. Tambahkan pemeriksaan gabungan sepatu, rambut, kontak gelas, dialog dan putar mundur.
- Panduan AI 689 dan database menyertakan contoh uji Q8. Lihat [laporan tahap 1](docs/master-audit-1.md).

## V1626 — Production Mastery, fase 29, Rendering 3.0

- Opsi penghalusan sampai 1080p, estimasi memori kanvas dan blur selektif di tepi saat gerak cepat.
- Zoom HP mengikuti tempo, penempatan subtitle mengikuti piksel keluaran, dan SVG ekspor memakai interpolasi sRGB.
- Alokasi bitrate MP4 bertahap mempertimbangkan teks dan kendaraan. Info ekspor memeriksa tabel waktu MP4 serta kontras sampel.
- Panduan AI 688 dan database aset memuat contoh uji pesan dan gerak cepat.

## V1625 — Production Mastery, fase 28, Audio Intelligence 2.0

- Analisis lokal suara memperhalus artikulasi dan tekanan gestur. Audit memberi peringatan untuk rekaman pelan atau berisiko distorsi.
- Efek otomatis mengikuti permukaan, kontak minum, notifikasi objek dan gerak kendaraan. Latar identik menyambung tanpa mulai ulang.
- Pratinjau dan ekspor mendukung posisi stereo. Ekspor WebCodecs tetap bisa memilih mono. Panduan AI 687 dan database menyertakan contoh tiga adegan.

## V1624 — Production Mastery, fase 27, Smart Continuity

- Tambahkan `lanjut` di kolom suasana untuk meneruskan set statis, busana, suasana dan kamera umum. Simpan arahan asli ketika naskah diedit.
- Pertahankan posisi duduk dan bingkai kepala saat minum. Teruskan teks HP ke penerima dan pulihkan posisi saat kembali dari sisipan singkat jika aman.
- Tambahkan sisa napas, postur sedih, efek basah, peringatan kursi, pengujian 124 detik serta contoh kafe pada Panduan AI 686 dan database aset.

## V1623 — Production Mastery, fase 26, Animation Optimizer

- Batasi laju pratinjau sebelum menurunkan detail. Pertahankan tampilan pesan HP saat kualitas otomatis berkurang dan pulihkan kualitas secara bertahap.
- Gunakan kembali sampel kamera dalam satu frame, kurangi pengukuran SVG untuk latar, bayangan dan hujan, serta lewati beberapa animasi dekoratif di luar kamera selama pratinjau.
- Lepaskan rig lama ketika naskah diganti atau dihapus. Tambahkan pengujian beban, perbandingan waktu dan gambar, serta catatan otomatisasi pada Panduan AI 685 dan database aset.

## V1622 — Cinematic Storytelling, fase 25, Dramatic Rhythm

- Pilih satu klimaks per rangkaian sutradara dari perubahan ekspresi dan petunjuk naskah. Enam profil mengatur kecepatan mendekati klimaks dan selama reaksi.
- Pertahankan waktu ekspresi, efek suara, serta durasi baris dengan kurva tempo terpisah di antara penanda waktu. Tambahkan antisipasi, napas, jeda kamera dan gerak penutup.
- Sinkronkan Panduan AI 684 dengan database aset. Tambahkan contoh 20 detik dan pengujian ritme, kamera, suara, judul serta prioritas arahan manual.

## V1621 — Cinematic Storytelling, fase 24, Visual Storytelling

- Kenali satu tema pesan HP di kamar dan pertahankan map CV, buku atau tagihan pada adegan diam yang bersebelahan.
- Sesuaikan lirikan, bahu, warna dan gerak kamera dengan urutan notifikasi, pembacaan pesan dan perubahan emosi tertulis.
- Tambahkan demo tiga baris di Panduan AI 683 dan database aset serta uji kontinuitas, batas otomatisasi dan 40 karakter.

## V1620 — Cinematic Storytelling, fase 23, Advanced Camera

- Rencanakan perpindahan dari pembaca ke layar, ke wajah dan kembali ke bingkai lebar berdasarkan notifikasi, panjang pesan dan waktu perubahan emosi. Pertahankan fokus saat HP turun.
- Perbaiki kartu pesan dan ruang baca untuk properti HP yang ditulis eksplisit. Hindari filter buram besar saat zoom tinggi.
- Perhalus antisipasi langkah dan pengereman, paralaks, perpindahan fokus serta bahu di tepi bingkai. Simulasikan perubahan sudut dengan garis mata dan kemiringan singkat yang terbatas pada gambar adegan.
- Perbarui Panduan AI 682 dan database aset dengan enam adegan. Tambahkan pengujian kamera untuk 40 karakter di `tests/advanced-camera.cjs`.

## V1619 — Cinematic Storytelling, fase 22, Smart Blocking

- Tentukan titik berhenti sebelum menghitung rute. Perhitungkan arah masuk, penerima sapaan, jarak percakapan, ruang gerak dan furnitur.
- Sisakan waktu untuk memperlambat langkah dan berhenti. Arahkan perhatian saat seseorang datang dan lepaskan tatapan ketika orang itu keluar.
- Atur kedalaman grup, pertahankan posisi saat urutan ID berubah dan cari tempat kosong untuk satu orang yang baru bergabung.
- Tambahkan contoh 30 detik ke Panduan AI 681 dan database aset serta pengujian di `tests/smart-blocking.cjs`.

## V1618 — Cinematic Storytelling, fase 21, Cinematic Composition

- Sisakan ruang ke arah pandang dalam potret otomatis tiga perempat dan tatapan manual yang bertahan.
- Pertahankan bingkai bersama untuk dua orang yang saling menatap dan grup 3–5 orang. Ukur batas kepala, bahu dan kaki di beberapa waktu agar kamera stabil ketika karakter diam.
- Sesuaikan bingkai dengan posisi subtitle. Pertahankan transisi kamera dan prioritas kamera manual.
- Tambahkan enam contoh ke Panduan AI 680 dan database aset serta pengujian di `tests/cinematic-composition.cjs`.

## V1617 — Intelligent Acting, fase 20, Silent Acting

- Susun reaksi hening per karakter dan teruskan waktunya ketika kamera berganti. Gunakan gerakan mata, kepala, bahu, jari dan lengan untuk menunjukkan keraguan, upaya menahan emosi, atau kelegaan.
- Saat emosi berubah menjadi sedih dalam aksi membaca HP, turunkan HP melalui kendali genggaman yang sudah ada. Redam gestur kebiasaan yang mengganggu aksi.
- Tambahkan balasan tatapan dan anggukan untuk sapaan tanpa dialog, sisa reaksi setelah percakapan, dan gerak kamera perlahan saat potret hening.
- Gabungkan aturan Silent Acting lama dan tujuh contoh baru dalam Panduan AI 679 dan database aset. Tambahkan pengujian di `tests/silent-acting.cjs`.

## V1616 — Intelligent Acting, fase 19, Dialogue Performance

- Bedakan vokal i/e dan u/o, pertahankan penutupan bibir m/b/p, dan sesuaikan durasi vokal menurut emosi dan penekanan. Gunakan waktu tiap kata untuk perpindahan halaman subtitle dalam percakapan mode sutradara.
- Gerakkan alis, kepala, bahu dan tangan secara berurutan mengikuti tekanan dialog, napas, temperamen dan maksud gestur. Beri jeda singkat untuk pengulangan kata tertentu.
- Saat rekaman aktif, ikuti aksen audio sesuai waktu pemutaran dan hentikan sisa aksen ketika hening.
- Tambahkan contoh 30 detik ke Panduan AI 678 dan database aset serta pengujian di `tests/dialogue-performance.cjs`.

## V1615 — Intelligent Acting, fase 18, Social Intelligence

- Bedakan respons penerima dan pengamat menurut sapaan, jarak, temperamen dan giliran dialog. Sesuaikan tatapan, kemiringan badan, bahu dan ekspresi netral.
- Simpan pengaruh emosi per pasangan berdasarkan waktu naskah agar hasil tetap sama saat video dimundurkan.
- Saat pembaca HP disapa langsung, alihkan mata dan kepala sebelum menurunkan HP dengan kendali genggaman yang sudah ada.
- Tambahkan contoh 30 detik dalam Panduan AI 677 dan database aset serta uji regresi di `tests/social-intelligence.cjs`.

## V1614 — Intelligent Acting, fase 17, Micro Expression

- Jadwalkan aksen alis, kelopak, tatapan, pipi dan bibir menurut waktu naskah, ciri karakter dan riwayat emosi. Sesuaikan lama kedipan saat menahan tangis dan kemungkinan kedipan ganda saat gugup.
- Prioritaskan tatapan terarah, gerak mulut saat bicara dan kontak benda. Pertahankan waktu aksen saat kamera berpindah.
- Panduan AI 676 dan database aset memuat sepuluh contoh. Tambah audit di `tests/micro-expression.cjs`.

## V1613 — Intelligent Acting, fase 16, Emotional Memory

- Hitung riwayat emosi terpisah untuk masing-masing karakter, termasuk jeda di luar gambar, perubahan lokasi dan baris dengan beberapa aksi.
- Sesuaikan sisa ekspresi, air mata, kedipan, arah pandang, napas dan postur berdasarkan intensitas, durasi dan pembawaan. Lindungi gerak bicara dan interaksi.
- Panduan AI 675 dan database aset memuat sepuluh contoh. Tambah uji di `tests/emotional-memory.cjs`.

## V1612 — Visual Revolution, fase 15, Atmospheric Rendering

- Tambah kabut rendah, pemudaran latar jauh, hamburan cahaya kendaraan dan lampu jalan, serta kunang-kunang malam. Daun otomatis mengikuti lokasi.
- Sesuaikan percikan dengan permukaan, redam garis hujan di dekat wajah saat kamera mendekat dan simpan riwayat air genangan berdasarkan waktu naskah.
- Selaraskan hujan jendela dengan arah angin, hilangkan garis angin di dalam ruangan dan lembutkan kilat. Tambah respons mata, bahu, badan dan langkah terhadap cuaca luar.
- Panduan AI 674 dan database aset memuat sepuluh contoh. Tambah audit di `tests/atmospheric-rendering.cjs`.

## V1611 — Visual Revolution, fase 14, Lighting 3.0

- Sesuaikan gradasi karakter dengan arah sumber dominan dan sorotan rambut dengan kontur animasi. Warna cahaya mengikuti ekspresi pemeran secara bertahap.
- Tambah cahaya layar berdasarkan kondisi komputer, laptop dan HP di lokasi. Sesuaikan pantulan tepi dengan bahan dan kebasahan.
- Perhitungkan lampu kendaraan pada bayangan pose, arah cahaya di kaki furnitur, kontak sepatu di bawah matahari dan penghalang berkas lampu gantung.
- Panduan AI 673 dan database aset memuat sepuluh contoh. Tambah pengujian di `tests/lighting-3.cjs`.

## V1610 — Visual Revolution, fase 13, Object Evolution

- Tambah detail SVG pada 31 objek dan 14 properti tangan tanpa mengubah batas gambar. Perbarui genggaman mangkuk, embun minuman, respons sentuhan HP dan variasi bekas pakai furnitur.
- Pisahkan gerak bodi taksi dari roda, tambahkan detail jari-jari roda dan sesuaikan respons tiga jenis kotak saat diletakkan.
- Tambah 15 kondisi visual untuk lima objek, kesinambungan antaradegan dan opsi tas terbuka. Panduan AI 672 memuat aturan dan 11 contoh.
- Tambah tes regresi di `tests/object-evolution.cjs`.

## V1609 — Visual Revolution, fase 12, Environmental Depth

- Garis lantai mengikuti titik hilang ruangan. Trotoar dekat dan jauh memakai perspektif jalan yang sama. Kaki tiang, rambu, bayangan roda dan pejalan kaki mengikuti bidang masing-masing.
- Paralaks mendatar dan vertikal mengikuti posisi kamera dan zoom. Kabut, hujan dan waktu memengaruhi kontras jarak jauh. Urutan kabut terhadap pencahayaan dan pantulan lantai konsisten saat memutar ulang.
- Meja dan kursi tanpa posisi di dalam ruangan mencari ruang sebelum perhitungan kontak. Posisi eksplisit dipertahankan. Meja kopi memakai penyangga dan dua bayangan kontak di bawah kaki. Bangku taman berada di depan karakter yang berjalan di belakangnya.
- Panduan AI 671 dan database aset memuat delapan contoh di `environmentalDepth.examples`. Tidak perlu kata kunci baru. Lihat `tests/environmental-depth.cjs`.

## V1608 — Visual Revolution, fase 11, Material 3.0

- Gradasi wajah, leher dan lengan menyesuaikan bahan. Kilau rambut mengikuti arah cahaya relatif terhadap poni. Pakaian mendapat lima pola serat dan respons basah yang berbeda.
- Serat kayu mengikuti mata kayu. Sofa dan kursi makan yang warnanya sama memakai gradasi terpisah. Detail bekas pakai ditambahkan pada kursi makan dan HP tampak belakang.
- Pantulan kaca mengikuti sudut gelas. Tepi HP, lapisan keramik dan lis perabot merespons cahaya sesuai tingkat kekasaran.
- Panduan AI 670 dan database memuat enam contoh di `material3.examples`. Uji otomatis tersedia di `tests/material-3.cjs`. Tidak ada perubahan format naskah.

## V1607 — Audit ekstrem BAB 2

- Pertahankan tumpuan saat mulai berlari setelah bangkit dari kursi. Batasi ayunan pegangan saat pembawa koper berputar.
- Teruskan tekanan kaki dan gerakan spontan pada sambungan adegan yang cocok. Hitung usia emosi saat menyusun naskah.
- Tambahkan uji 93 detik, gerak mundur pemutar, mode ringan, pergantian arah angin dan genggaman dua tangan. Panduan AI 669 dan database menyertakan tujuh adegan uji.

## V1606 — Bahasa tubuh berbasis emosi

Gunakan diam atau berdiri dengan tangan kosong. Intensitas halus dan kuat serta emosi campuran mengatur kepala, bahu, badan, siku, pergelangan dan jari. Gerakan spontan mereda menjelang perubahan emosi. Reaksi kaget, ide dan takjub tidak diulang selama ekspresi ditahan. Tidur, lirikan manual, dialog dan kontak benda tetap memakai jalur khusus. Panduan AI 668.

## V1605 — Respons kain dan aksesori

Jaket, hoodie, rok, gamis, sarung dan kaus longgar memiliki respons gerak berbeda di mode detail. Saat lari berhenti, tas tangan, ransel, dasi, tepi baju dan rambut mereda dengan irama masing-masing. Angin tetap mengikuti tag suasana. Panduan AI 667.

## V1604 — Dua tangan pada satu benda

Kedua tangan mendekati sisi kotak pendingin secara terpisah lalu mempertahankan jarak pegangan saat diangkat, dibawa dan diturunkan. Gunakan ukuran dan posisi kotak yang sama sepanjang rangkaian. Bahu membantu jika sudut lengan mendekati batas. Kotak yang terlalu jauh tetap perlu dipindah. Panduan AI 666.

## V1603 — Keseimbangan barang bawaan

Saat berdiri membawa beban, pinggul dan lutut mengimbangi posisi genggaman, berat dan bentuk benda. Gunakan koper_kecil atau tas_belanja. Tekanan telapak bergeser sesuai letak beban. Minuman dan aktivitas berkontak memakai kontrol terpisah. Panduan AI 665.

## V1602 — Sambungan gestur

Gerak bebas memakai kecepatan akhir sendi, jarak ayun, arah siku dan tempo karakter. Diam sebelum aksi memberi waktu untuk ancang-ancang. Pertahankan arah dan lokasi. Saat ada dialog, benda, perpindahan sudut atau interaksi, mesin memakai jalur khusus. Panduan AI 664.

## V1592–V1601 — Human Motion, Fase 10, Behavioral Animation

Tokoh gugup melenturkan jari, tokoh bosan berganti tumpuan dan tokoh sedih menunduk. Respons pendengar mengikuti aksen dialog dan ciri tokoh. Waktu gerak mengikuti naskah. Panduan AI 663 dan database menyertakan contoh.

## V1582–V1591 — Human Motion, Fase 9, Secondary Motion

Gerakan kepala, bahu, siku, rambut, kain dan tas mengikuti sampel langkah sebelumnya. Panjang rambut, jenis baju dan beban memengaruhi jeda. Mode ringan melewati sampel detail tambahan. Panduan AI 662 dan database menyertakan contoh.

## V1572–V1581 — Human Motion, Fase 8, Full Body IK

Jangkauan satu tangan yang kurang dibantu kemiringan dada dan tekukan lutut terbatas. Telapak tetap pada titik asal. Putaran lengan memilih sudut terpendek. Panduan AI 661 dan database menyertakan contoh.

## V1562–V1571 — Human Motion, Fase 7, Physical Intelligence

Pada langkah profil Kartun, lutut menyerap beban dan dada mengimbangi barang bawaan. Bayangan kontak mengikuti tekanan tumit hingga ujung kaki dan berkurang saat kedua kaki terangkat. Panduan AI 660 dan database menyertakan contoh.

## V1552–V1561 — Human Motion, Fase 6, Motion Matching

Sambungan jalan dan lari mengikuti fase kaki dan laju langkah. Badan memimpin perubahan tempo, lalu siku menyusul. Jalur yang terhalang tetap memakai navigasi lama. Panduan AI 659 dan database menyertakan contoh.

## V1542–V1551 — Stickman Studio 3.0, Fase 5, Character DNA

- Jarak mata, lengkung alis, dagu dan telinga wajah otomatis mendapat variasi per ID pemeran.
- Reaksi diam memakai urutan gerak alis, kepala dan bahu, waktu tunda dan kekuatan khas tokoh. Waktu mengikuti perubahan emosi dalam naskah.
- Gerak terbatas, interaksi objek, tatapan manual dan dialog melewati reaksi tambahan.
- Panduan AI 658 dan database aset memuat profil gerak di `portrait.dna` dan contoh dua tokoh.

## V1532–V1541 — Stickman Studio 3.0, Fase 4, Hair Evolution

- Belahan rambut mempertahankan sisi saat kepala melintasi tampak depan.
- Lapisan gelap dan terang mengikuti proyeksi poni, arah sisir dan kelenturan ujung.
- Kilau ikal mengikuti kemiringan tiap ikal. Pantulan rambut panjang dan kuncir memakai rantai gerak yang sama dengan kontur.
- Mode ringan melewati detail tambahan. Panduan AI 657 dan database menyertakan contoh pergantian arah angin.

## V1522–V1531 — Stickman Studio 3.0, Fase 3, Eye Intelligence

- V1522 — Kedua mata sedikit mengarah ke tengah saat karakter memusatkan pandangan pada HP atau buku dekat wajah.
- V1523 — Mata membaca dalam beberapa lompatan kecil dengan jeda sebelum kembali ke awal baris.
- V1524 — Pandangan beralih ke keyboard sebelum rangkaian ketikan dan kembali ke teks setelahnya.
- V1525 — Mata mengikuti guliran layar lalu menyesuaikan fokus pada baris baru.
- V1526 — Pendengar dapat melirik mulut pembicara secara singkat. Arahan tatapan manual tetap diprioritaskan.
- V1527 — Kedipan yang bertepatan dengan ketikan atau guliran dapat bergeser ke jeda aksi.
- V1528 — Pupil dan iris memiliki lapisan terpisah di dalam batas kelopak mata.
- V1529 — Pupil merespons terang latar, sumber cahaya dan layar HP dalam mode detail.
- V1530 — Pantulan cahaya dibatasi agar tidak menutupi pupil. Perhitungan mengikuti waktu adegan saat pemutaran, penggeseran dan ekspor.
- V1531 — Panduan AI 656, database karakter, contoh naskah dan pengujian Eye Intelligence.

## V1512–V1521 — Stickman Studio 3.0, Fase 2, Face Evolution

- V1512 — Kontur tiga perempat memakai titik perantara untuk pipi, rahang dan dagu.
- V1513 — Lebar pipi dan rahang menyesuaikan profil serta pilihan karakter saat menoleh.
- V1514 — Sambungan kurva wajah dihaluskan sampai ke belakang rahang.
- V1515 — Gerak bicara mengikuti posisi rahang setelah wajah diputar sehingga ujung hidung profil tetap stabil.
- V1516 — Bayangan rahang dan cahaya dagu mengikuti bukaan mulut.
- V1517 — Cahaya pipi mengikuti ekspresi dan memudar di sisi wajah yang tersembunyi.
- V1518 — Tanda khas dan rona pipi ikut bergerak saat tersenyum dan menoleh.
- V1519 — Pangkal, ujung dan bayangan hidung mengikuti arah wajah.
- V1520 — Dua lubang hidung mengecil sesuai sudut pandang. Detail disederhanakan pada mode ringan.
- V1521 — Panduan AI 655, contoh naskah, ekspor database dan uji kontur seluruh karakter.

## V1502–V1511 — Stickman Studio 3.0, Fase 1, Anatomy 3.0

- V1502 — Delapan profil kontur untuk gaya Kartun. Karakter lama tanpa profil menggunakan bentuk normal.
- V1503 — Kemiringan bahu mengikuti lebar proyeksi tubuh dan profil.
- V1504 — Ujung lengan baju membulat dan mengikuti sudut angkat lengan tanpa menambah lebar pundak.
- V1505 — Garis leher serta bayangan bawah rahang mengikuti sumbu kepala terhadap badan.
- V1506 — Kerah dan garis tulang selangka menyesuaikan pergeseran leher dan angkatan bahu.
- V1507 — Kontur dada dan punggung mengikuti arah badan saat berputar.
- V1508 — Pinggang memendek saat membungkuk. Lipatan pinggul mengikuti kedua paha saat duduk.
- V1509 — Pergelangan mengikuti profil dan tekukan siku dengan titik genggam tetap.
- V1510 — Paha dan betis memakai radius lutut yang sama sebelum batas lebar celana diterapkan.
- V1511 — Panduan AI 654, database karakter, contoh dan pengujian delapan profil.

## V1492–V1501 — Fase 20, Final Production Audit

- V1492 — Cek kualitas memetakan suara pada waktu video setelah jeda judul dan pengaturan tempo.
- V1493 — Tinjauan menunjukkan efek manual dan kemunculan pertama tiap jenis efek otomatis per segmen.
- V1494 — Awal dan akhir rentang ucapan per segmen bisa ditinjau sampai ke frame.
- V1495 — Ada peringatan volume rekaman nol, rekaman senyap, waktu mulai di luar video, dan akhir ucapan terpotong.
- V1496 — Peringatan muncul jika beberapa karakter menggerakkan mulut mengikuti rekaman yang sama.
- V1497 — Perubahan offset menghitung ulang subtitle. Pemeriksaan jarak subtitle dengan wajah melewati judul dan waktu sebelum halaman pertama.
- V1498 — Pemeriksaan menandai posisi atau skala kamera dan kepala yang tidak valid pada frame sampel.
- V1499 — Perbaikan antrean efek saat lebih dari 64 bunyi terjadwal. Estimasi ekspor diperbarui saat sakelar audio berubah.
- V1500 — Pintasan hasil lama kembali ke panel ekspor saat teks diketik ulang atau pengaturan berubah. Hasil lama tetap tersedia. Ekspor kosong ditolak dan kesalahan naskah ditampilkan di panel.
- V1501 — Ringkasan pemeriksaan dan laporan JSON bisa diunduh. Panduan AI 653 dan database menyertakan contoh pemeriksaan.

## V1491a — Fase 18, Audio Intelligence

Fase 18 (slot roadmap V1472–V1481) terintegrasi setelah Fase 19. Nomor rilis berikutnya untuk audit tetap V1492.

- Analisis rekaman lokal tiap 20 ms memisahkan durasi suara aktif, tekanan dan jeda. Perkiraan vokal serta penutupan bibir memakai teks narasi selama bagian bersuara.
- Tekanan suara memberi aksen pada alis, pipi, kepala dan bahu sesuai ekspresi dan kebebasan pose. Gestur manual tetap diprioritaskan.
- Subtitle memakai waktu bersuara saat jumlah frasa berbeda dari halaman. Kamera reaksi otomatis memberi jeda pendek setelah frasa.
- Bunyi langkah mengikuti kontak kaki. Pintu, kursi, ketikan, minum dan peletakan gelas mendapat efek sesuai aksi. Hujan, angin dan beberapa lokasi menyediakan suara latar.
- Efek otomatis bisa dimatikan di Suara & efek. Baris dengan sfx manual tidak ditambahi efek otomatis. Volume efek mengikuti suara di pratinjau dan ekspor.
- Panduan AI 652 dan database aset menyertakan aturan dan contoh. Uji dengan `node tests/audio-intelligence.cjs`.

## V1482–V1491 — Stickman Studio 2.0, fase 19, Professional Rendering

Fase 19 dikerjakan setelah V1471. Fase 18 menyusul di V1491a.

- V1482 — MP4 per frame menyediakan 1440 × 2560 dan 2160 × 3840 eksperimental bila encoder mendukung. MP4 bertahap tetap sampai 1080p.
- V1483 — Opsi Perhalus garis menggambar 360p pada 720p atau 720p pada 1080p lalu memperkecil hasil dengan penyaringan kualitas tinggi.
- V1484 — SVG ekspor meminta presisi geometris pada teks dan bentuk. Sampel resolusi lebih tinggi menjaga detail pergeseran kecil pada kontur.
- V1485 — Pilihan 24 fps ikut mengatur langkah frame, pemeriksaan dan stempel waktu MP4. 30 dan 60 fps tetap tersedia sesuai perangkat.
- V1486 — Preview yang otomatis meringankan beban dapat kembali ke detail penuh setelah 90 frame stabil. Pengaturan ringan manual tetap berlaku.
- V1487 — MP4 bertahap dapat menggunakan ulang piksel yang sudah diproses selama jeda. Antrean encoder 1440p dan 4K dibatasi satu frame.
- V1488 — Profil H.264 dan batas bitrate disesuaikan dengan resolusi dan laju frame. Panel menampilkan perkiraan ukuran dan dukungan encoder.
- V1489 — Pemeriksaan encoder mendahului alokasi kanvas besar. Pemulihan dapat turun melalui 1440p dan 1080p. Progres per frame menampilkan estimasi sisa waktu.
- V1490 — Kanvas sRGB dan koreksi ketajaman berbobot luminans pada MP4 bertahap memperhitungkan posisi subtitle serta membatasi perubahan kanal warna.
- V1491 — Panduan AI 651 dan database aset diperbarui. Tes mencakup 24 fps, jeda, pengaturan perangkat, pemulihan pilihan dan pembatalan.

## V1462–V1471 — Stickman Studio 2.0, fase 17, Auto Director

- V1462 — Kamera `sutradara` tanpa ID memilih pembuka lebar, potret, bidikan bersama, pelacakan atau detail benda dari rencana adegan. Pilihan kamera manual tetap berlaku.
- V1463 — Kamera mengikuti jalan dan lari dengan percepatan bertahap. Setelah kehilangan, lebih banyak lingkungan tetap terlihat.
- V1464 — Dialog dua orang dapat berpindah dari pembicara ke pendengar setelah kata kunci bila tersedia waktu untuk menahan reaksi.
- V1465 — Kabar buruk atau kejutan mempererat potret. Penyelesaian memberi ruang untuk menjauh.
- V1466 — Jarak awal dua tokoh berdiri mengikuti ukuran tubuh. Tokoh baru mengambil sisi kosong saat lawan bicara sudah berada di panggung.
- V1467 — Penyebutan buku atau pesan saat membaca dapat memicu bidikan detail. Kamera menunggu notifikasi dan gerakan beralih tampak depan sebelum mendekati HP.
- V1468 — Jeda kamera mengikuti waktu ujaran, penekanan kata dan tempo tanpa menambah durasi naskah.
- V1469 — Pengulangan tokoh di lokasi yang sama dapat diselingi bidikan sedang atau dua tokoh.
- V1470 — Perpindahan mengikuti posisi kamera sebelumnya. Setelah detail HP atau buku, kamera kembali ke wajah pembaca.
- V1471 — Panduan AI 650 dan database aset memuat enam contoh berurutan. Tes memeriksa fokus, kecepatan kamera, keterbacaan pesan, posisi tokoh, perpindahan waktu dan prioritas arahan manual.

## V1452–V1461 — Stickman Studio 2.0, fase 16, Story Intelligence

- V1452 — Analisis lokal membaca setiap baris naskah sekali, termasuk baris yang dipecah menjadi beberapa segmen aksi.
- V1453 — Mesin mengenali permintaan, pengakuan dan penolakan serta memakai pola pertanyaan dan sindiran yang sudah tersedia. Sejumlah pola negasi, pertanyaan dan pengandaian mencegah kabar dianggap sudah terjadi.
- V1454 — Penekanan kalimat dan perubahan konteks memengaruhi intensitas respons wajah dan postur netral.
- V1455 — Sapaan awal seperti Kak, Pak dan Bro memberi petunjuk gaya percakapan untuk pasangan tokoh yang sama.
- V1456 — Narasi tunggal, dialog, monolog dan suara batin dibedakan. Pikiran pribadi tidak memicu respons pendengar.
- V1457 — Mesin mengingat petunjuk kehilangan, kesedihan, buku dan HP per tokoh hingga tiga baris berikutnya. Ingatan tidak memindahkan benda dan diatur ulang saat naskah dimuat.
- V1458 — Pendengar yang dituju bereaksi setelah kata pemicu. Waktunya mengikuti penekanan manual atau perkiraan suku kata dalam klausa.
- V1459 — Pola teks menandai pembuka, konflik, klimaks, kejutan dan penyelesaian sebagai petunjuk adegan.
- V1460 — Kepala, bahu, tatapan dan ekspresi menanggapi konteks. Ucapan “nggak apa-apa” setelah kehilangan dapat menghasilkan senyum tertahan.
- V1461 — Panduan AI 649 dan database aset memuat lima baris contoh. Tes mencakup ingatan, peran, waktu respons, pengulangan frame dan prioritas pose manual.

## V1442–V1451 — Stickman Studio 2.0, fase 15, Atmosphere

- V1442 — Panjang, tebal dan laju tetesan bervariasi menurut kedalaman. Tetesan memudar saat intensitas hujan turun.
- V1443 — Empat genangan di jalan mengikuti cahaya setempat dan sisa air. Kilau mereda saat hujan berhenti dan genangan menyusut bertahap.
- V1444 — Tiga lapis kabut bergerak di belakang tokoh dengan ketinggian dan laju berbeda.
- V1445 — Kabut terjauh berada di belakang dekorasi dekat. Warna udara menyesuaikan langit, kelembapan dan waktu. Kamera dekat mengurangi kabut depan.
- V1446 — Serbuk dan daun di taman, kebun dan hutan mengikuti cuaca. Hujan meredam debu luar ruang.
- V1447 — Sorotan lampu melebar dalam kabut. Debu memperjelas berkas cahaya jendela.
- V1448 — Arah tetesan mengikuti lintasan angin yang juga menggerakkan pakaian dan rambut. Daun, kabut dan debu membaca lintasan yang sama.
- V1449 — Warna latar mengikuti campuran ekspresi dan perpindahan fokus dialog. Lapisan warna berada di belakang tokoh.
- V1450 — Kabut dan debu memiliki durasi transisi sendiri di lokasi yang sama. Salju dan jenis partikel tetap mengikuti waktu pergantian semula.
- V1451 — Panduan AI 648 dan database aset memuat lima contoh. Tes memeriksa lapisan kabut, cahaya, arah hujan, sisa air, perpindahan lokasi, pengulangan frame dan mode ringan.

## V1432–V1441 — Stickman Studio 2.0, fase 14, Cinematic Camera

- V1432 — Kamera mendekatkan posisi wajah ke garis sepertiga layar jika arah pandang dan lebar potret memungkinkan.
- V1433 — Posisi mata memperhitungkan batas kepala dan ruang subtitle. Bidikan lebar tetap memuat kedua tokoh.
- V1434 — Kedalaman latar jauh mengikuti pembesaran kamera reaksi, sejajar mata dan zoom wajah. Perangkat Apple sentuh memakai perubahan kontras untuk menghemat beban gambar.
- V1435 — Ruang di depan pejalan kaki dan pelari mengikuti jarak tempuh yang akan datang, dengan batas halus saat kecepatan berubah.
- V1436 — Kamera sutradara mengikuti lima sampel lintasan dan tinggi badan dari lantai agar kamera tidak ikut memantul. Adegan dengan properti tetap memakai batas aksi.
- V1437 — Titik fokus dan ketajaman dua tokoh beralih bertahap. Gerak fokus kembali dari objek ke wajah mengikuti waktu pan kamera.
- V1438 — Kamera reaksi menggeser garis mata sesuai campuran emosi dalam batas aman potret dua dimensi.
- V1439 — Saat dua tokoh diam bertukar sisi di lokasi yang sama, kamera sutradara membuka ke bidikan bersama untuk memperjelas arah dialog.
- V1440 — Peralihan antarpembicara menyelaraskan gerakan kamera dengan fokus lensa. Arahan cut langsung berpindah.
- V1441 — Panduan AI 647 dan database memuat lima contoh berurutan. Tes kamera mencakup langkah, fokus, sumbu dialog, perpindahan dari HP, mode ringan dan pengurangan gerak.

## V1422–V1431 — Stickman Studio 2.0, fase 13, Living Environment

- V1422 — Lima kelompok daun taman berayun dengan ritme berbeda mengikuti batang pohon.
- V1423 — Tajuk, rumput, tirai dan foto gantung memakai arah angin adegan yang juga menggerakkan karakter.
- V1424 — Pejalan kaki latar membawa tas belanja atau ransel. Posisi lengan menyesuaikan saat membawa payung.
- V1425 — Mobil dan motor di jalan kota bergantian melambat lalu mempercepat laju. Kendaraan naskah tetap diprioritaskan.
- V1426 — Foto kamar bergoyang, tirai merespons angin atau kipas dan aktivitas jalan terlihat samar melalui jendela.
- V1427 — Burung hinggap di bangku taman lalu terbang. Serangga bergerak di atas rumput dan kawanan burung sesekali meluncur.
- V1428 — Rumpun rumput menekuk sesuai arah, jarak dan kecepatan tokoh yang melintas lalu kembali tegak.
- V1429 — Pelanggan latar menyesap minuman di kafe saat panggung kosong dari objek naskah dan hanya ada satu tokoh. Lampu jendela kota berubah dalam tiga kelompok.
- V1430 — Suasana tokoh dan kamera dekat meredam aktivitas tambahan. Mode ringan dan gerak dikurangi menonaktifkan animasi tambahan.
- V1431 — Tes pergerakan, perpindahan waktu dan prioritas naskah. Panduan AI 646 dan database memuat empat contoh.

## V1412–V1421 — Stickman Studio 2.0, fase 12, Dynamic Lighting

- V1412 — Sorot lampu jalan dan lampu gantung mengikuti tinggi sumber terhadap lantai, jarak dan sudut.
- V1413 — Gradasi wajah, rambut dan pakaian merespons warna serta kuat cahaya langsung.
- V1414 — Panjang bayangan kerangka mengikuti posisi lampu terhadap karakter.
- V1415 — Bayangan kontak benda dan telapak kaki lebih pekat saat menerima cahaya langsung.
- V1416 — Sorotan di bahu mengikuti arah cahaya dalam koordinat tubuh. Tepi kepala mendapat aksen sore.
- V1417 — Pantulan logam dan kaca menguat saat menghadap cahaya. Kilau di bawah lampu jalan mengikuti kebasahan permukaan.
- V1418 — Bidang penghalang dua dimensi meredam sinar lokal yang melewati permukaan meja, lemari, rak buku, kulkas, pintu, sekat dan papan tulis statis.
- V1419 — Pantulan layar HP pada dagu dan pakaian diperjelas. Lampu meja serta lampu kendaraan memakai perhitungan penghalang yang sama.
- V1420 — Perpindahan lokasi dengan tingkat cahaya berbeda memicu penyesuaian eksposur singkat yang mengikuti waktu naskah. Mode ringan dan gerak dikurangi melewatkannya.
- V1421 — Pengujian arah bayangan, penghalang, pergantian lokasi, penggeseran waktu dan mode ringan. Panduan AI 645 serta database aset memuat empat contoh.

## V1402–V1411 — Stickman Studio 2.0, fase 11, Environment 2.0

- V1402 — Mobil latar jalan kota mengikuti tinggi mobil ukuran sedang dan kedalaman jalur. Bangku dekoratif taman diperlebar.
- V1403 — Garis lantai pada 733 latar interior dan sambungan beton trotoar mengikuti perspektif.
- V1404 — Kusen depan memudar saat terlepas dari tepi gambar. Taman mendapat pohon bercabang, lapisan daun dan jalur setapak.
- V1405 — Kamar dan kafe mendapat ambang jendela dan lis plafon. Atap gedung kota mendapat tepian dan antena.
- V1406 — Bantal, selimut dan panel kabinet mengikuti furnitur asli saat diatur ulang oleh naskah.
- V1407 — Tambahan baut meja dan kursi, pegangan kabinet, sambungan lampu jalan, spion serta detail roda mobil.
- V1408 — Pantulan kaca, jahitan kain, bibir cangkir, aksen porselen, alur kayu dan permukaan logam.
- V1409 — Bayangan kontak pada kaki bangku, batang pohon, lampu jalan, konter dan ranjang.
- V1410 — Siluet gedung jauh bergeser mengikuti kamera secara terpisah dari fasad dan kendaraan. Mode ringan dan pengurangan gerak menonaktifkan pergeseran tambahan.
- V1411 — Tes perspektif, lapisan kamera, skala, kontak dan mode ringan. Panduan AI 644 dan database aset memuat empat contoh latar.

## V1392–V1401 — Stickman Studio 2.0, fase 10, Emotional Transition

- V1392 — Durasi perubahan pipi, alis dan mulut mengikuti pasangan emosi awal dan akhir pada gaya kartun.
- V1393 — Senyum mereda sesaat sebelum adegan beralih ke rasa kaget, marah atau sedih. Waktu ekspresi utama tetap mengikuti naskah.
- V1394 — Ketegangan dan postur dari emosi sebelumnya memudar bertahap sesuai intensitas awal.
- V1395 — Pada kombinasi seperti `senang+sedih` dan `marah+takut`, mata lebih memperlihatkan emosi kedua dan mulut mempertahankan emosi pertama.
- V1396 — Kelopak, kedipan dan arah pandang merespons fase kaget dan sedih. Lirikan manual tetap diutamakan.
- V1397 — Napas memendek saat kaget. Bahu mengikuti ritme napas saat mereda.
- V1398 — Gerak kepala, bahu, siku dan pergelangan mengikuti satu urutan reaksi pada pose bebas.
- V1399 — Pendengar netral merespons perubahan emosi lawan bicara dengan jeda sesuai karakter.
- V1400 — Pemulihan setelah emosi kuat bisa berlanjut ke adegan berikutnya saat karakter kembali tenang.
- V1401 — Uji 40 karakter, transisi cepat, penggeseran waktu dan perlindungan pose manual. Panduan AI 643 dan database aset memuat tiga contoh.

## V1382–V1391 — Stickman Studio 2.0, fase 9, Acting Intelligence

- V1382 — Tujuh pola dialog bahasa Indonesia mengenali bantahan, sindiran, keraguan, upaya meyakinkan, keheranan, pertanyaan dan penyesalan per frasa.
- V1383 — Empat pose lengan baru melengkapi pose percakapan untuk karakter kartun bertangan kosong.
- V1384 — Kemiringan badan dan kepala mengikuti maksud ucapan serta emosi pembicara.
- V1385 — Aksen mengikuti perkiraan letak suku kata pada jalur baca. Penanda `**kata**` tetap diutamakan.
- V1386 — Pandangan bisa turun saat ragu atau menyesal dan beralih sejenak saat menyindir. Arahan lirikan manual tetap berlaku.
- V1387 — Pendengar netral merespons frasa yang sudah selesai, termasuk menahan anggukan saat mendengar bantahan.
- V1388 — Lebar ayunan, sikap tubuh dan temperamen mengatur kekuatan gestur tiap karakter.
- V1389 — Isyarat ragu memicu napas persiapan bila jeda cukup, lalu bahu dan siku mengendur.
- V1390 — Sisa pose lengan diteruskan melalui sambungan adegan untuk dialog berurutan dengan latar, arah dan lawan bicara yang sama.
- V1391 — Tes 40 karakter, urutan respons, penggeseran waktu, gerak dikurangi dan arahan manual. Panduan AI 642 dan database aset memuat aturan serta empat contoh percakapan.

## V1372–V1381 — Stickman Studio 2.0, fase 8, Hand Interaction

- V1372 — Kontur telapak gaya kartun menyatu dengan pangkal jari dan mengikuti pergelangan.
- V1373 — Jari membuka bertahap saat melambai. Telunjuk mempertahankan jangkauan saat menunjuk.
- V1374 — Pergelangan mengikuti ayunan langkah saat jalan dan lari, termasuk saat menggeser waktu pratinjau.
- V1375 — Bukaan genggaman menyesuaikan lebar buku, botol dan gelas.
- V1376 — Tepi dan bayangan jari mengikuti transformasi serta batas potong benda, termasuk saat serah terima.
- V1377 — Ibu jari bergulir saat terangkat dari layar HP dan kembali ke titik sentuh.
- V1378 — Siku dan bahu merespons beban benda bertangkai yang dibawa satu tangan.
- V1379 — Tekanan mengikuti penutupan genggaman saat mengambil dan meletakkan. Saat serah terima, tekanan berpindah setelah penerima menggenggam. Jika ditolak, pemberi tetap menahan beban.
- V1380 — Lipatan ruas, kuku ibu jari dan bayangan kontak memperjelas bentuk tangan pada gambar dekat.
- V1381 — Uji lambaian 40 karakter dari depan dan samping, perpindahan tekanan, mode ringan dan pengurangan gerak. Panduan AI 641 dan database memuat contoh interaksi tangan serta daftar gerak langkah yang digabungkan.

## V1362–V1371 — Stickman Studio 2.0, fase 7, Natural Locomotion

- V1362 — Perpindahan mendatar kaki menunggu telapak mulai terangkat dan selesai sebelum menyentuh tanah.
- V1363 — Sudut sepatu saat mengayun dan titik gelap bayangan mengikuti fase tumit dan ujung sepatu.
- V1364 — Langkah awal dari pose sebelumnya memakai kembali titik pijak di jalur saat kaki sudah menapak.
- V1365 — Ayunan lengan saat bergerak ke samping mengikuti jarak antara kedua pergelangan kaki dan tempo langkah.
- V1366 — Putaran bahu dan pinggul saling mengimbangi saat berjalan dan berlari.
- V1367 — Dorongan tubuh saat mulai bergerak dan ayunan lengan mengikuti kecepatan.
- V1368 — Tubuh condong sesaat lalu kembali tegak saat pengereman. Langkah akhir memiliki jeda kontak.
- V1369 — Saat putar balik, berat badan berganti kaki mengikuti urutan pijakan dan panggul merendah.
- V1370 — Kelenturan langkah, jeda ayunan dan sudut sepatu mengikuti profil gerak karakter.
- V1371 — Pengujian natural-locomotion.cjs serta panduan AI 640 dan database aset dengan tiga contoh naturalLocomotion.

## V1352–V1361 — Stickman Studio 2.0, fase 6, distribusi berat badan dan keseimbangan

- V1352 — Perkiraan pusat berat memakai sudut kepala, batang tubuh dan kedua lengan pada pose bebas.
- V1353 — Lebar badan dan proporsi kepala anak memengaruhi perhitungan beban gaya kartun.
- V1354 — Pinggul mengimbangi tubuh saat menunjuk, melambai dan membungkuk dengan batas koreksi bertahap.
- V1355 — Pinggul sisi penopang naik dan bahu mengimbangi tanpa menggeser titik pijak.
- V1356 — Lutut dihitung dari ketinggian masing-masing pinggul. Kaki yang lebih ringan bisa menekuk lebih leluasa.
- V1357 — Tinggi panggul dibatasi jangkauan kedua kaki agar telapak tetap di lantai.
- V1358 — Jalan dan lari tampak depan mengikuti pergantian tumpuan. Kaki terangkat kehilangan beban.
- V1359 — Lebar dan intensitas bayangan kontak mengikuti perkiraan beban setiap telapak.
- V1360 — Tes weight-distribution.cjs memeriksa enam karakter, jangkauan sendi, pijakan, pencerminan, pergantian tumpuan, kursi dan pengurangan gerak.
- V1361 — Panduan AI 639 dan database aset menyertakan weightDistribution dan tiga contoh adegan.

## V1342–V1351 — Stickman Studio 2.0, fase 5, Character Diversity

- V1342 — Profil visual 40 pemeran bawaan mengikuti ID sehingga mengganti nama tidak mengubah wajah.
- V1343 — Enam variasi kontur melengkapi bentuk dasar wajah dalam gaya kartun.
- V1344 — Proporsi dagu, pipi dan rahang mengikuti sudut kepala. Penyesuaian untuk anak dan lansia lebih kecil.
- V1345 — Jarak mata dan letak puncak lengkung alis berbeda antartokoh. Ekspresi tetap memakai penggerak yang sama.
- V1346 — Pantulan iris memiliki empat pilihan warna bawaan yang mengikuti profil tokoh.
- V1347 — Ukuran dan posisi telinga mengikuti kontur kepala saat menoleh.
- V1348 — Bingkai bulat, oval, kotak dan trapesium mengikuti proyeksi mata. Gagang menyesuaikan lebar kepala.
- V1349 — Pilihan wajah manual mengesampingkan profil otomatis. ID di luar daftar bawaan memakai perilaku standar.
- V1350 — Tes character-diversity.cjs memeriksa profil, variasi kontur, perubahan nama, pilihan manual, kacamata dan pemutaran ulang.
- V1351 — Panduan AI 638 dan database aset menyertakan portrait. Tiga contoh characterDiversity memakai Q1, Q3 dan Q7.

## V1332–V1341 — Stickman Studio 2.0, fase 4, Clothing Physics

- V1332 — Angin pada kain memakai pegas teredam yang lebih lambat dari rambut. Posisi dan kecepatan berlanjut saat berganti adegan di latar yang sama.
- V1333 — Arah ayunan kain mengikuti sumbu lokal karakter. Kelenturan baju memengaruhi respons ujungnya terhadap angin.
- V1334 — Batas bawah baju, garis luar dan lapisan detail mengikuti tarikan langkah dan angin yang sama.
- V1335 — Potongan baju di atas rok dan sarung mengikuti pinggang agar ujung bulat badan tidak menutupi kain.
- V1336 — Kedua sisi rok melengkung dari pinggang yang tetap terkunci. Lebar langkah menentukan rentang bawah dan panjang kain membatasi ayunan.
- V1337 — Empat lipatan terang dan gelap serta jahitan mengikuti lengkungan bawah rok. Mode ringan melewati detail ini.
- V1338 — Tarikan baju dihitung dari arah lengan terhadap sumbu badan. Lipatan diagonal mengarah ke lengan yang terangkat.
- V1339 — Bayangan lipatan lengan panjang dan celana mengikuti tekukan siku dan lutut.
- V1340 — Tes clothing-physics.cjs memeriksa perubahan angin, sambungan adegan, seek, freeze, pengurangan gerak, mode ringan dan pose.
- V1341 — Panduan AI 637 dan database aset memuat clothingPhysics dan tiga contoh naskah di taman.

## V1322–V1331 — Stickman Studio 2.0, fase 3, Hair Physics

- V1322 — Arah gravitasi dihitung terhadap rotasi kepala terakhir, termasuk saat tubuh dicerminkan.
- V1323 — Respons rambut terhadap angin dihitung di waktu adegan dengan pegas teredam. Posisi dan kecepatan diteruskan di latar yang sama.
- V1324 — Rambut terurai memakai enam ruas dengan panjang tetap. Pengaruh gerak langkah dan putaran meningkat menuju ujung.
- V1325 — Bob, lob, shaggy dan rambut panjang memakai kontur melengkung sesuai panjang potongan, dengan helai terang mengikuti lengkungan. Ayunan ke arah leher dibatasi agar tidak menutupi leher saat terkena angin dari belakang.
- V1326 — Kuncir biasa dan tinggi memakai pangkal serta panjang berbeda. Cahaya mengikuti bagian tengah kuncir.
- V1327 — Kepang mengikuti arah jatuh dan ayunan sambil mempertahankan jarak antarruas. Sanggul tetap dekat kepala.
- V1328 — Respons ujung poni disesuaikan dengan kelenturan tiap gaya dan arah cermin karakter.
- V1329 — Rambut ikal mengikuti respons angin yang teredam. Masker ikal tetap mengikuti bentuknya. Poni di bawah penutup kepala tidak berkibar.
- V1330 — Tes hair-physics.cjs menguji panjang ruas, perubahan arah angin, sambungan adegan, mode pengurangan gerak, freeze dan seek.
- V1331 — Panduan AI 636 dan database aset memuat hairPhysics dan tiga contoh naskah Q7 di taman.

Gerak otomatis pada gaya kartun. Format naskah tetap sama.

## V1312–V1321 — Stickman Studio 2.0, fase 2, Advanced Face

- V1312 — Pipi dan dagu mendapat ruang tambahan pada sudut tiga perempat sesuai bentuk rahang.
- V1313 — Kurva kontur wajah bertemu lebih mulus saat kepala berputar.
- V1314 — Posisi mata yang menjauh mengikuti putaran kepala dan menyempit bertahap.
- V1315 — Bayangan kelopak dan inti iris mengikuti arah pandang serta batas kedipan.
- V1316 — Garis kelopak mengikuti lebar mata, gerak pipi dan gerak menyipit. Kilau mata serta kacamata ikut hilang bersama mata yang tertutup profil.
- V1317 — Aksen batang dan cuping hidung mengikuti ukuran hidung serta sudut wajah.
- V1318 — Telinga memakai kontur daun dan lobus dengan ukuran berbeda untuk anak dan lansia.
- V1319 — Mulut bergeser ke dalam saat menoleh. Titik kontak properti memakai acuan mulut yang sama.
- V1320 — Bayangan bibir bawah mengikuti bukaan, lengkungan senyum, dan tegangan bibir saat berbicara.
- V1321 — Panduan AI 635 dan database aset menyertakan advancedFace. Tes advanced-face.cjs memeriksa tiga sudut per karakter, visibilitas mata, mode hemat dan pemutaran ulang.

Perubahan otomatis pada gaya kartun. Format naskah tetap sama.

## V1302–V1311 — Stickman Studio 2.0, fase 1, Anatomy 2.0

- V1302 — Rasio kepala untuk delapan bentuk tubuh gaya kartun disesuaikan. Anak tetap memiliki proporsi kepala lebih besar.
- V1303 — Titik kepala dan panjang leher mengikuti profil tubuh pada kerangka depan dan samping.
- V1304 — Garis leher melengkung dari kerah ke bawah rahang mengikuti arah kepala.
- V1305 — Puncak lengan baju lebih rendah dan sambungan bahu mengikuti lebar lengan.
- V1306 — Kontur dada menyempit bertahap di bawah rusuk. Lebar depan dan belakang mengikuti putaran badan.
- V1307 — Lengkung pinggang ke pinggul menyesuaikan bentuk tubuh. Ujung kaus menutupi pangkal celana samping saat berdiri.
- V1308 — Potongan paha dan betis bertemu pada lengkung lutut yang sama. Tumpuan kaki tetap memakai sendi lama.
- V1309 — Lengan bawah mengecil menuju pergelangan dan celana menyempit menuju sepatu.
- V1310 — Kontur kaki berlaku juga dari samping. Mode hemat memulihkan batas pinggang bawaan.
- V1311 — Tes anatomy-2.cjs mencakup enam pose per karakter. Panduan AI 634 dan database aset memuat profil serta contoh naskah anatomy2.

Perubahan otomatis untuk gaya kartun. Mode hemat tetap memakai bentuk pakaian sederhana. Rok, gamis dan sarung mempertahankan potongan khusus.

## V1301 — Judul sebelum narasi

- Setiap @tema menambah pembuka 2,2 detik. Gambar awal tetap terlihat dan subtitle baru muncul saat isi adegan dimulai.
- Waktu gerak, tempo, efek suara, dan rekaman narasi dihitung setelah pembuka. Jeda otomatis tidak disimpan ulang sebagai offset rekaman.
- Panduan AI 633 menjelaskan durasi tambahan. Naskah tanpa @tema tetap langsung diputar.

## V1291–V1300 — Studio Identity 1.0, fase 8, konsistensi visual

- V1291 — Palet bersama untuk lapisan teks SVG dalam pratinjau dan ekspor.
- V1292 — Kilau, garis, dan sorotan judul memakai warna emas dan kuning jingga yang sama dengan subtitle.
- V1293 — Teks Shorts, penanda Kotak, dan garis luar tanda reaksi mengikuti palet tersebut.
- V1294 — Kartu pesan memakai gradasi biru tinta, bingkai tipis dan sudut membulat seperti judul.
- V1295 — Ikon membedakan chat dan transfer masuk. Mengganti jenis pesan dengan teks yang sama ikut memperbarui ikon.
- V1296 — Pemenggalan baris mempertahankan Rp, IDR atau USD bersama angka. Perhitungan ruang kamera dan tampilan pesan memakai pembagian baris yang sama.
- V1297 — Baris nominal tampil emas pada layar HP dan kartu pesan. Buku dan kertas tetap berlatar terang.
- V1298 — Semua baris kartu memakai satu ukuran huruf yang diukur dari baris terlebar setelah menyisakan ruang untuk ikon.
- V1299 — Tanda reaksi tidak muncul saat kartu pesan terlihat. Tes tests/brand-consistency.cjs mencakup pembuka, pergantian ikon, tampak samping, pengulangan dan penutup.
- V1300 — Panduan AI 632 dan database aset memuat brandConsistency dengan tiga contoh adegan.

Delapan fase Studio Identity 1.0 selesai. Naskah lama tetap memakai format yang sama.

## V1281–V1290 — Studio Identity 1.0, fase 7, tipografi khas

- V1281 — Kartu pembuka @tema memakai latar biru tinta dengan bingkai tipis keemasan.
- V1282 — Pemenggalan judul mempertimbangkan lebar baris dan ukuran huruf agar judul pendek lebih ringkas.
- V1283 — Penempatan judul memperhitungkan badan pemeran agar aksi tetap terlihat.
- V1284 — Baris judul dengan kata utama mendapat warna emas.
- V1285 — Kilau kecil dan sapuan garis muncul saat pembuka tanpa menunda keterbacaan judul.
- V1286 — Sorotan otomatis Shorts ikut mencakup penanda nominal atau satuan yang dikenali.
- V1287 — Satu sapuan menyambung kata-kata yang disorot berurutan pada baris yang sama.
- V1288 — Garis mengikuti perkiraan waktu baca dalam tiap potongan subtitle. Mode hemat dan pengurangan gerak menampilkan garis utuh.
- V1289 — Gaya Kotak memakai penanda kiri dan teks polos. Tes tests/signature-typography.cjs mencakup kedua gaya, perpindahan waktu, dan subtitle nonaktif.
- V1290 — Panduan AI 631 dan database aset memuat signatureTypography beserta tiga contoh adegan di warung kopi.

Format naskah tetap sama. Gunakan ** di kedua sisi frasa dalam narasi untuk menentukan sorotan Shorts secara manual.

## V1271–V1280 — Studio Identity 1.0, fase 6, efek emosi

- V1271 — Aksen visual di belakang pemeran memakai waktu perubahan ekspresi yang sama dengan gerakan wajah.
- V1272 — Garis menyebar singkat saat tokoh kaget atau panik.
- V1273 — Sapuan tajam berwarna hangat menandai marah dan kesal.
- V1274 — Lengkung dingin merapat saat tokoh curiga, bingung, cemas atau takut.
- V1275 — Garis biru turun perlahan untuk sedih, kecewa dan tangis.
- V1276 — Cahaya hangat melebar saat lega atau terharu.
- V1277 — Kilau terangkat saat senang, bangga, takjub atau mendapat ide.
- V1278 — Satu pemeran mendapat aksen pada satu waktu berdasarkan fokus kamera, peran bicara dan intensitas ekspresi.
- V1279 — Efek tambahan dinonaktifkan untuk detail objek, kartu pesan, judul, mode hemat dan pengurangan gerak. Tes tests/emotional-effects.cjs memeriksa waktu, intensitas dan pengulangan gambar.
- V1280 — Panduan AI 630 dan database aset memuat emotionalEffects dengan tiga contoh adegan.

Berlaku otomatis pada gaya kartun. Format naskah tetap sama.

## V1261–V1270 — Studio Identity 1.0, fase 5, sinematografi

- V1261 — Pembuka sutradara memperlihatkan ciri tempat pada delapan latar Indonesia untuk satu tokoh diam atau berdiri.
- V1262 — Kamera bergerak dari detail lokasi menuju pemeran. Pembuka tidak diulang saat lokasi tetap sama.
- V1263 — Komposisi reaksi memberi ruang sesuai sudut wajah dan arah lirikan.
- V1264 — Kamera mendekat lebih cepat saat kaget, takut atau panik dan lebih pelan saat sedih atau curiga.
- V1265 — Saat lega, bingkai melebar setelah ekspresi mulai berubah. Kekuatan aksen mengikuti intensitas ekspresi.
- V1266 — Kamera menahan posisi untuk gerakan kecil kepala dan mengoreksi bingkai saat mendekati batas aman subtitle.
- V1267 — Perjalanan menuju HP dan buku yang dipegang memakai posisi objek di layar, termasuk dari potret dekat.
- V1268 — Dari detail HP atau buku ke reaksi pembaca di tempat yang sama, kamera kembali ke wajah sebelum zoom selesai.
- V1269 — Fokus mengikuti perpindahan objek ke wajah dan penekanan reaksi. Aksen menghormati freeze, cut, mode hemat dan pengurangan gerak.
- V1270 — Panduan AI 629 dan database aset memuat signatureCinema serta contoh tiga adegan. Pengujian di tests/signature-cinema.cjs.

Format naskah tetap sama. Untuk reaksi otomatis, pilih reaksi dengan satu pemeran tanpa properti dan perubahan ekspresi.

## V1251–V1260 — Studio Identity 1.0, fase 4, latar Indonesia

- V1251 — Gang kampung berpot mendapat rumah beratap genteng, jendela, kabel dan papan Gang Melati RT 03.
- V1252 — Warung kopi kampung mendapat deretan sachet minuman dan papan harga.
- V1253 — Pasar memakai los beratap belang dengan peti kayu, keranjang anyaman dan tiga jenis dagangan.
- V1254 — Sawah menampilkan lereng gunung, pematang, rumpun padi, pohon pisang dan saung.
- V1255 — Kelas mendapat bendera Merah Putih, jadwal piket dan contoh perkalian di papan tulis.
- V1256 — Gerobak bakso di belakang trotoar dilengkapi etalase, panci dan roda berjari-jari.
- V1257 — Taman mendapat saung dengan pagar kayu dan tanaman.
- V1258 — Kafe mendapat poster pegunungan Garut.
- V1259 — Mode hemat menyembunyikan garis detail. Tes tests/indonesian-world.cjs memeriksa lapisan, pergantian latar dan tampilan setelah pemuatan ulang.
- V1260 — Panduan AI 628 memuat indonesianWorld dan empat contoh. Database menyertakan localDetail dan SVG lengkap pada delapan latar ini.

Dekorasi merupakan bagian gambar latar. Pakai objek dari katalog untuk interaksi. Format naskah tetap sama.

## V1241–V1250 — Studio Identity 1.0, fase 3, ciri gerakan

- V1241 — Tempo gerakan memakai pembawaan, usia dan profil gerak yang sudah ada.
- V1242 — Anggukan punya ancang-ancang, tekanan dan anggukan kedua yang lebih kecil. Kepala kemudian kembali tenang.
- V1243 — Gelengan memutar kepala bersama rambut, dengan jangkauan yang lebih pendek saat menyamping.
- V1244 — Mata mendahului gelengan bebas. Arah pandang manual tetap diutamakan.
- V1245 — Kedua tangan terangkat dengan selisih waktu, tekukan siku dan pemulihan bahu.
- V1246 — Tinggi lambaian, tekukan siku dan ayunan pergelangan mengikuti pembawaan. Balasan sapaan juga mengikuti profil penerima.
- V1247 — Dua pemeran berdekatan yang sama-sama melambai bebas ke depan memilih tangan luar agar tidak bersilangan.
- V1248 — Bahu dan kepala mengikuti fase langkah saat berjalan atau berlari bebas. Lintasan dan titik pijak tidak diubah.
- V1249 — Rangkaian respons yang berlanjut melewati potongan memakai durasi bersama. Tes tests/signature-movement.cjs memeriksa jeda, sambungan, pengulangan pose, mode pengurangan gerak dan pemeran.
- V1250 — Panduan AI 627 dan database aset memuat signatureMovement dengan contoh dua pemeran.

Berlaku otomatis pada gaya kartun. Format naskah tetap sama. Sisipkan diam sebelum mengulang anggukan atau gelengan.

## V1231–V1240 — Studio Identity 1.0, fase 2, gaya ilustrasi

- V1231 — Palet madu dan nila mengikuti waktu, cuaca serta lampu ruangan pada gaya kartun.
- V1232 — Gradasi latar memisahkan bidang terang dari bayangan tanpa melapisi tokoh atau teks.
- V1233 — Sapuan tipis mengikuti koordinat latar sehingga pola tetap sama saat adegan diulang.
- V1234 — Cahaya di cakrawala menghangat saat matahari rendah.
- V1235 — Berkas cahaya sore meredup saat hujan dan tidak muncul di dalam ruangan.
- V1236 — Warna terang dan gelap pada wajah serta pakaian mengikuti palet adegan. Warna dasar tetap terlihat di tengah gradasi.
- V1237 — Garis cahaya di tepi wajah mengikuti sumber cahaya dan melemah saat layar HP menyala.
- V1238 — Arsiran pada baju mengikuti lipatan badan.
- V1239 — Warna tepi gambar mengikuti warna bayangan. Mode hemat menonaktifkan sapuan tambahan.
- V1240 — Panduan AI 626 dan database aset memuat signatureArt serta empat contoh adegan. Pengujian otomatis ada di tests/signature-art.cjs.

Tidak ada perubahan format naskah.

## V1221–V1230 — Studio Identity 1.0, fase 1, desain karakter

- V1221 — Proporsi pipi dan dagu mengikuti profil wajah. Titik sambung kepala dan leher tetap seperti V1220.
- V1222 — Potongan pinggang dan panjang baju mengikuti postur.
- V1223 — Mata mendapat pantulan warna madu dan alis meruncing yang mengikuti ekspresi. Pantulan ikut berkedip dan tersembunyi saat mata membelakangi kamera.
- V1224 — Ujung hidung lebih melengkung dan mulut lebih lebar di bagian tengah saat tersenyum atau berbicara.
- V1225 — Wajah bulat, tegas, ramping dan lembut dibedakan lewat perbandingan pipi dan rahang.
- V1226 — Garis kelopak dan tepi alis memakai ketebalan berbeda dengan koreksi skala kamera.
- V1227 — Lengkung kerah menyesuaikan potongan baju tanpa melebarkan pundak.
- V1228 — Ukuran mata, hidung dan dagu memperjelas perbedaan anak dan lansia.
- V1229 — Beberapa gaya rambut punya siluet asimetris dan pantulan yang mengikuti poni.
- V1230 — Panduan AI 625 dan database aset memuat signatureCharacter dengan empat contoh adegan. Tes tests/signature-character.cjs memeriksa seluruh pemeran dari depan dan samping, mode hemat dan pengulangan pose.

Berlaku otomatis pada gaya kartun. Naskah lama dan pengaturan wajah khusus tetap bisa dipakai.

## V1220 — Siluet leher, bahu dan lengan

- Gaya kartun memakai garis bahu yang menurun dari kerah agar bagian atas baju tidak menutupi leher saat kepala menunduk. Bentuk ini juga dipakai dalam mode hemat.
- Tepi leher mengikuti kemiringan kepala dan kerah mengikuti sumbu badan. Bayangan di bawah dagu melembut saat ada pantulan layar.
- Garis lengan atas menguat saat lengan berada di depan badan dan memudar saat bahu terbuka. Lebar lengan, posisi kepala dan titik genggam tetap sama.

Format naskah dan panduan AI 624 tetap berlaku. Tes di tests/neckline.cjs memeriksa tampilan depan dan samping, posisi kerah, mode hemat dan pengulangan pose saat memegang HP.

## V1210–V1219 — Studio Quality 7.0, fase 8, audit dan ekspor

- V1210 Tombol −1f dan +1f serta penggeser mengikuti pilihan 30 atau 60 fps untuk MP4 per frame. Mode rekam dan iPhone/iPad tetap 30 fps.
- V1211 Pemeriksaan memakai frame pertama dan terakhir yang masuk ke setiap potongan video. Perhitungan batas waktu menoleransi galat pembulatan.
- V1212 Sampel di tengah aksi mengikuti waktu tayang setelah perubahan tempo, termasuk aksi berantai.
- V1213 Setelah Cek kualitas, pilih momen dan tekan Lihat untuk menuju titik pemeriksaan di pratinjau.
- V1214 Penanda memuat awal halaman subtitle dan akhir judul yang masih berada dalam adegan.
- V1215 Efek suara aktif ditandai pada frame pertama sejak waktu bunyi setelah penyesuaian tempo.
- V1216 Awal dan akhir freeze ditandai terpisah. Catatan pemeriksaan visual menuju frame yang diperiksa.
- V1217 Kontak benda dan serah terima ikut diperiksa saat subtitle dimatikan.
- V1218 Ekspor hanya memperbarui panggung dan status ekspor. Penggeser dan kontrol pratinjau kembali ke posisi semula saat selesai.
- V1219 Kedua jalur ekspor MP4 per frame memakai ulang gambar selama freeze bila judul sudah selesai. Jumlah frame dan jalur audio dipertahankan. Log mencatat jumlah pemakaian ulang.

Panduan AI 624 dan database aset memuat finalReview. Format naskah tetap sama.
Tes di tests/final-review.cjs memeriksa penanda, pilihan fps, batas adegan, perubahan tempo, efek suara, tombol navigasi dan ekspor MP4 60 fps.

## V1200–V1209 — Studio Quality 7.0, fase 7, respons permukaan terhadap langkah

- V1200 Mesin menghitung waktu pijakan dari fase langkah yang menggerakkan kaki, termasuk saat kecepatan berubah.
- V1201 Posisi awal efek memakai telapak kiri atau kanan pada saat mendarat, baik dari depan maupun samping.
- V1202 Saat berhenti, efek mengikuti urutan kaki yang menapak dan tetap mereda setelah tokoh diam.
- V1203 Riak air melebar dari titik pijak. Warna riak mengikuti lampu lokal.
- V1204 Tetesan air mengikuti lintasan melengkung. Besar percikan menyesuaikan kekuatan langkah dan skala tubuh.
- V1205 Di salju, bekas tumit dan bagian depan sepatu meredup dalam 1,65 detik.
- V1206 Butiran salju yang terangkat jatuh kembali lebih cepat daripada bekas pijakan memudar.
- V1207 Debu membubung dan melebar. Angin menggeser debu, butiran salju dan tetesan air.
- V1208 Jejak yang masih aktif diteruskan di lokasi yang sama. Lokasi lain memulai permukaan sendiri.
- V1209 Mesin menyimpan titik kontak per langkah untuk pemutaran ulang dan membatasi jumlah efek. Mode ringan mengurangi detail dan mode pengurangan gerak meniadakan efek langkah.

Panduan AI 623 dan database aset menyertakan empat contoh groundFootsteps. Format naskah tetap sama.
Tes di tests/ground-footsteps.cjs memeriksa titik pijak, lintasan pelari dalam bingkai, angin, lokasi, sisa jejak, pemutaran mundur dan mode ringan.

## V1190–V1199 — Studio Quality 7.0, fase 6, pencahayaan karakter

- V1190 Mesin memadukan arah cahaya sebagai vektor agar sisi terang tidak berbalik mendadak saat melewati batas sudut.
- V1191 Gradasi melembut saat cahaya dari dua arah saling mengimbangi.
- V1192 Gradasi mengikuti arah sumber dalam koordinat panggung saat bagian tubuh dicerminkan atau diregangkan.
- V1193 Cahaya tepi wajah mengikuti arah yang sama dengan gradasi kulit dan meredup saat cahaya menyebar.
- V1194 Jarak pantulan dari pusat mata mengecil saat arah cahaya kurang jelas. Pantulan layar tetap mengikuti HP.
- V1195 Pantulan HP di dagu memudar ke tepi. Bayangan dagu kembali mendekati tengah kerah ketika cahaya datang dari arah berlawanan.
- V1196 Kilau rambut melembut ketika arah pencahayaan menyebar.
- V1197 Warna pantulan pada baju mengikuti jarak empat titik gradasi ke layar HP.
- V1198 Pantulan layar juga mencapai leher dan kedua lengan sesuai posisi dan skala tubuh.
- V1199 Intensitas pantulan pada tubuh mengikuti terang lingkungan dan posisi HP yang diturunkan. Mode ringan melewati perhitungan tambahan.

Panduan AI 622 dan database aset menyertakan empat contoh portraitLighting. Format naskah tetap sama.
Tes di tests/portrait-lighting.cjs memeriksa arah gradasi, jarak, pencerminan, perbedaan siang dan malam, pelepasan HP, pemutaran ulang dan mode ringan.

## V1180–V1189 — Studio Quality 7.0, fase 5, penyutradaraan kamera

- V1180 Kamera sutradara untuk tokoh tunggal yang diam atau berdiri memakai titik acuan tetap agar anggukan tidak ikut menggeser latar.
- V1181 Komposisi awal memberi ruang sesuai arah pandang dan tinggi mata tokoh.
- V1182 Kamera mempertahankan jarak dekat saat monolog tokoh yang sama berlanjut di tempat dan posisi yang sama.
- V1183 Kamera menghitung waktu untuk mendekat sesuai tempo pemutaran dan menahan komposisi selama freeze.
- V1184 Adegan pendek langsung memakai bingkai sedang jika waktu untuk mendekat terlalu singkat.
- V1185 Kamera memberi ruang untuk tema pembuka sebelum mendekat pada monolog.
- V1186 Penekanan kata pada dialog utama dapat memicu gerak mendekat yang halus. Jika bertepatan dengan reaksi, mesin mengambil dorongan terbesar.
- V1187 Kamera memakai acuan benda dan wajah terpisah untuk menstabilkan detail HP atau buku sebelum reaksi.
- V1188 Transisi dari monolog ke detail benda yang memicu reaksi tidak mengulang pengambilan gambar lebar. Batas bingkai benda berlaku setelah kamera tiba.
- V1189 Durasi perpindahan dari benda ke wajah menyesuaikan waktu perubahan ekspresi. Pilihan cut dan mode pengurangan gerak tetap tersedia.

Panduan AI 621 dan database aset memuat empat contoh cinematicDirection yang membentuk satu cerita 14 detik. Format naskah tetap sama.
Tes di tests/cinematic-direction.cjs memeriksa sambungan kamera, batas subtitle, tempo, pergantian lokasi, halaman buku dan pengulangan frame.

## V1170–V1179 — Studio Quality 7.0, fase 4, kepribadian gerak

- V1170 Ayunan lengan, tinggi angkatan kaki dan pantulan badan mengikuti profil gerak. Rute dan durasi langkah tetap sama.
- V1171 Postur dan jarak lengan bebas dari badan mengikuti pembawaan karakter.
- V1172 Kebiasaan saat diam bisa berlanjut ke baris berikutnya selama aksi masih cocok.
- V1173 Jeda respons saat mendengarkan atau bereaksi terhadap suara mengikuti profil tokoh.
- V1174 Tinggi dan jarak HP dari badan menyesuaikan karakter sebelum mesin menghitung posisi kedua tangan.
- V1175 Gestur tokoh pemalu lebih rapat, tokoh percaya diri lebih terbuka. Saat gugup, siku ikut merapat.
- V1176 Tipe tubuh anak, remaja dan lansia memengaruhi pantulan langkah, gestur dan kecepatan respons.
- V1177 Gerak susulan rambut mempertimbangkan panjang rambut dan perubahan kecepatan.
- V1178 Ujung baju mengikuti langkah dengan kelenturan berbeda untuk baju longgar, hoodie dan jaket.
- V1179 Profil gerak memakai ID lengkap, tipe tubuh dan pembawaan agar konsisten saat berpindah adegan dan memutar ulang.

Panduan AI 620 dan database aset memuat deskripsi gerak karakter dan empat contoh characterPersonality. Format naskah tetap sama.
Tes di tests/character-personality.cjs memeriksa katalog, kelanjutan gestur, posisi tangan pada HP dan konsistensi saat menggeser waktu.

## V1160–V1169 — Studio Quality 7.0, fase 3, interaksi fisik

- V1160 Jari memberi tekanan berbeda pada gagang, botol, gelas dan HP. Tekanan mengikuti seberapa rapat jari menggenggam.
- V1161 Bahu, badan dan kepala meredam beban bawaan mengikuti irama langkah.
- V1162 Saat mencari posisi berdiri di meja, mesin menguji jangkauan pada waktu kontak yang sesuai untuk mengambil atau menaruh. Tekanan bahu mengikuti bobot benda.
- V1163 Saat satu jempol mengetik atau menggulir, tangan di sisi seberang memperkuat pegangan HP.
- V1164 Tangan penerima tiba sebelum jari menutup. Tekanan genggaman berpindah secara bertahap selama serah terima.
- V1165 Sudut tuang gelas dan botol merespons isi dan waktu menelan dengan bibir sebagai titik putar. Sedotan tetap memakai sudut kecil.
- V1166 Gerak panel pintu, pergelangan dan tatapan memakai satu perhitungan. Posisi berdiri memperhitungkan seluruh lintasan gagang. Tangan mengikuti gagang sampai panel selesai bergerak, lalu melepaskannya.
- V1167 Saat memilih posisi siku dekat meja, mesin memperhitungkan jarak lengan bawah dari dada, kepala dan tepi meja.
- V1168 Setelah meletakkan benda, tangan terangkat sebelum mundur. Jeda mengikuti tinggi benda.
- V1169 Gerak kecil HP dan buku memakai waktu aksi berkelanjutan. Kelanjutan membaca dan minum mempertimbangkan identitas benda serta tangan. Saat membaca berlanjut, gerak kepala mengikuti halaman tanpa menggeser buku di awal adegan.

Panduan AI 619 dan database aset menyertakan tiga rangkaian physicalInteraction. Format naskah tetap sama.
Tes khusus di tests/physical-interaction.cjs mencakup posisi gagang dan tangan di layar, kontak bibir, pelepasan cangkir dan serah terima HP.

## V1150–V1159 — Studio Quality 7.0, fase 2, ekspresi wajah

- V1150 Mata mempertahankan fokus saat menoleh sampai rotasi kepala menyusul. Tatapan manual tetap diutamakan.
- V1151 Jeda setelah kedipan berlanjut antarinterval. Kedipan saat menahan tangis sedikit lebih lama.
- V1152 Kedua pipi bisa terangkat dengan intensitas berbeda sesuai sisi dominan karakter.
- V1153 Mata, kelopak dan pipi berubah bertahap saat senyum muncul atau tokoh menahan tangis.
- V1154 Rahang mengikuti perubahan bukaan mulut dengan sedikit jeda saat dialog tanpa audio.
- V1155 Bibir bersiap membulat sebelum vokal O dan U sambil menjaga penutupan M, B dan P.
- V1156 Saat menahan tangis, bibir mengencang dan mata berkaca-kaca tanpa tetesan baru.
- V1157 Senyum terpaksa melemah di tengah ekspresi. Senyum tulus menyebar dari pipi ke kelopak.
- V1158 Tatapan vertikal mengikuti posisi kepala lawan bicara termasuk saat duduk, tanpa koreksi tinggi ganda.
- V1159 Pendengar netral merespons ucapan hangat lewat pipi dan sudut mulut. Respons lain menekankan alis.

Panduan AI 618 dan database aset menyertakan empat contoh facialPerformance. Format naskah lama tetap berlaku.
Tes tambahan ada di tests/facial-performance.cjs.

## V1140–V1149 — Studio Quality 7.0, fase 1, mekanika tubuh

- V1140 Saat berjalan tampak depan, berat badan bergeser ke kaki penopang ketika tumit sebelahnya mulai naik.
- V1141 Setelah langkah terakhir mencapai posisi netral, telapak langsung memakai titik tumpuan yang sama saat diam. Menoleh tanpa interaksi juga mempertahankan tumpuan.
- V1142 Bahu sisi lengan yang melambai atau menunjuk naik bertahap mengikuti sudut lengan.
- V1143 Pinggul dan lutut tampak depan mengikuti perubahan tumpuan tanpa menggeser pergelangan kaki.
- V1144 Gerak bebas melambai dan menunjuk diawali sedikit penurunan bahu dan gerak badan berlawanan arah.
- V1145 Siku dan bahu menerima sisa momentum dari perubahan kecepatan langkah.
- V1146 Pinggul mundur saat membungkuk tampak samping. Leher mengimbangi sudut badan.
- V1147 Dada condong sebelum bangkit dan kembali tegak setelah duduk sesuai jenis kursi.
- V1148 Saat menoleh bebas, bahu menyusul kepala dan pinggul ikut berputar lebih sedikit.
- V1149 Saat kembali dari menoleh ke pose diam tampak depan, kepala mulai kembali lebih cepat daripada badan.

Panduan AI 617 dan database aset memuat enam contoh bodyMechanics. Format lama dan kontrol per frame V1139 tetap tersedia.
Tes di tests/body-mechanics.cjs memeriksa tumpuan setelah berjalan, membungkuk dan menoleh, gerak bahu, perpindahan beban, bangkit dari kursi dan pengulangan dari waktu yang sama.

## V1139 — Studio Quality 7.0, pemeriksaan per frame

- Tombol −1f dan +1f menjeda pratinjau dan melangkah satu frame pada timeline 30 fps, termasuk saat melewati pergantian scene.
- Nomor frame dimulai dari 1. Akhir menandai batas durasi setelah frame terakhir.
- Panduan AI 616 di unduhan panduan dan database aset menjelaskan kontrol ini. Format naskah dan ID aset tetap.
- Tes regresi pemutaran ada di tests/playback.cjs.

Rencana berikutnya, sesuai hasil pemeriksaan animasi

1. Uji dan kurangi pergeseran kaki saat mulai berjalan, berbelok dan berhenti.
2. Periksa sambungan pose dan arah pandang antaradegan.
3. Stabilkan titik genggam saat benda berpindah tangan.
4. Bandingkan frame pratinjau dan ekspor pada waktu yang sama, termasuk subtitle dan suara.

## V1129–V1138 — Studio Quality 6.0, fase 8, finalisasi produksi

- V1129 Tombol Ulang memakai satu antrean pemutaran meski diketuk berkali-kali.
- V1130 Waktu dari frame sebelum pemutaran dimulai diabaikan agar adegan tidak mundur.
- V1131 Penghematan otomatis hanya berlaku selama pratinjau berjalan. Jeda, rekam layar dan ekspor mengikuti pilihan manual.
- V1132 Indikator pemutar membedakan mode otomatis. Memuat naskah baru mereset pengukuran kinerja.
- V1133 Penggeser waktu mengikuti frame aktif dan hanya diperbarui saat nilainya berubah.
- V1134 Lapisan telinga dipindahkan hanya jika urutannya berubah.
- V1135 Lengan, manset dan garis tepi mempertahankan urutan gambar selama pose stabil.
- V1136 Perhitungan kedalaman detail ruangan menggunakan satu invers matriks kamera per frame.
- V1137 Ekspor Canvas langsung mempertahankan bentuk gradasi langit dan fokus, termasuk pada lebar 360 piksel.
- V1138 Panduan AI versi 615 dan database aset menyertakan empat contoh productionReview.

Tes pemutaran ada di tests/playback.cjs. Format naskah tetap sama.

## V1119–V1128 — Studio Quality 6.0, fase 7, material dan gerak lingkungan

- V1119 Serat kayu mengikuti bentuk bidang meja persegi dan oval. Garis besar di permukaan meja kopi diperhalus.
- V1120 Jahitan pada pelapis kursi dan sofa mengikuti ukuran bidang.
- V1121 Lipatan pada selimut kamar mendapat bayangan dan garis terang.
- V1122 Bangku taman mendapat serat papan dan kepala baut.
- V1123 Busa di permukaan kopi_besar mengikuti batas dan sisa cairan.
- V1124 Uap statis ganda dihilangkan. Uap animasi mengikuti aliran udara, waktu pendinginan dan isi cangkir.
- V1125 Tatakan kopi mendapat tepi dalam dan bayangan kontak.
- V1126 Sambungan beton, butiran permukaan dan kisi drainase mengikuti posisi trotoar jalan_kota. Kilapnya merespons hujan.
- V1127 Rumput dan bunga merespons angin. Daun melayang mengikuti perpindahan udara dan meredup saat kamera mendekat.
- V1128 Panduan AI versi 614 dan database aset menyertakan lima contoh environmentMaterials.

Tes khusus ada di tests/environment-materials.cjs. Format naskah tetap sama.

## V1109–V1118 — Studio Quality 6.0, fase 6, pencahayaan dan kedalaman

- V1109 Proyeksi bayangan karakter dari depan menyertakan kedua betis hingga ujung celana.
- V1110 Bayangan benda luar ruang mengikuti arah matahari dan beralih ke lampu lokal saat cahaya meredup.
- V1111 Bayangan melunak saat cahaya menyebar karena hujan, kabut atau beberapa lampu yang berlawanan.
- V1112 Kemiringan bayangan berubah bertahap ketika objek melintasi pusat lampu.
- V1113 Pantulan HP di mata mengikuti arah perangkat dalam koordinat masing-masing mata.
- V1114 Cahaya layar pada pipi dan dagu merespons posisi HP dan tingkat terang lingkungan.
- V1115 Terang dan luas cahaya di lantai mengikuti jangkauan lampu.
- V1116 Cahaya jendela menyebar lembut di sekitar proyeksi bingkai pada lantai.
- V1117 Warna dan ketinggian kabut di kejauhan mengikuti cuaca dan garis tanah. Cahaya sore menghangatkan latar jauh.
- V1118 Panduan AI versi 613 dan database memuat lima contoh pencahayaan dalam sceneLighting.

Tes khusus ada di tests/scene-lighting.cjs. Pengaturan otomatis memakai format naskah yang sudah ada.

## V1099–V1108 — Studio Quality 6.0, fase 5, kamera dan sinematografi

- V1099 Kamera mendekati objek dengan mengatur jarak target ke pusat layar sesuai tingkat zoom.
- V1100 Bingkai HP stabil ketika jempol mengetik atau menggulir layar.
- V1101 Kamera menyisakan ruang untuk gerak jari saat membalik buku dan menggunakan waktu halaman ketika scene berlanjut.
- V1102 Gerak mendekati buku memakai percepatan dan pengereman bertahap seperti HP.
- V1103 Bidikan reaksi satu tokoh memperhitungkan perubahan posisi gelas, tangan dan wajah saat minum.
- V1104 Kamera tetap memeriksa batas objek setiap frame agar tangan yang menjangkau keluar dari bingkai bisa diikuti.
- V1105 Peralihan fokus dari wajah ke benda selesai menjelang akhir gerak mendekat.
- V1106 Peralihan dua bidikan dekat melebar bertahap mengikuti jarak kedua subjek.
- V1107 Bingkai menyediakan ruang untuk pesan HP sebelum notifikasi. Kartu pesan berada di bawah perangkat, kecuali jika subtitle berada di tengah.
- V1108 Panduan AI versi 612 dan database aset menyertakan tiga contoh kamera untuk HP, buku dan minuman.

Tes kamera ada di tests/camera-continuity.cjs. Format naskah tetap sama.

## V1089–V1098 — Studio Quality 6.0, fase 4, tangan dan properti

- V1089 Jumlah ketukan dan pembaruan layar HP mengikuti jadwal yang sama, termasuk saat scene disambung.
- V1090 Dua jempol bergantian dengan jeda antarkelompok ketukan.
- V1091 Jempol terangkat sebelum menekan dan kembali ke posisi istirahat setelahnya.
- V1092 Jarak sentuhan bervariasi di area pengetikan sesuai sisi tangan.
- V1093 Isi layar meluncur sebentar setelah jempol terlepas saat menggulir.
- V1094 Titik jepit pada buku_baca mengikuti ketinggian tepi halaman.
- V1095 Bayangan lembar bergerak mengikuti arah halaman saat dibalik.
- V1096 Pantulan pada lengkungan kertas memudar saat lembar kembali rata.
- V1097 Jari tengah dan ibu jari mengencangkan genggaman saat minum tanpa menggeser titik kontak bibir.
- V1098 Panduan AI versi 611 dan database menyertakan empat contoh interaksi tangan. Aturan gerak tubuh dan ekspresi lama digabung agar tidak menimpa versi terbaru.

Tes khusus ada di tests/hand-props.cjs. Format naskah tetap sama.

## V1079–V1088 — Studio Quality 6.0, fase 3, ekspresi wajah

- V1079 Kelopak menutup di depan pupil saat berkedip tanpa memipihkan pupil.
- V1080 Kelopak mengikuti arah pandangan vertikal dengan batas sesuai ukuran mata.
- V1081 Lengkung mata tertutup merespons senyum dan angkatan pipi.
- V1082 Alis lebih mudah terlihat di bawah poni. Jarak ke mata mengikuti bukaan mata saat tidak berkedip.
- V1083 Alis merapat sebelum mata menyipit saat marah atau curiga.
- V1084 Saat sedih, ujung alis naik dan sudut bibir bergetar ringan ketika diam.
- V1085 Senyum terpaksa menahan gerak pipi dan mengangkat satu sisi bibir lebih dahulu.
- V1086 Pipi dan rona wajah menyusul senyum. Rasa lega diikuti satu kedipan lembut.
- V1087 Saat kaget, alis dan pupil bereaksi cepat lalu mata kembali rileks.
- V1088 Keraguan mengangkat satu alis lalu melunak. Aksen mengikuti waktu emosi lintas scene.

Panduan AI versi 610 dan database aset menyertakan facialActing beserta contoh cemas ke lega. Naskah lama tetap didukung. Tes khusus ada di tests/facial-acting.cjs.

## V1069–V1078 — Studio Quality 6.0, fase 2, gerakan tubuh

- V1069 Pinggul bergeser ke kaki penopang saat karakter menghadap depan.
- V1070 Menghaluskan awal dan akhir lintasan kaki serta membatasi geseran saat kaki hampir menapak.
- V1071 Ayunan lengan, siku dan bahu mengikuti kecepatan langkah.
- V1072 Badan condong dan bahu turun sedikit saat mulai berjalan atau berlari.
- V1073 Bahu menyerap pendaratan dan badan kembali tegak secara bertahap saat berhenti.
- V1074 Dada dan panggul berputar berlawanan mengikuti fase langkah. Pantulan kepala berkurang.
- V1075 Saat berdiri, karakter berganti kaki penopang dengan lengan lebih rileks.
- V1076 Menambahkan refleks halus saat tangan bebas dan efek suara ketuk_pintu, petir, klakson_mobil atau klakson_motor aktif.
- V1077 Lengan atas mendahului siku saat beralih antargestur bebas.
- V1078 Gestur khas saat diam mengikuti durasi diam lintas scene agar tidak selalu berulang setiap pergantian scene.

Panduan AI dan basis data aset memuat bodyMotion V1078. Format naskah tetap sama. Tes gerakan ada di tests/body-motion.cjs.

## V1059–V1068 — Studio Quality 6.0, fase 1, anatomi dan desain karakter

- V1059 Menyesuaikan proporsi kepala normal dan remaja serta kontur leher saat menoleh.
- V1060 Menurunkan puncak lengan baju sambil menjaga tepi bahu tetap rata.
- V1061 Membentuk lipatan siku dan peralihan lebar paha ke betis sesuai tekukan lutut.
- V1062 Memperjelas ibu jari, ruas dan ujung jari pada tangan santai serta kepalan.
- V1063 Pergelangan tangan bebas mengimbangi putaran lengan bawah. Titik genggam dipertahankan.
- V1064 Memendekkan bagian bawah kaus dan mengikuti garis pinggul saat berdiri atau duduk.
- V1065 Memisahkan siluet paha dan betis tampak depan tanpa menggeser telapak.
- V1066 Mengubah arah ujung sepatu dan lengkung tali mengikuti sudut pandang.
- V1067 Menyesuaikan lipatan bahu dengan gerak lengan dan menyambung ujung kain saat tertiup angin.
- V1068 Memvariasikan potongan pinggang, panjang kaus, lengan dan ujung celana secara konsisten per karakter. Panduan AI dan database versi 608.

## V1049–V1058 — Studio Quality 5.0, fase 6, keterbacaan dan finalisasi

- V1049 Menyeimbangkan potongan Shorts agar satu kata tidak tertinggal sendirian jika masih bisa digabung.
- V1050 Mempertahankan frasa bertanda ** dalam satu potongan dan baris jika ruang cukup.
- V1051 Mendekatkan nominal, mata uang, jam dan satuan pada angka terkait.
- V1052 Memperhitungkan kata penghubung, tanda kutip dan singkatan saat memilih jeda.
- V1053 Menghitung bobot baca berdasarkan karakter utuh. Pemisah angka tidak dihitung sebagai jeda kalimat.
- V1054 Meratakan durasi minimum narasi menurut tempo keluaran, termasuk jeda gambar. Waktu suara tetap diprioritaskan.
- V1055 Menampilkan durasi potongan tercepat dan mengingatkan saat teks padat.
- V1056 Mengurangi animasi pada potongan cepat dan menyesuaikan kemunculan subtitle kotak.
- V1057 Menyesuaikan posisi teks dengan batas layar dan wajah. Judul mempertimbangkan pemisahan frasa.
- V1058 Menyisihkan waktu untuk pesan HP setelah pembuka singkat. Panduan AI dan database versi 607.

## V1039–V1048 — Studio Quality 5.0, fase 5, pencahayaan kendaraan dan jalan basah

- V1039 Lampu depan taksi mengikuti arah laju. Papan TAKSI terbaca dari kedua arah.
- V1040 Lampu skuter mengikuti posisi setang dan lampu belakang mengikuti rangka.
- V1041 Intensitas lampu menyesuaikan suasana gelap, hujan dan siluet.
- V1042 Sorot lampu depan melebar menuju bidang jalan mengikuti ukuran kendaraan.
- V1043 Cahaya kendaraan memengaruhi subjek yang berada di depan lampu.
- V1044 Lampu rem taksi dan skuter menguat saat kendaraan melambat.
- V1045 Kaca dan papan taksi mendapat aksen cahaya. Ban mendapat bayangan kontak.
- V1046 Pantulan lampu depan dan belakang mengikuti roda dan kelembapan jalan.
- V1047 Percikan ban taksi, skuter dan BMX mengikuti laju serta berhenti saat roda diam.
- V1048 Efek mengikuti waktu adegan, mode ringan dan pengurangan gerakan. Panduan AI dan database versi 606.

## V1029–V1038 — Ekspresi dan akting karakter

- V1029 Menyamakan irama kelopak, mulut dan bahu saat ngakak, dengan tawa susulan yang lebih ringan.
- V1030 Saat marah, karakter menekan alis, mengencangkan bibir dan maju sedikit.
- V1031 Saat kesal, alis naik sebelah dan pandangan beralih sejenak jika bebas.
- V1032 Saat jijik, karakter menjauh sambil mengangkat pipi dan bahu.
- V1033 Saat ngantuk, kepala mengangguk, mata menutup lalu membuka kembali.
- V1034 Saat lelah, bahu turun dan karakter mengembuskan napas.
- V1035 Saat mendapat ide, mata terbuka dan kepala terangkat.
- V1036 Saat terharu, pipi naik dan bibir menahan senyum.
- V1037 Saat nakal, senyum dan kelopak mata mengikuti sisi dominan karakter.
- V1038 Menyelaraskan pembacaan tawa dan reaksi pendengar terhadap tawa, marah, kesal dan jijik. Panduan AI dan database versi 605.

## V1019–V1028 — Realisme gerakan dan interaksi

- V1019 Badan condong saat mulai berjalan atau berlari dan mengimbangi pengereman dari samping.
- V1020 Dari depan, bahu mengimbangi langkah dan kepala lebih stabil.
- V1021 Karakter bersiap sebelum bangkit. Pantulan duduk mengikuti jenis kursi.
- V1022 Kepala dan bahu mengikuti tangan yang meraih barang di meja.
- V1023 Lengan bebas mengimbangi gerakan mengambil dan meletakkan barang.
- V1024 Bahu kedua karakter mengikuti irama salaman yang sama.
- V1025 Bahu dan kepala mengendur setelah kontak pelukan.
- V1026 Beban barang memengaruhi lintasan dan respons bahu saat berpindah tangan.
- V1027 Kedua kaki mengikuti pedal BMX berdasarkan jarak putaran roda, termasuk saat menggeser waktu.
- V1028 Pengendara BMX dan skuter menyesuaikan postur dengan laju kendaraan. Ukuran rangka dibatasi jangkauan pengendara. Panduan AI dan database versi 604.

## V1009–V1018 — Skala objek dan lingkungan

- V1009 Menyesuaikan tinggi mobil, taksi, mobil listrik dan polisi. Dua baris mobil parkir mengikuti jarak dari trotoar.
- V1010 Menyesuaikan panjang motor dan sepeda tanpa mengubah proporsi roda. Kendaraan besar yang melaju boleh melewati tepi bingkai.
- V1011 Menaikkan lampu jalan dan rambu serta memperbesar atap dan penanda halte.
- V1012 Memperlebar jalur dan trotoar. Mobil latar menghilang ketika naskah menempatkan kendaraan.
- V1013 Menyesuaikan tinggi pintu dan ambang jendela yang ditambahkan lewat naskah.
- V1014 Menyelaraskan tinggi permukaan meja dan kursi dalam ruangan dengan bidang lantai.
- V1015 Mengalibrasi sofa, ranjang dan lemari pilihan di daftar objek.
- V1016 Menyamakan ukuran HP dan buku saat berganti sudut serta menyesuaikan wadah minuman dan titik genggaman.
- V1017 Memperhitungkan perspektif saat menata benda di meja jauh dan saat menggambar lalu lintas jalan kota.
- V1018 Memperluas lantai_jauh untuk meja dan kursi di latar dalam ruangan. Panduan AI dan database versi 603.

## V1008 — Sepatu karakter kartun

- Bentuk depan lebih ramping dengan ujung sedikit mengarah keluar, sol datar dan jarak antara sepatu.
- Kontur samping mengikuti tumit dan punggung kaki. Tinggi sepatu mengikuti model kasual, bot, formal atau sederhana.
- Garis tali dan tapak mengikuti orientasi sepatu. Titik pijak dan gerak langkah tetap mengikuti pose.

## V1007 — Zoom HP dan isi chat

- Zoom halus ke HP mempercepat dan memperlambat kamera secara bertahap. Fokus mengikuti kurva yang sama.
- Kamera berhenti menelusuri scene sebelumnya ketika sudah sampai di sasaran.
- Pesan yang tetap terlihat tidak lagi disembunyikan setiap frame. Perhitungan layar, jempol dan pantulan HP memakai transformasi SVG lokal.
- Naskah dan format panduan AI tetap sama.

## V997–V1006 — Proporsi dan anatomi karakter

- V997 Ukuran kepala kartun disesuaikan dengan badan.
- V998 Pangkal leher melebar halus ke kerah.
- V999 Lebar lengan atas dan bawah diselaraskan untuk kedua sisi.
- V1000 Kontur siku mengikuti arah dan besar tekukan.
- V1001 Pergelangan meruncing ke telapak sesuai postur.
- V1002 Posisi lekuk pinggang mengikuti tipe badan sampai pinggul.
- V1003 Lipatan lutut mengikuti sisi dalam tekukan saat melangkah.
- V1004 Celana mengecil ke pergelangan dan sepatu mendapat garis bukaan.
- V1005 Sambungan bahu mengikuti posisi lengan saat proyeksi putaran.
- V1006 Profil proporsi otomatis untuk delapan bentuk badan kartun. Panduan AI dan database versi 602. Naskah lama tetap berlaku.

## V996 — Bahu rata dengan lengan atas

- Rentang bahu tetap sama. Kontur luar mengikuti lebar lengan atas dan mengecil perlahan ke siku. Sorotan dan jahitan melengkung di pangkal lengan dihapus.
- Panduan AI dan database versi 601.

## V995 — Skala jalan kota

- Mobil latar di jalan_kota lebih besar dengan roda, kaca, pintu dan bayangan ban. Pejalan jauh mengikuti skala trotoar seberang.
- Trotoar utama memisahkan jalur mobil di belakang karakter dari aspal depan. Marka lebih lebar dan tiang pembatas di badan jalan dihilangkan.
- Lampu jalan lebih tinggi dengan lengan melengkung. Sumber cahaya dan pantulan jalan basah mengikuti posisi bohlam.
- Jalan tetap terlihat dalam mode ringan dan minim gerak. Panduan AI dan database versi 600.

## V994 — Rentang bahu karakter kartun

- Pangkal lengan pada tampak depan kini berada di luar sisi badan. Bidang kain menghubungkan leher ke kedua bahu dan menyempit saat badan berputar.
- Lengkung lengan atas lebih landai. Genggaman dan posisi siku mengikuti rentang kerangka baru. Panduan AI dan database versi 599.

## V993 — Siluet pundak

- Pangkal lengan baju mengikuti lebar badan dan arah lengan. Kontur mengecil menuju siku tanpa memindahkan sendi, tangan atau benda yang dipegang.
- Sorotan dan jahitan bahu mengikuti putaran lengan. Mode ringan mempertahankan bentuk dan menyembunyikan kedua detail. Panduan AI dan database versi 598.

## V983–V992 — Studio Quality 4.0, fase 6, keterbacaan dan pemeriksaan akhir di HP

- **V983** — Judul pembuka memilih satu sampai tiga baris berdasarkan lebar huruf dan keseimbangan baris.
- **V984** — Kata yang terlalu panjang dapat dipisah tanpa memotong gabungan huruf dan emoji pada browser yang mendukung Intl.Segmenter.
- **V985** — Subtitle menyeimbangkan dua baris dalam potongan yang sama. Urutan kata, penekanan dan waktu pergantian potongan tetap dipertahankan.
- **V986** — Pemenggalan menghindari kata sambung di ujung baris dan sebisa mungkin menjaga frasa yang diberi penekanan tetap bersama.
- **V987** — Judul memakai aksen emas serta gerak masuk singkat yang dinonaktifkan dalam mode ringan dan minim gerak.
- **V988** — Posisi judul memperhitungkan rambut dan dagu saat kamera bergerak. Sampel tambahan mengikuti waktu tayang pembuka sesudah perubahan tempo.
- **V989** — Simbol reaksi menghindari bidang judul selama pembuka terlihat.
- **V990** — Sisipan pesan HP memperhitungkan tinggi pesan dan posisi subtitle. Pemeriksa memberi catatan saat judul menghabiskan waktu tayang sisipan HP.
- **V991** — Pemeriksaan kualitas menandai judul kecil, judul padat dan subtitle dengan lebih dari 22 karakter per detik berdasarkan waktu tayang.
- **V992** — Panduan AI dan database versi 597 memuat aturan keterbacaan di HP. Pengujian mencakup pemutaran mundur, mode minim gerak dan judul panjang.

## V973–V982 — Studio Quality 4.0, fase 5, pencahayaan dan komposisi sinematik

- **V973** — Karakter dan latar berbagi perhitungan kontras per frame. Hujan, kabut, ruangan gelap dan sorot panggung mengurangi intensitasnya.
- **V974** — Cahaya sore di luar ruangan memberi rona hangat dari arah matahari rendah.
- **V975** — Sisi wajah yang menghadap cahaya mendapat sorotan lembut. Sisi teduh mengikuti warna malam.
- **V976** — Tepi wajah mengikuti sumber cahaya. Pantulan layar HP membatasi sorotan tambahan.
- **V977** — Gradasi rambut dan pakaian memakai kontras tersendiri agar warna bahan tetap terbaca.
- **V978** — Gradasi terang dan gelap di belakang tokoh mengikuti arah sumber cahaya setempat.
- **V979** — Area terang mencakup dua tokoh saat keduanya terlihat di bidikan lebar. Pusatnya mengikuti sasaran saat kamera memindahkan fokus.
- **V980** — Fokus objek mempersempit area terang secara bertahap sambil mempertahankan ruang untuk benda.
- **V981** — Potret rapat menyisakan ruang ke arah tatapan, dibatasi posisi kepala dan tepi layar.
- **V982** — Zoom wajah memperhitungkan tinggi subtitle. Mode ringan dan siluet menonaktifkan lapisan tambahan. Mode minim gerak mempertahankan pusat gradasi tetap. Panduan AI dan database versi 596 menjelaskan penggunaan tanpa sintaks baru.

## V963–V972 — Studio Quality 4.0, fase 4, detail dan suasana latar

- **V963** — Panel dinding kafe, rel foto kamar dan dudukan jam kantor mengisi bidang di atas area aksi.
- **V964** — Kafe memiliki tanaman gantung, kamar memiliki foto lanskap, dan jam analog kantor menyesuaikan suasana siang atau malam.
- **V965** — Bilah kayu kafe memiliki variasi warna. Sambungan vertikal memperjelas bidang fasad yang mendukung detail bangunan.
- **V966** — Pantulan dekor pada jendela bergeser berlawanan dengan pemandangan saat kamera bergerak.
- **V967** — Tiga cangkir dan stoples di rak kafe mendapat bayangan kontak dan bayangan arah yang dibatasi permukaan rak.
- **V968** — Bus melintas di luar kafe dan kantor. Burung terlihat dari kamar saat terang. Pejalan kaki jauh di jalan kota kini menapak di trotoar.
- **V969** — Pot berayun dari titik gantung dan payung miring mengikuti angin. Mode minim gerak menghentikan aktivitas tersebut.
- **V970** — Hujan memunculkan payung dan kilau di jalan jauh. Kaca berkabut mengikuti hujan, sisa air dan kabut.
- **V971** — Lapisan tengah di luar jendela bergerak dengan laju di antara gedung jauh dan bidang terdekat.
- **V972** — Warna foto, menit jam dan posisi awal aktivitas luar bervariasi sesuai urutan kunjungan. Potongan kamera di lokasi yang sama mempertahankan variasi. Panduan AI dan database memakai versi 595. Naskah lama tetap berlaku.

## V953–V962 — Studio Quality 4.0, fase 3, detail desain karakter

- **V953** — Siluet pinggang mengikuti tipe badan. Garis luar, baju dan motif kain memakai bentuk yang sama tanpa memindahkan sendi.
- **V954** — Pantulan pipi mengikuti lebar wajah dan berkurang di sisi yang menjauh dari kamera.
- **V955** — Lekuk telinga, bayangan hidung dan garis rahang mengikuti putaran kepala. Kontur dagu ikut bergerak saat berbicara.
- **V956** — Kelompok helai rambut mendapat lapisan terang dan gelap yang mengikuti proyeksi poni.
- **V957** — Helai di pelipis makin terlihat dari samping. Tampak belakang menampilkan arah helai menuju tengkuk.
- **V958** — Jahitan melengkung di kerah dan kelim mengikuti putaran serta tekukan badan.
- **V959** — Lipatan di sisi baju berubah mengikuti tarikan bahu dan tekanan saat duduk.
- **V960** — Alur sol sepatu mengikuti ukuran, jenis dan sudut sepatu.
- **V961** — Garis buku jari mengikuti tekukan, lebar benda dan bagian jari yang terlihat saat menggenggam.
- **V962** — Detail wajah dan rambut bertambah secara bertahap saat kamera mendekat. Mode ringan menyederhanakannya. Panduan AI dan database memakai versi 594.

## V943–V952 — Studio Quality 4.0, fase 2, ekspresi dan respons emosional

- **V943** — Saat karakter gugup atau curiga, perubahan kecil pada alis, kelopak dan pupil mengikuti ketegangan wajah.
- **V944** — Tatapan karakter yang malu atau cemas turun lebih dulu, diikuti gerak kepala sekitar 0,15 detik kemudian sesuai pembawaan.
- **V945** — Kedipan saat lega lebih panjang. Karakter gugup lebih sering berkedip dua kali. Mesin menyisakan waktu untuk membuka mata setelah kedipan ganda yang melintasi pergantian adegan.
- **V946** — Perubahan emosi kedua, misalnya dari senang menjadi senang+sedih, mengubah detail wajah tanpa mengulang gerak kaget atau respons tubuh utama.
- **V947** — Sudut bibir mengawali senyum sebelum pipi naik dan mata menyipit. Senyum tertahan memakai gerak pipi lebih kecil.
- **V948** — Saat canggung, karakter dengan tangan bebas merapatkan lengan lalu merilekskan bahu.
- **V949** — Pada dialog dua tokoh dengan kamera sutradara, pendengar menggerakkan kepala dan bahu setelah mendengar kata yang ditekankan atau isyarat emosi.
- **V950** — Pendengar memberi respons awal lewat alis dan pupil, kemudian mengubah tatapan. Arah pandang manual dan respons pasif tetap diprioritaskan.
- **V951** — Pembawaan karakter mengatur kuat gerakan, jeda respons dan waktu untuk kembali tenang.
- **V952** — Waktu ekspresi berlanjut saat naskah mempertahankan emosi yang sama di baris berikutnya. Panduan AI dan database memakai versi 593. Format naskah tetap.

## V933–V942 — Studio Quality 4.0, fase 1, gerak tubuh

- **V933** — Lutut sedikit menekuk dan bahu turun saat tumpuan berpindah di antara kedua kaki.
- **V934** — Telapak tetap pada titik berdiri saat membungkuk. Pinggul mundur pada tampak samping dan tetap di tengah pada tampak depan.
- **V935** — Langkah awal memeriksa jangkauan kedua kaki, menyesuaikan tinggi badan dan melepas sudut sepatu secara bertahap.
- **V936** — Putaran panggul mengikuti langkah samping dan bahu mengimbangi dengan sedikit jeda.
- **V937** — Siku menekuk saat bersiap melangkah. Badan mengikuti dorongan awal.
- **V938** — Bahu dan siku menyelesaikan ayunan setelah badan mulai mengerem.
- **V939** — Lengan bawah menekuk dengan jeda terhadap ayunan bahu saat jalan dan lari.
- **V940** — Gestur bicara tangan bebas mengikuti waktu penekanan kata dan memberi ruang untuk gestur khusus.
- **V941** — Badan, bahu dan kepala merespons perpindahan beban saat duduk dan bangkit dari kursi.
- **V942** — Mesin membatasi tekukan siku bebas dan putaran badan pada pose dasar. Tes mencakup tumpuan, penekanan kata dan transisi kursi. Panduan dan database memakai versi 592.

## V923–V932 — Cinematic Animation 3.0, fase 5, penyutradaraan percakapan

- **V923** — Kamera sutradara mengenali dialog biasa satu pembicara dengan maksimal satu pendengar. Aksi, kamera manual dan percakapan dengan maksud dramatis tetap memakai aturan sebelumnya.
- **V924** — Gambar pembuka memberi ruang untuk tema hingga waktu tayangnya berakhir.
- **V925** — Pembuka dua tokoh yang sangat singkat memakai satu komposisi agar gambar tidak buru-buru berpindah.
- **V926** — Kamera mempertahankan jarak dekat saat pembicara melanjutkan dialog pada baris berikutnya di lokasi dan sisi panggung yang sama.
- **V927** — Penekanan kata menguatkan fokus dan mendekatkan kamera sejauh ruang aman wajah mengizinkan.
- **V928** — Kamera mengantisipasi giliran pendengar menjawab dengan memperhitungkan bagian akhir ucapan.
- **V929** — Waktu perubahan ekspresi pendengar di naskah lebih diutamakan daripada perkiraan giliran menjawab.
- **V930** — Perpindahan melintasi dua wajah memperlebar gambar dan melunakkan fokus di tengah gerakan. Kamera menyisakan waktu untuk melihat reaksi.
- **V931** — Penjelasan panjang dapat kembali ke gambar dua tokoh saat ada jeda antarkalimat.
- **V932** — Durasi perpindahan memakai waktu pemutaran dengan memperhitungkan tempo dan jeda beku. Panduan AI dan database versi 591 menjelaskan cara memakainya.

## V913–V922 — Cinematic Animation 3.0, fase 4, cahaya dan detail visual

- **V913** — Bayangan tumit dan ujung sepatu mengikuti sudut telapak dan memudar saat kaki terangkat.
- **V914** — Arah, panjang dan kepekatan bayangan karakter beralih bertahap dari matahari ke lampu.
- **V915** — Pantulan di bawah pipi mengikuti cahaya sekitar, cuaca dan layar HP.
- **V916** — Lipatan pinggang mengikuti tekukan badan, putaran dan tarikan bahu.
- **V917** — Dua ujung baju merespons angin dengan jeda berbeda. Pangkal tetap menempel pada tubuh.
- **V918** — Ujung rambut tertinggal dan mengayun balik saat menoleh. Respons poni terhadap angin dibedakan menurut model rambut.
- **V919** — Permukaan kayu oval mendapat garis serat dan detail tepi.
- **V920** — Dinding bertekstur halus. Garis terang pada sambungan lantai dan serat papan mengikuti perspektif ruangan.
- **V921** — Kabut lebih rapat di dekat cakrawala. Rumpun rumput di tepi layar merespons angin dengan kemiringan berbeda.
- **V922** — Warna senja diterapkan bersama pada permukaan ruangan dan benda di lokasi yang memiliki palet. Panduan AI dan database memakai versi 590. Format naskah tetap.

## V903–V912 — Cinematic Animation 3.0, fase 3, interaksi fisik dan objek

- **V903** — Ibu jari bergerak berlawanan dengan jari lain saat menutup genggaman. Urutan jari mengikuti bentuk datar atau melengkung.
- **V904** — Tangan memakai profil pegangan yang sama untuk botol, gelas, gagang cangkir, buku dan HP saat membawa, memakai atau menyerahkan benda.
- **V905** — Beban benda memengaruhi bahu, badan dan kepala. Pose depan merespons usaha mengangkat serta tekanan saat menaruh benda.
- **V906** — Tangan mulai mendekati benda di meja lebih awal. Pada lintasan bebas, tangan sedikit terangkat sebelum mencapai pegangan. Kemiringan tubuh dan tekukan lutut dari samping mengikuti jarak pegangan dan tinggi meja.
- **V907** — Tangan menjauh setelah jari terbuka dan menyesuaikan ketinggian dengan ruang bebas di atas benda.
- **V908** — Kedua pegangan kotak berbagi waktu pelepasan. Saat kotak diturunkan, mesin mencari posisi terdekat yang dapat dijangkau kedua lengan.
- **V909** — Lebar dudukan memengaruhi jarak kaki. Gerak saat mendarat di sofa, kursi kantor dan bangku mengikuti jenis dudukan.
- **V910** — Penerima menstabilkan benda setelah beban berpindah. Waktu jangkauan memakai ID lengkap karakter.
- **V911** — Pemilihan arah siku menguji seluruh bagian lengan bawah yang melintasi permukaan meja, termasuk sudut sempit.
- **V912** — Posisi akhir mengangkat kotak mengikuti posisi bawa di adegan berikutnya. Panduan AI v589 dan database memuat panduan kontak fisik serta mempertahankan dua bagian panduan ekspresi.

## V893–V902 — Cinematic Animation 3.0, fase 2, ekspresi dan akting

- **V893** — Alis, kelopak dan sudut bibir bereaksi dengan kekuatan berbeda di kedua sisi wajah. Sisi yang lebih aktif mengikuti ID lengkap karakter.
- **V894** — Saat menoleh bebas, mata mencapai arah tujuan dalam 75 milidetik sebelum kepala menyusul. Arahan lirikan di naskah tetap diprioritaskan.
- **V895** — Saat tokoh beralih dari sedih atau cemas ke senyum atau lega, alis dan kelopak bawah menyimpan sedikit ketegangan sebelum rileks.
- **V896** — Ekspresi `tahan_tangis` menggabungkan mata menggenang, gerakan menelan, napas tertahan dan bibir tegang tanpa tetesan yang mengalir.
- **V897** — Ekspresi `senyum_terpaksa` menonjolkan sudut bibir dengan pipi yang relatif diam. Senyum `senang` ikut mengangkat pipi dan menyipitkan mata.
- **V898** — Dua gerakan pendek bahu dan siku saat gugup mengikuti tempo serta amplitudo pembawaan tokoh.
- **V899** — Setelah kaget, kelopak, pupil, bahu dan kepala kembali tenang pada waktu berbeda.
- **V900** — Perkiraan gerak bibir untuk naskah tanpa audio memberi porsi waktu berbeda pada vokal dan konsonan dalam durasi frasa yang sama.
- **V901** — Ekspresi `mengelak` memberi tatapan menghindar dan gerakan tubuh menjauh. Penulis menentukan kapan tokoh mengelak. Alias `ragu` tetap berlaku.
- **V902** — Pendengar netral atau tenang memperhitungkan ekspresi pembicara saat mendengar bagian penting dialog. Panduan AI v588 dan database memuat pilihan baru.

## V883–V892 — Cinematic Animation 3.0, fase 1, gerak tubuh

- **V883** — Ritme perpindahan tumpuan berdiri memakai seluruh ID dan pembawaan karakter. Pergeseran pinggul lebih lebar saat menghadap depan.
- **V884** — Sebelum berjalan atau berlari dari samping, bahu dan lengan bersiap mengikuti waktu mulai langkah.
- **V885** — Saat berbalik di tempat, tubuh mengimbangi kaki yang terangkat secara bergantian.
- **V886** — Ketinggian ayunan kaki dan lebar ayunan lengan samping mengikuti kecepatan relatif terhadap panjang siklus.
- **V887** — Perpindahan horizontal kaki melambat di dekat lepas landas dan pendaratan. Titik tumpu pada rute tetap sama.
- **V888** — Bahu terangkat lebih jauh ketika lengan bebas melewati posisi horizontal.
- **V889** — Dada mengikuti pergeseran pinggul dengan sedikit jeda. Kepala mengimbangi kemiringan tubuh.
- **V890** — Lengan dan badan meneruskan momentum sesaat ketika langkah samping direm, lalu kembali tenang sebelum berhenti.
- **V891** — Saat berdiri tenang, bahu dan kedua siku mengikuti fase napas yang sedikit berbeda.
- **V892** — Peralihan gestur bebas memberi jeda antara badan, bahu dan kepala. Panduan AI v587 menjelaskan penggunaan otomatis dengan naskah lama.

## V873–V882 — Cinematic Animation 2.0, batch 41–50

- **V873** — Jarak jatuh hujan mengikuti perubahan kecepatan secara bertahap pada waktu naskah. Pergantian intensitas tidak lagi menggeser seluruh lintasan sebelumnya.
- **V874** — Hujan di balik kaca mengikuti arah angin dan waktu jatuh yang sama dengan hujan luar. Setiap tetes memiliki jalur tetap saat jumlah tetes berubah.
- **V875** — Jalan dan kaca menyimpan sisa air dengan laju pengeringan berbeda. Gerimis singkat tidak langsung menghapus efek hujan deras, dan lokasi baru memulai kondisi sendiri.
- **V876** — Tetesan kaca bergeser mengikuti angin dan menghilang bertahap saat kaca mengering.
- **V877** — Gedung jauh dan lampu di balik kaca kehilangan kontras saat hujan. Gedung dekat tetap lebih jelas.
- **V878** — Riak genangan melebar dan mereda sesuai kedalaman. Riak hujan berhenti lebih dahulu sementara lapisan basah masih terlihat.
- **V879** — Pantulan lampu jalan kota mendapat garis cahaya yang bergetar saat hujan dan meredup bersama aspal yang mengering.
- **V880** — Percikan ban mengikuti arah gerak aktual dan posisi tiap roda, dengan selang waktu antarroda.
- **V881** — Mesin menyimpan referensi lapisan kaca per jendela dan menghitung kelembapan kaca sekali per frame.
- **V882** — Mesin menghindari pembaruan warna genangan yang sama dan menunda pembuatan riak jalan sampai diperlukan. Pengujian mencakup putar mundur, perpindahan lokasi, mode ringan dan perubahan intensitas hujan. Panduan AI v586 disertakan di database.

## V863–V872 — Cinematic Animation 2.0, batch 31–40

- **V863** — Kamera sutradara memilih jarak dan ruang pandang sesuai maksud dialog. Posisi panggung dua tokoh yang diam menjaga komposisi saat bahu bergerak.
- **V864** — Percakapan yang cukup panjang dibuka dengan kedua tokoh terlihat sebelum kamera mendekati pembicara.
- **V865** — Kamera melebar selama berpindah wajah sesuai jarak antartokoh.
- **V866** — Waktu perpindahan mengikuti jarak. Perubahan ekspresi dalam naskah ikut menentukan kapan pendengar disorot.
- **V867** — Jeda hening menahan reaksi lawan bicara lalu kembali memperlihatkan pasangan.
- **V868** — Kebiasaan dan waktu gestur memakai ID karakter lengkap serta pembawaan.
- **V869** — Arah dan lama tatapan mengikuti pembawaan karakter.
- **V870** — Pembawaan memengaruhi irama, durasi dan kedipan ganda.
- **V871** — Penekanan gerak kepala dan bahu mengikuti gaya bicara tanpa mengubah waktu subtitle.
- **V872** — Pendengar pemalu melirik turun, tokoh ramah dapat tersenyum dan tokoh tegas menyipitkan mata. Panduan AI v585 dan database menjelaskan perilaku otomatis ini.

## V853–V862 — Cinematic Animation 2.0, batch 21–30

- **V853** — Pinus di hutan memiliki tajuk bertingkat, sisi teduh dan ujung cabang yang terang. Titik tumpu angin dipertahankan.
- **V854** — Batang pohon di tepi hutan mendapat tekstur kulit dan akar.
- **V855** — Rumput, batu kecil dan bunga mengikuti permukaan tanah di taman dan kebun. Hutan memakai warna semak sendiri.
- **V856** — Barisan pohon jauh bergerak lebih lambat daripada pohon dekat. Kabut memudarkan lapisan jauh.
- **V857** — Jalan kota mendapat deretan gedung jauh, antena dan jendela yang menyala saat gelap.
- **V858** — Berkas cahaya dan bercak di tanah mengikuti matahari, angin, kabut serta hujan. Mode pengurangan gerak menahan pergeseran bercak.
- **V859** — Cahaya sore dari jendela ruangan lebih terbaca dengan partikel kecil di dalam berkasnya.
- **V860** — Lampu aktif memiliki pancaran di sekitar sumber dan sorot ke lantai. Sebagian penggelapan malam dialihkan ke latar agar karakter lebih terbaca.
- **V861** — Pantulan lampu di jalan basah menyesuaikan posisi kamera. Sisa air berkurang seiring waktu di lokasi yang sama dan tidak terbawa ke lokasi lain.
- **V862** — Bayangan kontak tiap kaki memudar ketika kaki terangkat dan menguat saat menapak.

Panduan AI versi 584. Jalankan `node tests/stage.cjs` untuk memeriksa lapisan latar, cahaya, kontak kaki, cuaca dan pemutaran ulang.

## V843–V852 — Cinematic Animation 2.0, batch 11–20

- **V843** — Ayunan rambut mengikuti jarak tempuh langkah dan perubahan kecepatan saat berjalan dan berlari.
- **V844** — Ujung rambut panjang bergerak sedikit lebih lambat dan naik saat terayun keluar. Rambut bob tetap bertumpu di kepala.
- **V845** — Kain dan dasi mengikuti langkah. Jarak dari simpul sampai ujung dasi dijaga saat berayun.
- **V846** — Tas selempang dan ransel mengikuti fase kaki, termasuk saat beralih antara jalan dan lari.
- **V847** — Lengkung tali tas mempertahankan titik genggam dan kedua sambungannya. Ransel yang dijinjing mendapat titik genggam di pegangan atas.
- **V848** — Siku dan bahu mengimbangi turunnya pinggul saat membawa minuman satu tangan.
- **V849** — Ukuran dan beban objek di meja memengaruhi waktu angkat dan tarikan tangan tanpa menggeser waktu kontak.
- **V850** — Jari saat meraih menutup dan membuka bertahap. Ujung gerak tetap mengikuti waktu genggaman.
- **V851** — Penerima barang berat menggenggam lebih awal dan pemberi menahan lebih lama. Kepemilikan tetap berpindah sekali.
- **V852** — Permukaan minuman merespons langkah, perubahan kecepatan dan serah terima berdasarkan waktu adegan. Saat minum tampak depan, siku tetap dekat badan ketika gelas diturunkan.

Panduan AI versi 583. Jalankan `node tests/secondary.cjs` untuk memeriksa genggaman, gerak aksesori, beban, perpindahan barang, riak minuman dan jeda beku.

## V834–V842 — Cinematic Animation 2.0, batch 2–10

- **V834** — Pijakan dihitung ulang setelah penggabungan pose diam, berdiri, melambai dan menunjuk tanpa properti. Gerakan berpindah, interaksi dan tumpuan khusus mempertahankan perhitungan masing-masing.
- **V835** — Posisi pinggul mengimbangi kemiringan badan dan jangkauan lengan pada pose berdiri bebas. Gerak bahu saat melangkah tetap terlihat saat emosi diterapkan.
- **V836** — Tinggi pinggul dibatasi menurut jangkauan kedua kaki. Siku menekuk selama ayunan sebelum tangan terulur.
- **V837** — Sebelum melambai atau menunjuk bebas, badan merendah dan bahu sedikit ditarik ke belakang. Persiapan mengecil untuk aksi singkat.
- **V838** — Mata melirik lebih dahulu ke arah gestur bebas. Sasaran dan arahan tatapan eksplisit tetap diprioritaskan.
- **V839** — Saat hening, bibir dan pupil bereaksi terhadap kecemasan. Pipi dan senyum mengikuti rasa lega.
- **V840** — Alis dan kelopak mata dapat bereaksi sedikit berbeda di kedua sisi wajah. Arah perbedaannya konsisten per karakter.
- **V841** — Mata mendahului alis dan mulut ketika terkejut. Ekspresi sedih dan lelah berubah lebih lambat.
- **V842** — Napas saat diam mengikuti emosi. Kecepatan dan kedalamannya berubah bertahap, termasuk saat aksi dipecah di tengah transisi.

Panduan AI versi 582. Jalankan `node tests/acting.cjs` untuk memeriksa pijakan, jangkauan kaki, urutan tatapan, transisi ekspresi dan kesinambungan napas.

## V833 — Bobot tubuh, Cinematic Animation 2.0 tahap 1, batch 1

- Jalan dan lari tampak depan serta samping memakai kurva yang sama saat kaki menerima beban. Pinggul turun setelah kontak, lalu naik kembali sebelum kaki lepas.
- Besar tekukan mengikuti kecepatan langkah. Bawaan memperpanjang pemulihan dan bahu menyusul pinggul dengan jeda singkat.
- Panduan AI versi 581. Uji dengan `node tests/locomotion.cjs` untuk memeriksa simetri, beban, fase melayang dan pemutaran ulang.

## V826–V832 — Sinkronisasi dialog, batch 51–57

- **V826** — Ucapan seperti “jangan khawatir” dikenali sebagai dukungan. Penanda tebal tidak lagi menutupi tanda baca saat menentukan intonasi.
- **V827** — Durasi dan jeda gerak mulut dalam dialog sutradara memperhitungkan panjang bunyi, termasuk pelafalan nominal dan singkatan.
- **V828** — Subtitle Shorts memisahkan penggalan setelah elipsis pada frasa dua kata atau lebih. Awal halaman mengikuti bunyi pertama dalam dialog satu pembicara.
- **V829** — Halaman memperoleh waktu baca berdasarkan tempo tayang. Jeda beku dikecualikan agar beberapa halaman tidak bertumpuk pada satu frame.
- **V830** — Pendengar dapat bereaksi beberapa kali pada satu baris. Reaksi sebelumnya mereda saat respons berikutnya mulai.
- **V831** — Kamera sutradara mengikuti bagian utama dialog multiklausa untuk menentukan jenis dan waktu perpindahan sorotan.
- **V832** — Senyum atau respons terhadap permintaan maaf dapat berlanjut sebentar saat pendengar memasuki adegan hening.

Panduan AI versi 580. Sinkronisasi otomatis memakai perkiraan bunyi untuk dialog sutradara tanpa rekaman suara atau gestur manual. Jika pemetaan kata tidak cocok, pembagian proporsional tetap berlaku. Tes ada di `tests/direction.cjs`.

## V816–V825 — Penyutradaraan dialog dan produksi, batch 41–50

- **V816** — Sutradara mengenali pertanyaan biasa, permintaan maaf, dukungan, keraguan, konflik dan pengungkapan dari kata dan tanda baca.
- **V817** — Waktu penekanan dialog dan respons pendengar mengikuti bagian kalimat, jeda dan penekanan kata.
- **V818** — Kamera sutradara menampilkan pembicara dan lawan bicara sebelum beralih ke reaksi pendengar sesuai konteks.
- **V819** — Postur dan bahu pembicara merespons penekanan ucapan.
- **V820** — Mata dan mulut pendengar berekspresi netral merespons setelah mendengar bagian penting dialog.
- **V821** — Dalam percakapan kelompok, waktu respons tokoh lain dibedakan menurut jarak.
- **V822** — Tokoh yang menjawab mengingat siapa yang tadi menyapanya. Arahan eksplisit tetap diutamakan.
- **V823** — Tatapan bertahan sebentar saat dialog berlanjut ke jeda hening di latar yang sama.
- **V824** — Hasil analisis teks disimpan per adegan untuk mengurangi kerja berulang saat pemutaran.
- **V825** — Batas segmen ekspor mengikuti durasi tayang setelah tempo dan jeda beku. Perekaman melewati lapisan tersembunyi.

Panduan AI versi 579. Jalankan `node tests/direction.cjs` untuk menguji dialog, putar balik, percakapan kelompok dan batas ekspor.

## V806–V815 — Cahaya, lingkungan dan kamera, batch 31–40

- **V806** — Warna langit mengatur arah cahaya dan panjang bayangan luar ruangan. Hujan dan kabut mengurangi kontrasnya.
- **V807** — Bayangan tubuh memiliki tepi kedua yang lebih lebar untuk kepala dan ketika kaki lepas dari tanah.
- **V808** — Penggelapan malam dibagi antara latar dan lapisan depan agar wajah lebih terbaca. Siluet penuh tetap dipertahankan.
- **V809** — Lampu aktif membentuk pantulan cahaya lembut di lantai sesuai posisi dan kekuatannya.
- **V810** — Cahaya siang dari jendela membentuk berkas dan petak lantai dengan celah untuk bingkai jendela.
- **V811** — Dua lapis perbukitan bergeser dengan kecepatan berbeda di taman, kebun dan hutan.
- **V812** — Hujan memakai tiga variasi kecepatan, panjang dan lebar tetes. Semua lapisan mengikuti pelindung hujan.
- **V813** — Riak pada jalan basah mengikuti intensitas hujan, cahaya dan area terlindung.
- **V814** — Kamera sutradara menyisakan ruang sesuai arah perpindahan dan menguranginya saat tokoh berhenti.
- **V815** — Kamera potret sutradara mendekat menjelang perubahan ekspresi lalu kembali perlahan dalam batas aman. Panduan AI v578 disertakan dalam Database Aset.

## V796–V805 — Akting dan detail saat kamera dekat, batch 21–30

- **V796** — Reaksi tubuh saat kaget, tegang, lega dan sedih mengikuti waktu ekspresi, intensitas dan pembawaan karakter.
- **V797** — Pendengar netral atau tenang merespons emosi pembicara lewat perubahan mata, alis dan sudut bibir setelah jeda singkat.
- **V798** — Tatapan saat diam beralih, bertahan lalu kembali. Waktunya berbeda untuk setiap ID. Arahan lirikan dan target tetap diprioritaskan.
- **V799** — Tekanan emosi mengubah ukuran pupil dan bukaan kelopak. Mata merapat sebentar saat menghela napas lega.
- **V800** — Bibir menegang dan bergetar saat menahan sedih. Mulut pembicara dan kontak minum tetap mengikuti pengatur khusus.
- **V801** — Air mata mengalir bergantian di pipi saat menangis atau sedih kuat. Setiap tetes mengikuti proyeksi matanya.
- **V802** — Ujung poni dan kuncir menyusul gerakan kepala. Enam bagian kepang tersambung dari ikatan rambut dengan panjang tetap.
- **V803** — Lipatan terang dan gelap di bahu dan pinggang mengikuti lengan, tekukan badan dan gerak kain.
- **V804** — Pantulan pada pupil mengikuti arah cahaya dan layar HP dalam koordinat kepala.
- **V805** — Bayangan dagu pada kerah mengikuti pose dan cahaya. Panduan AI v577 disertakan dalam Database Aset tanpa perubahan format naskah.

## V786–V795 — Gestur dan interaksi, batch 11–20

- **V786** — Pergantian pose istirahat mengikuti waktu cerita, karakter dan pembawaannya. ID dengan huruf depan sama tetap memiliki variasi sendiri.
- **V787** — Ayunan lambaian melambat di ujung gerakan, dengan pergelangan yang menyusul lengan. Jangkauan dipendekkan ketika kedua tokoh berdekatan.
- **V788** — Saat menunjuk, jangkauan mengikuti garis sasaran dan lengan bebas mengimbangi gerakan.
- **V789** — Tokoh diam yang disapa langsung dapat membalas lambaian setelah jeda sesuai jarak dan pembawaan. Respons pasif, percakapan dan benda di tangan mendapat prioritas.
- **V790** — Pergeseran pinggul saat melambai dan menunjuk memakai titik tumpu kaki semula.
- **V791** — Benda terangkat sebelum ditarik dari meja. Bahu menyerap gerakan saat meletakkan barang.
- **V792** — Tangan mengikuti lengkung yang berbeda saat mengangkat dan menurunkan minuman. Kepala dan bahu bereaksi saat menelan.
- **V793** — Titik serah terima dihitung dari jangkauan kedua lengan. Benda turun sedikit mengikuti beban ketika digenggam bersama.
- **V794** — Salaman menggunakan satu waktu kontak, dengan ayunan mereda setelah kedua tangan bertemu.
- **V795** — Tekanan pelukan muncul bergantian setelah kedua karakter siap. Panduan AI v576 tersedia dalam Database Aset.

## V776–V785 — Gerak jalan dan lari, batch 1–10

- **V776** — Peralihan beban pinggul mengikuti tumpuan kaki kiri dan kanan pada tampak depan.
- **V777** — Posisi lutut depan dihitung dari proyeksi panjang paha dan tulang kering ke titik pergelangan kaki.
- **V778** — Batas kemiringan ujung sepatu dan tumit mengikuti jarak kaki dari lantai saat diayun.
- **V779** — Bahu dan panggul berputar berlawanan saat lengan bebas mengayun.
- **V780** — Siku menyusul ayunan bahu. Pada lari tampak depan, lengan bawah menekuk ke dalam.
- **V781** — Fase melayang saat berlari memakai kurva parabola dengan durasi berdasarkan ritme langkah.
- **V782** — Pinggul merendah sesaat setelah pendaratan. Tinggi dasar lari samping dinaikkan agar kaki tumpuan lebih tegak.
- **V783** — Kaki mendorong tubuh naik menjelang akhir tumpuan.
- **V784** — Kemiringan badan pada tampak samping mengikuti perubahan kecepatan di jalur.
- **V785** — Kepala kembali stabil secara bertahap setelah perubahan kecepatan. Panduan AI v575 dan Database Aset menjelaskan gerak otomatis tanpa perubahan format naskah.

## V761–V775 — Karakter, gerak, latar dan ekspor

- **V761–V763** — Detail telinga, hidung dan bibir, serat poni yang mengikuti putaran kepala, lipatan pakaian sesuai pose serta detail kerah, saku dan sepatu.
- **V764–V766** — Jari menyesuaikan ukuran wadah minuman. Posisi siku dan telapak saat menjangkau meja serta percepatan saat mengangkat dan menaruh benda diperhalus.
- **V767–V769** — Pejalan kaki, kendaraan, burung dan kupu-kupu sesuai lokasi. Aktivitas latar tambahan dinonaktifkan dalam mode ringan atau gerakan terbatas. Layar televisi mengikuti aksi nyala dan mati. Jam di mode ringan mengikuti waktu proyek.
- **V770–V772** — Gerak menelan saat gugup, bahu turun, tarikan napas menjelang dialog dan perubahan senyum secara bertahap.
- **V773–V775** — Ekspor melewati salinan karakter tersembunyi dan menyesuaikan alokasi bitrate dengan hujan, angin dan jumlah karakter. Panduan AI v574 disertakan dalam Database Aset.

## V737–V760 — Pencahayaan, kedalaman dan kamera

- **V737–V739** — Cahaya tepi mengikuti arah lampu atau cahaya lingkungan. Pantulan HP mewarnai bagian bawah wajah. Pencahayaan malam di luar ruangan menjaga wajah tetap terbaca.
- **V740–V742** — Bayangan kepala, badan dan anggota gerak mengikuti pose dengan proyeksi sederhana ke lantai. Bayangan sore lebih panjang. Bayangan benda menyesuaikan intensitas cahaya.
- **V743–V745** — Lapisan udara di belakang objek dekat, pergeseran latar jauh sesuai zoom, dedaunan di tepi taman dan pagar pendek di jalan kota.
- **V746–V748** — Serat kayu dan lipatan pada permukaan furnitur yang sesuai, kilau kaca dan logam, serta pantulan cahaya pada keramik.
- **V749–V751** — Gerakan daun, tirai kamar, debu di jendela dan uap minuman mengikuti waktu proyek. Lampu kendaraan di balik jendela mengikuti waktu siang dan malam.
- **V752–V754** — Tetesan kaca, cipratan langkah, pantulan lampu di jalan basah, area bahu basah dan kabut berlapis.
- **V755–V757** — Kamera sutradara memberi ruang sesuai kecepatan jalan dan lari. Potret menyesuaikan intensitas emosi. Bahu di tepi gambar mengikuti kostum dan proporsi lawan bicara.
- **V758–V760** — Warna adegan mengikuti emosi tokoh fokus. Cahaya lampu dibatasi empat sumber. Mode ringan menonaktifkan efek tambahan yang berat. Panduan AI v573 dan Database Aset menjelaskan penggunaan efek otomatis tanpa token baru.

Uji dengan `node tests/cinematic.cjs` memakai Playwright dan Chromium. Tetapkan `CHROMIUM_PATH` bila memakai Chromium sistem.

## V713–V736 — Gerak karakter natural

- **V713–V715** — Bahu dan pinggang mengimbangi lengan saat melambai, mengangkat tangan atau menunjuk. Tekukan siku bebas dibatasi bertahap agar tidak melipat berlebihan.
- **V716–V718** — Jari mengikuti perubahan tekanan ibu jari di HP. Ketukan keyboard menyesuaikan ukuran tangan dan bergantian antardigit.
- **V719–V721** — Ujung sepatu berayun sesuai jarak kaki dari lantai saat jalan dan lari tampak samping di jalur datar. Kaki yang menapak tetap mengikuti permukaan.
- **V722–V724** — Gerakan alis dan kelopak saat menoleh, variasi kedipan untuk ID bernomor dan persiapan bentuk bibir sebelum perubahan bunyi dalam dialog naskah.
- **V725–V727** — Posisi bibir untuk minum mengikuti sudut wajah yang digambar. Kemiringan gelas menyesuaikan jangkauan tangan. Tumpuan tangan di kursi atau meja mengikuti proporsi karakter.
- **V728–V730** — Tatapan sosial mengikuti pasangan atau benda yang diserahkan. Respons penerima mengikuti pembawaan. Bahu dan kepala merespons sentuhan saat bersalaman dan memeluk.
- **V731–V733** — Momentum rambut bob dan ikal, ayunan kerudung sesuai model, gerak ransel dan tas selempang mengikuti langkah. Detail bagian bawah baju mengikuti kostum adegan.
- **V734–V736** — Transisi dari lengan terangkat ke diam atau berdiri mengikuti pembawaan. Panduan AI v572 juga disertakan di Database Aset. Pengujian tambahan ada di `tests/natural.cjs`.

## V689–V712 — Detail dan variasi karakter

- **V689–V691** — Mata, alis, hidung, lebar bibir, rahang, rona pipi dan tanda wajah mengikuti sudut pandang dan ekspresi. Warna kulit memiliki delapan pilihan tambahan.
- **V692–V694** — 26 pilihan rambut termasuk botak, belah tengah, two block, kepang, sanggul dan afro. Model kerudung standar, pashmina, segi empat dan instan mengikuti gerak kepala dan kain.
- **V695–V697** — Badan atletis, kekar dan remaja, pilihan postur, serta ukuran tangan dan kaki sesuai proporsi. Panjang tulang dasar dipertahankan untuk kontak dengan objek.
- **V698–V700** — 14 model busana dengan empat palet. Gunakan `4 | kafe | siang | A:senang:diam:depan:busana_denim_laut | statis`. Kostum naskah berlaku satu adegan dan menyembunyikan seragam profesi sementara. Ulangi token untuk adegan berikutnya atau pilih busana di editor sebagai bawaan.
- **V701–V703** — Jam, gelang, anting, kalung, cincin, headset, earphone, tas, ransel, helm dan bandana. Editor mendeteksi pilihan aksesori yang bertabrakan.
- **V704–V706** — 16 pembawaan dan kebiasaan yang bisa diganti. Gerakan tangan spontan mengutamakan waktu senggang. Pilih kebiasaan tanpa untuk menonaktifkannya.
- **V707–V709** — 40 karakter dan 25 profesi. ID baru P1–P9, Q1–Q9 dan R1–R7 mempertahankan slot huruf tunggal. ID buatan sendiri dapat berupa huruf diikuti satu angka 1–9.
- **V710–V712** — Pratinjau depan, tiga perempat dan samping serta peringatan kemiripan siluet di Karakter → Ubah nama & penampilan. Panduan AI v571 dan Database Aset menyertakan katalog dan aturan pemilihan pemeran. Unduh ulang setelah menyunting tokoh.

## V677–V688 — Angin dan respons karakter

- **V677–V679** — Di kolom suasana pilih satu tingkat angin dari `angin_sepoi`, `angin_sedang`, `angin_kencang` dan `badai`. Tag lama `angin` setara dengan `angin_sedang`. Badai juga membawa hujan dan kilat.
- **V680–V682** — Poni, ikal, rambut panjang, bob dan kuncir mengikuti angin dengan kelenturan berbeda. Pangkal rambut tetap mengikuti kepala saat menoleh.
- **V683–V685** — `angin_kiri` dan `angin_kanan` menentukan arah tujuan di layar. Tambahkan `hembusan_angin` untuk dorongan sesaat atau `angin_mereda` untuk melemah hingga tenang.
- **V686–V688** — Hijab, ujung pakaian, dasi, pepohonan, partikel dan kemiringan hujan mengikuti arah angin. Perubahan arah pada latar yang sama melambat sebelum berbalik. Gerakan memakai waktu aksi sehingga ikut berhenti saat freeze.

Contoh suasana `mendung,angin_kencang,angin_kiri,hembusan_angin`. Lihat **Contoh & edit scene → Angin · Sebelum Hujan** atau Panduan AI V570 dalam Database Aset.

## V676 — Rambut saat kepala menoleh

- Poni, ikal dan pantulan mengikuti sudut akhir kepala. Rambut bob dan kuncir bergerak ke belakang kepala saat karakter menoleh. Ayunan tambahan hanya memengaruhi bagian rambut yang bebas.
- Uji sembilan gaya rambut dari depan dan samping dengan pemutaran maju dan mundur. Naskah lama tetap berlaku.

## V658–V675 — Dynamic Pacing

- **V658–V660** — Tambahkan `@tempo: normal`, `lambat` (0,75×), `cepat` (1,5×) atau angka dari 0,25× sampai 3×. Durasi kolom pertama tetap menyatakan waktu aksi dasar. Editor menampilkan durasi hasil.
- **V661–V663** — Gunakan `@slowmo: 0.5x` untuk memperpanjang aksi dua kali. Semua gerak panggung, kamera, ekspresi, latar dan properti menggunakan waktu aksi yang sama.
- **V664–V666** — `@ramp: 1x>0.4x>1.6x` membaurkan kecepatan di antara dua hingga delapan titik dengan interval waktu yang sama. Pencarian waktu dan ekspor memakai kurva yang sama.
- **V667–V669** — `@freeze: 0.5` menambah jeda gambar setengah detik di tengah pemutaran scene. Gunakan maksimal satu jeda per baris, hingga lima detik. Audio tetap berjalan.
- **V670–V672** — `@tempo: otomatis` menyesuaikan irama menurut gerakan, ekspresi dan narasi. Naskah tanpa arahan tempo juga bisa mendapat variasi otomatis tanpa mengubah panjang scene. Pengurangan gerak mematikan variasi otomatis.
- **V673–V675** — Subtitle, kamera, penanda kualitas dan SFX mengikuti pemetaan waktu video. Audio unggahan berjalan dengan kecepatan asli. Untuk hasil terbaik hindari freeze di tengah ucapan bersuara. Panduan AI V569 dan Database Aset memuat aturan serta contoh Kejar Bus Terakhir.

Coba di **Contoh & edit scene → Dynamic Pacing · Kejar Bus**. Letakkan arahan setelah narasi dan SFX, sebelum `@isi` dan `@tema`. Pilih satu dari `@tempo`, `@slowmo` dan `@ramp`. Tambahkan `@freeze` di kolom tersendiri bila perlu.

## V640–V657 — Gerak tubuh, respons dan kesinambungan adegan

- **V640–V642** — Tumpuan saat berdiri berpindah dengan jeda di tiap kaki. Bahu mengikuti jangkauan tangan. Kedua kaki menapak bergantian sebelum pinggul dan lutut selesai menyesuaikan diri saat duduk.
- **V643–V645** — Mata mengawali arah pandang. Durasi kedipan, senyum dan perpindahan alis mengikuti emosi. Pendengar dapat membalas senyum tipis.
- **V646–V648** — Sesuaikan arah tatapan dengan tinggi lawan bicara dan bedakan waktu reaksi tiap tokoh. Tokoh diam dapat merespons orang yang mendekat. Akhiri dialog dengan … atau — untuk menandai ucapan yang terpotong saat berganti pembicara.
- **V649–V651** — Perhalus bayangan saat karakter terangkat, kontak benda di meja, pantulan meja kaca serta lantai tertentu, dan gerak lapisan di balik jendela. Tambahkan serat pada meja.
- **V652–V654** — Gerakkan kursi sedikit bersama pinggul. Redam gelombang cairan setelah tegukan dan kurangi uap minuman seiring waktu. Tampilkan respons layar di titik sentuhan jari.
- **V655–V657** — Kamera sutradara mengikuti penekanan pada pengungkapan dan memberi jeda pada jawaban pendek yang ditandai. Posisi subtitle memperhitungkan pembicara. Cek kualitas menandai lompatan posisi karakter dan benda di meja pada latar yang sama tanpa cut. Panduan AI V568 juga tersedia di Database Aset.

## V622–V639 — Interaksi, dialog dan pemeriksaan video

- **V622–V624** — Beri ruang saat tokoh membungkuk, menunjuk, memakai HP dan menjangkau meja. Tokoh yang bebas dapat bergeser jika tempatnya cukup.
- **V625–V627** — Sesuaikan tinggi pinggul dengan pijakan kaki, pindahkan berat tubuh di belokan dan redam ayunan lengan jelang berhenti. Tambah jarak aman saat berpapasan dan melewati perabot.
- **V628–V630** — Tekuk jari bertahap sesuai bentuk benda. Haluskan sudut HP dan gerak mengambil atau menaruh benda. Tangan pemberi menunggu genggaman penerima sebelum mundur.
- **V631–V633** — Tambah tarikan napas untuk frasa panjang, gerakan menelan saat ragu, tatapan yang beralih dan ekspresi menahan marah. Redakan sisa ketegangan saat berganti adegan.
- **V634–V636** — Kamera sutradara memeriksa arah lawan bicara, memvariasikan jarak potret dan menampilkan bahu di tepi jika ada ruang. Tempo mengikuti petunjuk dalam narasi dan ekspresi.
- **V637–V639** — Di Ekspor video, pilih Cek kualitas untuk memeriksa naskah tanpa merender. Ketuk catatan untuk meninjau waktunya. Pemeriksaan sampel juga berjalan otomatis sebelum ekspor dan mencakup ruang tubuh, posisi benda, genggaman, wajah, bingkai dan waktu subtitle. Catatan tidak menghentikan ekspor. Posisi subtitle dan bingkai dialog disesuaikan otomatis. Panduan AI V567 dan panduan dalam Database Aset diperbarui tanpa mengubah format naskah.

## V604–V621 — Detail karakter, suasana ruang dan kamera

- **V604–V606** — Perhalus sambungan leher dan bahu saat kepala menoleh. Arah tekukan memengaruhi kontur siku dan lipatan lutut. Lengkung jari menyesuaikan genggaman tanpa memindahkan titik kontak benda.
- **V607–V609** — Tambahkan gerak lanjutan pada rambut dan hijab saat membungkuk, menoleh dan berbicara. Batasi gerak poni saat tampak samping. Lipatan baju mengikuti lengan, kemiringan badan dan posisi duduk.
- **V610–V612** — Warnai tepi karakter menurut sumber cahaya ruang. Arah kepala menggeser bayangan wajah. Pantulan biru pada kulit dan baju berkurang saat HP diturunkan.
- **V613–V615** — Tambahkan uap pada kopi dan teh di meja, titik cahaya dan embun di jendela, serta siluet kendaraan dan pejalan kaki di luar kafe dan kantor. Tirai kamar merespons angin dan kipas. Mode ringan dan pengurangan gerak mematikan efek tambahan ini.
- **V616–V618** — Bedakan pergeseran vertikal lapisan jendela dan pergeseran tepi depan ruang. Sesuaikan perspektif sisi belakang meja, bayangan duduk, dan transisi fokus wajah serta benda.
- **V619–V621** — Haluskan kemunculan garis tipis dan transisi warna. Periksa ruang wajah, gestur dan objek penting ketika menempatkan judul dan subtitle, termasuk pada kamera sutradara. Terapkan penghematan kanvas cahaya mulai 720p dan kurangi keyframe berulang pada MP4 bertahap 1080p berbitrate rendah. Batas memori dan pemulihan otomatis tetap berlaku.

Panduan AI V566 dan Database Aset V1 disinkronkan. Semua penyesuaian visual memakai sintaks yang sudah ada. Contoh singkat untuk melihat detail ruang dan karakter berikut dapat ditempel ke editor.

```text
4 | kafe | malam,gerimis,lampu_hangat | E:tenang:menoleh, B:curiga:diam:bicara:ke_E | sutradara:B:halus | meja_makan:tengah:sedang, kopi_besar:kanan:kecil:meja | Kok belum pulang? | @tema: Pesan Terakhir
4 | kafe | malam,gerimis,lampu_hangat | E:gugup:membaca_hp, B:heran:diam | dekati_objek:E.hp:halus | meja_makan:tengah:sedang, kopi_besar:kanan:kecil:meja | | sfx:notifikasi@0.6:25 | @isi: E.hp=Tunggu sebentar
```

## V586–V603 — Pembawaan, dialog, interaksi dan ekspor

- **V586–V588** — Bahu dan dada mengikuti gerak bicara, lambaian dan pemakaian benda. Sudut buku dan HP berubah bersama titik genggaman. Siku ikut mereda setelah gestur.
- **V589–V591** — Tambahkan Percaya diri, Santai dan Temperamental di menu Pembawaan. Delapan profil mengatur postur dan gerak lengan. Variasi mengikuti waktu naskah sehingga pemutaran ulang konsisten.
- **V592–V594** — Untuk dialog tanpa sulih suara, perkirakan pelafalan angka, nominal rupiah, persentase dan singkatan umum untuk gerak mulut. Pertahankan teks asli di layar. Tambahkan reaksi kecil saat menahan tawa dan salah tingkah.
- **V595–V597** — Sesuaikan posisi duduk dengan sandaran atau meja, pindahkan beban saat menjangkau benda dan pertahankan genggaman pada pergantian kamera. Minuman di meja yang sama merespons ketika benda lain diletakkan.
- **V598–V600** — Kamera sutradara mengikuti konflik dan pengungkapan pada percakapan sederhana. Pertanyaan tanpa pembicara di layar diikuti reaksi tokoh. Untuk jawaban singkat, tandai seluruh kalimat dengan `**` agar subtitle dan mulut memberi jeda. Contoh baru Diskon Karyawan dan penutup baru Tujuh Belas Ribu Doang.
- **V601–V603** — MP4 bertahap membagi bitrate menurut gerakan, detail dan sisa ruang setelah audio. Batasi penajaman kontur dan sesuaikan keyframe untuk potongan jawaban. Dua gradasi cahaya digambar langsung di 1080p agar tidak perlu dua kanvas tambahan sebesar gambar penuh. Pertahankan batas memori dan penurunan resolusi otomatis jika diperlukan.

Panduan AI V565 dan Database Aset V1 memuat pembawaan baru, contoh, dan aturan sutradara V603. Pengaturan lama tetap berlaku. Fitur pelafalan mengatur gerak mulut tanpa menghasilkan audio.

## V568–V585 — Akting, teks objek, kamera, dan ekspor

- **V568–V570** — Seimbangkan tubuh di atas kaki saat diam dan berbicara. Pinggul bergerak ke belakang saat membungkuk. Haluskan perpindahan antara membungkuk dan berdiri.
- **V571–V573** — Mata mendahului kepala ketika menoleh. Atur tempo perubahan mata, alis, dan pipi. Tambahkan ekspresi singkat untuk gugup, malu, kesal, dan kombinasi `gugup+nakal`.
- **V574–V576** — Sesuaikan reaksi pendengar dengan isi ucapan, arahkan gestur ke frasa yang ditandai `**`, dan beri jeda saat pembicara berganti. Pertahankan waktu gestur manual dan rekaman suara.
- **V577–V579** — Tambahkan kolom Teks objek di kartu scene dan opsi `@isi:` pada naskah. Tampilkan pesan HP, nominal transfer, tulisan buku, dan catatan kertas. Perbarui episode Tujuh Belas Ribu Doang.
- **V580–V582** — Sisakan ruang untuk kepala saat menjangkau meja. Kamera sutradara mengikuti perubahan ekspresi pendengar. Shot makro memprioritaskan bagian objek yang bertulisan dan dapat menyembunyikan tokoh pasif yang menutupinya pada potongan langsung.
- **V583–V585** — Selaraskan keyframe MP4 dengan pergantian shot dan latar. Pertegas kontur pada MP4 bertahap dengan dua baris piksel sementara dan sesuaikan bitrate dengan sisa anggaran memori. Sinkronkan Panduan AI V564 dan Database Aset V1.

Tambahkan satu `@isi:` per baris, sesudah SFX bila ada dan sebelum `@tema:`. Contoh berikut menampilkan pesan saat efek notifikasi berbunyi.

```text
3 | kafe | siang | A:tenang:membaca_hp | dekati_objek:A.hp:cut | | Ada pesan baru. | sfx:notifikasi@0.4:27 | @isi: A.hp=Gue di depan | @tema: Siapa yang Nunggu?
```

## V567 — Tujuh Belas Ribu Doang dan gerakan melepas benda

- Tambahkan episode 75,3 detik di Contoh & edit scene → Cerita siap putar. Dua teman berselisih soal kopi lewat 26 scene dengan judul pembuka, dialog teks, gestur, dan efek suara.
- Saat benda sudah menapak di meja, jari membuka, pergelangan terangkat, lalu kedua lengan kembali rileks. Sesuaikan posisi siku dengan sisi meja dan pudarkan lapisan tangan depan setelah benda lepas.
- Tambahkan bayangan pergelangan di permukaan meja yang memudar saat tangan menjauh.
- Hitung frame ekspor MP4 sesuai waktu akhir dalam mikrodetik agar penjumlahan durasi desimal tidak menambahkan frame berdurasi nol.
- Perbarui Panduan AI V546 dan salinannya di Database Aset V1 dengan contoh episode, arahan judul yang sama di `@tema:`, serta panduan durasi meletakkan benda. Naskah lama tetap bisa dipakai tanpa judul.

## V566 — Tema pembuka

- Tampilkan teks tema di awal scene dari kolom `@tema:` atau kolom Tema pembuka di kartu scene. Teks ikut pada preview, pencarian timeline, dan ekspor video.
- Tambahkan rumus membuat judul, contoh naskah, dan aturan penempatan di Panduan AI V545.

## V563–V565 — Kontinuitas saat kamera mendekat dan menjauh

- Sinkronkan Panduan AI V544 dan Database Aset V1 dengan geometri struktur depan dan cakupan titik kontak meja.
- Tambahkan contoh naskah kantor yang menyorot HP di meja, mengikuti gerak ambil dan taruh, lalu kembali ke shot lebar.
- Akhiri framing kontak setelah tangan lepas agar close-up kembali ke properti yang sudah diam di meja.

## V560–V562 — Benda, tangan, dan bidang kontak

- Bingkai tatakan dari geometri yang dipakai untuk menggambarnya. Saat properti diangkat atau ditaruh, kamera menyisakan ruang untuk tangan dan bagian meja tempat properti berpijak.
- Redupkan sedikit struktur depan di area yang memang menutupi aksi dalam bingkai. Posisi struktur tetap mengikuti ruangan.

## V557–V559 — Potongan furnitur di tepi close-up

- Sesuaikan crop saat hanya potongan tipis kusen, rak, konter, atau kaki kursi yang tersisa di tepi frame.
- Satukan permukaan kopi dan kilau gelas dengan dekor cangkir bawaan. Detail ikut disembunyikan ketika tempat cangkir dipakai properti naskah.

## V554–V556 — Struktur ruangan tetap di tempat

- Kunci kusen dan ujung rak pada titik yang sama di ruangan saat kamera mendekat, bergeser, atau kembali ke shot lebar.
- Pakai batas bentuk yang sama saat menggambar struktur dan menghitung area yang bisa menutupi subjek.

## V551–V553 — Kontinuitas dekor saat kamera berganti

- Dokumentasikan dekor otomatis, tatakan yang tetap di meja, dan bayangan perlengkapan di Panduan AI V532 dan Database Aset V1.
- Tambahkan contoh naskah yang mempertahankan meja dan properti di beberapa sudut kamera saat cangkir diambil dan ditaruh kembali.
- Batasi bayangan baki pada permukaan meja agar pergantian cahaya tidak menggeser bayangan furnitur di lantai.
- Gambar tatakan di dalam batas permukaan meja agar tampil di pratinjau SVG dan ekspor MP4.

## V548–V550 — Bayangan kontak perlengkapan bawaan

- Tambahkan bayangan di bawah tatakan, baki, serbet, dan toples di kafe serta baki arsip di kantor.
- Sesuaikan arah bayangan dengan cahaya lampu dan jendela. Pertahankan bayangan kontak di atas bidang penopangnya pada shot lebar atau dekat.

## V545–V547 — Tatakan dan bibir baki

- Gambar badan tatakan di bawah cangkir dan bibir dekat di depannya. Tatakan tetap di posisi istirahat ketika cangkir diangkat atau ditaruh kembali.
- Perjelas urutan piring, cangkir, serbet, dan toples di konter kafe serta kertas di baki kantor.

## V542–V544 — Dekor meja per benda

- Pertahankan dekor bawaan di area yang kosong. Sembunyikan piring, gelas, cangkir, atau serbet yang bertabrakan dengan posisi istirahat properti naskah.
- Pertahankan ruang untuk properti selama properti diangkat agar dekor tidak muncul mendadak di bawah tangan.

## V539–V541 — Close-up buka dan tutup

- Tambahkan sasaran kamera untuk laci meja belajar dan rak lemari besi, termasuk ruang yang dibutuhkan saat bagian depan bergerak.
- Catat isi penyimpanan di Database Aset dan sinkronkan Panduan AI V520.

## V536–V538 — Cahaya di dalam penyimpanan

- Redam cahaya di balik pintu atau muka laci ketika baru terbuka, lalu terang secara bertahap.
- Gunakan sumber cahaya ruangan untuk bayangan kusen lemari dan sorotan pada tepi bukaan laci.

## V533–V535 — Isi penyimpanan

- Isi laci meja dengan map dan alat tulis. Isi lemari besi dengan map tegak serta tumpukan dokumen.
- Tambahkan serbet dan toples pada konter kafe. Gambar isi laci mengikuti bukaan dan ikut maju saat laci ditarik.

## V530–V532 — Kedalaman laci dan lemari

- Gambar sisi, dasar, dan rel laci dari posisi bukaan yang sama dengan gagang.
- Perjelas dinding belakang, dasar, dan ketebalan rak lemari.

## V527–V529 — Cahaya bahan dari siang ke malam

- Pakai sumber cahaya ruangan yang sama saat kamera berubah. Bedakan respons tepi kayu, logam, kaca, dan keramik.
- Pertahankan serat muka meja dan laci di bidangnya saat laci bergerak.
- Sinkronkan Panduan AI V508 dan Database Aset V1.

## V524–V526 — Detail bertahap saat zoom

- Pertahankan garis utama pada gambar lebar. Munculkan serat dan aksen tipis bertahap sesuai ukuran di gambar.
- Gunakan ambang ukuran yang sama di preview dan render video.

## V521–V523 — Area kerja kantor dan servis kafe

- Tata perangkat kerja dan arsip di kantor, serta mesin kopi, cangkir, dan tatakan di kafe.
- Tambahkan detil pengunci pada kusen. Gambar perlengkapan bersama meja atau konter yang menopangnya.

## V518–V520 — Sambungan dan material benda

- Gambar bibir baki, glasir cangkir, sambungan meja, gagang laci, panel lemari, dan kusen jendela dengan tepi yang sesuai bahan.
- Tempelkan gambar muka laci pada bagian yang bergerak saat laci dibuka.

## V515–V517 — Kedalaman meja dan ruang tangan

- Perhitungkan pergelangan yang menjangkau meja pada urutan gambar meja dan tubuh. Tambahkan bayangan ringan ketika benda yang masih dipegang mendekati permukaan.
- Beri ruang untuk tangan, benda yang dipegang, dan bibir meja pada shot berdua.
- Sinkronkan Panduan AI V496 dan Database Aset V1.

## V512–V514 — Kamera berdua dan close-up pendengar

- Pertahankan kedua wajah dan benda di shot awal. Dahulukan waktu tatapan sebelum kamera masuk ke reaksi pendengar.
- Sisakan ruang ke arah lawan bicara dan jaga kiri-kanan sepanjang perpindahan.

## V509–V511 — Satu respons pendengar per pemicu

- Setelah tatapan berpindah, munculkan perubahan kecil pada alis dan anggukan sesuai ekspresi.
- Pertahankan waktu respons saat adegan berlanjut agar anggukan tidak dimulai lagi.

## V506–V508 — Posisi kedua tokoh dan arah badan

- Perhitungkan ruang untuk wajah pendengar dan tangan pemegang benda saat menyusun dua tokoh.
- Arahkan tatapan dan bahu pendengar secara bertahap untuk adegan menurunkan HP atau menoleh ke orang yang disebut lewat ke_ID.

## V503–V505 — Kamera dari benda ke wajah

- Mulai dari detail HP atau buku yang sedang dilihat, kemudian pindah ke wajah pada cue reaksi yang ditulis di naskah sutradara.
- Simpan pembingkaian wajah dan benda di area yang aman dari subtitle. Jadwalkan kedipan sesudah awal reaksi kaget atau heran.
- Sinkronkan Panduan AI V484 dan Database Aset V1.

## V500–V502 — Kontur wajah dan kejernihan mata

- Buat kontur wajah simetris di tampak depan supaya pipi dan rahang bergerak mulus ketika tokoh berubah arah.
- Haluskan proyeksi mata dan hidung dari depan ke samping. Kecilkan pantulan kacamata di tepi atas lensa.

## V497–V499 — Ekspresi yang terbaca saat diam

- Bedakan fokus, curiga, heran, kaget, dan lega lewat kelopak, alis, dan pipi.
- Buat alis, mata, dan senyum bergerak dengan waktu berbeda mengikuti cue ekspresi dan intensitasnya.

## V494–V496 — Tatapan dari benda ke lawan bicara

- Haluskan arah mata ketika melihat HP. Saat HP diturunkan atau tokoh menoleh setelah membaca, mata pindah ke lawan bicara sebelum kepala menyusul.
- Pakai target ke_ID dan pertahankan arahan tatapan yang ditulis di naskah.

## V491–V493 — Kontinuitas lengan dan kain antarsudut

- Campur warna lengan depan dan belakang selama peralihan sudut tokoh. Jaga sambungan bahu dan pergelangan saat benda berada di depan dada.
- Pertahankan siluet dan ketebalan garis saat kamera berganti. Detail lipatan dibuat lebih jelas pada shot dekat.
- Sinkronkan Panduan AI V472 dan Database Aset V1.

## V488–V490 — Manset dan lipatan yang mengikuti pose

- Putar manset secara halus sesuai arah pergelangan. Bentuk garis tepi mengikuti siluet lengan, dengan kancing pada kemeja.
- Bentuk dan gelapkan lipatan di bagian dalam siku saat kain menekuk, lalu lunakkan lipatan saat lengan lurus.

## V485–V487 — Kedalaman lengan saat bersilangan

- Urutkan lengan pada pose dua tangan dari belakang ke depan dan sesuaikan sisi yang dekat pada sudut tiga perempat.
- Letakkan bayangan lembut di lengan belakang pada pertemuan lengan yang terlihat.

## V482–V484 — Siluet bahu, siku, dan pergelangan

- Bulatkan pangkal bahu dan rampingkan ujung lengan. Sesuaikan sambungan siku dari sudut tekukan dan gambar pergelangan di titik genggam yang sama.
- Gunakan siluet yang sama untuk isi lengan dan garis luarnya.

## V479–V481 — Framing kontak tangan

- Sertakan sisi perangkat dan area kedua tangan dalam close-up HP atau buku. Beri ruang sebelum tangan bergerak membalik halaman.
- Pertahankan ruang genggaman pada shot sutradara dan gunakan area gambar yang aman dari subtitle.
- Pakai batas bentuk aset yang tetap saat playback, seek, dan ekspor. Gambar bayangan halaman dari posisi jempol setelah kontak dihitung.
- Sinkronkan Panduan AI V460 dan Database Aset V1.

## V476–V478 — Kontak pada tepi layar dan halaman

- Potong gambar jari penopang mengikuti tepi perangkat pada sudut genggaman saat ini.
- Arahkan jempol aktif ke kaca layar, dan jempol pembalik ke ujung halaman yang bergerak.

## V473–V475 — Peran tangan saat memakai HP dan buku

- Jempol utama mengetik dan menggulir. Tangan penopang tetap menahan HP dengan gerak jari yang lebih kecil.
- Saat halaman dibalik, bentuk genggaman tangan pembalik menyempit seperti mencubit.

## V470–V472 — Proporsi tangan pada HP

- Pendekkan telapak dan jari pada genggaman HP, lalu sesuaikan ukuran gambar tangan dengan lebar perangkat.
- Tambahkan sambungan pergelangan yang menyatu dengan lengan.

## V467–V469 — Close-up permukaan yang sedang dipakai

- Jaga judul, isi layar, dan halaman tetap terbaca pada sudut rebah. Haluskan pantulan dan teruskan isi layar setelah HP ditaruh.
- Batasi bayangan sentuhan pada layar HP dan halaman buku. Pindahkan bekas embun ke titik dasar gelas.
- Sinkronkan Panduan AI V448 dan Database Aset V1.

## V464–V466 — Peralihan meja ke tangan

- Putar bidang HP dan buku secara bertahap dari pose rebah ke genggaman. Pertahankan titik genggam saat sudut berubah.
- Selaraskan posisi benda yang dipegang dengan pose di meja pada saat angkat atau taruh.

## V461–V463 — Kedalaman susunan di meja

- Susun HP, buku, dan minuman pada kedalaman yang berbeda, dengan pijakan di dalam siluet bidang meja.
- Gambar bayangan di permukaan meja dan urutkan benda berdasarkan posisinya dari tepi depan.

## V458–V460 — Pose benda di meja

- Rebahkan HP dan buku terbuka pada permukaan meja yang didukung. Pertahankan cangkir dan gelas tegak.
- Pakai bidang meja yang sama untuk gambar, titik genggam, dan sasaran close-up.

## V455–V457 — Konsistensi visual antar-shot

- Jaga warna dasar kulit dan tangan dari cahaya ruang yang sama saat zoom berubah. Lampu bawaan mengikuti keberadaan furnitur yang menopangnya.
- Pertahankan skala fisik dan arah sorotan material pada shot lebar, sedang, dan dekat. Beri close-up khusus untuk objek diam yang tertutup karakter pasif.
- Sinkronkan Panduan AI V436 dan Database Aset V1.

## V452–V454 — Detail objek saat close-up

- Tambahkan bibir meja, sambungan dudukan kursi, lapisan bingkai HP, dan tepi halaman buku.
- Terangi tepi sesuai orientasinya terhadap lampu dan jendela. Baurkan detail tipis pada shot lebar.

## V449–V451 — Pisahkan subjek dari latar

- Lembutkan detail dekor yang berdekatan dengan wajah atau benda yang sedang disorot.
- Gunakan sapuan warna di belakang subjek yang mengikuti palet ruang dan mereda pada shot lebar.

## V446–V448 — Tata ruang dan skala furnitur

- Sesuaikan tinggi permukaan meja dan kursi tertentu di kafe, kantor, dan kamar. Lebar dan mode raksasa tetap mengikuti ukuran naskah.
- Prioritaskan furnitur naskah pada zona kerja, kasir, atau tidur yang berimpit. Bersihkan hiasan meja saat barang naskah memakai permukaannya.

## V443–V445 — Framing aksi dan subtitle

- Pilih tekukan siku yang mengurangi risiko lengan menutupi mata saat kontak.
- Beri ruang pada shot sutradara dan shot objek untuk tangan, benda, dan permukaan saat terjadi kontak.
- Selaraskan batas potongan subtitle yang dekat dengan momen kontak. Gunakan awal frasa terdeteksi saat audio dan potongan teks cocok.
- Sinkronkan Panduan AI V424 dan Database Aset V1.

## V440–V442 — Sambungan genggaman dan aksi

- Pertahankan sudut dan genggaman cangkir, HP, atau buku saat berpindah dari mengambil ke memakai.
- Teruskan ketikan dan guliran HP pada shot berikutnya, termasuk fase jempol di layar.

## V437–V439 — Urutan ambil dan taruh

- Susun tatapan, jangkauan, kunci jari, dan angkat dalam satu urutan kontak meja.
- Tahan genggaman saat benda turun. Mulai membuka jari setelah benda menyentuh meja.

## V434–V436 — Dekor ruangan yang konsisten

- Variasikan bentuk kemasan dan susunan isi rak warung.
- Tambahkan map dan baki kertas di kantor, serta perkakas dan baki komponen di bengkel. Susunannya tetap saat kamera berganti.
- Sinkronkan Panduan AI V415 dan Database Aset V1.

## V431–V433 — Respons kecil saat kontak

- Angkat sudut tumpukan kertas sejenak saat buku menyentuh area meja di dekatnya.
- Geser benda ringan sedikit ketika tersenggol di lantai dan teruskan posisi barunya di shot berikutnya.

## V428–V430 — Kedalaman etalase kaca

- Susun isi etalase kue, etalase prasmanan, dan lemari kaca di depan serta di belakang rak.
- Batasi pantulan pada bidang kaca dan gambar bingkai di depannya.

## V425–V427 — Jari dan benda yang dipegang

- Pisahkan bagian jari di depan dan di balik gagang cangkir serta halaman yang sedang dibalik.
- Arahkan jempol ke bidang layar HP saat mengetik atau menggulir dalam sudut yang menampilkan layar.

## V422–V424 — Detail tipis saat zoom dan ekspor

- Baurkan garis layar, tepi es, dan detail bibir gelas sesuai lebar garis yang benar-benar tampil setelah skala dan kemiringan.
- Baurkan pantulan lantai serta meja ketika hasil proyeksinya terlalu kecil. Gunakan acuan bingkai 720p yang sama di pratinjau dan MP4.
- Sinkronkan Panduan AI V403 dan Database Aset V1.

## V419–V421 — Pantulan karakter dan benda

- Pantulkan pose karakter dan posisi benda kecil pada bidang cermin. Batasi pantulan ke dalam kaca.
- Tambahkan pantulan yang lebih samar pada meja seni kaca serta lantai kantor dan dapur. Intensitas berkurang saat benda naik dari lantai.

## V416–V418 — Gelas bening, es, dan pembiasan

- Letakkan es pada permukaan es teh dan ikuti arah gravitasi ketika gelas dimiringkan. Es tetap terpotong di dalam dinding gelas.
- Belokkan garis tepi meja atau latar yang benar-benar bertemu bidang gelas, dengan batas gambar yang sama untuk pratinjau dan ekspor.

## V413–V415 — Layar mengikuti aksi tangan

- Tampilkan isi layar HP generik untuk membaca, mengetik, dan menggulir. Jumlah ketikan dan posisi gulir diteruskan saat perangkat dibawa ke shot berikutnya.
- Gerakkan kursor dan baris dokumen pada laptop atau komputer yang dipakai mengetik.

## V410–V412 — Detail latar yang merespons aksi

- Angkat uap dari panci atau kompor saat karakter memasak dan pudarkan sesudah aksi selesai.
- Nyalakan atau matikan lampu meja dan lampu lantai lewat aksi naskah. Cahaya lokal memberi terang pada permukaan dan benda di sekitarnya.
- Pantulkan warna layar HP pada jari terdekat dan sesuaikan kekuatannya ketika layar disentuh.
- Ukur keterlihatan tetes dari ukuran bidang kaca agar konsisten saat memutar, menggeser timeline, dan mengekspor.
- Sinkronkan Panduan AI V391 dan Database Aset V1.

## V407–V409 — Perpindahan fokus antarsubjek

- Pindahkan pusat fokus dari wajah ke objek saat kamera mendekat. Baurkan kembali fokus ke wajah pada shot reaksi berikutnya.
- Redupkan dekor dan tepi gambar secara halus di sekitar subjek. Subtitle tetap di lapisan tersendiri.

## V404–V406 — Kusen dan rak di depan kamera

- Gambar kusen dan tepi rak di lapis depan kafe, kamar, dan kantor. Karakter yang lewat bisa terlihat sebagian di baliknya.
- Buka ruang gambar secara bertahap saat tepi tersebut mendekati wajah, tangan aktif, atau objek yang menjadi fokus.

## V401–V403 — Paralaks interior

- Geser pola dinding dan dua lapis pemandangan di balik jendela pada laju berbeda saat kamera bergerak di kafe, kamar, dan kantor.
- Pertahankan kusen, pantulan, dan tetes di bidang kaca. Furnitur dan barang di atasnya tetap pada posisi fisik masing-masing.

## V398–V400 — Identitas visual dapur, warung, dan bengkel

- Bentuk area cuci, area masak, dan deretan kabinet dapur sebagai zona yang berbeda.
- Susun rak barang, etalase kaca, dan kanopi kain untuk warung. Detailkan panel perkakas, meja ragum, dan ban untuk bengkel.
- Sinkronkan Panduan AI V379 dan Database Aset V1.

## V395–V397 — Bagian dalam laci dan lemari

- Buka laci untuk memperlihatkan bidang dalam dan rel yang mengikuti panel depan.
- Beri pintu lemari ketebalan dan tampilkan isi rak melalui celah yang berubah sesuai bukaan. Gunakan lokasi gagang yang sama untuk gambar dan arah tangan.
- Pertahankan bukaan dan arah laci setelah pemotongan kamera serta saat timeline digeser.

## V392–V394 — Volume benda saat berubah sudut

- Tampakkan sisi casing HP sesuai kemiringannya. Bentuk bibir dan garis dalam gagang cangkir ikut berubah saat cangkir dimiringkan.
- Gambar ketebalan tumpukan halaman dan lengkung punggung ketika buku dibuka atau halamannya dibalik.

## V389–V391 — Perspektif ruang dan furnitur

- Arahkan garis lantai dan bidang atas konter, ranjang, serta meja kerja menuju perspektif ruang masing-masing.
- Tempatkan meja atau kursi di bidang belakang kafe, kamar, dan kantor dengan `lantai_jauh`. Ukuran, pijakan, bayangan, dan posisi benda yang menumpang dihitung pada bidang tersebut.

## V386–V388 — Gerimis pada kaca

- Gerakkan tetes dan jejak air di kaca menggunakan waktu proyek. Tampilkan pantulan lampu pada bidang basah di luar jendela dan pudarkan sisa hujan secara bertahap.
- `makro_objek:jendela:cut` membingkai jendela bawaan kafe, kamar, atau kantor saat jendela tambahan tidak ditempatkan.
- Sinkronkan Panduan AI V367 dan Database Aset V1.

## V383–V385 — Bekas pemakaian benda

- Tambahkan bekas halus pada tepi meja dan sudut sampul buku saat kamera mendekat.
- `es_teh` bisa diletakkan di meja, diambil, diminum, lalu ditaruh kembali. Lingkar air menempel ke meja, bertahan saat gelas diangkat, dan memudar bertahap.

## V380–V382 — Kaca dan permukaan mengilap

- Tampilkan siluet luar ruangan melalui kaca kafe, kamar, dan kantor. Naikkan pantulan dari dalam saat malam.
- Geser kilau layar mengikuti sudut HP terhadap lampu dan jendela. Batasi kilau ke bidang layar.

## V377–V379 — Bayangan dari lampu dan jendela

- Arahkan bayangan furnitur sesuai lampu atau jendela terdekat di kafe, kamar, dan kantor.
- Saat benda terangkat, geser bayangan di atas meja lalu lembutkan tepinya dan pudarkan intensitasnya mengikuti jarak.
- Batasi bayangan tangan ke halaman saat tangan melintas di atas buku terbuka di meja.

## V374–V376 — Detail sesuai jarak kamera

- Baurkan serat, jahitan, dan tombol berdasarkan ukuran benda di bingkai video.
- Gunakan ukuran logis yang sama untuk pratinjau dan MP4. Sinkronkan Panduan AI V355 dan Database Aset V1.

## V371–V373 — Material latar dan objek

- Arahkan serat kayu mengikuti bidang meja dan konter.
- Tambahkan jahitan pada linen dan bantalan. Jahitan mengikuti tekanan bantalan saat diduduki.
- Bedakan warna dan arah kilau kaca dan keramik.

## V368–V370 — Bentuk properti dan furnitur

- Perjelas bibir dan sambungan pegangan cangkir, sisi casing dan tombol HP, serta tepi halaman buku.
- Tambahkan sambungan yang terlihat pada kursi makan dan kursi lipat.

## V365–V367 — Konstruksi latar

- Tambahkan kedalaman pada kusen dan ambang jendela. Bentuk sambungan dinding dan lantai di kafe, kamar, dan kantor.
- Perjelas bibir konter, sambungan ranjang, dan rangka meja serta partisi kaca.

## V362–V364 — Mulut dan rahang saat dialog

- Variasikan bentuk bibir saat dialog tertulis mengikuti bunyi dari teks dan jeda antarklausa.
- Ikuti energi suara saat memakai audio, baurkan mulut dengan ekspresi, dan gerakkan rahang secara halus.
- Sinkronkan Panduan AI V343 dan Database Aset V1.

## V359–V361 — Siluet dan identitas wajah

- Bedakan dahi, pipi, rahang, dan lengkung alis sesuai bentuk wajah yang dipilih.
- Selaraskan lebar dan tinggi garis rambut dengan siluet kepala untuk tiap profil.

## V356–V358 — Ekspresi alis, kelopak, dan pipi

- Bentuk lengkung alis, tinggi kelopak, dan gerak pipi sesuai ekspresi.
- Mulai senyum dari sudut mulut yang berbeda dan baurkan ekspresi mengikuti cue.

## V353–V355 — Perspektif wajah dan kacamata

- Sesuaikan jarak, tinggi, dan lebar mata sesuai sudut kepala. Kecilkan mata dan lensa di sisi jauh secara bertahap.
- Sambungkan bingkai kacamata ke posisi lensa dan rapikan siluet hidung serta rahang saat menoleh.

## V350–V352 — Framing serah-terima dan reaksi

- Pertahankan kedua tangan dan benda di dalam bingkai sampai perpindahan selesai.
- Alihkan framing dan fokus ke penerima setelah genggaman stabil dan durasi adegan mencukupi.
- Sinkronkan Panduan AI V331 dan Database Aset V1.

## V347–V349 — Respons cairan, halaman, dan bantalan

- Gerakkan permukaan minuman sebentar ketika cangkir diangkat dan menyentuh meja.
- Lengkungkan halaman buku saat dibalik sambil mengikuti titik sentuh jari.
- Tekan bantalan sofa dan ottoman sesuai posisi orang yang duduk, lalu pulihkan bentuknya saat karakter berdiri.

## V344–V346 — Lengan, bibir meja, dan kaki kursi

- Batasi bagian lengan yang terlihat di depan bibir meja sesuai tinggi permukaannya.
- Render sandaran dan bagian depan kursi pada kedalaman berbeda ketika karakter melewatinya atau duduk.

## V341–V343 — Kontak tangan, properti, dan kursi

- Kunci genggaman sebelum benda terangkat dari meja. Turunkan benda ke permukaan sebelum membuka jari.
- Ikat bayangan benda ke permukaan meja dan atur kekuatannya berdasarkan jarak. Munculkan bayangan duduk saat pinggul mendekati kursi.
- Hadapkan jari ke sisi HP yang dipegang dan pindahkan tumpuan visual secara halus saat pemilik berganti.
- Sinkronkan Panduan AI V322 dan Database Aset V1.

## V338–V340 — Pencahayaan sesuai posisi di adegan

- Nyalakan pencahayaan lokal dari lampu gantung, lampu baca, dan lampu meja. Bedakan warna cahaya jendela, cahaya langsung, dan pantulan permukaan.
- Sesuaikan penerangan wajah, tangan, dan kilau properti berdasarkan letaknya. Pantulan meja serta bayangan lampu mengikuti suasana adegan.
- Gunakan pencahayaan yang sama untuk pratinjau dan ekspor video. Sinkronkan Panduan AI V319 dan Database Aset V1.

## V335–V337 — Detail kafe, kamar, dan kantor

- Beri kafe rak cangkir dan papan kopi, kamar cetakan dinding serta lampu baca, dan kantor panel kaca serta lampu meja.
- Bedakan palet siang dan malam untuk kamar dan kantor. Redupkan detail dekor saat kamera mendekat.
- Tempatkan dekor di sekitar furnitur dan titik interaksi naskah.

## V332–V334 — Volume dan detail karakter

- Tambahkan gradasi pada sambungan leher dan bahu serta bayangan lembut di kerah.
- Arahkan lipatan siku sesuai tekukan dan sesuaikan panel sepatu dengan modelnya.
- Sesuaikan ketebalan garis wajah, tangan, dan tubuh dengan skala kamera sambil menjaga genggaman dan pijakan.

## V329–V331 — Palet kafe malam

- Padukan cahaya lampu hangat dan kayu dengan palet dinding serta lantai yang lebih dingin.
- Sinkronkan perubahan palet dengan peralihan suasana. Pertahankan warna kostum dan keterbacaan subtitle.

## V326–V328 — Gerak lanjutan rambut, kain, dan aksesori

- Beri poni, kuncir, ujung kain, dan tas jeda serta ayunan yang berbeda setelah karakter berputar atau berhenti.
- Pertahankan posisi simpul dasi dan titik genggam tali tas saat ujungnya mengikuti gerak. Gunakan bentuk poni yang sama untuk rambut dan batas teksturnya.
- Sinkronkan Panduan AI V307 dan Database Aset V1.

## V323–V325 — Kedalaman latar dan tumpuan furnitur

- Bedakan kontras detail lantai, dinding, dan bidang jauh saat kamera memperbesar gambar.
- Tambahkan bayangan lembut di sambungan lantai dan dinding. Sesuaikan bayangan kontak dengan ukuran kaki meja, kursi, dan ambang pintu.

## V320–V322 — Komposisi dua karakter

- Pada gestur terarah, bingkai mengikuti pelaku dan penerima sampai keduanya terlihat.
- Rapikan batas potret saat ada lawan main di tepi. Peralihan dari pembicara ke reaksi melewati bingkai bersama dan memakai arah pandang dari posisi karakter di adegan.

## V317–V319 — Bentuk tangan dan genggaman

- Bentuk jari untuk gelas, buku, HP, dan pegangan dengan panjang serta tekukan yang berbeda.
- Gerakkan pangkal dan ujung ibu jari saat mengetuk dan menggulir HP. Hubungkan perubahan bentuk jari dengan fase meraih, menggenggam, dan melepas.

## V314–V316 — Wajah, tangan, dan subtitle di layar HP

- Tambahkan cahaya lembut pada wajah dan tangan dalam adegan gelap. Pertahankan efek siluet.
- Hitung area aman kamera berdasarkan tinggi subtitle. Gunakan alas tipis pada subtitle Shorts saat cahaya dan cuaca mengganggu keterbacaan.
- Sinkronkan Panduan AI V295 dan Database Aset V1.

## V311–V313 — Bahasa tubuh dan arah tatap

- Tambahkan pergeseran berat badan sebelum duduk dan bangun dari kursi sambil menjaga pijakan.
- Dahulukan gerak mata saat melihat layar HP, lalu turunkan kepala dengan jeda singkat.
- Tambahkan pandangan singkat ke bawah saat pendengar mempertimbangkan pertanyaan dan sesuaikan gerak bahu dengan responsnya.

## V308–V310 — Lapisan meja, lengan, dan benda

- Pisahkan tepi meja dari alasnya saat karakter berada dekat permukaan meja.
- Tampilkan lengan yang menjangkau di depan permukaan meja. Letakkan jari genggaman di atas benda saat serah-terima, dengan pantulan mengikuti cahaya adegan.

## V305–V307 — Kamera mengikuti aksi

- Jadikan lambaian, tunjuk, dan angkat tangan sebagai fokus kamera Sutradara. Jaga ruang untuk wajah dan tangan selama gerakan.
- Saat serah-terima, hitung ruang untuk benda dan kedua tangan. Dekatkan kamera ketika genggaman bertemu dan beri ruang saat masing-masing menarik tangan.

## V302–V304 — Kontinuitas antar-shot

- Jaga arah perpindahan wajah di layar ketika shot lebar beralih ke close-up karakter yang sama dalam posisi diam.
- Mulai pengambilan gambar di lokasi baru dengan bingkai lokasi itu. Simpan pergeseran latar jauh per lokasi dan pertahankan pola ruangan di tempatnya.
- Pertahankan titik sumber dan cakupan cahaya di ruang adegan saat kamera memperbesar gambar. Sinkronkan Panduan AI V283 dan Database Aset V1.

## V299–V301 — Cahaya pada kaca, logam, kain, dan kayu

- Ikutkan pantulan layar, logam, dan gelas pada cahaya setempat saat benda dipegang, diserahkan, atau diletakkan.
- Buat kain merespons cahaya dengan gradasi lembut. Bedakan pantulan lebar kayu dari kilau tipis permukaan keras.
- Pertahankan bentuk siluet benda dan detail isinya saat cahaya berubah.

## V296–V298 — Ekspresi halus dan detail close-up

- Tambahkan lipatan halus di ujung senyum dan bentuk kelopak yang berubah mengikuti ekspresi.
- Beri sedikit asimetri pada mata saat melirik atau menyipit.
- Ikutkan pantulan lensa dan kilau rambut pada proyeksi kepala, dari tampak depan sampai profil.

## V293–V295 — Kontak tangan, benda, dan tumpuan

- Letakkan telapak di belakang dan rapikan batas jari depan pada HP, gelas, dan buku.
- Tampilkan satu gambar benda saat beralih dari meja ke tangan atau kembali ke meja.
- Tambahkan bayangan kontak di bawah benda di meja dan badan di kursi. Tempatkan bayangan kaki di tengah pijakan.

## V292 — Urutan genggaman saat serah-terima

- Penerima meraih dan menutup genggaman sebelum pemberi melepas. Setelah itu, tangan pemberi turun dan benda mengikuti gerak tangan penerima dengan halus.
- Sinkronkan Panduan AI V271 dan Database Aset V1.

## V291 — Lambaian dengan gerakan pergelangan

- Angkat tangan, ayunkan pergelangan, lalu turunkan tangan secara bertahap. Sesuaikan jumlah ayunan dengan waktu yang tersedia.

## V290 — Persiapan dan pemulihan saat menunjuk

- Tekuk siku sebelum lengan mengarah ke sasaran. Telunjuk terbuka saat pose terbentuk dan kembali rileks menjelang akhir gerakan.

## V289 — Ikon reaksi mengikuti kepala dan komposisi

- Tempatkan ikon di ruang sekitar kepala setelah pose dan kamera selesai dihitung. Sisakan ruang untuk wajah lain, subtitle, dan simbol yang dipasang lewat naskah.
- Sinkronkan Panduan AI V268 dan Database Aset V1.

## V288 — Ikon mengikuti waktu ekspresi

- Tampilkan ikon mengikuti awal cue ekspresi dan intensitasnya. Pertahankan waktunya saat ekspresi berlanjut melewati potongan aksi.

## V287 — Simbol reaksi tetap tegak

- Gambar ulang tanda tanya, tanda seru, dan lampu ide. Jaga orientasinya saat karakter berbalik, dengan kontur yang terbaca dari layar HP.

## V286 — Jalan kota dengan siluet gedung dan cahaya malam

- Variasikan tinggi, fasad, dan pola jendela gedung. Perjelas tepi jalan dan tampilkan pantulan lampu di aspal saat malam dan hujan.
- Sinkronkan Panduan AI V265 dan Database Aset V1.

## V285 — Kantor dengan panel dinding dan meja kerja

- Bedakan dinding, lantai, meja, dan layar monitor dengan palet yang lebih lembut. Tambahkan panel di bawah permukaan meja.

## V284 — Kamar dengan seprai, lis dinding, dan karpet

- Beri tekstur pada seprai dan bantal, tambahkan lis dinding dan karpet di kaki ranjang, serta pertahankan titik tumpu ranjang saat karakter tidur dan bangun.

## V283 — Cahaya malam dan lampu hangat

- Bedakan cahaya sekitar yang dingin dari cahaya hangat di dekat lampu. Cahaya lampu cadangan di ruangan mengikuti koordinat adegan saat kamera bergerak.
- Tambahkan gradasi lembut di tepi frame untuk suasana gelap dan hujan. Sinkronkan Panduan AI V262 dan Database Aset V1.

## V282 — Subtitle memberi ruang pada gestur

- Pilih posisi subtitle untuk satu adegan dengan memperhitungkan wajah, tangan yang bergerak, dan benda yang sedang dipegang atau diserahkan. Gunakan posisi pilihan pengguna sebagai titik awal.

## V281 — Komposisi close-up dan dialog

- Rapikan ruang di atas kepala dan ke arah pandang pada close-up dan dialog. Masukkan properti yang dipegang ke perhitungan bingkai potret.

## V280 — HP dan gelas lebih mudah dikenali

- Bedakan tampilan layar dan sisi kamera HP dengan bingkai dan pantulan. Tambahkan bibir, dasar, dan pantulan pada gelas dengan permukaan air yang tetap mengikuti kemiringan.
- Sinkronkan Panduan AI V259 dan Database Aset V1.

## V279 — Rambut, pakaian, dan sepatu lebih berdimensi

- Tempatkan pantulan rambut di dalam bentuk rambut yang sudah mengikuti kepala. Perjelas kerah, tali, kantong, jahitan, dan sol dengan bidang terang dan gelap.
- Haluskan pergeseran panel depan dan tali sepatu saat kaki berubah sudut.

## V278 — Ekspresi lebih terbaca pada layar HP

- Atur ketebalan kontur kepala, alis, kelopak, dan mulut sesuai perannya pada ekspresi. Tambahkan pantulan kecil yang mengikuti pupil dan memudar saat mata menyipit atau menutup.

## V277 — Bayangan kaki dan furnitur mengikuti cahaya

- Pisahkan bayangan yang jatuh menjauh dari sumber cahaya dan bayangan kontak yang tetap di bawah telapak atau dasar benda.
- Pakai lampu gantung kafe sebagai sumber cahaya lokal saat suasana gelap atau lampu hangat aktif. Sinkronkan Panduan AI V256 dan Database Aset V1.

## V276 — Lapis belakang, bidang tengah, dan lantai

- Tambahkan kontur perbukitan di belakang taman, panel dinding dan detail meja bar di kafe, serta lapisan dinding dan karpet di ruang tamu.

## V275 — Palet untuk taman, kafe, dan ruang tamu

- Tenangkan warna latar jauh dan bedakan warna utama ketiga lokasi agar wajah, pakaian, dan properti dekat kamera lebih mudah terbaca.

## V274 — Lutut dan pinggul meredam beban saat berhenti

- Pada akhir jalan atau lari, tekuk lutut saat kaki mendarat, lalu luruskan tubuh. Terapkan pada tampak samping dan depan.
- Sinkronkan Panduan AI V253 dan database aset V1.

## V273 — Satu telapak menopang selama langkah terakhir

- Mulai pengereman jalur datar dari posisi setiap telapak yang sudah terlihat. Pertahankan titik pijak sampai kaki lain mendarat.

## V272 — Sesuaikan langkah dengan waktu yang tersedia

- Batasi jarak langkah singkat setelah berputar. Jika waktunya hanya cukup untuk putar, pertahankan posisi dan beri catatan di pratinjau.

## V271 — Pijakan saat beralih ke pembicara lain

- Saat karakter tampak samping harus berputar, beri mata waktu menoleh dan gunakan tumpuan kaki bergantian saat badan mulai berputar.
- Sinkronkan Panduan AI V250 dan database aset V1.

## V270 — Mata mendahului kepala dan bahu saat fokus berpindah

- Pada percakapan dua atau tiga karakter, mulai perubahan dari tatapan adegan sebelumnya. Mata mengarah ke pembicara baru, lalu kepala dan bahu menyusul.
- Pertahankan lirikan dari naskah dan pilihan karakter pasif.

## V269 — Tatapan menyambung ketika pembicara tetap sama

- Pertahankan arah pandang saat dialog berlanjut di adegan berikutnya pada latar yang sama.

## V268 — Tampilkan subtitle saat naskah punya narasi

- Aktifkan subtitle secara bawaan untuk proyek baru. Pilihan subtitle pada proyek tersimpan tetap dipakai.
- Beri tahu di panel ekspor jika subtitle dimatikan atau naskah belum punya narasi. Teks aktif tampil di pratinjau dan tertanam di video.
- Perbarui Panduan AI V247 dan database aset V1.

## V267 — Lanjutkan aksi menaruh yang tertunda

- Benda tetap dalam genggaman jika waktu atau jangkauan kurang. Pratinjau memberi catatan dan naskah bisa mengulang aksi di adegan berikutnya.
- Sinkronkan Panduan AI V246 dan database aset V1 dengan aturan meletakkan benda kecil di lantai.

## V266 — Lepas genggaman setelah benda menyentuh lantai

- Perlambat tangan saat mendekati lantai. Pindahkan tampilan benda dari tangan ke lantai saat kontak, lalu buka genggaman sebelum tubuh bangun.

## V265 — Tekuk lutut untuk menaruh benda kecil

- Sambungkan pendekatan, jongkok, dan bangun saat menaruh benda. Gunakan pijakan dan fase jongkok dari adegan sebelumnya jika sasaran sudah dekat.

## V264 — Pandangan, rambut, dan barang saat berputar

- Mulai putaran dari arah tatapan yang sedang dipakai. Rambut dan aksesori tetap mengikuti proyeksi kepala.
- Jaga pergelangan yang membawa benda tetap dekat tubuh pada putaran. Benda tetap mengikuti titik genggam. Sinkronkan Panduan AI V243 dan database aset V1.

## V263 — Beri giliran saat sedang mendekati benda atau hewan

- Coba tunda pendekatan atau lewat dari sisi lain furnitur. Jika jalur penuh masih tertutup, gunakan bagian lintasan yang aman dan teruskan posisi karakter ke adegan berikutnya.
- Periksa ulang lintasan berjalan setelah waktu pendekatan berubah.

## V262 — Sambungkan jongkok dengan mengambil benda

- Lanjutkan dari pose jongkok bila sasaran sudah dekat. Jika masih perlu mendekat, berdiri dan selesai berputar sebelum mulai melangkah.

## V261 — Ambil benda kecil dari lantai

- Pertahankan benda di lantai sampai jari mencapai titik genggam. Sesuaikan tekukan lutut dan badan untuk tampak depan maupun samping, lalu luruskan badan sambil membawa benda.
- Jika pendekatan atau jangkauan belum cukup, simpan benda di lantai dan beri catatan di pratinjau. Aksi mengambil dapat diulang di adegan berikutnya. Sinkronkan Panduan AI V240 dan database aset V1.

## V260 — Jongkok dan menyentuh hewan

- Jadwalkan elusan setelah karakter berhenti dan menekuk lutut dengan kedua telapak menapak. Lacak kepala hewan selama tangan menyentuh, kemudian tarik tangan secara bertahap.

## V259 — Waktu pendekatan sebelum meraih

- Batasi kecepatan berjalan saat mendekati hewan atau benda kecil di lantai. Gunakan bagian lintasan yang masih terjangkau jika durasi adegan pendek.

## V258 — Lanjutkan gerak bangun antaradegan

- Pertahankan fase bangun saat adegan pendek berakhir. Tampilkan catatan jika karakter masih bangun dan jadwalkan langkah setelah tubuh tegak serta pergantian tampak selesai.
- Sinkronkan Panduan AI V237 dan database aset V1. Periksa pose di pratinjau, timeline, dan ekspor MP4.

## V257 — Telapak tetap menapak saat tampak berubah

- Gunakan bidang lantai yang sama saat pose samping dan depan digabung. Sesuaikan tinggi pinggul dan tekukan lutut sambil menjaga kedua sol menapak.

## V256 — Fase jongkok lintas tampak

- Teruskan fase jongkok dan bangun dari adegan sebelumnya saat tampak berganti di latar yang sama. Terapkan untuk samping ke depan dan depan ke samping.

## V255 — Putaran tertunda dan langkah berikutnya

- Jika waktu hanya cukup untuk bangun atau berputar, pertahankan posisi karakter dan tampilkan catatan di pratinjau. Naskah dapat mengulang arah yang dituju di adegan berikutnya.
- Ukur jarak berjalan atau berlari dari waktu yang tersisa setelah putaran. Sinkronkan Panduan AI V234 dan database aset V1.

## V254 — Pijakan dan genggaman saat berputar

- Pertahankan posisi telapak selama bangun. Setelah berdiri, satu kaki menapak saat kaki lain berputar, lalu kaki tumpuan berganti.
- Pertahankan genggaman gelas dan HP saat badan berputar.

## V253 — Bangun sebelum berbalik

- Selesaikan gerak bangun dari jongkok sebelum karakter berbalik ke kiri atau kanan. Terapkan pada tampak samping saat karakter diminta berdiri menghadap arah baru, berjalan, atau berlari.

## V252 — Berdiri sebelum mulai melangkah

- Selesaikan gerak bangun dari jongkok sebelum berjalan atau berlari searah. Sesuaikan jarak langkah dengan waktu yang tersisa.
- Pada adegan pendek, lanjutkan proses bangun dan tampilkan catatan di pratinjau. Sinkronkan Panduan AI V231 dan database aset V1.

## V251 — Jongkok yang berlanjut antar-adegan

- Teruskan fase turun atau bangun saat adegan berurutan memakai latar dan tampak yang sama. Pertahankan posisi kaki serta fase gerak saat timeline digeser.

## V250 — Telapak menapak saat jongkok

- Pertahankan kedua telapak di titik pijak ketika pinggul turun dan lutut menekuk. Terapkan pada tampak depan dan samping, termasuk saat membawa gelas.

## V249 — Langkah pertama setelah berbalik

- Batasi jarak berdasarkan waktu setelah putaran dan ruang yang tersedia di sekitar furnitur. Mulai berjalan atau berlari dari kaki yang sudah menapak.
- Sinkronkan Panduan AI V228 dan database aset V1. Periksa posisi kaki, kepala, dan barang bawaan di pratinjau, timeline, dan ekspor MP4.

## V248 — Tumpuan kaki saat putar balik

- Pertahankan titik pijak dari akhir adegan sebelumnya. Angkat dan arahkan satu kaki dulu sambil kaki lain menopang tubuh. Kepala mulai menoleh sebelum badan selesai berputar.
- Gunakan putaran yang sama saat membawa gelas atau HP supaya genggaman mengikuti pergelangan.

## V247 — Beri waktu untuk menyelesaikan putaran

- Atur jeda sebelum kembali melangkah ketika karakter yang sedang berjalan atau berlari berganti arah kiri atau kanan.
- Jika durasi hanya cukup untuk putar, selesaikan putaran di tempat. Jika durasi kurang, pertahankan arah sebelumnya. Tampilkan catatan di pratinjau untuk kedua keadaan.

## V246 — Pijakan dan kelanjutan setelah menunggu

- Turunkan kaki saat berhenti menunggu dan mulai melangkah lagi setelah jalur terbuka. Jika waktu kurang, akhiri gerak di titik aman dan lanjutkan adegan berikutnya dari posisi itu.
- Tampilkan catatan di pratinjau bila karakter masih menunggu ruang. Sinkronkan Panduan AI V225 dan database aset V1.

## V245 — Giliran lewat di dekat furnitur

- Periksa rute kedua karakter pada waktu yang sama. Coba satu karakter melambat atau menunggu bila putaran yang dibutuhkan terlalu jauh. Pertahankan rute yang sudah memberi jarak aman dan sesuai durasi.

## V244 — Posisi awal saat berpapasan

- Tempatkan karakter yang baru masuk di jalur dengan ruang cukup. Pertahankan posisi karakter yang sudah tampil saat adegan berganti.

## V243 — Mulai dan berhenti tampak depan

- Pindahkan berat ke kaki tumpuan sebelum langkah pertama. Selesaikan langkah terakhir sebelum pinggul kembali ke tengah dan kedua telapak menapak.
- Teruskan langkah saat adegan terbagi atau tempo berubah. Sinkronkan Panduan AI V222 dan database aset V1.

## V242 — Lutut, telapak, dan ayunan lengan

- Haluskan angkatan telapak dan tekuk lutut selama langkah. Ayunkan lengan di sisi yang berlawanan dengan kaki yang terangkat. Hitung tinggi langkah dari ukuran dan pembawaan karakter.

## V241 — Pindah bobot pada langkah tampak depan

- Gerakkan pinggul ke arah kaki yang memikul beban. Pertahankan posisi telapak yang menapak saat tubuh bergeser dan biarkan kepala mengimbangi kemiringan bahu.

## V240 — Kepala, lengan, dan bawaan saat tempo berubah

- Redakan perubahan ayunan kepala, lengan, dan siku secara bertahap. Pertahankan posisi genggaman serta ritme ayunan barang saat jalan berubah menjadi lari atau sebaliknya.
- Sinkronkan Panduan AI V219 dan database aset V1.

## V239 — Pijakan sepanjang pergantian langkah

- Teruskan fase langkah pada sambungan jalan dan lari. Kaki yang memikul beban mempertahankan titik pijaknya sampai kaki lain menyelesaikan langkah, termasuk di lintasan berkedalaman.

## V238 — Peralihan kecepatan jalan dan lari

- Sambungkan kecepatan di batas adegan untuk gerakan searah pada lintasan yang tersambung. Pakai aturan sama pada rangkaian aksi, dengan titik akhir dan durasi yang tetap mengikuti naskah.

## V237 — Gerak pendek dan sambungan adegan

- Pendekkan jarak, ayunan, dan pantulan pada adegan `menjauh` atau `mendekat` yang berdiri sendiri dan terlalu singkat untuk langkah penuh. Rangkaian gerak yang sama terus berjalan sampai bagian terakhir.
- Sinkronkan Panduan AI V216 dan database aset V1. Periksa sambungan ke diam, duduk, berputar, dan membawa barang.

## V236 — Bobot tubuh saat mengerem

- Jaga pinggul dalam jangkauan kaki tumpuan saat ukuran karakter berubah mengikuti perspektif. Redakan langkah sebelum kembali ke tinggi berdiri.
- Sambungkan posisi sepatu dan kepala di akhir lintasan, termasuk setelah karakter memutari furnitur.

## V235 — Pijakan di lintasan berkedalaman

- Pertahankan telapak yang memikul beban pada titik pijaknya, lalu pindahkan kaki satu per satu saat berhenti. Berlaku saat berjalan atau berlari mendekati atau menjauhi kamera.

## V234 — Sambungan dan pelepasan isyarat

- Teruskan fase tunjuk atau lambaian saat rangkaian aksi terbagi. Saat tujuan berganti sisi, turunkan lengan lama sebelum mengangkat lengan lain.
- Dekatkan tangan ke tubuh ketika lawan melintas dekat. Turunkan lengan setelah isyarat selesai, lalu redakan tatapan. Sinkronkan Panduan AI V213 dan database aset V1.

## V233 — Tatapan mendahului tangan

- Gerakkan mata ke lawan sebelum kepala dan tangan menyusul. Sesuaikan tinggi tunjuk dengan posisi lawan, termasuk saat duduk.

## V232 — Isyarat menghadap lawan

- Gunakan arah karakter `ke_ID` untuk menunjuk atau melambai dengan tangan kosong. Saat tampak depan, pakai tangan di sisi lawan. Saat tampak samping, pertahankan pijakan selama menoleh dan mengarahkan tangan.

## V231 — Fokus berpindah dan kembali rileks

- Teruskan respons saat isyarat yang sama melewati sambungan adegan. Jika sumber isyarat berganti sisi, arah mata berpindah lebih dulu, lalu kepala dan bahu menyusul.
- Saat beberapa orang memberi isyarat bersamaan, dahulukan lawan yang dituju melalui `ke_ID`. Pengamat lain merespons lebih pelan dan lebih singkat. Sinkronkan Panduan AI V210 dan database aset V1.

## V230 — Kepala dan bahu menyusul

- Mata pengamat bergerak dulu, disusul kepala dan sedikit gerak bahu. Terapkan pada tampak depan dan samping, termasuk ketika pengamat harus menoleh melawan arah awal badan.

## V229 — Pengamat merespons gerak yang terlihat

- Picu lirikan setelah lambaian, tunjuk, atau angkat tangan mulai terlihat. Biarkan reaksi singkat selesai setelah isyarat berakhir. Pertahankan fokus saat berdialog, mengerjakan tugas, atau mengikuti lirikan dari naskah.

## V228 — Reaksi kembali rileks

- Redakan sorot mata, putaran kepala, dan tegangan bahu secara bertahap. Akhiri reaksi kaget tanpa sentakan bahu kedua saat ekspresi berganti menjadi lega.
- Pertahankan fase reaksi saat adegan atau rangkaian gerakan terbagi. Sinkronkan Panduan AI V207 dan database aset V1.

## V227 — Peralihan ekspresi singkat

- Sambungkan kelopak, alis, arah tatap, dan mulut saat dua ekspresi muncul berdekatan. Biarkan sisa ekspresi pertama mereda sambil ekspresi berikutnya mulai.

## V226 — Urutan reaksi tanpa dialog

- Gerakkan mata lebih dulu, lalu kepala dan bahu ke arah tatapan. Pakai urutan yang sama dari tampak depan dan samping, serta pertahankan arah `melirik_kiri` dan `melirik_kanan` dari naskah.

## V225 — Ruang siku di tepi meja

- Pilih arah tekukan siku yang memberi ruang di tepi meja saat mengambil atau menaruh benda, termasuk pada tampak depan.
- Pertahankan benda di permukaan atau di tangan jika titik genggam tidak terjangkau. Sinkronkan Panduan AI V204 dan database aset V1.
- Chromium lulus 87 naskah regresi, 8 skenario pelengkap, dan 12 skenario khusus rak, kotak, serta meja.

## V224 — Dua pegangan untuk kotak pendingin

- Genggam kedua sisi kotak sebelum mengangkat, pertahankan posisi tangan saat membawa, dan tumpukan kotak ke permukaan sebelum melepas.

## V223 — Interaksi pada rak dinding

- Pakai penempatan `:rak` untuk benda kecil yang dapat diambil di `rak_dinding`. Karakter mendekat sebelum meraih.
- Jika rak di luar jangkauan atau durasi kurang, simpan keadaan benda dan tampilkan catatan di pratinjau.

## V222 — Bangun dan berbalik sambil membawa barang

- Sambungkan posisi lengan dari duduk ke posisi membawa, lalu pertahankan ukuran dan arah gelas selama putaran tubuh.
- Saat durasi kurang untuk bangun lalu berputar, selesaikan gerak bangun sambil mempertahankan posisi dan genggaman.
- Sinkronkan Panduan AI V201 dan database aset V1. Chromium lulus 87 naskah regresi, 8 skenario pelengkap, dan 7 skenario khusus untuk kepala, pijakan, serta genggaman.

## V221 — Pijakan saat berbalik

- Pindahkan beban ke kaki tumpuan. Ubah arah sol ketika kaki sedang terangkat dan mulai berjalan setelah putaran selesai.
- Terapkan urutan yang sama saat berputar di tempat dan saat bersiap berjalan ke arah sebaliknya.

## V220 — Kepala, leher, dan aksesori

- Pasang ujung leher ke proyeksi kepala yang sama. Pertahankan tinggi kepala saat proyeksinya menyempit.
- Pakai kurva hijab dan ujung sorban yang sama pada tampak depan, samping, dan selama putaran.

## V219 — Rambut mengikuti kepala

- Poni dan rambut panjang memakai sudut kepala hasil render. Rambut panjang berubah bentuk secara bertahap saat karakter beralih antara tampak depan dan samping.
- Pertahankan ikat kuncir di pangkal rambut saat kuncir berayun. Pakai posisi yang sama saat diputar, digeser di timeline, dan diekspor.
- Sinkronkan Panduan AI V198 dan database aset V1. Uji pergantian sudut, putaran, jatuh, serta bangun pada berbagai gaya rambut.

## V218 — Timeline dan ekspor pada waktu yang sama

- Geser timeline per frame 30 fps. Ujung kanan tetap menampilkan waktu akhir proyek, termasuk naskah yang berakhir di antara dua frame.
- Pakai pemetaan waktu proyek yang sama untuk timeline dan ekspor MP4. Periksa pijakan serta posisi HP pada pratinjau, seek, dan ekspor 720p/30 fps.
- Sinkronkan Panduan AI V197 dan database aset V1. Chromium lulus 87 naskah resmi dan 8 skenario tambahan.

## V217 — Peralihan bobot saat jatuh dan mendekati kasur

- Haluskan persiapan, benturan, dan pemulihan. Lengan mencari permukaan tanpa mendorong pinggul kembali ke atas saat siku menekuk.
- Gunakan satu langkah pendek saat karakter hanya perlu mendekati kasur dalam arah kedalaman.

## V216 — Tumpuan di lantai, kursi, dan kasur

- Pindahkan tumpuan ke telapak kaki saat bangun dari lantai. Pakai pijakan yang terjangkau pada kursi tinggi, lalu angkat telapak saat beralih ke lantai.
- Turunkan kaki ke lantai sebelum berdiri dari kasur. Kembalikan skala karakter saat turun jika tubuh diperkecil agar muat saat berbaring.

## V215 — Genggam, lepas, dan kembali

- Mulai mengangkat benda setelah genggaman mencapai titik kontak. Pertahankan titik penempatan sampai benda ditopang permukaan.
- Sambungkan pelepasan tangan dengan gerak tubuh hingga kembali santai. Gunakan waktu scene yang tersisa untuk pemulihan setelah menaruh.
- Sinkronkan Panduan AI V194 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji kontak HP, kotak lebar, kecepatan gerak pergelangan, serta seek.

## V214 — Dekati sebelum serah-terima

- Temukan bidang pijak bersama saat pemberi dan penerima berbeda kedalaman. Tunggu pendekatan selesai sebelum mengalihkan genggaman.
- Pertahankan barang pada pemberi saat rute atau durasi membuat pertemuan belum terjangkau. Tampilkan keterangan di pratinjau dan pertahankan pemilik pada adegan berikutnya.
- Sinkronkan Panduan AI V193 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, serta uji jarak kedalaman, durasi pendek, penolakan, dan seek.

## V213 — Salaman dan pelukan lintas sudut

- Pasangkan karakter pada salaman dan pelukan tampak depan, samping, serta campuran sudut. Gunakan sasaran yang sama untuk salaman dan dua titik pada badan lawan untuk pelukan.
- Sinkronkan Panduan AI V192 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji jarak antartangan, kontak pelukan, serta respons pasif dan tolak.

## V212 — Pindah tumpuan saat mulai bergerak

- Turunkan kaki pertama sebelum kaki penopang mengikuti langkah. Angkat kaki penopang selama peralihannya ke langkah biasa agar telapak tidak menggeser lantai.
- Terapkan tumpuan pembuka pada lintasan dengan perubahan kedalaman. Batasi jarak pendekatan kursi singkat setelah menghitung rute.
- Sinkronkan Panduan AI V191 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji pijakan awal lari datar, lintasan kedalaman, sambungan langkah, serta seek.

## V211 — Bangun, putar, lalu melangkah

- Jadwalkan putaran berdiri setelah tubuh bangun dari kursi. Tahan kaki sebelum putaran dan mulai berjalan setelah posisi menghadap stabil. Jarak berjalan mengikuti waktu yang tersisa.
- Sinkronkan Panduan AI V190 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, serta uji arah balik setelah duduk, scene singkat, putar di tempat, dan seek.

## V210 — Waktu yang cukup untuk duduk

- Ukur waktu mendekati kursi dan menurunkan tubuh sebelum menjadwalkan pose duduk. Scene yang terlalu singkat hanya memulai pendekatan atau mempertahankan posisi berdiri, dengan keterangan di pratinjau.
- Sinkronkan Panduan AI V189 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji duduk singkat dengan kursi dekat, jauh, serta durasi yang cukup.

## V209 — Genggaman setelah pindah tangan

- Mulai peralihan tampak depan dan samping dari tangan penerima setelah `pindah_tangan`. Sambungkan sudut dan ukuran gelas atau HP mengikuti tangan tersebut selama peralihan.
- Sinkronkan Panduan AI V188 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji titik genggam, ukuran, pergantian tampak, pindah tangan dua kali, serta seek.

## V208 — Pose terbaca di adegan singkat

- Sesuaikan tempo lambaian, tunjuk, angkat tangan, angguk, dan geleng pada scene singkat. Percepat sambungan dari pose diam agar gerak sempat terlihat sebelum scene selesai.
- Sinkronkan Panduan AI V187 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji lambaian serta tunjuk berdurasi 0,34 detik pada tampak depan dan samping.

## V207 — Kedipan pada sambungan ekspresi

- Teruskan gerak kelopak yang sudah dimulai ketika scene berganti pada latar yang sama. Tempatkan kedipan baru pada scene saat kedipan itu dimulai.
- Lewati kedipan susulan saat ekspresi kaget, heran, atau takjub sudah berakhir sebelum kedipan sempat dimulai.
- Sinkronkan Panduan AI V186 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, serta uji kedipan lintas scene, cue singkat, dan seek.

## V206 — Pergantian giliran dialog

- Teruskan respons atas frasa yang baru selesai saat pembicara mulai mengucapkan frasa berikutnya. Pertahankan maksud frasa yang didengar sampai respons selesai.
- Pertahankan tatapan di antara lawan bicara saat giliran bertukar dan beri pembicara baru napas singkat sebelum frasa pertama. Pengaturan Kurangi gerakan meniadakan aksen napas.
- Sinkronkan Panduan AI V185 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, serta uji respons lintas frasa, pergantian peran, mode pasif, dan seek.

## V205 — Tumpuan langkah pertama

- Tahan telapak penopang di tempat saat kaki lain mulai melangkah pada awal jalan atau lari di lintasan datar. Sambungkan tumpuan ke ritme langkah biasa.
- Sinkronkan Panduan AI V184 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji tumpuan, angkat kaki, serta sambungan langkah.

## V204 — Arah tatapan saat berputar

- Pertahankan arah tatapan di layar saat badan berputar atau tampak depan beralih ke samping. `melirik_kiri` dan `melirik_kanan` selalu menuju sisi yang ditulis.
- Sinkronkan Panduan AI V183 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji arah pupil, batas mata, serta seek.

## V203 — Tiga cerita siap putar

- Tambahkan **Pesan dari Ibu**, **Bangku buat bertiga**, dan **Kotak P3K buat teman** di pilihan contoh naskah. Ketiganya memakai akting tanpa dialog, reaksi kelompok, dan kelanjutan kontak benda dalam adegan lengkap.
- Sinkronkan tiga naskah dengan Panduan AI V182 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan pemeriksaan hasil putar ketiga cerita.

## V202 — Kontinuitas antarshot

- Lebarkan shot penutup secara halus sebelum aksi di scene berikutnya pada latar yang sama. Pakai posisi dan zoom yang sama di awal scene berikutnya.
- Hormati `:cut` pada pergantian scene. `statis:cut` mendapat bingkai sendiri dan potongan internal rangkaian aksi mempertahankan bingkai bersama.
- Sinkronkan Panduan AI V181 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji transisi halus, cut eksplisit, rangkaian aksi, seek, serta Kurangi gerakan.

## V201 — Lapisan benda dan kontak

- Urutkan tangan yang meraih, benda yang diserahkan, dan lengan saat berpelukan sesuai kedalaman masing-masing kontak.
- Alihkan kedalaman gambar barang antara permukaan dan tangan saat diambil atau ditaruh. Pertahankan opsi objek di depan.
- Sinkronkan Panduan AI V180 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji furnitur, dua kontak serentak, peralihan pemilik, serta seek.

## V200 — Kontinuitas genggaman

- Pertahankan tangan yang memegang benda saat karakter tampak depan mengubah arah badan. Gelas tetap di tangan penerima ketika ia bergerak ke kursi setelah serah-terima.
- Pertahankan bentuk, ukuran, dan titik genggam gelas atau cangkir saat duduk, bangun, dan berjalan. Gunakan `tanpa_properti` untuk melepas. Tambahkan contoh **Kontak · serahkan gelas, duduk, bangun**.
- Sinkronkan Panduan AI V179 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, serta uji serah-terima biasa dan singkat, ambil lalu jalan, dan gelas saat duduk atau berdiri.

## V199 — Fokus saat dialog kelompok

- Jadikan lawan bicara yang dituju sebagai pendengar utama. Karakter di sekitarnya mengikuti pembicara dengan respons yang lebih kecil dan bergiliran.
- Rapatkan barisan yang bebas bila masih ada ruang di atas jarak aman. Kamera dialog mengikuti lawan bicara utama.
- Sinkronkan Panduan AI V178 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji arah tatapan, pergantian pembicara, jarak, dan framing empat karakter.

## V198 — Akting tanpa dialog

- Beri reaksi heran, ragu, dan lega urutan mata, kepala, bahu, serta napas yang berbeda saat karakter diam tanpa aktivitas.
- Cue mengikuti waktu naskah saat diputar atau digeser. Tatapan manual dan pengaturan Kurangi gerakan tetap berlaku.
- Sinkronkan Panduan AI V177 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji timing wajah, postur, serta seek.

## V197 — Gerak susulan saat berhenti dan berputar

- Beri kepala, lengan bebas, rambut, pakaian, dan tas waktu respons yang berbeda saat gerak utama berubah. Tas lebih berat berayun lebih lambat dan titik genggamnya tetap pada tempatnya.
- Selesaikan tumpuan satu kaki sebelum mengangkat kaki lainnya saat langkah akhir dan putaran berdiri. Sediakan contoh **Gerak berbobot · jalan, putar, duduk** di pilihan naskah.
- Sinkronkan Panduan AI V176 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji tumpuan, genggaman, seek, serta Kurangi gerakan.

## V196 — Ancang-ancang dan pemindahan beban

- Perjelas tumpuan sebelum berlari dan saat mengerem. Tambahkan usaha bahu dan lutut sesuai beban saat mengambil benda berat.
- Tambahkan perpindahan berat ke kaki saat bangun dari lantai. Pertahankan titik genggam melalui pemecah kontak benda.
- Sinkronkan Panduan AI V175 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, serta uji pengereman, kontak barang, dan bangun.

## V195 — Tumpuan pada akhir langkah dan putaran

- Atur langkah akhir pada lintasan datar sehingga satu kaki menahan beban saat kaki lain menyelesaikan langkah. Sambungkan posisi itu ke pose selanjutnya.
- Gunakan perpindahan tumpuan bergiliran saat karakter berdiri dan berbalik. Kontak kursi tetap memakai pemecah kontak furnitur.
- Sinkronkan Panduan AI V174 dan database aset V1. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji jalan, berhenti, berbalik, lalu duduk.

## V194 — Ekspor video di perangkat

- Hapus fitur render server dan konfigurasi hostingnya.
- Ekspor dan unduhan video memakai perangkat, dengan opsi Full HD pada format yang mendukung. Panduan AI diperbarui ke V173.

## V192 — Ekspor Full HD di HP

- Buka resolusi 1080 × 1920 pada 30 fps di iPhone dan iPad untuk format MP4 bertahap dan per frame. Jalur bertahap memproses Full HD dalam potongan satu detik.
- Ulangi ekspor bertahap pada 720p atau 360p bila diperlukan, lalu tampilkan resolusi hasil yang sebenarnya. Pulihkan draf dan pilih resolusi ringan saat aplikasi dibuka lagi setelah ekspor terputus.
- Perbarui Panduan AI ke V171. Unduhan Full HD dan pemulihan diuji di Chromium dengan profil iPhone, serta jalur Full HD dengan profil Android. Safari di iPhone fisik belum diuji langsung.

## V191 — Unduh hasil video dari pratinjau

- Tambahkan akses Ekspor video di bawah pratinjau. Setelah render, tersedia tombol unduh langsung dari pratinjau dan panel ekspor.
- Sediakan Buka video dan Bagikan / Simpan untuk perangkat yang mendukung berbagi file. Perbarui Panduan AI ke V170.

## V190 — Animation Master Polish

- Percepat pencarian scene di timeline dan ubah urutan lapisan hanya ketika diperlukan. Kurangi perhitungan gradasi di Mode hemat. Pratinjau dan ekspor dengan profil iPhone/iPad memakai perubahan kontras latar untuk efek fokus.
- Tambahkan contoh **Sinematik · kedalaman & kamera otomatis** pada pilihan naskah. Sinkronkan Panduan AI V169 dan database aset V1.
- Lulus 87 naskah resmi dan 8 skenario tambahan di Chromium. Uji gabungan mencakup dialog, kendaraan saat hujan, fisika benda, elusan hewan, pengambilan benda, serta kontinuitas perjalanan. Ekspor MP4 desktop dan ekspor bertahap dengan profil iPhone di Chromium masing-masing menghasilkan 180 frame. Safari di iPhone belum diuji langsung.

## V189 — Cinematic Director

- Tambahkan kamera `sutradara[:KARAKTER[:KARAKTER_2]][:cut|halus]`. Shot pembuka membangun konteks, shot aksi mengantisipasi gerak, dan dialog bisa beralih dari pembicara ke reaksi lawan bicara. Benda bergerak dapat menjadi fokus cerita.
- Sesuaikan framing dengan posisi subtitle. Simulasikan perpindahan fokus dengan pelunakan ringan pada Mode penuh dan potongan yang lebih stabil saat Kurangi gerakan aktif.
- Sinkronkan Panduan AI V168 dan database aset V1. Uji Chromium mencakup 87 naskah resmi, 8 skenario tambahan, peralihan shot, framing subtitle, dan kestabilan saat timeline dilompat.

## V188 — Cinematic Lighting

- Gunakan campuran cahaya sekitar, lampu, jendela, dan sorot untuk warna volume karakter. Kurangi gerakan meredam denyut sumber cahaya.
- Arahkan bayangan lunak objek menjauhi sumber cahaya dan pertahankan bayangan kontak kaki saat menapak. Mode hemat memakai bayangan kontak dengan biaya render lebih rendah.
- Sinkronkan Panduan AI V167 dan database aset V1. Uji Chromium mencakup 87 naskah resmi, 8 skenario tambahan, arah bayangan, objek bergerak, dan kestabilan saat timeline dilompat.

## V187 — Depth & Perspective

- Tambahkan arah `menjauh` dan `mendekat` untuk jalan atau lari di taman, lapangan, jalan desa, sawah, dan gunung. Bidang tanah, skala, tumpuan, dan urutan penggambaran mengikuti kedalaman yang berlanjut antaradegan pada latar yang sama.
- Beri lapisan langit dan pemandangan jauh laju parallax berbeda. Kurangi gerakan dan Mode hemat menonaktifkan tambahan parallax dari kamera.
- Sinkronkan Panduan AI V166 dan database aset V1. Uji Chromium mencakup 87 naskah resmi, 8 skenario tambahan, perjalanan jauh/dekat, kontinuitas, dan lapisan objek.

## V186 — Lingkungan Responsif

- Tambahkan percikan hujan, jejak debu dan salju dari langkah serta roda, dan gerak dedaunan saat karakter lewat. Permukaan mengering secara bertahap saat cuaca berubah pada latar yang sama.
- Potong garis hujan di area yang terlindung payung. Bayangan dan sasaran kamera mengikuti benda yang bergerak. Efek kontak mengikuti pengaturan Kurangi gerakan.
- Sinkronkan Panduan AI V165 dan database aset V1. Chromium lulus 87 naskah lama, 8 skenario tambahan, serta uji cuaca, perpindahan timeline, kamera, dan bayangan. Safari di iPhone belum diuji langsung.

## V185 — Kendaraan dan Interaksi Hewan

- Tambahkan gerak dan putaran roda pada taksi, motor skuter, dan sepeda BMX. Karakter dapat mengendarai skuter atau BMX. Pintu taksi dapat dibuka dan ditutup.
- Tambahkan opsi elus pada kucing, anjing, dan kelinci yang diam. Hewan bereaksi dengan gerakan kepala dan ekor.
- Sinkronkan Panduan AI V164 dan database aset V1. Chromium lulus 87 naskah lama, 8 skenario tambahan, serta uji perjalanan, status pintu, dan reaksi hewan.

## V184 — Object Physics & States

- Tambahkan opsi benda jatuh, memantul, terangkat, terdorong, dan tertarik. Gerak mendatar dibatasi tepi panggung dan benda padat yang sejalur.
- Simpan posisi akhir benda pada latar yang sama. Gelas kopi besar mendukung kondisi pecah setelah menyentuh lantai.
- Sinkronkan Panduan AI V163 dan database aset V1. Chromium lulus 87 naskah lama, 8 skenario tambahan, serta uji rintangan, pantulan, dan kontinuitas kondisi benda.

## V183 — Precision Interaction

- Gunakan posisi bahu dari rig aktual untuk menyelesaikan kontak tangan depan, termasuk saat torso berputar dan tangan aktif berpindah sisi.
- Bantu jangkauan satu tangan melalui penyesuaian bahu dan siku yang bertahap dengan tumpuan pinggul dan kaki tetap mengikuti pose.
- Sinkronkan Panduan AI V162 dan database aset V1. Chromium lulus 87 naskah lama, 8 skenario tambahan, serta uji jangkauan tangan dan tumpuan kursi.

## V182 — Multi-Angle Character

- Tambahkan sudut tiga perempat kiri dan kanan, tampak belakang, serta profil menoleh lewat bahu kiri dan kanan.
- Baurkan perubahan sudut pada karakter yang berlanjut di latar sama. Tampilan baru memakai rig Stickman 2D, pakaian, dan properti dari definisi karakter yang sama.
- Sertakan lima SVG sudut tambahan per karakter dalam database aset V1 dan paket SVG. Panduan AI V161 mendokumentasikan sintaks sudut dan pemakaiannya dalam rangkaian aksi.
- Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan 25 sampel uji transisi khusus. Safari di iPhone belum diuji langsung.

## V181 — Advanced Dialogue Acting

- Kenali petunjuk arah, pertanyaan, ajakan, penolakan, dan dukungan dari teks untuk memilih gestur.
- Bedakan penekanan tangan, jeda reflektif, dan waktu respons pendengar. Gestur manual dan sinkronisasi audio tetap berlaku.
- Sinkronkan database aset V1 dan Panduan AI V160. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji akting dialog.

## V180 — Emotional Body Language

- Bedakan bahasa tubuh sedih, bangga, gugup, dan marah pada pose, bahu, kepala, lengan, dan langkah. Intensitas ekspresi memengaruhi kekuatan postur.
- Baurkan perubahan postur sepanjang cue lama maupun baru. Pose duduk mendapat aksen ringan melalui jalur kontak kursi yang sama.
- Sinkronkan database aset V1 dan Panduan AI V159. Chromium lulus 87 naskah resmi, 8 skenario tambahan, dan uji pose terarah.

## V179 — Advanced Facial Animation

- Tambahkan tiga tingkat intensitas untuk 40 preset. Gunakan `~halus`, `~normal`, atau `~kuat` pada cue ekspresi. Naskah lama memakai intensitas normal.
- Campurkan dua ekspresi dengan `+`, misalnya `bingung+cemas~halus`. Ekspresi pertama menentukan perilaku karakter dan simbol. Ekspresi kedua memberi nuansa pada wajah.
- Koordinasikan transisi mata, alis, dan mulut. Tambahkan aksen singkat berbasis waktu naskah dengan dukungan pengaturan Kurangi gerakan.
- Sinkronkan database aset V1 dan Panduan AI V158. ID aset dan format naskah lama tetap kompatibel.
- Uji 87 naskah resmi dan 8 skenario tambahan di Chromium dengan 944 sampel frame per versi. Uji 240 kombinasi preset, intensitas, dan sudut wajah serta sinkron mulut dengan WAV lokal. Safari iPhone belum diuji langsung.
- Simpan V178 sebagai versi pembanding pada commit `4dce26a4af8d65e84d4b0071ff92f6346b537ac4`.

## V178 — Living Idle System

- Tambahkan variasi napas, kedipan, perubahan tumpuan lewat kemiringan tubuh, serta gerakan kecil kepala dan bahu saat karakter diam, berdiri, atau duduk.
- Gunakan waktu naskah dan fase per karakter agar gerakan idle konsisten saat timeline dilompat dan saat video dirender.
- Beri ruang untuk dialog, properti, dan interaksi yang sudah ada. Gerakan idle tambahan mengikuti preferensi perangkat untuk mengurangi gerakan.
- Sinkronkan Panduan AI V157 dan sampel gerakan idle di database aset V1. Format naskah dan ID aset tetap kompatibel.
- Uji 87 naskah resmi dan 8 skenario tambahan di Chromium, dengan 944 sampel frame. Uji khusus juga memeriksa tumpuan, kedipan, perpindahan timeline, dan pengaturan pengurangan gerakan. Safari iPhone belum diuji langsung.
- Simpan V177 sebagai versi pembanding pada commit `80106385203809afad25eada88689b23192a4e84`.

## V177 — Seamless Transitions

- Sesuaikan waktu transisi pose bebas untuk perubahan aksi dalam latar yang sama. Duduk ke berdiri dan perubahan menuju atau dari jongkok mendapat waktu tambahan. Potongan sangat pendek tetap menggunakan transisi lama.
- Gunakan kurva peralihan halus yang konsisten pada proyeksi satu tubuh untuk tampak depan dan samping.
- Pertahankan format naskah, ID aset, serta pemecah kontak dan jalur gerakan yang sudah ada. Database aset V1 dan panduan AI V156 memakai katalog yang sama dari aplikasi.
- Uji 87 naskah resmi dari V175 dan 6 skenario tambahan pada Chromium. Pemeriksaan mencakup 234 segmen dan 936 sampel frame per versi pembanding. Safari iPhone belum diuji langsung.
- Versi pembanding V176 tersimpan pada commit `3823673ccde6e01e77e14ef01486bb0cdeff2ac8`.
