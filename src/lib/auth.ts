import { redirect } from "next/navigation";
import { createClient } from "./supabase-server";
import { isSupabaseConfigured } from "./supabase-admin";
import type { Profile } from "@/types/database";

export async function getSessionProfile() {
  if (!isSupabaseConfigured()) return { user: null, profile: null as Profile | null };
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null as Profile | null };

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  return { user, profile: profile as Profile | null };
}

export async function requireUser() {
  const session = await getSessionProfile();
  if (!session.user) redirect("/login");
  return session;
}

export async function requireAdmin() {
  const session = await requireUser();
  if (session.profile?.role !== "admin") redirect("/");
  return session;
}
