"use client";
import { useLang } from "@/lib/i18n";
import { useQuoteModal } from "@/lib/quote-modal";

export function Hero() {
  const { lang, t, waLink } = useLang();
  const { open } = useQuoteModal();
  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);
  return (
    <section id="home" className="border-b border-border bg-secondary pb-16 pt-32">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="max-w-3xl text-4xl font-bold leading-snug sm:text-5xl sm:leading-snug">
          {L("متجر إلكتروني سريع يقبل طرق الدفع التي يستخدمها عملاؤك", "A fast online store that takes the payments your customers use")}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {L("نطوّر متاجر ومواقع WordPress وWooCommerce للسوقين السعودي والمصري، بنطاق وسعر مكتوبين قبل البدء.", "WordPress and WooCommerce for Saudi Arabia and Egypt, with scope and price in writing before we start.")}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => open()} className="rounded-lg bg-primary px-6 py-3 font-bold text-primary-foreground">{t("nav_get_quote")}</button>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-primary px-6 py-3 font-bold text-primary">{t("ct_whatsapp")}</a>
        </div>
        <dl className="mt-12 grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
          <div><dt className="font-bold">{L("السعودية", "Saudi Arabia")}</dt><dd className="text-muted-foreground">{L("مدى، تابي، تمارا، وفوترة ZATCA", "Mada, Tabby, Tamara, ZATCA invoicing")}</dd></div>
          <div><dt className="font-bold">{L("مصر", "Egypt")}</dt><dd className="text-muted-foreground">{L("فوري، Paymob، وربط شركات الشحن", "Fawry, Paymob, shipping carriers")}</dd></div>
        </dl>
      </div>
    </section>
  );
}
