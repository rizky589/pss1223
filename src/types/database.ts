export type Role = "admin" | "user";

export type Profile = {
  id: string;
  full_name: string | null;
  role: Role;
  avatar_url: string | null;
  created_at: string;
};

export type Kegiatan = {
  id: string;
  judul: string;
  deskripsi: string | null;
  kabupaten: string;
  tanggal: string;
  foto_url: string | null;
  materi_url: string | null;
  created_by: string | null;
  created_at: string;
};

export type Materi = {
  id: string;
  judul: string;
  kategori: "Panduan Narasi" | "Materi EPSS";
  deskripsi: string | null;
  file_url: string | null;
  created_at: string;
};

export type PermintaanPembinaan = {
  id: string;
  nama_opd: string;
  kabupaten: string;
  topik: string;
  deskripsi: string | null;
  narahubung: string;
  telepon: string;
  email_opd: string | null;
  dokumen_url: string | null;
  status: "Masuk" | "Diproses" | "Selesai";
  catatan_admin: string | null;
  created_at: string;
};

export type Feedback = {
  id: string;
  nama: string;
  instansi: string | null;
  pesan: string;
  rating: number;
  created_at: string;
};
