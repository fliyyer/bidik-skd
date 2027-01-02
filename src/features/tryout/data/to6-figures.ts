import type { Row } from "./bankRows";
import { blank, panel } from "./to1-tiu";

// Corners are numbered clockwise, starting at the upper left.
const corners = [
  [27, 27, "kiri atas"],
  [73, 27, "kanan atas"],
  [73, 73, "kanan bawah"],
  [27, 73, "kiri bawah"],
] as const;

function chart(code: string) {
  const marks = [...code].map((digit) => corners[Number(digit) - 1]);
  const description = marks.map(([, , name]) => name).join(", ");
  const dots = marks.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#214e87"/>`).join("");
  return `<svg class="tile complex" role="img" aria-label="Petak dua kali dua. Titik pada ${description}." viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" fill="white" stroke="#526780" stroke-width="2"/><path d="M50 5V95 M5 50H95" stroke="#526780" stroke-width="2"/>${dots}</svg>`;
}

function row(topic: number, prompt: string, given: string[], reason: string, choices: [string, string, string, string, string]): Row {
  const diagram = panel([...given.map(chart), blank], topic === 9);
  const [a, b, c, d, e] = choices.map(chart);
  return [topic, prompt + diagram, reason, a, b, c, d, e];
}

export const figures: Row[] = [
  row(7, "Satu titik mengikuti tepi petak. Panjang langkah bergantian, sementara arah putar tetap. Di mana titik berikutnya?",
    ["1", "2", "4", "1", "3", "4"],
    "Titik maju searah jarum jam sebanyak satu lalu dua sudut secara bergantian. Dari kiri bawah, giliran maju dua sudut ke kanan atas.",
    ["2", "1", "3", "4", "24"]),
  row(7, "Satu titik diam dan satu lagi berkeliling searah jarum jam. Jika bertumpuk, keduanya terlihat sebagai satu titik. Pilih gambar selanjutnya.",
    ["12", "13", "14", "1", "12"],
    "Titik kiri atas tetap di tempat. Titik bergerak kini di kanan atas dan akan turun ke kanan bawah.",
    ["13", "12", "14", "23", "1"]),
  row(7, "Operasi bergantian antara menandai semua petak yang semula kosong sambil menghapus titik lama, dan memutar hasil seperempat putaran searah jarum jam. Pilih kelanjutannya.",
    ["1", "234", "134", "2", "3"],
    "Dari kanan atas ke kanan bawah terjadi putaran. Kini titik kanan bawah dihapus dan ketiga petak lain ditandai.",
    ["124", "134", "234", "4", "123"]),
  row(8, "Papan contoh dilipat terhadap salah satu diagonal. Bayangan setiap titik ditambahkan pada posisi asalnya. Terapkan lipatan yang sama pada papan ketiga.",
    ["2", "24", "12"],
    "Kanan atas berbayang di kiri bawah, jadi sumbunya diagonal kiri atas–kanan bawah. Kiri atas tetap dan kanan atas mendapat pasangan di kiri bawah.",
    ["124", "123", "24", "134", "12"]),
  row(8, "Titik pada contoh bergeser serentak dengan jarak dan arah putar yang sama di sepanjang tepi. Terapkan pergeseran itu pada gambar ketiga.",
    ["12", "34", "124"],
    "Pasangan atas berpindah ke pasangan bawah dengan setengah putaran. Kiri atas, kanan atas, dan kiri bawah berpindah ke kanan bawah, kiri bawah, dan kanan atas.",
    ["234", "123", "134", "124", "34"]),
  row(8, "Pada pasangan contoh, tiap kolom diproses sendiri. Jika tepat satu petak kolom terisi, titik disalin ke petak lain dalam kolom itu. Jika kedua petak terisi, keduanya dihapus. Tentukan pasangan papan ketiga.",
    ["123", "14", "124"],
    "Pada papan ketiga kolom kiri penuh sehingga dikosongkan. Kolom kanan hanya berisi titik atas sehingga kedua petak kanan menjadi terisi.",
    ["23", "14", "12", "34", "1234"]),
  row(9, "Dalam tiap baris, papan ketiga menyisakan titik dari papan pertama menurut posisi titik papan kedua. Lengkapi baris terakhir.",
    ["124", "23", "14", "234", "134", "2", "123", "24"],
    "Hapus titik papan pertama yang juga muncul pada papan kedua. Pada baris terakhir hanya titik kanan atas yang harus dihapus dari papan pertama.",
    ["13", "24", "2", "134", "1234"]),
  row(9, "Di tiap baris, putar papan pertama seperempat putaran searah jarum jam. Lalu gabungkan dengan papan kedua, menghitung titik yang berimpit sekali saja. Apa hasil terakhir?",
    ["1", "3", "23", "24", "12", "123", "34", "24"],
    "Pasangan bawah berputar menjadi pasangan kiri. Gabungan pasangan kiri dengan titik kanan atas dan kiri bawah mengisi semua petak kecuali kanan bawah.",
    ["124", "134", "234", "14", "1234"]),
  row(9, "Baca setiap kolom dari atas ke bawah. Papan bawah menunjukkan semua petak yang statusnya berubah dari papan atas ke papan tengah. Lengkapi kolom kanan.",
    ["12", "134", "24", "23", "14", "123", "13", "3"],
    "Di kolom kanan, kanan atas tetap terisi. Kiri bawah menjadi kosong, sedangkan kiri atas dan kanan bawah menjadi terisi. Ketiga posisi perubahan itulah jawabannya.",
    ["134", "123", "24", "2", "1234"]),
];
