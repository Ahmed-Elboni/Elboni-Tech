"use client";
import { useLang } from "@/lib/i18n";

const items = [
  [["متجر بطيء على الجوال", "Slow mobile store"], ["نراجع الإضافات والقالب وقاعدة البيانات ونعالج سبب البطء.", "We review plugins, theme and database and fix the cause."]],
  [["الدفع لا يناسب عملاءك", "Checkout does not fit your buyers"], ["نربط مدى وتابي وتمارا في السعودية، وفوري وPaymob في مصر.", "Mada, Tabby and Tamara in KSA; Fawry and Paymob in Egypt."]],
  [["شحن وتشغيل يدوي", "Manual shipping and operations"], ["نبني إضافة تربط متجرك بشركة الشحن أو نظامك المحاسبي.", "A plugin linking your store to carriers or accounting."]],
];

export function Portfolio() {
  const k = useLang().lang === "ar" ? 0 : 1;
  return (
    <section id="portfolio" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold">{["مشاكل نحلها", "Problems we solve"][k]}</h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map(([h, p], i) => (
            <li key={h[1]} className="rounded-xl border border-border bg-card p-6">
              
              <h3 className="font-bold">{h[k]}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{p[k]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
