"use client";

import { motion } from "framer-motion";
import { FileCode2, Gauge, Plug, ShieldCheck } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function Advantage() {
  const { t } = useLang();

  const items = [
    {
      icon: FileCode2,
      title: t("adv_a_title"),
      desc: t("adv_a_desc"),
      color: "cyan",
      code: "<?php",
    },
    {
      icon: Gauge,
      title: t("adv_b_title"),
      desc: t("adv_b_desc"),
      color: "orange",
      code: ".css{}",
    },
    {
      icon: Plug,
      title: t("adv_c_title"),
      desc: t("adv_c_desc"),
      color: "cyan",
      code: "API→",
    },
    {
      icon: ShieldCheck,
      title: t("adv_d_title"),
      desc: t("adv_d_desc"),
      color: "orange",
      code: "SEC",
    },
  ];

  return (
    <section id="advantage" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute start-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t("adv_kicker")}
          title={t("adv_title")}
          sub={t("adv_sub")}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="glass border-gradient relative h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan/10">
                {/* Code watermark */}
                <span className="pointer-events-none absolute -end-2 -top-2 font-mono text-5xl font-bold text-white/5 transition-colors group-hover:text-cyan/10">
                  {item.code}
                </span>

                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-transform group-hover:scale-110 ${
                    item.color === "cyan"
                      ? "bg-cyan/10 text-cyan ring-cyan/30"
                      : "bg-orange/10 text-orange ring-orange/30"
                  }`}
                >
                  <item.icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>

                <div
                  className={`mt-5 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                    item.color === "cyan"
                      ? "bg-gradient-to-r from-cyan/60 to-transparent"
                      : "bg-gradient-to-r from-orange/60 to-transparent"
                  }`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  kicker,
  title,
  sub,
}: {
  kicker: string;
  title: string;
  sub: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
        {kicker}
      </span>
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        {sub}
      </p>
    </motion.div>
  );
}
