# Panduan Admin OSIS

## Masuk
1. Buka website, klik **Admin** (alamat `/pages/admin.html`).
2. Masuk dengan email + password (klik ikon mata untuk melihat sandi) atau **Login dengan Google**.
3. Lupa sandi? Klik **Lupa sandi?**, isi email, lalu buka tautan di email untuk membuat sandi baru. Lupa akun? Klik **Lupa akun?** dan hubungi pembina/ketua.

## Kotak masuk
- Tab **Aspirasi**, **Pendaftaran**, **Pesan**. Angka kuning = data baru.
- Ubah **status** dan isi **catatan internal** di tiap kartu. **Ekspor CSV** untuk Excel/Sheets. **Hapus** bersifat permanen.

## Kelola konten (tanpa mengubah kode)
1. Pilih mode **Kelola konten**, lalu tab: Agenda, Berita, Riwayat, Galeri, Ekskul, Proker, Lomba.
2. Pertama kali: klik **Isi dari data awal** di tiap tab agar isi bawaan bisa diedit.
3. **+ Tambah** untuk data baru; **Ubah**, **Sembunyikan/Tampilkan**, **Hapus**, dan tombol ▲▼ untuk urutan.
4. Foto: pilih file, otomatis diperkecil dan diunggah. Foto tidak dipotong di website.
5. Perubahan langsung tampil di website (muat ulang halaman).

Belum bisa lewat admin: deskripsi bidang/foto pengurus, nomor telepon/jam/peta, teks hero. Itu masih di `js/data.js`.

Selesai? Klik **Keluar**. Data siswa bersifat pribadi; jangan dibagikan di luar pengurus.

## Masuk (v10)
- Ikon mata di kolom password = lihat/sembunyikan sandi.
- **Lupa sandi?** isi email, lalu buka tautan di email untuk membuat sandi baru langsung di website.
- **Lupa akun?** hubungi pembina/ketua OSIS untuk menambah email admin.
- **Masuk dengan Google** (jika sudah diaktifkan di Supabase).

## Kelola konten
1. Masuk, pilih mode **Kelola konten**, lalu pilih tab (Agenda, Berita, Riwayat, Galeri, Ekskul, Proker, Lomba).
2. Pertama kali: klik **Isi dari data awal** agar isi website sekarang bisa diubah.
3. **+ Tambah** untuk konten baru, **Ubah** untuk mengedit, **Sembunyikan** untuk menyembunyikan tanpa hapus, ▲▼ untuk urutan.
4. Foto diunggah langsung dari form (otomatis dikecilkan). Perubahan langsung tampil di website.

## Fitur v11
- **Dropdown**: pilih dari daftar, atau "Lainnya (isi sendiri)". Isian manual yang pernah dipakai muncul lagi di daftar.
- **Tanggal**: klik kolom tanggal untuk kalender; ada tombol Hari ini, Besok, +1 minggu. Agenda punya tanggal selesai opsional.
- **Lokasi**: pilih lokasi umum atau ketik sendiri, plus tautan Google Maps opsional.
- **Daftar konten**: ada foto kecil, kolom cari, dan tampilan kotak.
- **Lomba**: di form lomba atur *Pertanyaan formulir pendaftaran* (tambah/hapus/urutkan, jenis jawaban, wajib atau tidak, unggah berkas atau tautan). Unggah juga *formulir fisik* (PDF/Word) yang bisa diunduh pengunjung, dan tautan pengumpulan lain.
- **Kotak masuk > Pendaftaran** menampilkan semua jawaban. Klik nama berkas untuk membukanya.
- Tab **Pengurus**, **Bidang**, dan **Pengaturan situs** (teks beranda, kontak, peta, media sosial, kabinet). Pertama kali klik "Isi dari data awal".

## v11.1
- Kotak masuk berupa daftar ringkas. Klik satu item untuk membuka detail di tengah layar (ubah status, catatan, hapus).
- Berkas dari pendaftar (foto, video, PDF) bisa dilihat langsung lewat klik nama berkas, atau dibuka di tab baru dan diunduh.
- Bagikan berita lewat tombol **Salin tautan** di halaman berita. Tautannya berbentuk `/berita/nama-berita` supaya muncul thumbnail masing-masing.

## v11.2
- Di HP, tombol **Admin** ada di paling bawah menu (ikon tiga garis). Di komputer tetap tombol kecil di pojok kanan atas.
- Nama file yang diunggah sekarang rapi: foto memakai judul isian (mis. `berita/mpls-day-1-a3f9.jpg`), berkas pendaftar memakai nama peserta dan jenis berkas (mis. `lomba-poster/rizky-dwi-poster-a3f9.jpg`). Berkas lama tidak berubah.
- Halaman **Kebijakan Privasi** (`/privacy`) dan **Syarat & Ketentuan** (`/syarat`) tersedia dan tertaut di footer. Alamat `/privacy` dipakai di Google Cloud (lihat `docs/GOOGLE-LOGIN.md`).
- Teks email reset sandi dan lainnya bisa diganti ke bahasa Indonesia (lihat `docs/EMAIL-TEMPLATE.md`).
- **Jangan hapus** baris `google-site-verification` di `index.html`. Itu bukti kepemilikan situs untuk Google. Kalau terhapus, verifikasi batal.

## v12
- **Cari cepat**: ikon kaca pembesar di menu atas, atau tekan `Ctrl`+`K` (atau `/`). Mencari berita, agenda, lomba, ekskul, proker, riwayat, dan nama pengurus.
- **Lacak aspirasi**: setiap aspirasi baru mendapat nomor tiket (contoh `ASP-K7M2QX9P`). Pengirim bisa mengecek status di halaman Aspirasi. Di admin, buka aspirasi, tulis **Tanggapan**, klik *Simpan tanggapan*. Tanggapan tampil publik, jangan tulis data pribadi. Aspirasi lama (sebelum v12) tidak punya tiket.
- **Poster**: Kelola konten > Agenda atau Berita > tombol **Poster**. Pilih Feed 4:5 atau Story 9:16, tema, ubah teks, lalu *Unduh PNG*. Foto tidak pernah dipotong.
- **Statistik**: tab baru berisi jumlah aspirasi, pendaftar, pesan, grafik kategori/status, dan kiriman 30 hari terakhir. Jumlah pengunjung ada di Vercel (Analytics) bila diaktifkan.

## v13
- **Video**: Kelola konten > Video > Tambah. Pilih YouTube atau Instagram, tempel tautannya (tautan live YouTube juga bisa). Tampil di beranda; pengunjung klik poster untuk memutar.
- **Arsip Kabinet** (menu Profil > Arsip Kabinet): Kelola konten > Arsip Kabinet > Tambah. Isi nama, masa bakti, ketua, foto, cerita, pencapaian, program unggulan, pengurus inti (satu per baris, contoh `Sekretaris: Nama`), dan galeri. Kabinet yang berjalan otomatis muncul di urutan pertama. Dua isian awal adalah contoh, ganti atau hapus.
- **Poster**: teks panjang tidak lagi bertabrakan (otomatis diperkecil/dipotong). Kini ada pilihan tampilkan/sembunyikan foto dan logo, pilih foto dari perangkat, dan ubah hashtag.
- **Aplikasi (PWA)**: pengunjung bisa memasang situs ke layar utama lewat tombol "Pasang aplikasi" di footer (Chrome Android/komputer) atau menu Bagikan > Tambah ke Layar Utama (iPhone). Halaman yang pernah dibuka tetap tampil saat offline.

## v13.1: Arsip kabinet lengkap
- **Pilih kabinet yang dikelola**: Kelola konten, bagian atas ada pilihan "Kelola konten kabinet". Pilih kabinet aktif atau salah satu arsip. Di arsip kamu bisa menambah agenda, berita, riwayat, galeri, program kerja, dan pengurus periode itu. Isinya tampil di halaman Arsip Kabinet, bukan di beranda.
- **Jadikan arsip**: saat kabinet selesai, klik tombol itu (pilihan kabinet aktif). Periksa nama, masa bakti, dan ketua. Agenda, berita, riwayat, galeri, dan program kerja pindah ke arsip, daftar pengurus disalin. Setelah itu ubah **Pengaturan situs** (nama kabinet, masa bakti) dan isi konten kabinet baru.
- **Video di arsip**: isi kolom Video dengan tautan YouTube atau Instagram, satu per baris.
- Isi awal arsip 2025/2026, 2024/2025, dan 2023/2024 diambil dari foto Instagram OSIS. Nama pengurus (terutama ketua dan wakil) perlu dilengkapi lewat Kelola konten > Arsip Kabinet > Ubah.

## v13.2: Arsip per kegiatan
- **Salin dulu**: arsip bawaan (2023/24, 2024/25, 2025/26) tampil dari file. Untuk mengubahnya, di Kelola konten pilih "Arsip bawaan: ... salin dulu" lalu klik Ya, salin. Setelah itu album, program, dan pengurusnya bisa diubah, ditambah, atau dihapus.
- **Album kegiatan**: di tab Galeri, isi kolom "Album / kegiatan". Foto dengan nama album yang sama dikelompokkan. Program kerja bisa ditautkan ke album lewat kolom Album.
- **Pengurus per bidang**: isi nama bidang, jabatan (Kepala, Staf, dst.), kelas, dan foto. Foto poster tim bisa diisi di kolom foto tim.
- **Video**: tab Video bisa memakai tautan YouTube/Instagram atau unggah file (maks 45 MB, thumbnail dibuat otomatis, bisa diganti).
- **Konfirmasi**: menyimpan perubahan, menghapus, dan Jadikan arsip (harus mengetik ARSIPKAN) selalu meminta konfirmasi.
- Nama bertanda "(contoh)" adalah data sementara, ganti dengan data asli.

## v14: Twibbon dan Cetak Nametag
**Twibbon** (Kelola konten > Twibbon)
1. Klik + Tambah twibbon, isi judul dan deskripsi.
2. Pilih jenis: *Frame* (bingkai PNG dengan bagian tengah transparan, diletakkan di atas foto) atau *Background* (foto diletakkan di atas desain).
3. Unggah file PNG. Untuk beberapa rasio (misalnya 4:5 dan 1:1), tambahkan lebih dari satu gambar; pengunjung memilih sendiri.
4. Isi caption dan tagar, lalu simpan. Tautan kampanye: `/twibbon/<id>`; pratinjau di WhatsApp mengikuti judul dan gambar pratinjau kampanye.
5. Foto yang dibagikan pengunjung langsung tampil di kampanye. Hapus yang tidak pantas lewat tab **Galeri twibbon**.

**Nametag** (Kelola konten > Nametag)
1. Unggah gambar template.
2. Geser kotak kuning di atas gambar ke posisi isian; tarik titik di pojok kanan bawah untuk mengubah ukuran. Atur label, ukuran huruf, warna, dan rata teks per kolom.
3. Pengunjung membuka Layanan > Cetak Nametag, mengetik isian, lalu mengunduh PNG/PDF atau mencetak (1, 6, atau 8 per lembar A4).

Kampanye twibbon yang aktif tampil otomatis sebagai banner di beranda.

## v14.2: caption berisi isian, tautan pendek, nametag
- **Caption dengan isian:** di kolom Caption twibbon, tulis `[[Nama Lengkap]]` atau `[[Jurusan yang dipilih]]` (nama bebas, harus di dalam dua kurung siku). Setiap kode otomatis menjadi kolom isian bagi pengunjung, dan caption langsung terisi saat mereka mengetik. Pengunjung yang membiarkannya kosong akan diberi peringatan "Caption belum lengkap".
- **Tautan pendek:** isi kolom Tautan pendek (misalnya `mpls`) agar alamatnya `/twibbon/mpls`. Jangan diubah setelah dibagikan, karena tautan lama jadi tidak berfungsi.
- **Nametag:** daftar desain ada di `/nametag`, dan tiap desain punya alamat `/nametag/<tautan pendek>`.
- **Urungkan:** di editor kolom nametag ada tombol Urungkan/Ulangi (atau Ctrl+Z / Ctrl+Y di luar kotak teks).
- **Statistik** menampilkan jumlah unduhan per kampanye twibbon.

## v14.3: dropdown, reset pendukung
- **Caption dengan dropdown**: tulis `[[Jurusan|DKV, TKJ, TITL]]` di caption twibbon. Pengunjung memilih dari daftar, ada opsi "Lainnya, ketik sendiri".
- **Nametag**: di editor kolom, ubah "Jenis isian" menjadi Pilihan (dropdown) lalu isi daftar pilihan dipisah koma.
- **Reset pendukung**: Admin, Statistik, tombol "Reset pendukung: (kampanye)". Ada konfirmasi, hitungan kembali 0.
- Mengubah caption/data kampanye: lakukan lewat Admin (data di database menggantikan data awal di `js/data.js`).

## v14.4: Pendukung awal
Di Admin, Kelola konten, Twibbon, isi kolom **Pendukung awal** (angka). Angka yang tampil di web = pendukung awal + jumlah unduhan baru. Reset pendukung hanya menghapus unduhan baru, angka awal tetap.

## v15: Nametag dan Piagam
- **Cetak Nametag** dan **Cetak Piagam** memakai mesin yang sama. Di Admin, Kelola konten, pilih Nametag atau Piagam, lalu Tambah.
- Unggah gambar desain kosong (JPG/PNG), lalu atur kolom isian (posisi x, y, lebar, tinggi, ukuran huruf, warna). Kolom bisa berupa ketikan atau pilihan (dropdown).
- Nametag boleh potret atau langgang; piagam dicetak satu lembar A4 lanskap.
- Daftar **Jabatan** pada nametag Panitia 2025 adalah contoh. Ubah di editor kolom sesuai kepanitiaan.

## v15.1: Pendaftaran OSIS dan program kerja
- **Pendaftaran anggota OSIS**: ada di halaman Pendaftaran Lomba (Admin, Kelola konten, Lomba). Pertanyaan bisa diubah di editor pertanyaan. Opsi "Setelah mengirim, siswa bisa mengunduh surat" membuat tombol unduh surat (rekomendasi wali kelas dan izin orang tua) terisi otomatis.
- **Kotak masuk, Pendaftaran**: buka detail pendaftar, centang **Berkas fisik sudah diterima** setelah surat bertanda tangan diserahkan ke ruang OSIS. Tombol "Unduh surat siswa ini" mencetak ulang surat.
- Surat kosong (PDF dan Word asli) ada di folder `assets/berkas/`.
- **Program kerja**: kolom baru Latar belakang, Tujuan, Tempat, Parameter, Dana, Penanggung jawab. Untuk arsip kabinet: **Terlaksana?** dan keterangannya. Kolom "Masih perlu dicek" menampilkan kata "perkiraan" di arsip. Ubah jadi "Sudah benar" setelah dicek.
