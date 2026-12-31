"use client";

import { LanguageProvider } from "@/lib/i18n";
import { QuoteModalProvider } from "@/lib/quote-modal";
import { LegalModalProvider } from "@/components/elboni/legal-modal";
import { Navbar } from "@/components/elboni/navbar";
import { Hero } from "@/components/elboni/hero";
import { TrustStrip } from "@/components/elboni/trust-strip";
import { Advantage } from "@/components/elboni/advantage";
import { Services } from "@/components/elboni/services";
import { Portfolio } from "@/components/elboni/portfolio";
import { Pricing } from "@/components/elboni/pricing";
import { Process } from "@/components/elboni/process";
import { FAQ } from "@/components/elboni/faq";
import { Contact } from "@/components/elboni/contact";
import { Footer } from "@/components/elboni/footer";
import { QuoteModal } from "@/components/elboni/quote-modal";
import { FloatingWhatsApp } from "@/components/elboni/floating-whatsapp";

export default function Home() {
  return (
    <LanguageProvider>
      <QuoteModalProvider>
        <LegalModalProvider>
          <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">

            <Navbar />
            <main className="flex-1">
              <Hero />
              <TrustStrip />
              <Advantage />
              <Services />
              <Portfolio />
              <Pricing />
              <Process />
              <FAQ />
              <Contact />
            </main>
            <Footer />

            <QuoteModal />
            <FloatingWhatsApp />
          </div>
        </LegalModalProvider>
      </QuoteModalProvider>
    </LanguageProvider>
  );
}
