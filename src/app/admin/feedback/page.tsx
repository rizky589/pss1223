import { Star } from "lucide-react";
import { createAdminClient } from "@/lib/supabase-admin";
import { formatDate } from "@/lib/utils";
import type { Feedback } from "@/types/database";
import { Card } from "@/components/ui/card";
import { DeleteButton } from "@/components/forms/delete-button";

export const dynamic = "force-dynamic";

export default async function AdminFeedback() {
  const { data } = await createAdminClient().from("feedback").select("*").order("created_at", { ascending: false });
  return (
    <div>
      <h1 className="mb-5 text-3xl font-black text-primary">Feedback</h1>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {((data ?? []) as Feedback[]).map((item) => (
          <Card key={item.id} className="card-hover">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="truncate font-black text-primary">{item.nama}</h2>
                <p className="text-sm text-slate-500">
                  {item.instansi} - {formatDate(item.created_at)}
                </p>
              </div>
              <DeleteButton endpoint={`/api/feedback/${item.id}`} label="" />
            </div>
            <div className="mb-3 flex text-orange-400">
              {Array.from({ length: item.rating }, (_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="text-sm leading-6 text-slate-700">{item.pesan}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
