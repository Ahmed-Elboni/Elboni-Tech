"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./advantage";

interface Testimonial {
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  textAr: string;
  textEn: string;
  initials: string;
  color: string;
  location: string;
}

// Per Launch Kit 2.10: "[نتيجة ملموسة]. [ماذا تم عمله]. [لماذا يوصي]."
const testimonials: Testimonial[] = [
  {
    nameAr: "خالد العتيبي",
    nameEn: "Khalid Al-Otaibi",
    roleAr: "مؤسس · دار العود الملكي",
    roleEn: "Founder · Dar Al-Oud Al-Malaki",
    textAr:
      "سرعة المتجر تحسّنت بشكل واضح بعد إعادة البناء، وربط Tabby و Tamara بقى سلس على الموبايل. الفرق الحقيقي إن الكود اتنظّم وبقينا نقدر نعدّل من غير ما الموقع يقع.",
    textEn:
      "Store speed visibly improved after the rebuild, and Tabby & Tamara integration became seamless on mobile. The real difference is the code is organized now — we can iterate without breaking the site.",
    initials: "خع",
    color: "from-cyan/30 to-cyan/5",
    location: "🇸🇦",
  },
  {
    nameAr: "منى عبد الرحمن",
    nameEn: "Mona Abdelrahman",
    roleAr: "مديرة تجارة إلكترونية · أناقة ستور",
    roleEn: "E-commerce Manager · Anaqa Store",
    textAr:
      "ربطوا لنا Fawry و Paymob بسرعة وكتبوا إضافة شحن مخصصة وفّرت علينا اشتراكات شهرية. الدعم سريع والكود نظيف — نقدر نحط إيدنا على أي حاجة من غير ما نتعقد.",
    textEn:
      "They integrated Fawry & Paymob quickly and built a custom shipping plugin that saved us monthly subscriptions. Support is fast and the code is clean — we can trace anything without getting lost.",
    initials: "مع",
    color: "from-orange/30 to-orange/5",
    location: "🇪🇬",
  },
  {
    nameAr: "د. سارة المطيري",
    nameEn: "Dr. Sarah Al-Mutairi",
    roleAr: "مديرة · مركز الشفاء الاستشاري",
    roleEn: "Director · Al-Shifa Consulting",
    textAr:
      "موقع العيادة بقى سريع وواضح مع نظام حجز مخصص. المرضى يحجزوا من غير ما يتصلوا، والصفحات تفتح فوراً. أنصح بأي حد عنده عيادة يكلّمهم قبل ما يشتري قالب جاهز.",
    textEn:
      "The clinic site became fast and clear with a custom booking system. Patients book without calling, and pages load instantly. I'd tell anyone with a clinic to talk to them before buying a ready-made theme.",
    initials: "سم",
    color: "from-cyan/30 to-cyan/5",
    location: "🇸🇦",
  },
  {
    nameAr: "أحمد فتحي",
    nameEn: "Ahmed Fathy",
    roleAr: "IT Manager · تجارة الذكية",
    roleEn: "IT Manager · SmartTrade Co.",
    textAr:
      "بنوا بوابة API تزامن المخزون مع الـ ERP في الوقت الفعلي. الكود موثّق بالكامل ومنظّم، ولما احتجنا تعديل لقينا اللي نعدّله بسهولة. شراكة حقيقية مش مجرد تنفيذ مهمة.",
    textEn:
      "They built an API gateway syncing inventory with ERP in real time. The code is fully documented and organized — when we needed a change we found it easily. A real partnership, not just task execution.",
    initials: "أف",
    color: "from-orange/30 to-orange/5",
    location: "🇪🇬",
  },
  {
    nameAr: "فهد القحطاني",
    nameEn: "Fahad Al-Qahtani",
    roleAr: "CEO · دار العقار",
    roleEn: "CEO · Dar Al-Aqar",
    textAr:
      "منصة عقارية متكاملة ببحث متقدم وخرائط تفاعلية. المتجر بيفتح بسرعة على الموبايل وعدد الأسباب اللي بيخلّي العميل يسيّب الصفحة قلّت. احترافية في المواعيد والتنفيذ.",
    textEn:
      "A complete real estate platform with advanced search and interactive maps. The site loads fast on mobile and the bounce reasons dropped. Professional in deadlines and execution.",
    initials: "فق",
    color: "from-cyan/30 to-cyan/5",
    location: "🇸🇦",
  },
  {
    nameAr: "نورا حسن",
    nameEn: "Noura Hassan",
    roleAr: "Marketing Lead · لوجستكس برو",
    roleEn: "Marketing Lead · LogisticsPro",
    textAr:
      "إضافة الشحن المخصصة اللي برمجوها وفّرت علينا اشتراكات شهرية وقلّلت احتكاك الدفع. فريق يفهم التجارة الإلكترونية فعلاً — مش بيكتبوا كود بس، بيفكّروا في البيع.",
    textEn:
      "The custom shipping plugin they built saved us monthly subscriptions and reduced checkout friction. A team that truly understands e-commerce — they don't just write code, they think about selling.",
    initials: "نح",
    color: "from-orange/30 to-orange/5",
    location: "🇪🇬",
  },
];

export function Testimonials() {
  const { t, lang } = useLang();

  return (
    <section id="testimonials" className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-grid opacity-20" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t("ts_kicker")}
          title={t("ts_title")}
          sub={t("ts_sub")}
        />

        {/* Grid — each testimonial shown once, no duplication (Launch Kit A4) */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((tt, i) => (
            <motion.div
              key={tt.nameEn}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
            >
              <TestimonialCard tt={tt} lang={lang} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({
  tt,
  lang,
}: {
  tt: Testimonial;
  lang: "ar" | "en";
}) {
  return (
    <div className="glass h-full rounded-2xl p-6 transition-colors hover:border-cyan/20">
      <div className="flex items-center justify-between">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <Quote className="h-6 w-6 text-cyan/40" />
      </div>

      <p className="mt-4 text-sm leading-relaxed text-foreground/90">
        “{lang === "ar" ? tt.textAr : tt.textEn}”
      </p>

      <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${tt.color} text-sm font-bold text-foreground ring-1 ring-white/10`}
        >
          {tt.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-foreground">
            {lang === "ar" ? tt.nameAr : tt.nameEn}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {lang === "ar" ? tt.roleAr : tt.roleEn}
          </p>
        </div>
        <span className="ms-auto text-lg">{tt.location}</span>
      </div>
    </div>
  );
}
