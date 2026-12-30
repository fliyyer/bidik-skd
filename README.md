# BidikSKD

Aplikasi belajar SKD CPNS dengan simulasi tryout dan riwayat hasil otomatis. Menggunakan React 19, Tailwind CSS 4, dan Vite 7. Semua halaman dirender melalui satu root React di `src/main.jsx`. Komponen belajar TWK dan TIU memakai navigasi hash di `src/academy.jsx`. Data materi, soal dan logika penilaian tetap berupa modul JavaScript.

## Struktur proyek

- `src/` memuat komponen React, materi, bank soal, stylesheet, dan tes unit.
- `public/` memuat aset statis.
- `scripts/` memuat pengujian browser dan generator gambar.
- `index.html` memuat titik masuk Vite di `src/main.jsx`.

## Struktur antarmuka

- `src/dashboard.jsx` menampilkan beranda, katalog, koleksi, kalender dan grafik progres.
- `src/study.jsx` dan `src/lesson.jsx` mengatur pembaca materi, sorotan, catatan dan bedah soal.
- `src/twk41.js` berisi 30 soal TWK orisinal untuk latihan `#twk/latihan/part-41` dan simulasi Part 41. Bank acak juga memuat 36 soal TWK sebelumnya.
- `src/tkp.js` memuat paket `#tkp/latihan/lengkap` dan enam topik TKP. Pilihan ditulis dari 5 ke 1 poin lalu dipetakan ke A–E menurut bobot pada setiap soal. `scoreFor` di `src/course.js` menjumlahkan bobot latihan dan simulasi dengan 0 untuk soal kosong.
- `src/TkpGuide.jsx` menampilkan strategi per kategori di `#tkp/materi`. Pembanding 4 dan 5 poin memakai data latihan yang sama tanpa mengubah progres.
- `src/Fundamental.jsx` dan `src/tryout.js` menampilkan materi dan contoh TIU.
- `src/practice.jsx` dan `src/pattern-page.jsx` menangani flashcard, latihan, buku kesalahan dan simulasi.
- `src/tailwind.css` memuat tema, utilitas dan lapisan komponen Tailwind. Aturan bersama memakai `@apply`. Gradien, ilustrasi, properti dinamis dan penyesuaian khusus berada di berkas CSS per modul.
- `html-react-parser` hanya membaca konten terformat dari bank soal lokal. Jangan meneruskan HTML dari pengguna atau basis data eksternal ke parser tanpa sanitasi.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru pada seri 22. Jalankan dari direktori yang berisi package.json.

```sh
npm ci
npm run dev
```

## Deploy statis

Di Vercel atau Netlify, pilih direktori proyek BidikSKD dan preset Vite. Pilih Node.js 22, gunakan `npm ci` saat instalasi, `npm run build` untuk build, dan `dist` untuk direktori publik. Gunakan domain utama atau subdomain karena aset memakai jalur dari akar situs. Navigasi menggunakan hash sehingga halaman materi dapat dimuat ulang tanpa konfigurasi rewrite.

Untuk hosting manual, jalankan perintah berikut dan unggah isi direktori dist ke akar situs setelah memeriksa hasilnya.

```sh
npm run build
npm run preview
```

Riwayat dan progres belajar tersimpan di localStorage per browser dan origin. Data lokal tidak otomatis ikut pindah ke domain baru. Firebase belum diperlukan.

## Pengujian

Jalankan `npm test` untuk tes unit. Untuk tes antarmuka, instal Chromium dengan `npx playwright install chromium`, jalankan Vite di localhost port 5173, lalu jalankan `npm run check` di terminal kedua.
