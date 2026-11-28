// ====== PENGATURAN BUKUKU ======
const CONFIG = {
  // Alamat REST API (Express + Supabase), TANPA garis miring di akhir. Wajib berakhiran /api
  //  - Lokal (npm run dev) : 'http://localhost:3000/api'
  //  - Setelah deploy      : 'https://NAMA-PROYEK-KAMU.vercel.app/api'
  API_URL: 'http://localhost:3000/api',

  // true  : bila API tidak terjangkau, tampilkan data/data.json (ada catatan kuning)
  // false : tampilkan pesan error (pakai ini saat penilaian agar jelas data berasal dari API)
  LOKAL_JIKA_GAGAL: true,

  // Identitas untuk halaman Profil
  PROFILE: {
    nama: 'Faiz Fakhri',
    nim: '21120123140174',
    kelas: 'Prak PPB',
    github: 'github.com/Faislogins/bukuku-pwa'
  }
};
