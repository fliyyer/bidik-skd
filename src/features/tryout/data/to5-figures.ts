import type { Row } from "./bankRows";
import { blank, panel } from "./to1-tiu";

const positions = [
  [50, 14], [75, 25], [86, 50], [75, 75],
  [50, 86], [25, 75], [14, 50], [25, 25],
];
const directions = ["atas", "kanan atas", "kanan", "kanan bawah", "bawah", "kiri bawah", "kiri", "kiri atas"];

function dial(code: string) {
  const [circle, square] = [...code].map(Number);
  const [cx, cy] = positions[circle];
  const [sx, sy] = positions[square];
  const marks = positions.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#475569"/>`).join("");
  return `<svg class="tile complex" role="img" aria-label="Lingkaran di ${directions[circle]}, persegi di ${directions[square]}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="36" fill="none" stroke="#64748b"/>${marks}<circle cx="${cx}" cy="${cy}" r="7" fill="#214e87"/><rect x="${sx-7}" y="${sy-7}" width="14" height="14" fill="white" stroke="#172e49" stroke-width="3"/></svg>`;
}

function row(topic: number, question: string, given: string[], explanation: string, choices: [string, string, string, string, string]): Row {
  const diagram = panel([...given.map(dial), blank], topic === 9);
  const [a, b, c, d, e] = choices.map(dial);
  return [topic, question + diagram, explanation, a, b, c, d, e];
}

export const figures: Row[] = [
  row(7, "Kedua tanda selalu bergerak searah jarum jam. Lingkaran melangkah tetap, sedangkan panjang langkah persegi bergantian. Pilih gambar selanjutnya.",
    ["03", "15", "26", "30", "41"],
    "Lingkaran maju satu titik tiap kali. Persegi bergantian maju dua dan satu titik. Kini lingkaran ke kiri bawah dan persegi maju dua titik ke kanan bawah.",
    ["53", "52", "63", "50", "43"]),
  row(7, "Pada tiap langkah hanya satu tanda berpindah. Untuk setiap tanda, arah dan jarak perpindahannya tetap. Lengkapi urutan.",
    ["07", "27", "26", "46"],
    "Lingkaran maju dua titik searah jarum jam, lalu persegi mundur satu titik. Setelah lingkaran tiba di bawah, persegi bergeser dari kiri ke kiri bawah.",
    ["45", "67", "47", "43", "26"]),
  row(7, "Pada urutan ganjil dan genap, kedua tanda berputar bersama. Masing-masing deret memiliki langkah tetap. Pilih gambar keenam.",
    ["02", "15", "24", "04", "46"],
    "Gambar ganjil maju dua titik searah jarum jam. Gambar genap mundur satu titik: dari kanan atas dan kiri bawah ke atas dan bawah, kemudian ke kiri atas dan kanan bawah.",
    ["73", "15", "62", "60", "37"]),
  row(8, "Pasangan contoh menunjukkan pencerminan terhadap garis vertikal melalui pusat, disertai pertukaran bentuk kedua tanda. Lengkapi pasangan kedua.",
    ["12", "67", "34"],
    "Lingkaran kanan bawah tercermin ke kiri bawah lalu menjadi persegi. Persegi di bawah berada tepat pada sumbu cermin dan menjadi lingkaran di bawah.",
    ["45", "54", "34", "43", "17"]),
  row(8, "Pada pasangan contoh, kedua tanda berputar berbeda jauh tetapi sama-sama searah jarum jam. Terapkan jarak putar tiap tanda pada gambar ketiga.",
    ["07", "31", "46"],
    "Lingkaran maju tiga titik, sedangkan persegi maju dua. Dari bawah lingkaran tiba di kiri atas, dan dari kiri persegi tiba di atas.",
    ["70", "71", "61", "17", "72"]),
  row(8, "Pada pasangan pertama, persegi tetap. Lingkaran berpindah ke titik tengah busur terpendek antara kedua tanda. Tentukan hasil untuk gambar ketiga.",
    ["17", "07", "60"],
    "Busur terpendek dari kiri menuju atas melewati kiri atas. Lingkaran berhenti di kiri atas dan persegi tetap di atas.",
    ["70", "10", "07", "67", "50"]),
  row(9, "Dalam setiap baris, tiap tanda pada gambar ketiga menyalin posisi tanda yang sama dari salah satu gambar sebelumnya. Sumber untuk tiap bentuk tetap. Lengkapi baris terbawah.",
    ["03", "61", "01", "47", "25", "45", "72", "36"],
    "Lingkaran menyalin gambar pertama, persegi menyalin gambar kedua. Baris bawah memberi lingkaran kiri atas dan persegi kiri.",
    ["76", "32", "67", "72", "36"]),
  row(9, "Baca tiap kolom ke bawah. Dari atas ke tengah kedua tanda diputar bersama. Dari tengah ke bawah, keduanya dicerminkan terhadap satu garis tetap melalui pusat. Lengkapi kolom terakhir.",
    ["01", "34", "57", "23", "56", "71", "65", "32"],
    "Putar dua titik searah jarum jam, lalu cerminkan kiri dan kanan terhadap garis vertikal. Pada kolom ketiga, kiri atas dan kanan atas bertukar sisi.",
    ["17", "71", "35", "53", "13"]),
  row(9, "Di setiap baris, kedua tanda bergerak searah jarum jam dari gambar pertama ke kedua. Dari gambar kedua ke ketiga, setiap tanda mengulangi langkahnya sendiri. Lengkapi baris terakhir.",
    ["02", "15", "20", "61", "03", "25", "36", "67"],
    "Pada baris bawah lingkaran maju tiga titik dari kanan bawah ke kiri, sedangkan persegi maju satu dari kiri ke kiri atas. Satu langkah lagi membawa lingkaran ke kanan atas dan persegi ke atas.",
    ["10", "12", "71", "13", "21"]),
];
