"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function DeleteButton({ endpoint, label = "Hapus" }: { endpoint: string; label?: string }) {
  const router = useRouter();
  async function remove() {
    if (!confirm("Hapus data ini?")) return;
    await axios.delete(endpoint);
    toast.success("Data dihapus.");
    router.refresh();
  }
  return <Button type="button" variant="destructive" size="sm" onClick={remove}>{label}</Button>;
}
