"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Puzzle, Building2, Wrench, ArrowRight, ArrowLeft } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./advantage";
import { useQuoteModal } from "@/lib/quote-modal";

export function Services() {
  const { t, lang } = useLang();
  const { open } = useQuoteModal();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const services = [
    {
      icon: ShoppingCart,
      title: t("svc_1_title"),
      desc: t("svc_1_desc"),
      tags: ["WooCommerce", "Mada", "Tabby", "Tamara"],
      accent: "cyan",
    },
    {
      icon: Puzzle,
      title: t("svc_2_title"),
      desc: t("svc_2_desc"),
      tags: ["Custom PHP", "REST API", "Webhooks", "ZATCA"],
      accent: "orange",
    },
    {
      icon: Building2,
      title: t("svc_3_title"),
      desc: t("svc_3_desc"),
      tags: ["HTML5", "CSS3", "SEO", "A+ Speed"],
      accent: "cyan",
    },
    {
      icon: Wrench,
      title: t("svc_4_title"),
      desc: t("svc_4_desc"),
      tags: ["95+ Score", "Debug", "Cache", "Core Web Vitals"],
      accent: "orange",
    },
  ];

  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t("svc_kicker")}
          title={t("svc_title")}
          sub={t("svc_sub")}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="glass relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/20 sm:p-7">
                <div
                  className={`pointer-events-none absolute -end-16 -top-16 h-40 w-40 rounded-full blur-3xl transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${
                    s.accent === "cyan" ? "bg-cyan/20" : "bg-orange/20"
                  }`}
                />

                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform group-hover:scale-110 ${
                      s.accent === "cyan"
                        ? "bg-cyan/10 text-cyan ring-cyan/30"
                        : "bg-orange/10 text-orange ring-orange/30"
                    }`}
                  >
                    <s.icon className="h-7 w-7" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {s.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${
                        s.accent === "cyan"
                          ? "border-cyan/20 bg-cyan/5 text-cyan"
                          : "border-orange/20 bg-orange/5 text-orange"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => open()}
                  className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${
                    s.accent === "cyan"
                      ? "text-cyan hover:text-cyan/80"
                      : "text-orange hover:text-orange/80"
                  }`}
                >
                  {t("nav_get_quote")}
                  <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
