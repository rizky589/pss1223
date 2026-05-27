import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <Card className="max-w-3xl">
      <h1 className="text-3xl font-black text-primary">Settings</h1>
      <p className="mt-3 leading-7 text-slate-600">Konfigurasi produksi dilakukan melalui environment Vercel dan Supabase: URL, anon key, service role, storage bucket, serta role admin pada tabel profiles.</p>
      <div className="mt-6 grid gap-3 text-sm">
        <code className="rounded-2xl bg-slate-100 p-3">NEXT_PUBLIC_SUPABASE_URL</code>
        <code className="rounded-2xl bg-slate-100 p-3">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
        <code className="rounded-2xl bg-slate-100 p-3">SUPABASE_SERVICE_ROLE_KEY</code>
      </div>
    </Card>
  );
}
