"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sparkles, Send, CheckCircle2 } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { useQuoteModal } from "@/lib/quote-modal";
import { toast } from "sonner";

export function QuoteModal() {
  const { t, lang } = useLang();
  const { isOpen, close, presetPackage } = useQuoteModal();
  const [submitted, setSubmitted] = React.useState(false);

  const packages = [
    { value: "corporate", label: t("pr_1_name") },
    { value: "ecommerce", label: t("pr_2_name") },
    { value: "maintenance", label: t("pr_3_name") },
    { value: "custom", label: lang === "ar" ? "حل مخصص بالكامل" : "Fully Custom" },
  ];

  const budgets = [
    lang === "ar" ? "أقل من 5,000$" : "Under $5,000",
    "$5,000 - $10,000",
    "$10,000 - $25,000",
    lang === "ar" ? "أكثر من 25,000$" : "Over $25,000",
  ];

  const initialPkg = presetPackage
    ? packages.find((p) => p.value === presetPackage)?.value ?? ""
    : "";

  React.useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setSubmitted(false), 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    toast.success(t("qm_success"));
  }

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && close()}>
      <DialogContent className="glass-strong max-h-[92vh] w-[95vw] max-w-lg overflow-y-auto scrollbar-thin rounded-2xl border-cyan/20 p-0">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl">
          <div className="absolute -top-20 -end-10 h-40 w-40 rounded-full bg-cyan/20 blur-3xl" />
          <div className="absolute -bottom-16 -start-10 h-40 w-40 rounded-full bg-orange/20 blur-3xl" />
        </div>
        <DialogHeader className="space-y-2 p-6 pb-2 text-start">
          <div className="mb-1 inline-flex w-fit items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
            <Sparkles className="h-3.5 w-3.5" />
            {t("pr_custom_quote")}
          </div>
          <DialogTitle className="text-2xl font-bold text-foreground">
            {t("qm_title")}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {t("qm_sub")}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-4 px-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-cyan/15 text-cyan glow-cyan">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <p className="text-lg font-semibold text-foreground">
              {t("qm_success")}
            </p>
            <Button
              onClick={close}
              variant="outline"
              className="mt-2 border-cyan/30 text-cyan hover:bg-cyan/10"
            >
              {lang === "ar" ? "إغلاق" : "Close"}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6 pt-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="qm-name" className="text-sm text-muted-foreground">
                  {t("qm_name")}
                </Label>
                <Input id="qm-name" required className="bg-background/60" placeholder={t("ct_name_ph")} />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="qm-email" className="text-sm text-muted-foreground">
                  {t("qm_email")}
                </Label>
                <Input id="qm-email" type="email" required className="bg-background/60" placeholder={t("ct_email_ph")} />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="qm-phone" className="text-sm text-muted-foreground">
                  {t("qm_phone")}
                </Label>
                <Input id="qm-phone" required className="bg-background/60" placeholder="+966 / +20" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-sm text-muted-foreground">
                  {t("qm_package")}
                </Label>
                <Select defaultValue={initialPkg || undefined}>
                  <SelectTrigger className="bg-background/60">
                    <SelectValue placeholder={t("qm_package")} />
                  </SelectTrigger>
                  <SelectContent>
                    {packages.map((p) => (
                      <SelectItem key={p.value} value={p.value}>
                        {p.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm text-muted-foreground">
                {t("qm_budget")}
              </Label>
              <Select>
                <SelectTrigger className="bg-background/60">
                  <SelectValue placeholder={t("qm_budget")} />
                </SelectTrigger>
                <SelectContent>
                  {budgets.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="qm-details" className="text-sm text-muted-foreground">
                {t("qm_details")}
              </Label>
              <Textarea
                id="qm-details"
                required
                rows={3}
                className="bg-background/60 resize-none"
                placeholder={t("qm_details_ph")}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-cyan text-cyan-foreground hover:bg-cyan/90 glow-cyan"
            >
              <Send className="h-4 w-4" />
              {t("qm_submit")}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
