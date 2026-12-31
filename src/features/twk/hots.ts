// Each choice pairs an action or conclusion with its rationale.
import type { TwkLesson } from "../../types/domain";
export const lessons: Record<string, TwkLesson> = {
  nasionalisme: {
    focus: "Siapa yang belum terwakili?",
    steps: [
      [
        "Bedakan tujuan dan cara",
        "Persatuan adalah tujuan. Seragam, bahasa, dan tata acara hanya sarana. Periksa apakah cara itu justru menghalangi partisipasi.",
      ],
      [
        "Petakan dampak",
        "Tulis siapa yang terbantu dan siapa yang kehilangan akses. Hak dasar kelompok kecil tetap perlu dilindungi meski mayoritas setuju.",
      ],
      [
        "Bandingkan dua opsi terbaik",
        "Cari opsi yang mempertahankan ruang bersama sekaligus memberi peran bermakna kepada kelompok yang terdampak.",
      ],
    ],
    trap: "Kesepakatan mayoritas tampak demokratis. Periksa siapa yang bisa ikut menyuarakan kepentingannya sebelum pemungutan suara.",
    contrast: [
      "Jika hambatannya bahasa",
      "Sediakan bahasa pengantar bersama dan bantuan penerjemahan.",
      "Jika hambatannya keterwakilan",
      "Libatkan wakil terdampak dalam perencanaan, bukan hanya sebagai penonton.",
    ],
    case: "Sekolah menggelar festival untuk memperkuat identitas nasional. Hasil jajak pendapat memilih budaya lokal sebagai tema. Murid pindahan dari beberapa provinsi belum mengikuti jajak pendapat. Waktu cukup untuk satu pertunjukan bersama, dan tema lokal harus dipertahankan.",
    ask: "Usulan mana yang paling memenuhi tujuan festival sekaligus mengatasi masalah keterwakilan?",
    key: 2,
    options: [
      [
        "Ulangi jajak pendapat untuk memilih satu budaya dengan suara terbanyak.",
        "Semua bisa memilih, tetapi budaya dengan suara terbanyak tetap dapat menutup ruang kontribusi kelompok lain.",
      ],
      [
        "Pertahankan pertunjukan dan tugaskan murid pindahan mengelola dokumentasi.",
        "Ada pembagian tugas, tetapi murid pindahan belum ikut menentukan isi pertunjukan.",
      ],
      [
        "Susun cerita bertema lokal bersama murid lama dan baru, dengan adegan tentang perjumpaan budaya mereka.",
        "Tema dan batas waktu terjaga. Semua kelompok ikut menyusun satu karya yang mewakili pengalaman bersama.",
      ],
      [
        "Sediakan panggung terpisah untuk budaya murid pindahan pada hari yang sama.",
        "Ruang ekspresi bertambah, tetapi waktu hanya cukup untuk satu pertunjukan.",
      ],
      [
        "Ganti tema dengan lagu nasional yang sudah dikenal seluruh murid.",
        "Lagu nasional dapat menyatukan, tetapi menghapus tema yang wajib dipertahankan.",
      ],
    ],
  },
  integritas: {
    focus: "Koreksi sah atau manipulasi?",
    steps: [
      [
        "Temukan fakta yang pasti",
        "Pisahkan bukti transaksi, kekurangan dokumen, dan dugaan pelanggaran. Dokumen belum lengkap belum membuktikan kecurangan.",
      ],
      [
        "Uji jejak perubahan",
        "Siapa yang mengubah data, dengan kewenangan apa, dan di mana buktinya? Koreksi yang sah dapat ditelusuri.",
      ],
      [
        "Periksa urutan tindakan",
        "Cegah data keliru disahkan, dokumentasikan temuan, lalu tindak lanjuti melalui prosedur. Perhatikan kewajiban melapor dalam soal.",
      ],
    ],
    trap: "Loyalitas kepada tim terasa positif. Jika sebuah opsi menyembunyikan informasi penting dari pengambil keputusan, loyalitas itu mengorbankan akuntabilitas.",
    contrast: [
      "Bukti baru tersedia",
      "Verifikasi dan perbaiki data melalui prosedur koreksi.",
      "Bukti belum tersedia",
      "Catat status sementara secara jujur dan minta kelengkapan.",
    ],
    case: "Laporan harus masuk hari ini. Dari 40 kegiatan, 38 sudah terverifikasi dan dua masih menunggu bukti. Sistem menerima laporan sementara dengan catatan. Ketua tim yakin semua terlaksana dan meminta laporan lengkap agar evaluasi tidak tertunda.",
    ask: "Sebagai verifikator, tindakan mana yang menjaga keandalan laporan dan ketepatan waktu?",
    key: 3,
    options: [
      [
        "Tandai semua selesai dan simpan pesan ketua tim sebagai jaminan.",
        "Pesan itu membuktikan adanya permintaan, belum membuktikan kegiatan terlaksana.",
      ],
      [
        "Tunda seluruh laporan sampai dua bukti masuk.",
        "Kelengkapan terjaga, tetapi tenggat terlewat padahal tersedia mekanisme sementara.",
      ],
      [
        "Laporkan 38 kegiatan sebagai seluruh kegiatan yang direncanakan.",
        "Mengubah jumlah rencana menyembunyikan dua kegiatan yang belum diverifikasi.",
      ],
      [
        "Laporkan 38 dari 40 terverifikasi, catat dua yang tertunda, dan jadwalkan verifikasi susulan.",
        "Status setiap kegiatan dapat ditelusuri, tenggat terpenuhi dan ada tindak lanjut.",
      ],
      [
        "Tandai dua kegiatan gagal agar laporan tidak melebihkan capaian.",
        "Belum ada bukti pelaksanaan tidak sama dengan bukti kegagalan.",
      ],
    ],
  },
  "bela-negara": {
    focus: "Seberapa mendesak ancamannya?",
    steps: [
      [
        "Nilai risiko langsung",
        "Jika ada ancaman nyata terhadap nyawa, utamakan keselamatan di lokasi. Jika baru berupa kabar, periksa sumber dan jangan memperluas kepanikan.",
      ],
      [
        "Cari batas peran",
        "Tentukan apa yang mampu dan boleh dilakukan tokoh. Melapor dan mengarahkan warga ke tempat aman bisa dilakukan tanpa mengambil tugas petugas teknis.",
      ],
      [
        "Pilih saluran informasi",
        "Bedakan informasi yang dibutuhkan petugas dari informasi yang layak disebarkan kepada publik.",
      ],
    ],
    trap: "Tindakan paling berani bisa menambah korban bila dilakukan tanpa keahlian. Sebaliknya, menunggu kepastian juga berbahaya jika ancaman sudah terlihat.",
    contrast: [
      "Kabar tanpa bukti",
      "Hubungi sumber resmi sebelum meneruskan peringatan.",
      "Bahaya terlihat langsung",
      "Jauhi sumber bahaya, peringatkan orang sekitar dari lokasi aman, dan hubungi petugas.",
    ],
    case: "Seorang relawan di posko melihat kabel listrik putus menjuntai ke jalan yang biasa dilalui pengungsi. Belum diketahui apakah kabel masih bertegangan. Ada jalur alternatif yang telah diperiksa. Relawan tidak terlatih menangani listrik.",
    ask: "Langkah awal mana yang paling melindungi warga sesuai peran relawan?",
    key: 1,
    options: [
      [
        "Kirim foto ke koordinator dan tunggu hasil pemeriksaan sebelum mengubah jalur.",
        "Koordinasi perlu, tetapi orang masih dapat mendekati kabel selama menunggu.",
      ],
      [
        "Dari jarak aman, alihkan warga ke jalur alternatif dan minta petugas berwenang menangani kabel.",
        "Paparan bahaya segera berkurang dan penanganan teknis diserahkan kepada pihak yang kompeten.",
      ],
      [
        "Gunakan alat berlapis karet untuk memindahkan kabel agar jalan kembali terbuka.",
        "Relawan tidak memiliki pelatihan atau kepastian keselamatan untuk menyentuh kabel.",
      ],
      [
        "Umumkan semua jalur evakuasi ditutup sampai jaringan diperiksa.",
        "Penutupan menyeluruh dapat menghambat evakuasi melalui jalur yang sudah aman.",
      ],
      [
        "Beri tahu warga melalui grup posko lalu lanjutkan pembagian logistik.",
        "Pesan grup belum tentu menjangkau orang yang sedang menuju lokasi.",
      ],
    ],
  },
  pancasila: {
    focus: "Satu peristiwa, beberapa sila",
    steps: [
      [
        "Garisbawahi objek penilaian",
        "Cari apakah soal menyoroti perlakuan kepada orang, tujuan kebersamaan, proses rapat, atau hasil kebijakan.",
      ],
      [
        "Bandingkan sila kedua dan kelima",
        "Martabat individu, misalnya kerahasiaan pasien, menonjolkan kemanusiaan. Akses layanan antarkelompok menonjolkan keadilan sosial.",
      ],
      [
        "Bandingkan sila ketiga dan keempat",
        "Menjaga keutuhan kelompok menonjolkan persatuan. Cara pendapat dipertimbangkan saat mengambil keputusan menonjolkan kerakyatan.",
      ],
    ],
    trap: "Kata “rapat” sering muncul sebagai latar. Sila keempat paling relevan bila pertanyaan menilai cara keputusan diambil.",
    contrast: [
      "Siapa yang diajak bicara?",
      "Perwakilan dan musyawarah mengarah ke sila keempat.",
      "Siapa yang mendapat manfaat?",
      "Distribusi yang mengurangi kesenjangan mengarah ke sila kelima.",
    ],
    case: "Dalam rapat desa, perwakilan tiap dusun menyepakati layanan kesehatan keliling. Identitas pasien dirahasiakan. Dusun terpencil mendapat dua kunjungan per bulan dan dusun dekat puskesmas mendapat satu. Jumlah penduduk kedua dusun sama.",
    ask: "Alasan mana yang paling tepat menjelaskan nilai Pancasila dalam perbedaan frekuensi kunjungan?",
    key: 4,
    options: [
      [
        "Sila kedua karena petugas melindungi martabat pasien melalui kerahasiaan.",
        "Benar untuk perlindungan identitas, tetapi tidak menjelaskan perbedaan jadwal.",
      ],
      [
        "Sila keempat karena wakil dusun menyepakati jadwal dalam rapat.",
        "Menjelaskan legitimasi proses, bukan alasan alokasi yang berbeda.",
      ],
      [
        "Sila ketiga karena program mempererat hubungan antardusun.",
        "Persatuan mungkin menjadi dampak, tetapi hambatan akses adalah petunjuk yang lebih langsung.",
      ],
      [
        "Sila kelima karena jumlah kunjungan harus sama untuk jumlah penduduk yang sama.",
        "Penyamaan jumlah mengabaikan perbedaan jarak ke fasilitas kesehatan.",
      ],
      [
        "Sila kelima karena tambahan kunjungan mengurangi kesenjangan akses layanan.",
        "Jarak menimbulkan hambatan berbeda. Alokasi menurut kebutuhan membantu menyetarakan kesempatan memperoleh layanan.",
      ],
    ],
  },
  "uud-1945": {
    focus: "Siapa pemegang haknya?",
    steps: [
      [
        "Tandai subjek",
        "UUD membedakan “setiap orang”, “tiap-tiap penduduk”, dan “setiap warga negara”. Jangan saling mengganti istilah saat diminta mencocokkan bunyi pasal.",
      ],
      [
        "Cocokkan objek hak",
        "Pasal 28E ayat (1) mencakup kebebasan memilih pendidikan dan pengajaran. Pasal 31 ayat (1) menyebut hak mendapat pendidikan.",
      ],
      [
        "Periksa kewajiban pemerintah",
        "Pasal 31 ayat (2) memasangkan pendidikan dasar yang wajib diikuti warga negara dengan kewajiban pemerintah membiayainya.",
      ],
    ],
    trap: "Pasal yang membahas tema sama belum tentu menjawab hubungan hukum yang ditanyakan. Cari pasangan subjek dan kata kerja paling spesifik.",
    contrast: [
      "Menanyakan hak warga",
      "Pasal 31 ayat (1) menyebut hak mendapat pendidikan.",
      "Menanyakan pembiayaan pendidikan dasar",
      "Pasal 31 ayat (2) secara langsung menyebut kewajiban pemerintah.",
    ],
    case: "Dalam diskusi anggaran, seorang peserta berpendapat bahwa kewajiban warga mengikuti pendidikan dasar sepenuhnya memindahkan biaya pendidikan dasar kepada keluarga. Moderator meminta dasar konstitusional paling langsung untuk menguji pendapat tersebut.",
    ask: "Argumen mana yang paling tepat?",
    key: 0,
    options: [
      [
        "Pasal 31 ayat (2) juga mewajibkan pemerintah membiayai pendidikan dasar.",
        "Ayat yang sama mengatur kewajiban warga dan pemerintah. Klaim bahwa seluruh beban berpindah ke keluarga tidak sesuai dengan ketentuan itu.",
      ],
      [
        "Pasal 31 ayat (1) menjamin hak warga negara mendapat pendidikan.",
        "Hak pendidikan relevan, tetapi ayat ini tidak menyebut pihak yang wajib membiayai pendidikan dasar.",
      ],
      [
        "Pasal 31 ayat (4) menetapkan prioritas anggaran pendidikan minimal 20% dari APBN dan APBD.",
        "Besaran alokasi anggaran berbeda dari kewajiban khusus membiayai pendidikan dasar.",
      ],
      [
        "Pasal 28E ayat (1) menjamin kebebasan memilih pendidikan dan pengajaran.",
        "Kebebasan memilih tidak memuat pembagian tanggung jawab pembiayaan.",
      ],
      [
        "Pasal 31 ayat (3) mengatur penyelenggaraan satu sistem pendidikan nasional.",
        "Mandat penyelenggaraan sistem lebih umum daripada ketentuan pembiayaan yang ditanyakan.",
      ],
    ],
  },
  nkri: {
    focus: "Mana ruang gerak daerah?",
    steps: [
      [
        "Identifikasi urusan",
        "Pisahkan kebutuhan layanan lokal dari urusan yang menjadi kewenangan pusat, seperti politik luar negeri dan pertahanan.",
      ],
      [
        "Baca batas yang diberikan",
        "Catat standar nasional, cakupan wilayah, dan kewenangan yang secara eksplisit tercantum dalam kasus.",
      ],
      [
        "Uji dampak lintas batas",
        "Jika keputusan berdampak pada daerah lain, cari koordinasi lintas wilayah sambil menjaga tanggung jawab masing-masing.",
      ],
    ],
    trap: "Dua kutub yang sering mengecoh ialah menyerahkan semua keputusan ke pusat dan membiarkan daerah mengabaikan standar nasional.",
    contrast: [
      "Cara pelaksanaan berbeda",
      "Perbedaan bisa sah jika kewenangan dan standar tetap dipenuhi.",
      "Standar minimum dilanggar",
      "Kebijakan lokal perlu disesuaikan meski disetujui warga setempat.",
    ],
    case: "Dua kabupaten mengelola sampah sesuai kewenangan masing-masing. Sungai yang melintasi keduanya tercemar. Standar nasional mutu air berlaku di kedua wilayah, tetapi penyebab pencemaran berbeda di hulu dan hilir.",
    ask: "Kebijakan mana yang paling sesuai dengan otonomi daerah dalam negara kesatuan?",
    key: 3,
    options: [
      [
        "Terapkan teknologi pengolahan yang sama di kedua wilayah agar aturan seragam.",
        "Standar hasil yang sama tidak otomatis mewajibkan metode identik untuk dua penyebab berbeda.",
      ],
      [
        "Tunda penanganan daerah hingga pusat mengambil alih pengelolaan sungai dan sampah.",
        "Koordinasi tidak menghapus kewenangan pengelolaan sampah yang telah diberikan kepada daerah.",
      ],
      [
        "Izinkan tiap kabupaten menurunkan standar mutu sesuai kemampuan anggarannya.",
        "Keterbatasan anggaran tidak memberi kewenangan mengabaikan standar yang mengikat.",
      ],
      [
        "Sepakati pemantauan bersama dan tetapkan langkah lokal sesuai sumber pencemaran untuk memenuhi standar nasional.",
        "Dampak lintas batas ditangani bersama, metode mengikuti kondisi lokal, dan standar tetap dipatuhi.",
      ],
      [
        "Fokuskan perbaikan pada wilayah hilir karena pencemaran paling mudah diukur di sana.",
        "Lokasi pengukuran tidak menentukan seluruh sumber masalah. Kontribusi dari hulu tetap perlu ditangani.",
      ],
    ],
  },
  bhinneka: {
    focus: "Apakah semua benar-benar bisa ikut?",
    steps: [
      [
        "Bedakan aturan dan dampak",
        "Aturan sama dapat berdampak berbeda. Cari hambatan konkret seperti waktu, bahasa, atau bentuk kegiatan.",
      ],
      [
        "Pisahkan inti dan teknis",
        "Tujuan kegiatan bisa tetap sama meski waktu atau cara berpartisipasi disesuaikan. Periksa syarat yang tidak dapat diubah.",
      ],
      [
        "Uji kesetaraan peran",
        "Bandingkan akses untuk berbicara, ikut memutuskan, dan memperoleh manfaat. Kehadiran simbolis belum tentu memberi pengaruh.",
      ],
    ],
    trap: "Membebaskan seseorang dari kewajiban hadir tampak toleran. Jika ia kehilangan kesempatan ikut memutuskan, hambatan utama masih ada.",
    contrast: [
      "Fokus persatuan",
      "Cari tujuan bersama yang menghubungkan kelompok.",
      "Fokus keberagaman",
      "Cari penyesuaian yang memungkinkan perbedaan tetap dihormati ketika mencapai tujuan itu.",
    ],
    case: "Rapat penyusunan program warga bertepatan dengan ibadah rutin kelompok kecil. Semua usulan harus dibahas sebelum keputusan diambil. Aula hanya tersedia hari itu, tetapi ada dua jam kosong setelah ibadah dan seluruh wakil dapat hadir pada jam tersebut.",
    ask: "Pilihan mana yang paling menjamin kesetaraan dalam pengambilan keputusan?",
    key: 1,
    options: [
      [
        "Terima usulan tertulis dari kelompok itu dan umumkan hasil setelah rapat.",
        "Usul dapat masuk, tetapi kelompok tersebut tidak dapat menanggapi usulan lain saat pembahasan.",
      ],
      [
        "Pindahkan pembahasan dan keputusan ke jam kosong setelah ibadah serta beri tahu semua wakil.",
        "Kesempatan menyampaikan dan menanggapi usulan terjaga tanpa mengganggu ibadah atau melanggar batas tempat.",
      ],
      [
        "Adakan pemungutan suara tentang jadwal semula sebelum rapat.",
        "Suara mayoritas tidak menjamin hambatan partisipasi kelompok kecil teratasi.",
      ],
      [
        "Berikan izin absen dan minta kelompok tersebut menjalankan keputusan rapat.",
        "Kebebasan beribadah terjaga, tetapi kelompok itu kehilangan peran dalam keputusan.",
      ],
      [
        "Putuskan program lebih awal dan sediakan sesi penjelasan setelah ibadah.",
        "Penjelasan setelah keputusan tidak memberi kesempatan memengaruhi hasil.",
      ],
    ],
  },
  bacaan: {
    focus: "Seberapa jauh bukti mendukung klaim?",
    steps: [
      [
        "Tentukan satuan pengamatan",
        "Jumlah kunjungan berbeda dari jumlah orang. Satu orang dapat datang beberapa kali. Cari apa yang benar-benar dicatat.",
      ],
      [
        "Samakan pembanding",
        "Cek periode, populasi, dan angka awal. Kenaikan dari 40% ke 50% berarti 10 poin persentase atau 25% secara relatif.",
      ],
      [
        "Uji dengan contoh tandingan",
        "Bayangkan satu keadaan saat teks tetap benar tetapi opsi salah. Jika ada, opsi itu bukan simpulan yang pasti.",
      ],
    ],
    trap: "Kata “setelah” hanya menunjukkan urutan waktu. Dua perubahan bersamaan membuat pengaruh masing-masing sulit dipisahkan tanpa data tambahan.",
    contrast: [
      "Pertanyaan tersurat",
      "Cari informasi yang dinyatakan langsung, termasuk batas waktu dan lokasi.",
      "Pertanyaan simpulan pasti",
      "Pilih konsekuensi logis yang tetap benar dalam semua keadaan yang cocok dengan teks.",
    ],
    case: "Perpustakaan A mencatat 800 kunjungan pada April dan 1.000 pada Mei. Awal Mei, jam buka diperpanjang dan lomba membaca dimulai. Perpustakaan B mencatat 900 kunjungan pada kedua bulan. Pada kedua tempat, satu orang dapat tercatat berkali-kali.",
    ask: "Pernyataan mana yang pasti didukung data?",
    key: 2,
    options: [
      [
        "Jumlah pengunjung unik A bertambah 200 orang selama Mei.",
        "Selisih 200 adalah kunjungan. Pengunjung lama bisa datang lebih sering.",
      ],
      [
        "Perpanjangan jam buka menghasilkan kenaikan kunjungan A sebesar 25%.",
        "Persentasenya sesuai, tetapi pengaruh jam buka belum dipisahkan dari pengaruh lomba dan faktor lain.",
      ],
      [
        "Kunjungan A naik 25% dari April ke Mei, sedangkan jumlah kunjungan B tetap.",
        "Selisih 200 dibagi angka awal 800 menghasilkan 25%. Angka B tetap 900, tanpa perlu menduga penyebabnya.",
      ],
      [
        "Pengunjung B pada Mei adalah orang yang sama dengan pengunjung pada April.",
        "Jumlah yang sama dapat berasal dari orang berbeda.",
      ],
      [
        "Lomba membaca di A lebih efektif daripada kebijakan perpustakaan B.",
        "Teks tidak memberikan pembanding yang memisahkan efek lomba atau menjelaskan kebijakan B.",
      ],
    ],
  },
  bahasa: {
    focus: "Kalimat ringkas, makna tetap utuh",
    steps: [
      [
        "Kunci pelaku dan syarat",
        "Catat siapa melakukan apa, kapan, dan dalam kondisi apa. Tandai kata hanya, wajib, boleh, dan paling lambat.",
      ],
      [
        "Periksa kesejajaran",
        "Pada daftar kegiatan, sejajarkan verba dengan verba atau nomina dengan nomina. Periksa apakah setiap kata kerja memiliki objek yang tepat.",
      ],
      [
        "Uji perubahan makna",
        "Baca versi suntingan sebagai instruksi nyata. Apakah orang yang wajib bertindak, batas waktu, atau lokasi berubah?",
      ],
    ],
    trap: "Opsi terpendek bisa menghilangkan pembatas. “Sebelum Jumat” tidak mencakup Jumat, sedangkan “paling lambat Jumat” masih mencakup hari itu.",
    contrast: [
      "Kata depan",
      "“Di loket” menunjukkan lokasi dan ditulis terpisah.",
      "Awalan pasif",
      "“Diserahkan” merupakan verba pasif dari “menyerahkan” dan ditulis serangkai.",
    ],
    case: "Pengumuman awal berbunyi, “Bagi para peserta-peserta yang lolos verifikasi diwajibkan untuk mencetak kartu dan penyerahan kartu di loket paling lambat Jumat.” Loket hanya digunakan untuk menyerahkan kartu. Peserta boleh mencetak di mana saja.",
    ask: "Suntingan mana yang efektif sekaligus mempertahankan seluruh ketentuan?",
    key: 4,
    options: [
      [
        "Peserta yang lolos verifikasi wajib mencetak kartu dan menyerahkannya di loket sebelum Jumat.",
        "Bentuk verba sejajar, tetapi batas waktunya maju satu hari.",
      ],
      [
        "Peserta wajib mencetak kartu dan menyerahkannya di loket paling lambat Jumat.",
        "Syarat lolos verifikasi hilang sehingga kewajiban berlaku lebih luas.",
      ],
      [
        "Peserta yang lolos verifikasi wajib mencetak kartu di loket dan menyerahkannya paling lambat Jumat.",
        "Keterangan tempat kini membatasi lokasi pencetakan.",
      ],
      [
        "Peserta yang lolos verifikasi wajib mencetak kartu dan penyerahan kartu di loket paling lambat Jumat.",
        "“Mencetak” adalah verba, sedangkan “penyerahan” adalah nomina. Struktur kedua unsur tidak sejajar.",
      ],
      [
        "Peserta yang lolos verifikasi wajib mencetak kartu dan menyerahkannya di loket paling lambat Jumat.",
        "Pelaku, kewajiban, lokasi penyerahan, dan tenggat tetap sama. Kedua tindakan dinyatakan dengan verba sejajar.",
      ],
    ],
  },
};
