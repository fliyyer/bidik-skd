import type { QuestionData } from "../../types/domain";
import { visuals } from "./visuals";

const table = (rows: (string | number)[][]) =>
  `<span class="dataGrid" role="table" style="--cols:${rows[0].length}">${rows.map((row, i) => `<span role="row">${row.map((x) => `<span role="${i ? "cell" : "columnheader"}">${x}</span>`).join("")}</span>`).join("")}</span>`;
const set: (QuestionData & {
  id: string;
  ref: number;
  level: number;
  title: string;
  tip: string;
})[] = [];
function add(
  ref: number,
  topic: number,
  title: string,
  tip: string,
  text: string,
  answer: string,
  solution: string,
  correct: string,
  ...others: (string | string[])[]
) {
  const key = "ABCDE".indexOf(answer);
  const options = others.map((row) =>
    typeof row === "string" ? row.split("|") : row,
  );
  options.splice(key, 0, [correct, solution]);
  set.push({
    ref,
    topic,
    title,
    tip,
    text,
    key,
    options,
    id: "paket-" + ref,
    level: [32, 34, 35, 37, 41, 42, 43, 44, 55].includes(ref) ? 1 : 2,
  });
}

add(
  31,
  1,
  "Dua usulan, satu bukti",
  "Pasangkan fakta dengan tindakan yang benar-benar diuji. Tujuan bersama saja belum membedakan dua usulan.",
  "<b>Argumen pertama</b> · Memisahkan jalur pengembalian buku dari jalur peminjaman akan mempersingkat antrean perpustakaan.<br><b>Argumen kedua</b> · Memperpanjang jam buka akan mengurangi antrean karena kunjungan lebih tersebar.<br><br>Selama uji coba sebulan, jam buka dan jumlah petugas tetap. Setelah kedua layanan menempati jalur berbeda, waktu tunggu rata-rata turun dari 14 menjadi 8 menit pada jumlah pengunjung yang sebanding.<br><br>Apa pengaruh temuan tersebut terhadap kedua argumen?",
  "D",
  "Yang berubah hanya pemisahan jalur. Turunnya waktu tunggu sesuai prediksi pertama. Jam buka tetap, sehingga pengaruh perpanjangan waktu belum diuji.",
  "Memperkuat argumen pertama",
  "Memperlemah argumen pertama|Waktu tunggu justru turun.",
  "Memperkuat argumen kedua|Jam layanan tidak diubah.",
  "Memperlemah argumen kedua|Keberhasilan satu cara tidak meniadakan cara lain.",
  "Tidak berkaitan dengan kedua argumen|Antrean dan pemisahan jalur diukur langsung.",
);

add(
  32,
  0,
  "Menilai dua simpulan",
  "Tandai satu anggota kelompok “sebagian”, lalu ikuti semua aturan yang berlaku baginya.",
  "Semua peserta pameran kota telah menjalani kurasi. Sebagian anggota koperasi Lestari mengikuti pameran kota.<br><br><b>Simpulan</b><br>(1) Semua anggota koperasi Lestari telah menjalani kurasi.<br>(2) Sebagian anggota koperasi Lestari telah menjalani kurasi.<br><br>Manakah simpulan yang pasti benar?",
  "B",
  "Ambil satu anggota koperasi yang ikut pameran. Ia pasti dikurasi. Anggota lain mungkin tidak ikut dan belum pernah dikurasi. Hanya simpulan kedua yang dijamin.",
  "Hanya simpulan (2)",
  "Hanya simpulan (1)|Keikutsertaan seluruh anggota tidak dinyatakan.",
  "Kedua simpulan pasti benar|Kata sebagian tidak menjamin semua.",
  "Kedua simpulan pasti salah|Simpulan kedua mengikuti premis.",
  "Tidak ada simpulan yang dapat dipastikan|Ada anggota yang ikut dan pasti dikurasi.",
);

add(
  33,
  1,
  "Menguji klaim sebab dan akibat",
  "Cari pembanding yang mengubah faktor utama sambil mempertahankan kondisi lain.",
  "Seorang pengelola kebun menyatakan bahwa peningkatan frekuensi penyiraman selalu mempercepat pertumbuhan bibit cabai. Menurutnya, bibit yang lebih sering disiram akan lebih cepat tinggi karena akar lebih mudah menyerap nutrisi.<br><br>Temuan mana yang paling <b>memperlemah</b> pernyataan tersebut?",
  "E",
  "Jenis bibit, tanah, cahaya, dan total air sama. Ketika frekuensi lebih tinggi justru diikuti pertumbuhan lebih lambat, klaim “selalu mempercepat” terpatahkan.",
  "Pada uji bibit sejenis dengan tanah, cahaya, dan total air harian sama, bibit yang disiram empat kali tumbuh lebih lambat daripada yang disiram dua kali.",
  "Bibit cabai membutuhkan air untuk bertahan hidup.|Kebutuhan air tidak menguji frekuensi.",
  "Tanah di kebun timur lebih gembur daripada tanah di kebun barat.|Tidak ada data pertumbuhan.",
  "Petani lebih sering menyiram ketika musim kemarau.|Kebiasaan petani tidak mengukur hasil.",
  "Bibit yang disiram teratur tumbuh lebih cepat daripada bibit yang kekeringan.|Ini cenderung mendukung manfaat penyiraman.",
);

add(
  34,
  0,
  "Rantai dua syarat",
  "Hapus istilah perantara yang sama. Pertahankan arah dan kuantitas premis.",
  "Setiap kapal yang memasuki zona penelitian telah memiliki izin khusus. Semua kapal yang memiliki izin khusus tercatat di pusat pemantauan laut.<br><br>Simpulan manakah yang pasti benar?",
  "A",
  "Masuk zona → memiliki izin → tercatat. Pusat pemantauan mungkin juga mencatat kapal di luar zona.",
  "Semua kapal yang memasuki zona penelitian tercatat di pusat pemantauan laut.",
  "Setiap kapal yang tercatat memasuki zona penelitian.|Arah rantainya terbalik.",
  "Sebagian kapal yang masuk zona tidak tercatat.|Melanggar kedua premis.",
  "Semua kapal di luar zona tidak memiliki izin khusus.|Pemilik izin bisa saja belum memasuki zona.",
  "Setiap kapal yang tercatat pasti memiliki izin khusus.|Pencatatan tidak menjamin izin.",
);

add(
  35,
  1,
  "Analogi hubungan kata",
  "Buat satu kalimat penghubung, kemudian uji kedua kata dalam urutan yang sama.",
  "VAKSINASI : INFEKSI = …",
  "C",
  "Vaksinasi dilakukan untuk menurunkan risiko infeksi. Pemasangan penangkal petir dilakukan untuk menurunkan risiko kerusakan akibat sambaran. Keduanya tindakan pencegahan.",
  "Pemasangan penangkal petir : kerusakan akibat sambaran",
  "Diagnosis : gejala|Diagnosis mengenali penyakit dari gejala.",
  "Evakuasi : pengungsi|Pengungsi adalah orang yang dibantu.",
  "Rehabilitasi : cedera|Rehabilitasi dilakukan setelah cedera.",
  "Pemeriksaan : laporan|Laporan bisa menjadi hasil pemeriksaan.",
);

add(
  36,
  1,
  "Analogi kendali berlawanan",
  "Temukan dua tindakan dengan efek berlawanan terhadap satu besaran.",
  "Operator waduk mengatur tinggi muka air dengan membuka saluran masuk atau saluran pembuangan. Hubungan yang paling sepadan terdapat pada kalimat …",
  "E",
  "Saluran masuk menaikkan tinggi air, saluran keluar menurunkannya. Pemanas dan pendingin juga mengubah satu besaran, yaitu suhu, ke arah berlawanan.",
  "Teknisi menyalakan pemanas atau pendingin untuk menjaga suhu ruang inkubasi.",
  "Koki mencampur gula dan tepung untuk membuat adonan.|Dua bahan digabungkan.",
  "Pelukis memakai kuas dan kanvas untuk melukis.|Ini alat dan media.",
  "Penjaga memakai teropong dan kamera untuk mengamati satwa.|Kedua alat mendukung pengamatan.",
  "Petugas menimbang lalu mencatat berat paket.|Dua tahap berurutan tidak mengubah berat.",
);

add(
  37,
  3,
  "Estimasi hasil pecahan",
  "Cari kelipatan penyebut yang dekat. Batasi galat sebelum memilih opsi.",
  "Nilai yang paling mendekati hasil perhitungan berikut adalah …<span class='fraction'><span>743 × 58</span><span>31</span></span>",
  "B",
  "744 = 24 × 31. Hasilnya 24 × 58 − 58/31 = 1.392 − 1,87 ≈ 1.390,13. Selisih terhadap 1.400 kurang dari 10.",
  "1.400",
  "1.200|Bahkan 23 × 58 sudah 1.334.",
  "1.300|Nilai ini sekitar 90 di bawah hasil.",
  "1.500|Taksiran atas 1.392 jauh lebih dekat ke 1.400.",
  "1.600|Hasilnya lebih kecil dari 1.392.",
);

add(
  38,
  4,
  "Deret dengan indeks meloncat",
  "Bagi perubahan nilai dengan jarak indeks. Uji lagi pada dua baris lain.",
  "Perhatikan hubungan linear antara nomor suku dan nilainya pada tabel berikut." +
    table([
      ["Nomor suku", "Nilai"],
      [2, 9],
      [5, 24],
      [9, 44],
      [14, 69],
      [20, 99],
      [27, 134],
      [35, 174],
      [44, "?"],
    ]) +
    "Berapa nilai suku ke-44?",
  "E",
  "Dari indeks 2 ke 5 nilainya bertambah 15 dalam 3 langkah. Dari 5 ke 9 bertambah 20 dalam 4 langkah. Jadi setiap langkah menambah 5. Sembilan langkah setelah 174 menghasilkan 174 + 45 = 219.",
  "219",
  "209|Ini nilai suku ke-42.",
  "214|Kurang satu langkah.",
  "220|Rumusnya 5n − 1, bukan 5n.",
  "224|Kelebihan satu langkah.",
);

add(
  39,
  4,
  "Pola kuadrat satu masukan",
  "Bagi hasil dengan masukan yang tidak nol dan periksa selisihnya.",
  "Perhatikan pola bilangan pada tabel. Gunakan hubungan kuadrat yang sama untuk setiap baris." +
    table([
      ["P", "Q"],
      [2, 12],
      [4, 32],
      [7, 77],
      [9, 117],
      [12, "?"],
    ]) +
    "Nilai pengganti tanda tanya adalah …",
  "A",
  "Q ÷ P menghasilkan 6, 8, 11, 13. Setiap hasil empat lebih besar dari P. Maka Q = P(P + 4). Untuk P = 12 diperoleh 12 × 16 = 192.",
  "192",
  "144|Hanya menghitung kuadrat 12.",
  "156|Ini hasil 12 × 13.",
  "168|Selisih faktor seharusnya empat.",
  "180|Faktor kedua seharusnya 16.",
);

add(
  40,
  4,
  "Pola operasi dua kolom",
  "Kenali hasil yang dekat dengan kuadrat. Periksa apakah selisihnya cocok dengan kolom lain.",
  "Setiap baris mengikuti aturan yang sama. Tentukan nilai x." +
    table([
      ["M", "N", "Hasil"],
      [6, 7, "x"],
      [3, 4, 13],
      [8, 9, 73],
      [5, 6, 31],
      [7, 10, 93],
    ]),
  "D",
  "16 − 3 = 13, 81 − 8 = 73, 36 − 5 = 31 dan 100 − 7 = 93. Aturannya N² − M. Jadi x = 49 − 6 = 43.",
  "43",
  "29|Kuadrat yang dipakai berasal dari kolom kedua.",
  "36|Ini hanya kuadrat kolom pertama.",
  "42|Perkalian M dan N gagal pada baris lain.",
  "55|Kolom pertama dikurangkan dari kuadrat kedua.",
);

function compare(
  ref: number,
  topic: number,
  title: string,
  tip: string,
  text: string,
  rows: number[][],
  key: number,
) {
  const options = rows.map(([a, b, c, d], i) => {
    const left = ref === 42 ? a * b : a / b,
      right = ref === 41 ? c / d : c * d;
    return [
      a +
        (ref === 42 ? " × " : " ÷ ") +
        b +
        " dan " +
        c +
        (ref === 41 ? " ÷ " : " × ") +
        d,
      i === key
        ? `Nilai kiri dan kanan sama-sama ${left}. ${ref === 41 ? "Uji balik dengan mengalikan hasil dengan kedua pembagi." : ref === 42 ? "Faktor yang membesar diimbangi oleh faktor lain yang mengecil." : "Kalikan hasil perkalian dengan pembagi untuk memeriksa bilangan awal."}`
        : `Ruas kiri bernilai ${left}, ruas kanan ${right}.`,
    ];
  });
  const [choice, solution] = options.splice(key, 1)[0];
  add(ref, topic, title, tip, text, "ABCDE"[key], solution, choice, ...options);
}
compare(
  41,
  5,
  "Dua hasil bagi",
  "Hitung satu pembagian, lalu uji hasilnya dengan pembagi kedua.",
  "Dua gudang membagikan paket benih secara merata kepada kelompok tani. Pasangan pembagian mana yang memberikan jumlah paket sama per kelompok?",
  [
    [960, 24, 1260, 28],
    [1320, 30, 1512, 36],
    [1152, 24, 1680, 35],
    [1728, 36, 1560, 30],
    [1800, 40, 1936, 44],
  ],
  2,
);
compare(
  42,
  5,
  "Dua hasil kali",
  "Jika faktor pertama naik dua kali, faktor kedua harus turun menjadi separuh agar total tetap.",
  "Pabrik tekstil memproduksi kain dalam beberapa gulungan. Pasangan jumlah gulungan dan panjang per gulungan mana yang menghasilkan panjang total yang sama?",
  [
    [28, 45, 35, 36],
    [32, 42, 36, 38],
    [48, 24, 40, 30],
    [25, 54, 30, 46],
    [27, 48, 32, 42],
  ],
  0,
);
compare(
  43,
  3,
  "Pembagian dan perkalian",
  "Mulai dari perkalian yang mudah. Kalikan hasil dengan pembagi di ruas kiri.",
  "Petugas ekspedisi memeriksa kesetaraan dua perhitungan jumlah kotak. Pasangan operasi mana yang memberikan nilai sama?",
  [
    [864, 18, 13, 4],
    [1176, 21, 12, 5],
    [1536, 24, 15, 4],
    [1620, 27, 14, 4],
    [1344, 21, 16, 4],
  ],
  4,
);

add(
  44,
  6,
  "Perubahan kapasitas",
  "Gunakan selisih poin persentase dengan titik awal yang sama.",
  "Ruang penyimpanan server mula-mula terpakai 15%. Setelah 960 GB data diunggah, pemakaian menjadi 35%. Jika tidak ada data yang dihapus dan kapasitas tetap, berapa total data yang perlu diunggah sejak kondisi awal agar pemakaian mencapai 70%?",
  "B",
  "Kenaikan 20 poin setara 960 GB, jadi setiap poin setara 48 GB. Dari 15% ke 70% ada 55 poin. Total unggahan = 55 × 48 = 2.640 GB.",
  "2.640 GB",
  "1.680 GB|Hanya menghitung dari 35% ke 70%.",
  "1.920 GB|Ini kenaikan 40 poin.",
  "3.360 GB|Ini isi akhir termasuk data awal.",
  "4.800 GB|Ini seluruh kapasitas server.",
);

add(
  45,
  6,
  "Debit bertahap",
  "Pakai KPK durasi sebagai kapasitas dan kurangi laju keluar hanya saat saluran dibuka.",
  "Bak pencampur kosong dapat dipenuhi pompa P dalam 8 jam atau pompa Q dalam 12 jam. Katup pembuangan dapat mengosongkan bak penuh dalam 24 jam. Kedua pompa dinyalakan bersamaan. Dua jam kemudian katup pembuangan ikut dibuka tanpa mematikan pompa. Semua laju tetap. Berapa lama sejak awal sampai bak penuh?",
  "D",
  "Ambil kapasitas 24 unit. Kedua pompa memasukkan 3 + 2 = 5 unit per jam. Dua jam pertama menghasilkan 10 unit. Setelah katup terbuka, laju bersih 4 unit per jam. Sisa 14 unit perlu 3,5 jam. Total 5 jam 30 menit.",
  "5 jam 30 menit",
  "3 jam 30 menit|Belum menambahkan dua jam pertama.",
  "4 jam 48 menit|Ini waktu tanpa pembuangan.",
  "5 jam|Dalam lima jam baru terkumpul 22 unit.",
  "6 jam|Ini waktu jika katup dibuka sejak awal.",
);
export const labels = [
  "Hanya pernyataan (1) yang cukup.",
  "Hanya pernyataan (2) yang cukup.",
  "Kedua pernyataan harus digabung. Masing-masing belum cukup.",
  "Setiap pernyataan cukup secara mandiri.",
  "Kedua pernyataan digabung pun belum cukup.",
];
function data(
  ref: number,
  topic: number,
  title: string,
  tip: string,
  ask: string,
  one: string,
  two: string,
  k: number,
  a: string,
  b: string,
  both: string,
) {
  const explanation = [a, b, both].join(" ");
  const reasons = [
    k === 1 || k === 2 || k === 4 ? a : b,
    k === 0 || k === 2 || k === 4 ? b : a,
    k === 4 ? both : k === 1 ? b : a,
    k === 0 ? b : a,
    both,
  ];
  add(
    ref,
    topic,
    title,
    tip,
    ask +
      '<span class="givens"><span><b>1</b>' +
      one +
      "</span><span><b>2</b>" +
      two +
      "</span></span>Informasi mana yang cukup untuk menjawab pertanyaan di atas?",
    "ABCDE"[k],
    explanation,
    labels[k],
    ...labels.flatMap((label, i) => (i === k ? [] : [[label, reasons[i]]])),
  );
}
data(
  46,
  6,
  "Kecukupan data · perjalanan",
  "Jam keberangkatan saja belum menunjukkan durasi.",
  "Dua kapal patroli bergerak dengan kecepatan tetap tanpa berhenti." +
    table([
      ["Kapal", "Waktu tempuh", "Kecepatan"],
      ["Sagara", "t jam", "24 km/jam"],
      ["Nusa", "4 jam", "36 km/jam"],
    ]) +
    "Berapa jarak yang ditempuh Sagara?",
  "Sagara berangkat pukul 06.30.",
  "Jarak tempuh Sagara tiga perempat jarak tempuh Nusa.",
  1,
  "Tanpa waktu tiba, durasi Sagara belum diketahui.",
  "Nusa menempuh 36 × 4 = 144 km. Tiga perempat jaraknya adalah 108 km.",
  "Jarak Sagara sudah pasti dari pernyataan kedua saja.",
);
data(
  47,
  5,
  "Kecukupan data · ekspresi",
  "Bandingkan koefisien dengan target sebelum menyelesaikan variabel.",
  "Untuk bilangan real p dan q, berapakah nilai 2p + 5q?",
  "6p + 15q = 54.",
  "4p + 10q = 36.",
  3,
  "Persamaan pertama dibagi 3 langsung menghasilkan 2p + 5q = 18.",
  "Persamaan kedua dibagi 2 juga menghasilkan 18.",
  "Kedua persamaan sebanding, tetapi masing-masing sudah mengunci target.",
);
data(
  48,
  6,
  "Kecukupan data · kapasitas tim",
  "Bandingkan kapasitas di batas waktu dengan beban kerja.",
  "Dua regu menandai jalur pendakian. Setiap anggota bekerja dengan laju tetap yang sama." +
    table([
      ["Regu", "Petugas", "Durasi"],
      ["Utara", 12, "10 hari"],
      ["Selatan", "m", "t hari"],
    ]) +
    "Apakah regu Selatan dapat menyelesaikan tugasnya paling lama 9 hari?",
  "Regu Selatan terdiri dari 15 orang.",
  "Beban kerja regu Selatan 25% lebih besar daripada regu Utara.",
  2,
  "Jumlah petugas saja tidak memberi besarnya tugas.",
  "Beban Selatan adalah 1,25 × 120 = 150 orang-hari, tetapi jumlah petugas belum diketahui dari data ini saja.",
  "Gabungkan keduanya. Durasi 150 ÷ 15 = 10 hari. Jawaban pasti “tidak” berarti datanya cukup.",
);
data(
  49,
  5,
  "Kecukupan data · hasil produksi",
  "Tanyakan apakah data mengunci jumlah orang, produktivitas, atau langsung hasil kali.",
  "Percetakan P memiliki 84 operator yang masing-masing mencetak 15 poster per jam. Percetakan Q memiliki m operator dengan laju n poster per operator per jam. Berapa total poster yang dihasilkan Q setiap jam?",
  "Rasio jumlah operator P dan Q adalah 7 : 5.",
  "Laju tiap operator Q dua poster per jam lebih tinggi daripada operator P.",
  2,
  "Rasio memberi m = 84 × 5/7 = 60, tetapi n masih bebas.",
  "Pernyataan kedua memberi n = 17 tanpa jumlah operator.",
  "Bersama-sama, hasil Q = 60 × 17 = 1.020 poster per jam.",
);
data(
  50,
  6,
  "Kecukupan data · mesin identik",
  "Pada pertanyaan “kurang dari”, tepat di batas berarti tidak.",
  "Sebuah bengkel menambah empat mesin pemotong identik untuk menyelesaikan satu pesanan. Semua mesin bekerja serentak dengan laju tetap. Dapatkah pesanan tersebut selesai dalam waktu kurang dari 9 jam?",
  "Pesanan itu terdiri atas 1.800 lembar logam.",
  "Sebelum penambahan, delapan mesin menyelesaikan pesanan yang sama dalam 13,5 jam.",
  1,
  "Jumlah lembar saja tidak memberi laju mesin.",
  "Beban = 8 × 13,5 = 108 mesin-jam. Sesudah penambahan, 12 mesin perlu 9 jam.",
  "Waktu tepat 9 jam tidak memenuhi syarat kurang dari 9 jam. Pernyataan kedua cukup.",
);
data(
  51,
  6,
  "Kecukupan data · anggaran",
  "Rasio dan persentase bisa menyatakan hubungan yang sama. Cari nominal tetap.",
  "Anggaran lokakarya hanya mencakup biaya transportasi dan penginapan. Berapa total anggarannya?",
  "Biaya penginapan 50% lebih tinggi daripada biaya transportasi.",
  "Perbandingan biaya transportasi dengan penginapan adalah 2 : 3.",
  4,
  "Jika transportasi x, penginapan 1,5x. Nilai x belum diketahui.",
  "Rasio 2 : 3 memberi hubungan identik tanpa nominal.",
  "Biaya Rp2 juta dan Rp3 juta atau Rp4 juta dan Rp6 juta sama-sama cocok. Totalnya bisa Rp5 juta atau Rp10 juta.",
);
data(
  52,
  6,
  "Kecukupan data · saluran",
  "Jumlah saluran × waktu sebanding dengan volume jika debit per saluran sama.",
  "Dua reservoir kosong diisi melalui saluran dengan debit identik dan tetap." +
    table([
      ["Reservoir", "Saluran", "Waktu penuh"],
      ["Barat", 4, "18 menit"],
      ["Timur", "k", "t menit"],
    ]) +
    "Apakah reservoir Timur penuh dalam waktu paling lama 15 menit?",
  "Timur memakai enam saluran dan volumenya 25% lebih besar dari Barat.",
  "Reservoir Timur memakai dua saluran lebih banyak daripada Barat.",
  0,
  "Volume Barat setara 72 saluran-menit. Timur memerlukan 1,25 × 72 = 90 saluran-menit. Enam saluran memerlukan 15 menit.",
  "Jumlah saluran saja tidak menentukan volume Timur.",
  "Pernyataan pertama memastikan jawaban “ya”, termasuk waktu tepat 15 menit.",
);
data(
  101,
  5,
  "Kecukupan data · uji ulang",
  "Setelah mencoba (1), tutup pernyataan itu dan mulai lagi dari soal utama untuk menguji (2).",
  "Berapakah nilai 2a + b?",
  "a − b = 2",
  "6a + 3b = 21",
  1,
  "Target menjadi 3b + 4 yang belum tetap.",
  "Bagi 3, langsung diperoleh 2a + b = 7.",
  "Hanya (2) diperlukan.",
);
data(
  102,
  5,
  "Kecukupan data · dua jalur",
  "Tetap uji pernyataan kedua walaupun yang pertama sudah cukup. Keduanya bisa cukup secara mandiri.",
  "Sebuah persegi memiliki sisi positif. Berapa panjang sisinya?",
  "Kelilingnya 36 cm.",
  "Luasnya 81 cm².",
  3,
  "36 ÷ 4 = 9 cm.",
  "Akar positif 81 adalah 9 cm.",
  "Setiap pernyataan menentukan jawaban sendiri.",
);
add(
  53,
  2,
  "Jadwal dengan kategori dan urutan",
  "Kunci pasangan kategori dahulu, kemudian tempelkan acara yang berurutan.",
  "Panitia menyusun lima sesi pelatihan. Setiap sesi berlangsung satu kali." +
    table([
      ["Sesi", "Jenis"],
      ["Riset, Olah Data", "Praktik"],
      ["Etika, Keamanan", "Diskusi"],
      ["Presentasi", "Evaluasi"],
    ]) +
    "Sesi pertama dan keempat berjenis sama. Etika berlangsung pertama. Riset tepat sebelum Keamanan. Presentasi berlangsung setelah Keamanan. Urutan yang memenuhi seluruh ketentuan adalah …",
  "C",
  "Etika di awal memaksa Keamanan di posisi keempat karena keduanya diskusi. Riset tepat sebelumnya, jadi ketiga. Presentasi kelima dan Olah Data mengisi posisi kedua.",
  "Etika – Olah Data – Riset – Keamanan – Presentasi",
  "Etika – Riset – Keamanan – Olah Data – Presentasi|Sesi keempat bukan diskusi.",
  "Etika – Presentasi – Riset – Keamanan – Olah Data|Presentasi mendahului Keamanan.",
  "Etika – Riset – Olah Data – Keamanan – Presentasi|Riset tidak tepat sebelum Keamanan.",
  "Keamanan – Olah Data – Riset – Etika – Presentasi|Etika harus di posisi pertama.",
);

const seats = ["Nadia", "Bima", "Reno", "Sari", "Fajar", "Tari"];
add(
  54,
  2,
  "Meja bundar menghadap pusat",
  "Dari kursi paling atas, tangan kanan orang yang menghadap pusat menunjuk ke kiri layar.",
  "Nadia, Bima, Reno, Sari, Fajar, dan Tari duduk mengelilingi meja bundar berjarak sama. Semua menghadap pusat meja.<br><br>• Sari berhadapan dengan Nadia.<br>• Tari tepat di kanan Nadia.<br>• Reno duduk tepat di antara Sari dan Bima, berdampingan dengan keduanya.<br><br>Pernyataan yang pasti benar adalah …",
  "A",
  "Tempatkan Nadia di atas, Sari di bawah dan Tari di kiri atas. Jika Reno di kiri bawah, Bima harus menempati kursi Tari. Jadi Reno di kanan bawah dan Bima di kanan atas. Kursi tersisa di kiri bawah untuk Fajar.",
  "Bima berhadapan dengan Fajar.",
  "Reno berhadapan dengan Nadia.|Nadia sudah berhadapan dengan Sari.",
  "Tari berdampingan dengan Sari.|Ada Fajar di antara mereka.",
  "Fajar tepat di kanan Nadia.|Posisi itu ditempati Tari.",
  "Bima berdampingan dengan Tari.|Ada Nadia di antara mereka.",
);

add(
  55,
  2,
  "Urutan peristiwa bercabang",
  "Tarik panah dari kejadian lebih awal ke lebih akhir. Untuk mencari yang pertama, cari titik asal semua jalur.",
  "Lima berkas K, L, M, N, dan P diterima pada waktu berbeda. Berkas L diterima setelah N, tetapi sebelum K. Berkas P diterima sebelum M. Berkas N diterima lebih awal daripada P.<br><br>Berkas manakah yang diterima pertama kali?",
  "E",
  "Dua jalurnya N → L → K dan N → P → M. Semua berkas lain berada setelah N. Hubungan L dengan P tidak diperlukan.",
  "Berkas N",
  "Berkas K|K diterima setelah L.",
  "Berkas L|L diterima setelah N.",
  "Berkas M|P mendahului M.",
  "Berkas P|N mendahului P.",
);

add(
  56,
  2,
  "Optimasi paket dalam rentang",
  "Saring kombinasi berdasarkan berat. Bandingkan biaya hanya di antara opsi yang sah.",
  "Sebuah koperasi perlu membeli sedikitnya 180 kg pupuk. Gudang hanya mampu menyimpan kelebihan maksimal 10 kg." +
    table([
      ["Paket", "Berat", "Harga"],
      ["P", "15 kg", "Rp96.000"],
      ["Q", "20 kg", "Rp124.000"],
      ["R", "25 kg", "Rp150.000"],
      ["S", "30 kg", "Rp186.000"],
      ["T", "40 kg", "Rp236.000"],
    ]) +
    "Dari kombinasi yang ditawarkan, manakah yang memenuhi syarat dengan biaya paling rendah?",
  "D",
  "Berat yang diizinkan 180–190 kg. Empat T dan satu Q tepat 180 kg. Biayanya 4 × Rp236.000 + Rp124.000 = Rp1.068.000, paling rendah di antara pilihan yang memenuhi syarat.",
  "4 paket T dan 1 paket Q",
  "3 paket T dan 2 paket R|Total 170 kg, kurang 10 kg.",
  "6 paket S|Berat 180 kg, biaya Rp1.116.000.",
  "5 paket R dan 3 paket Q|Berat 185 kg, biaya Rp1.122.000.",
  "4 paket T dan 2 paket Q|Total 200 kg, melebihi batas.",
);
for (const args of visuals) add(...args);
export const patterns = set.filter((q) => q.ref <= 65);
export const extras = set.filter((q) => q.ref > 65);
export const patternGroups: [string, number[]][] = [
  ["Argumen, simpulan dan analogi", [31, 32, 33, 34, 35, 36]],
  ["Hitungan dan pola tabel", [37, 38, 39, 40, 41, 42, 43, 44, 45]],
  ["Kecukupan data", [46, 47, 48, 49, 50, 51, 52]],
  ["Susunan dan optimasi", [53, 54, 55, 56]],
  ["Figural bertingkat", [57, 58, 59, 60, 61, 62, 63, 64, 65]],
];
export const focusRefs = [31, 32, 33, 44, 46, 48, 53, 57, 63];
export function walkthrough(q: { ref?: number }) {
  if (q.ref === 54)
    return (
      '<span class="seatMap" role="img" aria-label="Kursi searah jarum jam dari atas">' +
      seats
        .map(
          (name, i) =>
            `<span style="left:${50 + 34 * Math.sin((i * Math.PI) / 3)}%;top:${50 - 41 * Math.cos((i * Math.PI) / 3)}%">${name}</span>`,
        )
        .join("") +
      "</span>"
    );
  if (q.ref === 53)
    return table([
      ["Sesi", 1, 2, 3, 4, 5],
      ["Acara", "Etika", "Olah Data", "Riset", "Keamanan", "Presentasi"],
    ]);
  if (q.ref === 56)
    return table([
      ["Paket", "Berat", "Biaya"],
      ["3T + 2R", "170 kg", "Kurang"],
      ["6S", "180 kg", "Rp1.116.000"],
      ["5R + 3Q", "185 kg", "Rp1.122.000"],
      ["4T + Q", "180 kg", "Rp1.068.000"],
      ["4T + 2Q", "200 kg", "Berlebih"],
    ]);
  if (q.ref === 44)
    return table([
      ["Rentang", "Kenaikan", "Unggahan"],
      ["15–35%", "20 poin", "960 GB"],
      ["15–70%", "55 poin", "2.640 GB"],
    ]);
  return "";
}
