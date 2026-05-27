import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase-admin";
import { formatDate, getPublicUrl } from "@/lib/utils";
import type { Kegiatan } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function KegiatanDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await createAdminClient().from("kegiatan").select("*").eq("id", id).single();
  if (!data) notFound();
  const item = data as Kegiatan;
  const image = getPublicUrl(item.foto_url);
  const materi = getPublicUrl(item.materi_url);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <Button asChild variant="ghost" className="mb-4"><Link href="/kegiatan"><ArrowLeft size={16} /> Kembali</Link></Button>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <section>
          {image ? <Image src={image} alt={item.judul} width={1100} height={680} priority className="aspect-video rounded-3xl object-cover shadow-soft" /> : <div className="flex aspect-video items-center justify-center rounded-3xl bg-slate-100 text-slate-400">Dokumentasi belum tersedia</div>}
          <div className="mt-6">
            <Badge>{item.kabupaten}</Badge>
            <h1 className="mt-3 text-3xl font-black text-primary md:text-5xl">{item.judul}</h1>
            <p className="mt-3 text-slate-500">{formatDate(item.tanggal)} {item.created_by ? `oleh ${item.created_by}` : ""}</p>
            <p className="mt-6 whitespace-pre-line leading-8 text-slate-700">{item.deskripsi || "Deskripsi belum tersedia."}</p>
          </div>
        </section>
        <aside className="space-y-4">
          <Card><h2 className="font-black text-primary">Informasi</h2><dl className="mt-4 grid gap-3 text-sm"><div><dt className="text-slate-500">OPD</dt><dd className="font-bold">{item.kabupaten}</dd></div><div><dt className="text-slate-500">Tanggal</dt><dd className="font-bold">{formatDate(item.tanggal)}</dd></div></dl>{materi && <Button asChild variant="accent" className="mt-5 w-full"><a href={materi} target="_blank"><Download size={16} /> Unduh Materi</a></Button>}</Card>
          <Card><h2 className="font-black text-primary">Butuh Pembinaan?</h2><p className="mt-2 text-sm leading-6 text-slate-600">Ajukan pendampingan untuk OPD Anda.</p><Button asChild className="mt-5 w-full"><Link href="/permintaan-pembinaan">Ajukan Sekarang</Link></Button></Card>
        </aside>
      </div>
    </main>
  );
}
