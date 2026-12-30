"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  ChevronDown,
  Terminal,
  Zap,
  ShieldCheck,
  CreditCard,
  Gauge,
  Receipt,
  Headphones,
  Link2,
  TrendingUp,
  ShoppingCart,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useQuoteModal } from "@/lib/quote-modal";

export function Hero() {
  const { t, lang, waLink } = useLang();
  const { open } = useQuoteModal();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const badges = [
    { icon: Terminal, label: t("badge_php") },
    { icon: Zap, label: t("badge_api") },
    { icon: ShieldCheck, label: t("badge_speed") },
    { icon: CreditCard, label: t("badge_payments") },
  ];

  const stats = [
    { icon: Gauge, label: t("hero_stat_projects") },
    { icon: CreditCard, label: t("hero_stat_speed") },
    { icon: Receipt, label: t("hero_stat_clients") },
    { icon: Headphones, label: t("hero_stat_uptime") },
  ];

  function scrollTo(id: string) {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      <div className="absolute inset-0 -z-20 bg-grid opacity-40" />
      <div className="absolute inset-0 -z-10 bg-radial-glow" />
      <div className="absolute -top-24 start-1/4 -z-10 h-72 w-72 rounded-full bg-cyan/10 blur-3xl animate-pulse-soft" />
      <div className="absolute top-1/3 end-0 -z-10 h-80 w-80 rounded-full bg-orange/8 blur-3xl animate-float-slow" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-medium text-cyan backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
              </span>
              {t("hero_badge")}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.2] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]"
            >
              {t("hero_title_1")}{" "}
              <span className="text-gradient-cyan">
                {t("hero_title_highlight")}
              </span>{" "}
              {t("hero_title_2")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base leading-[1.85] text-muted-foreground sm:text-lg"
            >
              {t("hero_sub")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="group btn-sheen bg-gradient-to-r from-cyan to-cyan/80 text-cyan-foreground shadow-[0_8px_30px_-8px_rgba(124,58,237,0.6)] transition-all hover:shadow-[0_8px_40px_-6px_rgba(124,58,237,0.85)] hover:brightness-110"
                >
                  <a href={waLink} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" />
                    {t("hero_cta_primary")}
                  </a>
                </Button>
                <Button
                  onClick={() => scrollTo("#portfolio")}
                  size="lg"
                  variant="outline"
                  className="group border-white/15 bg-transparent text-foreground/80 hover:bg-white/5 hover:text-foreground hover:border-white/25"
                >
                  {t("hero_cta_secondary")}
                  <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Button>
              </div>
              <button
                onClick={() => open()}
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-cyan underline-offset-4 transition-colors hover:text-cyan/80 hover:underline"
              >
                <Link2 className="h-3.5 w-3.5" />
                {t("hero_cta_tertiary")}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-2.5"
            >
              {badges.map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm transition-colors hover:border-cyan/30 hover:text-cyan"
                >
                  <b.icon className="h-3.5 w-3.5 text-cyan" />
                  {b.label}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-cyan/15 via-transparent to-orange/10 blur-2xl" />
              <div className="absolute -bottom-6 left-1/2 -z-10 h-8 w-3/4 -translate-x-1/2 rounded-[100%] bg-black/50 blur-2xl" />

              <div className="glass-strong border-gradient perspective-tilt overflow-hidden rounded-2xl shadow-2xl shadow-black/40">
                <div className="flex items-center gap-2 border-b border-white/10 bg-black/30 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                  <div className="mx-auto flex items-center gap-1.5 rounded-md bg-white/5 px-3 py-0.5 font-mono text-[10px] text-muted-foreground" dir="ltr">
                    <span className="text-green-400">🔒</span>
                    your-store.com
                  </div>
                  <div className="w-12" />
                </div>

                <div className="relative bg-gradient-to-br from-[#151D2A] to-[#0B0F17] p-4">
                  <div className="flex items-center gap-2 pb-3">
                    <div className="flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-cyan to-orange/60">
                      <span className="text-[8px] font-bold text-white">E</span>
                    </div>
                    <div className="h-1.5 w-10 rounded-full bg-white/20" />
                    <div className="ms-auto flex gap-1.5">
                      <div className="h-1.5 w-4 rounded-full bg-white/12" />
                      <div className="h-1.5 w-3 rounded-full bg-white/12" />
                      <div className="flex h-3.5 w-3.5 items-center justify-center rounded bg-cyan/20">
                        <ShoppingCart className="h-2 w-2 text-cyan" />
                      </div>
                    </div>
                  </div>

                  <div className="mb-3 flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan/15 to-orange/10 p-3">
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2 w-3/4 rounded-full bg-white/25" />
                      <div className="h-1.5 w-1/2 rounded-full bg-white/12" />
                      <div className="mt-1.5 h-3 w-12 rounded-full bg-gradient-to-r from-cyan/60 to-cyan/40" />
                    </div>
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-white/15 to-white/5 ring-1 ring-white/10" />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="rounded-md bg-white/5 p-1.5">
                        <div className="mb-1.5 aspect-square rounded-sm bg-gradient-to-br from-white/12 to-white/5" />
                        <div className="h-1 w-2/3 rounded-full bg-white/15" />
                        <div className="mt-1 flex items-center justify-between">
                          <div className="h-1.5 w-3 rounded-full bg-orange/50" />
                          <div className="h-1.5 w-1.5 rounded-full bg-cyan/40" />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2.5">
                    <span className="text-[8px] font-medium text-muted-foreground">
                      {lang === "ar" ? "ندفع عبر:" : "Pay with:"}
                    </span>
                    {["Mada", "Tabby", "Visa", "Paymob"].map((p) => (
                      <span
                        key={p}
                        className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-foreground/70"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute -start-4 top-1/4 hidden rounded-xl px-3 py-2 shadow-xl sm:block"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan/15 text-cyan">
                    <TrendingUp className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      {lang === "ar" ? "معدل التحويل" : "Conversion"}
                    </p>
                    <p className="text-sm font-bold text-cyan">+38%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="glass absolute -end-4 bottom-1/4 hidden rounded-xl px-3 py-2 shadow-xl sm:block"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange/15 text-orange">
                    <Gauge className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] text-muted-foreground">
                      {lang === "ar" ? "زمن التحميل" : "Load Time"}
                    </p>
                    <p className="text-sm font-bold text-orange">1.8s</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-1 gap-3 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                <s.icon className="h-4.5 w-4.5" />
              </span>
              <p className="text-xs font-medium leading-snug text-foreground/90 sm:text-sm">
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("#services")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-cyan"
        aria-label={t("hero_scroll")}
      >
        <span className="text-[10px] uppercase tracking-widest">{t("hero_scroll")}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
