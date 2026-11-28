import { BukuModel } from "../models/bukuModel.js";
import { kirimError } from "../middleware/errorHandler.js";

const idValid = (id) => /^\d+$/.test(id);

// Validasi body buku; kembalikan pesan error atau null jika valid
function validasi(body = {}) {
  if (!body.judul || !String(body.judul).trim()) return "Field 'judul' wajib diisi";
  if (!idValid(String(body.penulis_id ?? ""))) return "Field 'penulis_id' wajib berupa angka";
  if (body.tahun !== undefined && body.tahun !== null && !Number.isInteger(Number(body.tahun))) {
    return "Field 'tahun' harus berupa angka";
  }
  return null;
}

const susun = (b) => ({
  judul: b.judul.trim(),
  penulis_id: Number(b.penulis_id),
  genre: b.genre,
  tahun: b.tahun == null ? null : Number(b.tahun),
  sinopsis: b.sinopsis,
});

export const BukuController = {
  async create(req, res) {
    try {
      const pesan = validasi(req.body);
      if (pesan) return res.status(400).json({ error: pesan });
      res.status(201).json(await BukuModel.create(susun(req.body)));
    } catch (error) {
      kirimError(res, error);
    }
  },

  async getAll(req, res) {
    try {
      res.json(await BukuModel.getAll());
    } catch (error) {
      kirimError(res, error);
    }
  },

  async getById(req, res) {
    try {
      if (!idValid(req.params.id)) return res.status(400).json({ error: "ID harus berupa angka" });
      res.json(await BukuModel.getById(req.params.id));
    } catch (error) {
      kirimError(res, error);
    }
  },

  async update(req, res) {
    try {
      if (!idValid(req.params.id)) return res.status(400).json({ error: "ID harus berupa angka" });
      const pesan = validasi(req.body);
      if (pesan) return res.status(400).json({ error: pesan });
      res.json(await BukuModel.update(req.params.id, susun(req.body)));
    } catch (error) {
      kirimError(res, error);
    }
  },

  async remove(req, res) {
    try {
      if (!idValid(req.params.id)) return res.status(400).json({ error: "ID harus berupa angka" });
      res.json(await BukuModel.remove(req.params.id));
    } catch (error) {
      kirimError(res, error);
    }
  },
};
