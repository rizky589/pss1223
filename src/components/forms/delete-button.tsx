"use client";

import axios from "axios";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function DeleteButton({ endpoint, label = "Hapus" }: { endpoint: string; label?: string }) {
  const router = useRouter();
  const iconOnly = label.trim().length === 0;

  async function remove() {
    if (!confirm("Hapus data ini?")) return;
    await axios.delete(endpoint);
    toast.success("Data dihapus.");
    router.refresh();
  }

  return (
    <Button
      type="button"
      variant="destructive"
      size="sm"
      onClick={remove}
      aria-label="Hapus data"
      title="Hapus data"
      className={iconOnly ? "h-10 min-h-10 w-10 shrink-0 rounded-full p-0" : undefined}
    >
      {iconOnly ? <Trash2 size={16} /> : label}
    </Button>
  );
}
