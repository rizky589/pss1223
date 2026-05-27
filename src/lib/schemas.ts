import { z } from "zod";
import { kecamatanList, materiKategori, permintaanStatus } from "./constants";

export const authSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Minimal 6 karakter"),
  full_name: z.string().min(2, "Nama wajib diisi").optional()
});

export const kegiatanSchema = z.object({
  judul: z.string().min(3, "Judul wajib diisi"),
  deskripsi: z.string().optional(),
  kabupaten: z.string().min(1, "OPD wajib dipilih"),
  tanggal: z.string().min(1, "Tanggal wajib diisi"),
  foto_url: z.string().optional().nullable(),
  materi_url: z.string().optional().nullable()
});

export const materiSchema = z.object({
  judul: z.string().min(3, "Judul wajib diisi"),
  kategori: z.enum(materiKategori),
  deskripsi: z.string().optional(),
  file_url: z.string().optional().nullable()
});

export const permintaanSchema = z.object({
  nama_opd: z.string().min(3, "Nama OPD wajib diisi"),
  kabupaten: z.enum(kecamatanList),
  topik: z.string().min(3, "Topik wajib diisi"),
  deskripsi: z.string().optional(),
  narahubung: z.string().min(2, "Narahubung wajib diisi"),
  telepon: z.string().min(8, "Nomor telepon wajib diisi"),
  email_opd: z.string().email("Email tidak valid").optional().or(z.literal("")),
  dokumen_url: z.string().optional().nullable()
});

export const permintaanUpdateSchema = z.object({
  status: z.enum(permintaanStatus),
  catatan_admin: z.string().optional()
});

export const feedbackSchema = z.object({
  nama: z.string().min(2, "Nama wajib diisi"),
  instansi: z.string().optional(),
  pesan: z.string().min(5, "Pesan terlalu pendek"),
  rating: z.number().min(1).max(5)
});
