"use client";

import { QuoteModalProvider } from "@/lib/quote-modal";
import { LegalModalProvider } from "@/components/elboni/legal-modal";
import { QuoteModal } from "@/components/elboni/quote-modal";
import { LanguageProvider } from "@/lib/i18n";
import { Site } from "@/components/elboni/site";

export default function Home() {
  return (
    <LanguageProvider>
      <QuoteModalProvider>
        <LegalModalProvider>
          <Site />
          <QuoteModal />
        </LegalModalProvider>
      </QuoteModalProvider>
    </LanguageProvider>
  );
}
