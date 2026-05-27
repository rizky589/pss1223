import Link from "next/link";
import { createAdminClient } from "@/lib/supabase-admin";
import { formatDate } from "@/lib/utils";
import type { Kegiatan } from "@/types/database";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DeleteButton } from "@/components/forms/delete-button";

export const dynamic = "force-dynamic";

export default async function AdminKegiatan() {
  const { data } = await createAdminClient().from("kegiatan").select("*").order("tanggal", { ascending: false });
  const items = (data ?? []) as Kegiatan[];

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-accent-orange"></p>
          <h1 className="text-3xl font-black text-primary">Kegiatan</h1>
        </div>
        <Button asChild variant="accent">
          <Link href="/admin/kegiatan/baru">Tambah</Link>
        </Button>
      </div>

      <Card className="admin-card-highlight border-white/70 bg-white/75 shadow-xl shadow-slate-950/5">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                <th className="py-3 pr-4 font-black">Judul</th>
                <th className="px-4 py-3 font-black">OPD</th>
                <th className="px-4 py-3 font-black">Tanggal</th>
                <th className="py-3 pl-4 text-right font-black">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-slate-100 transition hover:border-accent-blue/40 hover:bg-white/70">
                  <td className="py-4 pr-4 font-bold text-primary">{item.judul}</td>
                  <td className="px-4 py-4 text-slate-600">{item.kabupaten}</td>
                  <td className="px-4 py-4 text-slate-600">{formatDate(item.tanggal)}</td>
                  <td className="py-4 pl-4">
                    <div className="flex justify-end gap-2">
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/admin/kegiatan/${item.id}/edit`}>Edit</Link>
                      </Button>
                      <DeleteButton endpoint={`/api/kegiatan/${item.id}`} />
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
