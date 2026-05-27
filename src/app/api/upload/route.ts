import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { requireAdminApi } from "@/lib/api-auth";

export async function POST(request: NextRequest) {
  const denied = await requireAdminApi();
  if (denied) return denied;
  const form = await request.formData();
  const file = form.get("file") as File | null;
  const folder = String(form.get("folder") ?? "dokumen");
  if (!file) return NextResponse.json({ error: "File tidak ditemukan." }, { status: 400 });

  const ext = file.name.split(".").pop();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const path = `${folder}/${Date.now()}-${safeName}`;
  const { error } = await createAdminClient().storage.from("pss").upload(path, file, {
    contentType: file.type || `application/${ext}`,
    upsert: false
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ path });
}
