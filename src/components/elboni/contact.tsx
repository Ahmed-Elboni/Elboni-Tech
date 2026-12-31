"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { LeadForm } from "./lead-form";
import {
  Send,
  MessageCircle,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./advantage";

export function Contact() {
  const { t, lang, waLink, phoneDisplay } = useLang();
  const contactInfo = [
    {
      icon: Mail,
      label: lang === "ar" ? "البريد الإلكتروني" : "Email",
      value: "hello@elboni.tech",
      href: "mailto:hello@elboni.tech",
      color: "cyan",
    },
    {
      icon: Phone,
      label: lang === "ar" ? "الهاتف / واتساب" : "Phone / WhatsApp",
      value: phoneDisplay,
      href: waLink,
      color: "orange",
    },
    {
      icon: MapPin,
      label: lang === "ar" ? "الموقع" : "Location",
      value: lang === "ar" ? "الرياض 🇸🇦 / القاهرة 🇪🇬" : "Riyadh 🇸🇦 / Cairo 🇪🇬",
      href: "#",
      color: "cyan",
    },
    {
      icon: Clock,
      label: lang === "ar" ? "ساعات العمل" : "Working Hours",
      value: lang === "ar" ? "السبت - الخميس، 9ص - 6م" : "Sat - Thu, 9AM - 6PM",
      href: "#",
      color: "orange",
    },
  ];

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute end-0 top-0 h-80 w-80 rounded-full bg-cyan/10 blur-3xl" />
        <div className="absolute start-0 bottom-0 h-80 w-80 rounded-full bg-orange/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t("ct_kicker")}
          title={t("ct_title")}
          sub={t("ct_sub")}
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3"
          >
            <div className="glass-strong border-gradient rounded-2xl p-6 sm:p-8">
              <LeadForm />
            </div>
          </motion.div>

          {/* Info + quick actions */}
          <motion.div
            initial={{ opacity: 0, x: lang === "ar" ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="flex h-full flex-col gap-4">
              {/* Quick actions */}
              <div className="grid gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass flex items-center gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-green-400/30"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-400/15 text-green-400 ring-1 ring-green-400/30 transition-transform group-hover:scale-110">
                    <MessageCircle className="h-6 w-6" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-foreground">
                      {t("ct_whatsapp")}
                    </p>
                    <p className="text-xs text-muted-foreground" dir="ltr">
                      {phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:hello@elboni.tech"
                  className="group glass flex items-center gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-orange/30"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange/15 text-orange ring-1 ring-orange/30 transition-transform group-hover:scale-110">
                    <Mail className="h-6 w-6" />
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-foreground">
                      {t("ct_email_direct")}
                    </p>
                    <p className="text-xs text-muted-foreground" dir="ltr">
                      hello@elboni.tech
                    </p>
                  </div>
                </a>
              </div>

              {/* Info grid */}
              <div className="glass grid grid-cols-2 gap-4 rounded-2xl p-5">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex flex-col gap-1.5">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        info.color === "cyan"
                          ? "bg-cyan/10 text-cyan"
                          : "bg-orange/10 text-orange"
                      }`}
                    >
                      <info.icon className="h-4 w-4" />
                    </span>
                    <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      {info.label}
                    </p>
                    <p className="text-sm font-medium text-foreground" dir="ltr">
                      {info.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Response promise */}
              <div className="glass-strong mt-auto flex items-center gap-3 rounded-2xl p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan/15 text-cyan">
                  <Clock className="h-5 w-5" />
                </div>
                <p className="text-sm text-muted-foreground">
                  {lang === "ar"
                    ? "نرد خلال 24 ساعة بخطة هندسية واضحة لمشروعك."
                    : "We reply within 24 hours with a clear engineering plan for your project."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
