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
import { Testimonials } from "@/components/elboni/testimonials";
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
            <div className="pointer-events-none fixed inset-0 -z-50">
              <div className="absolute start-0 top-0 h-[40vh] w-[40vh] rounded-full bg-cyan/5 blur-3xl" />
              <div className="absolute end-0 bottom-0 h-[40vh] w-[40vh] rounded-full bg-orange/5 blur-3xl" />
            </div>

            <Navbar />
            <main className="flex-1">
              <Hero />
              <TrustStrip />
              <Advantage />
              <Services />
              <Portfolio />
              <Pricing />
              <Testimonials />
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
