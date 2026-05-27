import Link from "next/link";
import { AuthForm } from "@/components/forms/auth-form";
import { Card } from "@/components/ui/card";

export default function RegisterPage() {
  return (
    <main className="office-bg flex min-h-screen items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md">
        <p className="text-sm font-bold text-accent-orange">Registrasi</p>
        <h1 className="mt-2 text-3xl font-black text-primary">Buat Akun</h1>
        <p className="mb-6 mt-2 text-sm text-slate-600">Role default adalah user. Admin dapat mengubah role melalui Supabase.</p>
        <AuthForm mode="register" />
        <p className="mt-5 text-center text-sm text-slate-600">Sudah punya akun? <Link className="font-bold text-accent-blue" href="/login">Login</Link></p>
      </Card>
    </main>
  );
}
