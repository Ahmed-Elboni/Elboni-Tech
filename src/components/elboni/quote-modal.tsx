"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLang } from "@/lib/i18n";
import { useQuoteModal } from "@/lib/quote-modal";
import { LeadForm } from "./lead-form";

export function QuoteModal() {
  const { t } = useLang();
  const { isOpen, close, presetPackage } = useQuoteModal();
  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-h-[92vh] w-[95vw] max-w-lg overflow-y-auto bg-card p-6">
        <DialogHeader className="text-start">
          <DialogTitle>{t("qm_title")}</DialogTitle>
          <DialogDescription>{t("qm_sub")}</DialogDescription>
        </DialogHeader>
        <LeadForm preset={presetPackage ?? ""} />
      </DialogContent>
    </Dialog>
  );
}
