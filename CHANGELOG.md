# Catatan Perubahan — BukuKu v2 (sesuai Modul 1)

## ➕ DITAMBAHKAN
**Backend baru `bukuku-api/` (Express + Supabase)**
- `package.json`, `vercel.json`, `.env.example`, `.gitignore`
- `src/index.js` (entry point, CORS, JSON parser, 404 & error handler)
- `src/config/supabaseClient.js`
- `src/models/penulisModel.js`, `bukuModel.js`
- `src/controllers/penulisController.js`, `bukuController.js` (validasi input)
- `src/routes/penulisRoutes.js`, `bukuRoutes.js`
- `src/middleware/errorHandler.js`
- `supabase/schema.sql` (tabel `penulis` & `buku` + data awal)
- `postman/BukuKu_API.postman_collection.json` (10 request)
- `bukuku-api/README.md` (panduan Supabase, lokal, Postman, Vercel)
- Endpoint **POST, PUT, DELETE** (sebelumnya hanya GET)
- Validasi: field wajib, ID angka, tahun angka, penulis_id valid; kode 400/404/500
- Opsi `LOKAL_JIKA_GAGAL` di `config.js`
- Halaman **About** + tile About di Beranda + item About di menu bar *(dari revisi sebelumnya)*
- `CHANGELOG.md` (file ini)

## ✏️ DIUBAH
| File | Sebelum | Sesudah |
|---|---|---|
| `app.js` | endpoint `buku.php`, `penulis.php?id=1` | `buku`, `buku/1`, `penulis`, `penulis/1` (REST) |
| `app.js` | gagal ke API → selalu data lokal | gagal → data lokal **hanya jika** `LOKAL_JIKA_GAGAL: true`, kalau tidak tampil error + tombol "Coba lagi" |
| `app.js` | error 404 dari server diganti data lokal | error dari server (mis. 404) ditampilkan apa adanya |
| `app.js` | timeout 6 detik | 8 detik (Vercel cold start) |
| `app.js` | teks Profil/About: "PHP + MySQL" | "Express.js + Supabase" + chip teknologi baru |
| `config.js` | `API_URL: 'http://localhost/bukuku-api'` | `'http://localhost:3000/api'` (ganti ke URL Vercel setelah deploy) |
| `sw.js` | deteksi API `.php`, cache `bukuku-v3` | deteksi `/api/`, cache `bukuku-v4` |
| `style.css` | di PC menu bar pindah ke top bar | **bottom navigation tetap di bawah di semua ukuran layar** (di PC dipusatkan) |
| `README.md` | PHP + MySQL + XAMPP | Express + Supabase + tabel pemenuhan ketentuan |

## 🗑️ DIHAPUS
- `api/koneksi.php`, `api/buku.php`, `api/penulis.php` (backend PHP) → diganti `bukuku-api/`
- `database/bukuku.sql` (skema MySQL) → diganti `bukuku-api/supabase/schema.sql`
- Ketergantungan pada XAMPP / MySQL / phpMyAdmin

## ⚠️ Yang harus Anda lakukan sendiri
1. Buat proyek Supabase → jalankan `schema.sql` → salin URL & anon key.
2. Isi `bukuku-api/.env`, uji lokal (`npm install && npm run dev`).
3. Deploy `bukuku-api` ke Vercel (isi environment variable) → salin URL.
4. Ganti `API_URL` di `config.js` ke `https://NAMA.vercel.app/api`, upload ulang frontend.
5. (Saat penilaian) pertimbangkan `LOKAL_JIKA_GAGAL: false` agar jelas data berasal dari API.
