"use client";
import { useLang } from "@/lib/i18n";

const items = [
  [["نفهم احتياجك", "Discovery"], ["مكالمة قصيرة نحدد فيها المطلوب والأولويات.", "A short call to set scope and priorities."]],
  [["عرض مكتوب", "Written offer"], ["التسليمات والمدة والسعر وعدد التعديلات.", "Deliverables, timeline, price and revisions."]],
  [["تنفيذ ومراجعة", "Build and review"], ["تتابع العمل على نسخة تجريبية قبل الإطلاق.", "You review on a staging site before launch."]],
  [["إطلاق ودعم", "Launch and support"], ["تدريب ودعم فني حسب الباقة.", "Training and support per your package."]],
];

export function Process() {
  const k = useLang().lang === "ar" ? 0 : 1;
  return (
    <section id="process" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold">{["كيف نعمل", "How we work"][k]}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {items.map(([h, p], i) => (
            <li key={h[1]} className="rounded-xl border border-border bg-card p-6">
              <span className="mb-3 block text-2xl font-bold text-primary">{i + 1}</span>
              <h3 className="font-bold">{h[k]}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p[k]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
