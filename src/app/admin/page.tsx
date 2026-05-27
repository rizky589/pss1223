import Link from "next/link";
import { createAdminClient } from "@/lib/supabase-admin";
import { formatDate } from "@/lib/utils";
import type { Kegiatan, PermintaanPembinaan } from "@/types/database";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const supabase = createAdminClient();
  const [kegCount, matCount, reqCount, fbCount, kegiatan, permintaan] = await Promise.all([
    supabase.from("kegiatan").select("id", { count: "exact", head: true }),
    supabase.from("materi").select("id", { count: "exact", head: true }),
    supabase.from("permintaan_pembinaan").select("id", { count: "exact", head: true }),
    supabase.from("feedback").select("id", { count: "exact", head: true }),
    supabase.from("kegiatan").select("*").order("tanggal", { ascending: false }).limit(5),
    supabase.from("permintaan_pembinaan").select("*").order("created_at", { ascending: false }).limit(5)
  ]);
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center"><div><h1 className="text-3xl font-black text-primary">Dashboard Admin</h1><p className="text-slate-600"></p></div><Button asChild variant="accent"><Link href="/admin/kegiatan/baru">Tambah Kegiatan</Link></Button></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat label="Kegiatan" value={kegCount.count ?? 0} />
        <Stat label="Materi" value={matCount.count ?? 0} />
        <Stat label="Permintaan" value={reqCount.count ?? 0} />
        <Stat label="Feedback" value={fbCount.count ?? 0} />
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card><h2 className="mb-4 font-black text-primary">Kegiatan Terbaru</h2><Table rows={(kegiatan.data ?? []) as Kegiatan[]} type="kegiatan" /></Card>
        <Card><h2 className="mb-4 font-black text-primary">Permintaan Terbaru</h2><Table rows={(permintaan.data ?? []) as PermintaanPembinaan[]} type="permintaan" /></Card>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return <Card className="card-hover"><div className="text-3xl font-black text-primary">{value}</div><div className="text-sm text-slate-500">{label}</div></Card>;
}

function Table({ rows, type }: { rows: Array<Kegiatan | PermintaanPembinaan>; type: "kegiatan" | "permintaan" }) {
  if (!rows.length) return <p className="text-sm text-slate-500">Belum ada data.</p>;
  return <div className="overflow-x-auto"><table className="w-full text-left text-sm"><tbody>{rows.map((row) => <tr key={row.id} className="border-t"><td className="py-3 font-bold text-primary">{"judul" in row ? row.judul : row.nama_opd}</td><td className="py-3 text-slate-500">{"tanggal" in row ? formatDate(row.tanggal) : row.topik}</td><td className="py-3 text-right"><Badge>{"status" in row ? row.status : type}</Badge></td></tr>)}</tbody></table></div>;
}
