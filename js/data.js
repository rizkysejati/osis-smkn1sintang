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
      { label: 'Pengurus', href: 'pages/pengurus.html', ready: true },
      { label: 'Arsip Kabinet', href: 'pages/arsip.html', ready: true }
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
  O._koleksi = function () {
    O.koleksi = { kabinet: [{ src: O.kabinet.foto, label: 'Kabinet ' + O.kabinet.nama, title: 'Seluruh Pengurus ' + O.masaBakti, desc: O.kabinet.makna }] };
    O.bidang.forEach(function (b) {
      if (b.foto) { b.fi = O.koleksi.kabinet.length; O.koleksi.kabinet.push({ src: b.foto, label: 'Foto tim', title: b.nama, desc: b.deskripsi }); }
      else b.fi = -1;
    });
  };
  O._koleksi();

  // ===== v8: data contoh tambahan (ganti dengan data asli) =====
  O.supabase = { url: 'https://pwujkopkwbzpsbwswzdv.supabase.co', key: 'sb_publishable_CFDNmt8BkjnNuVV4vHoejg_QMUP7d3h' }; // kunci publik, aman dipasang di web
  O.hero = { j1: 'Bersama OSIS,', j2: 'Berkarya, Berani,', j3: 'dan Berprestasi', lead: 'Wadah siswa SMK Negeri 1 Sintang untuk berkreasi, berorganisasi, dan menyuarakan aspirasi.' };
  O.telepon = '081242393442'; O.teleponTampil = '0812-4239-3442';
  O.jam = 'Senin - Jumat, jam sekolah';
  O.petaEmbed = 'https://maps.google.com/maps?q=SMK+Negeri+1+Sintang&output=embed';
  O.petaArah = 'https://www.google.com/maps/dir/?api=1&destination=SMK+Negeri+1+Sintang';
  O.video = { id: 'Dcs-LC8TgBS', url: 'https://www.instagram.com/p/Dcs-LC8TgBS/', judul: 'Video terbaru OSIS' };
  var K = 'assets/img/kegiatan/', BG = 'assets/img/bidang/', KB = 'assets/img/seluruh-pengurus.jpg';
  O.riwayat = [
    { id: 'pengenalan-pengurus', nama: 'Pengenalan Pengurus Kabinet Cakrawala Akselerasi', tanggal: '31 Agustus 2026', kategori: 'Internal', foto: KB, fotos: [KB], desc: 'Perkenalan seluruh pengurus OSIS masa bakti 2026/2027 beserta enam bidangnya.' },
    { id: 'mpls-2026', nama: 'Dokumentasi MPLS Day 1', tanggal: 'Juli 2026', kategori: 'Internal', foto: K + 'mpls-1.jpg', fotos: [1,2,3,4,5,6,7].map(function (n) { return K + 'mpls-' + n + '.jpg'; }), desc: 'Hari pertama Masa Pengenalan Lingkungan Sekolah bagi siswa baru SMK Negeri 1 Sintang tahun pelajaran 2026/2027.' },
    { id: 'open-recruitment', nama: 'Open Recruitment Pengurus OSIS', tanggal: 'Agustus 2026', kategori: 'Internal', foto: K + 'rekrut-1.jpg', fotos: [1,2,3,4,5].map(function (n) { return K + 'rekrut-' + n + '.jpg'; }), desc: 'Pendaftaran calon pengurus OSIS periode 2026/2027 untuk lima bidang.' },
    { id: 'hari-anak', nama: 'Selamat Hari Anak Nasional', tanggal: '23 Juli 2026', kategori: 'Sosial', foto: K + 'hari-anak.jpg', fotos: [K + 'hari-anak.jpg'], desc: 'Ucapan Hari Anak Nasional dari OSIS SMK Negeri 1 Sintang.' },
    { id: 'futsal-pumas', nama: 'Pumas FC Juara 1 Open Turnamen Futsal', tanggal: '2026', kategori: 'Lomba', foto: K + 'futsal.jpg', fotos: [K + 'futsal.jpg'], desc: 'Tim futsal SMKN 1 Sintang meraih juara 1 tingkat SMA/SMK/MA Kabupaten Sintang.' },
    { id: 'bazar-kwu', nama: 'Bazar Kewirausahaan (contoh)', tanggal: 'September 2026', kategori: 'Sosial', foto: BG + 'kwu.jpg', fotos: [BG + 'kwu.jpg'], desc: 'Siswa menjual produk kreasi sendiri untuk melatih jiwa wirausaha.' }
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
    { id: 'kabinet-cakrawala-akselerasi', judul: 'OSIS SMKN 1 Sintang Perkenalkan Kabinet Cakrawala Akselerasi', tanggal: '31 Agustus 2026', kategori: 'Pengumuman', penulis: 'Bidang Kominfo', foto: KB, galeri: [KB],
      ringkas: 'Seluruh pengurus masa bakti 2026/2027 resmi diperkenalkan dengan tagar #LangkahBerdampak.',
      isi: ['SINTANG - OSIS SMK Negeri 1 Sintang resmi memperkenalkan seluruh pengurus Kabinet Cakrawala Akselerasi masa bakti 2026/2027 pada Senin (31/8/2026). Perkenalan dilakukan melalui media sosial resmi OSIS dan disambut antusias oleh warga sekolah.',
        'Kabinet ini terdiri atas enam bidang, yaitu Badan Pengurus Harian (BPH), Pengembangan Sumber Daya Manusia, Komunikasi dan Informasi, Kesekretariatan, Kewirausahaan, serta Sosial Masyarakat. Total ada 30 siswa yang akan bekerja bersama selama satu periode kepengurusan.',
        'Tema "Cakrawala Akselerasi" dipilih sebagai simbol keinginan untuk memperluas wawasan sekaligus mempercepat langkah menuju perubahan yang baik. Seluruh program kerja disusun dengan semangat #LangkahBerdampak agar manfaatnya dirasakan siswa dan lingkungan sekitar.',
        'Ketua OSIS, Ramadan Rizki Pratama, mengatakan pengenalan pengurus bukan sekadar seremoni. "Kami ingin warga sekolah tahu siapa saja yang bertugas, sehingga siswa tidak ragu menyampaikan aspirasi," ujarnya.',
        'Pembina OSIS berpesan agar kegiatan organisasi tidak mengganggu kewajiban belajar. "Prestasi akademik tetap nomor satu, organisasi adalah tempat melatih kepemimpinan," tuturnya.',
        'Setelah perkenalan, pengurus akan menyusun program kerja dalam rapat kerja. Informasi terbaru dapat dipantau melalui website dan Instagram resmi OSIS. (Catatan: kutipan narasumber masih contoh, ganti dengan hasil wawancara asli.)'] },
    { id: 'open-recruitment-pengurus', judul: 'OSIS SMKN 1 Sintang Buka Open Recruitment Pengurus Periode 2026/2027', tanggal: 'Agustus 2026', kategori: 'Informasi', penulis: 'Bidang PSDM', foto: K + 'rekrut-1.jpg', galeri: [1,2,3,4,5].map(function (n) { return K + 'rekrut-' + n + '.jpg'; }),
      ringkas: 'Lima bidang membuka pendaftaran bagi siswa aktif yang siap bekerja dalam tim dan mengabdi.',
      isi: ['SINTANG - OSIS SMK Negeri 1 Sintang membuka pendaftaran calon pengurus periode 2026/2027. Informasi pendaftaran diumumkan melalui akun Instagram resmi OSIS dalam bentuk poster berseri.',
        'Calon pendaftar dapat memilih lima bidang, yaitu Pengembangan Sumber Daya Manusia, Kesekretariatan, Komunikasi dan Informasi, Kewirausahaan, serta Sosial Masyarakat.',
        'Adapun persyaratannya antara lain bertakwa kepada Tuhan Yang Maha Esa, berstatus siswa aktif SMK Negeri 1 Sintang, sehat jasmani dan rohani, serta bertanggung jawab dan siap bekerja dalam tim. Pendaftar juga harus mampu bekerja di bawah tekanan, memiliki komitmen dan dedikasi tinggi untuk mengabdi, serta peduli terhadap OSIS dan sekolah.',
        'Selain itu, pendaftar wajib menyerahkan berkas pendukung berupa surat rekomendasi dari wali kelas dan surat izin orang tua atau wali. Formulir tersedia melalui tautan pendaftaran yang dicantumkan pada poster, dan format berkas dapat diunduh lewat kode QR.',
        'Ketua Bidang PSDM, Altruis Christa Agata, mengatakan seleksi terbuka bagi semua siswa. "Yang kami cari bukan yang paling pandai, tetapi yang mau belajar dan bertanggung jawab," ujarnya. (Kutipan contoh.)',
        'Siswa yang membutuhkan informasi lebih lanjut dapat menghubungi pengurus OSIS yang tercantum pada poster pendaftaran.'] },
    { id: 'mpls-day-1', judul: 'MPLS Day 1: Siswa Baru SMKN 1 Sintang Ikuti Pengenalan Lingkungan Sekolah', tanggal: 'Juli 2026', kategori: 'Kegiatan', penulis: 'Bidang Kominfo', foto: K + 'mpls-1.jpg', galeri: [1,2,3,4,5,6,7].map(function (n) { return K + 'mpls-' + n + '.jpg'; }),
      ringkas: 'Ratusan siswa baru mengikuti hari pertama MPLS tahun pelajaran 2026/2027.',
      isi: ['SINTANG - Siswa baru SMK Negeri 1 Sintang mengikuti hari pertama Masa Pengenalan Lingkungan Sekolah (MPLS) untuk tahun pelajaran 2026/2027. Kegiatan diawali dengan apel pagi di halaman sekolah.',
        'Para siswa baru berbaris rapi berdasarkan kelompok. Sejumlah guru dan pimpinan sekolah memberikan arahan mengenai tata tertib, budaya sekolah, dan semangat belajar selama tiga tahun ke depan.',
        'Setelah apel, peserta melanjutkan kegiatan di aula untuk mendengarkan pemaparan materi pengenalan sekolah. Seluruh peserta tampak antusias dan menyimak dengan tertib.',
        'Perwakilan guru menyampaikan bahwa MPLS bertujuan membantu siswa beradaptasi. "Kami ingin siswa merasa nyaman dan bangga menjadi bagian dari SMKN 1 Sintang," ujarnya. (Kutipan contoh.)',
        'OSIS turut terlibat dalam pendampingan dan dokumentasi kegiatan. Dokumentasi lengkap dibagikan melalui akun Instagram resmi OSIS.'] },
    { id: 'hari-anak-nasional', judul: 'OSIS SMKN 1 Sintang Ucapkan Selamat Hari Anak Nasional 2026', tanggal: '23 Juli 2026', kategori: 'Sosial', penulis: 'Bidang Sosial Masyarakat', foto: K + 'hari-anak.jpg', galeri: [K + 'hari-anak.jpg'],
      ringkas: 'Peringatan Hari Anak Nasional 23 Juli 2026 disampaikan lewat media sosial OSIS.',
      isi: ['SINTANG - Dalam rangka Hari Anak Nasional yang diperingati setiap 23 Juli, OSIS SMK Negeri 1 Sintang menyampaikan ucapan selamat melalui media sosial resminya.',
        'Unggahan tersebut menampilkan sekelompok siswa berseragam olahraga yang tersenyum bersama, sebagai simbol semangat generasi muda.',
        'Bidang Sosial Masyarakat menyebut momentum ini menjadi pengingat pentingnya kepedulian terhadap anak-anak dan lingkungan sekitar. "Kami berharap ke depan bisa menggelar kegiatan nyata untuk anak-anak di sekitar sekolah," kata salah satu pengurus. (Kutipan contoh.)'] },
    { id: 'pumas-fc-juara', judul: 'Pumas FC SMKN 1 Sintang Juara 1 Open Turnamen Galaticos Futsal Series V', tanggal: '2026', kategori: 'Prestasi', penulis: 'Bidang Kominfo', foto: K + 'futsal.jpg', galeri: [K + 'futsal.jpg'],
      ringkas: 'Tim futsal SMKN 1 Sintang membawa pulang gelar juara 1 tingkat SMA/SMK/MA se-Kabupaten Sintang.',
      isi: ['SINTANG - Tim futsal SMK Negeri 1 Sintang, Pumas FC, berhasil menjadi juara 1 pada Open Turnamen Galaticos Futsal Series V tahun 2026 tingkat SMA/SMK/MA se-Kabupaten Sintang.',
        'Prestasi ini diumumkan OSIS lewat media sosial dengan tagar #SmeksaBerprestasi, lengkap dengan foto tim yang memegang piala kemenangan.',
        'OSIS mengucapkan selamat atas keberhasilan tersebut dan berharap prestasi ini memotivasi siswa lain untuk terus berkarya di bidang olahraga maupun akademik.',
        'Salah satu pemain mengaku bangga bisa mengharumkan nama sekolah. "Ini hasil latihan rutin dan kekompakan tim," ujarnya. (Kutipan contoh.)'] }
  ];
  O.galeriItems = [
    { src: KB, kategori: 'Pengurus', title: 'Seluruh Pengurus ' + O.masaBakti, desc: O.kabinet.nama },
    { src: BG + 'bph.jpg', kategori: 'Pengurus', title: 'Badan Pengurus Harian', desc: '' },
    { src: BG + 'psdm.jpg', kategori: 'Pengurus', title: 'Bidang PSDM', desc: '' },
    { src: BG + 'kominfo.jpg', kategori: 'Pengurus', title: 'Bidang Kominfo', desc: '' },
    { src: BG + 'kesekretariatan.jpg', kategori: 'Pengurus', title: 'Bidang Kesekretariatan', desc: '' },
    { src: BG + 'kwu.jpg', kategori: 'Pengurus', title: 'Bidang Kewirausahaan', desc: '' },
    { src: BG + 'sosma.jpg', kategori: 'Pengurus', title: 'Bidang Sosial Masyarakat', desc: '' }
  ];
  [1,2,3,4,5,6,7].forEach(function (n) { O.galeriItems.push({ src: K + 'mpls-' + n + '.jpg', kategori: 'MPLS', title: 'MPLS Day 1 (' + n + ')', desc: 'Siswa baru tahun pelajaran 2026/2027' }); });
  [1,2,3,4,5].forEach(function (n) { O.galeriItems.push({ src: K + 'rekrut-' + n + '.jpg', kategori: 'Rekrutmen', title: 'Open Recruitment (' + n + ')', desc: 'Pendaftaran pengurus 2026/2027' }); });
  O.galeriItems.push({ src: K + 'hari-anak.jpg', kategori: 'Sosial', title: 'Hari Anak Nasional', desc: '23 Juli 2026' }, { src: K + 'futsal.jpg', kategori: 'Prestasi', title: 'Pumas FC Juara 1 Futsal', desc: 'Galaticos Futsal Series V 2026' });

  // ===== S3: konten dari database (jika ada), cadangan = data di file ini =====
  function dasarPengaturan() {
    var so = O.sosial;
    return { telepon: O.teleponTampil, jam: O.jam, alamat: O.alamat, lokasiPeta: 'SMK Negeri 1 Sintang',
      email: 'osissmkn1sintang@gmail.com', instagram: 'osissmkn1sintang', tiktok: 'osissmkn1sintang', youtube: so.youtube.url, linktree: so.linktree,
      namaKabinet: O.kabinet.nama, masaBakti: O.masaBakti, makna: O.kabinet.makna, komitmen: O.kabinet.komitmen,
      heroJ1: O.hero.j1, heroJ2: O.hero.j2, heroJ3: O.hero.j3, heroLead: O.hero.lead };
  }
  function dasarPengurus() {
    var o = []; O.bidang.forEach(function (b) { b.anggota.forEach(function (a) { o.push({ bidang: b.id, nama: a.nama, jabatan: a.jabatan, kelas: a.kelas, foto: a.foto || '' }); }); }); return o;
  }
  function dasarBidang() { return O.bidang.map(function (b) { return { id: b.id, tab: b.tab, nama: b.nama, deskripsi: b.deskripsi, foto: b.foto || '' }; }); }
  // ===== v13: video (YouTube/Instagram) dan arsip kabinet =====
  O.videos = [
    { judul: 'Live streaming OSIS', tipe: 'YouTube', url: 'https://www.youtube.com/live/AXH4FHKF11I?si=fxQU7AkGaiOD5WWt', ket: 'Siaran langsung kegiatan OSIS SMK Negeri 1 Sintang.' },
    { judul: 'Video terbaru OSIS', tipe: 'Instagram', url: 'https://www.instagram.com/p/DK81MIFRXyc/', ket: 'Cuplikan terbaru dari Instagram resmi OSIS.' },
    { judul: 'Video OSIS', tipe: 'Instagram', url: 'https://www.instagram.com/p/Dcs-LC8TgBS/', ket: 'Cuplikan dari Instagram resmi OSIS.' }
  ];
  var A5 = 'assets/img/arsip/2025-2026/', A4 = 'assets/img/arsip/2024-2025/', A3 = 'assets/img/arsip/2023-2024/';
  O.arsip = [
    { id: 'osis-smeksa-2025-2026', nama: 'OSIS SMEKSA', masa: '2025/2026', slogan: '', ketua: 'Tegar Ginong Prahona', wakil: '', foto: A5 + 'pengurus-osis-sti.jpg',
      deskripsi: 'Kepengurusan OSIS SMK Negeri 1 Sintang periode 2025/2026 Terdiri dari lima bidang: Sosial Masyarakat, Kewirausahaan, Komunikasi dan Informasi, Kesekretariatan, dan Pengembangan SDM. Data ini dari arsip Instagram resmi OSIS, silakan dilengkapi lewat Admin.',
      pencapaian: [], unggulan: ['MPLS 2025', 'Pemilu OSIS (3 pasangan calon)', 'Open Recruitment OSIS', 'Pembagian rapor', 'Persiapan ujian berbasis komputer'], inti: ['Pembina: Anita, S.Pd', 'Ketua: Tegar Ginong Prahona', 'Bendahara: Saila Ina Muraeni'],
      galeri: ['pengurus-tangga', 'bidang-sosma', 'bidang-kwu', 'bidang-kominfo', 'bidang-krt', 'bidang-psdm', 'ketua', 'wakil-ketua', 'sekretaris', 'bendahara', 'pembina-1', 'pembina-2', 'kegiatan-1', 'kegiatan-2', 'kegiatan-3', 'kegiatan-4', 'kegiatan-5', 'kegiatan-6', 'kegiatan-7'].map(function (n) { return A5 + n + '.jpg'; }).concat(['galeri-01','galeri-02','galeri-03','galeri-04','galeri-05','galeri-06','galeri-07','galeri-08','galeri-09','galeri-10','galeri-11','galeri-12','galeri-13','galeri-14','galeri-15','galeri-16','galeri-17','galeri-18','galeri-19','galeri-20','galeri-21','galeri-22','galeri-23','galeri-24','galeri-25','galeri-26','galeri-27','galeri-28','galeri-29','galeri-30','galeri-31','galeri-32','galeri-33','galeri-34','galeri-35','galeri-36','galeri-37','galeri-38','galeri-39','galeri-40','galeri-41','galeri-42','galeri-43','galeri-44','galeri-45','galeri-46','galeri-47','galeri-48','galeri-49','galeri-50','galeri-51','galeri-52','galeri-53','galeri-54','galeri-55','galeri-56','galeri-57','galeri-58','galeri-59','galeri-60','galeri-61','galeri-62','galeri-63','galeri-64','galeri-65'].map(function (n) { return A5 + n + '.jpg'; })),
      video: ['https://www.instagram.com/p/DMDdNtATcp-/', 'https://www.instagram.com/p/DYvknQGTlyX/'], tautan: 'https://www.instagram.com/osissmkn1sintang/' },
    { id: 'osis-transformasi-2024-2025', nama: 'OSIS Transformasi', masa: '2024/2025', slogan: 'Transformasi', ketua: 'Menyusul', wakil: '', foto: A4 + 'foto-01.jpg',
      deskripsi: 'Kepengurusan OSIS SMK Negeri 1 Sintang periode 2024/2025 dengan tema Transformasi. Mencakup bidang Kewirausahaan, Sosial Masyarakat, Komunikasi dan Informasi, Kesekretariatan, dan Pengembangan Sumber Daya Manusia. Foto diambil dari arsip Instagram resmi OSIS; nama pengurus dan pencapaian bisa dilengkapi lewat Admin.',
      pencapaian: [], unggulan: ['Pemilihan Ketua dan Wakil Ketua OSIS (2 pasangan calon)', 'Open Recruitment pengurus baru', 'Galeri foto kegiatan', 'Pelantikan dan serah terima ke pengurus baru'], inti: [],
      galeri: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50', '51', '52', '53'].map(function (n) { return A4 + 'foto-' + n + '.jpg'; }), tautan: 'https://www.instagram.com/osissmkn1sintang/' }
    , { id: 'osis-2023-2024', nama: 'OSIS Periode 2023/2024', masa: '2023/2024', slogan: '', ketua: 'Menyusul', wakil: '', foto: A3 + 'foto-01.jpg',
      deskripsi: 'Kepengurusan OSIS SMK Negeri 1 Sintang periode 2023/2024. Dokumentasi di sini mencakup pembagian rapor, Maulid Nabi, peringatan 17 Agustus, penerimaan tamu ambalan Pramuka, MPLS, Job Fair, Classmeeting 2024, dan pelantikan. Nama pengurus dan pencapaian bisa dilengkapi lewat Admin.',
      pencapaian: [], unggulan: ['MPLS', 'Peringatan 17 Agustus', 'Maulid Nabi', 'Penerimaan tamu ambalan Pramuka', 'Job Fair', 'Classmeeting 2024', 'Pembagian rapor', 'Pelantikan pengurus'], inti: [],
      galeri: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46', '47', '48', '49', '50', '51', '52', '53', '54', '55', '56', '57', '58', '59', '60', '61', '62', '63', '64', '65', '66', '67', '68', '69', '70', '71'].map(function (n) { return A3 + 'foto-' + n + '.jpg'; }),
      video: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'].map(function (n) { return 'assets/video/2023-2024/v-' + n + '.mp4'; }), tautan: 'https://www.instagram.com/osissmkn1sintang/' }
  ];
  O._asli = { events: O.events, berita: O.berita, riwayat: O.riwayat, galeriItems: O.galeriItems, ekskul: O.ekskul, proker: O.proker, lomba: O.lomba, pengaturan: [dasarPengaturan()], bidang: dasarBidang(), pengurus: dasarPengurus(), videos: O.videos, arsip: O.arsip };
  O.JENIS = { agenda: 'events', berita: 'berita', riwayat: 'riwayat', galeri: 'galeriItems', ekskul: 'ekskul', proker: 'proker', lomba: 'lomba', pengaturan: 'pengaturan', bidang: 'bidang', pengurus: 'pengurus', video: 'videos', arsip: 'arsip' };
  function terapkan(g) {
    var p = g.pengaturan && g.pengaturan[0];
    if (p) {
      if (p.telepon) { O.teleponTampil = p.telepon; O.telepon = String(p.telepon).replace(/[^0-9+]/g, ''); }
      if (p.jam) O.jam = p.jam; if (p.alamat) O.alamat = p.alamat;
      if (p.lokasiPeta) { var q = encodeURIComponent(p.lokasiPeta); O.petaEmbed = 'https://maps.google.com/maps?q=' + q + '&output=embed'; O.petaArah = 'https://www.google.com/maps/dir/?api=1&destination=' + q; O.peta = 'https://www.google.com/maps/search/?api=1&query=' + q; }
      if (p.email) O.sosial.email = { url: 'mailto:' + p.email, handle: p.email };
      if (p.instagram) { var ig = p.instagram.replace(/^@/, ''); O.sosial.instagram = { url: 'https://www.instagram.com/' + ig + '/', handle: '@' + ig }; }
      if (p.tiktok) { var tk = p.tiktok.replace(/^@/, ''); O.sosial.tiktok = { url: 'https://www.tiktok.com/@' + tk, handle: '@' + tk }; }
      if (p.youtube) O.sosial.youtube = { url: p.youtube, handle: O.sosial.youtube.handle };
      if (p.linktree) O.sosial.linktree = p.linktree;
      if (p.namaKabinet) O.kabinet.nama = p.namaKabinet; if (p.masaBakti) O.masaBakti = p.masaBakti;
      if (p.makna) O.kabinet.makna = p.makna; if (p.komitmen) O.kabinet.komitmen = p.komitmen;
      O.hero = { j1: p.heroJ1 || O.hero.j1, j2: p.heroJ2 || O.hero.j2, j3: p.heroJ3 || O.hero.j3, lead: p.heroLead || O.hero.lead };
    }
    (g.bidang || []).forEach(function (r) { var b = O.bidang.filter(function (x) { return x.id === r.id; })[0]; if (b) { ['tab', 'nama', 'deskripsi'].forEach(function (k) { if (r[k]) b[k] = r[k]; }); b.foto = r.foto || null; } });
    if (g.pengurus && g.pengurus.length) {
      var per = {}; g.pengurus.forEach(function (r) { (per[r.bidang] = per[r.bidang] || []).push({ nama: r.nama, jabatan: r.jabatan, kelas: r.kelas || '', foto: r.foto || null }); });
      O.bidang.forEach(function (b) { if (per[b.id]) { b.anggota = per[b.id]; b.jumlah = b.anggota.length; } });
    }
    O._koleksi();
  }
  var tarik = (window.fetch && O.supabase) ? fetch(O.supabase.url + '/rest/v1/osis_konten?select=jenis,data&aktif=eq.true&kabinet=is.null&order=jenis,urut', { headers: { apikey: O.supabase.key, Authorization: 'Bearer ' + O.supabase.key } })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (rows) {
      var g = {}; rows.forEach(function (r) { (g[r.jenis] = g[r.jenis] || []).push(r.data); });
      ['agenda', 'berita', 'riwayat', 'galeri', 'ekskul', 'proker', 'lomba', 'video', 'arsip'].forEach(function (j) { if (g[j]) O[O.JENIS[j]] = g[j]; });
      var kos = (g.pengaturan && g.pengaturan[0] && g.pengaturan[0].kosong) || [];
      kos.forEach(function (j) { if (!g[j] && O.JENIS[j]) O[O.JENIS[j]] = []; });
      terapkan(g);
    }).catch(function () {}) : Promise.resolve();
  O.siap = function (fn) { var t = new Promise(function (r) { setTimeout(r, 2500); }); return Promise.race([tarik, t]).then(function () { if (O._refresh) O._refresh(); fn(); }); };
})(window.OSIS);
