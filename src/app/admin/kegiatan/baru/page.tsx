import { KegiatanForm } from "@/components/forms/entity-forms";
import { Card } from "@/components/ui/card";

export default function KegiatanBaru() {
  return <Card className="max-w-4xl"><h1 className="mb-5 text-2xl font-black text-primary">Tambah Kegiatan</h1><KegiatanForm /></Card>;
}
