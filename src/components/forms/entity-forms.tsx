"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import { z } from "zod";
import { materiKategori, opdList, permintaanStatus } from "@/lib/constants";
import { kegiatanSchema, materiSchema, permintaanUpdateSchema } from "@/lib/schemas";
import type { Kegiatan, Materi, PermintaanPembinaan } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type KegiatanValues = z.infer<typeof kegiatanSchema>;
type MateriValues = z.infer<typeof materiSchema>;
type PermintaanValues = z.infer<typeof permintaanUpdateSchema>;

async function uploadFile(file?: File | null, folder = "dokumen") {
  if (!file || file.size === 0) return null;
  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);
  const { data } = await axios.post("/api/upload", body);
  return data.path as string;
}

export function KegiatanForm({ item }: { item?: Kegiatan | null }) {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<KegiatanValues>({
    resolver: zodResolver(kegiatanSchema),
    defaultValues: item ? {
      judul: item.judul,
      deskripsi: item.deskripsi ?? "",
      kabupaten: item.kabupaten,
      tanggal: item.tanggal,
      foto_url: item.foto_url,
      materi_url: item.materi_url
    } : undefined
  });

  async function onSubmit(values: KegiatanValues, event?: React.BaseSyntheticEvent) {
    const form = event?.target as HTMLFormElement;
    const foto = await uploadFile((form.elements.namedItem("foto") as HTMLInputElement)?.files?.[0], "foto");
    const materi = await uploadFile((form.elements.namedItem("materi") as HTMLInputElement)?.files?.[0], "materi");
    const payload = { ...values, foto_url: foto ?? values.foto_url ?? item?.foto_url, materi_url: materi ?? values.materi_url ?? item?.materi_url };
    if (item) await axios.put(`/api/kegiatan/${item.id}`, payload);
    else await axios.post("/api/kegiatan", payload);
    toast.success(item ? "Kegiatan diperbarui." : "Kegiatan ditambahkan.");
    router.push("/admin/kegiatan");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field label="Judul" error={errors.judul?.message}><Input {...register("judul")} /></Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="OPD" error={errors.kabupaten?.message}><Select {...register("kabupaten")} defaultValue={item?.kabupaten ?? ""}><option value="" disabled>Pilih OPD</option>{opdList.map((opd) => <option key={opd}>{opd}</option>)}</Select></Field>
        <Field label="Tanggal" error={errors.tanggal?.message}><Input type="date" {...register("tanggal")} /></Field>
      </div>
      <Field label="Narasi Kegiatan" error={errors.deskripsi?.message}><Textarea {...register("deskripsi")} /></Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Foto dokumentasi"><Input name="foto" type="file" accept="image/*" /></Field>
        <Field label="File materi"><Input name="materi" type="file" accept=".pdf,.ppt,.pptx,.xls,.xlsx,.doc,.docx" /></Field>
      </div>
      <Button disabled={isSubmitting} variant="accent"><Upload size={16} /> {isSubmitting ? "Menyimpan..." : "Simpan Kegiatan"}</Button>
    </form>
  );
}

export function MateriForm({ item }: { item?: Materi | null }) {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<MateriValues>({
    resolver: zodResolver(materiSchema),
    defaultValues: item ? {
      judul: item.judul,
      kategori: item.kategori as (typeof materiKategori)[number],
      deskripsi: item.deskripsi ?? "",
      file_url: item.file_url
    } : undefined
  });

  async function onSubmit(values: MateriValues, event?: React.BaseSyntheticEvent) {
    const form = event?.target as HTMLFormElement;
    const file = await uploadFile((form.elements.namedItem("file") as HTMLInputElement)?.files?.[0], "materi");
    const payload = { ...values, file_url: file ?? values.file_url ?? item?.file_url };
    if (item) await axios.put(`/api/materi/${item.id}`, payload);
    else await axios.post("/api/materi", payload);
    toast.success(item ? "Materi diperbarui." : "Materi ditambahkan.");
    router.push("/admin/materi");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field label="Judul" error={errors.judul?.message}><Input {...register("judul")} /></Field>
      <Field label="Kategori" error={errors.kategori?.message}><Select {...register("kategori")} defaultValue={item?.kategori ?? ""}><option value="" disabled>Pilih kategori</option>{materiKategori.map((k) => <option key={k}>{k}</option>)}</Select></Field>
      <Field label="Deskripsi" error={errors.deskripsi?.message}><Textarea {...register("deskripsi")} /></Field>
      <Field label="File dokumen"><Input name="file" type="file" accept=".pdf,.ppt,.pptx,.xls,.xlsx,.doc,.docx" /></Field>
      <Button disabled={isSubmitting} variant="accent">{isSubmitting ? "Menyimpan..." : "Simpan Materi"}</Button>
    </form>
  );
}

export function PermintaanStatusForm({ item }: { item: PermintaanPembinaan }) {
  const router = useRouter();
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<PermintaanValues>({
    resolver: zodResolver(permintaanUpdateSchema),
    defaultValues: { status: item.status, catatan_admin: item.catatan_admin ?? "" }
  });
  async function onSubmit(values: PermintaanValues) {
    await axios.put(`/api/permintaan/${item.id}`, values);
    toast.success("Status permintaan diperbarui.");
    router.push("/admin/permintaan");
    router.refresh();
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Field label="Status"><Select {...register("status")}>{permintaanStatus.map((s) => <option key={s}>{s}</option>)}</Select></Field>
      <Field label="Catatan admin"><Textarea {...register("catatan_admin")} /></Field>
      <Button disabled={isSubmitting} variant="accent">{isSubmitting ? "Menyimpan..." : "Simpan Status"}</Button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="grid gap-2 text-sm font-bold text-slate-700">{label}{children}{error && <span className="text-xs text-red-600">{error}</span>}</label>;
}
