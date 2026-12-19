/* ==========================================================
   DATA WEBSITE OSIS
   Ganti isinya dengan data asli (nanti diambil dari Supabase).
   Bagian bertanda (CONTOH) belum data resmi.
   ========================================================== */
window.OSIS = {
  nama: 'OSIS SMKN 1 SINTANG',
  namaPanjang: 'OSIS SMK Negeri 1 Sintang',
  masaBakti: '2026/2027',
  alamat: 'Jalan Raya Sintang - Pontianak KM. 8, Kec. Sei Tebelian, Kab. Sintang, Kalimantan Barat',

  kabinet: {
    nama: 'Cakrawala Akselerasi',
    tagar: ['#LangkahBerdampak', '#CakrawalaAkselerasi'],
    makna: '\u201CCakrawala Akselerasi\u201D memiliki makna sebagai semangat untuk membuka pandangan yang lebih luas sekaligus mempercepat langkah menuju kemajuan. Cakrawala melambangkan luasnya harapan, gagasan, dan potensi yang dapat diraih, sedangkan akselerasi mencerminkan keberanian untuk bergerak, berkembang, dan menghadirkan perubahan secara nyata.',
    komitmen: 'Kabinet Cakrawala Akselerasi berkomitmen menjadikan OSIS sebagai ruang yang aktif, kreatif, inovatif, disiplin, dan bertanggung jawab; tempat belajar memimpin, membangun kolaborasi, mengembangkan potensi, serta menumbuhkan kepedulian terhadap sesama dan lingkungan.',
    foto: 'assets/img/seluruh-pengurus.jpg'
  },

  // Kosongkan url jika belum ada. handle = teks yang ditampilkan.
  sosial: {
    instagram: { url: 'https://www.instagram.com/osissmkn1sintang/', handle: '@osissmkn1sintang' },
    tiktok:    { url: 'https://www.tiktok.com/@osissmkn1sintang',    handle: '@osissmkn1sintang' },
    youtube:   { url: 'https://www.youtube.com/@OSISSMKN1SINTANG',   handle: 'OSIS SMKN 1 Sintang' },
    email:     { url: 'mailto:osissmkn1sintang@gmail.com',           handle: 'osissmkn1sintang@gmail.com' },
    linktree:  'https://linktr.ee/Osis_SMKN1Sintang'
  },

  // ready:false = halaman belum dibuat (tampil redup). children = menu turunan.
  menu: [
    { label: 'Beranda', href: 'index.html', ready: true },
    { label: 'Profil', children: [
      { label: 'Tentang & Kabinet', href: 'pages/profil.html', ready: true },
      { label: 'Pengurus', href: 'pages/pengurus.html', ready: true }
    ] },
    { label: 'Kegiatan', children: [
      { label: 'Program Kerja', href: 'pages/proker.html', ready: true },
      { label: 'Agenda', href: 'pages/agenda.html', ready: true },
      { label: 'Riwayat', href: 'pages/riwayat.html', ready: true },
      { label: 'Galeri', href: 'pages/galeri.html', ready: true }
    ] },
    { label: 'Berita', href: 'pages/berita.html', ready: true },
    { label: 'Layanan', children: [
      { label: 'Ekstrakurikuler', href: 'pages/ekskul.html', ready: true },
      { label: 'Pendaftaran Lomba', href: 'pages/daftar.html', ready: true },
      { label: 'Kotak Aspirasi', href: 'pages/aspirasi.html', ready: true }
    ] },
    { label: 'Kontak', href: 'pages/kontak.html', ready: true }
  ],

  // Countdown memakai event pertama yang tanggalnya belum lewat (WIB).
  events: [
    { id: 'class-meeting', nama: 'Class Meeting 2026 (contoh)', tanggal: '2026-12-21T08:00:00+07:00', lokasi: 'Lapangan sekolah', kategori: 'Olahraga',
      deskripsi: 'Rangkaian pertandingan antar kelas untuk mempererat kebersamaan setelah ujian semester. Cabang lomba diumumkan oleh panitia.', pj: 'Bidang PSDM' },
    { id: 'aksi-bersih', nama: 'Aksi Bersih Sekolah (contoh)', tanggal: '2026-12-23T07:00:00+07:00', lokasi: 'Lingkungan sekolah', kategori: 'Sosial',
      deskripsi: 'Gotong royong membersihkan kelas, halaman, dan sekitar sekolah bersama seluruh warga sekolah.', pj: 'Bidang Sosial Masyarakat' },
    { id: 'raker', nama: 'Rapat Kerja OSIS (contoh)', tanggal: '2027-01-09T09:00:00+07:00', lokasi: 'Ruang OSIS', kategori: 'Internal',
      deskripsi: 'Penyusunan dan evaluasi program kerja semester berikutnya bersama seluruh bidang.', pj: 'BPH' },
    { id: 'rapat-bulanan', nama: 'Rapat Koordinasi Bulanan (contoh)', tanggal: '2027-01-16T13:00:00+07:00', lokasi: 'Ruang OSIS', kategori: 'Internal', deskripsi: 'Rapat rutin seluruh bidang untuk memantau progres program kerja.', pj: 'BPH' },
    { id: 'bakti-sosial', nama: 'Bakti Sosial (contoh)', tanggal: '2027-01-23T08:00:00+07:00', lokasi: 'Lingkungan sekitar sekolah', kategori: 'Sosial', deskripsi: 'Penyaluran bantuan dan kegiatan peduli sesama bersama masyarakat.', pj: 'Bidang Sosial Masyarakat' },
    { id: 'bazar', nama: 'Bazar Siswa (contoh)', tanggal: '2027-02-06T09:00:00+07:00', lokasi: 'Halaman sekolah', kategori: 'Kewirausahaan', deskripsi: 'Bazar produk kreasi siswa sekaligus pendukung dana kegiatan OSIS.', pj: 'Bidang Kewirausahaan' }
  ],

  // Lomba / pendaftaran (CONTOH). tutup = batas pendaftaran.
  lomba: [
    { id: 'lomba-poster', nama: 'Lomba Desain Poster (contoh)', tingkat: 'Sekolah', tutup: '2027-01-15T23:59:00+07:00', hadiah: 'Piagam dan hadiah menarik',
      syarat: ['Peserta siswa aktif SMK Negeri 1 Sintang', 'Individu', 'Karya orisinal bertema Langkah Berdampak'], desc: 'Tuangkan idemu dalam poster bertema Langkah Berdampak.' },
    { id: 'lomba-futsal', nama: 'Turnamen Futsal Antar Kelas (contoh)', tingkat: 'Sekolah', tutup: '2027-01-05T23:59:00+07:00', hadiah: 'Piala dan piagam',
      syarat: ['Satu tim maksimal 10 orang', 'Satu kelas satu tim', 'Mengisi formulir oleh ketua tim'], desc: 'Pertandingan futsal antar kelas untuk semua jurusan.' },
    { id: 'lomba-cerdas', nama: 'Cerdas Cermat Wawasan (contoh)', tingkat: 'Sekolah', tutup: '2026-12-10T23:59:00+07:00', hadiah: 'Piagam',
      syarat: ['Satu regu terdiri dari 3 orang', 'Perwakilan kelas'], desc: 'Adu wawasan umum antar regu. Pendaftaran sudah ditutup.' }
  ],

  // Riwayat kegiatan (CONTOH). foto: jalur gambar atau null.
  riwayat: [
    { id: 'pengenalan-pengurus', nama: 'Pengenalan Pengurus Kabinet Cakrawala Akselerasi', tanggal: '31 Agustus 2026', kategori: 'Internal', foto: 'assets/img/seluruh-pengurus.jpg', desc: 'Perkenalan seluruh pengurus OSIS masa bakti 2026/2027 beserta enam bidangnya melalui media sosial OSIS.' },
    { id: 'mpls-2026', nama: 'Dokumentasi MPLS 2026 (contoh)', tanggal: 'Juli 2026', kategori: 'Internal', foto: 'assets/img/bidang/kominfo.jpg', desc: 'Pendampingan OSIS pada Masa Pengenalan Lingkungan Sekolah untuk siswa baru.' },
    { id: 'open-recruitment', nama: 'Open Recruitment Pengurus (contoh)', tanggal: 'Agustus 2026', kategori: 'Internal', foto: 'assets/img/bidang/psdm.jpg', desc: 'Seleksi calon pengurus OSIS yang diumumkan lewat media sosial.' },
    { id: 'hari-anak', nama: 'Hari Anak Nasional (contoh)', tanggal: '23 Juli 2026', kategori: 'Sosial', foto: 'assets/img/bidang/sosma.jpg', desc: 'Kegiatan berbagi dan bermain bersama anak-anak di sekitar sekolah.' }
  ],

  // Program kerja (rancangan awal, sesuaikan dengan proker resmi).
  proker: [
    { bidang: "bph", nama: "Rapat Koordinasi Bulanan", waktu: "Setiap bulan", desc: "Evaluasi dan sinkronisasi program seluruh bidang.", langkah: ["Rapat rutin tiap bulan", "Laporan singkat tiap bidang", "Menyusun tindak lanjut"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "bph", nama: "Evaluasi Kinerja Semester", waktu: "Akhir semester", desc: "Menilai capaian program kerja dan menyusun perbaikan.", langkah: ["Pengumpulan laporan bidang", "Rapat evaluasi", "Rekomendasi perbaikan"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "psdm", nama: "Latihan Dasar Kepemimpinan", waktu: "Semester 1", desc: "Pembinaan kepemimpinan dan kedisiplinan pengurus.", langkah: ["Pembukaan dan materi", "Simulasi organisasi", "Refleksi dan penutupan"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "psdm", nama: "Mentoring dan Pelatihan Organisasi", waktu: "Sepanjang tahun", desc: "Pendampingan anggota untuk berani belajar dan mengambil peran.", langkah: ["Pembagian kelompok mentoring", "Pertemuan berkala", "Penilaian perkembangan"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "kominfo", nama: "Publikasi dan Dokumentasi Kegiatan", waktu: "Sepanjang tahun", desc: "Konten Instagram, TikTok, dan YouTube untuk setiap kegiatan OSIS.", langkah: ["Rencana konten bulanan", "Liputan tiap kegiatan", "Unggah ke Instagram, TikTok, YouTube"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "kominfo", nama: "Pengelolaan Website OSIS", waktu: "Sepanjang tahun", desc: "Memperbarui agenda, berita, dan galeri website.", langkah: ["Memperbarui agenda dan berita", "Mengunggah foto kegiatan", "Memeriksa tautan dan tampilan"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "kesekretariatan", nama: "Pengarsipan Surat dan Notulen", waktu: "Sepanjang tahun", desc: "Administrasi dan arsip OSIS yang tertata rapi.", langkah: ["Mencatat surat masuk dan keluar", "Membuat notulen rapat", "Menyimpan arsip digital"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "kesekretariatan", nama: "Inventaris Perlengkapan OSIS", waktu: "Semester 2", desc: "Pendataan barang dan perlengkapan ruang OSIS.", langkah: ["Mendata barang", "Memberi label dan lokasi", "Laporan kondisi barang"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "kwu", nama: "Bazar Siswa", waktu: "Semester 2", desc: "Wadah usaha siswa sekaligus pendukung dana kegiatan.", langkah: ["Pendataan peserta", "Pemilihan produk dan lokasi", "Pelaksanaan dan laporan keuangan"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "kwu", nama: "Penjualan Merchandise OSIS", waktu: "Semester 1", desc: "Produk kreasi siswa bernilai guna dan bernilai jual.", langkah: ["Desain produk", "Pre-order", "Produksi dan distribusi"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "sosma", nama: "Bakti Sosial", waktu: "Semester 1", desc: "Kegiatan peduli sesama bersama masyarakat sekitar.", langkah: ["Survei lokasi", "Penggalangan donasi", "Penyaluran bantuan"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" },
    { bidang: "sosma", nama: "Aksi Bersih Lingkungan", waktu: "Setiap bulan", desc: "Gotong royong menjaga kebersihan sekolah dan sekitarnya.", langkah: ["Pembagian area kelas", "Kerja bakti bersama", "Pengecekan hasil kebersihan"], sasaran: "Seluruh warga SMKN 1 Sintang", status: "Rencana" }
  ],

  // Ekstrakurikuler (CONTOH, sesuaikan dengan daftar resmi sekolah).
  ekskul: [
    { nama: "Pramuka", kategori: "Kepramukaan", desc: "Melatih kemandirian, kepemimpinan, dan kerja sama tim.", jadwal: "Sabtu sore" },
    { nama: "PMR", kategori: "Sosial", desc: "Palang Merah Remaja: pertolongan pertama dan kepedulian kemanusiaan.", jadwal: "Jumat sore" },
    { nama: "Paskibra", kategori: "Kedisiplinan", desc: "Pelatihan baris-berbaris dan petugas upacara bendera.", jadwal: "Selasa sore" },
    { nama: "Futsal", kategori: "Olahraga", desc: "Latihan rutin dan persiapan turnamen antar sekolah.", jadwal: "Rabu sore" },
    { nama: "Basket", kategori: "Olahraga", desc: "Latihan teknik dan pertandingan persahabatan.", jadwal: "Kamis sore" },
    { nama: "Musik dan Band", kategori: "Seni", desc: "Wadah bermusik dan tampil di acara sekolah.", jadwal: "Jumat sore" },
    { nama: "Fotografi dan Videografi", kategori: "Teknologi dan Kreatif", desc: "Belajar foto, video, dan editing untuk dokumentasi sekolah.", jadwal: "Sabtu pagi" },
    { nama: "Rohis", kategori: "Keagamaan", desc: "Kajian, pembinaan karakter, dan kegiatan keagamaan.", jadwal: "Jumat siang" }
  ],

  // Berita (CONTOH). foto: jalur gambar atau null.
  berita: [
    { judul: "Kenali Kabinet Cakrawala Akselerasi", tanggal: "31 Agustus 2026", kategori: "Pengumuman", ringkas: "OSIS SMK Negeri 1 Sintang memperkenalkan Kabinet Cakrawala Akselerasi masa bakti 2026/2027 dengan tagar #LangkahBerdampak.", isi: "Kabinet Cakrawala Akselerasi memiliki makna sebagai semangat untuk membuka pandangan yang lebih luas sekaligus mempercepat langkah menuju kemajuan. Kabinet ini berkomitmen menjadikan OSIS ruang yang aktif, kreatif, inovatif, disiplin, dan bertanggung jawab. Pengenalan pengurus per bidang dapat dilihat di halaman Pengurus. (Berita contoh, ganti dengan tulisan resmi.)", foto: null },
    { judul: "Open Recruitment Pengurus OSIS Dibuka", tanggal: "2026", kategori: "Informasi", ringkas: "Pendaftaran calon pengurus OSIS diumumkan melalui media sosial resmi OSIS.", isi: "Siswa yang ingin ikut bergerak bersama OSIS dapat memantau pengumuman di Instagram @osissmkn1sintang. Detail syarat dan jadwal akan diumumkan oleh pengurus. (Berita contoh, ganti dengan tulisan resmi.)", foto: null }
  ],

  // Alamat peta (tautan pencarian Google Maps).
  peta: 'https://www.google.com/maps/search/?api=1&query=SMK+Negeri+1+Sintang',

  // jumlah = total orang di bidang (orang pertama = jabatan[0]).
  // deskripsi: diambil dari caption resmi Instagram OSIS (31 Agustus 2026).
  bidang: [
    { id: 'bph', tab: 'BPH', nama: 'Badan Pengurus Harian', jumlah: 4, foto: 'assets/img/bidang/bph.jpg',
      jabatan: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Bendahara'],
      deskripsi: "Penggerak utama organisasi yang mengarahkan dan mengoordinasikan seluruh bidang, terdiri dari Ketua, Wakil Ketua, Sekretaris, dan Bendahara." },
    { id: 'psdm', tab: 'Pengembangan SDM', nama: 'Bidang Pengembangan Sumber Daya Manusia', jumlah: 5, foto: 'assets/img/bidang/psdm.jpg',
      jabatan: ['Koordinator'],
      deskripsi: "Wadah mengembangkan potensi, keterampilan, kepemimpinan, kedisiplinan, dan karakter siswa melalui kegiatan pengembangan diri." },
    { id: 'kominfo', tab: 'Komunikasi & Informasi', nama: 'Bidang Komunikasi dan Informasi', jumlah: 7, foto: 'assets/img/bidang/kominfo.jpg',
      jabatan: ['Koordinator'],
      deskripsi: "Jembatan informasi antara OSIS dan seluruh civitas sekolah lewat publikasi, dokumentasi, dan pengelolaan media komunikasi OSIS." },
    { id: 'kesekretariatan', tab: 'Kesekretariatan', nama: 'Bidang Kesekretariatan', jumlah: 4, foto: 'assets/img/bidang/kesekretariatan.jpg',
      jabatan: ['Koordinator'],
      deskripsi: "Mengelola administrasi, surat-menyurat, dan dokumentasi agar setiap program OSIS berjalan tertib dan terarah." },
    { id: 'kwu', tab: 'Kewirausahaan', nama: 'Bidang Kewirausahaan', jumlah: 4, foto: 'assets/img/bidang/kwu.jpg',
      jabatan: ['Koordinator'],
      deskripsi: "Menumbuhkan jiwa kreatif, mandiri, dan inovatif siswa lewat kegiatan kewirausahaan yang menciptakan peluang dan karya bernilai." },
    { id: 'sosma', tab: 'Sosial Masyarakat', nama: 'Bidang Sosial Masyarakat', jumlah: 6, foto: 'assets/img/bidang/sosma.jpg',
      jabatan: ['Koordinator'],
      deskripsi: "Menumbuhkan kepedulian sosial, empati, dan gotong royong lewat kegiatan kemasyarakatan yang berdampak bagi sesama." }
  ]
};

(function (O) {
  // anggota contoh. Ganti dengan data asli: { nama, jabatan, kelas, foto }
  O.bidang.forEach(function (b) {
    b.anggota = Array.from({ length: b.jumlah }, function (_, i) {
      return { nama: 'Nama Anggota ' + (i + 1), jabatan: b.jabatan[i] || 'Anggota', kelas: 'Kelas / Jurusan', foto: null };
    });
  });
  // Data pengurus asli (nama, jabatan, kelas, foto) dari poster resmi Instagram OSIS.
  var ASLI = {
    "bph": [
      {
        "nama": "Ramadan Rizki Pratama",
        "jabatan": "Ketua",
        "kelas": "XI DPIB B",
        "foto": "assets/img/anggota/bph-ramadan-rizki-pratama.jpg"
      },
      {
        "nama": "Venezia Evelindsey",
        "jabatan": "Wakil Ketua",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/bph-venezia-evelindsey.jpg"
      },
      {
        "nama": "Vira Putri Apriani",
        "jabatan": "Sekretaris",
        "kelas": "XI PSPT",
        "foto": "assets/img/anggota/bph-vira-putri-apriani.jpg"
      },
      {
        "nama": "Mirna Herlen",
        "jabatan": "Bendahara",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/bph-mirna-herlen.jpg"
      }
    ],
    "psdm": [
      {
        "nama": "Altruis Christa Agata",
        "jabatan": "Kepala Bidang",
        "kelas": "XI TAV",
        "foto": "assets/img/anggota/psdm-altruis-christa-agata.jpg"
      },
      {
        "nama": "Ainir Rahimma",
        "jabatan": "Staf",
        "kelas": "XI DPIB B",
        "foto": "assets/img/anggota/psdm-ainir-rahimma.jpg"
      },
      {
        "nama": "Murti",
        "jabatan": "Staf",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/psdm-murti.jpg"
      },
      {
        "nama": "Nofia Zahira",
        "jabatan": "Staf",
        "kelas": "XI DPIB A",
        "foto": "assets/img/anggota/psdm-nofia-zahira.jpg"
      },
      {
        "nama": "Desi Permata Sari",
        "jabatan": "Staf",
        "kelas": "XI DPIB A",
        "foto": "assets/img/anggota/psdm-desi-permata-sari.jpg"
      }
    ],
    "kominfo": [
      {
        "nama": "Firman",
        "jabatan": "Kepala Bidang",
        "kelas": "XI DKV A",
        "foto": "assets/img/anggota/kominfo-firman.jpg"
      },
      {
        "nama": "Aurin Emmanuela Lexvia Kirana",
        "jabatan": "Staf",
        "kelas": "XI TAV",
        "foto": "assets/img/anggota/kominfo-aurin-emmanuela-lexvia-kirana.jpg"
      },
      {
        "nama": "Dea Yuni",
        "jabatan": "Staf",
        "kelas": "XI DPIB B",
        "foto": "assets/img/anggota/kominfo-dea-yuni.jpg"
      },
      {
        "nama": "Dendi",
        "jabatan": "Staf",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/kominfo-dendi.jpg"
      },
      {
        "nama": "Opick Tri Okta Saputra",
        "jabatan": "Staf",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/kominfo-opick-tri-okta-saputra.jpg"
      },
      {
        "nama": "Selvya Maya Anjani",
        "jabatan": "Staf",
        "kelas": "XI TITL A",
        "foto": "assets/img/anggota/kominfo-selvya-maya-anjani.jpg"
      },
      {
        "nama": "Reva Lina Dwi Rahayu",
        "jabatan": "Staf",
        "kelas": "XI TITL C",
        "foto": "assets/img/anggota/kominfo-reva-lina-dwi-rahayu.jpg"
      }
    ],
    "kesekretariatan": [
      {
        "nama": "Risma Safitri Yanti",
        "jabatan": "Kepala Bidang",
        "kelas": "XI PSPT",
        "foto": "assets/img/anggota/kesekretariatan-risma-safitri-yanti.jpg"
      },
      {
        "nama": "Veronika Doria Santi",
        "jabatan": "Staf",
        "kelas": "XI DKV A",
        "foto": "assets/img/anggota/kesekretariatan-veronika-doria-santi.jpg"
      },
      {
        "nama": "Ayu Margareta",
        "jabatan": "Staf",
        "kelas": "XI DPIB B",
        "foto": "assets/img/anggota/kesekretariatan-ayu-margareta.jpg"
      },
      {
        "nama": "Fransiska Meldiani",
        "jabatan": "Staf",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/kesekretariatan-fransiska-meldiani.jpg"
      }
    ],
    "kwu": [
      {
        "nama": "Alylla Zahara Olivia",
        "jabatan": "Kepala Bidang",
        "kelas": "XI DPIB B",
        "foto": "assets/img/anggota/kwu-alylla-zahara-olivia.jpg"
      },
      {
        "nama": "Rafa Satria",
        "jabatan": "Staf",
        "kelas": "XI TAV",
        "foto": "assets/img/anggota/kwu-rafa-satria.jpg"
      },
      {
        "nama": "Riska Reyana Cristy",
        "jabatan": "Staf",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/kwu-riska-reyana-cristy.jpg"
      },
      {
        "nama": "Anggi",
        "jabatan": "Staf",
        "kelas": "XI TITL B",
        "foto": "assets/img/anggota/kwu-anggi.jpg"
      }
    ],
    "sosma": [
      {
        "nama": "Arnika Setya Wati",
        "jabatan": "Kepala Bidang",
        "kelas": "XI DPIB C",
        "foto": "assets/img/anggota/sosma-arnika-setya-wati.jpg"
      },
      {
        "nama": "Melin",
        "jabatan": "Staf",
        "kelas": "XI TAV",
        "foto": "assets/img/anggota/sosma-melin.jpg"
      },
      {
        "nama": "Alasya Febiana",
        "jabatan": "Staf",
        "kelas": "XI DKV A",
        "foto": "assets/img/anggota/sosma-alasya-febiana.jpg"
      },
      {
        "nama": "Della Eka Saputri",
        "jabatan": "Staf",
        "kelas": "XI DKV A",
        "foto": "assets/img/anggota/sosma-della-eka-saputri.jpg"
      },
      {
        "nama": "Alvisa Septia Rahmadani",
        "jabatan": "Staf",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/sosma-alvisa-septia-rahmadani.jpg"
      },
      {
        "nama": "Audry Shara Vhova",
        "jabatan": "Staf",
        "kelas": "XI DKV B",
        "foto": "assets/img/anggota/sosma-audry-shara-vhova.jpg"
      }
    ]
  };
  O.bidang.forEach(function (b) { if (ASLI[b.id]) { b.anggota = ASLI[b.id]; b.jumlah = b.anggota.length; } });
  // koleksi foto untuk lightbox (klik foto, geser kanan/kiri)
  O.koleksi = { kabinet: [{ src: O.kabinet.foto, label: 'Kabinet ' + O.kabinet.nama, title: 'Seluruh Pengurus ' + O.masaBakti, desc: O.kabinet.makna }] };
  O.bidang.forEach(function (b) {
    if (b.foto) { b.fi = O.koleksi.kabinet.length; O.koleksi.kabinet.push({ src: b.foto, label: 'Foto tim', title: b.nama, desc: b.deskripsi }); }
    else b.fi = -1;
  });

  // ===== v8: data contoh tambahan (ganti dengan data asli) =====
  O.telepon = '081242393442'; O.teleponTampil = '0812-4239-3442';
  O.jam = 'Senin - Jumat, jam sekolah';
  O.petaEmbed = 'https://maps.google.com/maps?q=SMK+Negeri+1+Sintang&output=embed';
  O.petaArah = 'https://www.google.com/maps/dir/?api=1&destination=SMK+Negeri+1+Sintang';
  O.video = { id: 'Dcs-LC8TgBS', url: 'https://www.instagram.com/p/Dcs-LC8TgBS/', judul: 'Video terbaru OSIS' };
  var BG = 'assets/img/bidang/', KB = 'assets/img/seluruh-pengurus.jpg';
  O.riwayat = [
    { id: 'pengenalan-pengurus', nama: 'Pengenalan Pengurus Kabinet Cakrawala Akselerasi', tanggal: '31 Agustus 2026', kategori: 'Internal', foto: KB, desc: 'Perkenalan seluruh pengurus OSIS masa bakti 2026/2027 beserta enam bidangnya.' },
    { id: 'mpls-2026', nama: 'Pendampingan MPLS 2026 (contoh)', tanggal: 'Juli 2026', kategori: 'Internal', foto: BG + 'kominfo.jpg', desc: 'OSIS mendampingi siswa baru pada Masa Pengenalan Lingkungan Sekolah.' },
    { id: 'open-recruitment', nama: 'Open Recruitment Pengurus (contoh)', tanggal: 'Agustus 2026', kategori: 'Internal', foto: BG + 'psdm.jpg', desc: 'Seleksi calon pengurus OSIS yang diumumkan lewat media sosial.' },
    { id: 'hari-anak', nama: 'Hari Anak Nasional (contoh)', tanggal: '23 Juli 2026', kategori: 'Sosial', foto: BG + 'sosma.jpg', desc: 'Kegiatan berbagi dan bermain bersama anak-anak di sekitar sekolah.' },
    { id: 'lomba-17', nama: 'Lomba 17 Agustus (contoh)', tanggal: '17 Agustus 2026', kategori: 'Lomba', foto: BG + 'bph.jpg', desc: 'Rangkaian lomba tradisional antar kelas dalam rangka HUT RI.' },
    { id: 'bazar-kwu', nama: 'Bazar Kewirausahaan (contoh)', tanggal: 'September 2026', kategori: 'Lomba', foto: BG + 'kwu.jpg', desc: 'Siswa menjual produk kreasi sendiri untuk melatih jiwa wirausaha.' }
  ];
  O.ekskul = [
    { nama: 'Pramuka', kategori: 'Kepramukaan', desc: 'Melatih kemandirian, kepemimpinan, dan kerja sama tim melalui kegiatan kepramukaan.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Sabtu', jam: '14.00 - 16.00 WIB', tempat: 'Lapangan sekolah', kegiatan: ['Latihan baris-berbaris', 'Tali-temali dan sandi', 'Perkemahan Sabtu Minggu'] },
    { nama: 'PMR', kategori: 'Sosial', desc: 'Palang Merah Remaja: pertolongan pertama dan kepedulian kemanusiaan.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Jumat', jam: '14.00 - 15.30 WIB', tempat: 'Ruang UKS', kegiatan: ['Praktik P3K', 'Donor darah', 'Simulasi tanggap bencana'] },
    { nama: 'Paskibra', kategori: 'Kedisiplinan', desc: 'Pelatihan baris-berbaris dan petugas upacara bendera.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Selasa', jam: '15.00 - 17.00 WIB', tempat: 'Lapangan upacara', kegiatan: ['Latihan PBB', 'Latihan pengibaran bendera', 'Seleksi petugas upacara'] },
    { nama: 'Futsal', kategori: 'Olahraga', desc: 'Latihan rutin dan persiapan turnamen antar sekolah.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Rabu', jam: '15.00 - 17.00 WIB', tempat: 'Lapangan futsal', kegiatan: ['Latihan teknik dasar', 'Latih tanding', 'Turnamen antar sekolah'] },
    { nama: 'Basket', kategori: 'Olahraga', desc: 'Latihan teknik dan pertandingan persahabatan.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Kamis', jam: '15.00 - 17.00 WIB', tempat: 'Lapangan basket', kegiatan: ['Latihan dribble dan shooting', 'Latih tanding', 'Ikut kompetisi pelajar'] },
    { nama: 'Musik dan Band', kategori: 'Seni', desc: 'Wadah bermusik dan tampil di acara sekolah.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Jumat', jam: '14.00 - 16.00 WIB', tempat: 'Ruang musik', kegiatan: ['Latihan band', 'Penampilan di acara sekolah', 'Lomba musik'] },
    { nama: 'Fotografi dan Videografi', kategori: 'Teknologi dan Kreatif', desc: 'Belajar foto, video, dan editing untuk dokumentasi sekolah.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Sabtu', jam: '09.00 - 11.00 WIB', tempat: 'Lab multimedia', kegiatan: ['Teknik komposisi dan cahaya', 'Editing video', 'Dokumentasi kegiatan sekolah'] },
    { nama: 'Rohis', kategori: 'Keagamaan', desc: 'Kajian, pembinaan karakter, dan kegiatan keagamaan.', pembina: 'Bapak/Ibu Pembina (contoh)', hari: 'Jumat', jam: '11.30 - 13.00 WIB', tempat: 'Musala sekolah', kegiatan: ['Kajian rutin', 'Peringatan hari besar', 'Bakti sosial'] }
  ];
  var LOREM = function (a, b) { return [a, b]; };
  O.berita = [
    { id: 'kabinet-cakrawala-akselerasi', judul: 'OSIS SMKN 1 Sintang Perkenalkan Kabinet Cakrawala Akselerasi', tanggal: '31 Agustus 2026', kategori: 'Pengumuman', penulis: 'Bidang Kominfo', foto: KB,
      ringkas: 'Seluruh pengurus masa bakti 2026/2027 resmi diperkenalkan dengan tagar #LangkahBerdampak.',
      isi: ['SINTANG - OSIS SMK Negeri 1 Sintang resmi memperkenalkan seluruh pengurus Kabinet Cakrawala Akselerasi masa bakti 2026/2027 pada Senin (31/8/2026). Perkenalan dilakukan melalui media sosial resmi OSIS dan disambut antusias oleh warga sekolah.',
        'Kabinet ini terdiri atas enam bidang, yaitu Badan Pengurus Harian (BPH), Pengembangan Sumber Daya Manusia, Komunikasi dan Informasi, Kesekretariatan, Kewirausahaan, serta Sosial Masyarakat. Total ada 30 siswa yang akan bekerja bersama selama satu periode kepengurusan.',
        'Tema "Cakrawala Akselerasi" dipilih sebagai simbol keinginan untuk memperluas wawasan sekaligus mempercepat langkah menuju perubahan yang baik. Seluruh program kerja disusun dengan semangat #LangkahBerdampak agar manfaatnya dirasakan siswa dan lingkungan sekitar.',
        'Ketua OSIS berharap seluruh pengurus dapat bekerja sama dan menjalankan amanah dengan baik. "Semoga kabinet ini bisa memberi dampak nyata bagi sekolah," ujarnya. (Berita contoh)'] },
    { id: 'open-recruitment-pengurus', judul: 'Open Recruitment Pengurus OSIS Dibuka untuk Seluruh Siswa Kelas X', tanggal: '12 Agustus 2026', kategori: 'Informasi', penulis: 'Bidang PSDM', foto: BG + 'psdm.jpg',
      ringkas: 'Calon pengurus dapat mendaftar melalui informasi di media sosial resmi OSIS.',
      isi: ['SINTANG - OSIS SMK Negeri 1 Sintang membuka pendaftaran calon pengurus baru. Seleksi terbuka bagi seluruh siswa yang memenuhi persyaratan dan siap berkomitmen mengikuti kegiatan organisasi.',
        'Tahapan seleksi meliputi pengumpulan berkas, wawancara, dan pengumuman hasil. Informasi lengkap disampaikan melalui akun Instagram OSIS.',
        'Bidang PSDM mengimbau siswa mempersiapkan diri dan tidak ragu mendaftar. "Organisasi adalah tempat belajar bertanggung jawab," kata perwakilan panitia. (Berita contoh)'] },
    { id: 'lomba-hut-ri', judul: 'Keseruan Lomba Antar Kelas Meriahkan HUT RI di SMKN 1 Sintang', tanggal: '17 Agustus 2026', kategori: 'Kegiatan', penulis: 'Bidang Kominfo', foto: BG + 'bph.jpg',
      ringkas: 'Tarik tambang, balap karung, hingga estafet meramaikan halaman sekolah.',
      isi: ['SINTANG - Halaman SMK Negeri 1 Sintang dipenuhi sorak-sorai siswa saat lomba antar kelas digelar dalam rangka memperingati HUT Kemerdekaan RI, Senin (17/8/2026).',
        'Berbagai cabang lomba dipertandingkan, mulai dari tarik tambang, balap karung, hingga estafet. Setiap kelas mengirim perwakilan terbaiknya.',
        'Kegiatan berlangsung tertib dan diakhiri penyerahan piala kepada kelas juara. (Berita contoh)'] },
    { id: 'bakti-sosial-hari-anak', judul: 'OSIS Berbagi Keceriaan di Hari Anak Nasional', tanggal: '23 Juli 2026', kategori: 'Sosial', penulis: 'Bidang Sosial Masyarakat', foto: BG + 'sosma.jpg',
      ringkas: 'Bidang Sosial Masyarakat mengajak anak-anak sekitar sekolah bermain dan belajar bersama.',
      isi: ['SINTANG - Bidang Sosial Masyarakat OSIS SMK Negeri 1 Sintang mengadakan kegiatan berbagi bersama anak-anak di sekitar sekolah dalam rangka Hari Anak Nasional.',
        'Acara diisi permainan, mendongeng, dan pembagian bingkisan sederhana. Anak-anak tampak gembira mengikuti setiap sesi.',
        'Kegiatan ini diharapkan menjadi agenda rutin OSIS sebagai wujud kepedulian terhadap lingkungan. (Berita contoh)'] },
    { id: 'bazar-kewirausahaan', judul: 'Bazar Kewirausahaan: Siswa Jajakan Karya dan Kuliner Buatan Sendiri', tanggal: '5 September 2026', kategori: 'Kegiatan', penulis: 'Bidang Kewirausahaan', foto: BG + 'kwu.jpg',
      ringkas: 'Bazar melatih jiwa wirausaha dan menjadi sumber dana kegiatan OSIS.',
      isi: ['SINTANG - Bidang Kewirausahaan OSIS menggelar bazar yang diikuti puluhan siswa. Berbagai produk dijajakan, dari makanan ringan hingga kerajinan tangan.',
        'Menurut panitia, kegiatan ini melatih keberanian berjualan sekaligus menumbuhkan kreativitas siswa.',
        'Sebagian hasil penjualan dialokasikan untuk mendukung program kerja OSIS. (Berita contoh)'] }
  ];
  O.galeriItems = [
    { src: KB, kategori: 'Pengurus', title: 'Seluruh Pengurus ' + O.masaBakti, desc: O.kabinet.nama },
    { src: BG + 'bph.jpg', kategori: 'Pengurus', title: 'Badan Pengurus Harian', desc: '' },
    { src: BG + 'psdm.jpg', kategori: 'Pengurus', title: 'Bidang PSDM', desc: '' },
    { src: BG + 'kominfo.jpg', kategori: 'Pengurus', title: 'Bidang Kominfo', desc: '' },
    { src: BG + 'kesekretariatan.jpg', kategori: 'Pengurus', title: 'Bidang Kesekretariatan', desc: '' },
    { src: BG + 'kwu.jpg', kategori: 'Kegiatan', title: 'Bidang Kewirausahaan (contoh kegiatan)', desc: '' },
    { src: BG + 'sosma.jpg', kategori: 'Sosial', title: 'Bidang Sosial Masyarakat (contoh kegiatan)', desc: '' },
    { src: KB, kategori: 'Berita', title: 'Perkenalan Kabinet', desc: 'Foto berita contoh' },
    { src: BG + 'bph.jpg', kategori: 'Lomba', title: 'Lomba HUT RI (contoh)', desc: '' }
  ];
})(window.OSIS);
