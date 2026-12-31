"use client";
import * as React from "react";
import { useLang } from "@/lib/i18n";

const field = "w-full rounded-lg border border-border bg-background px-3 py-2.5 text-base";

export function LeadForm({ preset = "" }: { preset?: string }) {
  const { lang, t, waLink } = useLang();
  const L = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const [country, setCountry] = React.useState("SA");
  const [state, setState] = React.useState<"idle" | "sending" | "done" | "error">("idle");

  const budgets = country === "EG"
    ? [L("أقل من 25,000 ج.م", "Under EGP 25,000"), "25,000 - 60,000 EGP", L("أكثر من 60,000 ج.م", "Over EGP 60,000")]
    : [L("أقل من 2,000 ر.س", "Under SAR 2,000"), "2,000 - 5,000 SAR", L("أكثر من 5,000 ر.س", "Over SAR 5,000")];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") return <p role="status" className="py-10 text-center font-bold">{t("ct_success")}</p>;

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
      <input name="name" required aria-label={t("ct_name")} placeholder={t("ct_name")} className={field} />
      <input name="phone" type="tel" required aria-label={t("ct_phone")} placeholder={t("ct_phone")} className={field} />
      <input name="email" type="email" aria-label={t("ct_email")} placeholder={L("البريد (اختياري)", "Email (optional)")} className={field} />
      <select name="country" aria-label={L("الدولة", "Country")} value={country} onChange={(e) => setCountry(e.target.value)} className={field}>
        <option value="SA">{L("السعودية", "Saudi Arabia")}</option>
        <option value="EG">{L("مصر", "Egypt")}</option>
      </select>
      <select name="service" aria-label={t("ct_service")} defaultValue={preset} className={field}>
        <option value="">{t("ct_service")}</option>
        <option value="ecommerce">{t("ct_service_woo")}</option>
        <option value="custom">{t("ct_service_plugin")}</option>
        <option value="corporate">{t("ct_service_corp")}</option>
        <option value="maintenance">{t("ct_service_maint")}</option>
      </select>
      <select name="budget" aria-label={t("qm_budget")} className={field}>
        <option value="">{t("qm_budget")}</option>
        {budgets.map((b) => <option key={b}>{b}</option>)}
      </select>
      <textarea name="message" required rows={4} aria-label={t("ct_message")} placeholder={t("ct_message")} className={`${field} sm:col-span-2`} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {state === "error" && (
        <p role="alert" className="text-destructive sm:col-span-2">
          {L("تعذر الإرسال. ", "Could not send. ")}
          <a href={waLink} className="underline">{L("راسلنا على واتساب", "Message us on WhatsApp")}</a>
        </p>
      )}
      <button disabled={state === "sending"} className="rounded-lg bg-primary py-3 font-bold text-primary-foreground disabled:opacity-60 sm:col-span-2">
        {state === "sending" ? L("جارٍ الإرسال...", "Sending...") : t("ct_submit")}
      </button>
    </form>
  );
}
