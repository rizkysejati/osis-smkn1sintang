# Login Google, Privacy Policy, dan verifikasi merek

Tujuan: tombol *Masuk dengan Google* di halaman admin menampilkan nama **OSIS SMKN 1 Sintang**, bukan alamat `supabase.co`.

Halaman yang sudah disiapkan di website:
- Beranda: `https://osis-smkn1sintang.vercel.app`
- Kebijakan Privasi: `https://osis-smkn1sintang.vercel.app/privacy`
- Syarat & Ketentuan: `https://osis-smkn1sintang.vercel.app/syarat`

> Pastikan v11.2 sudah di-push dan kedua alamat di atas bisa dibuka sebelum mengisi Google Cloud.

## 1. Bukti kepemilikan situs (Search Console)
Baris ini harus tetap ada di `index.html` (sudah dimasukkan lagi di v11.2):

```html
<meta name="google-site-verification" content="kKAIk9U3pZN7T8JVUn6CTVLaQtq89Ey2VNdOJMn7bmE" />
```
Jangan dihapus walau status verifikasi sudah hijau. Kalau dihapus, Google bisa menganggap kepemilikan batal.

## 2. Isi Google Cloud → Google Auth Platform → Branding
| Kolom | Isi |
|---|---|
| App name | `OSIS SMKN 1 Sintang` |
| User support email | email yang kamu pakai atau `osissmkn1sintang@gmail.com` |
| App logo | opsional (logo OSIS, PNG persegi). Mengisi logo membuat Google memeriksa lebih ketat |
| Application home page | `https://osis-smkn1sintang.vercel.app` |
| Application privacy policy link | `https://osis-smkn1sintang.vercel.app/privacy` |
| Application terms of service link | `https://osis-smkn1sintang.vercel.app/syarat` |
| Authorized domains | `osis-smkn1sintang.vercel.app` (kalau Google menolak, coba `vercel.app`) |
| Developer contact information | email kamu |
Klik **Save**.

## 3. Audience dan Data Access
- **Audience**: pilih *External*. Selama status **Testing**, tambahkan semua email admin di *Test users*. Login Google tetap jalan untuk mereka tanpa verifikasi, hanya layarnya masih menampilkan alamat Supabase.
- **Data Access / Scopes**: cukup `openid`, `.../auth/userinfo.email`, dan `.../auth/userinfo.profile`. Jangan tambah scope lain.
- Agar nama aplikasi tampil dan semua email boleh login, ubah status ke **In production**, lalu ajukan verifikasi merek.

## 4. Ajukan verifikasi
1. Tunggu sekitar 24 jam setelah verifikasi Search Console.
2. Buka **Branding → View issues** → pilih *I have fixed the issues* → **Proceed**.
3. Google membalas lewat email. Prosesnya bisa beberapa hari. Selama menunggu, login tetap bisa dipakai.

## 5. Hubungkan ke Supabase (sekali saja)
1. Google Cloud → **Clients** → *Create client* → tipe **Web application**.
2. **Authorized redirect URIs**: `https://pwujkopkwbzpsbwswzdv.supabase.co/auth/v1/callback`
3. Salin **Client ID** dan **Client Secret** (rahasia, jangan dikirim ke siapa pun).
4. Supabase → Authentication → **Sign In / Providers** → **Google** → aktifkan, tempel Client ID dan Secret, **Save**.
5. Supabase → Authentication → **URL Configuration**: Site URL `https://osis-smkn1sintang.vercel.app`, Redirect URLs `https://osis-smkn1sintang.vercel.app/**` dan `http://127.0.0.1:5500/**`.
6. Email Google yang dipakai harus sama dengan salah satu email di tabel `osis_admins`.

## Kalau ada masalah
- *redirect_uri_mismatch*: alamat callback di langkah 5.2 salah ketik.
- *access_denied* saat Testing: email belum ditambahkan ke Test users.
- Sudah login Google tapi ditolak masuk admin: email belum ada di `osis_admins`.
