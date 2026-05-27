"use client";

import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { z } from "zod";
import { kecamatanList } from "@/lib/constants";
import { permintaanSchema } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type Values = z.infer<typeof permintaanSchema>;

export function RequestForm() {
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(permintaanSchema)
  });

  async function onSubmit(values: Values) {
    if (documentFile) {
      if (documentFile.type !== "application/pdf") {
        toast.error("Dokumen harus berformat PDF.");
        return;
      }

      if (documentFile.size > 10 * 1024 * 1024) {
        toast.error("Ukuran dokumen maksimal 10 MB.");
        return;
      }
    }

    const formData = new FormData();
    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, value ?? "");
    });
    if (documentFile) {
      formData.append("dokumen", documentFile);
    }

    await axios.post("/api/permintaan", formData);
    toast.success("Permintaan pembinaan berhasil dikirim.");
    alert("Berhasil mengajukan permintaan");
    setDocumentFile(null);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nama OPD / Instansi" required error={errors.nama_opd?.message}><Input {...register("nama_opd")} placeholder="Dinas Kesehatan Kab. Labura" /></Field>
        <Field label="Kecamatan" required error={errors.kabupaten?.message}><Select {...register("kabupaten")} defaultValue=""><option value="" disabled>Pilih kecamatan</option>{kecamatanList.map((k) => <option key={k}>{k}</option>)}</Select></Field>
      </div>
      <Field label="Topik / Tema Pembinaan" required error={errors.topik?.message}><Input {...register("topik")} /></Field>
      <Field label="Deskripsi Kebutuhan" error={errors.deskripsi?.message}><Textarea {...register("deskripsi")} /></Field>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nama Narahubung" required error={errors.narahubung?.message}><Input {...register("narahubung")} /></Field>
        <Field label="No. HP / WhatsApp" required error={errors.telepon?.message}><Input {...register("telepon")} /></Field>
      </div>
      <Field label="Email" error={errors.email_opd?.message}><Input type="email" {...register("email_opd")} /></Field>
      <Field label="Unggah Dokumen (PDF maks. 10 MB)">
        <Input
          type="file"
          accept="application/pdf,.pdf"
          onChange={(event) => setDocumentFile(event.target.files?.[0] ?? null)}
        />
      </Field>
      <Button disabled={isSubmitting} variant="accent"><Send size={16} /> {isSubmitting ? "Mengirim..." : "Kirim Permintaan"}</Button>
    </form>
  );
}

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-bold text-slate-700">
      <span>
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </span>
      {children}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </label>
  );
}
