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
