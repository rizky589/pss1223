import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase-admin";
import { feedbackSchema } from "@/lib/schemas";

export async function GET() {
  const { data, error } = await createAdminClient().from("feedback").select("*").order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function POST(request: NextRequest) {
  const payload = feedbackSchema.parse(await request.json());
  const { data, error } = await createAdminClient().from("feedback").insert(payload).select().single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
