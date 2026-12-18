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
      deskripsi: 'Penyusunan dan evaluasi program kerja semester berikutnya bersama seluruh bidang.', pj: 'BPH' }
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
    { nama: 'Dokumentasi MPLS 2026', tanggal: 'Juli 2026', kategori: 'Internal', foto: null },
    { nama: 'Open Recruitment Pengurus', tanggal: '2026', kategori: 'Internal', foto: null },
    { nama: 'Hari Anak Nasional', tanggal: '23 Juli 2026', kategori: 'Sosial', foto: null }
  ],

  // Program kerja (rancangan awal, sesuaikan dengan proker resmi).
  proker: [
    { bidang: "bph", nama: "Rapat Koordinasi Bulanan", waktu: "Setiap bulan", desc: "Evaluasi dan sinkronisasi program seluruh bidang." },
    { bidang: "bph", nama: "Evaluasi Kinerja Semester", waktu: "Akhir semester", desc: "Menilai capaian program kerja dan menyusun perbaikan." },
    { bidang: "psdm", nama: "Latihan Dasar Kepemimpinan", waktu: "Semester 1", desc: "Pembinaan kepemimpinan dan kedisiplinan pengurus." },
    { bidang: "psdm", nama: "Mentoring dan Pelatihan Organisasi", waktu: "Sepanjang tahun", desc: "Pendampingan anggota untuk berani belajar dan mengambil peran." },
    { bidang: "kominfo", nama: "Publikasi dan Dokumentasi Kegiatan", waktu: "Sepanjang tahun", desc: "Konten Instagram, TikTok, dan YouTube untuk setiap kegiatan OSIS." },
    { bidang: "kominfo", nama: "Pengelolaan Website OSIS", waktu: "Sepanjang tahun", desc: "Memperbarui agenda, berita, dan galeri website." },
    { bidang: "kesekretariatan", nama: "Pengarsipan Surat dan Notulen", waktu: "Sepanjang tahun", desc: "Administrasi dan arsip OSIS yang tertata rapi." },
    { bidang: "kesekretariatan", nama: "Inventaris Perlengkapan OSIS", waktu: "Semester 2", desc: "Pendataan barang dan perlengkapan ruang OSIS." },
    { bidang: "kwu", nama: "Bazar Siswa", waktu: "Semester 2", desc: "Wadah usaha siswa sekaligus pendukung dana kegiatan." },
    { bidang: "kwu", nama: "Penjualan Merchandise OSIS", waktu: "Semester 1", desc: "Produk kreasi siswa bernilai guna dan bernilai jual." },
    { bidang: "sosma", nama: "Bakti Sosial", waktu: "Semester 1", desc: "Kegiatan peduli sesama bersama masyarakat sekitar." },
    { bidang: "sosma", nama: "Aksi Bersih Lingkungan", waktu: "Setiap bulan", desc: "Gotong royong menjaga kebersihan sekolah dan sekitarnya." }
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
  // contoh satu orang dengan foto (izin sudah ada). Tambah foto lain dengan pola yang sama.
  O.bidang[0].anggota[0] = { nama: 'Ramadan Rizki Pratama', jabatan: 'Ketua', kelas: 'XI DPIB B', foto: 'assets/img/anggota/ketua-osis.jpg' };
  // koleksi foto untuk lightbox (klik foto, geser kanan/kiri)
  O.koleksi = { kabinet: [{ src: O.kabinet.foto, label: 'Kabinet ' + O.kabinet.nama, title: 'Seluruh Pengurus ' + O.masaBakti, desc: O.kabinet.makna }] };
  O.bidang.forEach(function (b) {
    if (b.foto) { b.fi = O.koleksi.kabinet.length; O.koleksi.kabinet.push({ src: b.foto, label: 'Foto tim', title: b.nama, desc: b.deskripsi }); }
    else b.fi = -1;
  });
})(window.OSIS);
