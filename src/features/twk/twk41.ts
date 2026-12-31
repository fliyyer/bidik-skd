import type { QuestionData } from "../../types/domain";
// Each option pairs a response with the reason shown during review.
export const twk41: (QuestionData & {
  id: string;
  ref: number;
  level: number;
  tip: string;
})[] = [];
function add(
  ref: number,
  topic: number,
  answer: string,
  tip: string,
  text: string,
  ...options: string[]
) {
  twk41.push({
    id: "twk41-" + ref,
    ref,
    topic,
    key: "ABCDE".indexOf(answer),
    tip,
    text,
    level: 2,
    options: options.map((o) => o.split("|")),
  });
}
const numbered = (...lines: string[]) =>
  lines.map((s, i) => "(" + (i + 1) + ") " + s).join("<br>");
add(
  1,
  2,
  "C",
  "Hubungkan tindakan dengan ancaman yang dihadapi saat itu. Apa yang hendak dibuktikan kepada dunia?",
  "Pada 1 Maret 1949, pasukan Republik menguasai Yogyakarta selama beberapa jam, kemudian menarik diri. Berita serangan itu diteruskan ke luar negeri ketika Belanda berusaha meyakinkan dunia bahwa Republik sudah tidak berdaya.<br><br>Ditinjau dari upaya bela negara, apa arti strategis keberhasilan tersebut?",
  "Memindahkan pusat pemerintahan darurat kembali ke ibu kota Republik.|Penguasaan kota hanya sementara dan tidak disertai perpindahan pemerintahan.",
  "Menggantikan perundingan internasional dengan perjuangan bersenjata.|Berita keberhasilan justru memperkuat perjuangan diplomatik.",
  "Menunjukkan bahwa kekuatan Republik masih terorganisasi sehingga posisi diplomatiknya menguat.|Operasi terkoordinasi membantah klaim bahwa Republik sudah lumpuh. Penyebaran berita membuat hasil militer itu berguna di meja perundingan.",
  "Mempertahankan penguasaan wilayah ibu kota sampai penyerahan kedaulatan.|Pasukan menarik diri setelah beberapa jam.",
  "Mengalihkan tugas pertahanan dari tentara kepada perwakilan Indonesia di luar negeri.|Perwakilan menyampaikan informasi, sedangkan pasukan tetap menjalankan pertahanan.",
);
add(
  2,
  2,
  "E",
  "Cari dua hasil sekaligus, yakni menghentikan kabar palsu dan mencegah warga menjadi sasaran.",
  "Menjelang pembagian air bersih, sebuah rekaman suara menuduh pendatang membajak seluruh tangki bantuan. Warga mulai berkumpul untuk menghadang mereka. Koordinator posko memiliki catatan rute dan nomor pengemudi. Sebagai wujud bela negara di tengah ancaman perpecahan, apa yang sebaiknya ia lakukan?",
  "Mengundang perwakilan warga untuk membahas ulang kuota air setelah pembagian selesai.|Ancaman penghadangan sudah muncul sekarang.",
  "Menyampaikan imbauan persatuan sambil menunggu pengirim rekaman memberikan penjelasan.|Posko dapat memeriksa fakta tanpa bergantung pada pengirim.",
  "Mengalihkan sementara seluruh tangki ke permukiman lama agar massa membubarkan diri.|Perubahan tanpa dasar memperkuat prasangka dan merugikan penerima lain.",
  "Mengirim rekaman ke semua ketua lingkungan agar mereka mencari tahu asal tuduhan.|Memperluas peredaran tuduhan belum meluruskan isinya.",
  "Meminta bantuan petugas untuk mencegah penghadangan, memeriksa rute, lalu menyampaikan hasilnya melalui kanal warga.|Ada risiko langsung terhadap keselamatan dan sumber konflik berupa informasi yang belum teruji. Pengamanan dan klarifikasi berbasis catatan menjawab keduanya.",
);
add(
  3,
  5,
  "B",
  "Bedakan kewenangan warga untuk melapor dari kewenangan negara untuk menindak.",
  "Saat memeriksa jalur wisata di dekat garis batas darat, pemandu menemukan patok yang tampak bergeser dari tempatnya. Rekannya membawa peta lama dan mengusulkan agar patok segera dikembalikan. Tindakan yang paling tepat untuk menjaga keutuhan wilayah NKRI adalah …",
  "Mengukur ulang berdasarkan peta lama dan memasang tanda batas sementara di titik semula.|Peta lama belum membuktikan letak batas yang sah.",
  "Mencatat lokasi dari jarak aman, membiarkan patok apa adanya, dan melapor kepada pos pengamanan perbatasan.|Letak patok harus diverifikasi oleh pihak berwenang. Catatan lokasi membantu pemeriksaan tanpa mengubah bukti atau memicu sengketa.",
  "Mengajak warga kedua negara menyepakati letak patok melalui musyawarah setempat.|Kesepakatan warga tidak menetapkan batas antarnegara.",
  "Memindahkan patok setelah memperoleh persetujuan kepala desa dan saksi setempat.|Persetujuan desa tidak memberi wewenang mengubah tanda batas negara.",
  "Mengumumkan dugaan pelanggaran wilayah kepada wisatawan agar mendapat perhatian luas.|Kesimpulan pelanggaran mendahului pemeriksaan resmi.",
);
add(
  4,
  3,
  "D",
  "Periksa apakah peserta masih bisa memengaruhi keputusan melalui alasan yang mereka ajukan.",
  "Dalam rapat penataan pasar, ketua meminta pedagang memilih satu dari tiga lokasi. Sebelum rapat, ia telah menandatangani kontrak untuk lokasi kedua. Saat mayoritas memilih lokasi pertama, ia mengarsipkan hasil pemungutan suara sebagai bukti konsultasi. Letak pelanggaran paling mendasar terhadap sila keempat adalah …",
  "Penggunaan suara terbanyak untuk menyelesaikan perbedaan pendapat.|Cara menghitung suara bukan sumber masalah karena hasil apa pun diabaikan.",
  "Pembatasan usulan lokasi pada tiga alternatif yang disusun pengurus.|Alternatif terbatas masih dapat dipertimbangkan secara sungguh-sungguh.",
  "Ketiadaan persetujuan bulat dari seluruh pedagang yang hadir.|Kesepakatan bulat pun tidak berguna jika keputusan telah dikunci.",
  "Peniadaan kesempatan nyata bagi peserta untuk menentukan hasil melalui musyawarah.|Kontrak mengikat sebelum peserta didengar. Rapat hanya menghasilkan bukti administratif tanpa ruang untuk mengubah keputusan.",
  "Perbedaan kepentingan antara pengurus dan mayoritas pedagang.|Perbedaan merupakan alasan untuk bermusyawarah.",
);
add(
  5,
  3,
  "A",
  "Pilih sila yang menjelaskan perubahan utama dari kelompok terpisah menjadi satu kesatuan.",
  "Sejumlah perkumpulan perantau sebelumnya mengelola dapur bantuan sendiri-sendiri bagi warga sedaerah. Dalam bencana berikutnya mereka melebur regu, memakai satu nama Indonesia, dan bekerja lintas asal daerah. Nilai Pancasila yang paling tampak dari perubahan cara berorganisasi itu adalah …",
  "Persatuan Indonesia melalui pembentukan identitas bersama yang melampaui ikatan kedaerahan.|Petunjuk utamanya ialah peleburan regu dan perluasan identitas. Kegiatan menolong sudah ada sebelum perubahan.",
  "Kemanusiaan yang adil dan beradab melalui pertolongan kepada korban.|Menolong korban terjadi pada kedua keadaan sehingga tidak menjelaskan perubahan organisasi.",
  "Keadilan sosial melalui pembagian persediaan berdasarkan tingkat kerusakan.|Dasar perhitungan jatah bantuan tidak disebutkan.",
  "Kerakyatan melalui pelibatan seluruh korban dalam keputusan posko.|Tidak ada keterangan mengenai proses pengambilan keputusan.",
  "Ketuhanan melalui penghormatan terhadap tata cara ibadah relawan.|Tidak ada persoalan ibadah dalam kasus ini.",
);
add(
  6,
  3,
  "C",
  "Cari mekanisme yang membuat orang yang dirugikan sistem bisa segera memperoleh layanan.",
  "Sebuah rumah sakit memakai pengenal wajah untuk memeriksa identitas pasien. Sistem kerap gagal mengenali pasien dengan cedera wajah. Mereka harus menunggu hingga akhir antrean meskipun membawa dokumen sah. Kebijakan yang paling sesuai dengan sila kedua ialah …",
  "Menampilkan tingkat akurasi alat dan prosedur pengaduan di dekat loket.|Transparansi membantu, tetapi antrean pasien tetap tertunda.",
  "Menambah foto pasien cedera ke data pelatihan untuk pembaruan tahunan.|Perbaikan jangka panjang belum memulihkan akses saat ini.",
  "Menyediakan pemeriksaan dokumen oleh petugas tanpa menghilangkan giliran pasien dan mengevaluasi pola kegagalan alat.|Verifikasi alternatif menjaga martabat dan akses pasien sambil mempertahankan pemeriksaan identitas. Evaluasi mencegah kerugian berulang.",
  "Memberlakukan jumlah percobaan pemindaian yang sama untuk setiap pasien.|Perlakuan seragam tetap merugikan pasien yang tidak dapat dikenali.",
  "Membuka sesi pemindaian khusus setelah layanan reguler berakhir.|Pasien tetap menanggung konsekuensi kegagalan teknologi.",
);
add(
  7,
  4,
  "B",
  "Kenali tingkat aturan yang diuji dan batu ujinya sebelum memilih lembaga.",
  "Perkumpulan pengusaha menilai sebuah peraturan pemerintah memperluas pungutan melampaui batas dalam undang-undang yang menjadi dasarnya. Mereka ingin menempuh pengujian melalui lembaga peradilan tanpa mempersoalkan konstitusionalitas undang-undang tersebut. Jalur yang tepat menurut UUD NRI Tahun 1945 ialah …",
  "Meminta Mahkamah Konstitusi menguji peraturan pemerintah terhadap undang-undang.|Pasal 24C ayat (1) memberi MK kewenangan menguji undang-undang terhadap UUD.",
  "Memohon kepada Mahkamah Agung agar menguji peraturan pemerintah terhadap undang-undang.|Pasal 24A ayat (1) menempatkan pengujian peraturan di bawah undang-undang terhadap undang-undang pada MA. Peraturan pemerintah termasuk di dalamnya.",
  "Memohon kepada Mahkamah Agung agar menguji undang-undang terhadap UUD.|Objeknya berubah dan pengujian undang-undang terhadap UUD berada pada MK.",
  "Meminta DPR membatalkan peraturan pemerintah melalui hak angket.|Hak angket adalah instrumen pengawasan politik, bukan pengujian oleh pengadilan.",
  "Mengajukan pengujian undang-undang kepada Mahkamah Konstitusi agar pungutan ditafsirkan ulang.|Yang dipersoalkan ialah norma peraturan pemerintah, sedangkan undang-undangnya diterima.",
);
add(
  8,
  4,
  "D",
  "Pasal 28F menyoroti kegiatan memperoleh, menyimpan, mengolah, dan menyampaikan informasi.",
  numbered(
    "Warga memperoleh salinan data kualitas udara yang terbuka untuk umum.",
    "Pekerja menerima imbalan yang layak atas pekerjaannya.",
    "Pelajar menyimpan arsip siaran sejarah dalam perpustakaan digital.",
    "Pasien mendapat tindakan darurat di puskesmas.",
    "Penyiar menyebarkan peringatan gelombang tinggi melalui radio.",
    "Keluarga memilih tempat tinggal di provinsi lain.",
  ) +
    "<br><br>Manakah tiga kegiatan yang paling langsung mencerminkan hak dalam Pasal 28F UUD NRI Tahun 1945?",
  "1, 2, dan 3|Imbalan kerja pada (2) terkait Pasal 28D ayat (2).",
  "2, 4, dan 6|Ketiganya menyangkut pekerjaan, pelayanan kesehatan, dan tempat tinggal.",
  "1, 4, dan 5|Tindakan medis pada (4) merupakan pelayanan kesehatan.",
  "1, 3, dan 5|Mendapatkan data, menyimpan arsip, dan menyampaikan peringatan masing-masing merupakan bentuk penggunaan hak atas informasi dalam Pasal 28F.",
  "3, 5, dan 6|Memilih tempat tinggal pada (6) terkait Pasal 28E ayat (1).",
);
add(
  9,
  4,
  "A",
  "Pisahkan kapan Perppu ditetapkan dan kapan DPR memberikan persetujuan.",
  "Dalam hal ihwal kegentingan yang memaksa, Presiden menetapkan peraturan pemerintah pengganti undang-undang. Seorang anggota DPR menilai peraturan tersebut dapat terus berlaku tanpa pembahasan karena keadaan sudah kembali normal. Menurut Pasal 22 UUD NRI Tahun 1945, bagaimana tindak lanjutnya?",
  "Perppu harus mendapat persetujuan DPR dalam persidangan berikut dan harus dicabut jika tidak disetujui.|Ayat (1) memberi Presiden kewenangan menetapkan Perppu. Ayat (2) dan (3) mengatur persetujuan DPR dalam persidangan berikut dan kewajiban pencabutan jika ditolak.",
  "Persetujuan DPR diperlukan sebelum Presiden menetapkannya agar Perppu dapat berlaku.|Urutannya terbalik. Persetujuan diberikan pada persidangan berikut.",
  "Presiden cukup melaporkan pelaksanaan Perppu kepada DPR setelah keadaan pulih.|Kewajibannya mencakup persetujuan, bukan sekadar laporan.",
  "DPR dapat menunda persetujuan sampai akhir masa jabatan Presiden sepanjang tidak ada keberatan.|Konstitusi menentukan waktu persetujuan pada persidangan berikut.",
  "Perppu otomatis berubah menjadi undang-undang setelah alasan kegentingannya berakhir.|Pulihnya keadaan tidak menggantikan persetujuan DPR.",
);
add(
  10,
  0,
  "E",
  "Uji apakah rasa bangga tetap memberi ruang bagi bukti, keselamatan, dan perbaikan.",
  numbered(
    "Teknisi menutupi hasil uji rem kendaraan lokal agar pesanan tidak turun.",
    "Perancang memilih tekstil daerah yang memenuhi standar dan mencantumkan asal motif.",
    "Peneliti mengadaptasi teknologi luar negeri untuk mengatasi kekeringan di desa asalnya.",
    "Panitia menolak alat keselamatan impor meski belum tersedia pengganti yang memenuhi standar.",
    "Pembeli melaporkan cacat barang kepada produsen nasional agar mutunya meningkat.",
  ) +
    "<br><br>Kombinasi tindakan yang mencerminkan cinta tanah air secara bertanggung jawab adalah …",
  "1, 2, dan 3|Menutupi kegagalan rem membahayakan masyarakat.",
  "1, 3, dan 5|Tindakan (1) justru menghalangi perbaikan mutu.",
  "2, 3, dan 4|Asal produk tidak membenarkan pengabaian keselamatan pada (4).",
  "2, 4, dan 5|Penolakan pada (4) tidak mempertimbangkan kebutuhan nyata.",
  "2, 3, dan 5|Ketiganya mendukung kapasitas nasional melalui penghargaan karya, pemanfaatan pengetahuan, dan koreksi mutu tanpa mengorbankan keselamatan.",
);
add(
  11,
  1,
  "B",
  "Temukan perilaku yang menguji kesederhanaan ketika fasilitas istimewa sebenarnya tersedia.",
  "Mohammad Hatta dikenang sebagai pemimpin yang hidup sederhana. Seorang direktur lembaga diberi pilihan kendaraan dinas dalam batas anggaran yang sah. Sebagian besar tugasnya berupa perjalanan antarkantor di dalam kota. Penerapan paling langsung dari keteladanan tersebut adalah …",
  "Mengumumkan nilai kendaraan yang dipilih dalam laporan belanja tahunan.|Keterbukaan pengeluaran menguji transparansi, belum menunjukkan pengendalian kebutuhan.",
  "Memilih kendaraan yang aman dan memadai untuk rute dinas dengan biaya pemeliharaan wajar.|Kesederhanaan terlihat ketika pejabat membatasi fasilitas sesuai fungsi meskipun ia dapat memilih yang lebih mewah.",
  "Meminta bagian aset mencatat seluruh perlengkapan tambahan kendaraan.|Pencatatan menguji ketertiban administrasi.",
  "Menyerahkan pilihan kepada panitia agar proses pembelian berlangsung objektif.|Independensi panitia tidak menentukan apakah spesifikasi berlebihan.",
  "Memilih kendaraan dengan harga awal terendah meskipun biaya perawatannya jauh lebih tinggi.|Harga beli saja tidak menunjukkan penghematan sepanjang masa pakai.",
);
add(
  12,
  1,
  "D",
  "Telusuri siapa yang membayar dan urusan apa yang masih ia miliki dengan penerima.",
  "Keteguhan Hoegeng dalam menjaga jarak dari pemberian pihak berkepentingan menjadi bahan diskusi pegawai baru. Sepulang dari pemeriksaan, seorang inspektur mendapati tagihan penginapannya telah dibayar perusahaan yang sedang ia periksa. Hotel masih dapat membatalkan transaksi itu. Sikap paling tepat adalah …",
  "Mengizinkan pembayaran karena hasil pemeriksaan sementara sudah dicatat.|Perusahaan tetap berkepentingan terhadap hasil akhir.",
  "Meminta perusahaan mengubah nama penerima fasilitas menjadi nama tim.|Mengubah nama tidak menghilangkan asal manfaat.",
  "Mengganti biaya kepada perusahaan setelah seluruh proses keberatan berakhir.|Fasilitas dapat ditolak sekarang sehingga tidak perlu dibiarkan selama proses berjalan.",
  "Meminta hotel membatalkan pembayaran, memakai mekanisme biaya dinas, dan mencatat kejadian melalui saluran internal.|Manfaat dari pihak yang diperiksa dapat ditolak langsung. Pembiayaan resmi dan pelaporan menjaga independensi serta jejak pemeriksaan.",
  "Menawarkan pengurangan uang perjalanan dinas senilai tagihan yang dibayarkan perusahaan.|Pengurangan anggaran tetap membiarkan pihak yang diperiksa membiayai pemeriksa.",
);
add(
  13,
  1,
  "C",
  "Pengungkapan membuka informasi. Pengunduran diri dari penilaian menghilangkan pengaruh.",
  "Ketua panel beasiswa baru mengetahui bahwa salah satu peserta tahap akhir adalah anak dari mitra usaha pribadinya. Pedoman menyediakan penilai pengganti saat muncul benturan kepentingan. Langkah paling kuat untuk menjaga objektivitas seleksi adalah …",
  "Mengumumkan hubungan tersebut dan tetap memberikan nilai dengan rubrik baku.|Keterbukaan saja masih menyisakan pengaruh terhadap skor.",
  "Menyerahkan wawancara kepada anggota lain tetapi memimpin rapat penetapan peringkat.|Ketua masih memengaruhi keputusan akhir.",
  "Mendeklarasikan hubungan secara tertulis dan meminta pengganti mengambil alih seluruh penilaian yang terdampak.|Panel dapat menelusuri potensi konflik dan memutus pengaruh pribadi tanpa merampas hak peserta.",
  "Menghapus peserta tersebut dari daftar demi menjaga kepercayaan peserta lain.|Konflik berada pada penilai dan belum membuktikan pelanggaran peserta.",
  "Memberi nilai lebih rendah daripada rata-rata panel untuk mencegah kesan berpihak.|Mengurangi nilai tanpa dasar juga bentuk keberpihakan.",
);
add(
  14,
  0,
  "A",
  "Bandingkan tujuan organisasi sebelum dan sesudah perubahan, lalu pilih makna yang didukung kedua tahap.",
  "Indische Vereeniging di Belanda semula menjadi tempat pergaulan pelajar dari Hindia. Dalam perkembangannya, organisasi yang kemudian bernama Perhimpunan Indonesia itu menyuarakan kemerdekaan Indonesia di forum internasional. Pergeseran ini paling tepat menunjukkan …",
  "Berkembangnya ikatan sesama pelajar menjadi kesadaran politik untuk menentukan nasib bangsa sendiri.|Tujuan awal berupa pergaulan berubah menjadi tuntutan kemerdekaan atas nama Indonesia. Perubahan tujuan itulah inti kebangkitan kesadaran nasional.",
  "Bertambahnya kesempatan belajar di luar negeri sebagai sasaran utama pergerakan.|Akses pendidikan tidak menjelaskan tuntutan kemerdekaan.",
  "Beralihnya kepemimpinan seluruh organisasi di tanah air kepada pelajar di Eropa.|Keterangan hanya menjelaskan satu perkumpulan.",
  "Meningkatnya ketergantungan gerakan kemerdekaan pada keputusan negara lain.|Menyampaikan aspirasi ke luar negeri tidak berarti menyerahkan keputusan.",
  "Bergesernya perjuangan politik menjadi upaya mempererat persahabatan antaranggota.|Urutan perkembangannya terbalik.",
);
add(
  15,
  0,
  "E",
  "Bedakan bahasa persatuan dari penyeragaman seluruh bahasa yang dipakai masyarakat.",
  "Dalam Kongres Pemuda II, para pemuda yang terbiasa memakai beragam bahasa daerah menjunjung bahasa Indonesia sebagai bahasa persatuan. Mengapa pilihan tersebut menjadi langkah penting dalam pembentukan bangsa?",
  "Bahasa yang dipakai kelompok terbesar memperoleh kedudukan politik paling kuat.|Kedudukan bahasa persatuan tidak ditentukan oleh dominasi jumlah penutur.",
  "Penggunaan satu bahasa membuktikan bahwa perbedaan kepentingan antardaerah telah berakhir.|Sarana komunikasi bersama tidak otomatis menyelesaikan semua perbedaan.",
  "Kongres menetapkan ketentuan hukum tentang bahasa resmi administrasi negara merdeka.|Kongres berlangsung pada 1928. Kedudukan bahasa negara diatur kemudian dalam Pasal 36 UUD 1945.",
  "Perkumpulan pemuda menyerahkan pengelolaan kebudayaan daerah kepada satu organisasi pusat.|Ikrar kebahasaan tidak memindahkan kewenangan organisasi.",
  "Pemuda membangun sarana komunikasi dan identitas nasional yang dapat dimiliki bersama lintas suku.|Bahasa Indonesia menjadi penghubung antarkelompok tanpa mensyaratkan mereka meninggalkan bahasa daerah.",
);
add(
  16,
  0,
  "B",
  "Perhatikan siapa yang diberi mandat berbicara dan siapa yang diwakili.",
  "Menjelang pembacaan Proklamasi, sempat muncul gagasan agar semua orang yang hadir menandatangani naskah. Akhirnya Soekarno dan Hatta menandatanganinya atas nama bangsa Indonesia. Makna kebangsaan yang paling kuat dari pilihan tersebut adalah …",
  "Kedua penanda tangan memperoleh kewenangan menetapkan konstitusi secara mandiri.|Mandat penandatanganan tidak mencakup penetapan UUD.",
  "Kemerdekaan dinyatakan sebagai kehendak bangsa yang melampaui kelompok yang hadir saat perumusan.|Frasa “atas nama bangsa Indonesia” memperluas pihak yang diwakili jauh melampaui orang-orang di ruangan itu.",
  "Perbedaan pandangan golongan muda dan tua diselesaikan dengan membatasi peran pemuda.|Usulan penandatanganan oleh dua tokoh justru disampaikan seorang pemuda, Sukarni.",
  "Keabsahan kemerdekaan bergantung pada jabatan resmi kedua tokoh dalam badan bentukan Jepang.|Dasar yang ditonjolkan adalah representasi bangsa.",
  "Penandatanganan menandai terbentuknya jabatan presiden dan wakil presiden.|Pemilihan presiden dan wakil presiden berlangsung pada 18 Agustus 1945.",
);
add(
  17,
  0,
  "D",
  "Cari keputusan yang tetap bisa dibela jika asal daerah para pengambil keputusan ditukar.",
  "Delegasi pemuda membawa usulan pembangunan perpustakaan digital dari tiap provinsi. Dana cukup untuk tiga lokasi. Hasil survei menunjukkan tiga daerah dengan akses terburuk justru tidak memiliki wakil di forum. Pilihan yang paling mencerminkan semangat satu bangsa dalam Sumpah Pemuda adalah …",
  "Mendahulukan wilayah pengirim delegasi agar partisipasi dalam forum dihargai.|Kehadiran wakil menjadi syarat manfaat yang tidak terkait kebutuhan.",
  "Menetapkan lokasi secara bergilir menurut urutan pendaftaran delegasi.|Daerah tanpa delegasi tetap tersisih.",
  "Memilih satu wilayah asal setiap pimpinan sidang agar dukungan pelaksanaan kuat.|Asal pimpinan masih menjadi dasar pembagian.",
  "Memakai ukuran kesenjangan akses secara nasional dan melibatkan warga daerah terpilih dalam perencanaan.|Kepentingan warga sebangsa tetap diperhitungkan meski tidak ada wakilnya. Survei memberi dasar yang sama lintas wilayah.",
  "Membagi anggaran sama rata kepada seluruh delegasi untuk tahap persiapan.|Cara ini memusatkan manfaat pada peserta dan mengabaikan wilayah paling tertinggal.",
);
add(
  18,
  0,
  "A",
  "Pisahkan cara membuat karya mudah dipahami dari kewajiban menjaga kebenaran asalnya.",
  "Penyelenggara pameran luar negeri ingin memasang label “Kerajinan Kepulauan Tropis” pada tenun asal Sumba karena nama itu lebih mudah dijual. Ruang label cukup untuk dua baris. Apa sikap kurator yang paling mencerminkan nasionalisme sekaligus mendukung pengenalan karya kepada pengunjung asing?",
  "Menampilkan nama tenun beserta asal Sumba, Indonesia, dan memberi penjelasan singkat dalam bahasa pengunjung.|Identitas daerah serta negara tetap terbaca pada karya. Terjemahan membantu pengunjung mengenali keduanya.",
  "Memakai label umum pada karya dan menyimpan keterangan asal dalam berkas inventaris.|Pengunjung tidak bisa mengenali asal dari label publik.",
  "Mencantumkan nama Indonesia saja agar semua karya nasional tampil seragam.|Asal komunitas pembuat yang diketahui justru hilang.",
  "Memakai nama umum pada karya dan menampilkan bendera berbagai negara di pintu masuk.|Bendera di pintu tidak menghubungkan karya tertentu dengan Indonesia.",
  "Menuliskan nama lokal tanpa keterangan wilayah atau terjemahan agar maknanya tetap asli.|Nama lokal penting, tetapi pengunjung belum mendapat petunjuk asal dan arti.",
);
add(
  19,
  0,
  "C",
  "Periksa apakah solusi mengubah ukuran keberhasilan dari prestasi kelompok menjadi kepentingan bersama.",
  "Tim mahasiswa dari empat pulau membuat peta jalur evakuasi nasional. Setiap regu hanya bersedia memetakan wilayah asalnya. Akibatnya, jalur lintas batas wilayah yang dipakai ribuan orang terputus di peta. Langkah yang paling mencerminkan nasionalisme ialah …",
  "Memberi waktu tambahan agar setiap regu menyempurnakan peta wilayah asalnya.|Batas tanggung jawab masih terpisah.",
  "Menggabungkan peta yang sudah selesai dan menandai bagian kosong untuk edisi berikutnya.|Kebutuhan pengguna jalur lintas wilayah masih tertunda.",
  "Membentuk regu lintas daerah dan menetapkan keterhubungan jalur bagi seluruh warga sebagai ukuran keberhasilan.|Tugas bersama mengatasi celah di perbatasan dan mengutamakan keselamatan warga di atas capaian daerah.",
  "Menyamakan jumlah ruas yang dipetakan setiap regu agar beban kerja seimbang.|Jumlah ruas yang sama dapat tetap menyisakan sambungan kosong.",
  "Melombakan ketepatan peta daerah dengan penghargaan untuk regu terbaik.|Insentif tetap mendorong fokus pada daerah masing-masing.",
);
add(
  20,
  0,
  "E",
  "Temukan hubungan antara bukti sejarah dan cara peserta melihat dirinya sebagai bagian dari bangsa.",
  "Siswa merekam cerita kurir, petugas dapur umum, dan tenaga medis dari berbagai daerah pada masa revolusi. Setelah menyusun rekaman menurut waktu, mereka mengetahui bahwa pasokan dari satu pulau menopang perjuangan di pulau lain. Sumbangan kegiatan tersebut yang paling khas bagi tumbuhnya nasionalisme ialah …",
  "Meningkatkan kemampuan siswa memeriksa keaslian kesaksian lisan.|Ini keterampilan penelitian sejarah.",
  "Menumbuhkan penghargaan terhadap keberanian setiap narasumber secara pribadi.|Penghargaan individu belum menjelaskan keterkaitan lintas pulau.",
  "Memperluas koleksi arsip lokal yang dapat digunakan guru di kelas.|Koleksi merupakan hasil fisik kegiatan.",
  "Membantu siswa mengingat urutan peristiwa perjuangan dengan lebih akurat.|Ketepatan kronologi adalah kemampuan akademis.",
  "Menumbuhkan kesadaran bahwa kemerdekaan merupakan hasil saling ketergantungan antardaerah dan lintas peran.|Rangkaian cerita menghubungkan pengalaman lokal menjadi riwayat perjuangan bersama. Hubungan itulah yang membentuk rasa sebangsa.",
);
add(
  21,
  0,
  "B",
  "Uji dua syarat sekaligus, yaitu keterbukaan bekerja sama dan kemampuan menjaga kepentingan nasional.",
  numbered(
    "Menyetujui semua syarat pendanaan sebelum mengkaji dampaknya bagi nelayan Indonesia.",
    "Mengusulkan alih pengetahuan dalam kerja sama riset laut lintas negara.",
    "Mengajukan data nelayan lokal untuk memperjuangkan kuota tangkap yang berkelanjutan di forum regional.",
    "Menolak pertukaran peneliti semata-mata karena lembaga mitra berasal dari luar negeri.",
    "Menegosiasikan pengakuan kontribusi Indonesia dalam publikasi bersama.",
  ) +
    "<br><br>Tindakan delegasi yang mencerminkan nasionalisme dalam pergaulan internasional ditunjukkan oleh nomor …",
  "1, 2, dan 5|Penerimaan tanpa kajian pada (1) berisiko merugikan warga.",
  "2, 3, dan 5|Alih pengetahuan, pembelaan kepentingan nelayan berbasis data, dan pengakuan kontribusi nasional dapat dijalankan sambil tetap bekerja sama.",
  "1, 3, dan 4|Tindakan (1) mengabaikan dampak dan (4) menutup diri berdasarkan asal.",
  "2, 4, dan 5|Penolakan pada (4) tidak didasarkan pada risiko yang terukur.",
  "3, 4, dan 5|Tindakan (4) menghalangi pertukaran yang dapat bermanfaat.",
);
add(
  22,
  0,
  "D",
  "Bahasa bersama harus membuka kesempatan berkontribusi bagi setiap anggota.",
  "Dalam rapat relawan nasional, sebagian anggota memakai singkatan daerah saat memberi petunjuk rute. Seorang relawan baru beberapa kali salah arah dan mulai enggan berbicara setelah logatnya ditirukan. Tindakan koordinator yang paling mencerminkan nasionalisme adalah …",
  "Menugaskan anggota baru pada pekerjaan individual sampai terbiasa mendengar logat setempat.|Pemisahan membebankan seluruh penyesuaian pada anggota baru.",
  "Membuat kamus singkatan daerah untuk dipelajari anggota dari luar wilayah.|Kamus membantu pemahaman, tetapi ejekan dan hambatan partisipasi tetap ada.",
  "Membagi relawan menurut bahasa ibu agar petunjuk lebih cepat dipahami.|Pembagian itu memperkuat sekat dan menyulitkan koordinasi lintas regu.",
  "Menyepakati petunjuk dalam bahasa Indonesia, menghentikan ejekan, dan memberi ruang bagi semua anggota untuk mengonfirmasi rute.|Bahasa persatuan berfungsi ketika orang dari berbagai daerah dapat saling memahami dan berbicara tanpa harus meniadakan logatnya.",
  "Menunjuk satu pembicara dengan logat yang dianggap paling netral untuk mewakili semua regu.|Pemilihan berdasarkan logat mempersempit kesempatan anggota lain untuk didengar.",
);
add(
  23,
  6,
  "A",
  "Tandai kata “kecuali”. Cari tindakan yang menciptakan ketenangan dengan mempertahankan sekat.",
  "Setelah perselisihan dua komunitas seni mereda, pengelola balai budaya merancang kegiatan untuk memulihkan hubungan. Seluruh kebijakan berikut mendukung Bhinneka Tunggal Ika dan sila ketiga, <b>kecuali</b> …",
  "Menetapkan keanggotaan sanggar berdasarkan asal suku secara permanen untuk mengurangi gesekan.|Pembatasan permanen berdasarkan keturunan menutup ruang perjumpaan dan kerja bersama. Inilah pengecualian yang diminta.",
  "Membentuk tim produksi lintas sanggar dengan tetap mencantumkan asal tarian.|Kerja bersama berjalan seiring dengan pengakuan identitas.",
  "Mengadakan lokakarya bergantian agar tiap komunitas dapat mengajarkan tradisinya.|Pertukaran peran memungkinkan kedua pihak saling mengenal.",
  "Menyusun aturan pemakaian panggung bersama melalui pertemuan kedua komunitas.|Kesepakatan bersama memberi kedua kelompok rasa memiliki.",
  "Membuat pertunjukan kolaboratif dengan bagian khusus untuk ciri khas setiap sanggar.|Satu pertunjukan tetap menyediakan ruang bagi perbedaan.",
);
add(
  24,
  6,
  "C",
  "Cari bukti bahwa perbedaan memberi manfaat nyata dalam mencapai tujuan yang sama.",
  "Tim penyusun buku kebencanaan terdiri atas ahli geologi dan warga adat dari beberapa pulau. Istilah lokal tentang perubahan air laut berbeda-beda. Mereka memadankan istilah itu dengan penjelasan ilmiah dan menyusun satu panduan yang dapat dipakai lintas desa. Apa makna Bhinneka Tunggal Ika yang paling jelas dari proses tersebut?",
  "Persatuan tercapai ketika setiap desa memilih pedoman sendiri sesuai kebiasaannya.|Hasil akhirnya justru satu panduan lintas desa.",
  "Kesepakatan bersama memerlukan penggantian istilah lokal dengan istilah yang seragam.|Istilah lokal tetap dipakai dan dijelaskan.",
  "Keragaman pengetahuan dapat saling melengkapi dalam menghasilkan pedoman bersama tanpa menghapus identitas lokal.|Pemadanan menjaga kosakata warga sekaligus membuat tanda bahaya dipahami lintas desa. Kedua sumber pengetahuan berkontribusi.",
  "Penghargaan terhadap perbedaan cukup diwujudkan dengan memberi waktu bicara yang setara.|Kasus menunjukkan penggabungan hasil pemikiran lebih jauh dari kesempatan berbicara.",
  "Kerja sama berjalan baik jika setiap kelompok mempertahankan hasilnya secara terpisah.|Pemisahan hasil bertentangan dengan penyusunan satu pedoman.",
);
add(
  25,
  7,
  "E",
  "Uji apakah pilihan mencakup masalah awal, penjelasan penyebab, dan arah solusi.",
  "Sejumlah kota menambah armada bus listrik untuk menarik pengguna kendaraan pribadi. Namun, di kawasan pinggiran, jarak dari rumah ke halte masih terlalu jauh untuk ditempuh dengan berjalan kaki. Penumpang yang telah mencapai halte pun kerap melewatkan bus utama karena jadwal angkutan pengumpan tidak selaras. Di pusat kota, tarif berpindah moda membuat biaya perjalanan membengkak. Dalam keadaan demikian, keberhasilan angkutan umum menarik penumpang lebih ditentukan oleh keterpaduan perjalanan dari pintu ke pintu daripada oleh jumlah bus baru semata.<br><br>Gagasan utama paragraf tersebut adalah …",
  "Kebutuhan pembangunan halte yang lebih dekat dengan permukiman pinggiran kota.|Jarak merupakan satu dari tiga hambatan.",
  "Dampak tingginya biaya perpindahan moda terhadap pilihan penumpang pusat kota.|Tarif hanya menjelaskan bagian akhir deretan contoh.",
  "Keterlambatan angkutan pengumpan sebagai penyebab utama rendahnya penggunaan bus listrik.|Teks menyebut jadwal tidak selaras tanpa menetapkannya sebagai penyebab utama.",
  "Penggantian kendaraan pribadi dengan bus listrik sebagai cara menekan emisi perkotaan.|Tujuan pengurangan emisi tidak dibahas.",
  "Pentingnya keterpaduan akses, jadwal, dan tarif agar penambahan bus mampu menarik pengguna kendaraan pribadi.|Pilihan ini memayungi seluruh hambatan dan sejalan dengan penegasan di akhir paragraf. Armada baru hanya satu bagian dari perjalanan.",
);
add(
  26,
  7,
  "B",
  "Temukan kalimat yang dapat dijelaskan oleh semua contoh. Periksa kata rujukan seperti “data tersebut” untuk menemukan kalimat yang dijelaskan.",
  "(1) Catatan suhu yang dihimpun warga dari berbagai sudut kota membantu pemerintah merancang perlindungan terhadap panas secara lebih tepat. (2) Di sebuah kelurahan, data tersebut memperlihatkan bahwa jalur menuju sekolah paling panas saat jam pulang. (3) Pemerintah lalu memasang peneduh di ruas yang dilalui murid. (4) Di kelurahan lain, pengukuran malam hari mengungkap panas yang terperangkap di permukiman padat. (5) Berdasarkan temuan terakhir itu, pengelola membuka ruang sejuk umum hingga malam.<br><br>Kalimat utama paragraf tersebut ditunjukkan oleh nomor …",
  "(4)|Pengukuran malam hari merupakan contoh kedua.",
  "(1)|Kalimat ini memuat hubungan umum antara data warga dan perlindungan dari panas. Kalimat (2)–(3) dan (4)–(5) masing-masing memberi satu contoh penerapannya.",
  "(3)|Pemasangan peneduh hanya menanggapi kasus jalur sekolah.",
  "(5)|Frasa “temuan terakhir itu” merujuk khusus pada pengukuran malam, bukan seluruh paragraf.",
  "(2)|Kata “tersebut” mengacu pada data yang sudah diperkenalkan sebelumnya.",
);
add(
  27,
  7,
  "D",
  "Pertahankan batas lokasi dan waktu penelitian. Singkirkan jawaban yang mengubah peluang menjadi kepastian.",
  "Dalam uji coba selama satu musim, lapisan berbahan pati memperlambat penyusutan bobot mangga selama pengangkutan jarak pendek. Pada pengiriman antarpulau yang lebih lama, sebagian buah berlapis justru menunjukkan bercak akibat kelembapan yang terperangkap. Peneliti belum membandingkan daya simpan buah dari varietas lain ataupun menghitung biaya pelapisan pada skala usaha. Koperasi yang memasok pasar lokal dan antarpulau sedang mempertimbangkan pemakaian lapisan tersebut.<br><br>Simpulan yang paling tepat berdasarkan paragraf itu adalah …",
  "Pelapisan berbahan pati layak diterapkan pada seluruh rute jika koperasi dapat menekan biaya produksi.|Biaya rendah tidak menyelesaikan masalah bercak selama perjalanan panjang.",
  "Bercak pada mangga membuktikan lapisan pati mempercepat penyusutan bobot dalam perjalanan jauh.|Bercak dan penyusutan bobot adalah dua ukuran yang berbeda.",
  "Koperasi sudah dapat memastikan keuntungan ekonomi dari penggunaan lapisan pada pasar lokal.|Biaya skala usaha belum dihitung.",
  "Pelapisan berpotensi membantu pengiriman pendek, tetapi penerapan lebih luas memerlukan pengujian kondisi angkut dan kelayakan biaya.|Simpulan mempertahankan manfaat yang teramati sekaligus mengakui bercak pada rute panjang dan informasi ekonomi yang masih kurang.",
  "Perbedaan varietas merupakan penyebab utama munculnya bercak pada pengiriman antarpulau.|Varietas lain belum dibandingkan.",
);
add(
  28,
  8,
  "A",
  "Periksa bentuk baku kata serapan. Untuk nomina ilmiah, bandingkan akhir katanya dengan “hipotesis” dan “sintesis”.",
  "(1) Tim konservasi menyusun <b>inventaris</b> naskah yang terdampak banjir. (2) Petugas mengukur kelembapan ruang secara <b>berkala</b>. (3) Setiap perubahan warna kertas dicatat untuk keperluan <b>analisa</b> laboratorium. (4) Hasil pemeriksaan menjadi dasar penentuan <b>prioritas</b> pemulihan. (5) Pengelola kemudian menilai <b>efektivitas</b> metode pengeringan.<br><br>Kata bercetak tebal yang tidak baku terdapat pada pilihan …",
  "Analisa pada kalimat (3)|Bentuk baku nomina tersebut adalah “analisis”. Perbaikannya menjadi “untuk keperluan analisis laboratorium”.",
  "Inventaris pada kalimat (1)|Inventaris merupakan bentuk baku untuk daftar barang atau koleksi.",
  "Prioritas pada kalimat (4)|Prioritas merupakan bentuk baku untuk sesuatu yang didahulukan.",
  "Efektivitas pada kalimat (5)|Bentuk bakunya efektivitas, dengan huruf v.",
  "Berkala pada kalimat (2)|Berkala berarti terjadi pada selang waktu tertentu dan sesuai dengan konteks pengukuran.",
);
add(
  29,
  8,
  "E",
  "Periksa bentuk kata yang dihubungkan oleh koma dan “serta”. Uji setiap unsur sesudah subjek yang sama.",
  "Manakah kalimat berikut yang <b>tidak efektif</b> karena unsur perinciannya tidak sejajar?",
  "Pengelola memeriksa sambungan pipa, membersihkan bak penampung, serta mencatat volume air yang tersedia.|Memeriksa, membersihkan, dan mencatat sama-sama verba aktif.",
  "Pemeriksaan jembatan mencakup pengukuran lebar retakan, pengujian kekuatan beton, dan pemetaan kerusakan.|Ketiga inti perincian merupakan nomina proses.",
  "Petugas mengukur tinggi muka air dan melaporkan hasil pengamatan kepada koordinator lapangan.|Mengukur dan melaporkan memiliki fungsi yang sejajar.",
  "Sebelum membuka jalur pendakian, pengelola meninjau kondisi lereng dan memperbarui peta evakuasi.|Meninjau dan memperbarui merupakan predikat aktif dengan subjek yang sama.",
  "Tim lapangan mendata rumah terdampak, memeriksa sumber air, serta penyusunan laporan kebutuhan warga.|Mendata dan memeriksa merupakan verba aktif, sedangkan penyusunan adalah nomina. Gunakan “serta menyusun laporan kebutuhan warga”.",
);
add(
  30,
  8,
  "C",
  "Uji apakah bagian sebelum titik dua sudah dapat berdiri sebagai pernyataan lengkap.",
  "(1) Ketika musim kemarau tiba, pengelola embung memeriksa persediaan air setiap pagi. (2) Pengukuran dilakukan di dua lokasi, yaitu pintu masuk dan saluran keluar. (3) Petugas membawa tiga alat: meteran, termometer, dan pengukur debit. (4) Laporan harian memuat: tinggi muka air, suhu, dan perkiraan lama persediaan. (5) Oleh karena itu, warga dapat menyesuaikan jadwal pengairan kebun.<br><br>Kesalahan penggunaan tanda baca terdapat pada kalimat nomor …",
  "(1)|Koma memisahkan anak kalimat yang mendahului induk kalimat.",
  "(2)|Koma mengantar pemerincian yang diawali kata “yaitu”.",
  "(4)|Kata “memuat” langsung diikuti objek berupa perincian. Hilangkan titik dua sehingga menjadi “Laporan harian memuat tinggi muka air, suhu, dan perkiraan lama persediaan.”",
  "(3)|“Petugas membawa tiga alat” sudah lengkap. Titik dua dapat mengantar rincian ketiga alat tersebut.",
  "(5)|Ungkapan penghubung antarkalimat “Oleh karena itu” diikuti koma.",
);
