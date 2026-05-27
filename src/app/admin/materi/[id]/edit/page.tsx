import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase-admin";
import type { Materi } from "@/types/database";
import { MateriForm } from "@/components/forms/entity-forms";
import { Card } from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function EditMateri({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data } = await createAdminClient().from("materi").select("*").eq("id", id).single();
  if (!data) notFound();
  return <Card className="max-w-3xl"><h1 className="mb-5 text-2xl font-black text-primary">Edit Materi</h1><MateriForm item={data as Materi} /></Card>;
}
