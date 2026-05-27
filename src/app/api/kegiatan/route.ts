import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { kegiatanSchema } from "@/lib/schemas";
import { requireAdminApi } from "@/lib/api-auth";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = Number(searchParams.get("page") ?? 1);
  const perPage = Number(searchParams.get("perPage") ?? 9);
  let query = createAdminClient().from("kegiatan").select("*", { count: "exact" }).order("tanggal", { ascending: false });
  if (searchParams.get("kabupaten")) query = query.eq("kabupaten", searchParams.get("kabupaten"));
  if (searchParams.get("q")) query = query.ilike("judul", `%${searchParams.get("q")}%`);
  const from = (page - 1) * perPage;
  const { data, error, count } = await query.range(from, from + perPage - 1);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ data, count, page, perPage });
}

export async function POST(request: NextRequest) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const payload = kegiatanSchema.parse(await request.json());
  const { data, error } = await createAdminClient().from("kegiatan").insert(payload).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
