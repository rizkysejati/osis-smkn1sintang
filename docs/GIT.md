# Panduan Git untuk Website OSIS

Satu repository, banyak versi. Setiap versi = satu **commit** + satu **tag** (v1, v2, v3, ...). Dengan begitu semua langkah tersimpan dan bisa dibuka lagi kapan saja.

## Daftar versi
| Tag | Isi |
|---|---|
| v1 | Tahap 1: Beranda + Pengurus (desain awal) |
| v2 | Header/footer baru, lightbox, mode gelap/terang, kabinet, foto seluruh pengurus |
| v3 | Halaman Profil, Program Kerja, Agenda, Riwayat, Galeri, Kontak + `docs/VERCEL.md` |
| v4 | Halaman dipindah ke folder `pages/`, deskripsi bidang dari caption IG, halaman Ekskul dan Berita |
| v5 | Perbaikan tautan antar halaman, deskripsi bidang diringkas, contoh foto anggota (Ketua) |
| v6 | Agenda bisa diklik (detail + tambah ke kalender), Pendaftaran Lomba, Kotak Aspirasi (via email), poster Ketua dibersihkan |
| v7 | Foto asli 30 pengurus (6 bidang), perbaikan tampilan HP, kalender agenda, detail program kerja (bisa diklik), riwayat kegiatan dengan foto |
| v8 | Kartu pengurus seragam, kalender pilih bulan/tahun, Riwayat/Berita (halaman detail)/Galeri (filter + video)/Ekskul (detail) ala Figma, peta lokasi + telepon di footer dan Kontak, video Instagram |
| v8.1 | Kartu pengurus seragam (bug kelas .lead), peta footer mini, berita panjang bernarasumber, foto asli: MPLS, Open Recruitment, Hari Anak, futsal Pumas FC |
| v9 | Supabase: aspirasi, pendaftaran lomba dan pesan tersimpan di database; halaman admin (login, status, catatan, CSV) |
| v10 | Admin: tombol mata, lupa sandi/akun, login Google; popup buatan sendiri; Kelola konten (S3) dengan unggah foto |
| v11 | Admin: dropdown + "Lainnya", kalender kustom, lokasi, thumbnail, pembuat formulir lomba (berkas/tautan/formulir fisik), edit pengurus/bidang/kontak/hero; pratinjau tautan berita; tombol Admin kecil; perbaikan menu mobile |
| v11.1 | Kotak masuk ringkas, detail di tengah, pratinjau foto/video/PDF; alamat berbagi /berita/nama agar thumbnail per berita jalan; video di formulir lomba; admin tanpa .html |
| v11.2 | Halaman Kebijakan Privasi (/privacy) dan Syarat (/syarat) + tautan di footer; tag verifikasi Google di index.html; tombol Admin di menu HP; nama di menu HP tidak tertutup; nama file unggahan rapi; template email Indonesia (docs/email); sitemap.xml dan robots.txt |
| v11.2.1 | Perbaikan vercel.json: alamat pendek (/privacy, /syarat, /pengurus, dst.) 404 karena cleanUrls tidak boleh memakai .html di tujuan rewrite; sitemap memakai alamat /pages/... |
| v12 | Pencarian cepat (Ctrl+K), lacak aspirasi dengan nomor tiket + tanggapan admin, poster otomatis Instagram, tab Statistik admin |
| v13 | Arsip Kabinet (halaman + kelola di admin), daftar video YouTube/Instagram, PWA (pasang sebagai aplikasi, offline), poster: anti-nabrak + foto dari perangkat |
| v13.1 | Arsip 3 periode (2023/24, 2024/25, 2025/26) berisi foto dan video, tombol Jadikan arsip, kelola konten per kabinet, video IG baru |
| v13.2 | Arsip: program unggulan dan pengurus bisa diklik, galeri kenangan per kegiatan (album), struktur per bidang, thumbnail video, upload file video dari admin, tombol Jadikan arsip lebih detail, konfirmasi simpan |
| v13.2.1 | Perbaikan arsip: data lama di database tidak lagi menimpa data baru, program semua periode berisi bidang, sasaran, status, langkah, foto struktur 2023/24 |
| v13.3 | Tab struktur tanpa scrollbar dan bergeser ke tengah, tutup foto besar ikut menutup album, foto kembar dibuang, nama contoh jadi Belum diisi, kartu program berfoto sampul |
| v13.3.1 | Perbaikan: foto besar sekarang tampil di atas jendela album (sebelumnya tertutup) |
| v13.3.2 | Album The Final Chapter jadi satu foto panorama besar |
| v14 | Fitur baru: Twibbon (frame/background, penghitung, galeri pengunjung, pratinjau tautan) dan Cetak Nametag (PNG/PDF/cetak), kelola lewat Admin |
| v14.1 | Perbaikan: unduhan twibbon tidak lagi membuka tab, progres tersimpan, angka bisa diketik, tombol Kirim ke galeri, scroll galeri tidak loncat, izin database |
| v14.2 | Twibbon: filter, blur, tombol zoom/putar/undo, caption berisi isian, layar proses dan hasil unduh, bagikan foto+caption, tautan pendek; Nametag: daftar thumbnail dan alamat /nametag/id; Admin: undo editor kolom, statistik pemakai twibbon |
| v14.3 | Twibbon: panel Foto/Filter/Caption bisa dilipat (Foto terbuka), tombol Tengahkan, panah nudge, caption berisi dropdown `[[Jurusan\|DKV, TKJ]]`, form Kirim ke galeri tersambung caption + kelas, 3 bingkai baru (MPLS 2025, MPLS 2024, HUT RI 2023); Nametag: kolom Pilihan (dropdown); Admin: Reset pendukung; tombol lebih ringkas; kartu mengisi ruang; footer + pencarian memuat Twibbon dan Nametag |
| v14.4 | Bingkai tanpa watermark Twibbonize; twibbon 2023-2025 bertanda berakhir; nama jurusan lengkap di dropdown; kartu caption baru; kolom Pendukung awal per kampanye di Admin |
| v15 | Cetak Piagam (menu baru, satu mesin dengan Nametag); nametag MPLS 2024, Peserta 2025, Panitia 2025 (potret); piagam MPLS 2024; footer, pencarian, sitemap, Admin ikut disesuaikan |
| v15.1 | Pendaftaran Anggota OSIS 2026/2027 (formulir online + surat rekomendasi wali kelas dan izin orang tua terisi otomatis, PDF), penanda berkas fisik diterima di Admin; program kerja asli: arsip 2025/2026 dengan status terlaksana, rancangan kabinet 2026/2027 |

## A. Persiapan sekali saja
1. Pasang Git (git-scm.com) dan buat akun GitHub.
2. Atur identitas:
   ```
   git config --global user.name "Nama Kamu"
   git config --global user.email "emailkamu@gmail.com"
   ```
3. Buat repository kosong di GitHub: **New repository**, nama `osis-smkn1sintang`, tanpa README.
4. Ekstrak zip versi pertama ke satu folder kerja, mis. `osis-smkn1sintang`.

## B. Menyimpan versi pertama (v1)
Di folder kerja yang berisi file v1:
```
git init
git add .
git commit -m "v1: Beranda dan Pengurus"
git tag v1
git branch -M main
git remote add origin https://github.com/<username>/osis-smkn1sintang.git
git push -u origin main --tags
```

## C. Menyimpan versi berikutnya (v2, v3, v4, dst)
Ulangi untuk setiap zip baru, berurutan:
1. **Hapus isi folder kerja kecuali folder `.git`** (folder tersembunyi, jangan dihapus). Ini penting agar file yang sudah dihapus atau dipindah di versi baru ikut hilang.
2. Ekstrak zip versi baru ke folder kerja (file boleh menimpa).
3. Simpan:
   ```
   git add -A
   git status
   git commit -m "v2: header footer baru, lightbox, mode gelap"
   git tag v2
   git push origin main --tags
   ```
4. Ganti `v2` dan pesan commit sesuai versinya. Contoh pesan:
   - `v3: halaman profil, proker, agenda, riwayat, galeri, kontak`
   - `v4: pindahkan halaman ke folder pages`

Isi folder zip biasanya satu folder `osis-smkn1sintang/`. Pastikan yang disalin adalah isinya (index.html, css, js, dll), bukan folder pembungkusnya.

## D. Kalau kamu sudah terlanjur punya folder v3
Tidak perlu mundur. Lakukan seperti B untuk folder sekarang dan beri `git commit -m "v3: ..."` lalu `git tag v3`. Riwayat v1 dan v2 hanya ada kalau zip lamanya masih kamu simpan; kalau tidak, mulai saja dari v3.

## E. Perintah yang berguna
- Lihat riwayat: `git log --oneline`
- Lihat tag: `git tag`
- Buka versi lama (hanya lihat): `git checkout v2`, kembali: `git checkout main`
- Batalkan perubahan yang belum di-commit: `git restore .`
- Cek apa yang berubah: `git status` dan `git diff`

## F. Hubungan dengan Vercel
Jika proyek Vercel terhubung ke repository ini, setiap `git push origin main` otomatis men-deploy versi terbaru. Tag hanya penanda dan tidak memicu deploy tambahan. Panduan Vercel lengkap ada di `docs/VERCEL.md`.

## G. Kebiasaan baik
- Satu versi = satu commit dengan pesan jelas.
- Jangan commit kunci rahasia (mis. `service_role` Supabase). `.gitignore` sudah menyiapkan `.env`.
- Sebelum push, buka `index.html` lokal sebentar untuk memastikan tidak ada yang rusak.
