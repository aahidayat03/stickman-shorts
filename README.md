# Stickman Shorts

## Menjalankan render di server

GitHub Pages menyajikan aplikasi statis untuk ekspor di perangkat. Jalankan aplikasi dengan Node.js 22+, Chromium, dan FFmpeg yang menyediakan encoder `libx264` dan `aac` untuk mengaktifkan render di server.

```sh
npm ci
npx playwright install --with-deps chromium
npm start
```

Server mendengarkan di `127.0.0.1:3000`; `HOST` dan `PORT` dapat diatur di lingkungan deploy. Gunakan root domain di belakang proxy HTTPS dengan autentikasi untuk akses dari perangkat lain. Jika Chromium sudah tersedia di mesin, set `CHROMIUM_PATH` ke executable-nya.

Dari halaman server, buka proyek `.json` atau isi naskah lalu pilih **Render Full HD di server**. Proyek dikirim ke server. Video H.264 dengan audio AAC jika ada dibuat pada 1080 × 1920 dan 30 fps. Durasi maksimal 120 detik. Server memproses satu video sekaligus, dengan maksimal empat proyek menunggu. Buka kembali halaman yang sama di browser yang sama untuk melanjutkan pengecekan. Hasil bisa diunduh selama satu jam setelah render selesai, selama proses server masih berjalan.
