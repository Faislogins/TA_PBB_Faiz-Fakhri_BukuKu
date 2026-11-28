# BukuKu — Katalog Buku & Penulis (PWA)

Tugas Akhir Praktikum PPB · Faiz Fakhri · 21120123140174

## Teknologi
- **Frontend** : PWA — HTML, CSS, JavaScript murni (Service Worker + Web App Manifest)
- **Backend**  : REST API **Express.js + Supabase (PostgreSQL)** — folder `bukuku-api/` (Modul 1)
- **Deploy**   : API di Vercel, PWA di hosting statis (GitHub Pages / free.je)

## Struktur
```
.
├── index.html · style.css · app.js · config.js · sw.js · manifest.webmanifest
├── data/data.json        → data cadangan bila API tidak terjangkau
├── icons/
└── bukuku-api/           → REST API Express + Supabase (lihat bukuku-api/README.md)
```

## Memenuhi Ketentuan
| Ketentuan | Pemenuhan |
|---|---|
| API buatan sendiri sesuai Modul 1 | `bukuku-api/` — Express + Supabase, model/controller/router, `.env`, `vercel.json`, CRUD lengkap |
| Bottom Navigation Bar | 5 item: Home · Buku · Penulis · Profil · About (di bawah, semua ukuran layar) |
| Minimal 5 halaman | 7: Home, Daftar Buku, Detail Buku, Daftar Penulis, Detail Penulis, Profil, About |
| Min. 2 halaman utama berisi list, tiap item → detail | Daftar Buku → Detail Buku; Daftar Penulis → Detail Penulis |

## Menjalankan
1. Siapkan & jalankan API → ikuti `bukuku-api/README.md`.
2. Atur `API_URL` di `config.js` (`http://localhost:3000/api` atau URL Vercel).
3. Sajikan frontend lewat server statis (mis. ekstensi *Live Server* VS Code, atau `npx serve`) dan buka di browser.
