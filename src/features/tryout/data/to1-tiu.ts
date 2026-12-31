import { assemble } from "./assemble";

export function table(headers: string[], rows: (string | number)[][]) {
  return (
    '<span class="dataGrid" role="table" style="--cols:' +
    headers.length +
    '">' +
    [headers, ...rows]
      .map(
        (row, i) =>
          '<span role="row">' +
          row
            .map(
              (cell) =>
                `<span role="${i ? "cell" : "columnheader"}">${cell}</span>`,
            )
            .join("") +
          "</span>",
      )
      .join("") +
    "</span>"
  );
}

const sufficient = [
  "Hanya (1) yang cukup.",
  "Hanya (2) yang cukup.",
  "Keduanya harus digabung.",
  "Masing-masing cukup.",
  "Keduanya digabung pun belum cukup.",
];

function data(
  ask: string,
  one: string,
  two: string,
  answer: number,
  explanation: string,
) {
  return [
    `${ask}<br><br>(1) ${one}<br>(2) ${two}<br><br>Pernyataan mana yang cukup untuk menjawab pertanyaan?`,
    explanation,
    sufficient[answer],
    ...sufficient.filter((_, i) => i !== answer),
  ];
}

const rows = [
  [
    "Argumen I: Penempatan papan petunjuk di pintu masuk mempercepat warga menemukan loket. Argumen II: Penambahan petugas informasi mempercepat warga menemukan loket. Uji coba memasang papan baru tanpa menambah petugas. Waktu rata-rata untuk menemukan loket turun. Temuan ini …",
    "Papan petunjuk adalah faktor yang berubah. Temuan mendukung argumen I dan belum menguji argumen II.",
    "Memperkuat argumen I.",
    "Memperkuat argumen II.",
    "Memperlemah argumen I.",
    "Memperlemah argumen II.",
    "Tidak berkaitan dengan kedua argumen.",
  ],
  [
    "Semua relawan yang mengemudikan ambulans sudah mengikuti pelatihan keselamatan. Sebagian anggota regu malam mengemudikan ambulans.<br><br>(1) Semua anggota regu malam sudah mengikuti pelatihan keselamatan.<br>(2) Sebagian anggota regu malam sudah mengikuti pelatihan keselamatan.<br><br>Simpulan yang pasti benar adalah …",
    "Anggota regu malam yang mengemudikan ambulans pasti sudah dilatih. Keterangan itu hanya mencakup sebagian regu.",
    "Hanya (2).",
    "Hanya (1).",
    "Keduanya benar.",
    "Keduanya pasti salah.",
    "Keduanya tidak dapat dipastikan.",
  ],
  [
    "Pengelola kursus menyatakan bahwa menambah durasi belajar selalu meningkatkan hasil tes, berapa pun durasi awalnya. Bukti yang paling memperlemah klaim itu adalah …",
    "Pembanding dengan pengajar, bahan, dan kemampuan awal setara menguji pengaruh durasi secara langsung.",
    "Dengan materi, pengajar, dan kemampuan awal setara, kelompok yang belajar lebih lama justru mencatat hasil lebih rendah.",
    "Peserta kursus memilih ruangan yang berbeda.",
    "Kursus ini juga menawarkan modul latihan mandiri.",
    "Peserta yang hadir lebih rajin cenderung menyelesaikan modul.",
    "Kelompok dengan jam tambahan mendapat nilai lebih tinggi.",
  ],
  [
    "Setiap sampel yang masuk laboratorium sudah disegel. Semua sampel yang disegel tercatat dalam daftar pengiriman. Simpulan yang pasti benar adalah …",
    "Masuk laboratorium mengharuskan segel, sedangkan segel mengharuskan pencatatan. Rantai ini tidak bisa dibalik.",
    "Semua sampel yang masuk laboratorium tercatat dalam daftar pengiriman.",
    "Semua sampel tercatat telah masuk laboratorium.",
    "Semua sampel di luar laboratorium tidak tercatat.",
    "Sebagian sampel yang masuk laboratorium belum disegel.",
    "Semua sampel tercatat wajib masuk laboratorium.",
  ],
  [
    "SABUK PENGAMAN : CEDERA = …",
    "Sabuk pengaman membantu mengurangi risiko cedera. Tabir surya membantu mengurangi risiko kulit terbakar.",
    "TABIR SURYA : KULIT TERBAKAR",
    "JAHITAN : LUKA",
    "BATERAI : KAMERA",
    "PERBAN : KAPAS",
    "TERMOMETER : SUHU",
  ],
  [
    "Teknisi menambah atau mengurangi arus agar terang lampu sesuai kebutuhan. Hubungan yang sepadan terdapat pada kalimat …",
    "Dua tindakan mengubah satu besaran ke arah berlawanan. Pemberat yang ditambah atau dilepas mengubah beban dengan cara serupa.",
    "Atlet memasang atau melepas cakram agar beban barbel sesuai target.",
    "Juru masak mencampur bumbu untuk menguatkan rasa.",
    "Pengemudi membaca peta dan papan jalan untuk mencari alamat.",
    "Petugas memeriksa lalu mencatat tinggi air.",
    "Penjahit memakai benang dan jarum untuk memperbaiki pakaian.",
  ],
  [
    "Nilai yang paling dekat dengan hasil 1.023 × 47 ÷ 32 adalah …",
    "1.024 = 32 × 32. Hasilnya 32 × 47 − 47/32 ≈ 1.502,53, sehingga opsi terdekat adalah 1.500.",
    "1.500",
    "1.400",
    "1.450",
    "1.550",
    "1.600",
  ],
  [
    "Nomor suku dan nilainya mengikuti hubungan linear." +
      table(
        ["Suku", "Nilai"],
        [
          [4, 19],
          [7, 40],
          [12, 75],
          [18, 117],
          [24, 159],
          [31, "?"],
        ],
      ) +
      "Nilai suku ke-31 adalah …",
    "Nilai naik 21 setiap tiga indeks. Kenaikan per indeks 7, jadi tujuh indeks setelah suku ke-24 bernilai 159 + 49 = 208.",
    "208",
    "194",
    "201",
    "215",
    "217",
  ],
  [
    "Gunakan aturan kuadrat yang sama pada setiap baris." +
      table(
        ["A", "B"],
        [
          [2, 14],
          [5, 50],
          [8, 104],
          [11, 176],
          [14, "?"],
        ],
      ) +
      "Berapakah nilai B yang hilang?",
    "B/A selalu A + 5. Jadi B = 14 × 19 = 266.",
    "266",
    "196",
    "238",
    "252",
    "280",
  ],
  [
    "Gunakan aturan yang sama pada setiap baris." +
      table(
        ["U", "V", "Hasil"],
        [
          [6, 3, 39],
          [4, 5, 21],
          [9, 4, 85],
          [7, 8, "?"],
        ],
      ) +
      "Nilai yang belum diketahui adalah …",
    "Hasilnya U² + V. Untuk baris terakhir, 7² + 8 = 57.",
    "57",
    "49",
    "56",
    "64",
    "71",
  ],
  [
    "Pasangan pembagian mana yang memberikan hasil sama?",
    "1.470 ÷ 35 dan 1.176 ÷ 28 sama-sama 42.",
    "1.470 ÷ 35 dan 1.176 ÷ 28",
    "1.080 ÷ 24 dan 1.012 ÷ 23",
    "1.560 ÷ 30 dan 1.560 ÷ 26",
    "972 ÷ 27 dan 1.368 ÷ 36",
    "1.728 ÷ 32 dan 1.785 ÷ 35",
  ],
  [
    "Pasangan perkalian mana yang menghasilkan bilangan sama?",
    "44 × 27 dan 33 × 36 sama-sama 1.188.",
    "44 × 27 dan 33 × 36",
    "42 × 26 dan 39 × 29",
    "54 × 18 dan 36 × 26",
    "24 × 52 dan 30 × 40",
    "45 × 26 dan 39 × 32",
  ],
  [
    "Pilih pasangan operasi yang memberikan hasil sama.",
    "1.944 ÷ 27 = 72, sama dengan 8 × 9.",
    "1.944 ÷ 27 dan 8 × 9",
    "1.188 ÷ 22 dan 7 × 8",
    "1.470 ÷ 21 dan 9 × 8",
    "1.760 ÷ 32 dan 6 × 9",
    "1.944 ÷ 36 dan 7 × 9",
  ],
  [
    "Gudang awalnya terisi 22%. Setelah menerima 144 peti, gudang terisi 40%. Kapasitas tetap dan tidak ada peti yang dikeluarkan. Berapa total peti yang harus ditambahkan sejak kondisi awal agar gudang terisi 75%?",
    "Kenaikan 18 poin setara 144 peti, sehingga tiap poin setara delapan peti. Kenaikan 53 poin memerlukan 424 peti.",
    "424",
    "280",
    "400",
    "456",
    "600",
  ],
  [
    "Bak kosong bisa diisi pompa A dalam 6 jam atau pompa B dalam 9 jam. Saluran keluar menguras bak penuh dalam 18 jam. Kedua pompa dinyalakan bersamaan, lalu saluran keluar dibuka satu jam setelahnya. Berapa lama sejak awal bak penuh?",
    "Ambil kapasitas 18 unit. Jam pertama terisi 3 + 2 = 5 unit, lalu laju bersih 4 unit per jam. Sisa 13 unit perlu 3 jam 15 menit. Total 4 jam 15 menit.",
    "4 jam 15 menit",
    "3 jam 15 menit",
    "3 jam 36 menit",
    "4 jam 30 menit",
    "5 jam",
  ],
  data(
    "Dua kendaraan pengangkut bergerak tanpa berhenti. B menempuh 126 km. A bergerak dengan kecepatan tetap 42 km/jam. Berapa jarak tempuh A?",
    "A tiba pukul 10.00.",
    "Jarak A dua pertiga jarak B.",
    1,
    "Waktu tiba saja tidak menentukan durasi. Rasio jarak menentukan hasil: 126 × 2/3 = 84 km.",
  ),
  data(
    "Berapakah nilai 4r − 3s untuk r dan s bilangan real?",
    "12r − 9s = 51.",
    "8r − 6s = 34.",
    3,
    "Bagi persamaan pertama dengan 3 atau persamaan kedua dengan 2. Masing-masing menentukan 4r − 3s = 17.",
  ),
  data(
    "Regu Alfa yang terdiri dari 9 petugas menyelesaikan satu tugas dalam 16 hari. Regu Beta memiliki laju per petugas yang sama. Mampukah regu Beta menyelesaikan tugasnya paling lama 11 hari?",
    "Regu Beta memiliki 14 petugas.",
    "Beban regu Beta 25% lebih besar dari Alfa.",
    2,
    "Alfa mengerjakan 144 petugas-hari, Beta 180. Dengan 14 petugas, 180/14 lebih dari 11 hari. Jumlah petugas atau beban saja belum cukup.",
  ),
  data(
    "Tim A memiliki 56 penyunting dengan laju 11 halaman per orang per jam. Berapa halaman yang diselesaikan tim B dalam satu jam?",
    "Perbandingan jumlah penyunting A dan B adalah 7 : 4.",
    "Penyunting B mengerjakan empat halaman per jam lebih banyak dari penyunting A.",
    2,
    "Data (1) memberi 32 penyunting, data (2) memberi laju 15. Keduanya diperlukan untuk mendapatkan 480 halaman.",
  ),
  data(
    "Percetakan menambah lima mesin identik yang bekerja serentak sejak awal. Apakah satu pesanan dapat selesai dalam waktu kurang dari 8 jam?",
    "Pesanan terdiri dari 2.600 lembar.",
    "Sebelum penambahan, 8 mesin menyelesaikan pesanan yang sama dalam 13 jam.",
    1,
    "Dari (2), beban 8 × 13 = 104 mesin-jam. Setelah penambahan, 104 ÷ 13 = 8 jam, sehingga jawaban pasti tidak. Jumlah lembar saja tidak memberi laju.",
  ),
  data(
    "Anggaran hanya terdiri atas konsumsi dan sewa ruang. Berapakah jumlah keduanya?",
    "Sewa ruang 75% lebih besar dari konsumsi.",
    "Perbandingan konsumsi dan sewa ruang 4 : 7.",
    4,
    "Kedua informasi menetapkan rasio yang sama, tanpa menentukan nominal. Keduanya belum cukup.",
  ),
  data(
    "Tiga saluran identik mengisi tangki P dalam 28 menit. Tangki Q menggunakan saluran dengan debit yang sama. Apakah Q bisa penuh dalam waktu paling lama 20 menit?",
    "Q menggunakan enam saluran dan volumenya 25% lebih besar daripada P.",
    "Jumlah saluran Q dua kali jumlah saluran P.",
    0,
    "Beban P = 84 saluran-menit dan Q = 105. Dengan enam saluran Q penuh dalam 17,5 menit. Jumlah saluran saja tidak menentukan volume.",
  ),
  [
    "Ada lima kegiatan: Arsip dan Inventaris (praktik), Simulasi dan Debat (diskusi), serta Uji (evaluasi). Simulasi berlangsung pertama. Kegiatan pertama dan ketiga sejenis. Inventaris langsung mendahului Debat. Uji langsung mendahului Arsip. Urutan yang sah adalah …",
    "Simulasi pertama membuat Debat ketiga. Inventaris kedua. Dua tempat tersisa ditempati Uji lalu Arsip.",
    "Simulasi, Inventaris, Debat, Uji, Arsip",
    "Simulasi, Arsip, Debat, Uji, Inventaris",
    "Simulasi, Inventaris, Debat, Arsip, Uji",
    "Simulasi, Debat, Inventaris, Uji, Arsip",
    "Simulasi, Uji, Debat, Inventaris, Arsip",
  ],
  [
    "Enam orang menghadap pusat meja bundar. Ika berhadapan dengan Eko. Putri tepat di kiri Ika. Yoga di antara Eko dan Rini dan bersebelahan dengan keduanya. Kursi terakhir ditempati Toni. Pernyataan yang pasti benar adalah …",
    "Tempatkan Ika di atas dan Putri di kanan layar. Eko di bawah. Agar Rini tidak menempati kursi Putri, Yoga di kiri bawah dan Rini di kiri atas. Toni di kanan bawah sehingga berhadapan dengan Rini.",
    "Rini berhadapan dengan Toni.",
    "Yoga berhadapan dengan Ika.",
    "Putri bersebelahan dengan Eko.",
    "Rini duduk tepat di kiri Ika.",
    "Toni berhadapan dengan Eko.",
  ],
  [
    "Paket V tiba sebelum W tetapi setelah X. Paket Y tiba sebelum Z dan setelah X. Semua waktu tiba berbeda. Paket mana yang pasti tiba pertama?",
    "Ada dua rantai X → V → W dan X → Y → Z. X mendahului semuanya.",
    "X",
    "V",
    "W",
    "Y",
    "Z",
  ],
  [
    "Panitia membeli sedikitnya 140 botol dan kelebihan maksimal 10 botol." +
      table(
        ["Paket", "Botol", "Harga"],
        [
          ["P", 16, "Rp78.000"],
          ["Q", 24, "Rp109.000"],
          ["R", 32, "Rp132.000"],
          ["S", 40, "Rp158.000"],
        ],
      ) +
      "Dari kombinasi berikut, yang memenuhi syarat dengan biaya terendah adalah …",
    "3 S + 1 Q memberi 144 botol seharga Rp583.000. 3 R + 2 Q memberi 144 seharga Rp614.000 dan 4 R + 1 P memberi 144 seharga Rp606.000. Dua opsi lain berada di luar rentang.",
    "3 S + 1 Q",
    "3 R + 2 Q",
    "4 R + 1 P",
    "3 S + 1 R",
    "3 S + 1 P",
  ],
];

const ink = "#2855a0";
function tile(label: string, marks: string) {
  return `<svg class="tile complex" role="img" aria-label="${label}" viewBox="0 0 100 100"><rect x="1" y="1" width="98" height="98" rx="9" fill="#fff" stroke="#aebed5"/>${marks}</svg>`;
}
export function arrow(direction: number, solid = true) {
  const name = ["atas", "kanan", "bawah", "kiri"][direction];
  return tile(
    `Panah ${name}, ${solid ? "isi" : "garis"}`,
    `<path transform="rotate(${direction * 90}, 50, 50)" d="M50 19 73 46 59 46 59 78 41 78 41 46 27 46Z" fill="${solid ? ink : "white"}" stroke="${ink}" stroke-width="3"/>`,
  );
}
export function dots(cells: string, hollow = "") {
  const coordinate = (i: number) => [
    24 + (i % 3) * 26,
    24 + Math.floor(i / 3) * 26,
  ];
  return tile(
    `Kisi, titik isi pada ${[...cells].map((i) => +i + 1).join(", ") || "tidak ada"}${hollow ? "; titik kosong pada " + [...hollow].map((i) => +i + 1).join(", ") : ""}`,
    [..."012345678"]
      .map((i) => {
        const [x, y] = coordinate(Number(i));
        return cells.includes(i) || hollow.includes(i)
          ? `<circle cx="${x}" cy="${y}" r="7" fill="${cells.includes(i) ? ink : "white"}" stroke="${ink}" stroke-width="2"/>`
          : `<circle cx="${x}" cy="${y}" r="2" fill="#c6d4e8"/>`;
      })
      .join(""),
  );
}
function layered(kind: number, innerLarger: boolean) {
  const shapes = [
    (r: number, fill: string) =>
      `<circle cx="50" cy="50" r="${r}" fill="${fill}" stroke="${ink}" stroke-width="2"/>`,
    (r: number, fill: string) =>
      `<rect x="${50 - r}" y="${50 - r}" width="${2 * r}" height="${2 * r}" fill="${fill}" stroke="${ink}" stroke-width="2"/>`,
    (r: number, fill: string) =>
      `<path d="M50 ${50 - r} ${50 + r} 50 50 ${50 + r} ${50 - r} 50Z" fill="${fill}" stroke="${ink}" stroke-width="2"/>`,
    (r: number, fill: string) =>
      `<path d="M50 ${50 - r} ${50 + r} ${50 + r} ${50 - r} ${50 + r}Z" fill="${fill}" stroke="${ink}" stroke-width="2"/>`,
  ];
  const name = ["lingkaran", "persegi", "belah ketupat", "segitiga"][kind];
  return tile(
    `${name} bertingkat dengan ${innerLarger ? "lapisan biru terluar" : "pusat biru"}`,
    shapes[kind](32, innerLarger ? ink : "white") +
      shapes[kind](13, innerLarger ? "white" : ink),
  );
}
export const blank = tile(
  "Kotak kosong",
  '<text x="50" y="62" text-anchor="middle" font-size="35" fill="#2855a0">?</text>',
);
export function panel(items: string[], matrix = false) {
  return `<span class="${matrix ? "to-matrix" : "to-figures"}">${items.map((item) => `<span>${item}</span>`).join("")}</span>`;
}
export function countArrow(count: number, direction: number) {
  const cardinal = ["atas", "kanan", "bawah", "kiri"][direction];
  return tile(
    `Panah ${cardinal} dengan ${count} titik`,
    `<path transform="rotate(${90 * direction},50,38)" d="M50 15 68 43 55 43 55 58 45 58 45 43 32 43Z" fill="${ink}"/>` +
      Array.from(
        { length: count },
        (_, i) =>
          `<circle cx="${50 + (i - (count - 1) / 2) * 13}" cy="77" r="4" fill="${ink}"/>`,
      ).join(""),
  );
}
rows.push(
  [
    "Lanjutkan seri rotasi dan perubahan isian berikut." +
      panel([arrow(3), arrow(0, false), arrow(1), arrow(2, false)]),
    "Arah berputar 90° searah jarum jam dan isi berganti padat–kosong. Setelah panah bawah kosong muncul panah kiri padat.",
    arrow(3),
    arrow(3, false),
    arrow(0),
    arrow(2),
    arrow(1, false),
  ],
  [
    "Pilih gambar berikutnya. Perhatikan perpindahan titik dari tengah." +
      panel([dots("4"), dots("45"), dots("48"), dots("47"), dots("46")]),
    "Titik pusat tetap. Titik tambahan bergerak satu sel searah jarum jam di tepi, mulai dari kanan tengah. Setelah kiri bawah, titik berpindah ke kiri tengah.",
    dots("34"),
    dots("04"),
    dots("24"),
    dots("48"),
    dots("14"),
  ],
  [
    "Hubungan dua gambar pertama berlaku pula pada pasangan kedua." +
      panel([dots("01", "7"), dots("67", "1"), dots("25", "36"), blank]),
    "Kisi dicerminkan atas–bawah. Titik isi di kanan atas dan kanan tengah menjadi kanan bawah dan kanan tengah. Titik kosong di kiri tengah dan kiri bawah menjadi kiri tengah dan kiri atas.",
    dots("58", "03"),
    dots("25", "03"),
    dots("58", "36"),
    dots("03", "58"),
    dots("36", "25"),
  ],
  [
    "Terapkan perubahan yang sama. Titik terisi dan titik kosong mengikuti sumbu cermin yang berbeda." +
      panel([dots("01", "58"), dots("12", "25"), dots("36", "07"), blank]),
    "Titik terisi dicerminkan kiri–kanan menjadi kanan tengah dan kanan bawah. Titik kosong dicerminkan atas–bawah menjadi kiri bawah dan tengah atas.",
    dots("58", "16"),
    dots("58", "07"),
    dots("36", "16"),
    dots("25", "16"),
    dots("16", "58"),
  ],
  [
    "Empat kisi memuat jumlah titik terisi dan kosong yang sama. Pilih satu kisi yang berbeda.",
    "Empat gambar berisi tiga titik padat dan dua titik kosong. Kisi pembeda memiliki dua titik padat dan tiga titik kosong.",
    dots("26", "037"),
    dots("136", "24"),
    dots("258", "37"),
    dots("146", "25"),
    dots("027", "46"),
  ],
  [
    "Empat gambar memakai aturan lapisan yang sama. Pilih gambar yang berbeda.",
    "Gambar pembeda memiliki warna biru pada lapisan besar dan pusat putih. Empat lainnya mempunyai pusat biru.",
    layered(2, true),
    layered(0, false),
    layered(1, false),
    layered(2, false),
    layered(3, false),
  ],
  [
    "Isi kotak kosong pada matriks jumlah titik dan arah panah." +
      panel(
        [
          countArrow(1, 3),
          countArrow(2, 0),
          countArrow(3, 1),
          countArrow(2, 0),
          countArrow(3, 1),
          countArrow(4, 2),
          countArrow(3, 1),
          countArrow(4, 2),
          blank,
        ],
        true,
      ),
    "Setiap langkah ke kanan menambah satu titik dan memutar panah 90° searah jarum jam. Setelah empat titik dengan arah bawah, hasilnya lima titik dengan arah kiri.",
    countArrow(5, 3),
    countArrow(5, 0),
    countArrow(4, 3),
    countArrow(3, 3),
    countArrow(5, 2),
  ],
  [
    "Pada masing-masing baris, dua jenis titik dihitung secara terpisah. Pilih kisi yang melengkapi matriks." +
      panel(
        [
          dots("0", "8"),
          dots("01", "7"),
          dots("012", "78"),
          dots("1", "7"),
          dots("", "68"),
          dots("1", "678"),
          dots("02", "8"),
          dots("3", "56"),
          blank,
        ],
        true,
      ),
    "Kolom ketiga pada tiap baris memuat gabungan titik padat dan gabungan titik kosong. Hasil baris ketiga adalah tiga titik padat pada posisi 1, 3, 4 dan tiga titik kosong pada posisi 6, 7, 9.",
    dots("023", "568"),
    dots("013", "568"),
    dots("023", "578"),
    dots("023", "58"),
    dots("0238", "56"),
  ],
  [
    "Di setiap baris, arah panah berubah secara teratur. Tentukan gambar yang mengisi kotak kosong." +
      panel(
        [
          arrow(0),
          arrow(1),
          arrow(2),
          arrow(2, false),
          arrow(1, false),
          arrow(0, false),
          arrow(3),
          arrow(0),
          blank,
        ],
        true,
      ),
    "Baris dengan panah padat berputar searah jarum jam, sedangkan baris dengan panah kosong berputar berlawanan. Baris terakhir bergerak dari kiri ke atas lalu ke kanan, dengan isi padat.",
    arrow(1),
    arrow(1, false),
    arrow(2),
    arrow(3),
    arrow(0, false),
  ],
);

export const tiu = assemble(rows, 31);
