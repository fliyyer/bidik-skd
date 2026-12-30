import { topics } from "./topics.js";
const prompts = [
  [
    "Dalam sengketa antarsuku, apa yang perlu dipisahkan terlebih dahulu?",
    "Siapa yang perlu diajak sebelum mengambil keputusan bersama?",
    "Apa yang bisa menyatukan pihak yang berselisih soal balai desa?",
    "Bagaimana menguji apakah kesepakatan menjaga persatuan?",
  ],
  [
    "Bagaimana membedakan koreksi data dari manipulasi?",
    "Apa yang harus diuji ketika diminta mengubah laporan?",
    "Setelah menolak manipulasi, apa tindak lanjutnya?",
  ],
  [
    "Apa tiga hal yang dilindungi dalam bela negara?",
    "Bagaimana membedakan peran warga dan petugas saat darurat?",
    "Apa bentuk rela berkorban selain tugas militer?",
  ],
  [
    "Sila mana yang paling langsung mendasari penghormatan terhadap ibadah?",
    "Sila mana yang menekankan martabat dan perlakuan manusiawi?",
    "Sila mana yang menekankan keutuhan bangsa?",
    "Sila mana yang menilai proses mencapai mufakat?",
    "Sila mana yang menekankan pemerataan akses layanan?",
  ],
  [
    "Apa isi pokok tiga ayat Pasal 1 UUD 1945?",
    "Pasal berapa yang mengatur persamaan kedudukan dan upaya pembelaan negara?",
    "Pasal mana yang membahas jaminan beragama dan usaha pertahanan?",
    "Pasal berapa yang mengatur hak mendapat pendidikan dan bahasa negara?",
  ],
  [
    "Apa implikasi bentuk negara kesatuan bagi provinsi?",
    "Apa ciri republik yang membedakannya dari monarki turun-temurun?",
    "Mengapa dua kota boleh memiliki cara pengelolaan sampah berbeda?",
    "Ketentuan apa yang membatasi perubahan bentuk NKRI?",
  ],
  [
    "Apakah persatuan mengharuskan budaya yang seragam?",
    "Apa yang harus diperiksa saat aturan berlaku sama bagi semua?",
    "Bagaimana mendeteksi hambatan partisipasi?",
    "Siapa yang perlu diajak mencari jalan keluar dari konflik budaya?",
    "Bagaimana menguji hasil dialog tentang keberagaman?",
  ],
  [
    "Apa yang dibaca sebelum mencari bukti dalam paragraf?",
    "Bagaimana menguji cakupan gagasan utama?",
    "Kata apa yang mudah mengubah cakupan simpulan?",
    "Apakah dua peristiwa berurutan membuktikan sebab akibat?",
    "Kapan sebuah simpulan melampaui isi teks?",
  ],
  [
    "Apa perbedaan fungsi bahasa nasional dan bahasa negara?",
    "Mengapa “Bagi peserta diharap hadir” tidak efektif?",
    "Bagaimana memperbaiki penanda jamak dan bentuk yang tidak sejajar?",
    "Apa beda penulisan di sebagai kata depan dan di- sebagai awalan?",
  ],
];
export const cards = topics.flatMap((t, i) =>
  t.points.map(([name, body], j) => ({
    id: i + "-" + j,
    topic: i,
    front: prompts[i][j],
    back: name.replace(/^(\d)  /, "Sila $1 · "),
    body,
  })),
);
