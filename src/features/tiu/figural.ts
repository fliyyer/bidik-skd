type Arrow = [number, number?, number?];
type Figure = [string, ...string[][]];
// Direction is measured in clockwise quarter-turns from north.
const directions = ["atas", "kanan", "bawah", "kiri"];
function frame(art: string, description: string) {
  return `<svg class="tile" role="img" aria-label="${description}" viewBox="0 0 80 80"><rect x="1" y="1" width="78" height="78" rx="12" fill="#f4f8ff" stroke="#bbcdf1" stroke-width="2"/>${art}</svg>`;
}
const missing = frame(
  '<text x="40" y="51" font-size="32" font-weight="800" text-anchor="middle" fill="#304b80">?</text>',
  "Kotak yang dicari",
);
function arrow([d, filled = 1, point]: Arrow) {
  const dot =
    point == null
      ? ""
      : `<circle cx="40" cy="9" r="5" fill="#d44912" transform="rotate(${point * 90} 40 40)"/>`;
  return frame(
    `<path transform="rotate(${90 * d} 40 40)" d="M40 19 59 39H48V60H32V39H21Z" stroke="#154eb5" fill="${filled ? "#2563de" : "white"}" stroke-width="3.5" stroke-linejoin="round"/>${dot}`,
    "Panah " +
      directions[d] +
      (filled ? " penuh" : " kosong") +
      (point == null ? "" : ", titik di " + directions[point]),
  );
}
const dots = (mask: number) =>
  frame(
    [1, 2, 4]
      .map(
        (bit, i) =>
          `<circle cx="${18 + i * 22}" cy="40" r="8" stroke="${mask & bit ? "#007665" : "#a3b3c9"}" fill="${mask & bit ? "#008a78" : "white"}" stroke-width="2"/>`,
      )
      .join(""),
    "Titik berisi di " +
      ([1, 2, 4]
        .flatMap((b, j) => (mask & b ? ["kiri", "tengah", "kanan"][j] : []))
        .join(", ") || "tidak ada posisi"),
  );
function sequence(title: string, values: Arrow[], analogy = false) {
  const parts = [...values.map(arrow), missing];
  return (
    title +
    '<span class="pattern">' +
    (analogy
      ? `<span>${parts[0]} → ${parts[1]}</span><span>${parts[2]} → ${missing}</span>`
      : parts.join("")) +
    "</span>"
  );
}
function pattern(
  title: string,
  values: Arrow[],
  answers: [Arrow, string][],
  analogy = false,
): Figure {
  return [
    sequence(title, values, analogy),
    ...answers.map(([value, why]) => [arrow(value), why]),
  ];
}
const analogy = (title: string, values: Arrow[], answers: [Arrow, string][]) =>
  pattern(title, values, answers, true);
function matrix(
  desc: string,
  rows: number[],
  correct: number,
  rule: string,
): Figure {
  const choices = [
    correct,
    ...[1, 2, 4, 3, 5, 6, 7, 0].filter((n) => n !== correct).slice(0, 4),
  ];
  const expected = [1, 2, 4]
    .flatMap((b, j) => (correct & b ? ["kiri", "tengah", "kanan"][j] : []))
    .join(" dan ");
  return [
    desc +
      '<span class="pattern gridDots">' +
      rows.map(dots).join("") +
      missing +
      "</span>",
    ...choices.map((mask) => [
      dots(mask),
      mask === correct
        ? rule + " Jadi isi posisi " + expected + "."
        : (mask & ~correct
            ? "Ada titik tambahan. "
            : "Ada titik yang hilang. ") +
          "Seharusnya hanya " +
          expected +
          " yang berisi.",
    ]),
  ];
}
export const figural = [
  [
    pattern(
      "Panah berputar dengan sudut tetap. Pilih gambar selanjutnya.",
      [[0], [1], [2]],
      [
        [[3], "Atas → kanan → bawah → kiri, selalu 90° searah jarum jam."],
        [[0], "Ini dua langkah berikutnya."],
        [[1], "Ini berputar ke arah sebaliknya."],
        [[2], "Arah belum berubah."],
        [[3, 0], "Arah tepat, tetapi isi seharusnya tetap penuh."],
      ],
    ),
    pattern(
      "Lanjutkan pola putaran dan isi.",
      [[1, 0], [2], [3, 0], [0]],
      [
        [
          [1, 0],
          "Berputar 90° searah jarum jam sambil berganti isi. Setelah atas penuh, kanan kosong.",
        ],
        [[1], "Arah tepat, isi harus kosong."],
        [[3, 0], "Arah putaran terbalik."],
        [[0, 0], "Hanya isi yang berubah."],
        [[2], "Sudutnya terlalu besar."],
      ],
    ),
    pattern(
      "Lacak posisi titik dan arah panah. Mana gambar berikutnya?",
      [
        [0, 1, 0],
        [0, 1, 1],
        [0, 1, 2],
      ],
      [
        [
          [0, 1, 3],
          "Panah selalu ke atas. Titik bergerak seperempat putaran ke kanan tiap langkah.",
        ],
        [[3, 1, 3], "Panah seharusnya tidak ikut berputar."],
        [[0, 1, 0], "Titik melewati kiri."],
        [[0, 1, 1], "Titik bergerak mundur."],
        [[0, 0, 3], "Isi panah seharusnya tetap penuh."],
      ],
    ),
    pattern(
      "Perhatikan dua gerakan yang berbeda. Lanjutkan pola.",
      [
        [0, 1, 1],
        [1, 1, 0],
        [2, 1, 3],
        [3, 1, 2],
      ],
      [
        [
          [0, 1, 1],
          "Panah berputar 90° searah jarum jam, titik 90° berlawanan. Sesudah kiri dan bawah, hasilnya atas dan kanan.",
        ],
        [[0, 1, 3], "Titik seharusnya bergerak berlawanan arah jarum jam."],
        [[2, 1, 1], "Arah panah berbalik."],
        [[0, 0, 1], "Isi panah tidak berubah."],
        [[3, 1, 1], "Panah belum berputar."],
      ],
    ),
  ],
  [
    analogy(
      "Pada pasangan pertama, hanya isi panah yang berubah. Lengkapi pasangan kedua.",
      [[0], [0, 0], [3]],
      [
        [[3, 0], "Pertahankan arah kiri dan kosongkan isi."],
        [[3], "Isi belum berubah."],
        [[1, 0], "Arah tidak perlu dibalik."],
        [[0, 0], "Menyalin hasil pasangan pertama."],
        [[2], "Arah dan isi tidak sesuai."],
      ],
    ),
    analogy(
      "Gunakan rotasi yang sama terhadap pusat kotak.",
      [[0], [3], [2]],
      [
        [[1], "Putar 90° berlawanan arah jarum jam. Bawah menjadi kanan."],
        [[3], "Menyalin arah hasil pertama."],
        [[0], "Rotasi 180° terlalu jauh."],
        [[2], "Belum diputar."],
        [[1, 0], "Isi seharusnya tetap penuh."],
      ],
    ),
    analogy(
      "Terapkan putaran dan perubahan isi yang sama.",
      [[0, 0], [2], [1]],
      [
        [[3, 0], "Putar 180° lalu tukar isi. Kanan penuh menjadi kiri kosong."],
        [[3], "Isi belum ditukar."],
        [[1, 0], "Belum diputar."],
        [[0, 0], "Rotasi hanya seperempat putaran."],
        [[2], "Menyalin hasil pertama."],
      ],
    ),
    analogy(
      "Setiap pasangan memakai satu pencerminan atau satu rotasi yang sama untuk seluruh isi kotak. Lengkapi pasangan kedua.",
      [
        [1, 1, 0],
        [3, 1, 0],
        [2, 1, 3],
      ],
      [
        [
          [2, 1, 1],
          "Kanan menjadi kiri, tetapi titik atas tetap di atas. Cermin vertikal menjaga panah bawah dan memindahkan titik kiri ke kanan.",
        ],
        [[0, 1, 1], "Rotasi 180° akan memindahkan titik pertama ke bawah."],
        [[2, 1, 3], "Titik harus tercermin."],
        [[0, 1, 3], "Itu cermin horizontal."],
        [[2, 0, 1], "Pencerminan tidak menukar isi."],
      ],
    ),
  ],
  [
    matrix(
      "Di setiap baris, kotak ketiga menggabungkan titik berisi dari dua kotak pertama. Lengkapi baris terakhir.",
      [1, 2, 3, 2, 4, 6, 1, 4],
      5,
      "Gabungkan kiri dengan kanan. Tengah tidak muncul di kedua masukan.",
    ),
    matrix(
      "Cari aturan yang sama di setiap baris. Perhatikan posisi yang berisi pada kedua masukan.",
      [3, 6, 2, 5, 3, 1, 6, 5],
      4,
      "Hanya irisan bertahan. Tengah dan kanan beririsan dengan kiri dan kanan di sebelah kanan.",
    ),
    matrix(
      "Kotak ketiga ditentukan oleh dua kotak di kirinya. Apa pola isi yang hilang?",
      [3, 2, 3, 4, 2, 6, 1, 3],
      3,
      "Gabungan mempertahankan semua posisi, termasuk yang bertumpuk. Pada baris terakhir kiri muncul dua kali dan tengah sekali.",
    ),
    matrix(
      "Gunakan aturan yang sama pada setiap baris. Cek titik yang muncul dua kali.",
      [3, 6, 5, 5, 4, 1, 5, 3],
      6,
      "Titik yang muncul dua kali hilang. Pada baris terakhir kiri hilang, tengah dan kanan bertahan.",
    ),
  ],
];
export const sketches = [
  '<span class="pattern">' +
    ([[0], [1, 0], [2], [3, 0]] satisfies Arrow[]).map(arrow).join("") +
    "</span>",
  sequence(
    "",
    [
      [1, 1, 0],
      [3, 1, 0],
      [2, 1, 3],
    ],
    true,
  ),
  '<span class="pattern">' + [3, 6, 5].map(dots).join("") + "</span>",
];
