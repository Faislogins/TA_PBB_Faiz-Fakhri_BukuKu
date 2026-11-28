import { supabase } from "../config/supabaseClient.js";

const KOLOM = "id, judul, genre, tahun, sinopsis, penulis_id, penulis(nama)";

// Ratakan hasil join: { penulis: { nama } }  ->  { penulis: "nama" }
const ratakan = (b) => ({ ...b, penulis: b.penulis?.nama ?? "" });

export const BukuModel = {
  async create({ judul, penulis_id, genre, tahun, sinopsis }) {
    const { data, error } = await supabase
      .from("buku")
      .insert([{ judul, penulis_id, genre, tahun, sinopsis }])
      .select(KOLOM)
      .single();
    if (error) throw error;
    return ratakan(data);
  },

  async getAll() {
    const { data, error } = await supabase
      .from("buku")
      .select(KOLOM)
      .order("judul", { ascending: true });
    if (error) throw error;
    return data.map(ratakan);
  },

  async getById(id) {
    const { data, error } = await supabase
      .from("buku")
      .select(KOLOM)
      .eq("id", id)
      .single();
    if (error) throw error;
    return ratakan(data);
  },

  async update(id, { judul, penulis_id, genre, tahun, sinopsis }) {
    const { data, error } = await supabase
      .from("buku")
      .update({ judul, penulis_id, genre, tahun, sinopsis })
      .eq("id", id)
      .select(KOLOM)
      .single();
    if (error) throw error;
    return ratakan(data);
  },

  async remove(id) {
    const { error } = await supabase.from("buku").delete().eq("id", id);
    if (error) throw error;
    return { message: "Buku berhasil dihapus" };
  },
};
