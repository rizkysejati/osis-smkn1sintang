# Supabase (project: osis-smkn1sintang)

Project ini **terpisah** dari project lain. Semua tabel berawalan `osis_`.

| Tabel | Isi | Siapa boleh |
|---|---|---|
| `osis_aspirasi` | Kotak Aspirasi (boleh anonim) | pengunjung: kirim saja. admin: baca, ubah status, hapus |
| `osis_pendaftaran` | Pendaftaran lomba | sama |
| `osis_pesan` | Pesan dari halaman Kontak | sama |
| `osis_admins` | Daftar email admin | hanya admin yang bisa membaca |

Keamanan memakai RLS di database, bukan hanya tampilan. Kunci di `js/data.js` (`O.supabase`) adalah kunci **publik** (publishable), aman dipasang di web. Jangan pernah memasang kunci `service_role` di web.

## Menambah admin baru
1. Supabase > Authentication > Users > Add user (centang Auto Confirm User).
2. SQL Editor: `insert into public.osis_admins (email) values ('email-admin@contoh.com');`
3. Admin masuk lewat `pages/admin.html`.

## Menghapus admin
`delete from public.osis_admins where email = 'email-admin@contoh.com';`

## Tahap S3 — Kelola konten (v10)
- Tabel `osis_konten` (kolom `jenis`, `urut`, `aktif`, `data` jsonb). Jenis: agenda, berita, riwayat, galeri, ekskul, proker, lomba.
- Publik hanya bisa **membaca** baris `aktif = true`; hanya admin (`osis_is_admin()`) yang bisa menambah/ubah/hapus.
- Bucket Storage `osis-foto` (publik, maks 5 MB, jpeg/png/webp). Hanya admin yang boleh unggah/ubah/hapus.
- Jika tabel kosong untuk suatu jenis, website memakai data bawaan di `js/data.js`. Tombol **Isi dari data awal** di admin menyalin data bawaan ke database agar bisa diubah.

## Login admin (v10)
- Email + password (ada tombol mata), **Lupa sandi** (email reset dikirim Supabase, sandi baru diisi di halaman admin), **Login dengan Google**.
- Di Supabase: Authentication > URL Configuration → isi **Site URL** dan tambahkan alamat `.../pages/admin.html` (Vercel dan lokal) ke **Redirect URLs**.
- Google: Authentication > Providers > Google, isi Client ID/Secret dari Google Cloud (callback: `https://pwujkopkwbzpsbwswzdv.supabase.co/auth/v1/callback`). Email Google harus sama dengan email di tabel `osis_admins`.

## S3: Kelola konten tanpa mengubah kode (v10)
- Tabel `osis_konten` (kolom `jenis`, `urut`, `aktif`, `data` jsonb). Jenis: agenda, berita, riwayat, galeri, ekskul, proker, lomba.
- Pengunjung hanya bisa membaca baris `aktif = true`. Hanya admin (`osis_is_admin()`) yang boleh menulis.
- Bucket Storage `osis-foto` (publik, maks 5 MB, jpeg/png/webp). Hanya admin yang boleh unggah/hapus.
- Jika tabel kosong atau database tidak terjangkau, website memakai data bawaan di `js/data.js`.
- Belum lewat admin: deskripsi bidang/pengurus, kontak/telepon/peta, teks hero.

## Pengaturan login (dilakukan di dashboard Supabase, sekali saja)
1. Authentication > Users > Add user (centang Auto Confirm). Email harus ada di tabel `osis_admins`.
2. Authentication > URL Configuration: isi Site URL dan tambahkan alamat halaman admin (Vercel dan `http://127.0.0.1:5500/pages/admin.html`) ke Redirect URLs. Wajib agar email reset sandi dan login Google kembali ke website.
3. Login Google: Authentication > Providers > Google, isi Client ID/Secret dari Google Cloud; callback `https://pwujkopkwbzpsbwswzdv.supabase.co/auth/v1/callback`. Email Google harus sama dengan email admin.

## v11
- `osis_pendaftaran.jawaban` (jsonb): jawaban formulir lomba yang dibuat dinamis. Kolom `kelas` dan `kontak` kini boleh kosong.
- Bucket `osis-berkas` (PRIVAT, maks 5 MB): berkas yang diunggah pendaftar. Pengunjung hanya bisa mengunggah; hanya admin yang bisa membuka (lewat tautan sementara) atau menghapus.
- Bucket `osis-foto` kini juga menerima PDF/Word (maks 10 MB) untuk formulir fisik lomba.
- Jenis konten baru di `osis_konten`: `pengaturan` (1 baris: hero, kontak, peta, media sosial, kabinet), `bidang`, `pengurus`.
- Pratinjau tautan berita: fungsi `api/berita.js` (Vercel) menyisipkan judul dan foto berita ke tag Open Graph. Cache WhatsApp bisa membuat tautan lama tetap polos beberapa waktu.

## v12
- `osis_aspirasi` bertambah kolom `tiket` (unik, format `ASP-` + 8 huruf/angka), `tanggapan` (maks 1000 huruf), `ditanggapi_at`.
- Pengunjung hanya boleh menambah aspirasi dengan `status='baru'` dan tanpa catatan/tanggapan.
- Fungsi `osis_lacak_aspirasi(kode)`: mengembalikan hanya kategori, tujuan, tanggal, status, dan tanggapan. Isi aspirasi dan identitas pengirim tidak pernah keluar.
- Migrasi ini sudah diterapkan di proyek osis-smkn1sintang.

## v13
- `osis_konten.jenis` kini juga boleh `video` dan `arsip` (migrasi `osis_v13_jenis_video_arsip`, sudah diterapkan).

## v13.1
- `osis_konten.kabinet` (teks, kosong = kabinet aktif). Berisi id arsip untuk konten kabinet lama (migrasi `osis_v13_konten_kabinet`, sudah diterapkan).

## v13.2
- Migrasi `osis_v13_2_bucket_video` (sudah diterapkan): bucket `osis-foto` batas 50 MB, mengizinkan video/mp4, video/webm, video/quicktime.
- Konten arsip memakai `osis_konten.kabinet = <id arsip>` untuk jenis agenda, berita, riwayat, galeri (kategori = album), proker, pengurus, video. Baris arsip bawaan hasil salin ditambahkan ke data statis berdasarkan id.

## v14: Twibbon dan Nametag
- Migrasi `osis_v14_twibbon` (sudah diterapkan): tabel `osis_twibbon_unduh` (hitungan pemakai) dan `osis_twibbon_galeri` (foto pengunjung, tampil langsung, admin bisa hapus, batas 20 unggahan per menit), fungsi `osis_twibbon_hitung(k)`, bucket publik `osis-twibbon` (maks 1,5 MB, jpeg/png/webp, pengunjung hanya boleh mengunggah ke `galeri/`).
- Migrasi `osis_v14_jenis_twibbon_nametag` (sudah diterapkan): `osis_konten.jenis` kini boleh `twibbon` dan `nametag`.

## v14.1
- Migrasi `osis_v14_1_hak_akses_caption` (sudah diterapkan): memberi hak akses tabel twibbon (anon boleh mengirim ke galeri dan penghitung, admin boleh melihat dan menghapus) dan menambah kolom `caption` pada `osis_twibbon_galeri`. Catatan: di proyek ini tabel baru tidak otomatis mendapat hak akses, jadi setiap tabel baru perlu `grant` eksplisit.

## v14.3
- Migrasi `osis_v14_3_reset_pendukung`: admin boleh menghapus baris `osis_twibbon_unduh` (policy DELETE + GRANT).
- Migrasi `osis_v14_3_batas_caption`: caption galeri maksimal 1500 huruf, nama maksimal 60 huruf.
- Baris `osis_konten` ditambah: twibbon mpls-2025, mpls-2024, hut-ri-2023; kolom jurusan nametag menjadi pilihan.

## v15
- Migrasi `osis_v15_jenis_piagam`: CHECK pada `osis_konten.jenis` kini mengizinkan `piagam`.
- Baris `osis_konten` ditambah: nametag peserta-mpls-2025 (urut 20), panitia-mpls-2025 (30), peserta-mpls-2024 (40); piagam mpls-2024 (10).

## v15.1
- Migrasi `osis_v15_1_berkas_fisik`: kolom `berkas_fisik` (boolean) dan `berkas_fisik_at` pada `osis_pendaftaran`.
- `osis_konten`: lomba "Pendaftaran Anggota OSIS 2026/2027"; proker kabinet aktif (dummy Kesekretariatan, KWU, Sosmas, Kominfo diganti 15 rancangan); proker arsip `osis-smeksa-2025-2026` (21 program, status terlaksana masih perkiraan).
