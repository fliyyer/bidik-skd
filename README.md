# BidikSKD

Aplikasi belajar SKD CPNS dengan simulasi tryout dan riwayat hasil otomatis. Menggunakan React 19, Tailwind CSS 4, dan Vite 7. Semua halaman dirender melalui satu root React di `src/main.tsx`. Komponen React memakai TypeScript dan React Router DOM. Login tersedia di `/masuk` dengan layout sendiri. Tautan hash lama dialihkan ke URL baru. Seluruh kode aplikasi, data, konfigurasi Vite dan skrip pengujian menggunakan TypeScript dengan pemeriksaan ketat.

## Struktur proyek

- `src/app/` mengatur routing dan layout utama.
- `src/pages/` memuat halaman untuk setiap rute utama.
- `src/components/` memuat komponen bersama, termasuk navbar dan footer.
- `src/features/` mengelompokkan antarmuka, logika, data, dan tes unit per fitur.
- `src/lib/` memuat integrasi Firebase dan aturan penilaian bersama.
- `src/types/` memuat tipe domain dan deklarasi React.
- `src/styles/` memuat stylesheet dan konfigurasi tema Tailwind.
- `public/` memuat aset statis.
- `scripts/` memuat pengujian browser dan generator gambar.
- `index.html` memuat titik masuk Vite di `src/main.tsx`.

## Paket TryOut

[Paket 3](docs/tryout-3.md) berisi 110 soal latihan HOTS. Label materi tampil di dekat nomor soal pada tryout, latihan dan pembahasan.

## Struktur antarmuka

- `src/features/learning/Dashboard.tsx` menampilkan beranda, katalog, koleksi, kalender dan grafik progres.
- `src/features/learning/Reader.tsx` dan `src/features/learning/Lesson.tsx` mengatur pembaca materi, sorotan, catatan dan bedah soal.
- `src/features/twk/twk41.ts` berisi 30 soal TWK orisinal untuk latihan `/twk/latihan/part-41` dan simulasi Part 41. Bank acak juga memuat 36 soal TWK sebelumnya.
- `src/features/tkp/tkp.ts` memuat paket `/tkp/latihan/lengkap` dan enam topik TKP. Pilihan ditulis dari 5 ke 1 poin lalu dipetakan ke A–E menurut bobot pada setiap soal. `scoreFor` di `src/lib/score.ts` menjumlahkan bobot latihan dan simulasi dengan 0 untuk soal kosong.
- `src/features/tkp/TkpGuide.tsx` menampilkan strategi per kategori di `/tkp/materi`. Pembanding 4 dan 5 poin memakai data latihan yang sama tanpa mengubah progres.
- `src/features/tiu/Fundamental.tsx` dan `src/features/tiu/patterns.ts` menampilkan materi dan contoh TIU.
- `src/features/practice/Practice.tsx` dan `src/features/practice/Patterns.tsx` menangani flashcard, latihan, buku kesalahan dan simulasi.
- `src/styles/tailwind.css` memuat tema, utilitas dan lapisan komponen Tailwind. Aturan bersama memakai `@apply`. Gradien, ilustrasi, properti dinamis dan penyesuaian khusus berada di berkas CSS per modul.
- `html-react-parser` hanya membaca konten terformat dari bank soal lokal. Jangan meneruskan HTML dari pengguna atau basis data eksternal ke parser tanpa sanitasi.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru pada seri 22. Jalankan dari direktori yang berisi package.json.

```sh
npm ci
npm run dev
```

## Deploy statis

### Cloudflare Pages

Hubungkan repositori GitHub ke Pages dan pilih branch produksi `main`.
Pilih preset **React (Vite)**, biarkan direktori proyek di akar repo, gunakan
`npm run build` sebagai perintah build dan `dist` sebagai direktori output.

Di **Settings → Variables and Secrets**, isi keempat variabel `VITE_FIREBASE_*`
yang tertera di `.env.example` dengan konfigurasi Web Firebase. Tambahkan juga
variabel pada lingkungan Preview jika login perlu diuji di preview. Jika versi
Node perlu ditentukan, gunakan `NODE_VERSION=22`. Jalankan deployment baru
setelah mengubah variabel karena Vite membacanya saat build.

### Hosting lain

Di Vercel atau Netlify, pilih direktori proyek BidikSKD dan preset Vite. Pilih Node.js 22, gunakan `npm ci` saat instalasi, `npm run build` untuk build, dan `dist` untuk direktori publik. Gunakan domain utama atau subdomain karena aset memakai jalur dari akar situs. Atur fallback SPA ke `/index.html` untuk rute aplikasi agar URL seperti `/twk/materi` bisa dimuat ulang. Berkas `public/_redirects` memuat rewrite rute aplikasi untuk Cloudflare Pages dan Netlify.

Untuk hosting manual, jalankan perintah berikut dan unggah isi direktori dist ke akar situs setelah memeriksa hasilnya.

```sh
npm run build
npm run preview
```

## Firebase

Daftarkan aplikasi Web di Firebase, aktifkan Authentication Email/Password dan Google di **Authentication → Sign-in method**, lalu siapkan Cloud Firestore. Saat mengaktifkan Google, pilih email dukungan proyek. Tambahkan domain aplikasi ke **Authentication → Settings → Authorized domains**, termasuk `localhost` jika dipakai untuk mencoba login Google secara lokal. Salin `.env.example` ke `.env.local` lalu isi konfigurasi Web dari Project Settings. Masukkan variabel `VITE_FIREBASE_*` yang sama pada pengaturan environment hosting sebelum build.

`firestore.rules` berisi aturan untuk `bidikskdUsers/{uid}/attempts/{attemptId}`. Terapkan aturan ini ke database yang digunakan BidikSKD. Jika database juga dipakai aplikasi lain, gabungkan aturan koleksi BidikSKD dengan aturan lama.

Setelah aturan dinamis diterapkan, paket baru cukup ditambahkan ke katalog aplikasi dengan nomor bulat positif yang unik dan kunci sesi tersendiri. Nama hasil harus berbentuk `Paket TryOut N` dengan ID `toN-<waktu selesai sesi>` berupa angka setelah tanda hubung. Firestore memeriksa konsistensi nomor, nama, dan ID tanpa membaca katalog aplikasi. Tinjau aturan kembali jika format dokumen, batas 110 jawaban, atau rentang nilai berubah.

TO dan riwayat memerlukan akun. Hasil selesai disimpan di Firestore, sedangkan jawaban selama sesi aktif disimpan di browser per akun. Materi dan latihan TWK, TIU, dan TKP bisa dicoba sebagai tamu dengan progres sementara selama halaman terbuka. Setelah masuk, progres belajar tersimpan di browser per akun dan per materi ujian. Progres belajar belum tersinkron antarperangkat. Data lama yang belum terikat ke akun tetap ada di penyimpanan browser asal.

## Pengujian

Jalankan `npm run typecheck` untuk memeriksa TypeScript dan `npm test` untuk tes unit. Untuk tes antarmuka, instal Chromium dengan `npx playwright install chromium`, jalankan Vite di localhost port 5173, lalu jalankan `npm run check` di terminal kedua.
