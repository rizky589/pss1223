import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase-admin";
import { formatDate, getPublicUrl } from "@/lib/utils";
import type { PermintaanPembinaan } from "@/types/database";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PermintaanStatusForm } from "@/components/forms/entity-forms";

export const dynamic = "force-dynamic";

export default async function DetailPermintaan({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await createAdminClient().from("permintaan_pembinaan").select("*").eq("id", id).single();
  if (!data) notFound();
  const item = data as PermintaanPembinaan;
  const documentUrl = getPublicUrl(item.dokumen_url);
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
      <Card>
        <Badge>{item.status}</Badge>
        <h1 className="mt-3 text-3xl font-black text-primary">{item.nama_opd}</h1>
        <dl className="mt-6 grid gap-4 text-sm md:grid-cols-2">
          <Info label="Topik" value={item.topik} /><Info label="Kecamatan" value={item.kabupaten} /><Info label="Narahubung" value={item.narahubung} /><Info label="Telepon" value={item.telepon} /><Info label="Email" value={item.email_opd ?? "-"} /><Info label="Tanggal" value={formatDate(item.created_at)} />
        </dl>
        <p className="mt-6 whitespace-pre-line leading-7 text-slate-700">{item.deskripsi}</p>
        {documentUrl && (
          <Button asChild className="mt-6" variant="outline">
            <a href={documentUrl} target="_blank" rel="noreferrer">Lihat Dokumen PDF</a>
          </Button>
        )}
      </Card>
      <Card><h2 className="mb-4 font-black text-primary">Update Status</h2><PermintaanStatusForm item={item} /></Card>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div><dt className="text-slate-500">{label}</dt><dd className="font-bold text-primary">{value}</dd></div>;
}
