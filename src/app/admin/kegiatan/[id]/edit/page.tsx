import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase-admin";
import type { Kegiatan } from "@/types/database";
import { KegiatanForm } from "@/components/forms/entity-forms";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function EditKegiatan({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await createAdminClient().from("kegiatan").select("*").eq("id", id).single();
  if (!data) notFound();
  return <Card className="max-w-4xl"><h1 className="mb-5 text-2xl font-black text-primary">Edit Kegiatan</h1><KegiatanForm item={data as Kegiatan} /></Card>;
}
