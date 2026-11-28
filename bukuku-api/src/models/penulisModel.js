import { supabase } from "../config/supabaseClient.js";

export const PenulisModel = {
  async create({ nama, biografi, negara }) {
    const { data, error } = await supabase
      .from("penulis")
      .insert([{ nama, biografi, negara }])
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async getAll() {
    const { data, error } = await supabase
      .from("penulis")
      .select("id, nama, biografi, negara")
      .order("nama", { ascending: true });
    if (error) throw error;
    return data;
  },

  // Detail penulis + daftar buku miliknya
  async getById(id) {
    const { data, error } = await supabase
      .from("penulis")
      .select("id, nama, biografi, negara, buku(id, judul, genre, tahun)")
      .eq("id", id)
      .order("tahun", { referencedTable: "buku", ascending: true })
      .single();
    if (error) throw error;
    return data;
  },

  async update(id, { nama, biografi, negara }) {
    const { data, error } = await supabase
      .from("penulis")
      .update({ nama, biografi, negara })
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id) {
    const { error } = await supabase.from("penulis").delete().eq("id", id);
    if (error) throw error;
    return { message: "Penulis berhasil dihapus" };
  },
};
