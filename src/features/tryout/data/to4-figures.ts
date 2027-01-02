import type { Row } from "./bankRows";
import { blank, panel } from "./to1-tiu";

// Each digit gives the height of one stack, read from left to right.
function stacks(code: string) {
  const heights = [...code].map(Number);
  const blocks = heights
    .map((height, column) =>
      Array.from(
        { length: height },
        (_, level) =>
          `<rect x="${10 + column * 29}" y="${75 - level * 16}" width="22" height="13" rx="2" fill="#214e87"/>`,
      ).join(""),
    )
    .join("");
  return `<svg class="tile complex" role="img" aria-label="Tinggi tumpukan dari kiri ke kanan: ${heights.join(", ")} balok" viewBox="0 0 100 100"><path d="M6 91H94" stroke="#526780" stroke-width="2"/>${blocks}</svg>`;
}

function row(
  topic: number,
  question: string,
  given: string[],
  explanation: string,
  choices: [string, string, string, string, string],
): Row {
  const diagram = panel([...given.map(stacks), blank], topic === 9);
  const [a, b, c, d, e] = choices.map(stacks);
  return [topic, question + diagram, explanation, a, b, c, d, e];
}

export const figures: Row[] = [
  row(
    7,
    "Dua jenis pertukaran posisi dilakukan bergantian. Pilih susunan berikutnya.",
    ["124", "214", "241", "421", "412"],
    "Mula-mula tumpukan kiri dan tengah bertukar, lalu tengah dan kanan bertukar. Setelah 4–1–2, giliran kiri dan tengah bertukar sehingga hasilnya 1–4–2.",
    ["142", "421", "214", "241", "124"],
  ),
  row(
    7,
    "Gambar pada urutan ganjil dan genap membentuk dua deret. Lengkapi deret ini.",
    ["123", "245", "231", "524", "312", "452", "123"],
    "Pada urutan ganjil, tumpukan kiri pindah ke ujung kanan. Pada urutan genap, tumpukan kanan pindah ke ujung kiri. Gambar kedelapan mengikuti 4–5–2 dan menjadi 2–4–5.",
    ["245", "524", "231", "254", "452"],
  ),
  row(
    7,
    "Setiap langkah memindahkan satu balok di antara dua tumpukan. Pasangan asal dan tujuan berulang. Apa gambar berikutnya?",
    ["333", "243", "234", "333", "243"],
    "Satu balok berpindah dari kiri ke tengah, dari tengah ke kanan, lalu dari kanan ke kiri. Setelah 2–4–3, pindahkan satu balok dari tengah ke kanan menjadi 2–3–4.",
    ["234", "333", "252", "342", "144"],
  ),
  row(
    8,
    "Pasangan pertama menunjukkan pencerminan dan penambahan satu balok. Terapkan aturan yang sama pada gambar ketiga.",
    ["124", "422", "341"],
    "Balik urutan tumpukan, lalu tambahkan satu balok di kanan. Pada contoh, 1–2–4 menjadi 4–2–1 lalu 4–2–2. Dari 3–4–1 diperoleh 1–4–4.",
    ["144", "143", "243", "342", "154"],
  ),
  row(
    8,
    "Setiap tumpukan diganti dengan balok yang dibutuhkan untuk mencapai tinggi sasaran yang sama. Gunakan pasangan pertama untuk menentukan hasil gambar ketiga.",
    ["142", "524", "235"],
    "Tumpukan yang bersesuaian berjumlah enam balok, misalnya 1 dengan 5 dan 4 dengan 2. Maka pasangan untuk 2–3–5 adalah 4–3–1.",
    ["431", "134", "321", "432", "541"],
  ),
  row(
    8,
    "Pada pasangan pertama, satu balok dipindahkan menurut peringkat tinggi tumpukan. Tentukan pasangan gambar ketiga.",
    ["153", "243", "432"],
    "Pindahkan satu balok dari tumpukan tertinggi ke yang terendah. Pada 4–3–2, tumpukan kiri menyumbang satu balok ke kanan sehingga ketiganya setinggi tiga balok.",
    ["333", "342", "423", "441", "234"],
  ),
  row(
    9,
    "Pada setiap baris, bandingkan tinggi tumpukan yang seposisi pada dua gambar pertama. Pilih gambar ketiga.",
    ["154", "321", "233", "413", "152", "341", "251", "514"],
    "Tinggi hasil adalah selisih antara tumpukan yang lebih tinggi dan yang lebih rendah pada tiap posisi. Selisih untuk 2–5–1 dan 5–1–4 berturut-turut 3, 4, dan 3.",
    ["343", "334", "443", "313", "243"],
  ),
  row(
    9,
    "Pada setiap baris, tiap tumpukan di gambar ketiga disalin dari posisi yang sama di salah satu gambar sebelumnya. Posisi kiri, tengah, dan kanan masing-masing memiliki aturan pemilihan tetap.",
    ["142", "321", "122", "413", "254", "453", "235", "412"],
    "Gambar ketiga mengambil tumpukan luar dari gambar pertama dan tumpukan tengah dari gambar kedua. Pada baris terakhir, pertahankan 2 dan 5 dari 2–3–5, lalu sisipkan 1 dari 4–1–2.",
    ["215", "432", "235", "412", "212"],
  ),
  row(
    9,
    "Baca matriks dari atas ke bawah. Di setiap kolom, gambar tengah menunjukkan perubahan urutan dan gambar bawah menunjukkan perpindahan satu balok. Lengkapi kolom terakhir.",
    ["124", "235", "314", "241", "352", "143", "142", "253"],
    "Dari atas ke tengah, pindahkan tumpukan kiri ke ujung kanan. Dari tengah ke bawah, pindahkan satu balok dari kiri ke kanan. Pada kolom terakhir, 3–1–4 menjadi 1–4–3, lalu 0–4–4 sehingga posisi kiri kosong.",
    ["044", "242", "134", "143", "053"],
  ),
];
