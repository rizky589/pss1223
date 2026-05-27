"use client";

import axios from "axios";
import { Star } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";
import { feedbackSchema } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Values = z.infer<typeof feedbackSchema>;

export function FeedbackForm() {
  const { register, handleSubmit, reset, watch, setValue, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: { rating: 5 }
  });
  const rating = watch("rating");

  async function onSubmit(values: Values) {
    await axios.post("/api/feedback", values);
    toast.success("Terima kasih, feedback Anda sudah kami terima.");
    reset({ rating: 5 });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nama" error={errors.nama?.message}><Input {...register("nama")} /></Field>
        <Field label="Instansi" error={errors.instansi?.message}><Input {...register("instansi")} /></Field>
      </div>
      <div className="grid gap-2 text-sm font-bold text-slate-700">
        Penilaian
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((value) => (
            <button key={value} type="button" aria-label={`${value} bintang`} onClick={() => setValue("rating", value)} className="rounded-xl p-1 text-orange-400 transition hover:scale-110">
              <Star fill={value <= rating ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
      </div>
      <Field label="Pesan / Masukan" error={errors.pesan?.message}><Textarea {...register("pesan")} /></Field>
      <Button disabled={isSubmitting} variant="accent">{isSubmitting ? "Mengirim..." : "Kirim Feedback"}</Button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="grid gap-2 text-sm font-bold text-slate-700">{label}{children}{error && <span className="text-xs text-red-600">{error}</span>}</label>;
}
