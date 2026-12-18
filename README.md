# Website OSIS SMK Negeri 1 Sintang (v2)

Kabinet **Cakrawala Akselerasi** 2026/2027. HTML, CSS, dan JavaScript biasa (tanpa framework), siap di-deploy ke Vercel.

## Struktur
```
index.html, pengurus.html   halaman
css/   base.css (tema, nav, footer, lightbox), beranda.css, pengurus.css
js/    data.js (SEMUA data), theme.js, layout.js (nav+footer), fx.js (animasi), lightbox.js, beranda.js, pengurus.js
assets/img/  logo, foto bidang, foto seluruh pengurus
vercel.json
```

## Cara menjalankan
Buka `index.html` di browser, atau `npx serve .`. Deploy: hubungkan folder ke Vercel (Framework: Other).

## Mengubah isi (cukup edit `js/data.js`)
- `kabinet`: nama, makna, komitmen, foto bersama.
- `bidang[].deskripsi`: penjelasan bidang (tampil di kartu dan lightbox). **Hanya PSDM yang dari caption Instagram asli; lainnya masih contoh, samakan dengan caption resmi.**
- `bidang[].anggota`: isi `nama`, `kelas`, `foto` (mis. `assets/img/anggota/nama.jpg`). Foto tidak pernah terpotong.
- `events`, `riwayat`, `sosial`, `menu` (`ready:true` jika halaman sudah ada).

## Fitur
Mode gelap/terang (tombol di header), lightbox untuk semua foto (panah, swipe, Esc), countdown event terdekat, footer di setiap halaman.

## Roadmap
Deploy: lihat `docs/VERCEL.md`.

Tahap 2: Profil, Program Kerja, Agenda, Riwayat, Berita, Galeri, Ekskul, Kontak. Tahap 3: Supabase (database, login, Kotak Aspirasi). Tahap 4: halaman admin dan dokumen `docs/` (Supabase, Vercel, panduan admin).

## Catatan
Nama dan foto anggota masih placeholder. Minta persetujuan pembina sebelum dipublikasikan.
