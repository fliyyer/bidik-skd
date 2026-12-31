// SVGs use only local geometry. All options vary a property of the same drawing.
const ink = "#183866";
const frame = (label: string, content: string) =>
  `<svg class="tile complex" role="img" aria-label="${label}" viewBox="0 0 100 100"><rect x="1" y="1" width="98" height="98" rx="10" fill="white" stroke="#90a8c8" stroke-width="2"/><g fill="${ink}" stroke="${ink}" stroke-width="2" stroke-linejoin="round">${content}</g></svg>`;
const many = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
const rot = (deg: number, shape: string) =>
  `<g transform="rotate(${deg} 50 50)">${shape}</g>`;
const blank = frame(
  "Bagian kosong",
  '<text x="50" y="65" text-anchor="middle" font-size="42">?</text>',
);
const series = (arr: string[]) =>
  '<span class="pattern">' + arr.join("") + "</span>";
const matrix = (arr: string[]) =>
  '<span class="pattern gridDots">' + arr.join("") + "</span>";
const pair = (a: string, b: string, c: string, d: string) =>
  series(["<span>", a, " → ", b, "</span><span>", c, " → ", d, "</span>"]);
const seq = "Pilih gambar yang tepat untuk melanjutkan seri berikut.";
const odd =
  "Empat gambar memiliki pola yang sama. Pilih satu gambar yang berbeda.";
const fill = "Manakah gambar yang tepat untuk mengisi kotak kosong?";
function fan(dark: boolean, n: number, turn: number) {
  const color = dark ? "white" : ink;
  return frame(
    `Kipas ${n} bilah, latar ${dark ? "gelap" : "terang"}, penanda arah ${["atas", "kanan", "bawah", "kiri"][turn]}`,
    `<circle cx="50" cy="50" r="44" fill="${dark ? ink : "white"}"/><g stroke="${color}" fill="${color}">${many(n, (i) => rot((i * 360) / n, '<path d="M50 48Q24 26 52 20Q65 33 50 48"/>'))}${rot(turn * 90, '<path d="M45 11H55L50 17Z"/>')}</g>`,
  );
}
function orbit(
  i: number,
  corner = i % 4,
  right = Math.floor(i / 2) % 2,
  dot = Math.floor(i / 3) % 2,
) {
  return frame(
    `Sudut persegi ${corner + 1}, segitiga ke ${right ? "kanan" : "kiri"}, titik di ${dot ? "atas" : "bawah"}`,
    rot(90 * corner, '<rect x="12" y="12" width="15" height="15"/>') +
      `<path d="${right ? "M37 31L68 50 37 69Z" : "M63 31L32 50 63 69Z"}" fill="none" stroke-width="4"/><circle cx="50" cy="${dot ? 14 : 86}" r="6"/>`,
  );
}
function seal(kind: number, blackLeft: boolean, up: boolean, bottom: boolean) {
  const left = blackLeft ? ink : "white",
    right = blackLeft ? "white" : ink;
  return frame(
    `${kind ? "Busur" : "Panah"} atas menghadap ${up ? "atas" : "bawah"}, gelap di ${blackLeft ? "kiri" : "kanan"}, titik bawah ${bottom ? "kanan" : "kiri"}`,
    `<path d="M9 50H91" stroke="#9cb2d0"/><circle cx="17" cy="26" r="8" fill="${left}"/><circle cx="83" cy="26" r="8" fill="${right}"/><g transform="translate(50 26) scale(1 ${up ? 1 : -1})">${kind ? '<path d="M-15 11Q0 -26 15 11" stroke-width="6" fill="none"/>' : '<path d="M-17 4L0 -15 17 4H6V15H-6V4Z"/>'}</g><rect x="19" y="61" width="62" height="24" rx="12" fill="none"/><circle cx="${bottom ? 69 : 31}" cy="73" r="7"/>`,
  );
}
function flags(a: number, b: number, top: boolean) {
  return frame(
    `Siku kiri ${a}, kanan ${b}, titik ${top ? "atas" : "bawah"}`,
    `<path d="M22 29H78M22 71H78" stroke="#acc0dc" stroke-dasharray="3 3"/><circle cx="50" cy="${top ? 15 : 85}" r="6"/>` +
      [a, b]
        .map(
          (n, i) =>
            `<g transform="translate(${i ? 74 : 26} 50) scale(${n % 2 ? -1 : 1} ${n > 1 ? -1 : 1})"><path d="M-11 -15V14H12" fill="none" stroke-width="5"/><circle cx="12" cy="14" r="4"/></g>`,
        )
        .join(""),
  );
}
function badges(offset: number, missing = false) {
  return frame(
    `Kisi berisi empat kotak dan ${missing ? "tiga" : "lima"} lingkaran bertitik, arah awal ${offset}`,
    many(9, (i) => {
      const x = 20 + (i % 3) * 30,
        y = 20 + Math.floor(i / 3) * 30;
      return `<g transform="translate(${x} ${y}) rotate(${(offset + i) * 45})">${i % 2 ? '<rect x="-9" y="-9" width="18" height="18" rx="2"/><path d="M-7 0H7" stroke="white"/>' : '<circle r="12" fill="none"/>' + (missing && (i === 0 || i === 8) ? "" : '<circle cy="-6" r="3"/>')}</g>`;
    }),
  );
}
function overlap(angle: number, exception = false) {
  const small = '<circle cx="41" cy="50" r="14"/>';
  const big = '<circle cx="60" cy="50" r="23" fill="white" stroke-width="3"/>';
  return frame(
    `Lapisan diputar ${angle} derajat, kotak ${exception ? "sama besar, gelap di depan" : "beda ukuran, gelap di belakang"}`,
    rot(
      angle,
      `<rect x="18" y="18" width="14" height="14"/><rect x="68" y="68" width="${exception ? 14 : 8}" height="${exception ? 14 : 8}"/>` +
        (exception ? big + small : small + big),
    ),
  );
}
function comb(n: number, angle: number) {
  return frame(
    `Sisir ${n} gigi, rotasi ${angle} derajat`,
    rot(
      angle,
      `<path d="M22 25H78" stroke-width="7"/><circle cx="22" cy="25" r="7"/>${many(n, (i) => `<path d="M${50 + (i - (n - 1) / 2) * 19} 25V76" stroke-width="6"/>`)}`,
    ),
  );
}
function wheel(n: number, dots: number) {
  return frame(
    `Roda ${n} jari-jari dan ${dots} titik tepi`,
    many(n, (i) =>
      rot(
        (360 * i) / n,
        '<path d="M50 50V26" stroke-width="3"/><circle cx="50" cy="26" r="3"/>',
      ),
    ) +
      many(dots, (i) =>
        rot((360 * i) / dots, '<circle cx="50" cy="10" r="3.6"/>'),
      ),
  );
}
function crest(kind: number, side = 0, down = 0) {
  return frame(
    `${["Segitiga", "Persegi", "Lingkaran"][kind]}, titik di ${side ? "kanan" : "kiri"}, panah ${down ? "bawah" : "atas"}`,
    `<g fill="none" stroke-width="3">${['<path d="M50 28L29 68H71Z"/>', '<rect x="31" y="31" width="38" height="38"/>', '<circle cx="50" cy="50" r="20"/>'][kind]}</g><circle cx="${side ? 85 : 15}" cy="50" r="6"/>${rot(down ? 180 : 0, '<path d="M43 19L50 9 57 19Z"/>')}`,
  );
}
export const visuals: [
  number,
  number,
  string,
  string,
  string,
  string,
  string,
  string,
  ...string[][],
][] = [
  [
    57,
    7,
    "Seri kontras dan rotasi",
    "Periksa warna latar, hitung bilah, lalu ikuti penanda kecil di tepi.",
    seq +
      series([
        fan(true, 4, 0),
        fan(false, 4, 1),
        fan(true, 4, 2),
        fan(false, 4, 3),
        fan(true, 4, 0),
        blank,
      ]),
    "B",
    "Latar bergantian gelap dan terang. Kipas tetap empat bilah. Segitiga bergerak searah jarum jam dari atas ke kanan, bawah, kiri, lalu atas. Berikutnya latar terang dan segitiga di kanan.",
    fan(false, 4, 1),
    [fan(true, 4, 1), "Latar harus terang."],
    [fan(false, 3, 1), "Jumlah bilah harus empat."],
    [fan(false, 4, 3), "Segitiga bergerak ke kanan setelah di atas."],
    [fan(false, 5, 0), "Jumlah bilah dan posisi penanda berubah."],
  ],
  [
    58,
    7,
    "Seri tiga gerakan",
    "Buat tiga catatan terpisah untuk posisi sudut, arah segitiga, dan letak titik.",
    seq + series([0, 1, 2, 3, 4, 5, 6].map((i) => orbit(i)).concat(blank)),
    "C",
    "Persegi bergerak satu sudut searah jarum jam, jadi berikutnya di kiri bawah. Segitiga berbalik setiap dua panel, sehingga tetap ke kanan. Titik berpindah setiap tiga panel dan kembali di bawah pada panel ketujuh.",
    orbit(7, 3, 1, 0),
    [orbit(7, 0, 1, 0), "Persegi belum kembali ke kiri atas."],
    [orbit(7, 3, 0, 0), "Segitiga ke kanan selama dua panel."],
    [orbit(7, 3, 1, 1), "Titik masih berada di bawah."],
    [
      orbit(7, 2, 0, 1),
      "Persegi harus berpindah dari kanan bawah ke kiri bawah.",
    ],
  ],
  [
    59,
    8,
    "Analogi terbalik per zona",
    "Cari bagian yang tetap, kemudian batalkan perubahan di bagian lain.",
    "Tentukan gambar yang hilang agar hubungan kedua pasangan sama." +
      pair(
        seal(0, true, true, false),
        seal(0, false, false, false),
        blank,
        seal(1, true, false, true),
      ),
    "D",
    "Bagian bawah tetap. Pada bagian atas, posisi warna ditukar dan arah bentuk tengah dibalik. Untuk mendapatkan hasil dengan lingkaran gelap di kiri dan busur menghadap bawah, asalnya harus gelap di kanan dan busur menghadap atas.",
    seal(1, false, true, true),
    [seal(1, true, true, true), "Isian lingkaran belum ditukar."],
    [seal(1, false, false, true), "Busur belum dibalik."],
    [seal(1, false, true, false), "Titik bawah harus tetap di kanan."],
    [seal(1, true, false, false), "Bagian bawah ikut berubah."],
  ],
  [
    60,
    8,
    "Dua cermin dalam satu kotak",
    "Baca pasangan lengkap terlebih dahulu. Bandingkan ujung tiap siku secara terpisah.",
    "Lengkapi pasangan pertama berdasarkan perubahan pada pasangan kedua." +
      pair(flags(3, 1, false), blank, flags(0, 0, true), flags(1, 2, true)),
    "A",
    "Siku kiri dipantulkan kiri–kanan. Siku kanan dipantulkan atas–bawah. Titik bulat tetap di tempat. Maka ujung kedua siku berada di atas, masing-masing mengarah ke kanan dan kiri, dengan titik tetap di bawah.",
    flags(2, 3, false),
    [flags(3, 3, false), "Siku kiri belum dicerminkan."],
    [flags(2, 1, false), "Siku kanan belum dicerminkan."],
    [flags(2, 3, true), "Titik ikut berpindah."],
    [flags(1, 0, false), "Sumbu pencerminan kedua siku tertukar."],
  ],
  [
    61,
    9,
    "Kisi dengan jumlah tanda berbeda",
    "Kelompokkan objek menurut bentuk, lalu hitung penanda kecil.",
    odd,
    "E",
    "Setiap kisi memiliki empat kotak gelap. Empat pilihan memiliki titik di setiap lingkaran. Pada kisi yang berbeda, lingkaran kiri atas dan kanan bawah kosong sehingga hanya tersisa tiga titik.",
    badges(4, true),
    ...[1, 2, 3, 5].map((n) => [
      badges(n),
      "Kelima lingkaran memiliki titik. Perubahan arah tidak mengubah jumlah.",
    ]),
  ],
  [
    62,
    9,
    "Ukuran dan urutan lapisan",
    "Lihat garis perpotongan untuk mengenali objek depan. Lalu bandingkan dua kotak kecil.",
    odd,
    "B",
    "Pada empat pilihan, kotak tepi berbeda ukuran dan lingkaran putih menutupi sebagian lingkaran gelap. Pada pengecualian, kotaknya sama besar dan lingkaran gelap berada di depan.",
    overlap(90, true),
    ...[45, 135, 180, 270].map((n) => [
      overlap(n),
      "Rotasi mengubah letak, tetapi lingkaran putih tetap di depan dan ukuran kotak berbeda.",
    ]),
  ],
  [
    63,
    9,
    "Matriks jumlah dan arah",
    "Lengkapi jumlah gigi per baris dan kolom. Lacak titik pangkal pada benda sejenis.",
    fill +
      matrix([
        comb(2, 0),
        comb(1, 0),
        comb(3, 0),
        comb(3, 90),
        comb(2, 90),
        comb(1, 90),
        comb(1, 180),
        blank,
        comb(2, 180),
      ]),
    "D",
    "Setiap baris dan kolom memuat sisir bergigi satu, dua, dan tiga. Baris terakhir kekurangan tiga gigi. Sisir sejenis berputar 90° searah jarum jam setiap turun satu baris, sehingga titik pangkal akhirnya di kanan bawah.",
    comb(3, 180),
    [comb(1, 180), "Satu gigi sudah ada di kiri."],
    [comb(3, 90), "Orientasi ini masih milik baris kedua."],
    [comb(2, 180), "Dua gigi sudah ada di kanan."],
    [comb(3, 0), "Orientasi ini milik baris pertama."],
  ],
  [
    64,
    9,
    "Matriks dua penghitung",
    "Hitung jari-jari roda dan titik tepi secara terpisah pada setiap baris.",
    fill +
      matrix([
        wheel(3, 4),
        wheel(4, 6),
        wheel(5, 8),
        wheel(4, 3),
        wheel(5, 5),
        wheel(6, 7),
        wheel(5, 2),
        wheel(6, 4),
        blank,
      ]),
    "C",
    "Ke kanan, jari-jari bertambah satu sedangkan titik tepi bertambah dua. Ke bawah, jari-jari bertambah satu dan titik tepi berkurang satu. Kedua jalur memberi tujuh jari-jari dan enam titik.",
    wheel(7, 6),
    [wheel(7, 5), "Titik harus bertambah dua dari empat."],
    [wheel(6, 6), "Jari-jari masih enam."],
    [wheel(7, 8), "Jumlah titik harus berkurang dari baris kedua."],
    [wheel(8, 6), "Jari-jari hanya bertambah satu."],
  ],
  [
    65,
    9,
    "Matriks dengan aturan khusus baris",
    "Pisahkan jenis bentuk dari aturan penanda yang berlaku pada satu baris.",
    fill +
      matrix([
        crest(0),
        crest(2),
        crest(1),
        crest(1, 1, 1),
        blank,
        crest(2, 1, 1),
        crest(2),
        crest(1),
        crest(0),
      ]),
    "E",
    "Tiap baris dan kolom memuat satu segitiga, persegi, dan lingkaran. Tengah harus segitiga. Khusus baris tengah, titik berpindah ke kanan dan panah dibalik ke bawah.",
    crest(0, 1, 1),
    [crest(1, 1, 1), "Persegi sudah ada di kiri."],
    [crest(0, 0, 1), "Titik harus di kanan."],
    [crest(2, 1, 1), "Lingkaran sudah ada di kanan."],
    [crest(0, 1, 0), "Panah pada baris tengah mengarah ke bawah."],
  ],
];
