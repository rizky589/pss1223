import Link from "next/link";
import Image from "next/image";
import { Download, ImageOff } from "lucide-react";
import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase-admin";
import { formatDate, getPublicUrl } from "@/lib/utils";
import type { Kegiatan } from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const dynamic = "force-dynamic";

export default async function KegiatanPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const page = Number(params.page ?? 1);
  const perPage = 9;
  let data: unknown[] = [];
  let count = 0;
  if (isSupabaseConfigured()) {
    let query = createAdminClient().from("kegiatan").select("*", { count: "exact" }).order("tanggal", { ascending: false });
    if (params.kabupaten) query = query.eq("kabupaten", params.kabupaten);
    if (params.q) query = query.ilike("judul", `%${params.q}%`);
    const result = await query.range((page - 1) * perPage, page * perPage - 1);
    data = result.data ?? [];
    count = result.count ?? 0;
  }
  const totalPages = Math.max(1, Math.ceil(count / perPage));
  const startItem = count === 0 ? 0 : (page - 1) * perPage + 1;
  const endItem = Math.min(page * perPage, count);

  return (
    <main className="bg-[#eef4f3] px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-600">
            Menampilkan <span className="font-bold">{startItem}-{endItem}</span> dari <span className="font-bold">{count}</span> Kegiatan
          </p>
          <form className="flex w-full gap-4 md:w-auto" action="/kegiatan">
            <Input name="q" defaultValue={params.q} placeholder="Cari" className="h-12 w-full rounded-lg bg-white md:w-60" />
            <Button className="h-12 min-w-24 rounded-full bg-[#ffbd20] text-primary hover:bg-[#f4ad00]">CARI</Button>
          </form>
        </div>

        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {((data ?? []) as Kegiatan[]).map((item) => <KegiatanCard key={item.id} item={item} />)}
        </div>
        {totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button key={p} asChild variant={p === page ? "default" : "outline"} size="sm"><Link href={`/kegiatan?page=${p}&q=${params.q ?? ""}`}>{p}</Link></Button>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

function KegiatanCard({ item }: { item: Kegiatan }) {
  const image = getPublicUrl(item.foto_url);
  const materi = getPublicUrl(item.materi_url);
  return (
    <article className="elegant-hover card-border-highlight h-full rounded-[18px] border border-transparent p-2">
      <Link href={`/kegiatan/${item.id}`} className="group block outline-none">
        <MediaBox image={image} title={item.judul} />
        <div className="px-3 py-3">
          <h2 className="line-clamp-2 text-lg font-black leading-tight text-slate-950 group-hover:text-accent-blue">{item.judul}</h2>
          <p className="mt-3 text-sm text-slate-600">
            on <span className="font-black">{formatDate(item.tanggal)}</span>
          </p>
        </div>
      </Link>
      <Button asChild className="mt-3 rounded-full bg-[#ffbd20] px-8 text-primary hover:bg-[#f4ad00]">
        <Link href={materi ?? `/kegiatan/${item.id}`}>
          <Download size={16} /> Unduh Materi
        </Link>
      </Button>
    </article>
  );
}

function MediaBox({ image, title }: { image: string | null; title: string }) {
  if (image) {
    return (
      <Image
        src={image}
        alt={title}
        width={720}
        height={500}
        className="aspect-[1.42/1] w-full rounded-[14px] object-cover transition duration-200 hover:shadow-soft"
      />
    );
  }

  return (
    <div className="flex aspect-[1.42/1] w-full flex-col items-center justify-center rounded-[14px] bg-[#c7c7c7] text-slate-950 transition duration-200 hover:bg-[#bfc5c9]">
      <ImageOff className="h-24 w-24 stroke-[2.5]" />
      <p className="mt-4 text-center text-2xl font-semibold">Dokumentasi Belum Tersedia</p>
    </div>
  );
}
