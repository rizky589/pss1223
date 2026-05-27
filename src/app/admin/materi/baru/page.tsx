import { MateriForm } from "@/components/forms/entity-forms";
import { Card } from "@/components/ui/card";

export default function MateriBaru() {
  return <Card className="max-w-3xl"><h1 className="mb-5 text-2xl font-black text-primary">Tambah Materi</h1><MateriForm /></Card>;
}
