# 🌈 Dunia Edukasi Anak

Game edukasi untuk anak dengan 8 permainan: Berhitung Benda, Tebak Warna, Penjumlahan Ceria, Kartu Memori, Puzzle Gambar, Kenal Huruf, Tebak Bentuk, dan Angka Hilang. Ada 3 tingkat kesulitan, bintang, skor tertinggi, dan pangkat.

## Cara memasang di GitHub Pages

1. Buka [github.com](https://github.com) lalu klik **New repository**. Beri nama, misalnya `dunia-edukasi-anak`, pilih **Public**, lalu **Create repository**.
2. Di halaman repository, klik **uploading an existing file**.
3. Ekstrak file zip, lalu seret **semua isi folder** (bukan folder-nya) ke halaman upload: `index.html`, `sw.js`, `manifest.webmanifest`, `.nojekyll`, folder `assets` dan folder `icons`. Klik **Commit changes**.
4. Buka **Settings → Pages**. Pada **Build and deployment**, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
5. Tunggu 1-2 menit. Game bisa dibuka di `https://NAMA-GITHUB-KAMU.github.io/dunia-edukasi-anak/`.

Catatan: kalau folder tidak ikut terunggah lewat drag and drop, buka tab **Add file → Upload files** dan seret folder `assets` dan `icons` satu per satu.

## Mengubah game nanti

Setelah mengubah file apa pun, ganti angka `VERSI` di `sw.js` (misalnya `edukids-v2`) supaya pemain yang sudah pernah membuka game mendapat versi terbaru.

## Isi folder

| File | Fungsi |
| --- | --- |
| `index.html` | Seluruh kode game |
| `assets/latar.jpg` | Gambar latar |
| `assets/lullaby.mp3` | Musik latar |
| `icons/` | Ikon situs dan ikon aplikasi |
| `manifest.webmanifest`, `sw.js` | Agar game bisa dipasang di layar utama HP dan dibuka offline |
