import { twk41 } from "./twk41.js";
import { topics } from "./topics.js";
import { lessons } from "./hots.js";
export const levels = ["Dasar", "Menengah", "Lanjutan"];
// In each authored set the first option is correct. Sessions shuffle display order.
const sets = [
  [
    [
      "Relawan dari enam provinsi bekerja di satu posko. Bahasa pengantar apa yang paling mendukung koordinasi lintas daerah?",
      "Bahasa Indonesia dengan bantuan terjemahan bila diperlukan|Bahasa bersama memudahkan koordinasi sekaligus menjaga akses.",
      "Bahasa daerah tuan rumah saja|Pendatang mungkin tidak memahami instruksi.",
      "Bahasa kelompok terbesar|Kelompok kecil tetap membutuhkan akses informasi.",
      "Bahasa asing untuk setiap instruksi|Kemampuan bahasa asing para relawan belum diketahui.",
      "Bahasa masing-masing tanpa penerjemahan|Instruksi antarregu dapat berbeda tafsir.",
    ],
    [
      "Musyawarah kampung selalu berlangsung saat nelayan melaut. Hasil rapat ditolak nelayan yang merasa tidak dilibatkan. Langkah pertama paling tepat?",
      "Sepakati waktu yang dapat dihadiri perwakilan semua mata pencaharian|Hambatan utama adalah jadwal yang menutup akses.",
      "Sebarkan notulen lebih luas|Membaca hasil berbeda dengan ikut menentukan keputusan.",
      "Pertahankan jam rapat dan tambah jumlah pemilih|Jumlah pemilih tidak menghilangkan hambatan jadwal.",
      "Berikan bantuan khusus kepada nelayan|Kompensasi tidak memulihkan hak berpendapat.",
      "Minta ketua kampung menetapkan hasil akhir|Keputusan sepihak dapat memperdalam jarak.",
    ],
    [
      "Anggaran hanya cukup untuk satu program lintas pulau. Tujuannya membangun rasa senasib melalui kerja bersama yang bertahan setelah acara. Program paling sesuai?",
      "Pasangkan sekolah dari dua pulau untuk mengelola proyek air bersih dengan evaluasi bersama selama setahun|Ada tanggung jawab bersama, durasi, dan manfaat nyata.",
      "Lomba video antarsekolah tentang cinta tanah air|Tema relevan, tetapi sekolah dapat bekerja sendiri-sendiri.",
      "Festival sehari dengan stan tiap daerah|Perjumpaan singkat belum menjamin kerja berkelanjutan.",
      "Beri perangkat belajar identik ke setiap sekolah|Pemerataan alat belum membentuk kerja lintas pulau.",
      "Kuliah umum daring bulanan dari pakar|Berkala tetapi peserta tidak bertanggung jawab atas proyek bersama.",
    ],
  ],
  [
    [
      "Setelah laporan dikirim, petugas menemukan kesalahan penjumlahan. Apa wujud integritas?",
      "Laporkan kekeliruan dan ajukan koreksi disertai bukti|Perbaikan terbuka dapat diaudit.",
      "Ganti berkas diam-diam|Riwayat perubahan hilang.",
      "Tunggu penerima menyadarinya|Data keliru dapat telanjur digunakan.",
      "Hapus data sumber|Bukti koreksi hilang.",
      "Koreksi di periode berikutnya saja|Laporan saat ini tetap salah.",
    ],
    [
      "Seorang penilai mengetahui adiknya menjadi peserta seleksi. Tata tertib mewajibkan pengungkapan konflik kepentingan. Apa tindakan terbaik sebelum menilai?",
      "Ungkapkan hubungan dan minta pengalihan penilaian sesuai prosedur|Pencegahan dilakukan sebelum keputusan dibuat.",
      "Gunakan rubrik tanpa memberi tahu panitia|Rubrik tidak menggugurkan kewajiban pengungkapan.",
      "Beri nilai lebih rendah kepada adik|Diskriminasi terbalik tetap tidak objektif.",
      "Beri tahu panitia setelah pengumuman|Terlambat mencegah konflik.",
      "Minta adik mengundurkan diri|Peserta tidak perlu kehilangan hak bila penilai bisa diganti.",
    ],
    [
      "Data penerima bantuan mengandung nomor identitas ganda. Tenggat hari ini. Sistem mengizinkan penundaan per entri dan pencairan bagi data yang sudah sah. Apa keputusan paling akuntabel?",
      "Tahan entri bermasalah, catat alasan, verifikasi, dan proses yang sah|Risiko dibatasi tanpa merugikan penerima lain.",
      "Hapus otomatis kemunculan kedua|Belum diketahui entri mana yang valid.",
      "Cairkan semuanya dan audit bulan depan|Pembayaran ganda dapat terjadi sekarang.",
      "Tunda semua pencairan hingga audit selesai|Entri sah ikut tertunda tanpa kebutuhan.",
      "Umumkan daftar lengkap di media sosial agar warga mengoreksi|Data pribadi terpapar di luar jalur verifikasi.",
    ],
  ],
  [
    [
      "Apa contoh kemampuan awal bela negara yang relevan bagi warga di wilayah rawan gempa?",
      "Mengikuti latihan evakuasi dan pertolongan pertama|Keterampilan praktis membantu keselamatan warga.",
      "Menunggu instruksi tanpa mempelajari jalur aman|Kesempatan persiapan terlewat.",
      "Mengunggah ulang semua prediksi gempa|Kabar tanpa verifikasi dapat memicu kepanikan.",
      "Menutupi informasi risiko demi citra wilayah|Warga kehilangan informasi penting.",
      "Memasuki bangunan rusak tanpa pelatihan|Risiko korban baru meningkat.",
    ],
    [
      "Pesan anonim meminta warga segera meninggalkan kota karena ancaman yang belum terlihat. Ada kanal darurat resmi. Apa langkah awal?",
      "Periksa pengumuman dan laporkan pesan ke kanal resmi|Kebenaran diperiksa tanpa memperluas rumor.",
      "Teruskan dengan tambahan kata mungkin|Pesan belum terverifikasi tetap menyebar.",
      "Nyatakan pesan pasti palsu|Belum ada bukti untuk memastikan itu.",
      "Blokir semua informasi tentang ancaman|Peringatan sah juga dapat terlewat.",
      "Umumkan lokasi pengirim yang diduga|Dugaan tidak cukup untuk menuduh seseorang.",
    ],
    [
      "Persediaan darah menipis setelah bencana. Relawan tidak memenuhi syarat donor tetapi mampu mengelola transportasi. Mana kontribusi paling tepat?",
      "Koordinasikan transportasi calon donor yang memenuhi syarat dengan unit transfusi|Keahlian dipakai untuk mengatasi kebutuhan tanpa melanggar standar medis.",
      "Mendesak petugas mengabaikan syarat donor|Keselamatan donor dan penerima terancam.",
      "Mengirim semua warga sekaligus tanpa jadwal|Fasilitas bisa kewalahan.",
      "Menentukan sendiri siapa yang layak mendonor|Penilaian medis merupakan tugas tenaga berwenang.",
      "Menyimpan daftar riwayat kesehatan donor di grup terbuka|Informasi sensitif tidak perlu dibagikan.",
    ],
  ],
  [
    [
      "Panitia menyediakan jeda agar peserta dapat beribadah sesuai keyakinan. Nilai yang paling langsung tampak?",
      "Sila pertama|Kebebasan menjalankan ibadah adalah fokus.",
      "Sila kedua|Penghormatan martabat relevan secara luas, tetapi objek spesifiknya ibadah.",
      "Sila ketiga|Tidak ada persoalan utama mengenai keutuhan bangsa.",
      "Sila keempat|Proses musyawarah tidak dibahas.",
      "Sila kelima|Distribusi sumber daya bukan inti kasus.",
    ],
    [
      "Seorang petugas menghentikan ejekan kepada pasien miskin lalu memindahkan wawancara ke ruangan privat. Nilai utama yang dilindungi?",
      "Kemanusiaan yang adil dan beradab|Tindakan langsung melindungi martabat dan privasi.",
      "Keadilan sosial|Kasus tidak mengatur distribusi layanan.",
      "Persatuan Indonesia|Tidak ada konflik keutuhan kelompok.",
      "Kerakyatan|Tidak terjadi pengambilan keputusan kolektif.",
      "Ketuhanan|Kebebasan beragama tidak menjadi fokus.",
    ],
    [
      "Usulan warga minoritas didengar tetapi ditolak setelah data biaya diperiksa bersama. Warga menerima alternatif hasil pembahasan. Indikator terkuat sila keempat?",
      "Alasan tiap usul diuji bersama sebelum menetapkan alternatif|Pertimbangan rasional dan partisipasi membentuk keputusan.",
      "Semua warga mendapat anggaran sama|Data tidak menyebut pembagian sama dan fokusnya distribusi.",
      "Usul minoritas selalu diterima|Musyawarah tidak mewajibkan menerima setiap usul.",
      "Ketua bertanggung jawab atas semua pilihan|Tanggung jawab pimpinan belum membuktikan partisipasi.",
      "Tidak ada lagi perbedaan pendapat|Kesepakatan tidak mengharuskan pendapat awal identik.",
    ],
  ],
  [
    [
      "Ketentuan “Negara Indonesia adalah negara hukum” terdapat dalam pasal mana?",
      "Pasal 1 ayat (3)|Ayat ini menegaskan negara hukum.",
      "Pasal 1 ayat (1)|Mengatur negara kesatuan berbentuk republik.",
      "Pasal 1 ayat (2)|Mengatur kedaulatan rakyat.",
      "Pasal 27 ayat (3)|Mengatur pembelaan negara.",
      "Pasal 36|Mengatur bahasa negara.",
    ],
    [
      "Soal mengutip jaminan negara atas kemerdekaan tiap-tiap penduduk untuk memeluk agama dan beribadat. Ketentuan paling spesifik?",
      "Pasal 29 ayat (2)|Subjeknya tiap-tiap penduduk dan negara sebagai penjamin.",
      "Pasal 29 ayat (1)|Menyatakan dasar Ketuhanan Yang Maha Esa.",
      "Pasal 28E ayat (1)|Temanya serupa, tetapi rumusannya berawal dari kebebasan setiap orang.",
      "Pasal 30 ayat (1)|Berkaitan dengan pertahanan dan keamanan.",
      "Pasal 31 ayat (1)|Menjamin hak pendidikan warga.",
    ],
    [
      "Perancang kebijakan menyatakan semua jaminan konstitusi hanya berlaku untuk warga negara. Pasangan pasal mana yang langsung menunjukkan perbedaan cakupan subjek?",
      "Pasal 28D ayat (1) dan Pasal 31 ayat (1)|Jaminan kepastian hukum yang adil berlaku bagi setiap orang, sedangkan rumusan hak pendidikan menyebut warga negara.",
      "Pasal 27 ayat (1) dan Pasal 27 ayat (3)|Keduanya menyebut warga negara.",
      "Pasal 31 ayat (1) dan Pasal 31 ayat (2)|Kedua ayat memuat warga negara sebagai subjek pendidikan.",
      "Pasal 30 ayat (1) dan Pasal 27 ayat (3)|Keduanya menyebut warga negara.",
      "Pasal 27 ayat (2) dan Pasal 31 ayat (1)|Kedua jaminan dirumuskan bagi warga negara.",
    ],
  ],
  [
    [
      "Apa bentuk negara Indonesia menurut Pasal 1 ayat (1) UUD 1945?",
      "Kesatuan|Istilah ini menunjukkan susunan negara.",
      "Federasi|Indonesia tidak terdiri atas negara bagian.",
      "Konfederasi|Indonesia bukan persekutuan negara berdaulat.",
      "Republik sebagai lawan kesatuan|Republik menjelaskan bentuk pemerintahan dan dapat berjalan bersama kesatuan.",
      "Parlementer|Istilah ini terkait sistem pemerintahan.",
    ],
    [
      "Dua daerah memilih jam layanan berbeda untuk memenuhi standar nasional yang sama. Keduanya berwenang mengatur jam tersebut. Apa kesimpulan yang tepat?",
      "Variasi itu dapat dibenarkan dalam kerangka otonomi|Cara layanan boleh menyesuaikan kebutuhan lokal.",
      "Daerah sudah memiliki kedaulatan sendiri|Otonomi tidak sama dengan kedaulatan.",
      "Jam harus selalu identik|Standar hasil tidak mensyaratkan jam identik dalam kasus ini.",
      "Standar nasional tidak lagi berlaku|Daerah tetap terikat standar.",
      "Perbedaan jam mengubah bentuk negara|Pilihan teknis tidak mengubah konstitusi.",
    ],
    [
      "Usul perubahan UUD memenuhi syarat dukungan dan kuorum, tetapi mengubah Indonesia menjadi federasi. Bagaimana menilainya?",
      "Materi tersebut tetap dibatasi Pasal 37 ayat (5)|Bentuk NKRI dikecualikan dari perubahan meski syarat prosedur terpenuhi.",
      "Sah karena kuorum merupakan syarat terakhir|Syarat prosedural tidak menghapus larangan materi.",
      "Sah jika hanya berlaku di sebagian wilayah|Usul tetap mengubah bentuk negara.",
      "Dapat ditetapkan melalui peraturan daerah|Perda tidak berwenang mengubah UUD.",
      "Otomatis sah bila didukung semua kepala daerah|Dukungan politik tidak menghapus batas konstitusi.",
    ],
  ],
  [
    [
      "Apa makna semboyan Bhinneka Tunggal Ika dalam kehidupan bersama?",
      "Menjaga persatuan dengan mengakui perbedaan|Identitas beragam dapat hidup dalam satu bangsa.",
      "Menghapus tradisi lokal|Keseragaman bukan syarat persatuan.",
      "Membatasi interaksi antarkelompok|Pemisahan menghambat kehidupan bersama.",
      "Menetapkan budaya mayoritas sebagai satu-satunya identitas|Kelompok lain terpinggirkan.",
      "Membedakan hak atas dasar suku|Hak setara harus dijaga.",
    ],
    [
      "Pertemuan warga memakai istilah lokal yang tidak dipahami pendatang. Bagaimana menjaga tradisi dan akses keputusan?",
      "Pertahankan istilah budaya dan jelaskan artinya dalam bahasa Indonesia sebelum diskusi|Makna tradisi dan partisipasi sama-sama terjaga.",
      "Berikan terjemahan setelah keputusan|Terlambat untuk ikut berdiskusi.",
      "Larang seluruh istilah lokal|Tradisi dapat dipertahankan lewat penjelasan.",
      "Bentuk forum pendatang terpisah tanpa suara|Pendatang tidak ikut menentukan keputusan.",
      "Serahkan suara pendatang kepada mayoritas|Pilihan pendatang belum tentu terwakili.",
    ],
    [
      "Sebuah lomba mewajibkan tim menampilkan budaya daerah. Siswa dari kelompok kecil dianggap harus mewakili seluruh kelompoknya, padahal ia ingin mengerjakan tata cahaya. Apa solusi terbaik?",
      "Tawarkan peran sesuai minat dan konsultasikan materi budaya kepada narasumber yang bersedia|Representasi tidak membebankan identitas kepada satu siswa.",
      "Wajibkan ia tampil untuk menjamin keberagaman|Keberagaman simbolis dicapai dengan paksaan.",
      "Hapus seluruh unsur budaya dari lomba|Syarat kegiatan tidak terpenuhi.",
      "Izinkan ia keluar dari tim agar tidak tertekan|Partisipasi bermakna justru hilang.",
      "Pilih unsur budaya mayoritas saja tanpa diskusi|Kesempatan memahami keragaman menyempit.",
    ],
  ],
  [
    [
      "“Sebagian siswa menggunakan bus. Semua pengguna bus menerima kartu.” Apa simpulan yang pasti?",
      "Sebagian siswa menerima kartu|Siswa pengguna bus termasuk penerima kartu.",
      "Semua siswa menerima kartu|Tidak ada informasi lengkap tentang siswa lain.",
      "Semua penerima kartu adalah siswa|Teks tidak membatasi penerima pada siswa.",
      "Tidak ada siswa yang berjalan kaki|Cara perjalanan siswa lain tidak disebutkan.",
      "Hanya pengguna bus menerima kartu|Implikasi tidak dapat dibalik begitu saja.",
    ],
    [
      "Persentase kelulusan naik dari 60% menjadi 75%. Jumlah peserta tiap tahun tidak disebutkan. Pernyataan yang pasti benar?",
      "Tingkat kelulusan bertambah 15 poin persentase|Selisih dua persentase adalah 75 dikurangi 60.",
      "Jumlah lulusan naik 15 orang|Jumlah peserta tidak diketahui.",
      "Kenaikan relatifnya 15%|Kenaikan relatif adalah 15 dibagi 60 atau 25%.",
      "Jumlah peserta tetap|Teks tidak memberi angka peserta.",
      "Jumlah peserta yang gagal pasti berkurang|Jika peserta bertambah banyak, jumlah gagal dapat naik.",
    ],
    [
      "“Survei sukarela daring diikuti 400 pengguna aplikasi. Sebanyak 82% responden menyukai fitur baru.” Editor ingin menyimpulkan bahwa mayoritas warga kota menyukainya. Kritik terkuat?",
      "Responden memilih sendiri untuk ikut dan hanya berasal dari pengguna aplikasi|Sampel belum tentu mewakili seluruh warga, termasuk nonpengguna.",
      "Persentase di bawah 90% tidak pernah bermakna|Tidak ada ambang semacam itu dalam teks.",
      "Survei daring selalu menghasilkan jawaban palsu|Media survei tidak membuktikan kepalsuan.",
      "Empat ratus orang pasti terlalu sedikit untuk setiap kota|Ukuran saja tidak menentukan keterwakilan.",
      "Sebanyak 18% responden pasti menolak fitur|Mereka mungkin netral atau ragu.",
    ],
  ],
  [
    [
      "Manakah bentuk yang tepat untuk menyatakan lokasi dan tindakan pasif?",
      "Berkas disimpan di lemari.|Awalan di- melekat pada verba, kata depan di terpisah dari tempat.",
      "Berkas di simpan di lemari.|Awalan pada simpan harus melekat.",
      "Berkas disimpan dilemari.|Lemari menunjukkan tempat.",
      "Berkas di simpan dilemari.|Kedua bentuk di tertukar.",
      "Berkas di-simpan di lemari.|Awalan pada kata dasar ini tidak memakai tanda hubung.",
    ],
    [
      "Sunting “Bagi semua peserta diminta membawa kartu.” Pilih perbaikan yang mempertahankan bentuk permintaan dan cakupan.",
      "Semua peserta diminta membawa kartu.|Subjek jelas dan permintaan tetap mencakup semua peserta.",
      "Bagi semua peserta diminta untuk membawa kartu.|Kata bagi masih menghalangi subjek.",
      "Beberapa peserta diminta membawa kartu.|Cakupan menyempit.",
      "Semua peserta boleh membawa kartu.|Permintaan berubah menjadi izin.",
      "Semua peserta diminta agar supaya membawa kartu.|Agar dan supaya berlebihan jika dipakai bersama.",
    ],
    [
      "Ketentuan awal menyebut hanya peserta gelombang kedua boleh memilih ujian daring atau luring. Kalimat pengumuman mana yang mempertahankan batas itu?",
      "Hanya peserta gelombang kedua yang boleh memilih ujian daring atau luring.|Hanya membatasi peserta dan atau mempertahankan pilihan.",
      "Peserta gelombang kedua hanya boleh memilih ujian daring.|Pilihan luring hilang.",
      "Peserta gelombang kedua wajib mengikuti ujian daring dan luring.|Izin berubah menjadi kewajiban mengikuti keduanya.",
      "Semua peserta boleh memilih ujian daring atau luring.|Syarat gelombang dihapus.",
      "Hanya peserta gelombang kedua yang wajib mengikuti ujian daring.|Pilihan diganti satu kewajiban.",
    ],
  ],
];
export const bank = topics
  .flatMap((topic, i) => {
    const l = lessons[topic.id];
    return [
      {
        id: topic.id,
        topic: i,
        level: 2,
        text: l.case + " " + l.ask,
        key: l.key,
        options: l.options,
      },
      ...sets[i].map(([text, ...choices], level) => ({
        id: topic.id + "-" + level,
        topic: i,
        level,
        text,
        key: 0,
        options: choices.map((pair) => pair.split("|")),
      })),
    ];
  })
  .concat(twk41);
export const byId = Object.fromEntries(bank.map((q) => [q.id, q]));
