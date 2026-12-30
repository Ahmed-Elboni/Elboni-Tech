"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useLang } from "@/lib/i18n";

export function FloatingWhatsApp() {
  const { lang, waLink, phoneDisplay } = useLang();
  const [open, setOpen] = React.useState(false);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          className="fixed bottom-5 end-5 z-40 flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="glass-strong w-64 overflow-hidden rounded-2xl border-green-400/20 shadow-2xl"
              >
                <div className="flex items-center justify-between bg-green-400/15 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-green-400" />
                    <span className="text-sm font-bold text-foreground">
                      ElBoni Tech
                    </span>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    className="text-muted-foreground hover:text-foreground"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-4">
                  <div className="rounded-xl bg-background/60 p-3 text-sm text-foreground">
                    {lang === "ar"
                      ? "مرحباً 👋 كيف نقدر نساعدك في مشروعك؟"
                      : "Hello 👋 How can we help with your project?"}
                  </div>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-green-400 px-4 py-2.5 text-sm font-bold text-black transition-colors hover:bg-green-400/90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {lang === "ar" ? "ابدأ المحادثة" : "Start Chat"}
                  </a>
                  <p className="mt-2 text-center text-[11px] text-muted-foreground" dir="ltr">
                    {phoneDisplay}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-green-400 text-black shadow-[0_0_24px_-4px_rgba(34,197,94,0.7)] transition-shadow hover:shadow-[0_0_32px_-2px_rgba(34,197,94,0.9)]"
            aria-label="WhatsApp chat"
          >
            {!open && (
              <span className="absolute inset-0 animate-ping rounded-full bg-green-400 opacity-30" />
            )}
            <AnimatePresence mode="wait">
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X className="h-6 w-6" />
                </motion.span>
              ) : (
                <motion.span
                  key="msg"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <MessageCircle className="h-6 w-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
