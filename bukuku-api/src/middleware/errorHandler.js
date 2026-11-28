// Ubah error Supabase/Postgres menjadi respons HTTP yang rapi.
export function kirimError(res, error) {
  // PGRST116 = data tidak ditemukan (.single() tanpa hasil)
  if (error?.code === "PGRST116") {
    return res.status(404).json({ error: "Data tidak ditemukan" });
  }
  // 23503 = pelanggaran foreign key (mis. penulis_id tidak ada)
  if (error?.code === "23503") {
    return res.status(400).json({ error: "penulis_id tidak valid / tidak ditemukan" });
  }
  console.error(error);
  return res.status(500).json({ error: error?.message || "Terjadi kesalahan pada server" });
}

export function notFound(req, res) {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} tidak ditemukan` });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  // JSON body tidak valid
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Body request bukan JSON yang valid" });
  }
  console.error(err);
  res.status(500).json({ error: "Terjadi kesalahan pada server" });
}
