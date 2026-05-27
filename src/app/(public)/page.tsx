import { createAdminClient, isSupabaseConfigured } from "@/lib/supabase-admin";
import type { Kegiatan } from "@/types/database";
import { HomePageClient } from "@/components/home/home-page-client";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = isSupabaseConfigured() ? createAdminClient() : null;
  const { data: kegiatan } = supabase
    ? await supabase.from("kegiatan").select("*").order("tanggal", { ascending: false }).limit(100)
    : { data: [] };

  return (
    <HomePageClient
      kegiatan={(kegiatan ?? []) as Kegiatan[]}
    />
  );
}
