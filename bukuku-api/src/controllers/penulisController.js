import { PenulisModel } from "../models/penulisModel.js";
import { kirimError } from "../middleware/errorHandler.js";

const idValid = (id) => /^\d+$/.test(id);

export const PenulisController = {
  async create(req, res) {
    try {
      const { nama, biografi, negara } = req.body ?? {};
      if (!nama || !String(nama).trim()) {
        return res.status(400).json({ error: "Field 'nama' wajib diisi" });
      }
      const data = await PenulisModel.create({ nama: nama.trim(), biografi, negara });
      res.status(201).json(data);
    } catch (error) {
      kirimError(res, error);
    }
  },

  async getAll(req, res) {
    try {
      res.json(await PenulisModel.getAll());
    } catch (error) {
      kirimError(res, error);
    }
  },

  async getById(req, res) {
    try {
      if (!idValid(req.params.id)) return res.status(400).json({ error: "ID harus berupa angka" });
      res.json(await PenulisModel.getById(req.params.id));
    } catch (error) {
      kirimError(res, error);
    }
  },

  async update(req, res) {
    try {
      if (!idValid(req.params.id)) return res.status(400).json({ error: "ID harus berupa angka" });
      const { nama, biografi, negara } = req.body ?? {};
      if (!nama || !String(nama).trim()) {
        return res.status(400).json({ error: "Field 'nama' wajib diisi" });
      }
      res.json(await PenulisModel.update(req.params.id, { nama: nama.trim(), biografi, negara }));
    } catch (error) {
      kirimError(res, error);
    }
  },

  async remove(req, res) {
    try {
      if (!idValid(req.params.id)) return res.status(400).json({ error: "ID harus berupa angka" });
      res.json(await PenulisModel.remove(req.params.id));
    } catch (error) {
      kirimError(res, error);
    }
  },
};
