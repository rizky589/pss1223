import { FeedbackForm } from "@/components/forms/feedback-form";
import { Card } from "@/components/ui/card";

export default function FeedbackPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-4xl font-black text-primary">Feedback</h1>
      <p className="mt-2 text-slate-600">Berikan masukan untuk peningkatan layanan pembinaan statistik sektoral.</p>
      <Card className="mt-6"><FeedbackForm /></Card>
    </main>
  );
}
