import { NextResponse } from "next/server";
import { createClient } from "./supabase-server";

export async function requireAdminApi() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data } = await supabase.from("profiles").select("role").eq("id", user.id).single();
  if (data?.role !== "admin") return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  return null;
}
