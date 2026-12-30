export const lessons = {
  silogisme: {
    title: "Semua, sebagian, atau belum pasti?",
    intro:
      "Mulai dari kelompok yang disebut “sebagian”. Ikuti anggotanya melewati aturan “semua”. Jika arah panah cocok, gunakan “sebagian” pada simpulan. Kalau panahnya terbalik, cari contoh yang menggugurkan simpulan.",
    map: [
      [
        "Semua + semua",
        "Semua A adalah C",
        "Semua A masuk B. Semua B masuk C. Kapal yang memasuki zona wajib berizin. Semua pemilik izin tercatat. Jadi semua kapal yang masuk zona tercatat.",
      ],
      [
        "Semua + sebagian",
        "Sebagian C adalah B",
        "Semua A masuk B. Sebagian C masuk A. Semua peserta pameran telah dikurasi. Sebagian anggota koperasi ikut pameran. Jadi sebagian anggota koperasi telah dikurasi.",
      ],
      [
        "Arah terbalik",
        "Belum pasti",
        "Semua A masuk B. Sebagian B masuk C. Semua peserta pameran dikurasi. Sebagian yang dikurasi menang penghargaan. Pemenangnya bisa saja hanya perajin yang tidak ikut pameran.",
      ],
    ],
    check: [
      "Jika sebuah kapal tidak tercatat di pusat pemantauan, mungkinkah ia masuk zona penelitian menurut premis?",
      "Tidak. Tidak tercatat → tidak memiliki izin khusus → tidak masuk zona. Membalik arah panah harus disertai penyangkalan kedua sisi.",
    ],
  },
  induktif: {
    title: "Bukti mana yang mengubah kekuatan argumen?",
    intro:
      "Dua pendapat bisa punya tujuan sama dan menawarkan cara berbeda. Sebelum membaca opsi, tulis apa yang diubah dan hasil apa yang diprediksi. Bukti paling berguna menguji hubungan keduanya.",
    map: [
      [
        "Memperkuat",
        "Prediksi terjadi",
        "Cari hasil yang lebih masuk akal jika klaim benar.",
      ],
      [
        "Memperlemah",
        "Prediksi gagal",
        "Bandingkan kelompok setara atau cari penyebab lain.",
      ],
      [
        "Analogi",
        "Hubungan sama",
        "Ganti nama benda dengan fungsi masing-masing.",
      ],
    ],
    check: [
      "Kalau perpustakaan memisahkan jalur sekaligus menambah petugas, dapatkah penurunan waktu tunggu dikaitkan sepenuhnya dengan pemisahan jalur?",
      "Belum. Penambahan petugas juga dapat mempercepat layanan. Bandingkan kondisi dengan jumlah petugas yang sama.",
    ],
  },
  analitis: {
    title: "Seberapa banyak susunan yang perlu dibuat?",
    intro:
      "Mulai dari pertanyaan terakhir. Untuk menentukan siapa yang paling akhir, kamu cukup membuktikan semua orang lain punya penerus. Untuk menentukan urutan lengkap, kamu perlu memeriksa setiap posisi.",
    map: [
      [
        "Posisi pasti",
        "Etika = awal",
        "Tempatkan acara tetap lalu gunakan syarat kategori yang sama.",
      ],
      [
        "Tepat sebelum",
        "Riset → Keamanan",
        "Geser keduanya sebagai satu blok tanpa celah.",
      ],
      [
        "Sebelum",
        "Keamanan … Presentasi",
        "Boleh berdampingan atau diselingi sesi lain.",
      ],
    ],
    check: [
      "Jika Riset hanya harus berlangsung sebelum Keamanan, apakah Riset masih pasti ketiga?",
      "Tidak. Etika dan Keamanan tetap di posisi pertama dan keempat. Riset bisa menempati posisi kedua atau ketiga.",
    ],
  },
  berhitung: {
    title: "Kapan pembulatan sudah cukup akurat?",
    intro:
      "Soal taksiran meminta pilihan terdekat. Cari batas di tengah dua opsi yang berdekatan. Selama semua nilai yang mungkin berada di sisi batas yang sama, kamu bisa berhenti menghitung.",
    map: [
      [
        "Patokan",
        "744 ÷ 31 = 24",
        "Naikkan 743 satu satuan agar pembagian habis.",
      ],
      ["Koreksi", "−58 ÷ 31", "Satu satuan tadi ikut dikali 58 dan dibagi 31."],
      [
        "Batas hasil",
        "1.390 < hasil < 1.391",
        "Dari 1.392, kurangi lebih dari 1 dan kurang dari 2.",
      ],
    ],
    check: [
      "Jika pilihannya 1.390 dan 1.392, apakah aman mengabaikan koreksi?",
      "Tidak. Titik tengahnya 1.391. Koreksi lebih dari satu sehingga 1.390 lebih dekat.",
    ],
  },
  deret: {
    title: "Baca posisi angka sebelum mencari pola",
    intro:
      "Pada tabel nomor suku, dua baris bersebelahan bisa berjarak beberapa langkah. Pada tabel dengan dua masukan dan satu hasil, hubungan yang dicari justru ada di dalam setiap baris.",
    map: [
      [
        "Indeks meloncat",
        "Δnilai ÷ Δindeks",
        "Hitung kenaikan untuk satu langkah.",
      ],
      [
        "Pola linear",
        "Uₙ = d × n + b",
        "Cari b dengan memasukkan satu pasangan yang diketahui.",
      ],
      [
        "Tabel M, N, hasil",
        "N² − hasil",
        "Uji apakah selisihnya sama dengan M pada semua baris.",
      ],
    ],
    check: [
      "Di tabel linear lain, U₂ = 13 dan U₇ = 38. Seorang teman menulis Uₙ = 5n. Apa yang terlewat?",
      "Kenaikan 25 dalam 5 langkah memang memberi 5, tetapi 5 × 2 hanya 10. Tambahkan 3 agar lewat titik pertama. Uₙ = 5n + 3 juga memberi 38 saat n = 7.",
    ],
  },
  perbandingan: {
    title: "Apakah data mengunci nilai yang ditanya?",
    intro:
      "Tuliskan target beserta satuannya. Dua angka bisa cukup untuk menemukan satu ekspresi walau variabelnya belum diketahui. Sebaliknya, dua pernyataan bisa memberi informasi yang persis sama.",
    map: [
      [
        "Per unit",
        "total ÷ jumlah",
        "Hitung banyak paket per kelompok di kedua gudang.",
      ],
      [
        "Hasil total",
        "jumlah × isi",
        "Jumlah gulungan bisa naik jika panjang tiap gulungan turun.",
      ],
      [
        "Kecukupan",
        "Satu nilai target?",
        "Cari dua contoh sah dengan hasil berbeda untuk membuktikan data kurang.",
      ],
    ],
    check: [
      "Jika kedua pernyataan hanya memberi jumlah operator Q, apakah hasil produksi per jam bisa diketahui?",
      "Tidak. Dengan 60 operator, laju 15 dan 17 poster per jam memberi hasil 900 dan 1.020. Perlu data laju atau hubungan yang langsung menentukan total.",
    ],
  },
  cerita: {
    title: "Apa yang harus diketahui agar jawabannya pasti?",
    intro:
      "Bedakan pertanyaan yang meminta angka dari pertanyaan ya atau tidak. Untuk “paling lama 11 hari”, durasi 12 dan 14 hari sama-sama memberi jawaban tidak. Kamu hanya perlu memastikan semua kemungkinan berada di sisi batas yang sama.",
    map: [
      [
        "Perubahan",
        "akhir − awal",
        "Untuk kapasitas penyimpanan, samakan titik awal kedua kenaikan.",
      ],
      [
        "Beban tetap",
        "jumlah × laju × waktu",
        "Orang-hari bisa dibandingkan jika produktivitas per orang sama.",
      ],
      [
        "Persen relatif",
        "awal × (1 + p/100)",
        "Tambahan 30% membuat nilai akhir 1,3 kali nilai awal.",
      ],
    ],
    check: [
      "Jika beban 120 orang-hari dikerjakan 10 petugas setara, apa beda “paling lama 12 hari” dan “kurang dari 12 hari”?",
      "Durasi tepat 12 hari. Syarat ≤ 12 terpenuhi, sedangkan < 12 gagal. Kedua pertanyaan dapat dijawab pasti, jadi datanya cukup untuk keduanya.",
    ],
  },
  serial: {
    title: "Ciri mana yang berulang, mana yang berubah?",
    intro:
      "Lacak satu ciri per putaran. Pada seri kipas, warna latar berubah setiap langkah, bilah tetap, sementara penanda tepi berpindah.",
    map: [
      ["Posisi ganjil", "1 → 3 → 5", "Latar gelap. Bandingkan jumlah bilah."],
      [
        "Posisi genap",
        "2 → 4 → 6",
        "Latar terang. Periksa arah penanda pada tepi.",
      ],
      [
        "Uji pilihan",
        "Warna → bentuk → posisi",
        "Periksa tiap ciri secara terpisah sampai tinggal satu pilihan.",
      ],
    ],
    check: [
      "Pada seri lain, warna berganti gelap dan terang mulai dari gelap. Jumlah kelopak berulang 3, 4, 5. Apa ciri panel ke-8?",
      "Terang dengan 4 kelopak. Posisi 8 genap. Untuk bentuk, lewati dua siklus penuh sepanjang 6 panel. Panel 8 sama bentuknya dengan panel 2. Kedua ciri baru kembali bersamaan setelah 6 langkah.",
    ],
  },
  analogi: {
    title: "Bagaimana mencari gambar sebelum diubah?",
    intro:
      "Pada A → B = ? → D, cari aturan dari A ke B lalu batalkan aturan itu pada D. Mulai dengan bagian yang tetap karena bagian itu bisa langsung kamu salin.",
    map: [
      ["Zona bawah", "Tetap", "Pertahankan letak titik di dalam kapsul bawah."],
      ["Sisi atas", "Hitam ↔ putih", "Kembalikan warna kedua penanda atas."],
      [
        "Tengah atas",
        "∪ → ∩",
        "Balik arah lengkung atas. Periksa hasil dengan menjalankan aturan maju.",
      ],
    ],
    check: [
      "Jika aturan maju memutar panah atas 90° searah jarum jam dan hasilnya menunjuk ke kanan, ke mana arah awalnya?",
      "Ke atas. Batalkan putaran dengan memutar 90° berlawanan arah jarum jam.",
    ],
  },
  matriks: {
    title: "Bagaimana membedakan dua gambar dengan jumlah yang sama?",
    intro:
      "Buat dua catatan untuk setiap kotak. Catatan pertama berisi jenis atau jumlah objek. Catatan kedua berisi arah satu penanda yang mudah dikenali. Gunakan baris dan kolom untuk memeriksa dugaanmu.",
    map: [
      ["Jumlah", "2 · 1 · 3", "Setiap baris memuat tiga jumlah gigi berbeda."],
      [
        "Posisi kosong",
        "1 · ? · 2",
        "Kolom tengah juga sudah memuat 1 dan 2. Keduanya meminta 3.",
      ],
      [
        "Titik pangkal",
        "↖ → ↗ → ↘",
        "Ikuti sisir bergigi tiga menurut urutan baris, walau kolomnya berpindah.",
      ],
    ],
    check: [
      "Sebuah segitiga memiliki sudut merah, biru, dan hijau dalam urutan searah jarum jam. Setelah berubah, urutannya merah, hijau, biru. Cukupkah rotasi untuk menjelaskannya?",
      "Tidak. Rotasi dapat memindahkan sudut awal, tetapi jika kamu selalu mulai dari merah, biru tetap berikutnya. Urutan yang terbalik konsisten dengan pencerminan jika warna tiap sudut tetap.",
    ],
  },
};
export const shortcuts = {
  silogisme: [
    [
      "Semua + sebagian + larangan",
      "Ikuti satu anggota yang memenuhi dua syarat",
      "Semua auditor menguasai data. Sebagian auditor menjadi pengajar. Tidak ada pengajar yang bertugas malam. Apa yang bisa dipastikan?",
      "Pilih satu auditor yang mengajar. Sebagai auditor ia menguasai data. Sebagai pengajar ia tidak bertugas malam. Jadi ada orang yang menguasai data dan tidak bertugas malam.",
    ],
    [
      "Sebagian + tidak ada",
      "Sebagian A bukan C",
      "Sebagian peserta adalah panitia. Tidak ada panitia yang ikut lomba. Apa simpulan yang pasti?",
      "Sebagian peserta tidak ikut lomba. Ambil satu peserta yang menjadi panitia. Larangan untuk seluruh panitia pasti berlaku juga untuk orang itu.",
    ],
    [
      "Sebagian + sebagian",
      "Cek apakah orangnya sama",
      "Sebagian siswa suka catur. Sebagian pencinta catur suka renang. Pasti ada siswa yang suka renang?",
      "Belum tentu. Bayangkan hanya Ana dan Bayu yang suka catur. Ana siswa dan tidak suka renang. Bayu suka renang dan sudah lulus. Kedua premis tetap benar.",
    ],
    [
      "Membalik implikasi",
      "A → B setara dengan bukan B → bukan A",
      "Semua pelamar yang lolos mendapat surel. Rani tidak mendapat surel. Apakah Rani lolos?",
      "Tidak. Seandainya lolos, ia pasti mendapat surel. Sebaliknya, mendapat surel saja belum membuktikan seseorang lolos.",
    ],
  ],
  induktif: [
    [
      "Analogi dua kata",
      "Tindakan → bahaya yang dicegah",
      "Sabuk pengaman berkaitan dengan risiko cedera. Apa padanan yang sejenis?",
      "Gunakan kalimat “mengurangi risiko”. Pagar pengaman mengurangi risiko terjatuh. Pilihan yang menyatakan penanganan setelah kejadian berbeda fungsi.",
    ],
    [
      "Menarik dugaan",
      "Batasi simpulan pada pola yang diamati",
      "Tiga pabrik mencatat emisi lebih rendah setelah memakai filter. Pasti semua pabrik akan berhasil?",
      "Bukti mendukung dugaan bahwa filter membantu dalam kondisi serupa. Kata “semua” melampaui tiga pengamatan. Periksa juga perubahan volume produksi.",
    ],
  ],
  analitis: [
    [
      "Uji urutan dalam sekali baca",
      "Tetap → berdampingan → sebelum",
      "Rapat B selalu kedua. C tepat sebelum D dan A mendahului C. Bagaimana urutan empat rapat itu?",
      "Blok C–D tidak bisa menyentuh posisi kedua, jadi harus di posisi ketiga dan keempat. A mengisi posisi awal. Urutannya A, B, C, D.",
    ],
  ],
  berhitung: [
    [
      "Persen bertingkat",
      "Kalikan faktor perubahan",
      "Harga turun 20%, lalu naik 15%. Berapa perubahan akhirnya?",
      "Pakai harga awal 100. Setelah turun, harganya 80. Kenaikan 15% dihitung dari 80, jadi naik 12 menjadi 92. Hasil akhirnya turun 8%.",
    ],
    [
      "Perkalian bertemu pembagian",
      "a ÷ b = c × d jika a = b × c × d, untuk b ≠ 0",
      "Apakah 1.008 ÷ 18 sama dengan 14 × 4?",
      "14 × 4 = 56. Uji balik 56 × 18 = 1.008. Keduanya sama.",
    ],
    [
      "Persen dan pecahan",
      "12,5% = ⅛ · 25% = ¼ · 37,5% = ⅜",
      "Berapa 37,5% dari 640 ditambah ¼ dari 160?",
      "Bagi sebelum mengalikan. 640 ÷ 8 × 3 = 240. Tambahkan 160 ÷ 4 = 40. Total 280.",
    ],
  ],
  deret: [
    [
      "Tabel kuadrat",
      "B ÷ A = A + 4 → B = A(A + 4)",
      "Jika A bernilai 3, 5, 8 dan B bernilai 21, 45, 96, berapa B untuk A = 11?",
      "Bagi setiap hasil dengan A. Hasil bagi selalu empat lebih besar daripada A. Maka 11 × 15 = 165.",
    ],
    [
      "Deret selang-seling",
      "Pisahkan suku ganjil dan genap",
      "4, 20, 7, 18, 10, 16, …, …",
      "Suku ganjil naik 3, suku genap turun 2. Lanjutkan masing-masing jalur menjadi 13 dan 14.",
    ],
  ],
  perbandingan: [
    [
      "Pecahan dekat satu",
      "Semakin kecil kekurangannya, semakin besar pecahannya",
      "Urutkan 19/20, 24/25, dan 39/40 dari yang terkecil.",
      "Jaraknya dari 1 adalah 1/20, 1/25, dan 1/40. Yang paling jauh dari 1 adalah 19/20. Urutannya 19/20 < 24/25 < 39/40.",
    ],
    [
      "Variabel positif",
      "Uji di bawah, tepat, dan di atas satu",
      "Jika x > 0, apakah x² selalu lebih besar daripada x?",
      "Untuk x = ½, kuadratnya ¼. Saat x = 1, keduanya sama. Saat x = 2, kuadratnya 4. Hubungan keduanya tidak tetap.",
    ],
    [
      "Pecahan berpenyebut positif",
      "Bandingkan hasil kali silang",
      "P = 7/12 dan Q = 11/18. Mana yang lebih besar?",
      "Bandingkan 7 × 18 = 126 dengan 11 × 12 = 132. Jadi P < Q. Jika penyebut bisa negatif, pastikan tandanya dahulu.",
    ],
  ],
  cerita: [
    [
      "Keran masuk dan keluar",
      "Pakai KPK sebagai kapasitas tangki",
      "Dua keran bisa mengisi penuh dalam 10 dan 15 jam. Setelah 3 jam, keran penguras berdurasi 30 jam ikut dibuka. Kapan tangki penuh?",
      "Ambil 30 unit. Tiga jam awal mengisi 3 × (3 + 2) = 15 unit. Sisa 15 dengan laju 4 perlu 3 jam 45 menit. Total 6 jam 45 menit.",
    ],
    [
      "Debit dan kecukupan data",
      "Saluran × menit tetap jika volume dan debit per saluran sama",
      "Dua saluran mengisi bak kecil dalam 24 menit. Bak lain memakai enam saluran dengan debit identik. Apakah pasti selesai dalam 8 menit?",
      "Hanya jika kapasitas bak sama. Jika bak kedua dua kali lebih besar, perlu 16 menit. Jumlah saluran saja belum cukup.",
    ],
    [
      "Keliling dan selisih sisi",
      "p + l = K ÷ 2 · p − l = selisih",
      "Keliling taman 48 m. Panjangnya 4 m lebih besar daripada lebarnya. Berapa luasnya?",
      "Jumlah sisi 24 m. Panjang (24 + 4) ÷ 2 = 14 m, lebar 10 m. Luasnya 140 m².",
    ],
  ],
  serial: [
    [
      "Pola yang bergerak bersamaan",
      "Pisahkan gerak tiap objek",
      "Titik berpindah sudut searah jarum jam mulai dari kiri atas. Panah awal ↑ berbalik setiap dua panel. Apa yang muncul di panel kelima?",
      "Sudut titik bergerak ↖ ↗ ↘ ↙ ↖. Arah panah ↑ ↑ ↓ ↓ ↑. Jadi titik kembali di kiri atas dan panah menghadap atas. Jangan putar seluruh gambar sekaligus.",
    ],
  ],
  analogi: [
    [
      "Cermin per bagian",
      "Cermin kiri–kanan dan atas–bawah diuji terpisah",
      "Pasangan lengkap mengubah [↗, ↗, ●] menjadi [↖, ↘, ●]. Apa hasil untuk [↘, ↖, ▲]?",
      "Posisi pertama menukar kiri dan kanan. Posisi kedua menukar atas dan bawah. Posisi ketiga tetap. Hasilnya [↙, ↙, ▲].",
    ],
  ],
  matriks: [
    [
      "Matriks titik",
      "Uji posisi yang muncul dua kali",
      "Dua kotak pertama berisi ● ● ○ dan ● ○ ●. Jika titik yang bertumpuk hilang, apa isi kotak ketiga?",
      "Bandingkan setiap posisi. Kiri muncul dua kali, jadi kosong. Tengah dan kanan masing-masing muncul sekali. Hasilnya ○ ● ●. Aturan irisan akan memberi ● ○ ○, sedangkan gabungan memberi ● ● ●.",
    ],
    [
      "Urutan lapisan",
      "Bandingkan ukuran dan garis yang tertutup",
      "Empat gambar punya dua lingkaran berbeda ukuran dan kotak hitam kecil di belakang kotak putih. Satu gambar punya dua lingkaran sama besar dan kotak hitam di depan. Mana yang berbeda?",
      "Cari pasangan lingkaran sama besar, lalu pastikan garis kotak hitam tetap utuh di area tumpang tindih. Garis yang terputus biasanya milik objek di belakang.",
    ],
    [
      "Dua hitungan sekaligus",
      "Hitung unsur pusat dan tepi secara terpisah",
      "Jumlah cabang dan titik tepi berturut-turut (3, 2), (4, 4), (… , …). Pola yang sama berlaku di baris lain.",
      "Cabang bertambah satu sementara titik bertambah dua. Cari lima cabang dan enam titik.",
    ],
    [
      "Pola khusus satu baris",
      "Lengkapi jenis objek, baru terapkan transformasi",
      "Setiap baris memuat lingkaran, segitiga, dan persegi. Pada baris terakhir semua panah pendamping dicerminkan kiri–kanan. Lingkaran dan segitiga sudah ada. Persegi asli berpanah ↗. Apa isi kotak kosong?",
      "Jenis yang hilang adalah persegi. Terapkan aturan lokal pada panah persegi sehingga ↗ menjadi ↖. Menyalin persegi dari baris pertama tanpa perubahan akan salah.",
    ],
  ],
};
