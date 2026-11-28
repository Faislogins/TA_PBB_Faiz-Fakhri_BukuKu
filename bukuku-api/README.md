# BukuKu API (Express + Supabase)

REST API untuk aplikasi BukuKu — Praktikum PPB **Modul 1**.
Stack: Node.js · Express 5 · Supabase (PostgreSQL) · dotenv · deploy di Vercel.

## Struktur
```
bukuku-api/
├── src/
│   ├── config/supabaseClient.js     # koneksi Supabase (dari .env)
│   ├── models/                      # query ke database
│   │   ├── penulisModel.js
│   │   └── bukuModel.js
│   ├── controllers/                 # validasi + respons HTTP
│   │   ├── penulisController.js
│   │   └── bukuController.js
│   ├── routes/                      # pemetaan URL -> controller
│   │   ├── penulisRoutes.js
│   │   └── bukuRoutes.js
│   ├── middleware/errorHandler.js   # 404 & penanganan error
│   └── index.js                     # entry point
├── supabase/schema.sql              # tabel + data awal
├── postman/BukuKu_API.postman_collection.json
├── .env.example · .gitignore · vercel.json · package.json
```

## Endpoint
| Method | URL | Keterangan |
|---|---|---|
| GET | `/api/penulis` | Semua penulis |
| GET | `/api/penulis/:id` | Detail penulis + daftar bukunya |
| POST | `/api/penulis` | Tambah penulis (`nama` wajib) |
| PUT | `/api/penulis/:id` | Ubah penulis |
| DELETE | `/api/penulis/:id` | Hapus penulis (buku miliknya ikut terhapus) |
| GET | `/api/buku` | Semua buku (sudah memuat nama penulis) |
| GET | `/api/buku/:id` | Detail buku |
| POST | `/api/buku` | Tambah buku (`judul`, `penulis_id` wajib) |
| PUT | `/api/buku/:id` | Ubah buku |
| DELETE | `/api/buku/:id` | Hapus buku |

Kode status: `200` OK · `201` dibuat · `400` input salah · `404` tidak ditemukan · `500` error server.

Contoh body `POST /api/buku`:
```json
{ "judul": "Buku Baru", "penulis_id": 1, "genre": "Novel", "tahun": 2024, "sinopsis": "..." }
```

## 1. Siapkan Supabase
1. Buka https://supabase.com → **New project**.
2. **SQL Editor → New query**, tempel isi `supabase/schema.sql`, klik **RUN**.
3. **Table Editor**: pastikan tabel `penulis` (5 baris) dan `buku` (9 baris) ada.
4. **Project Settings → Data API** salin **Project URL**; **API Keys** salin **anon public key**.

## 2. Jalankan lokal
```bash
cd bukuku-api
npm install
cp .env.example .env      # lalu isi SUPABASE_URL dan SUPABASE_KEY
npm run dev               # http://localhost:3000
```
Cek di browser: `http://localhost:3000/api/buku`

## 3. Uji dengan Postman
Import `postman/BukuKu_API.postman_collection.json`, atur variabel `baseUrl`.

## 4. Deploy ke Vercel
1. Push proyek ke GitHub (**`.env` jangan ikut** — sudah ada di `.gitignore`).
2. https://vercel.com → **Add New → Project** → import repositori.
3. **Root Directory**: pilih `bukuku-api` (jika repo berisi frontend + API).
4. **Environment Variables**: tambahkan `SUPABASE_URL` dan `SUPABASE_KEY`.
5. **Deploy**, lalu buka `https://NAMA.vercel.app/api/buku` — harus tampil JSON.
6. Isi `API_URL` di `config.js` frontend: `https://NAMA.vercel.app/api`.
