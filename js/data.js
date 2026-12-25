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
      { label: 'Galeri', href: 'pages/galeri.html', ready: true },
      { label: 'Twibbon', href: 'pages/twibbon.html', ready: true }
    ] },
    { label: 'Berita', href: 'pages/berita.html', ready: true },
    { label: 'Layanan', children: [
      { label: 'Ekstrakurikuler', href: 'pages/ekskul.html', ready: true },
      { label: 'Pendaftaran Lomba', href: 'pages/daftar.html', ready: true },
      { label: 'Kotak Aspirasi', href: 'pages/aspirasi.html', ready: true },
      { label: 'Cetak Nametag', href: 'pages/nametag.html', ready: true },
      { label: 'Cetak Piagam', href: 'pages/piagam.html', ready: true }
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
    {"id": "pendaftaran-osis-2026-2027", "nama": "Pendaftaran Anggota OSIS 2026/2027", "tingkat": "Sekolah", "tutup": "2027-02-28T23:59:00+07:00", "hadiah": "Menjadi bagian dari OSIS SMK Negeri 1 Sintang", "desc": "Isi formulir online, unduh suratnya, minta tanda tangan wali kelas dan orang tua, lalu serahkan ke ruang OSIS.", "syarat": ["Siswa aktif SMK Negeri 1 Sintang", "Mengisi formulir online ini dengan data yang benar", "Mencetak surat rekomendasi wali kelas dan surat izin orang tua (tombol unduh muncul setelah mengirim formulir)", "Surat ditandatangani wali kelas dan orang tua, lalu diserahkan ke ruang OSIS", "Pendaftaran dianggap lengkap setelah formulir online dan berkas fisik diterima pengurus"], "formulir": "assets/berkas/surat-pendaftaran-osis-2026-2027.pdf", "surat": "1", "pertanyaan": [{"id": "baca", "kunci": "baca", "label": "Saya telah membaca dan memahami seluruh ketentuan pendaftaran di atas", "tipe": "pilihan", "wajib": 1, "opsi": ["Ya, saya telah membaca dan memahami seluruh ketentuan."]}, {"id": "nama", "kunci": "nama", "label": "Nama lengkap", "tipe": "teks", "wajib": 1, "hint": "Tulis sesuai data sekolah, tanpa singkatan"}, {"id": "ttl", "kunci": "ttl", "label": "Tempat, tanggal lahir", "tipe": "teks", "wajib": 1, "hint": "Contoh: Sintang, 04 September 2010"}, {"id": "jk", "kunci": "jk", "label": "Jenis kelamin", "tipe": "pilihan", "wajib": 1, "opsi": ["Laki-laki", "Perempuan"]}, {"id": "agama", "kunci": "agama", "label": "Agama", "tipe": "dropdown", "wajib": 1, "opsi": ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"]}, {"id": "alamat", "kunci": "alamat", "label": "Alamat rumah", "tipe": "panjang", "wajib": 1}, {"id": "nis", "kunci": "nis", "label": "NIS (Nomor Induk Siswa)", "tipe": "angka", "wajib": 1}, {"id": "kelas", "kunci": "kelas", "label": "Kelas", "tipe": "teks", "wajib": 1, "hint": "Contoh: X DKV 1"}, {"id": "jurusan", "kunci": "jurusan", "label": "Kompetensi keahlian", "tipe": "dropdown", "wajib": 1, "opsi": ["Desain Komunikasi Visual", "Teknik Komputer dan Jaringan", "Teknik Instalasi Tenaga Listrik", "Teknik Audio Video", "Desain Permodelan Informasi Bangunan", "Teknik Konstruksi Perumahan", "Geomatika", "Teknik Kendaraan Ringan Otomotif", "Teknik Bisnis dan Sepeda Motor", "Teknik Permesinan", "Produksi Siaran Program Televisi"]}, {"id": "motto", "kunci": "motto", "label": "Motto hidup", "tipe": "teks", "wajib": 0}, {"id": "motivasi", "kunci": "motivasi", "label": "Motivasi menjadi anggota OSIS", "tipe": "panjang", "wajib": 1}, {"id": "kontak", "kunci": "kontak", "label": "No. handphone / WhatsApp", "tipe": "telepon", "wajib": 1}, {"id": "sosmed", "kunci": "sosmed", "label": "Apakah kamu memiliki akun media sosial?", "tipe": "pilihan", "wajib": 1, "opsi": ["Ya", "Tidak"]}, {"id": "username", "kunci": "username", "label": "Username media sosial", "tipe": "teks", "wajib": 0, "hint": "Contoh: ig: @namaakun, tt: @namaakun"}, {"id": "bidang1", "kunci": "bidang1", "label": "Bidang pertama yang diminati", "tipe": "dropdown", "wajib": 1, "opsi": ["Bidang Kesekretariatan", "Bidang Sosial Masyarakat", "Bidang Kewirausahaan", "Bidang Pengembangan Sumber Daya Manusia", "Bidang Komunikasi dan Informasi"]}, {"id": "alasan1", "kunci": "alasan1", "label": "Alasan memilih bidang tersebut", "tipe": "panjang", "wajib": 1}, {"id": "bidang2", "kunci": "bidang2", "label": "Bidang kedua yang diminati", "tipe": "dropdown", "wajib": 1, "opsi": ["Bidang Kesekretariatan", "Bidang Sosial Masyarakat", "Bidang Kewirausahaan", "Bidang Pengembangan Sumber Daya Manusia", "Bidang Komunikasi dan Informasi"]}, {"id": "alasan2", "kunci": "alasan2", "label": "Alasan memilih bidang kedua", "tipe": "panjang", "wajib": 1}, {"id": "pengalaman", "kunci": "pengalaman", "label": "Pengalaman berorganisasi", "tipe": "panjang", "wajib": 1, "hint": "Jika belum pernah, tulis \"belum pernah\" dan alasanmu ingin mulai."}, {"id": "organisasi", "kunci": "organisasi", "label": "Organisasi yang sedang diikuti", "tipe": "panjang", "wajib": 1, "hint": "Di sekolah maupun di luar sekolah. Jika tidak ada, tulis \"tidak ada\"."}, {"id": "perokok", "kunci": "perokok", "label": "Apakah kamu perokok / vapers?", "tipe": "pilihan", "wajib": 1, "opsi": ["Tidak", "Ya"]}, {"id": "rokok_sekolah", "kunci": "rokok_sekolah", "label": "Apakah kamu pernah merokok / ngevape di sekolah?", "tipe": "pilihan", "wajib": 1, "opsi": ["Tidak pernah", "Pernah"]}, {"id": "rokok_sekolah_kapan", "kunci": "rokok_sekolah_kapan", "label": "Kapan terakhir kali kamu merokok / ngevape di sekolah?", "tipe": "teks", "wajib": 0, "hint": "Isi \"tidak pernah\" jika tidak pernah."}, {"id": "rokok_luar", "kunci": "rokok_luar", "label": "Apakah kamu merokok / ngevape di lingkungan luar sekolah?", "tipe": "pilihan", "wajib": 1, "opsi": ["Tidak", "Ya"]}, {"id": "rokok_luar_kapan", "kunci": "rokok_luar_kapan", "label": "Kapan terakhir kali kamu merokok / ngevape di luar sekolah?", "tipe": "teks", "wajib": 0, "hint": "Isi \"tidak pernah\" jika tidak pernah."}, {"id": "miras", "kunci": "miras", "label": "Apakah kamu pernah meminum minuman keras?", "tipe": "pilihan", "wajib": 1, "opsi": ["Tidak pernah", "Pernah"]}, {"id": "miras_kapan", "kunci": "miras_kapan", "label": "Kapan terakhir kamu meminum minuman keras?", "tipe": "teks", "wajib": 0, "hint": "Isi \"tidak pernah\" jika tidak pernah."}, {"id": "sanksi", "kunci": "sanksi", "label": "Aku bersedia menjadi anggota OSIS SMK Negeri 1 Sintang, menaati peraturan, menjalankan amanah, bertanggung jawab atas kesalahanku, dan bersedia diberi sanksi berupa:", "tipe": "panjang", "wajib": 1}, {"id": "setuju", "kunci": "setuju", "label": "Aku bersedia menaati segala peraturan OSIS SMK Negeri 1 Sintang demi kebaikan diriku, OSIS, dan SMK Negeri 1 Sintang.", "tipe": "pilihan", "wajib": 1, "opsi": ["Ya"]}]},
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
    {"nama": "Piket dan Perawatan Ruang OSIS", "bidang": "kesekretariatan", "waktu": "Setiap hari sekolah", "sasaran": "Pengurus OSIS", "desc": "Piket harian dengan jadwal tetap dan daftar hadir, mencakup kebersihan ruang, perabotan, tanaman, dan ketertiban.", "langkah": ["Menyusun jadwal piket per pekan", "Piket pagi dan siang dengan daftar hadir", "Rekap kehadiran piket tiap bulan"], "latar": "Ruang OSIS adalah pusat kegiatan pengurus. Piket yang terjadwal dan tercatat menjaga ruang siap pakai sekaligus melatih disiplin dan tanggung jawab.", "tujuan": "Ruang OSIS selalu bersih, rapi, dan nyaman; pengurus disiplin menjalankan tugas; kebersamaan terjaga.", "tempat": "Ruang OSIS SMK Negeri 1 Sintang", "parameter": "Piket terlaksana sesuai jadwal, kehadiran piket tercatat, ruang OSIS terjaga.", "dana": "Rp 0", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Inventaris Digital dan Pengadaan Barang", "bidang": "kesekretariatan", "waktu": "Semester 1 dan 2", "sasaran": "Pengurus OSIS", "desc": "Mendata seluruh barang OSIS dalam daftar digital (nama, jumlah, kondisi, lokasi), mengecek tiap bulan, lalu mengadakan atau memperbaiki barang yang dibutuhkan.", "langkah": ["Mendata barang dan memberi label", "Pengecekan kondisi tiap bulan", "Mengajukan dan membeli barang yang benar-benar dibutuhkan", "Laporan inventaris tiap semester"], "latar": "Aset OSIS perlu tercatat jelas agar tidak hilang atau rusak tanpa diketahui, dan pengadaan barang harus berdasarkan kebutuhan nyata.", "tujuan": "Semua aset OSIS tercatat dan terawat, dan barang tersedia saat dibutuhkan kegiatan.", "tempat": "Ruang OSIS SMK Negeri 1 Sintang", "parameter": "Pengecekan 12 kali selama kepengurusan, daftar inventaris lengkap, laporan jelas.", "dana": "Menyesuaikan kebutuhan", "status": "Rencana", "perluDicek": "1"},
    {"nama": "BERSERI (Bersih Sehat Rapi Indah)", "bidang": "kesekretariatan", "waktu": "Sebulan sekali", "sasaran": "Pengurus OSIS", "desc": "Kerja bakti bulanan membersihkan ruang OSIS dan sekitarnya, serta merapikan arsip dan dokumen.", "langkah": ["Menentukan hari dan pembagian tugas", "Membersihkan ruang dan area sekitar", "Merapikan arsip dan dokumen", "Dokumentasi sebelum dan sesudah"], "latar": "Lingkungan kerja yang bersih dan rapi meningkatkan semangat, fokus, dan produktivitas pengurus.", "tujuan": "Kesekretariatan bersih, rapi, dan teratur sehingga dokumen mudah dicari.", "tempat": "Ruang OSIS dan sekitarnya", "parameter": "Terlaksana 12 kali selama kepengurusan dengan hasil bersih dan rapi.", "dana": "Rp 50.000", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Papan Informasi dan Arsip Surat", "bidang": "kesekretariatan", "waktu": "Setiap akhir pekan dan setelah rapat", "sasaran": "Pengurus OSIS", "desc": "Memperbarui papan informasi internal (jadwal, tugas, timeline) dan mengarsipkan surat serta notulen secara rapi.", "langkah": ["Memperbarui papan informasi tiap akhir pekan atau setelah rapat", "Mencatat surat masuk dan keluar", "Membuat notulen dan menyimpan arsip digital"], "latar": "Informasi yang terlambat menyebabkan miskomunikasi dan tugas terlupa, sedangkan arsip yang tertata memudahkan pertanggungjawaban kegiatan.", "tujuan": "Pengurus cepat mengetahui tugas dan jadwal, dan arsip kegiatan tersimpan lengkap.", "tempat": "Ruang OSIS", "parameter": "Papan diperbarui tiap minggu, surat dan notulen terarsip lengkap.", "dana": "Rp 100.000", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Rapat Bidang Sosial Masyarakat", "bidang": "sosma", "waktu": "Jumat minggu kedua setiap bulan", "sasaran": "Anggota bidang", "desc": "Rapat rutin untuk mengevaluasi dan menyusun rencana kegiatan bidang.", "langkah": ["Menyusun agenda rapat", "Evaluasi program bulan lalu", "Menyusun rencana bulan berikutnya"], "latar": "Koordinasi yang baik diperlukan untuk menyusun dan mengevaluasi program kerja.", "tujuan": "Meningkatkan koordinasi dan sinkronisasi anggota bidang.", "tempat": "Menyesuaikan", "parameter": "Rapat minimal sebulan sekali dengan kehadiran minimal 75% anggota.", "dana": "Rp 0", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Gerakan Peduli Berbagi", "bidang": "sosma", "waktu": "Beberapa bulan sekali atau saat terjadi bencana", "sasaran": "Pihak yang membutuhkan: panti asuhan, korban bencana, rumah ibadah, siswa yang tertimpa musibah", "desc": "Penggalangan dana dari warga sekolah dengan laporan terbuka, lalu disalurkan kepada pihak yang membutuhkan.", "langkah": ["Menentukan sasaran penerima", "Penggalangan dana dan pencatatan", "Penyaluran bantuan", "Laporan terbuka kepada warga sekolah"], "latar": "Banyak masyarakat membutuhkan bantuan sosial, dan warga sekolah ingin berbagi dengan cara yang jelas penggunaannya.", "tujuan": "Menggalang dana warga sekolah untuk membantu pihak yang membutuhkan dengan laporan yang transparan.", "tempat": "Sekolah dan lokasi penerima bantuan", "parameter": "Minimal 2 kali per semester, diikuti 75% anggota bidang, laporan terbit.", "dana": "80% dari dana yang terkumpul", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Pengabdian untuk Panti Asuhan", "bidang": "sosma", "waktu": "Sekali per semester", "sasaran": "Pihak panti asuhan", "desc": "Bakti sosial, kunjungan, dan kelas berbagi ilmu bagi anak-anak panti.", "langkah": ["Survei dan komunikasi dengan panti", "Pengumpulan sembako, pakaian, alat tulis, dan buku", "Kunjungan, hiburan ringan, dan kelas literasi", "Dokumentasi dan evaluasi"], "latar": "Pelajar perlu memiliki kepekaan sosial selain unggul akademik, dan OSIS menjadi pelopor kegiatan sosial.", "tujuan": "Menumbuhkan empati dan gotong royong, serta menjalin hubungan baik dengan masyarakat.", "tempat": "Panti asuhan", "parameter": "Partisipasi warga sekolah dan minimal 70% perwakilan OSIS.", "dana": "Menyesuaikan dana yang terkumpul", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Green School Project", "bidang": "sosma", "waktu": "Sekali per semester", "sasaran": "Lingkungan sekolah dan sekolah lain", "desc": "Penanaman pohon bersama sekolah lain, dimulai dari titik yang pasti di tahun pertama.", "langkah": ["Menentukan titik dan jenis tanaman", "Menggandeng sekolah mitra", "Penanaman bersama", "Pemantauan perawatan tanaman"], "latar": "Kerusakan lingkungan dan berkurangnya ruang hijau mendorong tindakan nyata pelestarian alam di lingkungan sekolah.", "tujuan": "Menumbuhkan kepedulian lingkungan serta membangun kolaborasi dengan OSIS sekolah lain.", "tempat": "Titik pelaksanaan program", "parameter": "Terlaksana di minimal 1 titik dengan kehadiran minimal 80% anggota.", "dana": "Menyesuaikan dana yang terkumpul", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Bakti Sosial Lingkungan Sekolah", "bidang": "sosma", "waktu": "Jumat minggu kedua dan keempat setiap bulan", "sasaran": "Seluruh siswa SMKN 1 Sintang", "desc": "Kerja bakti membersihkan kelas, selokan, halaman, dan rumput sekolah bersama seluruh kelas.", "langkah": ["Pembagian area per kelas", "Kerja bakti bersama", "Pengecekan hasil kebersihan"], "latar": "Kebersihan lingkungan sekolah menjadi tanggung jawab bersama seluruh warga sekolah.", "tujuan": "Meningkatkan kesadaran siswa menjaga lingkungan dan menjaga sekolah tetap bersih.", "tempat": "Lingkungan SMKN 1 Sintang", "parameter": "Terlaksana 2 kali per bulan dan diikuti seluruh anggota bidang.", "dana": "Rp 0", "status": "Rencana", "perluDicek": "1"},
    {"nama": "OSIS Menyapa", "bidang": "sosma", "waktu": "Setiap hari sekolah", "sasaran": "Seluruh siswa dan pengurus OSIS", "desc": "Menyapa siswa tiap pagi di gerbang dengan jadwal bergilir, ditambah kotak aspirasi di website OSIS.", "langkah": ["Menyusun jadwal bergilir", "Menyapa siswa tiap pagi", "Merekap aspirasi dari website"], "latar": "Komunikasi yang hangat antara OSIS dan siswa menciptakan suasana sekolah yang peduli dan terbuka.", "tujuan": "Membangun kedekatan OSIS dengan siswa dan memperkuat komunikasi dua arah.", "tempat": "Lingkungan sekolah", "parameter": "Minimal 50% pengurus yang dijadwalkan hadir bertugas.", "dana": "Rp 0", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Pojok Jualan OSIS", "bidang": "kwu", "waktu": "Setiap ada event sekolah", "sasaran": "Seluruh warga sekolah", "desc": "Stand makanan dan minuman pada event sekolah, dengan pembukuan sederhana untuk kas OSIS.", "langkah": ["Menentukan produk dan modal", "Berjualan di event sekolah", "Pembukuan dan laporan keuntungan"], "latar": "Berjualan melatih siswa tentang perencanaan, produksi, promosi, dan manajemen keuangan.", "tujuan": "Menumbuhkan jiwa wirausaha dan menambah kas kegiatan OSIS.", "tempat": "Sekitar lapangan upacara", "parameter": "Barang terjual habis dan pemasukan stabil.", "dana": "Rp 400.000", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Rapat Bidang Kominfo", "bidang": "kominfo", "waktu": "Minimal 2 kali sebulan", "sasaran": "Anggota bidang", "desc": "Rapat koordinasi, laporan perkembangan, dan evaluasi kerja bidang.", "langkah": ["Menyusun agenda", "Rapat dan notulen", "Tindak lanjut hasil rapat"], "latar": "Koordinasi yang kuat diperlukan agar perencanaan dan evaluasi program berjalan.", "tujuan": "Meningkatkan koordinasi dan menyusun strategi kerja yang terarah.", "tempat": "Menyesuaikan", "parameter": "Rapat minimal 2 kali sebulan, dihadiri 50% ditambah 1 anggota.", "dana": "Rp 0", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Zona Informasi (Mading)", "bidang": "kominfo", "waktu": "Berkala", "sasaran": "Warga sekolah", "desc": "Majalah dinding berkala berisi informasi kegiatan, karya siswa, artikel, dan opini, dengan versi digital di website.", "langkah": ["Menentukan tema tiap edisi", "Mengumpulkan karya siswa", "Memasang mading dan mengunggah versi digital"], "latar": "Informasi penting perlu tersampaikan merata, dan siswa butuh ruang menampilkan karya dan ide.", "tujuan": "Menjadi media informasi serta ruang ekspresi dan literasi siswa.", "tempat": "Area strategis sekolah dan website OSIS", "parameter": "Terbit sesuai jadwal dan ada karya siswa di tiap edisi.", "dana": "Menyesuaikan", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Pengelolaan Media Sosial dan Website OSIS", "bidang": "kominfo", "waktu": "Sepanjang tahun", "sasaran": "Warganet", "desc": "Mengelola Instagram, TikTok, YouTube, e-mail, dan website OSIS dengan kalender konten bulanan.", "langkah": ["Menyusun kalender konten bulanan", "Liputan dan dokumentasi tiap kegiatan", "Mengunggah dan memantau interaksi", "Memperbarui agenda, berita, dan galeri website"], "latar": "Informasi dan dokumentasi kegiatan perlu tersampaikan konsisten agar identitas OSIS terbangun.", "tujuan": "Setiap kegiatan terdokumentasi dan tersampaikan, serta membangun citra positif OSIS.", "tempat": "Media sosial dan website OSIS", "parameter": "Unggahan rutin sesuai kalender dan website selalu diperbarui.", "dana": "Rp 0", "status": "Rencana", "perluDicek": "1"},
    {"nama": "Ngerti Yuk!", "bidang": "kominfo", "waktu": "Sepanjang tahun", "sasaran": "Warganet", "desc": "Konten edukatif di Instagram dan TikTok: video pendek, infografis, tips belajar, motivasi, dan isu remaja.", "langkah": ["Perencanaan ide dan naskah", "Produksi konten", "Publikasi dan evaluasi jangkauan"], "latar": "Media sosial remaja lebih banyak diisi hiburan, sehingga perlu alternatif konten edukatif yang tetap menarik.", "tujuan": "Menyebarkan informasi bermanfaat dan mengembangkan bakat siswa di bidang digital dan komunikasi.", "tempat": "Media sosial OSIS", "parameter": "Konten terbit teratur dan jangkauan meningkat.", "dana": "Rp 0", "status": "Rencana", "perluDicek": "1"}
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
    { judul: 'Video terbaru OSIS', tipe: 'Instagram', url: 'https://www.instagram.com/p/DK81MIFRXyc/', thumb: 'assets/img/video-thumb/ig-DK81MIFRXyc.jpg', ket: 'Cuplikan terbaru dari Instagram resmi OSIS.' },
    { judul: 'Video OSIS', tipe: 'Instagram', url: 'https://www.instagram.com/p/Dcs-LC8TgBS/', ket: 'Cuplikan dari Instagram resmi OSIS.' }
  ];
  var A5 = 'assets/img/arsip/2025-2026/', A4 = 'assets/img/arsip/2024-2025/', A3 = 'assets/img/arsip/2023-2024/', VT = 'assets/img/video-thumb/', V3 = 'assets/video/2023-2024/';
  function p2(n) { return n < 10 ? '0' + n : '' + n; }
  function R(b, x, y, pre) { var o = []; for (var i = x; i <= y; i++) o.push(b + (pre || 'foto-') + p2(i) + '.jpg'); return o; }
  function N(b, list, pre) { return list.map(function (i) { return b + (pre || 'foto-') + p2(i) + '.jpg'; }); }
  function L(b, list) { return list.map(function (n) { return b + n + '.jpg'; }); }
  function orang(j, n, k, f) { return { jabatan: j, nama: n || 'Nama ' + j + ' (contoh)', kelas: k || '', foto: f || '' }; }
  /* struktur pengurus: BPH + bidang (kepala + staf). Nama bertanda (contoh) adalah data contoh, ganti lewat Admin. */
  function susun(bph, bids) {
    var s = [{ id: 'bph', nama: 'Badan Pengurus Harian', foto: bph.foto || '', anggota: [orang('Ketua', bph.ketua[0], bph.ketua[1], bph.ketua[2]), orang('Wakil Ketua', bph.wakil[0], bph.wakil[1], bph.wakil[2]), orang('Sekretaris', bph.sek[0], bph.sek[1], bph.sek[2]), orang('Bendahara', bph.ben[0], bph.ben[1], bph.ben[2])] }];
    bids.forEach(function (b, i) { s.push({ id: 'bidang-' + (i + 1), nama: 'Bidang ' + b[0], foto: b[1] || '', anggota: [orang('Kepala Bidang'), orang('Staf', 'Nama Staf 1 (contoh)'), orang('Staf', 'Nama Staf 2 (contoh)'), orang('Staf', 'Nama Staf 3 (contoh)')] }); });
    return s;
  }
  var BIDANG5 = ['Sosial Masyarakat', 'Kewirausahaan', 'Komunikasi dan Informasi', 'Kesekretariatan', 'Pengembangan Sumber Daya Manusia'];
  var CAP = ['Pencapaian contoh 1: ganti lewat Admin, Kelola konten, Arsip Kabinet.', 'Pencapaian contoh 2: tulis prestasi atau hasil kerja kabinet ini.'];
  O.arsip = [
    { id: 'osis-smeksa-2025-2026', nama: 'OSIS SMEKSA', masa: '2025/2026', slogan: 'Slogan contoh', ketua: 'Tegar Ginong Prahona', wakil: 'Nama Wakil Ketua (contoh)', foto: A5 + 'pengurus-osis-sti.jpg',
      deskripsi: 'Kepengurusan OSIS SMK Negeri 1 Sintang periode 2025/2026 dengan lima bidang: Sosial Masyarakat, Kewirausahaan, Komunikasi dan Informasi, Kesekretariatan, dan Pengembangan SDM. Dokumentasi diambil dari arsip Instagram resmi OSIS',
      pencapaian: CAP.slice(),
      program: [
        { nama: 'MPLS 2025', waktu: 'Juli 2025', ket: 'Masa Pengenalan Lingkungan Sekolah bagi peserta didik baru tahun ajaran 2025/2026, lengkap dengan aturan dan jadwal kegiatan.', album: 'mpls' },
        { nama: 'Pemilu OSIS (3 pasangan calon)', waktu: 'Juni 2026', ket: 'Pemilihan umum online Ketua dan Wakil Ketua OSIS periode 2026/2027 dengan tiga pasangan calon, berlangsung dua hari.', album: 'pemilu-paslon' },
        { nama: 'Open Recruitment OSIS', waktu: '2026', ket: 'Pembukaan pendaftaran calon Ketua dan Wakil Ketua OSIS periode 2026/2027.', album: 'oprec' },
        { nama: 'Pembagian rapor', waktu: 'Akhir semester', ket: 'Dokumentasi pembagian rapor peserta didik kelas X.', album: 'rapor' },
        { nama: 'Daftar ulang siswa baru', waktu: 'Juli 2025', ket: 'Pendampingan daftar ulang peserta didik baru tahun ajaran 2025/2026.', album: 'daftar-ulang' },
        { nama: 'Persiapan ujian berbasis komputer', waktu: 'Akhir semester', ket: 'Persiapan pelaksanaan ujian berbasis komputer di SMK Negeri 1 Sintang. Foto kegiatan bisa ditambahkan lewat Admin.' }
      ],
      struktur: susun({ foto: A5 + 'pengurus-tangga.jpg', ketua: ['Tegar Ginong Prahona', '', A5 + 'ketua.jpg'], wakil: ['', '', A5 + 'wakil-ketua.jpg'], sek: ['', '', A5 + 'sekretaris.jpg'], ben: ['Saila Ina Muraeni', 'X TKJ C', A5 + 'bendahara.jpg'] },
        [[BIDANG5[0], A5 + 'bidang-sosma.jpg'], [BIDANG5[1], A5 + 'bidang-kwu.jpg'], [BIDANG5[2], A5 + 'bidang-kominfo.jpg'], [BIDANG5[3], A5 + 'bidang-krt.jpg'], [BIDANG5[4], A5 + 'bidang-psdm.jpg']]),
      album: [
        { id: 'perkenalan', judul: 'Perkenalan pengurus', ket: 'Foto perkenalan pengurus inti, pembina, dan setiap bidang.', foto: L(A5, ['pengurus-osis-sti', 'pengurus-tangga', 'ketua', 'wakil-ketua', 'sekretaris', 'bendahara', 'pembina-1', 'pembina-2', 'bidang-sosma', 'bidang-kwu', 'bidang-kominfo', 'bidang-krt', 'bidang-psdm']) },
        { id: 'daftar-ulang', judul: 'Daftar ulang siswa baru', tanggal: 'Juli 2025', ket: 'Persyaratan dan dokumentasi daftar ulang tahun ajaran 2025/2026.', foto: R(A5, 1, 4, 'galeri-').concat(R(A5, 19, 25, 'galeri-')) },
        { id: 'rapor', judul: 'Pembagian rapor kelas X', ket: 'Dokumentasi pembagian rapor.', foto: R(A5, 5, 9, 'galeri-') },
        { id: 'mpls', judul: 'MPLS 2025', tanggal: 'Juli 2025', ket: 'Masa Pengenalan Lingkungan Sekolah beserta aturan MPLS.', foto: R(A5, 10, 18, 'galeri-') },
        { id: 'oprec', judul: 'Open Recruitment OSIS', ket: 'Pendaftaran calon Ketua dan Wakil Ketua OSIS 2026/2027.', foto: R(A5, 26, 28, 'galeri-') },
        { id: 'pemilu-paslon', judul: 'Pemilu OSIS: pasangan calon', ket: 'Visi dan misi tiga pasangan calon Ketua dan Wakil Ketua OSIS 2026/2027.', foto: R(A5, 30, 48, 'galeri-') },
        { id: 'pemilu', judul: 'Pemilu OSIS: pelaksanaan dan hasil', tanggal: '8 dan 9 Juni 2026', ket: 'Jadwal, hari pemilihan, dan pengumuman hasil pemilu online.', foto: [A5 + 'galeri-29.jpg', A5 + 'galeri-49.jpg'].concat(R(A5, 50, 65, 'galeri-')) },
        { id: 'aula', judul: 'Kegiatan di aula sekolah', ket: 'Dokumentasi kegiatan bersama peserta didik di aula.', foto: L(A5, ['kegiatan-1', 'kegiatan-2', 'kegiatan-3', 'kegiatan-4', 'kegiatan-5']) },
        { id: 'pkl', judul: 'Pembekalan PKL', ket: 'Pembekalan Praktik Kerja Lapangan oleh Kepala SMKN 1 Sintang.', foto: [A5 + 'kegiatan-6.jpg'] },
        { id: 'lingkungan', judul: 'Hari Lingkungan Hidup Sedunia', ket: 'Dokumentasi peringatan Hari Lingkungan Hidup Sedunia.', foto: [A5 + 'kegiatan-7.jpg'] }
      ],
      video: [
        { judul: 'Video OSIS SMEKSA 1', tipe: 'Instagram', url: 'https://www.instagram.com/p/DMDdNtATcp-/', thumb: VT + 'ig-DMDdNtATcp-.jpg' },
        { judul: 'Video OSIS SMEKSA 2', tipe: 'Instagram', url: 'https://www.instagram.com/p/DYvknQGTlyX/', thumb: VT + 'ig-DYvknQGTlyX.jpg' }
      ], tautan: 'https://www.instagram.com/osissmkn1sintang/' },
    { id: 'osis-transformasi-2024-2025', nama: 'OSIS Transformasi', masa: '2024/2025', slogan: 'Transformasi', ketua: 'Nama Ketua (contoh)', wakil: 'Nama Wakil Ketua (contoh)', foto: A4 + 'foto-02.jpg',
      deskripsi: 'Kepengurusan OSIS SMK Negeri 1 Sintang periode 2024/2025 bertema Transformasi, dengan bidang Kewirausahaan, Sosial Masyarakat, Pengembangan SDM, Komunikasi dan Informasi, serta Kesekretariatan.',
      pencapaian: CAP.slice(),
      program: [
        { nama: 'Pemilihan Ketua dan Wakil Ketua OSIS', waktu: '10 dan 11 April 2025', ket: 'Pemilihan umum Ketua dan Wakil Ketua OSIS periode 2025/2026 dengan dua pasangan calon.', album: 'pemilihan' },
        { nama: 'Fashion show Hari Kartini', waktu: 'April 2025', ket: 'Peragaan busana daerah dalam rangka Hari Kartini, lengkap dengan pengumuman juara.', album: 'kartini' },
        { nama: 'Open Recruitment pengurus', waktu: '2024', ket: 'Pembukaan pendaftaran anggota OSIS: informasi, pendaftaran, dan tahap wawancara.', album: 'oprec', },
        { nama: 'Penutup kabinet: The Final Chapter', waktu: '2025', ket: 'Penutupan masa bakti OSIS Transformasi dan serah terima ke pengurus berikutnya.', album: 'penutup' }
      ],
      struktur: susun({ foto: A4 + 'foto-02.jpg', ketua: ['', '', A4 + 'foto-07.jpg'], wakil: ['', '', A4 + 'foto-05.jpg'], sek: ['', '', A4 + 'foto-03.jpg'], ben: ['', '', A4 + 'foto-04.jpg'] },
        [[BIDANG5[0], A4 + 'foto-09.jpg'], [BIDANG5[1], A4 + 'foto-08.jpg'], [BIDANG5[2], A4 + 'foto-11.jpg'], [BIDANG5[3], A4 + 'foto-12.jpg'], [BIDANG5[4], A4 + 'foto-10.jpg']]),
      album: [
        { id: 'perkenalan', judul: 'Perkenalan pengurus', ket: 'Foto perkenalan OSIS Transformasi: pengurus inti, pembina, dan setiap bidang.', foto: R(A4, 1, 12) },
        { id: 'kartini', judul: 'Fashion show Hari Kartini', ket: 'Galeri foto peragaan busana dan juara.', foto: R(A4, 13, 37) },
        { id: 'pemilihan', judul: 'Pemilihan Ketua dan Wakil Ketua OSIS', tanggal: '10 dan 11 April 2025', ket: 'Pengumuman, pemungutan suara, dan hasil.', foto: R(A4, 38, 47) },
        { id: 'struktur-2526', judul: 'Struktur pengurus 2025/2026', ket: 'Pengumuman daftar nama pengurus OSIS periode berikutnya.', foto: [A4 + 'foto-48.jpg'] },
        { id: 'penutup', judul: 'The Final Chapter', ket: 'Penutupan kabinet dan foto bersama.', foto: [A4 + 'penutup-panorama.jpg'] },
        { id: 'oprec', judul: 'Open Recruitment pengurus', ket: 'Informasi dan tahapan pendaftaran anggota OSIS periode 2024/2025.', foto: N(A3, [10, 11, 12, 13, 14], 'foto-') }
      ],
      video: [], tautan: 'https://www.instagram.com/osissmkn1sintang/' },
    { id: 'osis-2023-2024', nama: 'OSIS Periode 2023/2024', masa: '2023/2024', slogan: 'Slogan contoh', ketua: 'Nama Ketua (contoh)', wakil: 'Nama Wakil Ketua (contoh)', foto: A3 + 'foto-01.jpg',
      deskripsi: 'Kepengurusan OSIS SMK Negeri 1 Sintang periode 2023/2024. Dokumentasinya mencakup pelantikan, Classmeeting 2024, kolaborasi RRI x SMK, pembagian rapor, MPLS, Job Fair, Maulid Nabi, peringatan 17 Agustus, dan penerimaan tamu ambalan Pramuka. ',
      pencapaian: CAP.slice(),
      program: [
        { nama: 'Pelantikan pengurus', waktu: '2023', ket: 'Pelantikan pengurus OSIS periode 2023/2024.', album: 'pelantikan' },
        { nama: 'Peringatan 17 Agustus', waktu: 'Agustus 2023', ket: 'Perayaan Hari Kemerdekaan Republik Indonesia di sekolah.', album: '17agustus' },
        { nama: 'Maulid Nabi', waktu: '2023', ket: 'Peringatan Maulid Nabi Muhammad SAW di sekolah.', album: 'maulid' },
        { nama: 'Penerimaan tamu ambalan Pramuka', waktu: '2023', ket: 'Penyambutan tamu ambalan Pramuka di SMK Negeri 1 Sintang.', album: 'ambalan' },
        { nama: 'Job Fair', waktu: '2024', ket: 'Bursa kerja untuk membantu lulusan mengenal peluang kerja.', album: 'jobfair' },
        { nama: 'Classmeeting 2024', waktu: '2024', ket: 'Perlombaan antarkelas, di antaranya turnamen Mobile Legends 5v5 dan bola voli.', album: 'classmeeting' },
        { nama: 'Colab RRI X SMK', waktu: '2023', ket: 'Kolaborasi OSIS dengan RRI.', album: 'rri' },
        { nama: 'MPLS', waktu: 'Juli 2024', ket: 'Masa Pengenalan Lingkungan Sekolah bagi peserta didik baru tahun ajaran 2024/2025.', album: 'mpls' }
      ],
      struktur: susun({ foto: A3 + 'foto-09.jpg', ketua: ['', '', A3 + 'foto-09.jpg'], wakil: ['', '', A3 + 'foto-08.jpg'], sek: ['', '', ''], ben: ['', '', ''] }, BIDANG5.map(function (n, i) { return [n, A3 + ['foto-03.jpg', 'foto-04.jpg', 'foto-07.jpg', 'foto-02.jpg', 'foto-01.jpg'][i]]; })),
      album: [
        { id: 'pengurus', judul: 'Pengurus OSIS 2023/2024', ket: 'Foto pengurus OSIS.', foto: R(A3, 1, 9) },
        { id: 'pelantikan', judul: 'Pelantikan pengurus', ket: 'Cuplikan pelantikan pengurus OSIS.', foto: [A3 + 'vf-01.jpg'], video: [{ judul: 'Cuplikan pelantikan', tipe: 'File', url: V3 + 'v-02.mp4', thumb: V3 + 'v-02.jpg' }] },
        { id: 'classmeeting', judul: 'Classmeeting 2024', ket: 'Dokumentasi Classmeeting SMK Negeri 1 Sintang 2024: turnamen Mobile Legends 5v5 dan bola voli.', foto: N(A3, [20, 21, 22, 23, 24, 25, 26, 27, 28, 29]).concat(N(A3, [8, 9, 10, 11], 'vf-')),
          video: [4, 5, 6, 7].map(function (n, i) { return { judul: 'Cuplikan Classmeeting 2024 (' + (i + 1) + ')', tipe: 'File', url: V3 + 'v-' + p2(n) + '.mp4', thumb: V3 + 'v-' + p2(n) + '.jpg' }; }) },
        { id: 'rri', judul: 'Colab RRI X SMK', ket: 'Kolaborasi OSIS SMK Negeri 1 Sintang dengan RRI.', foto: [], video: [{ judul: 'Colab RRI X SMK', tipe: 'File', url: V3 + 'v-03.mp4', thumb: V3 + 'v-03.jpg' }] },
        { id: 'ramadhan', judul: 'Ucapan Ramadhan', ket: 'Ucapan Ramadhan dari OSIS SMK Negeri 1 Sintang.', foto: [], video: [{ judul: 'Ucapan Ramadhan', tipe: 'File', url: V3 + 'v-12.mp4', thumb: V3 + 'v-12.jpg' }] },
        { id: 'rapor', judul: 'Pembagian rapor dan libur sekolah', ket: 'Informasi dan dokumentasi pembagian rapor.', foto: N(A3, [31, 36, 37, 58, 17, 18]) },
        { id: 'jobfair', judul: 'Job Fair', ket: 'Bursa kerja SMK Negeri 1 Sintang.', foto: N(A3, [32, 33, 34, 35, 38, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71]) },
        { id: 'maulid', judul: 'Maulid Nabi', ket: 'Peringatan Maulid Nabi di sekolah.', foto: N(A3, [39, 40, 41]) },
        { id: '17agustus', judul: 'Peringatan 17 Agustus', ket: 'Perayaan Hari Kemerdekaan Republik Indonesia.', foto: R(A3, 1, 3, '17agustus-') },
        { id: 'ambalan', judul: 'Penerimaan tamu ambalan Pramuka', ket: 'Penyambutan tamu ambalan Pramuka.', foto: N(A3, [45, 46, 47, 48]) },
        { id: 'mpls', judul: 'MPLS', ket: 'Masa Pengenalan Lingkungan Sekolah tahun ajaran 2024/2025.', foto: N(A3, [42, 43, 44, 49, 50, 51, 52, 53, 54, 55, 56, 57, 30]) },
        { id: 'pkl', judul: 'Praktik Kerja Lapangan 2024', ket: 'Pembekalan dan pelaksanaan PKL tahun 2024.', foto: N(A3, [15, 16, 19]) }
      ],
      video: [], tautan: 'https://www.instagram.com/osissmkn1sintang/' }
  ];

  /* isi lengkap program unggulan (bidang, sasaran, status, langkah). Bisa diubah lewat Admin setelah arsip disalin. */
  var PX = {
    'MPLS 2025': ['Kesekretariatan dan PSDM', 'Peserta didik baru 2025/2026', ['Menyiapkan jadwal, aturan, dan perlengkapan MPLS', 'Menyambut dan mendampingi peserta didik baru', 'Memperkenalkan lingkungan, tata tertib, dan organisasi sekolah', 'Dokumentasi dan penutupan MPLS']],
    'Pemilu OSIS (3 pasangan calon)': ['Seluruh pengurus', 'Seluruh peserta didik', ['Membuka pendaftaran dan seleksi calon', 'Penetapan tiga pasangan calon dan masa kampanye', 'Pemungutan suara online selama dua hari', 'Penghitungan suara dan pengumuman pemenang']],
    'Open Recruitment OSIS': ['Kesekretariatan dan PSDM', 'Calon Ketua dan Wakil Ketua OSIS', ['Publikasi pendaftaran', 'Pengumpulan berkas calon', 'Seleksi administrasi dan wawancara', 'Pengumuman peserta lolos']],
    'Pembagian rapor': ['Kesekretariatan', 'Peserta didik dan orang tua', ['Menyiapkan ruang dan alur pembagian', 'Membantu wali kelas dan panitia', 'Dokumentasi kegiatan']],
    'Daftar ulang siswa baru': ['Kesekretariatan', 'Peserta didik baru', ['Menyebarkan jadwal dan daftar berkas', 'Mendampingi alur daftar ulang di aula', 'Membantu pengumpulan berkas']],
    'Persiapan ujian berbasis komputer': ['Kominfo dan KRT', 'Peserta ujian', ['Menyiapkan ruang dan perangkat', 'Membantu pengaturan jadwal dan sesi', 'Pendampingan saat ujian berlangsung']],
    'Pemilihan Ketua dan Wakil Ketua OSIS': ['Seluruh pengurus', 'Seluruh peserta didik', ['Pendaftaran dan seleksi calon', 'Masa kampanye', 'Pemungutan suara 10 dan 11 April 2025', 'Pengumuman hasil']],
    'Fashion show Hari Kartini': ['Sosial Masyarakat dan PSDM', 'Peserta didik SMK Negeri 1 Sintang', ['Menyusun konsep dan pendaftaran peserta', 'Gladi bersih', 'Pelaksanaan fashion show', 'Penilaian dan dokumentasi']],
    'Open Recruitment pengurus': ['Kesekretariatan dan PSDM', 'Calon pengurus OSIS', ['Publikasi pendaftaran', 'Seleksi berkas', 'Wawancara', 'Pengumuman dan pelantikan']],
    'Penutup kabinet: The Final Chapter': ['Seluruh pengurus', 'Pengurus, pembina, dan alumni kabinet', ['Menyusun laporan akhir kepengurusan', 'Acara penutup dan kenang-kenangan', 'Serah terima kepada kabinet berikutnya']],
    'Pelantikan pengurus': ['Seluruh pengurus', 'Pengurus baru OSIS', ['Persiapan upacara pelantikan', 'Pengambilan sumpah dan pemasangan selempang', 'Sambutan pembina dan kepala sekolah', 'Foto bersama']],
    'Peringatan 17 Agustus': ['Sosial Masyarakat dan KRT', 'Seluruh warga sekolah', ['Menyiapkan upacara dan lomba', 'Pelaksanaan upacara bendera', 'Lomba antarkelas', 'Dokumentasi']],
    'Maulid Nabi': ['Sosial Masyarakat', 'Seluruh warga sekolah', ['Menyiapkan acara dan perlengkapan', 'Pembacaan doa dan ceramah', 'Dokumentasi']],
    'Penerimaan tamu ambalan Pramuka': ['Sosial Masyarakat', 'Anggota Pramuka dan tamu ambalan', ['Menyiapkan tempat dan penyambutan', 'Kegiatan bersama', 'Dokumentasi']],
    'Job Fair': ['Kewirausahaan dan Kominfo', 'Calon lulusan dan alumni', ['Menghubungi perusahaan dan mitra', 'Menyiapkan lokasi dan jadwal', 'Pelaksanaan bursa kerja', 'Dokumentasi dan evaluasi']],
    'Classmeeting 2024': ['Seluruh pengurus', 'Seluruh kelas', ['Menyusun cabang lomba dan jadwal', 'Pendaftaran tim antarkelas', 'Pertandingan Mobile Legends 5v5 dan bola voli', 'Penyerahan penghargaan']],
    'Colab RRI X SMK': ['Kominfo', 'Peserta didik dan pendengar RRI', ['Koordinasi dengan RRI', 'Persiapan materi siaran', 'Pelaksanaan kolaborasi', 'Publikasi di media sosial OSIS']],
    'MPLS': ['Kesekretariatan dan PSDM', 'Peserta didik baru 2024/2025', ['Menyiapkan jadwal dan aturan', 'Pendampingan peserta didik baru', 'Pengenalan lingkungan sekolah', 'Penutupan MPLS']]
  };
  O.arsip.forEach(function (k) { (k.program || []).forEach(function (p) { var x = PX[p.nama]; if (!x) return; if (!p.bidang) p.bidang = x[0]; if (!p.sasaran) p.sasaran = x[1]; if (!p.status) p.status = 'Terlaksana'; if (!p.langkah) p.langkah = x[2]; if (p.ket && p.ket.length < 140) p.ket += ' Kegiatan ini dikelola OSIS bersama pembina dan pihak sekolah; dokumentasinya ada pada album terkait.'; }); });
  /* foto kembar dibuang per album */
  var DUP = {"osis-smeksa-2025-2026/pemilu-paslon": ["galeri-47.jpg"], "osis-transformasi-2024-2025/pemilihan": ["foto-47.jpg"], "osis-transformasi-2024-2025/oprec": ["foto-14.jpg"], "osis-2023-2024/pengurus": ["foto-05.jpg", "foto-06.jpg"], "osis-2023-2024/jobfair": ["foto-59.jpg", "foto-61.jpg"], "osis-2023-2024/mpls": ["foto-55.jpg", "foto-56.jpg", "foto-57.jpg"]};
  O.arsip.forEach(function (k) { (k.album || []).forEach(function (a) { var d = DUP[k.id + '/' + a.id]; if (d) a.foto = a.foto.filter(function (f) { return d.indexOf(f.split('/').pop()) < 0; }); }); });

  /* Twibbon dan nametag. Bisa diganti/ditambah lewat Admin (jenis twibbon dan nametag). */
  O.twibbon = [
    { id: 'mpls-2026', judul: 'Masa Pengenalan Lingkungan Sekolah Tahun 2026', deskripsi: 'Pasang bingkai MPLS 2026 SMK Negeri 1 Sintang di fotomu, lalu bagikan ke teman-temanmu. I\u2019m ready for MPLS!',
      bingkai: ['assets/img/twibbon/mpls-2026.png'], preview: 'assets/img/twibbon/mpls-2026-og.jpg', caption: 'Perkenalkan, saya [[Nama Lengkap]] dari Kompetensi Keahlian [[Jurusan yang dipilih]]. Saya siap mengikuti Masa Pengenalan Lingkungan Sekolah (MPLS) SMK Negeri 1 Sintang Tahun Pelajaran 2026/2027.\n\nSaya berharap dapat mengenal lingkungan sekolah dengan lebih baik, bertemu teman-teman baru, belajar banyak hal, serta mengembangkan diri menjadi siswa di SMK Negeri 1 Sintang.\n\nYuk, bersama-sama kita jalani MPLS dengan semangat, rasa ingin tahu, dan kebersamaan!\nSampai ketemu di MPLS, teman-teman!\n\n@osissmkn1sintang\n#mplssmkn1sintang #smkn1sintang #MPLS2026 #StartWithSMEKSA1', hashtag: '', berakhir: '' },
    {"id": "mpls-2025", "berakhir": "2025-07-31", "tipe": "frame", "judul": "Masa Pengenalan Lingkungan Sekolah Tahun 2025", "deskripsi": "Bingkai MPLS 2025 SMK Negeri 1 Sintang. Pasang di fotomu, lalu bagikan.", "bingkai": ["assets/img/twibbon/mpls-2025.png"], "preview": "assets/img/twibbon/mpls-2025-og.jpg", "hashtag": "", "caption": "Hai semuanya! 👋\nPerkenalkan, saya [[Nama Lengkap]] dari jurusan [[Jurusan|Desain Komunikasi Visual, Teknik Komputer dan Jaringan, Teknik Instalasi Tenaga Listrik, Teknik Audio Video, Desain Permodelan Informasi Bangunan, Teknik Konstruksi Perumahan, Geomatika, Teknik Kendaraan Ringan Otomotif, Teknik Bisnis dan Sepeda Motor, Teknik Permesinan, Produksi Siaran Program Televisi]] sebagai bagian dari SMKN 1 Sintang lewat kegiatan MPLS 2025! 🎓✨\n\nSaya siap mengenal lebih dalam tentang sekolah baru, teman-teman baru, dan pastinya pengalaman seru selama Masa Pengenalan Lingkungan Sekolah tahun ajaran 2025/2026 ini.\n\nYuk, bersama-sama kita jalani MPLS dengan semangat, rasa ingin tahu, dan kebersamaan!\nSampai ketemu di MPLS, teman-teman! 🚀\n\n@osismpk_smeksa1\n#MPLSSmeksa2025\n#SMKBISASMKHEBAT"},
    {"id": "mpls-2024", "berakhir": "2024-07-31", "tipe": "frame", "judul": "Masa Pengenalan Lingkungan Sekolah Tahun 2024", "deskripsi": "Bingkai I’m Ready for MPLS 2024 SMK Negeri 1 Sintang.", "bingkai": ["assets/img/twibbon/mpls-2024.png"], "preview": "assets/img/twibbon/mpls-2024-og.jpg", "hashtag": "", "caption": "Halo semuanya, saya [[Nama Lengkap]] dari jurusan [[Jurusan|Desain Komunikasi Visual, Teknik Komputer dan Jaringan, Teknik Instalasi Tenaga Listrik, Teknik Audio Video, Desain Permodelan Informasi Bangunan, Teknik Konstruksi Perumahan, Geomatika, Teknik Kendaraan Ringan Otomotif, Teknik Bisnis dan Sepeda Motor, Teknik Permesinan, Produksi Siaran Program Televisi]] sebagai bagian dari peserta Masa Pengenalan Lingkungan Sekolah 2024\n\nSaya siap untuk berpartisipasi dan berinteraksi dengan kalian semua di MPLS 2024 SMK Negeri 1 Sintang Tahun ajaran 2024/2025\n\nSampai jumpa di MPLS teman-teman semua! Ayo bersama-sama mengikuti MPLS 2024 dengan berani dan penuh semangat!\n\n@osismpk_smeksa1\n#MPLSSmeksa2024\n#SMKBISASMKHEBAT\n\n#Twibbonize @Twibbonize"},
    {"id": "hut-ri-2023", "berakhir": "2023-08-31", "tipe": "frame", "judul": "HUT Republik Indonesia 17 Agustus 2023", "deskripsi": "Bingkai HUT RI ke-78 dari OSIS SMK Negeri 1 Sintang. Dirgahayu Indonesia!", "bingkai": ["assets/img/twibbon/hut-ri-2023.png"], "preview": "assets/img/twibbon/hut-ri-2023-og.jpg", "hashtag": "", "caption": "Dirgahayu Republik Indonesia ke-78! 🇮🇩🔥\n\nSaya [[Nama Lengkap]] dari jurusan [[Jurusan|Desain Komunikasi Visual, Teknik Komputer dan Jaringan, Teknik Instalasi Tenaga Listrik, Teknik Audio Video, Desain Permodelan Informasi Bangunan, Teknik Konstruksi Perumahan, Geomatika, Teknik Kendaraan Ringan Otomotif, Teknik Bisnis dan Sepeda Motor, Teknik Permesinan, Produksi Siaran Program Televisi]] ikut memeriahkan HUT RI 17 Agustus 2023 bersama keluarga besar SMK Negeri 1 Sintang.\n\nMerdeka itu bukan hanya perayaan, tapi semangat untuk terus belajar, berkarya, dan membanggakan bangsa. Ayo, pasang twibbonmu dan rayakan bersama!\n\n@osismpk_smeksa1\n#HUTRI78\n#DirgahayuIndonesia\n#SMKBISASMKHEBAT"}
  ];
  O.nametag = [
    { id: 'peserta-mpls-2026', judul: 'Nametag Peserta MPLS 2026', template: 'assets/img/nametag/mpls-2026.png', lebar: 1063, tinggi: 650,
      kolom: [
        { id: 'nama', label: 'Nama', hint: 'Nama lengkap', x: 96, y: 286, w: 873, h: 78, ukuran: 46, warna: '#1a1a1a', rata: 'kiri', tebal: 600 },
        { id: 'jurusan', label: 'Jurusan', hint: 'Pilih jurusan', tipe: 'pilihan', lain: true, opsi: ["Desain Komunikasi Visual", "Teknik Komputer dan Jaringan", "Teknik Instalasi Tenaga Listrik", "Teknik Audio Video", "Desain Permodelan Informasi Bangunan", "Teknik Konstruksi Perumahan", "Geomatika", "Teknik Kendaraan Ringan Otomotif", "Teknik Bisnis dan Sepeda Motor", "Teknik Permesinan", "Produksi Siaran Program Televisi"], x: 96, y: 439, w: 873, h: 78, ukuran: 46, warna: '#1a1a1a', rata: 'kiri', tebal: 600 }
      ] },
    {"id": "peserta-mpls-2025", "judul": "Nametag Peserta MPLS 2025", "template": "assets/img/nametag/peserta-mpls-2025.jpg", "lebar": 1600, "tinggi": 978, "kolom": [{"id": "nama", "label": "Nama Lengkap", "hint": "Nama lengkap", "x": 165, "y": 433, "w": 1270, "h": 99, "ukuran": 62, "warna": "#1a1a1a", "rata": "tengah", "tebal": 700}, {"id": "jurusan", "label": "Kompetensi Keahlian/Jurusan", "hint": "Pilih jurusan", "x": 165, "y": 709, "w": 1270, "h": 104, "ukuran": 56, "warna": "#1a1a1a", "rata": "tengah", "tebal": 700, "tipe": "pilihan", "lain": true, "opsi": ["Desain Komunikasi Visual", "Teknik Komputer dan Jaringan", "Teknik Instalasi Tenaga Listrik", "Teknik Audio Video", "Desain Permodelan Informasi Bangunan", "Teknik Konstruksi Perumahan", "Geomatika", "Teknik Kendaraan Ringan Otomotif", "Teknik Bisnis dan Sepeda Motor", "Teknik Permesinan", "Produksi Siaran Program Televisi"]}]},
    {"id": "panitia-mpls-2025", "judul": "Nametag Panitia MPLS 2025", "template": "assets/img/nametag/panitia-mpls-2025.jpg", "lebar": 1122, "tinggi": 1476, "kolom": [{"id": "nama", "label": "Nama", "hint": "Nama lengkap", "x": 130, "y": 837, "w": 856, "h": 103, "ukuran": 52, "warna": "#1a1a1a", "rata": "tengah", "tebal": 700}, {"id": "jabatan", "label": "Jabatan", "hint": "Pilih jabatan", "x": 130, "y": 1122, "w": 856, "h": 105, "ukuran": 52, "warna": "#1a1a1a", "rata": "tengah", "tebal": 700, "tipe": "pilihan", "lain": true, "opsi": ["Ketua Pelaksana", "Wakil Ketua Pelaksana", "Sekretaris", "Bendahara", "Seksi Acara", "Seksi Konsumsi", "Seksi Perlengkapan", "Seksi Dokumentasi", "Seksi Keamanan", "Anggota Panitia"]}]},
    {"id": "peserta-mpls-2024", "judul": "Nametag Peserta MPLS 2024", "template": "assets/img/nametag/mpls-2024.jpg", "lebar": 1063, "tinggi": 650, "kolom": [{"id": "nama", "label": "Nama Lengkap", "hint": "Nama lengkap", "x": 80, "y": 214, "w": 820, "h": 70, "ukuran": 44, "warna": "#1a1a1a", "rata": "kiri", "tebal": 600}, {"id": "jurusan", "label": "Kompetensi Keahlian/Jurusan", "hint": "Pilih jurusan", "x": 80, "y": 372, "w": 575, "h": 44, "ukuran": 32, "warna": "#1a1a1a", "rata": "kiri", "tebal": 600, "tipe": "pilihan", "lain": true, "opsi": ["Desain Komunikasi Visual", "Teknik Komputer dan Jaringan", "Teknik Instalasi Tenaga Listrik", "Teknik Audio Video", "Desain Permodelan Informasi Bangunan", "Teknik Konstruksi Perumahan", "Geomatika", "Teknik Kendaraan Ringan Otomotif", "Teknik Bisnis dan Sepeda Motor", "Teknik Permesinan", "Produksi Siaran Program Televisi"]}]}
  ];
  O.piagam = [
    {"id": "mpls-2024", "judul": "Piagam Penghargaan MPLS 2024", "template": "assets/img/piagam/mpls-2024.jpg", "lebar": 2480, "tinggi": 1753, "kolom": [{"id": "nama", "label": "Nama penerima", "hint": "Nama lengkap penerima", "x": 144, "y": 700, "w": 1363, "h": 130, "ukuran": 92, "warna": "#123b52", "rata": "tengah", "tebal": 700}]}
  ];
  O._asli = { twibbon: O.twibbon, nametag: O.nametag, piagam: O.piagam, events: O.events, berita: O.berita, riwayat: O.riwayat, galeriItems: O.galeriItems, ekskul: O.ekskul, proker: O.proker, lomba: O.lomba, pengaturan: [dasarPengaturan()], bidang: dasarBidang(), pengurus: dasarPengurus(), videos: O.videos, arsip: O.arsip };
  O.JENIS = { agenda: 'events', berita: 'berita', riwayat: 'riwayat', galeri: 'galeriItems', ekskul: 'ekskul', proker: 'proker', lomba: 'lomba', pengaturan: 'pengaturan', bidang: 'bidang', pengurus: 'pengurus', video: 'videos', arsip: 'arsip', twibbon: 'twibbon', nametag: 'nametag', piagam: 'piagam' };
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
      var arsipAwal = O.arsip; ['agenda', 'berita', 'riwayat', 'galeri', 'ekskul', 'proker', 'lomba', 'video', 'arsip', 'twibbon', 'nametag', 'piagam'].forEach(function (j) { if (g[j]) O[O.JENIS[j]] = g[j]; });
      if (g.arsip) { g.arsip = g.arsip.map(function (x) { var st = arsipAwal.filter(function (a) { return a.id === x.id; })[0]; if (!st || x.struktur || x.album || x.program) return x; var m = Object.assign({}, st); Object.keys(x).forEach(function (k) { if (['unggulan', 'inti', 'galeri', 'video'].indexOf(k) < 0 && x[k] !== '' && x[k] != null) m[k] = x[k]; }); return m; }); var ids = g.arsip.map(function (x) { return x.id; }); O.arsip = g.arsip.concat(arsipAwal.filter(function (x) { return ids.indexOf(x.id) < 0; })); }
      var kos = (g.pengaturan && g.pengaturan[0] && g.pengaturan[0].kosong) || [];
      kos.forEach(function (j) { if (!g[j] && O.JENIS[j]) O[O.JENIS[j]] = []; });
      terapkan(g);
    }).catch(function () {}) : Promise.resolve();
  O.siap = function (fn) { var t = new Promise(function (r) { setTimeout(r, 2500); }); return Promise.race([tarik, t]).then(function () { if (O._refresh) O._refresh(); fn(); }); };
})(window.OSIS);
