import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { materiSchema } from "@/lib/schemas";
import { requireAdminApi } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const kategori = new URL(request.url).searchParams.get("kategori");
  let query = createAdminClient().from("materi").select("*").order("created_at", { ascending: false });
  if (kategori) query = query.eq("kategori", kategori);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const payload = materiSchema.parse(await request.json());
  const { data, error } = await createAdminClient().from("materi").insert(payload).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
