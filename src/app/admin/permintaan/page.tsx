import Link from "next/link";
import { createAdminClient } from "@/lib/supabase-admin";
import { formatDate } from "@/lib/utils";
import type { PermintaanPembinaan } from "@/types/database";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { DeleteButton } from "@/components/forms/delete-button";

export const dynamic = "force-dynamic";

export default async function AdminPermintaan({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  let query = createAdminClient().from("permintaan_pembinaan").select("*").order("created_at", { ascending: false });
  if (params.status) query = query.eq("status", params.status);
  const { data } = await query;
  const items = (data ?? []) as PermintaanPembinaan[];

  return (
    <div>
      <div className="mb-5">
        <p className="text-sm font-bold text-accent-orange"></p>
        <h1 className="text-3xl font-black text-primary">Permintaan Pembinaan</h1>
      </div>

      <form className="mb-5 flex max-w-md gap-2">
        <Select name="status" defaultValue={params.status ?? ""}>
          <option value="">Semua Status</option>
          <option>Masuk</option>
          <option>Diproses</option>
          <option>Selesai</option>
        </Select>
        <Button variant="accent">Filter</Button>
      </form>

      <Card className="admin-card-highlight border-white/70 bg-white/75 shadow-xl shadow-slate-950/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-3 pr-4 font-black">Nama OPD</th>
                <th className="px-4 py-3 font-black">Topik</th>
                <th className="px-4 py-3 font-black">Status</th>
                <th className="px-4 py-3 font-black">Tanggal</th>
                <th className="py-3 pl-4 text-right font-black">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 transition hover:border-accent-blue/40 hover:bg-white/70">
                  <td className="py-4 pr-4 font-bold text-primary">{item.nama_opd}</td>
                  <td className="px-4 py-4 text-slate-600">{item.topik}</td>
                  <td className="px-4 py-4"><Badge>{item.status}</Badge></td>
                  <td className="px-4 py-4 text-slate-600">{formatDate(item.created_at)}</td>
                  <td className="py-4 pl-4">
                    <div className="flex justify-end gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/admin/permintaan/${item.id}`}>Detail</Link>
                      </Button>
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/admin/permintaan/${item.id}`}>Edit</Link>
                      </Button>
                      <DeleteButton endpoint={`/api/permintaan/${item.id}`} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
