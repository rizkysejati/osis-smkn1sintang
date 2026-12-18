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
      { label: 'Tentang & Kabinet', href: 'profil.html', ready: true },
      { label: 'Pengurus', href: 'pengurus.html', ready: true }
    ] },
    { label: 'Kegiatan', children: [
      { label: 'Program Kerja', href: 'proker.html', ready: true },
      { label: 'Agenda', href: 'agenda.html', ready: true },
      { label: 'Riwayat', href: 'riwayat.html', ready: true },
      { label: 'Galeri', href: 'galeri.html', ready: true }
    ] },
    { label: 'Berita', href: 'berita.html', ready: false },
    { label: 'Layanan', children: [
      { label: 'Ekstrakurikuler', href: 'ekskul.html', ready: false },
      { label: 'Pendaftaran Lomba', href: 'daftar.html', ready: false },
      { label: 'Kotak Aspirasi', href: 'aspirasi.html', ready: false }
    ] },
    { label: 'Kontak', href: 'kontak.html', ready: true }
  ],

  // Countdown memakai event pertama yang tanggalnya belum lewat (WIB).
  events: [
    { nama: 'Class Meeting 2026 (contoh)', tanggal: '2026-12-21T08:00:00+07:00', lokasi: 'Lapangan sekolah' },
    { nama: 'Aksi Bersih Sekolah (contoh)', tanggal: '2026-12-23T07:00:00+07:00', lokasi: 'Lingkungan sekolah' },
    { nama: 'Rapat Kerja OSIS (contoh)', tanggal: '2027-01-09T09:00:00+07:00', lokasi: 'Ruang OSIS' }
  ],

  // Riwayat kegiatan (CONTOH). foto: jalur gambar atau null.
  riwayat: [
    { nama: 'Dokumentasi MPLS 2026', tanggal: 'Juli 2026', kategori: 'Internal', foto: null },
    { nama: 'Open Recruitment Pengurus', tanggal: '2026', kategori: 'Internal', foto: null },
    { nama: 'Hari Anak Nasional', tanggal: '23 Juli 2026', kategori: 'Sosial', foto: null }
  ],

  // Program kerja (CONTOH, ganti dengan proker resmi). bidang = id bidang.
  proker: [
    { bidang: 'bph', nama: 'Rapat Koordinasi Bulanan', waktu: 'Setiap bulan', desc: 'Evaluasi dan sinkronisasi program seluruh bidang.' },
    { bidang: 'psdm', nama: 'Pelatihan Kepemimpinan', waktu: 'Semester 1', desc: 'Pembinaan kedisiplinan dan kepemimpinan anggota.' },
    { bidang: 'kominfo', nama: 'Publikasi dan Dokumentasi', waktu: 'Sepanjang tahun', desc: 'Konten media sosial dan dokumentasi tiap kegiatan.' },
    { bidang: 'kesekretariatan', nama: 'Pengarsipan Surat dan Notulen', waktu: 'Sepanjang tahun', desc: 'Administrasi dan arsip OSIS yang tertib.' },
    { bidang: 'kwu', nama: 'Bazar Siswa', waktu: 'Semester 2', desc: 'Wadah usaha siswa sekaligus pendanaan kegiatan.' },
    { bidang: 'sosma', nama: 'Bakti Sosial', waktu: 'Semester 1', desc: 'Kegiatan peduli sesama bersama masyarakat sekitar.' }
  ],

  // Alamat peta (tautan pencarian Google Maps).
  peta: 'https://www.google.com/maps/search/?api=1&query=SMK+Negeri+1+Sintang',

  // jumlah = total orang di bidang (orang pertama = jabatan[0]).
  // deskripsi: PSDM dari caption Instagram OSIS; yang lain (CONTOH) sesuaikan dengan caption resmi.
  bidang: [
    { id: 'bph', tab: 'BPH', nama: 'Badan Pengurus Harian', jumlah: 4, foto: 'assets/img/bidang/bph.jpg',
      jabatan: ['Ketua', 'Wakil Ketua', 'Sekretaris', 'Bendahara'],
      deskripsi: 'Badan Pengurus Harian memimpin dan mengoordinasikan seluruh bidang, memastikan program kerja berjalan terarah, serta menjadi penghubung OSIS dengan pihak sekolah.' },
    { id: 'psdm', tab: 'Pengembangan SDM', nama: 'Bidang Pengembangan Sumber Daya Manusia', jumlah: 5, foto: 'assets/img/bidang/psdm.jpg',
      jabatan: ['Koordinator'],
      deskripsi: 'OSIS adalah ruang untuk belajar, berkembang, dan menjadi versi terbaik dari diri sendiri. Bidang ini hadir sebagai wadah untuk mengembangkan potensi, keterampilan, kepemimpinan, kedisiplinan, dan karakter siswa.' },
    { id: 'kominfo', tab: 'Komunikasi & Informasi', nama: 'Bidang Komunikasi dan Informasi', jumlah: 7, foto: 'assets/img/bidang/kominfo.jpg',
      jabatan: ['Koordinator'],
      deskripsi: 'Mengelola dokumentasi, publikasi, dan media sosial OSIS agar setiap kegiatan tersampaikan dengan baik kepada seluruh warga sekolah.' },
    { id: 'kesekretariatan', tab: 'Kesekretariatan', nama: 'Bidang Kesekretariatan', jumlah: 4, foto: 'assets/img/bidang/kesekretariatan.jpg',
      jabatan: ['Koordinator'],
      deskripsi: 'Mengurus administrasi, persuratan, arsip, dan notulensi supaya organisasi berjalan tertib dan semua kegiatan terdokumentasi.' },
    { id: 'kwu', tab: 'Kewirausahaan', nama: 'Bidang Kewirausahaan', jumlah: 4, foto: 'assets/img/bidang/kwu.jpg',
      jabatan: ['Koordinator'],
      deskripsi: 'Melatih jiwa usaha siswa dan mendukung pendanaan kegiatan OSIS melalui kegiatan kewirausahaan yang kreatif.' },
    { id: 'sosma', tab: 'Sosial Masyarakat', nama: 'Bidang Sosial Masyarakat', jumlah: 6, foto: 'assets/img/bidang/sosma.jpg',
      jabatan: ['Koordinator'],
      deskripsi: 'Menumbuhkan kepedulian terhadap sesama dan lingkungan lewat kegiatan sosial, bakti, dan kerja sama dengan masyarakat sekitar sekolah.' }
  ]
};

(function (O) {
  // anggota contoh. Ganti dengan data asli: { nama, jabatan, kelas, foto }
  O.bidang.forEach(function (b) {
    b.anggota = Array.from({ length: b.jumlah }, function (_, i) {
      return { nama: 'Nama Anggota ' + (i + 1), jabatan: b.jabatan[i] || 'Anggota', kelas: 'Kelas / Jurusan', foto: null };
    });
  });
  // koleksi foto untuk lightbox (klik foto, geser kanan/kiri)
  O.koleksi = { kabinet: [{ src: O.kabinet.foto, label: 'Kabinet ' + O.kabinet.nama, title: 'Seluruh Pengurus ' + O.masaBakti, desc: O.kabinet.makna }] };
  O.bidang.forEach(function (b) {
    if (b.foto) { b.fi = O.koleksi.kabinet.length; O.koleksi.kabinet.push({ src: b.foto, label: 'Foto tim', title: b.nama, desc: b.deskripsi }); }
    else b.fi = -1;
  });
})(window.OSIS);
