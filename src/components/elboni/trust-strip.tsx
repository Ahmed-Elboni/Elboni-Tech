"use client";

import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";

// Payment gateways & tech we integrate — branded pill badges
const gateways = [
  { name: "Mada", emoji: "💳" },
  { name: "Tabby", emoji: "🛍️" },
  { name: "Tamara", emoji: "⚡" },
  { name: "Fawry", emoji: "🏛️" },
  { name: "Paymob", emoji: "📱" },
  { name: "ZATCA", emoji: "🧾" },
  { name: "STC Pay", emoji: "💬" },
  { name: "ValU", emoji: "💰" },
  { name: "Aramex", emoji: "📦" },
  { name: "SMSA", emoji: "🚚" },
];

export function TrustStrip() {
  const { t } = useLang();

  return (
    <section className="relative border-y border-white/5 bg-white/[0.015] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between"
        >
          {/* Label */}
          <div className="text-center lg:text-start">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan">
              {t("trust_kicker")}
            </p>
            <p className="mt-1 text-sm font-medium text-muted-foreground">
              {t("trust_title")}
            </p>
          </div>

          {/* Gateway pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {gateways.map((g, i) => (
              <motion.span
                key={g.name}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-semibold text-foreground/80 backdrop-blur-sm transition-colors hover:border-cyan/30 hover:text-cyan"
              >
                <span className="text-base">{g.emoji}</span>
                {g.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
