import { RequestForm } from "@/components/forms/request-form";
import { Card } from "@/components/ui/card";

export default function PermintaanPage() {
  return (
    <main className="mx-auto flex max-w-4xl justify-center px-4 py-10">
      <section className="w-full">
        <div className="text-center">
          <h1 className="text-4xl font-black text-primary">Permintaan Pembinaan</h1>
          <p className="mx-auto mt-2 max-w-2xl text-slate-600">Isi formulir berikut. Tim BPS akan menghubungi narahubung dalam 1-3 hari kerja.</p>
        </div>
        <Card className="mx-auto mt-6 max-w-3xl text-left"><RequestForm /></Card>
      </section>
    </main>
  );
}
