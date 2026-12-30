"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ShoppingBag,
  Truck,
  Stethoscope,
  Cpu,
  Building2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Star,
  MapPin,
  Tag,
  X,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { useLang } from "@/lib/i18n";
import { SectionHeading } from "./advantage";
import { useQuoteModal } from "@/lib/quote-modal";

type Category = "woo" | "custom" | "corp";

interface Project {
  id: string;
  category: Category;
  icon: React.ElementType;
  titleAr: string;
  titleEn: string;
  clientAr: string;
  clientEn: string;
  location: string;
  url: string;
  tech: string[];
  descAr: string;
  descEn: string;
  challengeAr: string;
  challengeEn: string;
  solutionAr: string;
  solutionEn: string;
  results: { value: string; labelAr: string; labelEn: string }[];
  metric: string;
  gradient: string;
}

const projects: Project[] = [
  {
    id: "p1",
    category: "woo",
    icon: Sparkles,
    titleAr: "متجر عطور سعودي فاخر",
    titleEn: "Saudi Luxury Fragrance Store",
    clientAr: "دار العود الملكي",
    clientEn: "Dar Al-Oud Al-Malaki",
    location: "🇸🇦 KSA",
    url: "daraloud.sa",
    tech: ["WooCommerce", "Mada", "Tabby", "Tamara", "ZATCA"],
    descAr:
      "متجر عطور وعود فاخر مع تقسيط عبر Tabby و Tamara وربط Mada المباشر وفوترة ZATCA الإلكترونية.",
    descEn:
      "Luxury fragrance & oud store with Tabby & Tamara installments, direct Mada integration and ZATCA e-invoicing.",
    challengeAr:
      "العميل يعاني من متجر بطيء مبني على Elementor مع عدم توافق مع بوابات الدفع السعودية وفوترة ZATCA.",
    challengeEn:
      "Client suffered a slow Elementor-based store with no KSA payment gateway support or ZATCA compliance.",
    solutionAr:
      "أعدنا بناء المتجر بكود PHP مخصص وقالب خفيف، وربطنا Mada و Tabby و Tamara، وأضفنا نظام فوترة ZATCA متكاملاً.",
    solutionEn:
      "We rebuilt the store with custom PHP and a lightweight theme, integrated Mada, Tabby & Tamara, and added a full ZATCA invoicing system.",
    results: [
      { value: "+42%", labelAr: "زيادة التحويل", labelEn: "Conversion lift" },
      { value: "1.8s", labelAr: "زمن التحميل", labelEn: "Load time" },
      { value: "98", labelAr: "PageSpeed", labelEn: "PageSpeed" },
    ],
    metric: "+42% conversion",
    gradient: "from-violet-500/30 to-fuchsia-500/20",
  },
  {
    id: "p2",
    category: "woo",
    icon: ShoppingBag,
    titleAr: "سوق أزياء مصري إلكتروني",
    titleEn: "Egyptian Fashion E-Marketplace",
    clientAr: "أناقة ستور",
    clientEn: "Anaqa Store",
    location: "🇪🇬 EG",
    url: "anaqa.eg",
    tech: ["WooCommerce", "Fawry", "Paymob", "Custom PHP", "ValU"],
    descAr:
      "متجر أزياء إلكتروني مع دفع Fawry و Paymob و ValU وربط APIs لشركات الشحن المصرية.",
    descEn:
      "Online fashion store with Fawry, Paymob & ValU payments and Egyptian shipping carrier API integrations.",
    challengeAr:
      "متجر يعتمد على إضافات جاهزة كثيرة سببّت تعارضات وبطء، مع صعوبة في ربط بوابات الدفع المصرية.",
    challengeEn:
      "Store relied on many conflicting ready-made plugins causing bloat, with difficulty integrating Egyptian gateways.",
    solutionAr:
      "كتبنا كود دفع مخصص لـ Fawry و Paymob و ValU، وأزلنا 15 إضافة زائدة، وحسّننا قاعدة البيانات.",
    solutionEn:
      "We wrote custom payment code for Fawry, Paymob & ValU, removed 15 redundant plugins, and optimized the database.",
    results: [
      { value: "-60%", labelAr: "زمن الدفع", labelEn: "Checkout time" },
      { value: "2.1s", labelAr: "زمن التحميل", labelEn: "Load time" },
      { value: "+35%", labelAr: "المبيعات", labelEn: "Sales" },
    ],
    metric: "2.1s load time",
    gradient: "from-fuchsia-500/30 to-pink-500/20",
  },
  {
    id: "p3",
    category: "custom",
    icon: Truck,
    titleAr: "إضافة شحن ودفع مخصصة",
    titleEn: "Custom Shipping & Payment API Plugin",
    clientAr: "لوجستكس برو",
    clientEn: "LogisticsPro",
    location: "🇸🇦🇪🇬 KSA / EG",
    url: "logisticspro.dev",
    tech: ["Custom Plugin", "REST API", "Aramex", "SMSA", "Bosta", "Webhooks"],
    descAr:
      "إضافة ووردبريس مخصصة تربط متاجر ووكومرس بـ Aramex و SMSA و Bosta لحساب الشحن اللحظي وتتبع الشحنات.",
    descEn:
      "Custom WordPress plugin connecting WooCommerce to Aramex, SMSA & Bosta for live shipping rates and tracking.",
    challengeAr:
      "العميل دفع اشتراكات شهرية مكلفة لـ 3 إضافات شحن منفصلة لا تتواصل مع بعضها وتسبب أخطاء في الأسعار.",
    challengeEn:
      "Client paid costly monthly subscriptions for 3 separate shipping plugins that didn't communicate and caused pricing errors.",
    solutionAr:
      "برمجنا إضافة واحدة موحّدة بـ REST API تحسب الشحن من جميع الناقلين لحظياً مع تتبع موحّد للشحنات.",
    solutionEn:
      "We built a single unified plugin with REST API computing live rates from all carriers with unified shipment tracking.",
    results: [
      { value: "-65%", labelAr: "زمن الدفع", labelEn: "Checkout time" },
      { value: "100%", labelAr: "توفير الاشتراكات", labelEn: "Subscription savings" },
      { value: "0", labelAr: "أخطاء الأسعار", labelEn: "Pricing errors" },
    ],
    metric: "-65% checkout",
    gradient: "from-violet-500/30 to-purple-500/20",
  },
  {
    id: "p4",
    category: "custom",
    icon: Cpu,
    titleAr: "بوابة ZATCA ومزامنة ERP",
    titleEn: "ZATCA Gateway & ERP Sync API",
    clientAr: "تجارة الذكية",
    clientEn: "SmartTrade Co.",
    location: "🇪🇬🇸🇦 EG / KSA",
    url: "smarttrade.api",
    tech: ["PHP", "REST API", "ZATCA", "ERP Sync", "Webhooks", "OAuth2"],
    descAr:
      "بوابة API مخصصة تزامن مخزون ووكومرس مع نظام ERP الداخلي وتولّد فواتير ZATCA متوافقة في الوقت الفعلي.",
    descEn:
      "Custom API gateway syncing WooCommerce inventory with internal ERP and generating compliant ZATCA invoices in real time.",
    challengeAr:
      "العميل يدير مخزون يدوي ويصدر فواتير غير متوافقة مع ZATCA، مما يسبب غرامات وتأخير في الشحنات.",
    challengeEn:
      "Client managed inventory manually and issued non-ZATCA-compliant invoices, causing fines and shipment delays.",
    solutionAr:
      "بنينا بوابة API بـ OAuth2 تزامن المخزون لحظياً وتولّد فواتير ZATCA موقّعة رقمياً مع كل طلب.",
    solutionEn:
      "We built an OAuth2 API gateway syncing inventory live and generating digitally-signed ZATCA invoices per order.",
    results: [
      { value: "99.9%", labelAr: "وقت التشغيل", labelEn: "Uptime" },
      { value: "0", labelAr: "غرامات ZATCA", labelEn: "ZATCA fines" },
      { value: "Real-time", labelAr: "المزامنة", labelEn: "Sync" },
    ],
    metric: "99.9% uptime",
    gradient: "from-purple-500/30 to-violet-500/20",
  },
  {
    id: "p5",
    category: "corp",
    icon: Building2,
    titleAr: "موقع شركة هندسية مصرية",
    titleEn: "Egyptian Engineering Corporate Site",
    clientAr: "المعماريون المتحدون",
    clientEn: "Al-Mi'mariyyun Al-Muttahidun",
    location: "🇪🇬 EG",
    url: "united-architects.eg",
    tech: ["WordPress", "HTML5", "CSS3", "Custom JS", "SEO", "95+ Speed"],
    descAr:
      "موقع تعريفي لشركة هندسية مع معرض مشاريع تفاعلي ومدونة تقنية ونموذج طلب استشارة مخصص.",
    descEn:
      "Corporate website for an engineering firm with interactive project portfolio, technical blog and custom consultation form.",
    challengeAr:
      "موقع قديم مبني على قالب جاهز ثقيل، بطيء وغير متجاوب، يصعب تحديثه ويظهر سيئاً في نتائج البحث.",
    challengeEn:
      "Old site built on a heavy ready-made theme, slow and unresponsive, hard to update with poor search rankings.",
    solutionAr:
      "طوّرنا موقعاً مخصصاً بـ HTML5 و CSS3 نظيف مع لوحة تحكم ووردبريس محسّنة وSEO تقني متقدم.",
    solutionEn:
      "We developed a custom site with clean HTML5 & CSS3, an optimized WordPress dashboard and advanced technical SEO.",
    results: [
      { value: "97", labelAr: "PageSpeed", labelEn: "PageSpeed" },
      { value: "+180%", labelAr: "زيارة عضوية", labelEn: "Organic visits" },
      { value: "1.4s", labelAr: "زمن التحميل", labelEn: "Load time" },
    ],
    metric: "97 PageSpeed",
    gradient: "from-fuchsia-500/30 to-violet-500/20",
  },
  {
    id: "p6",
    category: "corp",
    icon: Stethoscope,
    titleAr: "منصة استشارات طبية سعودية",
    titleEn: "Saudi Medical Consulting Platform",
    clientAr: "مركز الشفاء الاستشاري",
    clientEn: "Al-Shifa Consulting Center",
    location: "🇸🇦 KSA",
    url: "alshifa.med.sa",
    tech: ["WordPress", "Custom PHP", "Booking API", "SEO", "PWA"],
    descAr:
      "منصة طبية متكاملة مع نظام حجز مواعيد مخصص ودفع إلكتروني وتذكيرات SMS للمرضى.",
    descEn:
      "Medical platform with custom appointment booking, electronic payments and SMS patient reminders.",
    challengeAr:
      "المركز يستخدم نظام حجز يدوي مع مكالمات هاتفية كثيرة وحجوزات مفقودة وعدم ربط بالمدفوعات.",
    challengeEn:
      "Center used manual phone-based booking with missed appointments and no payment integration.",
    solutionAr:
      "بنينا نظام حجز مخصص بـ PHP يتيح للمرضى الحجز والدفع إلكترونياً مع تذكيرات SMS تلقائية.",
    solutionEn:
      "We built a custom PHP booking system letting patients book and pay online with automatic SMS reminders.",
    results: [
      { value: "-80%", labelAr: "مكالمات الحجز", labelEn: "Booking calls" },
      { value: "+55%", labelAr: "الحجوزات", labelEn: "Appointments" },
      { value: "0", labelAr: "حجوزات مفقودة", labelEn: "Missed bookings" },
    ],
    metric: "+55% bookings",
    gradient: "from-pink-500/30 to-fuchsia-500/20",
  },
];

export function Portfolio() {
  const { t, lang } = useLang();
  const { open } = useQuoteModal();
  const [filter, setFilter] = React.useState<"all" | Category>("all");
  const [selected, setSelected] = React.useState<Project | null>(null);
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const filters: { key: "all" | Category; label: string }[] = [
    { key: "all", label: t("pf_filter_all") },
    { key: "woo", label: t("pf_filter_woo") },
    { key: "custom", label: t("pf_filter_custom") },
    { key: "corp", label: t("pf_filter_corp") },
  ];

  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  const categoryLabels: Record<Category, string> = {
    woo: t("pf_filter_woo"),
    custom: t("pf_filter_custom"),
    corp: t("pf_filter_corp"),
  };

  return (
    <section id="portfolio" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          kicker={t("pf_kicker")}
          title={t("pf_title")}
          sub={t("pf_sub")}
        />

        {/* Filter buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                filter === f.key
                  ? "text-cyan-foreground"
                  : "border border-white/10 bg-white/5 text-muted-foreground hover:border-cyan/30 hover:text-foreground"
              }`}
            >
              {filter === f.key && (
                <motion.span
                  layoutId="pf-filter-active"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan to-cyan/80 shadow-[0_0_20px_-4px_rgba(139,92,246,0.7)]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                className="group relative"
              >
                <button
                  onClick={() => setSelected(p)}
                  className="glass relative flex h-full w-full flex-col overflow-hidden rounded-2xl text-start transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan/20 hover:shadow-2xl hover:shadow-cyan/10"
                >
                  {/* Browser mockup frame */}
                  <div className="relative overflow-hidden">
                    {/* Browser chrome bar */}
                    <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/30 px-3 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                      <div className="ms-2 flex-1 truncate rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground" dir="ltr">
                        {p.url}
                      </div>
                    </div>
                    {/* Realistic website UI mockup — varies by category */}
                    <div className={`relative h-40 overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                      <div className="absolute inset-0 bg-grid opacity-20" />
                      <ProjectMockup category={p.category} icon={p.icon} />

                      {/* Live badge */}
                      <span className="absolute top-2.5 end-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-green-400 backdrop-blur-sm ring-1 ring-green-400/30">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
                        </span>
                        {t("pf_badge_live")}
                      </span>

                      {/* Location */}
                      <span className="absolute top-2.5 start-2.5 rounded-md bg-black/60 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm ring-1 ring-white/10">
                        {p.location}
                      </span>

                      {/* Metric */}
                      <span className="absolute bottom-2.5 end-2.5 rounded-md bg-cyan/90 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-foreground">
                        {p.metric}
                      </span>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs font-medium text-cyan">
                      {lang === "ar" ? p.clientAr : p.clientEn}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-foreground">
                      {lang === "ar" ? p.titleAr : p.titleEn}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-2">
                      {lang === "ar" ? p.descAr : p.descEn}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                      {p.tech.length > 4 && (
                        <span className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-cyan">
                          +{p.tech.length - 4}
                        </span>
                      )}
                    </div>

                    {/* CTA */}
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan transition-colors group-hover:text-cyan/80">
                      {t("pf_view")}
                      <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </span>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Rating bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col items-center justify-between gap-4 rounded-2xl glass p-6 sm:flex-row"
        >
          <div className="flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {lang === "ar"
                ? "4.9/5 من أكثر من 60 تقييم عميل"
                : "4.9/5 from 60+ client reviews"}
            </p>
          </div>
          <Button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            variant="outline"
            className="border-cyan/30 text-cyan hover:bg-cyan/10"
          >
            {lang === "ar" ? "ابدأ مشروعك الآن" : "Start your project now"}
            <Arrow className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>

      {/* Project detail modal */}
      <ProjectModal
        project={selected}
        categoryLabels={categoryLabels}
        onClose={() => setSelected(null)}
        onStartQuote={() => {
          setSelected(null);
          open();
        }}
      />
    </section>
  );
}

/**
 * Realistic website UI mockup rendered purely in CSS.
 * Renders different layouts based on project category:
 * - woo: E-commerce store UI (header, hero banner, product grid)
 * - custom: Dashboard/API panel (sidebar, chart bars, data cards)
 * - corp: Corporate site (header nav, hero heading, feature row)
 */
function ProjectMockup({
  category,
  icon: Icon,
  large = false,
}: {
  category: Category;
  icon: React.ElementType;
  large?: boolean;
}) {
  const pad = large ? "p-5" : "p-3.5";
  const gap = large ? "gap-2" : "gap-1.5";
  const barH = large ? "h-2" : "h-1.5";
  const cardH = large ? "h-12" : "h-9";

  return (
    <div className={`absolute inset-0 flex flex-col ${pad}`}>
      {category === "woo" && (
        <>
          {/* Store header: logo + search + cart */}
          <div className={`flex items-center ${gap}`}>
            <div className={`${barH} w-5 rounded-full bg-white/25`} />
            <div className={`${barH} flex-1 rounded-full bg-white/10`} />
            <div className={`flex ${gap}`}>
              <div className={`${barH} w-3 rounded-full bg-white/15`} />
              <div className={`flex h-3 w-3 items-center justify-center rounded bg-cyan/40`}>
                <Icon className="h-2 w-2 text-white" />
              </div>
            </div>
          </div>
          {/* Hero banner */}
          <div className={`mt-2 flex items-center rounded-lg bg-white/8 ${large ? "h-10" : "h-8"} ${pad}`}>
            <div className="flex-1 space-y-1">
              <div className={`${barH} w-2/3 rounded-full bg-white/20`} />
              <div className={`${barH} w-1/2 rounded-full bg-white/12`} />
            </div>
            <div className={`rounded ${large ? "h-7 w-12" : "h-5 w-9"} bg-gradient-to-r from-cyan/40 to-orange/30`} />
          </div>
          {/* Product grid 2x2 */}
          <div className={`mt-2 grid flex-1 grid-cols-2 ${gap}`}>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col justify-between rounded-md bg-white/6 p-1.5">
                <div className={`flex-1 rounded-sm bg-white/10`} />
                <div className="mt-1 flex items-center justify-between">
                  <div className={`${barH} w-2/3 rounded-full bg-white/12`} />
                  <div className={`${barH} w-3 rounded-full bg-orange/40`} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {category === "custom" && (
        <>
          {/* Dashboard header */}
          <div className={`flex items-center ${gap}`}>
            <div className={`flex h-3 w-3 items-center justify-center rounded bg-cyan/30`}>
              <Icon className="h-2 w-2 text-white" />
            </div>
            <div className={`${barH} w-8 rounded-full bg-white/20`} />
            <div className="ms-auto flex gap-1">
              <div className={`${barH} w-4 rounded-full bg-white/12`} />
              <div className={`${barH} w-3 rounded-full bg-white/12`} />
            </div>
          </div>
          {/* Body: sidebar + main */}
          <div className={`mt-2 flex flex-1 ${gap}`}>
            {/* Sidebar */}
            <div className={`flex w-1/4 flex-col ${gap} rounded-md bg-white/5 p-1.5`}>
              <div className={`${barH} w-full rounded-full bg-cyan/30`} />
              <div className={`${barH} w-2/3 rounded-full bg-white/10`} />
              <div className={`${barH} w-3/4 rounded-full bg-white/10`} />
              <div className={`${barH} w-1/2 rounded-full bg-white/10`} />
            </div>
            {/* Main panel */}
            <div className={`flex flex-1 flex-col ${gap}`}>
              {/* Chart bars */}
              <div className={`flex flex-1 items-end ${gap} rounded-md bg-white/5 p-2`}>
                {[40, 65, 50, 80, 60, 90].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm bg-gradient-to-t from-cyan/30 to-cyan/60"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              {/* Data cards */}
              <div className={`flex ${gap}`}>
                <div className={`flex-1 rounded-md ${cardH} bg-white/6 p-1`}>
                  <div className={`${barH} w-1/2 rounded-full bg-orange/40`} />
                </div>
                <div className={`flex-1 rounded-md ${cardH} bg-white/6 p-1`}>
                  <div className={`${barH} w-2/3 rounded-full bg-white/15`} />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {category === "corp" && (
        <>
          {/* Corporate nav */}
          <div className={`flex items-center ${gap}`}>
            <div className={`flex h-3 w-3 items-center justify-center rounded bg-cyan/30`}>
              <Icon className="h-2 w-2 text-white" />
            </div>
            <div className="ms-auto flex gap-1.5">
              <div className={`${barH} w-4 rounded-full bg-white/15`} />
              <div className={`${barH} w-3 rounded-full bg-white/12`} />
              <div className={`${barH} w-5 rounded-full bg-white/12`} />
            </div>
          </div>
          {/* Hero section */}
          <div className={`mt-2 flex flex-1 flex-col justify-center ${pad}`}>
            <div className={`${large ? "h-3" : "h-2.5"} w-3/4 rounded-full bg-white/25`} />
            <div className={`mt-1.5 ${large ? "h-3" : "h-2.5"} w-1/2 rounded-full bg-white/15`} />
            <div className={`mt-2 ${barH} w-2/3 rounded-full bg-white/10`} />
            {/* CTA button */}
            <div className={`mt-2 ${large ? "h-4 w-16" : "h-3 w-12"} rounded-full bg-gradient-to-r from-cyan/50 to-cyan/30`} />
          </div>
          {/* Feature cards row */}
          <div className={`mt-1 flex ${gap}`}>
            {[0, 1, 2].map((i) => (
              <div key={i} className={`flex-1 rounded-md ${cardH} bg-white/6 p-1`}>
                <div className={`mb-1 ${large ? "h-2 w-2" : "h-1.5 w-1.5"} rounded bg-cyan/40`} />
                <div className={`${barH} w-3/4 rounded-full bg-white/12`} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ProjectModal({
  project,
  categoryLabels,
  onClose,
  onStartQuote,
}: {
  project: Project | null;
  categoryLabels: Record<Category, string>;
  onClose: () => void;
  onStartQuote: () => void;
}) {
  const { t, lang } = useLang();
  const isOpen = project !== null;

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="glass-strong max-h-[92vh] w-[95vw] max-w-2xl overflow-y-auto scrollbar-thin rounded-2xl border-cyan/20 p-0">
        {project && (
          <>
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-2xl">
              <div className="absolute -top-20 -end-10 h-44 w-44 rounded-full bg-cyan/20 blur-3xl" />
              <div className="absolute -bottom-16 -start-10 h-44 w-44 rounded-full bg-orange/20 blur-3xl" />
            </div>

            <DialogHeader className="space-y-3 p-6 pb-2 text-start">
              {/* Browser mockup with larger image */}
              <div className="overflow-hidden rounded-xl border border-white/10">
                <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/40 px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                  <div className="ms-2 flex-1 truncate rounded-md bg-white/5 px-2 py-0.5 font-mono text-[10px] text-muted-foreground" dir="ltr">
                    {project.url}
                  </div>
                </div>
                <div className={`relative h-52 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <ProjectMockup category={project.category} icon={project.icon} large />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan">
                  <Tag className="h-3 w-3" />
                  {categoryLabels[project.category]}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  {project.location}
                </span>
              </div>

              <DialogTitle className="text-2xl font-bold text-foreground">
                {lang === "ar" ? project.titleAr : project.titleEn}
              </DialogTitle>
              <p className="text-sm text-cyan">
                {lang === "ar" ? project.clientAr : project.clientEn}
              </p>
            </DialogHeader>

            <div className="space-y-5 p-6 pt-3">
              {/* Description */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {lang === "ar" ? project.descAr : project.descEn}
              </p>

              {/* Results grid */}
              <div className="grid grid-cols-3 gap-3">
                {project.results.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-white/10 bg-white/5 p-3 text-center"
                  >
                    <p className="text-xl font-extrabold text-gradient-cyan sm:text-2xl">
                      {r.value}
                    </p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">
                      {lang === "ar" ? r.labelAr : r.labelEn}
                    </p>
                  </div>
                ))}
              </div>

              {/* Challenge & Solution */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-orange/20 bg-orange/5 p-4">
                  <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-orange">
                    <Zap className="h-4 w-4" />
                    {t("pm_challenge")}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {lang === "ar" ? project.challengeAr : project.challengeEn}
                  </p>
                </div>
                <div className="rounded-xl border border-cyan/20 bg-cyan/5 p-4">
                  <h4 className="mb-2 flex items-center gap-1.5 text-sm font-bold text-cyan">
                    <CheckCircle2 className="h-4 w-4" />
                    {t("pm_solution")}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {lang === "ar" ? project.solutionAr : project.solutionEn}
                  </p>
                </div>
              </div>

              {/* Tech stack */}
              <div>
                <h4 className="mb-2 text-sm font-bold text-foreground">
                  {t("pm_tech")}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-cyan/20 bg-cyan/5 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-3 pt-2">
                <Button
                  onClick={onStartQuote}
                  className="flex-1 bg-gradient-to-r from-cyan to-cyan/80 text-cyan-foreground shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]"
                >
                  {t("pm_cta")}
                </Button>
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="border-white/15 text-muted-foreground hover:bg-white/5"
                >
                  <X className="h-4 w-4" />
                  {t("pm_close")}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
