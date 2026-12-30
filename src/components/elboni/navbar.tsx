"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Globe } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useQuoteModal } from "@/lib/quote-modal";
import { Logo } from "./logo";

export function Navbar() {
  const { t, lang, toggle } = useLang();
  const { open } = useQuoteModal();
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#home", label: t("nav_home") },
    { href: "#services", label: t("nav_services") },
    { href: "#portfolio", label: t("nav_portfolio") },
    { href: "#pricing", label: t("nav_pricing") },
    { href: "#faq", label: t("nav_faq") },
    { href: "#contact", label: t("nav_contact") },
  ];

  function handleNav(href: string) {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-strong border-b border-white/10 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => handleNav("#home")}
          className="group flex items-center"
          aria-label="ElBoni Tech home"
        >
          <Logo size={40} />
        </button>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => handleNav(l.href)}
                className="relative rounded-lg px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="absolute inset-x-3.5 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-cyan to-orange transition-transform duration-300 hover:scale-x-100" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggle}
            className="group inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 text-sm font-semibold text-foreground transition-colors hover:border-cyan/40 hover:bg-cyan/10 hover:text-cyan"
            aria-label="Switch language"
          >
            <Globe className="h-4 w-4 transition-transform group-hover:rotate-180 duration-500" />
            {t("lang_label")}
          </button>

          <Button
            onClick={() => open()}
            className="hidden h-9 bg-gradient-to-r from-cyan to-cyan/80 px-4 text-sm font-semibold text-cyan-foreground shadow-[0_0_20px_-4px_rgba(0,240,255,0.6)] transition-all hover:shadow-[0_0_28px_-2px_rgba(0,240,255,0.8)] sm:inline-flex"
          >
            {t("nav_get_quote")}
          </Button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="glass-strong overflow-hidden border-b border-white/10 lg:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: lang === "ar" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => handleNav(l.href)}
                    className="block w-full rounded-lg px-4 py-3 text-start text-sm font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-cyan"
                  >
                    {l.label}
                  </button>
                </motion.li>
              ))}
              <li className="pt-2">
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    open();
                  }}
                  className="w-full bg-gradient-to-r from-cyan to-cyan/80 text-cyan-foreground"
                >
                  {t("nav_get_quote")}
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
