# Deploy ke Vercel

Situs ini statis (HTML/CSS/JS), jadi tidak perlu build. `vercel.json` sudah mengatur `cleanUrls` (alamat `/pengurus` tanpa `.html`).

## Cara 1: lewat GitHub (disarankan, otomatis update)
1. Buat repository baru di GitHub, mis. `osis-smkn1sintang`.
2. Dari folder proyek:
   ```
   git init
   git add .
   git commit -m "OSIS website v2"
   git branch -M main
   git remote add origin https://github.com/<username>/osis-smkn1sintang.git
   git push -u origin main
   ```
3. Buka vercel.com, klik **Add New > Project**, pilih repository tadi.
4. Pengaturan: **Framework Preset = Other**, Build Command kosong, Output Directory kosong (atau `.`). Klik **Deploy**.
5. Setiap `git push` ke `main` otomatis memperbarui situs. Branch lain mendapat alamat preview sendiri.

## Cara 2: tanpa Git (Vercel Drop)
Buka vercel.com, pakai **Vercel Drop**, lalu tarik folder proyek atau file zip. Cocok untuk uji cepat, tapi pembaruan harus diunggah ulang.

## Domain
**Project > Settings > Domains**. Alamat gratis berbentuk `nama-proyek.vercel.app`. Domain sendiri (mis. `osissmkn1sintang.sch.id`) perlu didaftarkan lewat sekolah, lalu diarahkan sesuai petunjuk DNS di halaman itu.

## Nanti saat Supabase dipakai
Kunci publik Supabase (URL dan anon key) boleh ada di kode frontend. Jangan pernah menaruh `service_role` key di repository. Rencana: simpan di **Settings > Environment Variables** bila diperlukan.

## Penyerahan ke pengurus berikutnya
- Akun Vercel dan GitHub sebaiknya atas nama organisasi/pembina, bukan pribadi.
- Tambahkan pengurus baru sebagai kolaborator GitHub setiap pergantian kabinet.
- Isi situs (nama, foto, agenda) cukup diubah di `js/data.js`.

## Masalah umum
- **404 di /pengurus**: pastikan `vercel.json` ikut ter-upload.
- **Foto tidak muncul**: periksa huruf besar/kecil nama file (Linux membedakan).
- **Perubahan belum tampil**: lihat tab Deployments, pastikan statusnya Ready, lalu hard refresh (Ctrl+Shift+R).
