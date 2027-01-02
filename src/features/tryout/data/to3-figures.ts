import type { Row } from "./bankRows";
import { blank, panel, dots } from "./to1-tiu";

// Positions around the dial start at twelve o'clock, clockwise.
function dial(pointer: number, bead: number, solid = true) {
  const names = [
    "atas",
    "kanan atas",
    "kanan",
    "kanan bawah",
    "bawah",
    "kiri bawah",
    "kiri",
    "kiri atas",
  ];
  return `<svg class="tile complex" role="img" aria-label="Jarum ke ${names[pointer]}, titik ${solid ? "penuh" : "kosong"} di ${names[bead]}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" stroke="#92afd8" stroke-width="2" fill="white"/><path transform="rotate(${pointer * 45} 50 50)" d="M50 19L58 55L50 50L42 55Z" fill="#1d4ead"/><circle cx="50" cy="50" r="4" fill="#123871"/><circle transform="rotate(${bead * 45} 50 50)" cx="50" cy="11" r="5" stroke="#a83c13" stroke-width="2" fill="${solid ? "#ea612b" : "white"}"/></svg>`;
}
export const figures: Row[] = [
  [
    7,
    "Pilih gambar berikutnya dalam deret." +
      panel([
        dial(0, 5),
        dial(1, 3, false),
        dial(2, 1),
        dial(3, 7, false),
        dial(4, 5),
        blank,
      ]),
    "Jarum maju 45° dan titik mundur 90° tiap langkah. Isian titik berselang-seling. Setelah jarum bawah, titik kiri bawah penuh, diperoleh jarum kiri bawah dan titik kanan bawah kosong.",
    dial(5, 3, false),
    dial(5, 3),
    dial(6, 3, false),
    dial(5, 7, false),
    dial(3, 3, false),
  ],
  [
    7,
    "Kedua penanda bergerak di tepi kisi. Tentukan gambar selanjutnya." +
      panel([
        dots("2", "8"),
        dots("5", "6"),
        dots("8", "0"),
        dots("7", "2"),
        dots("6", "8"),
        blank,
      ]),
    "Titik penuh menyusuri tepi searah jarum jam satu petak per langkah. Titik kosong berpindah dari satu sudut ke sudut berikutnya searah jarum jam. Berikutnya titik penuh di kiri tengah dan kosong di kiri bawah.",
    dots("3", "6"),
    dots("3", "2"),
    dots("7", "6"),
    dots("0", "6"),
    dots("3", "0"),
  ],
  [
    7,
    "Pilih kelanjutan seri berdasarkan perubahan arah dan posisi penanda." +
      panel([
        dial(1, 0),
        dial(2, 2),
        dial(4, 4, false),
        dial(7, 6, false),
        dial(3, 0),
        blank,
      ]),
    "Jarum maju 1, 2, 3, 4, lalu 5 langkah masing-masing 45°. Dari kanan bawah maju lima langkah sampai atas. Titik maju dua langkah dan berganti isi tiap dua gambar.",
    dial(0, 2),
    dial(0, 2, false),
    dial(7, 2),
    dial(0, 6),
    dial(1, 2),
  ],
  [
    8,
    "A menjadi B. Jika arah jarum dan titik diputar bersama, bagaimana hasil transformasi C?" +
      panel([dial(7, 2), dial(2, 5, false), dial(4, 1, false), blank]),
    "Kedua penanda diputar 135° searah jarum jam. Titik bertukar isi. Jarum bawah menjadi kiri atas, titik kanan atas menjadi bawah dan penuh.",
    dial(7, 4),
    dial(7, 4, false),
    dial(1, 6),
    dial(7, 6),
    dial(6, 3),
  ],
  [
    8,
    "Terapkan pencerminan dan perubahan isian dari pasangan pertama pada gambar ketiga." +
      panel([dots("03", "28"), dots("06", "25"), dots("15", "36"), blank]),
    "Cerminkan terhadap sumbu vertikal, lalu tukar penuh dan kosong. Posisi 4 dan 7 (nomor baca dari kiri atas) menjadi 6 dan 9 yang penuh. Posisi 2 dan 6 menjadi 2 dan 4 yang kosong.",
    dots("58", "13"),
    dots("13", "58"),
    dots("36", "15"),
    dots("03", "57"),
    dots("28", "17"),
  ],
  [
    8,
    "Pada pasangan pertama, jarum dan titik bertukar posisi lalu keduanya diputar dengan sudut yang sama. Lengkapi pasangan kedua." +
      panel([dial(0, 3), dial(5, 2), dial(7, 4, false), blank]),
    "Setelah ditukar, posisi baru maju 90° searah jarum jam. Dari bawah jarum bergerak ke kiri, dari kiri atas titik bergerak ke kanan atas. Isian tetap.",
    dial(6, 1, false),
    dial(1, 6, false),
    dial(2, 5, false),
    dial(6, 1),
    dial(4, 7, false),
  ],
  [
    9,
    "Lengkapi matriks. Perhatikan posisi dan jenis titik yang dihasilkan dua kisi di sebelah kiri." +
      panel(
        [
          dots("01"),
          dots("12"),
          dots("02", "1"),
          dots("36"),
          dots("345"),
          dots("456", "3"),
          dots("0478"),
          dots("248"),
          blank,
        ],
        true,
      ),
    "Posisi yang hanya muncul sekali tetap penuh. Posisi yang muncul di kedua kisi menjadi kosong. Pada baris terakhir, posisi tengah dan kanan bawah muncul dua kali.",
    dots("027", "48"),
    dots("48", "027"),
    dots("02748"),
    dots("027", "4"),
    dots("02", "478"),
  ],
  [
    9,
    "Cari pola arah jarum pada baris serta posisi titik pada kolom, lalu lengkapi matriks." +
      panel(
        [
          dial(0, 1),
          dial(1, 4, false),
          dial(2, 7),
          dial(1, 3, false),
          dial(3, 6),
          dial(5, 1, false),
          dial(2, 5),
          dial(5, 0, false),
          blank,
        ],
        true,
      ),
    "Langkah jarum ke kanan bertambah dari 45° di baris pertama menjadi 90° lalu 135°. Titik turun satu baris dengan maju 90°. Isian berpola papan catur. Jarum kembali ke atas dan titik penuh di kanan bawah.",
    dial(0, 3),
    dial(0, 3, false),
    dial(7, 3),
    dial(0, 2),
    dial(6, 3, false),
  ],
  [
    9,
    "Pilih kotak yang memenuhi perubahan horizontal dan vertikal pada matriks." +
      panel(
        [
          dots("0", "4"),
          dots("2", "4"),
          dots("8", "4"),
          dots("03", "1"),
          dots("12", "5"),
          dots("58", "7"),
          dots("036", "2"),
          dots("012", "8"),
          blank,
        ],
        true,
      ),
    "Ke kanan, semua titik berputar 90° searah jarum jam. Ke bawah, satu titik penuh ditambahkan pada sisi yang sama dan titik kosong maju dari pusat ke tepi lalu sudut. Putar baris atas yang penuh pada kisi tengah bawah menjadi kolom kanan. Titik kosong kanan bawah berpindah ke kiri bawah.",
    dots("258", "6"),
    dots("258", "0"),
    dots("678", "0"),
    dots("036", "8"),
    dots("258", "4"),
  ],
];
