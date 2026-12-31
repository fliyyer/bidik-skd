import { Link } from "react-router-dom";
import { useState } from "react";
import {
  ArrowRight,
  Lightbulb,
  ScanSearch,
  Target,
  ShieldCheck,
  BookOpen,
} from "lucide-react";
import { bank, topics } from "./tkp";

const guides = {
  tik: {
    title: "Amankan dulu, lalu pastikan sistem bisa dipakai dengan benar",
    steps: [
      [
        "Kenali risikonya",
        "Ada data terbuka, transaksi mencurigakan, atau informasi keliru? Hentikan paparan yang masih berlangsung sesuai kewenanganmu.",
      ],
      [
        "Periksa sumbernya",
        "Cocokkan data dengan bukti asli. Simpan catatan seperlunya dan laporkan insiden lewat kanal resmi tanpa menyebarkan data pribadi.",
      ],
      [
        "Uji hasilnya",
        "Untuk masalah akses, coba kembali bersama pengguna. Untuk aplikasi baru, minta rekan mempraktikkan sendiri tanpa berbagi akun.",
      ],
    ],
    trap: "Membagikan tutorial cocok untuk pengenalan. Jika rekan sudah berulang kali gagal, pendampingan sampai bisa mandiri lebih kuat.",
  },
  antiradikalisme: {
    title: "Sesuaikan tindakan dengan tingkat ancaman",
    steps: [
      [
        "Sikap mengkhawatirkan",
        "Jika belum ada rencana atau sasaran, ajak bicara secara pribadi. Dengarkan, tolak pembenaran kekerasan, dan tawarkan dukungan.",
      ],
      [
        "Ajakan menyasar kelompok",
        "Batasi penyebaran jika berwenang. Lindungi pihak yang disasar, simpan bukti seperlunya, dan laporkan tanpa mengunggah ulang ajakan.",
      ],
      [
        "Ancaman segera",
        "Jika waktu dan tempat spesifik disebutkan, segera hubungi keamanan dan layanan darurat. Jauhkan orang dari bahaya sesuai prosedur.",
      ],
    ],
    trap: "Jangan menilai risiko dari agama, suku, atau penampilan. Yang menentukan respons ialah tindakan, sasaran, dan seberapa mendesak ancamannya.",
  },
  profesionalisme: {
    title: "Jaga mutu pekerjaan sampai hasil akhirnya bisa dipercaya",
    steps: [
      [
        "Tentukan kewajiban",
        "Cek tenggat, dampak kesalahan, serta tugas yang memerlukan mandat khusus. Bila dua agenda bertabrakan, koordinasikan pengganti yang sah.",
      ],
      [
        "Ambil tindakan",
        "Pakai prosedur cadangan saat sistem gagal. Jika angka keliru, cek sumbernya dan telusuri tabel, grafik, atau keputusan yang ikut berubah.",
      ],
      [
        "Tutup pekerjaan",
        "Beri tahu pihak terdampak, batalkan versi lama bila perlu, lalu cek ulang bahwa dokumen benar sudah diterima sebelum tenggat.",
      ],
    ],
    trap: "Menjelaskan masalah kepada atasan saja kurang kuat jika kamu berwenang memperbaikinya saat itu. Sebaliknya, jangan melampaui mandat demi mengejar waktu.",
  },
  jejaring: {
    title: "Hubungkan orang yang tepat dan pastikan kerja sama berjalan",
    steps: [
      [
        "Dengar pihak terkait",
        "Temukan hambatan setiap pihak sebelum mengubah rencana. Libatkan mitra saat anggaran atau jadwal masih bisa dipengaruhi.",
      ],
      [
        "Sepakati pembagian",
        "Tentukan siapa melakukan apa, kapan selesai, dan dokumen mana yang berlaku. Cocokkan peran dengan kemampuan serta izin akses.",
      ],
      [
        "Pastikan serah terima",
        "Hubungkan pelaksana dengan penerima bantuan, minta konfirmasi hasil dan periksa hambatan sebelum tenggat.",
      ],
    ],
    trap: "Memberi nomor kontak membuka jalur komunikasi. Jika kamu penghubung, pastikan kedua pihak siap, saling memahami tugas, dan mengonfirmasi hasilnya.",
  },
  pelayanan: {
    title: "Bantu warga sampai jelas hasilnya, dengan aturan yang sama",
    steps: [
      [
        "Pahami kebutuhan",
        "Tanyakan kendala spesifik, tenggat, dan cara komunikasi yang nyaman. Periksa riwayat agar warga tidak perlu mengulang proses.",
      ],
      [
        "Bantu sesuai prosedur",
        "Pandu pemohon menyelesaikan langkahnya. Jika perlu dirujuk, pastikan petugas yang berwenang siap menerima.",
      ],
      [
        "Beri kepastian",
        "Pastikan bukti diterima atau sepakati waktu pembaruan yang bisa kamu tepati. Jika keluhan berulang, perbaiki sumber hambatannya.",
      ],
    ],
    trap: "Ramah tidak berarti memberi pengecualian. Berkas wajib yang kurang tetap berstatus belum lengkap, tetapi pemohon perlu tahu cara dan batas waktu perbaikannya.",
  },
  budaya: {
    title: "Hormati kebutuhan dan jaga kesempatan berpartisipasi",
    steps: [
      [
        "Tanyakan dengan hormat",
        "Cari tahu apa yang dibutuhkan atau diizinkan. Bahas hal sensitif secara pribadi tanpa membuat asumsi tentang kelompok seseorang.",
      ],
      [
        "Sesuaikan cara",
        "Pilih penyesuaian yang layak, misalnya menerjemahkan istilah, mengatur ulang jadwal, atau mengganti foto yang belum diizinkan.",
      ],
      [
        "Cek keterlibatan",
        "Pastikan orang tetap bisa belajar, bicara, atau mengambil keputusan. Bila terjadi ejekan, hentikan dan pulihkan ruang partisipasi.",
      ],
    ],
    trap: "Perlakuan seragam bisa membuat seseorang kehilangan kesempatan. Cari opsi yang menjaga akses setara sekaligus menghormati privasi dan persetujuan.",
  },
};
const symbols = [ScanSearch, ShieldCheck, Target];
function Compare({
  q,
}: {
  q: { options: string[][]; weights: number[]; text: string; tip: string };
}) {
  const [pick, setPick] = useState<number | null>(null);
  const revealed = pick !== null;
  const pair = q.options.map((_, i) => i).filter((i) => q.weights[i] >= 4);
  return (
    <div className="tkpCompare">
      <p className="my-4">{q.text}</p>
      <div className="grid gap-4 md:grid-cols-2">
        {pair.map((i) => (
          <button
            key={i}
            className="tkpChoice"
            disabled={revealed}
            data-option={i}
            aria-pressed={pick === i}
            onClick={() => setPick(i)}
          >
            <b>
              Pilihan {"ABCDE"[i]}
              {revealed && " · " + q.weights[i] + " poin"}
              {pick === i && " · Pilihanmu"}
            </b>
            <span>{q.options[i][0]}</span>
            {revealed && <span className="tkpReason">{q.options[i][1]}</span>}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {revealed && (
          <p className="tkpNote">
            <Lightbulb />
            <span>
              <b>
                {pick < 0
                  ? "Pembeda utama"
                  : q.weights[pick] === 5
                    ? "Tepat, 5 poin"
                    : "Pilihanmu 4 poin"}
              </b>{" "}
              · {q.tip}
            </span>
          </p>
        )}
      </div>
      <button className="mt-4" onClick={() => setPick(revealed ? null : -1)}>
        {revealed ? "Coba lagi" : "Lihat perbandingan poin"}
      </button>
    </div>
  );
}
export function TkpGuide({ stage }: { stage?: string }) {
  const topic = topics.find((t) => t.id === stage) ?? topics[0];
  const { id, title } = topic;
  const guide = guides[id as keyof typeof guides];
  const items = bank.filter((q) => topics[q.topic].id === id);
  const [selected, select] = useState(0);
  return (
    <div className="tkpGuide">
      <div className="heading">
        <h1>Materi & Cheat Sheet TKP</h1>
      </div>
      <p className="text-(color:--muted)">
        Saat dua jawaban sama-sama baik, periksa peranmu, risiko paling
        mendesak, dan hasil yang bisa dipastikan. Bobot contoh mengikuti latihan
        TKP.
      </p>
      <div className="labFilters flex" aria-label="Kategori TKP">
        {topics.map((t) => (
          <Link
            key={t.id}
            to={"/tkp/materi/" + t.id}
            aria-current={t.id === id ? "page" : undefined}
          >
            {t.id === "tik" ? "TIK" : t.title}
          </Link>
        ))}
      </div>
      <section className="panel">
        <b className="flex gap-2 items-center text-(color:--blue)">
          <BookOpen />
          {title}
        </b>
        <h2 className="mt-3">{guide.title}</h2>
        <div className="grid gap-4 lg:grid-cols-3 my-5">
          {guide.steps.map(([label, body], i) => {
            const Icon = symbols[i];
            return (
              <div key={label} className="rounded-2xl bg-(color:--soft) p-5">
                <h3 className="flex items-center gap-2 text-(color:--blue)">
                  <Icon />
                  {label}
                </h3>
                <p className="mt-2">{body}</p>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3">
          <Lightbulb className="mt-1 text-(color:--blue)" />
          <span>
            <b>Jebakan umum. </b>
            {guide.trap}
          </span>
        </div>
      </section>
      <section className="panel mt-5">
        <div className="flex flex-wrap gap-4 justify-between items-center">
          <h2>Mana yang bernilai 5 poin?</h2>
          <select
            aria-label="Pilih contoh kasus"
            value={selected}
            onChange={(e) => select(Number(e.target.value))}
          >
            {items.map(({ title: name }, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </div>
        <p>
          Pilih satu dari dua respons terkuat atau langsung buka pembahasannya.
          Percobaan ini tidak memengaruhi skor latihan.
        </p>
        <Compare key={items[selected].id} q={items[selected]} />
      </section>
      <div className="flex justify-end mt-5">
        <Link className="primary" to={"/tkp/latihan/" + id}>
          Latih {items.length} soal kategori ini <ArrowRight />
        </Link>
      </div>
    </div>
  );
}
