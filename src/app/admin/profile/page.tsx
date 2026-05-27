import { requireUser } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default async function ProfilePage() {
  const { user, profile } = await requireUser();
  return <Card className="max-w-2xl"><h1 className="text-3xl font-black text-primary">Profil Pengguna</h1><div className="mt-6 grid gap-3 text-sm"><p><strong>Email:</strong> {user?.email}</p><p><strong>Nama:</strong> {profile?.full_name ?? "-"}</p><p><strong>Role:</strong> <Badge>{profile?.role ?? "user"}</Badge></p></div></Card>;
}
