import { Download, FileText } from "lucide-react";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase-admin";
import { formatDate, getPublicUrl } from "@/lib/utils";
import type { Materi } from "@/types/database";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export async function MateriList({ kategori, title }: { kategori: string; title: string }) {
  const { data } = isSupabaseConfigured()
    ? await createAdminClient().from("materi").select("*").eq("kategori", kategori).order("created_at", { ascending: false })
    : { data: [] };
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-4xl font-black text-primary">{title}</h1>
      <p className="mt-2 text-slate-600">Dokumen resmi untuk mendukung pembinaan statistik sektoral.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {((data ?? []) as Materi[]).map((item) => {
          const file = getPublicUrl(item.file_url);
          return <Card key={item.id} className="card-hover"><FileText className="text-accent-blue" /><h2 className="mt-4 font-black text-primary">{item.judul}</h2><p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{item.deskripsi}</p><p className="mt-4 text-xs text-slate-500">{formatDate(item.created_at)}</p>{file && <Button asChild variant="accent" className="mt-5"><a href={file} target="_blank"><Download size={16} /> Unduh</a></Button>}</Card>;
        })}
      </div>
    </main>
  );
}
