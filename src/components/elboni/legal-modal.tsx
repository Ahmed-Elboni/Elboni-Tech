"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Shield, FileText } from "lucide-react";
import { useLang } from "@/lib/i18n";

interface LegalModalContextValue {
  open: (type: "privacy" | "terms") => void;
  close: () => void;
}

const LegalModalContext = React.createContext<LegalModalContextValue | null>(null);

export function LegalModalProvider({ children }: { children: React.ReactNode }) {
  const [type, setType] = React.useState<"privacy" | "terms" | null>(null);

  const open = React.useCallback((t: "privacy" | "terms") => setType(t), []);
  const close = React.useCallback(() => setType(null), []);

  const value = React.useMemo(() => ({ open, close }), [open, close]);

  return (
    <LegalModalContext.Provider value={value}>
      {children}
      <LegalModal type={type} onClose={close} />
    </LegalModalContext.Provider>
  );
}

export function useLegalModal() {
  const ctx = React.useContext(LegalModalContext);
  if (!ctx) throw new Error("useLegalModal must be used within LegalModalProvider");
  return ctx;
}

function LegalModal({
  type,
  onClose,
}: {
  type: "privacy" | "terms" | null;
  onClose: () => void;
}) {
  const { t } = useLang();
  const isOpen = type !== null;

  const title = type === "privacy" ? t("privacy_title") : t("terms_title");
  const body = type === "privacy" ? t("privacy_body") : t("terms_body");
  const Icon = type === "privacy" ? Shield : FileText;

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="glass-strong max-h-[85vh] w-[95vw] max-w-lg overflow-y-auto scrollbar-thin rounded-2xl border-cyan/20 p-0">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl">
          <div className="absolute -top-16 -end-8 h-32 w-32 rounded-full bg-cyan/15 blur-3xl" />
        </div>
        <DialogHeader className="space-y-3 p-6 pb-2 text-start">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan/10 text-cyan ring-1 ring-cyan/30">
              <Icon className="h-5 w-5" />
            </span>
            <DialogTitle className="text-xl font-bold text-foreground">
              {title}
            </DialogTitle>
          </div>
        </DialogHeader>
        <div className="px-6 pb-6 pt-2">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {body}
          </p>
          <p className="mt-4 text-xs text-muted-foreground/70">
            © {new Date().getFullYear()} ElBoni Tech.{" "}
            {t("footer_rights")}.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
