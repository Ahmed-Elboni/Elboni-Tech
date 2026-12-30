"use client";

import { Mail, MessageCircle, Heart, Shield, FileText } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useLegalModal } from "./legal-modal";
import { Logo } from "./logo";

export function Footer() {
  const { t, lang, waLink, phoneDisplay } = useLang();
  const { open: openLegal } = useLegalModal();
  const year = new Date().getFullYear();

  const quickLinks = [
    { href: "#home", label: t("nav_home") },
    { href: "#services", label: t("nav_services") },
    { href: "#portfolio", label: t("nav_portfolio") },
    { href: "#pricing", label: t("nav_pricing") },
    { href: "#faq", label: t("nav_faq") },
    { href: "#contact", label: t("nav_contact") },
  ];

  const serviceLinks = [
    t("svc_1_title"),
    t("svc_2_title"),
    t("svc_3_title"),
    t("svc_4_title"),
  ];

  // Real contact links only — no dead "#" links (Launch Kit A3)
  const socials = [
    { icon: MessageCircle, href: waLink, label: "WhatsApp", color: "hover:text-green-400 hover:border-green-400/30" },
    { icon: Mail, href: "mailto:hello@elboni.tech", label: "Email", color: "hover:text-cyan hover:border-cyan/30" },
  ];

  function handleNav(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="relative mt-auto border-t border-white/10 bg-surface/40">
      <div className="absolute inset-0 -z-10 bg-grid opacity-10" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <button
              onClick={() => handleNav("#home")}
              className="group flex items-center"
              aria-label="ElBoni Tech home"
            >
              <Logo size={40} />
            </button>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t("footer_tagline")}
            </p>

            {/* Real contact icons only — no dead links */}
            <div className="mt-5 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={s.label}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-muted-foreground transition-colors ${s.color}`}
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t("footer_links")}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => handleNav(l.href)}
                    className="text-sm text-[#A78BFA] underline-offset-4 transition-colors hover:text-cyan hover:underline"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t("footer_services")}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => handleNav("#services")}
                    className="text-start text-sm text-[#A78BFA] underline-offset-4 transition-colors hover:text-cyan hover:underline"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Legal */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">
              {t("footer_contact")}
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="mailto:hello@elboni.tech"
                  className="group flex items-center gap-2.5 text-sm text-[#A78BFA] underline-offset-4 transition-colors hover:text-cyan hover:underline"
                >
                  <Mail className="h-4 w-4 text-cyan" />
                  hello@elboni.tech
                </a>
              </li>
              <li>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 text-sm text-[#A78BFA] underline-offset-4 transition-colors hover:text-green-400 hover:underline"
                >
                  <MessageCircle className="h-4 w-4 text-green-400" />
                  <span dir="ltr">{phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <span className="text-base">📍</span>
                {lang === "ar" ? "الرياض 🇸🇦 / القاهرة 🇪🇬" : "Riyadh 🇸🇦 / Cairo 🇪🇬"}
              </li>
            </ul>

            {/* Legal links */}
            <div className="mt-4 flex gap-4 border-t border-white/10 pt-4">
              <button
                onClick={() => openLegal("privacy")}
                className="inline-flex items-center gap-1.5 text-xs text-[#A78BFA] underline-offset-4 transition-colors hover:text-cyan hover:underline"
              >
                <Shield className="h-3.5 w-3.5" />
                {t("footer_privacy")}
              </button>
              <button
                onClick={() => openLegal("terms")}
                className="inline-flex items-center gap-1.5 text-xs text-[#A78BFA] underline-offset-4 transition-colors hover:text-cyan hover:underline"
              >
                <FileText className="h-3.5 w-3.5" />
                {t("footer_terms")}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} ElBoni Tech. {t("footer_rights")}.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            {t("footer_made")}
            <Heart className="h-3.5 w-3.5 fill-orange text-orange" />
            {lang === "ar" ? "بواسطة ElBoni Tech" : "by ElBoni Tech"}
          </p>
        </div>
      </div>
    </footer>
  );
}
