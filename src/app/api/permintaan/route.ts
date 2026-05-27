import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { permintaanSchema } from "@/lib/schemas";

export async function GET(request: NextRequest) {
  const status = new URL(request.url).searchParams.get("status");
  let query = createAdminClient().from("permintaan_pembinaan").select("*").order("created_at", { ascending: false });
  if (status) query = query.eq("status", status);
  const { data, error } = await query;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";
  let rawPayload: Record<string, unknown>;
  let documentFile: File | null = null;

  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    documentFile = form.get("dokumen") as File | null;
    rawPayload = {
      nama_opd: form.get("nama_opd"),
      kabupaten: form.get("kabupaten"),
      topik: form.get("topik"),
      deskripsi: form.get("deskripsi"),
      narahubung: form.get("narahubung"),
      telepon: form.get("telepon"),
      email_opd: form.get("email_opd")
    };
  } else {
    rawPayload = await request.json();
  }

  const payload = permintaanSchema.parse(rawPayload);
  let dokumen_url: string | null = null;

  if (documentFile && documentFile.size > 0) {
    if (documentFile.type !== "application/pdf") {
      return NextResponse.json({ error: "Dokumen harus berformat PDF." }, { status: 400 });
    }

    if (documentFile.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: "Ukuran dokumen maksimal 10 MB." }, { status: 400 });
    }

    const safeName = documentFile.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const path = `permintaan/${Date.now()}-${safeName}`;
    const { error } = await createAdminClient().storage.from("pss").upload(path, documentFile, {
      contentType: "application/pdf",
      upsert: false
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    dokumen_url = path;
  }

  const { data, error } = await createAdminClient()
    .from("permintaan_pembinaan")
    .insert({ ...payload, dokumen_url, status: "Masuk" })
    .select()
    .single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
