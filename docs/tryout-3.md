# Paket TryOut 3

Paket di `/tryout/3` berisi 110 soal dengan satu timer 100 menit. Pertanyaan, ilustrasi figural, pilihan, dan penjelasan disusun untuk latihan BidikSKD. Skor pilihan TKP merupakan penilaian latihan dan tidak mewakili kunci resmi BKN.

## Cakupan

Acuan materi adalah dokumen *Kisi-Kisi SKD CPNS 2026* yang tersedia di proyek belajar pengguna. Halaman 1 memuat TIU, halaman 2 TWK, dan halaman 3 TKP. Pembagian per submateri di bawah merupakan pilihan penyusun.

| Nomor | Materi |
| --- | --- |
| 1–15 | Nasionalisme, integritas, bela negara |
| 16–23 | Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika |
| 24–30 | Pemahaman bacaan dan penggunaan bahasa Indonesia |
| 31–42 | Verbal – silogisme, penalaran induktif, analitis |
| 43–56 | Numerik – berhitung, deret angka, perbandingan kuantitatif, soal cerita |
| 57–65 | Figural – serial, analogi gambar, penalaran matriks |
| 66–81 | Adaptasi TIK dan antiradikalisme |
| 82–98 | Profesionalisme dan jejaring kerja |
| 99–110 | Pelayanan publik dan sosial budaya |

## Referensi bentuk soal

Cuplikan video publik digunakan untuk mempelajari bentuk pertanyaan dan pembahasan. Isi paket ditulis secara mandiri.

- [VIRACUN, TWK full penalaran](https://www.youtube.com/watch?v=4dNtEO_iYBs&t=220s) membahas nasionalisme dalam konteks sejarah. [Contoh penerapan pasal](https://www.youtube.com/watch?v=4dNtEO_iYBs&t=850s) memberi acuan untuk menghubungkan norma dengan dampak kebijakan.
- [VIRACUN, model TIU 2026](https://www.youtube.com/watch?v=6724AlCi6pE&t=850s) memberi contoh penyederhanaan operasi hitung. TIU di paket ini dibatasi pada sepuluh submateri di kisi-kisi. Analogi hanya digunakan untuk gambar.
- [Privat Al Faiz, TKP CPNS dan Kedinasan 2026 bagian 1](https://www.youtube.com/watch?v=Xz92Kc0tnsA&t=220s) membahas prioritas profesionalisme. Cuplikan [tanggung jawab di tengah keterbatasan waktu](https://www.youtube.com/watch?v=Xz92Kc0tnsA&t=580s) dan [kerahasiaan informasi](https://www.youtube.com/watch?v=Xz92Kc0tnsA&t=850s) menjadi acuan untuk membedakan pilihan tindakan.

## Pemeliharaan

Di `src/features/tryout/data/to3-*.ts`, setiap baris memuat indeks topik, soal, pembahasan dan lima pilihan. Pilihan pertama adalah kunci TWK/TIU. Pada TKP, urutannya bernilai 5 sampai 1. `to3.ts` menentukan posisi A–E yang tetap per nomor. Setelah paket digunakan, perubahan urutan atau algoritme perlu memperhitungkan riwayat karena pilihan tersimpan sebagai indeks.

Jalankan `npm test` dan `npm run check` dengan Vite di port 5173. Uji antarmuka menjalankan simulasi autentikasi dan pengarsipan. Aturan Firestore memvalidasi nomor paket secara dinamis. Penambahan paket dengan format hasil dan batas skor yang sama tidak memerlukan penerbitan ulang aturan.
