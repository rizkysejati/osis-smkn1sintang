# Mengganti teks email Supabase ke bahasa Indonesia

Email reset sandi, konfirmasi, dan undangan dikirim oleh Supabase. Teksnya bisa diganti dari dashboard. Enam template siap pakai ada di folder `docs/email/` (hitam-kuning, logo OSIS, tombol kuning).

## Langkah
1. Buka dashboard Supabase, pilih proyek **osis-smkn1sintang**.
2. Menu **Authentication** → **Email Templates** (kadang di bawah **Emails**).
3. Pilih jenis email di tab atas (daftar di bawah).
4. Isi kolom **Subject** dengan judul dari tabel.
5. Di kolom **Message body** (mode *Source*), hapus isi lama lalu tempel seluruh isi file HTML yang sesuai (buka file dengan Notepad atau VS Code, Ctrl+A, Ctrl+C).
6. Klik **Save**.
7. Tes: buka `/pages/admin`, klik *Lupa sandi*, cek email yang masuk.

## Daftar template

| Tab di Supabase | File | Subject |
|---|---|---|
| Reset Password | `docs/email/reset-sandi.html` | Atur ulang sandi admin OSIS SMKN 1 Sintang |
| Confirm sign up | `docs/email/konfirmasi-daftar.html` | Konfirmasi email akun OSIS SMKN 1 Sintang |
| Invite user | `docs/email/undangan.html` | Undangan admin website OSIS SMKN 1 Sintang |
| Magic link | `docs/email/masuk-tautan.html` | Tautan masuk OSIS SMKN 1 Sintang |
| Change email address | `docs/email/ganti-email.html` | Konfirmasi perubahan email OSIS SMKN 1 Sintang |
| Reauthentication | `docs/email/kode-verifikasi.html` | Kode verifikasi OSIS SMKN 1 Sintang |

Yang paling penting untuk OSIS: **Reset Password**. Jenis lain dipakai kalau suatu saat fitur daftar akun, undangan pengurus, atau login tautan diaktifkan.

## Catatan
- Jangan ubah tulisan `{{ .ConfirmationURL }}`, `{{ .Token }}`, `{{ .Email }}`, `{{ .NewEmail }}`. Itu diisi otomatis oleh Supabase.
- Logo dimuat dari `https://osis-smkn1sintang.vercel.app/assets/img/logo-osis.png`. Jangan hapus file itu dari proyek.
- Warna dan kalimat boleh diubah bebas. Pakai gaya satu-baris (inline style) seperti di file, karena aplikasi email tidak membaca CSS luar.
- Nama pengirim ("OSIS SMKN 1 Sintang") dan alamat pengirim diatur di Authentication → SMTP Settings, bukan di template.
- Gmail membatasi sekitar 500 email per hari lewat SMTP.
