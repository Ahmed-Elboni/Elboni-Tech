"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, X, Building2, ShoppingBag, ShieldCheck, Sparkles, Clock } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./advantage";
import { useQuoteModal } from "@/lib/quote-modal";

interface Pkg {
  id: string;
  icon: React.ElementType;
  egp: string;
  sar: string;
  usd: string;
  perKey: string;
  popular?: boolean;
  accent: "cyan" | "orange";
}

const packages: Pkg[] = [
  {
    id: "1",
    icon: Building2,
    egp: "18,000",
    sar: "1,400",
    usd: "370",
    perKey: "pr_per_project",
    accent: "cyan",
  },
  {
    id: "2",
    icon: ShoppingBag,
    egp: "45,000",
    sar: "3,500",
    usd: "930",
    perKey: "pr_per_project",
    popular: true,
    accent: "orange",
  },
  {
    id: "3",
    icon: ShieldCheck,
    egp: "3,000",
    sar: "230",
    usd: "60",
    perKey: "pr_per_month",
    accent: "cyan",
  },
];

export function Pricing() {
  const { t, lang } = useLang();
  const { open } = useQuoteModal();

  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute end-1/4 top-1/4 h-72 w-72 rounded-full bg-orange/10 blur-3xl" />
        <div className="absolute start-1/4 bottom-1/4 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t("pr_kicker")}
          title={t("pr_title")}
          sub={t("pr_sub")}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {packages.map((pkg, i) => {
            const isPopular = pkg.popular;
            const isCyan = pkg.accent === "cyan";
            const included = t(`pr_${pkg.id}_included`).split("|");
            const excluded = t(`pr_${pkg.id}_excluded`).split("|");
            const who = t(`pr_${pkg.id}_who`);
            const timeline = t(`pr_${pkg.id}_timeline`);
            const cta = t(`pr_${pkg.id}_cta`);
            const name = t(`pr_${pkg.id}_name`);
            const tagline = t(`pr_${pkg.id}_tagline`);

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className={`relative ${isPopular ? "lg:-mt-4 lg:mb-4" : ""}`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 start-1/2 z-10 -translate-x-1/2 rtl:translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange to-amber-500 px-3 py-1 text-xs font-bold text-orange-foreground shadow-[0_0_20px_-2px_rgba(236,72,153,0.7)]">
                      <Sparkles className="h-3.5 w-3.5" />
                      {t("pr_popular")}
                    </span>
                  </div>
                )}

                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                    isPopular
                      ? "glass-strong border-2 border-orange/40 shadow-2xl shadow-orange/10 glow-orange"
                      : "glass border-gradient hover:border-cyan/30"
                  }`}
                >
                  {/* glow */}
                  <div
                    className={`pointer-events-none absolute -end-20 -top-20 h-40 w-40 rounded-full blur-3xl ${
                      isCyan ? "bg-cyan/15" : "bg-orange/20"
                    }`}
                  />

                  {/* Icon */}
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1 ${
                      isCyan
                        ? "bg-cyan/10 text-cyan ring-cyan/30"
                        : "bg-orange/10 text-orange ring-orange/30"
                    }`}
                  >
                    <pkg.icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground">
                    {name}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                    {tagline}
                  </p>

                  {/* Who is it for */}
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground/90">
                    {who}
                  </p>

                  {/* Price — EGP primary, SAR/USD secondary */}
                  <div className="mt-5">
                    <p className="text-xs font-medium text-muted-foreground">
                      {t("pr_starts")}
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-1.5">
                      <span
                        className={`text-4xl font-extrabold leading-none sm:text-[2.75rem] ${
                          isCyan ? "text-gradient-cyan" : "text-gradient-orange"
                        }`}
                      >
                        {pkg.egp}
                      </span>
                      <span className="text-lg font-bold text-foreground">
                        {t("pr_egp")}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {t(pkg.perKey)}
                    </p>

                    {/* Secondary currencies + Timeline */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        <span className="opacity-60">~</span>
                        <span className="font-semibold text-foreground/80">{pkg.sar}</span>
                        {t("pr_sar")}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        <span className="opacity-60">~</span>
                        <span className="font-semibold text-foreground/80">${pkg.usd}</span>
                        {t("pr_usd")}
                      </span>
                      <span className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold ${
                        isCyan
                          ? "border-cyan/20 bg-cyan/5 text-cyan"
                          : "border-orange/20 bg-orange/5 text-orange"
                      }`}>
                        <Clock className="h-3 w-3" />
                        {timeline}
                      </span>
                    </div>
                  </div>

                  {/* Included */}
                  <div className="mt-5">
                    <p className={`mb-2.5 text-xs font-bold uppercase tracking-wider ${
                      isCyan ? "text-cyan" : "text-orange"
                    }`}>
                      {t("pr_included_label")}
                    </p>
                    <ul className="space-y-2">
                      {included.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-sm">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                              isCyan ? "bg-cyan/15 text-cyan" : "bg-orange/15 text-orange"
                            }`}
                          >
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          <span className="text-muted-foreground">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Not included */}
                  <div className="mt-4">
                    <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted-foreground/60">
                      {t("pr_excluded_label")}
                    </p>
                    <ul className="space-y-1.5">
                      {excluded.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-xs">
                          <span className="mt-0.5 flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full bg-white/5 text-muted-foreground/50">
                            <X className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          <span className="text-muted-foreground/60">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA — package-specific text */}
                  <Button
                    onClick={() => open(pkg.id === "1" ? "corporate" : pkg.id === "2" ? "ecommerce" : "maintenance")}
                    className={`mt-6 w-full ${
                      isPopular
                        ? "bg-gradient-to-r from-orange to-amber-500 text-orange-foreground shadow-[0_0_24px_-4px_rgba(236,72,153,0.7)] hover:shadow-[0_0_32px_-2px_rgba(236,72,153,0.9)]"
                        : "bg-gradient-to-r from-cyan to-cyan/80 text-cyan-foreground shadow-[0_0_20px_-6px_rgba(139,92,246,0.6)] hover:shadow-[0_0_28px_-4px_rgba(139,92,246,0.8)]"
                    }`}
                  >
                    {cta}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Honest note per Launch Kit 2.9 */}
        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          {t("pr_note")}
        </p>
      </div>
    </section>
  );
}
