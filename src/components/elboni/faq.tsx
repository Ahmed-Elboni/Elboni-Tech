"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { MessageCircle, Mail, HelpCircle } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./advantage";

const faqs = {
  ar: [
    {
      q: "هل تكتبون الكود من الصفر أم تستخدمون قوالب جاهزة؟",
      a: "نبني الثيم والوظائف بشكل مخصص حسب المشروع. منقدر نستخدم WordPress/WooCommerce كأساس، لكن بدون تكديس page builders ثقيلة إلا لو طلبت ذلك صراحة وفهمت أثره على السرعة.",
    },
    {
      q: "هل تربطون بوابات الدفع السعودية والمصرية؟",
      a: "نعم. نعمل عادة مع Mada وTabby وTamara في السعودية، وFawry وPaymob وحلول تقسيط محلية في مصر — حسب نشاطك ومزود الحساب المتاح لديك.",
    },
    {
      q: "كم يستغرق تسليم متجر كامل؟",
      a: "غالبًا 4–6 أسابيع من اعتماد النطاق والمحتوى. المشاريع الأعقد (ERP / ZATCA / ترحيل ضخم) تأخذ جدولًا أطول نوضّحه في العرض.",
    },
    {
      q: "ماذا بعد التسليم؟",
      a: "يوجد دعم ضمن الباقة، وبعدها يمكنك الاشتراك في Care Plan للصيانة والتحديثات والأولوية في الدعم.",
    },
    {
      q: "ماذا لو احتجت ميزة غير موجودة في WooCommerce؟",
      a: "نطوّر إضافة أو تكامل API مخصص. هذا أساس شغلنا — ليس استثناءً.",
    },
    {
      q: "هل تعملون مع عملاء خارج السعودية ومصر؟",
      a: "نعم، عن بُعد. خبرتنا الأعمق في متطلبات الخليج ومصر، ونطبّق نفس الانضباط الهندسي لأي سوق.",
    },
  ],
  en: [
    {
      q: "Do you write code from scratch or use ready-made templates?",
      a: "We build the theme and functionality custom per project. We can use WordPress/WooCommerce as a base, but without stacking heavy page builders unless you explicitly request it and understand the speed trade-off.",
    },
    {
      q: "Do you integrate Saudi and Egyptian payment gateways?",
      a: "Yes. We typically work with Mada, Tabby, and Tamara in Saudi Arabia, and Fawry, Paymob, and local installment solutions in Egypt — depending on your business and available account provider.",
    },
    {
      q: "How long does a full store take to deliver?",
      a: "Usually 4–6 weeks from scope and content approval. More complex projects (ERP / ZATCA / large migrations) take longer, which we clarify in the proposal.",
    },
    {
      q: "What happens after delivery?",
      a: "Support is included in the package, and afterwards you can subscribe to the Care Plan for maintenance, updates, and priority support.",
    },
    {
      q: "What if I need a feature not available in WooCommerce?",
      a: "We develop a custom plugin or API integration. This is our core work — not an exception.",
    },
    {
      q: "Do you work with clients outside KSA and Egypt?",
      a: "Yes, remotely. Our deepest expertise is in Gulf and Egyptian market requirements, and we apply the same engineering discipline to any market.",
    },
  ],
};

export function FAQ() {
  const { t, lang, waLink } = useLang();
  const list = faqs[lang];

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute start-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan/8 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t("faq_kicker")}
          title={t("faq_title")}
          sub={t("faq_sub")}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="space-y-3"
          >
            {list.map((item, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass overflow-hidden rounded-xl border-white/10 px-5 data-[state=open]:border-cyan/30 data-[state=open]:glow-cyan transition-all"
              >
                <AccordionTrigger className="hover:no-underline py-5 text-start">
                  <span className="flex items-start gap-3 pe-2">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-cyan/10 text-cyan">
                      <HelpCircle className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-semibold text-foreground sm:text-base">
                      {item.q}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-5 ps-9 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-center gap-3 rounded-2xl glass p-6 text-center sm:flex-row sm:text-start"
        >
          <p className="text-sm text-muted-foreground">
            {lang === "ar"
              ? "لديك سؤال آخر؟ تواصل معنا مباشرة:"
              : "Have another question? Reach us directly:"}
          </p>
          <div className="flex gap-2">
            <Button
              asChild
              size="sm"
              className="bg-cyan text-cyan-foreground hover:bg-cyan/90"
            >
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="sm"
              variant="outline"
              className="border-orange/30 text-orange hover:bg-orange/10"
            >
              <a href="mailto:hello@elboni.tech">
                <Mail className="h-4 w-4" />
                Email
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
