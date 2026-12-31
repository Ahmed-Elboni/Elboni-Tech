"use client";
import * as React from "react";
import { useLang } from "@/lib/i18n";
import { useQuoteModal } from "@/lib/quote-modal";
import { useLegalModal } from "./legal-modal";
import { LeadForm } from "./lead-form";

type Market = "SA" | "EG";
const wrap = "mx-auto max-w-6xl px-5";
const btn = "inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground";

export function Site() {
  const { lang, toggle, t, waLink, phoneDisplay } = useLang();
  const { open } = useQuoteModal();
  const legal = useLegalModal();
  const [market, setMarket] = React.useState<Market>("SA");
  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const sa = market === "SA";
  const cur = sa ? L("ر.س", "SAR") : L("ج.م", "EGP");

  const Switch = () => (
    <div className="inline-flex rounded-md border border-border bg-background p-1">
      {(["SA", "EG"] as Market[]).map((m) => (
        <button key={m} onClick={() => setMarket(m)} aria-pressed={market === m}
          className={`rounded px-4 py-1.5 text-sm font-semibold ${market === m ? "bg-foreground text-background" : ""}`}>
          {m === "SA" ? L("السعودية", "Saudi Arabia") : L("مصر", "Egypt")}
        </button>
      ))}
    </div>
  );

  // Every section shares one layout: title column, then content column
  const Section = ({ id, title, note, children }: { id: string; title: string; note?: string; children: React.ReactNode }) => (
    <section id={id} className="border-t border-border py-16 sm:py-24">
      <div className={`${wrap} grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-16`}>
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          {note && <p className="mt-3 leading-relaxed text-muted-foreground">{note}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );

  const rows = (list: string[][]) => (
    <dl className="divide-y divide-border border-y border-border">
      {list.map(([h, p]) => (
        <div key={h} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr]">
          <dt className="font-bold">{h}</dt>
          <dd className="leading-relaxed text-muted-foreground">{p}</dd>
        </div>
      ))}
    </dl>
  );

  const nav = [["services", t("nav_services")], ["pricing", t("nav_pricing")], ["faq", t("nav_faq")], ["contact", t("nav_contact")]];
  const plans = [
    { n: 1, id: "corporate", sa: "1,400", eg: "18,000" },
    { n: 2, id: "ecommerce", sa: "3,500", eg: "45,000" },
    { n: 3, id: "maintenance", sa: "230", eg: "3,000" },
  ];
  const methods = sa ? ["مدى | mada", "Tabby", "Tamara"] : ["Fawry", "Paymob", "ValU"];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className={`${wrap} flex h-16 items-center justify-between gap-4`}>
          <a href="#home" className="text-lg font-bold" dir="ltr">ElBoni<span className="text-primary">Tech</span></a>
          <nav className="hidden gap-7 text-sm font-medium md:flex">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-primary">{label}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <button onClick={toggle} className="px-2 text-sm font-semibold">{t("lang_label")}</button>
            <button onClick={() => open()} className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">{t("nav_get_quote")}</button>
          </div>
        </div>
      </header>

      <main id="home">
        <div className={`${wrap} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]`}>
          <div>
            <h1 className="text-4xl font-bold leading-snug sm:text-5xl sm:leading-snug">
              {L("متجرك الإلكتروني، مبني ليُتمّ العميل الدفع", "Your online store, built so customers finish paying")}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {L("متاجر ومواقع WordPress وWooCommerce للسعودية ومصر، بسعر ونطاق مكتوبين قبل أن نبدأ.", "WordPress and WooCommerce for Saudi Arabia and Egypt, with price and scope in writing before we start.")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button onClick={() => open()} className={btn}>{t("nav_get_quote")}</button>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline underline-offset-4">{t("ct_whatsapp")}</a>
            </div>
          </div>
          <div className="rounded-xl bg-secondary p-5 sm:p-7">
            <Switch />
            <div className="mt-5 rounded-lg border border-border bg-card p-5">
              <p className="font-bold">{L("إتمام الطلب (مثال توضيحي)", "Checkout (illustration)")}</p>
              <p className="mt-4 flex justify-between border-b border-dashed border-border pb-4"><span>{L("الإجمالي", "Total")}</span><b>{sa ? "240" : "1,250"} {cur}</b></p>
              <ul className="mt-4 space-y-2">
                {methods.map((m, i) => (
                  <li key={m} className={`flex items-center gap-3 rounded-md border p-3 ${i ? "border-border" : "border-primary bg-secondary"}`}>
                    <span className={`h-4 w-4 rounded-full border-4 ${i ? "border-border" : "border-primary"}`} />
                    <span dir="ltr">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Section id="services" title={t("nav_services")}>
          {rows([1, 2, 3, 4].map((n) => [t(`svc_${n}_title`), t(`svc_${n}_desc`)]))}
        </Section>

        <Section id="process" title={L("كيف نعمل", "How we work")}>
          <ol className="grid gap-6 sm:grid-cols-4">
            {[L("نفهم احتياجك", "Discovery"), L("عرض مكتوب", "Written offer"), L("تنفيذ ومراجعة", "Build and review"), L("إطلاق ودعم", "Launch and support")].map((s, i) => (
              <li key={s} className="border-t-2 border-primary pt-4 font-semibold"><span className="block text-primary">{i + 1}</span>{s}</li>
            ))}
          </ol>
        </Section>

        <Section id="pricing" title={t("nav_pricing")} note={t("pr_note")}>
          <Switch />
          <div className="mt-6 divide-y divide-border border-y border-border">
            {plans.map((p) => (
              <div key={p.id} className="grid gap-4 py-7 sm:grid-cols-[1fr_auto]">
                <div>
                  <h3 className="text-lg font-bold">{t(`pr_${p.n}_name`)}</h3>
                  <p className="mt-1 text-muted-foreground">{t(`pr_${p.n}_who`)}</p>
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-semibold text-primary">{t("pr_included_label")}</summary>
                    <ul className="mt-2 list-disc ps-5 text-sm leading-loose">{t(`pr_${p.n}_included`).split("|").map((x) => <li key={x}>{x}</li>)}</ul>
                  </details>
                </div>
                <div className="sm:text-end">
                  <p className="text-sm text-muted-foreground">{t("pr_starts")}</p>
                  <p className="text-2xl font-bold">{sa ? p.sa : p.eg} {cur}</p>
                  {p.n === 3 && <p className="text-sm">{t("pr_per_month")}</p>}
                  <button onClick={() => open(p.id)} className="mt-2 text-sm font-semibold text-primary underline underline-offset-4">{t("pr_custom_quote")}</button>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="faq" title={t("nav_faq")}>
          {rows([
            [L("كيف يتم الدفع؟", "How do payments work?"), L("على مراحل مرتبطة بتسليمات محددة في العرض المكتوب.", "In milestones tied to deliverables in the written offer.")],
            [L("كم يستغرق المتجر؟", "How long does a store take?"), L("المدة الإرشادية من 4 إلى 6 أسابيع حسب النطاق.", "Usually 4 to 6 weeks, depending on scope.")],
            [L("ماذا لو طلبت تعديلاً إضافياً؟", "What about extra changes?"), L("ما يخرج عن النطاق المتفق عليه يُسعّر منفصلاً.", "Work outside the agreed scope is priced separately.")],
          ])}
        </Section>

        <Section id="contact" title={L("حدّثنا عن مشروعك", "Tell us about your project")} note={t("ct_sub")}>
          <LeadForm />
        </Section>
      </main>

      <footer className="bg-foreground py-10 text-background">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 text-sm`}>
          <p>© {new Date().getFullYear()} ElBoni Tech</p>
          <a href={waLink} dir="ltr">{phoneDisplay}</a>
          <a href="mailto:hello@elboni.tech">hello@elboni.tech</a>
          <span className="flex gap-4">
            <button onClick={() => legal.open("privacy")}>{t("footer_privacy")}</button>
            <button onClick={() => legal.open("terms")}>{t("footer_terms")}</button>
          </span>
        </div>
      </footer>
    </>
  );
}
