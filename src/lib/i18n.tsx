"use client";

import * as React from "react";

export type Lang = "ar" | "en";

type Dict = Record<string, string>;

export const translations: Record<Lang, Dict> = {
  ar: {
    // Brand
    brand: "ElBoni Tech",
    slogan:
      "ElBoni Tech | هندسة WooCommerce وWordPress مخصصة — السعودية ومصر",

    // Nav
    nav_home: "الرئيسية",
    nav_services: "الخدمات",
    nav_portfolio: "الأعمال",
    nav_pricing: "الأسعار",
    nav_faq: "الأسئلة",
    nav_contact: "تواصل",
    nav_get_quote: "اطلب عرض سعر",
    lang_label: "EN",

    // Hero
    hero_badge: "مواقع ومتاجر WordPress & WooCommerce احترافية",
    hero_title_1: "نصمم ونطور مواقع ومتاجر",
    hero_title_highlight: "WordPress & WooCommerce",
    hero_title_2: "احترافية تُنمّي تجارتك",
    hero_sub:
      "نجمع بين جمال التصميم وسهولة الإدارة في ووردبريس، مع تدعيم متجرك بكود مخصص وحلول APIs عند الحاجة لسرعة فائقة وأمان متكامل.",
    hero_cta_primary: "احجز استشارة مجانية",
    hero_cta_secondary: "شاهد أعمالنا",
    hero_cta_tertiary: "أو اطلب عرض سعر خلال 24 ساعة",
    hero_stat_projects: "PageSpeed مستهدف 95+",
    hero_stat_speed: "تكامل Mada / Tabby / Tamara / Fawry / Paymob",
    hero_stat_clients: "ZATCA-ready عند الحاجة",
    hero_stat_uptime: "دعم عربي مباشر عبر واتساب",
    hero_scroll: "اكتشف المزيد",

    // Tech badges
    badge_php: "PHP مخصص",
    badge_api: "WooCommerce REST API",
    badge_speed: "تحسين السرعة 95+",
    badge_payments: "ربط مدفوعات KSA & EG",

    // Trust strip (B8)
    trust_kicker: "بوابات وتقنيات نربطها",
    trust_title: "تكاملات مدفوعات وفوترة جاهزة للسوق المحلي",

    // Advantage
    adv_kicker: "لماذا الكود المخصص؟",
    adv_title: "الفرق مش في الشكل… الفرق في الأساس",
    adv_sub:
      "القوالب الجاهزة توصلّك لصفحة حلوة بسرعة. لكن المتجر الجاد محتاج طبقة هندسية: أداء، أمان، تكاملات محلية، وقابلية تعديل من غير فوضى إضافات.",
    adv_a_title: "منطق PHP مخصص",
    adv_a_desc: "نبني الوظائف اللي مشروعك محتاجها فعليًا — مش منكدّس Plugins فوق بعض.",
    adv_b_title: "واجهة خفيفة (CSS/JS نظيف)",
    adv_b_desc: "أقل وزن = تحميل أسرع = تجربة شراء أفضل على الموبايل.",
    adv_c_title: "APIs وبوابات الدفع",
    adv_c_desc: "Mada، Tabby، Tamara، Fawry، Paymob، وربط ERP/ZATCA حسب احتياجك.",
    adv_d_title: "أمان وقابلية توسّع",
    adv_d_desc: "هيكل واضح، صلاحيات مضبوطة، وأساس يتحمّل نمو المنتجات والطلبات.",

    // Services
    svc_kicker: "خدماتنا",
    svc_title: "خدمات متكاملة لبناء وتطوير موقعك",
    svc_sub:
      "كل خدمة مربوطة بنتيجة عملية: سرعة، تحويل، التزام تنظيمي، أو تشغيل يومي أهدى.",
    svc_1_title: "متاجر WooCommerce عالية الأداء",
    svc_1_desc:
      "بناء متجر كامل بالكود: كتالوج، سلة، دفع، شحن، وتنبيهات. نركز على سرعة الموبايل وسلاسة إتمام الطلب — خصوصًا لأسواق السعودية ومصر.",
    svc_2_title: "إضافات ووردبريس على مقاس عملك",
    svc_2_desc:
      "لو عندك سير عمل غير تقليدي (شحن، عضويات، تسعير، مزامنة مخزون) نبرمج Plugin خاص بدل ما نلوّي القالب.",
    svc_3_title: "مواقع تعريفية سريعة ومحسّنة للظهور",
    svc_3_desc:
      "موقع شركة خفيف، واضح، ومبني للثقة: خدمات، أعمال، تواصل، وأساسيات SEO تقنية. مناسب للشركات اللي عايزة حضور رقمي محترم من غير متجر.",
    svc_4_title: "إنقاذ متاجر بطيئة أو مكسورة",
    svc_4_desc:
      "تدقيق أداء، تنظيف إضافات، إصلاح أخطاء checkout، وتحسين Core Web Vitals. مناسب لو متجرك شغال بس «ثقيل» أو بيضيّع طلبات.",

    // Portfolio
    pf_kicker: "الأعمال",
    pf_title: "مشاريع نعتزّ بهندستها",
    pf_sub:
      "نختار نعرض نوع المشكلة اللي حلّيناها — مش صور ديكور. كل مشروع أدناه يوضح التحدي، ما تم بناؤه، والأثر القابل للقياس.",
    pf_filter_all: "الكل",
    pf_filter_woo: "متاجر ووكومرس",
    pf_filter_custom: "حلول مخصصة و APIs",
    pf_filter_corp: "مواقع شركات",
    pf_view: "تفاصيل المشروع",
    pf_badge_live: "مباشر",

    // Portfolio modal
    pm_title: "دراسة الحالة",
    pm_client: "العميل",
    pm_location: "الموقع",
    pm_category: "الفئة",
    pm_tech: "التقنيات المستخدمة",
    pm_challenge: "التحدي",
    pm_solution: "ما بنيناه",
    pm_results: "الأثر",
    pm_close: "إغلاق",
    pm_cta: "ابدأ مشروعاً مشابهاً",

    // Pricing
    pr_kicker: "الأسعار",
    pr_title: "أسعار واضحة… والنطاق أوضح",
    pr_sub:
      "الأرقام أدناه «تبدأ من» حسب نطاق المشروع. بعد مكالمة قصيرة نثبّت العرض كتابةً: التسليمات، المدة، وعدد جولات التعديل — بدون مفاآت.",
    pr_starts: "يبدأ من",
    pr_popular: "الأكثر طلباً",
    pr_per_project: "/ مشروع",
    pr_per_month: "/ شهرياً",
    pr_egp: "ج.م",
    pr_sar: "ر.س",
    pr_usd: "دولار",
    pr_custom_quote: "اطلب سعر مخصص",
    pr_included_label: "مشمول",
    pr_excluded_label: "غير مشمول (يُسعّر منفصلاً)",
    pr_timeline_label: "المدة الإرشادية",
    pr_note:
      "كل الأسعار تقديرية وتُعتمد نهائيًا بعد فهم نطاق مشروعك. نكتب العرض بتسليمات واضحة — بلا بنود رمادية.",
    pr_1_name: "موقع الشركة",
    pr_1_tagline: "Corporate Web Package",
    pr_1_who: "للشركات والعيادات والمكاتب اللي محتاجة حضور رقمي قوي بدون متجر.",
    pr_1_timeline: "10–18 يوم عمل",
    pr_1_cta: "اطلب عرض موقع تعريفي",
    pr_1_included: "حتى 8 صفحات أساسية|تصميم مخصص (HTML/CSS/JS) على WordPress|لوحة تحكم سهلة للفريق|إعدادات SEO تقنية أساسية|هدف سرعة تحميل 90+|30 يوم دعم فني بعد التسليم|جولتان تعديلات على التصميم والمحتوى",
    pr_1_excluded: "كتابة محتوى طويلة / تصوير احترافي|تعدد لغات متقدم|أنظمة حجز معقدة|متجر إلكتروني",
    pr_2_name: "متجر WooCommerce",
    pr_2_tagline: "E-Commerce Package",
    pr_2_who: "لعلامات تبيع أونلاين في السعودية أو مصر وتحتاج أساس بيعي جاد.",
    pr_2_timeline: "4–6 أسابيع",
    pr_2_cta: "اطلب عرض متجر",
    pr_2_included: "متجر WooCommerce كامل المزايا الأساسية|تصميم مخصص عالي التحويل (موبايل أولًا)|ربط بوابة دفع رئيسية حسب الدولة|تهيئة الشحن الأساسية|هدف أداء 95+ و Core Web Vitals|إعدادات أمان ونسخ احتياطي أولي|90 يوم دعم فني + جلسة تدريب|3 جولات تعديلات متفق عليها",
    pr_2_excluded: "إدارة تشغيل المتجر اليومية|إعلانات مدفوعة|أكثر من بوابة دفع/شحن دون الاتفاق",
    pr_3_name: "Care Plan",
    pr_3_tagline: "Maintenance & Care",
    pr_3_who: "بعد الإطلاق — عشان المتجر يفضل سريع وآمن ومحدّث.",
    pr_3_timeline: "اشتراك شهري",
    pr_3_cta: "فعّل باقة الصيانة",
    pr_3_included: "مراقبة أمان أساسية|نسخ احتياطي دوري|تحديثات نواة/إضافات بحذر|إصلاح أعطال فنية ضمن الباقة|تحسينات أداء خفيفة مستمرة|تقرير شهري مختصر|دعم واتساب بأولوية",
    pr_3_excluded: "الميزات الجديدة تُسعّر منفصلة|أعطال بسبب تعديلات طرف ثالث تُراجع أولًا",

    // Testimonials
    ts_kicker: "آراء العملاء",
    ts_title: "ماذا يقول من بنينا لهم",
    ts_sub:
      "نتائج ملموسة من مؤسسين وشركات اختاروا الكود المخصص على القوالب الجاهزة.",

    // FAQ
    faq_kicker: "الأسئلة الشائعة",
    faq_title: "أسئلة مباشرة… وإجابات واضحة",
    faq_sub: "لم تجد إجابتك؟ تواصل معنا مباشرة عبر واتساب أو البريد.",

    // Contact / Final CTA
    ct_kicker: "تواصل معنا",
    ct_title: "جاهز تبني متجرك على أساس صح؟",
    ct_sub: "ابعت لنا فكرة مشروعك اليوم — نرجع لك خلال 24 ساعة بخطة مقترحة ونطاق مبدئي وخطوة تالية واضحة.",
    ct_name: "الاسم الكامل",
    ct_name_ph: "اكتب اسمك",
    ct_email: "البريد الإلكتروني",
    ct_email_ph: "you@example.com",
    ct_phone: "رقم الهاتف / واتساب",
    ct_phone_ph: "+20 / +966",
    ct_service: "نوع الخدمة",
    ct_service_woo: "متجر ووكومرس",
    ct_service_plugin: "إضافة / API مخصص",
    ct_service_corp: "موقع تعريفي",
    ct_service_maint: "صيانة وتسريع",
    ct_message: "تفاصيل المشروع",
    ct_message_ph: "اكتب تفاصيل مشروعك ومتطلباتك...",
    ct_submit: "أرسل الطلب",
    ct_whatsapp: "راسلنا على واتساب",
    ct_email_direct: "راسلنا بالبريد",
    ct_success: "تم استلام طلبك بنجاح! سنعاود التواصل خلال 24 ساعة.",

    // Quote modal
    qm_title: "اطلب عرض سعر مخصص",
    qm_sub: "املأ التفاصيل وسنرسل لك عرضاً مفصّلاً خلال 24 ساعة.",
    qm_name: "الاسم",
    qm_email: "البريد الإلكتروني",
    qm_phone: "رقم التواصل",
    qm_package: "الباقة المهتم بها",
    qm_budget: "الميزانية التقريبية",
    qm_details: "تفاصيل المشروع",
    qm_details_ph: "اكتب متطلباتك ومميزات مشروعك...",
    qm_submit: "أرسل طلب السعر",
    qm_success: "تم إرسال طلبك! سنرسل عرض السعر خلال 24 ساعة.",

    // Privacy & Terms
    privacy_title: "سياسة الخصوصية",
    privacy_body: "نحترم خصوصيتك. نجمع فقط البيانات الضرورية لتقديم خدماتنا والرد على استفساراتك عبر النماذج أو واتساب. لا نبيع بياناتك لأي طرف ثالث. جميع البيانات تُخزّن بشكل آمن وتُستخدم حصريًا لتواصلنا معك بخصوص مشروعك. يمكنك طلب حذف بياناتك في أي وقت عبر مراسلتنا على hello@elboni.tech.",
    terms_title: "الشروط والأحكام",
    terms_body: "الأسعار المعروضة تقديرية وتُعتمد نهائيًا بعد فهم نطاق المشروع وتوقيع اتفاقية عمل واضحة. التسليمات والمدد وعدد جولات التعديل تُحدَّد كتابةً في العرض النهائي. الدفعات تتم على مراحل مرتبطة بتسليمات محددة. أي تعديلات خارج النطاق المتفق عليه تُسعّر منفصلاً. الضمان على الأعمال المنفّذة 30 يومًا للإصلاحات الفنية غير الناتجة عن تعديلات طرف ثالث.",

    // Footer
    footer_tagline: "هندسة WordPress وWooCommerce مخصصة للسعودية ومصر.",
    footer_links: "روابط",
    footer_services: "الخدمات",
    footer_contact: "تواصل",
    footer_privacy: "سياسة الخصوصية",
    footer_terms: "الشروط",
    footer_rights: "جميع الحقوق محفوظة",
    footer_made: "صُمّم وكُتب بكود نظيف",
  },

  en: {
    // Brand
    brand: "ElBoni Tech",
    slogan:
      "ElBoni Tech | Custom WooCommerce & WordPress Engineering — KSA & Egypt",

    // Nav
    nav_home: "Home",
    nav_services: "Services",
    nav_portfolio: "Work",
    nav_pricing: "Pricing",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    nav_get_quote: "Get a Quote",
    lang_label: "ع",

    // Hero
    hero_badge: "Professional WordPress & WooCommerce Websites",
    hero_title_1: "Engineering High-Performance",
    hero_title_highlight: "WordPress & WooCommerce",
    hero_title_2: "Stores Coded for Growth",
    hero_sub:
      "Sleek, user-friendly WordPress & WooCommerce solutions tailored for Saudi and Egyptian markets—boosted with clean custom code when your business needs it.",
    hero_cta_primary: "Book a Free Consultation",
    hero_cta_secondary: "View Our Work",
    hero_cta_tertiary: "Or get a quote within 24 hours",
    hero_stat_projects: "Target PageSpeed 95+",
    hero_stat_speed: "Mada / Tabby / Tamara / Fawry / Paymob",
    hero_stat_clients: "ZATCA-ready when needed",
    hero_stat_uptime: "Direct Arabic support via WhatsApp",
    hero_scroll: "Discover more",

    // Tech badges
    badge_php: "Custom PHP",
    badge_api: "WooCommerce REST API",
    badge_speed: "Speed Optimization 95+",
    badge_payments: "KSA & EG Payment Integrations",

    // Trust strip (B8)
    trust_kicker: "Gateways & Tech We Integrate",
    trust_title: "Payment and invoicing integrations ready for local markets",

    // Advantage
    adv_kicker: "Why Custom Code?",
    adv_title: "It's not about looks… it's about the foundation",
    adv_sub:
      "Ready-made templates get you a nice-looking page fast. But a serious store needs an engineering layer: performance, security, local integrations, and the ability to iterate without plugin chaos.",
    adv_a_title: "Custom PHP Logic",
    adv_a_desc: "We build the functions your project actually needs — not a pile of stacked plugins.",
    adv_b_title: "Lightweight UI (Clean CSS/JS)",
    adv_b_desc: "Less weight = faster loading = a better mobile shopping experience.",
    adv_c_title: "APIs & Payment Gateways",
    adv_c_desc: "Mada, Tabby, Tamara, Fawry, Paymob, and ERP/ZATCA integration as you need it.",
    adv_d_title: "Security & Scalability",
    adv_d_desc: "Clear structure, proper permissions, and a foundation that handles growth in products and orders.",

    // Services
    svc_kicker: "Our Services",
    svc_title: "Comprehensive WordPress Services",
    svc_sub:
      "Every service is tied to a practical outcome: speed, conversion, compliance, or smoother daily operations.",
    svc_1_title: "High-Performance WooCommerce Stores",
    svc_1_desc:
      "Full store built with code: catalog, cart, checkout, shipping, and notifications. We focus on mobile speed and checkout smoothness — especially for the Saudi and Egyptian markets.",
    svc_2_title: "Custom WordPress Plugins Built to Fit",
    svc_2_desc:
      "If you have a non-standard workflow (shipping, memberships, pricing, inventory sync) we code a custom plugin instead of bending a template.",
    svc_3_title: "Fast Corporate Sites Optimized for Visibility",
    svc_3_desc:
      "A lightweight, clear, trust-focused company site: services, work, contact, and technical SEO basics. For businesses that want a solid digital presence without a store.",
    svc_4_title: "Rescuing Slow or Broken Stores",
    svc_4_desc:
      "Performance audit, plugin cleanup, checkout bug fixes, and Core Web Vitals improvement. For when your store works but feels heavy or drops orders.",

    // Portfolio
    pf_kicker: "Work",
    pf_title: "Projects we're proud to have engineered",
    pf_sub:
      "We show the type of problem we solved — not stock photos. Each project below covers the challenge, what we built, and the measurable impact.",
    pf_filter_all: "All",
    pf_filter_woo: "WooCommerce",
    pf_filter_custom: "Custom Code & APIs",
    pf_filter_corp: "Corporate",
    pf_view: "Project Details",
    pf_badge_live: "Live",

    // Portfolio modal
    pm_title: "Case Study",
    pm_client: "Client",
    pm_location: "Location",
    pm_category: "Category",
    pm_tech: "Tech Stack Used",
    pm_challenge: "The Challenge",
    pm_solution: "What We Built",
    pm_results: "Impact",
    pm_close: "Close",
    pm_cta: "Start a similar project",

    // Pricing
    pr_kicker: "Pricing",
    pr_title: "Clear pricing… and clearer scope",
    pr_sub:
      "The numbers below are «starting from» based on project scope. After a short call we lock the offer in writing: deliverables, timeline, and revision rounds — no surprises.",
    pr_starts: "Starts from",
    pr_popular: "Most Popular",
    pr_per_project: "/ project",
    pr_per_month: "/ monthly",
    pr_egp: "EGP",
    pr_sar: "SAR",
    pr_usd: "USD",
    pr_custom_quote: "Request Custom Quote",
    pr_included_label: "Included",
    pr_excluded_label: "Not included (priced separately)",
    pr_timeline_label: "Estimated timeline",
    pr_note:
      "All prices are estimates and finalized after understanding your project scope. We write the offer with clear deliverables — no grey clauses.",
    pr_1_name: "Company Website",
    pr_1_tagline: "Corporate Web Package",
    pr_1_who: "For companies, clinics, and offices that need a strong digital presence without a store.",
    pr_1_timeline: "10–18 working days",
    pr_1_cta: "Request a Corporate Site Quote",
    pr_1_included: "Up to 8 core pages|Custom design (HTML/CSS/JS) on WordPress|Easy dashboard for your team|Basic technical SEO setup|Target loading speed 90+|30 days post-launch support|2 revision rounds on design & content",
    pr_1_excluded: "Long-form copywriting / pro photography|Advanced multilingual setup|Complex booking systems|E-commerce store",
    pr_2_name: "WooCommerce Store",
    pr_2_tagline: "E-Commerce Package",
    pr_2_who: "For brands selling online in Saudi Arabia or Egypt that need a serious commercial foundation.",
    pr_2_timeline: "4–6 weeks",
    pr_2_cta: "Request a Store Quote",
    pr_2_included: "Full-featured WooCommerce store|Custom high-conversion design (mobile-first)|Primary payment gateway by country|Basic shipping setup|Target 95+ performance & Core Web Vitals|Security & backup setup|90 days support + training session|3 agreed revision rounds",
    pr_2_excluded: "Daily store operations management|Paid advertising|More than one payment/shipping gateway without agreement",
    pr_3_name: "Care Plan",
    pr_3_tagline: "Maintenance & Care",
    pr_3_who: "Post-launch — to keep your store fast, secure, and up to date.",
    pr_3_timeline: "Monthly subscription",
    pr_3_cta: "Activate Care Plan",
    pr_3_included: "Basic security monitoring|Periodic backups|Careful core/plugin updates|Bug fixes within plan scope|Ongoing light performance tweaks|Brief monthly report|Priority WhatsApp support",
    pr_3_excluded: "New features priced separately|Third-party-modification bugs reviewed first",

    // Testimonials
    ts_kicker: "Testimonials",
    ts_title: "What the people we built for say",
    ts_sub:
      "Tangible results from founders and companies who chose custom code over ready-made templates.",

    // FAQ
    faq_kicker: "Frequently Asked Questions",
    faq_title: "Direct questions… clear answers",
    faq_sub: "Didn't find your answer? Reach us directly via WhatsApp or email.",

    // Contact / Final CTA
    ct_kicker: "Contact Us",
    ct_title: "Ready to build your store on a solid foundation?",
    ct_sub: "Send us your project idea today — we'll get back within 24 hours with a proposed plan, initial scope, and a clear next step.",
    ct_name: "Full Name",
    ct_name_ph: "Enter your name",
    ct_email: "Email Address",
    ct_email_ph: "you@example.com",
    ct_phone: "Phone / WhatsApp",
    ct_phone_ph: "+20 / +966",
    ct_service: "Service Type",
    ct_service_woo: "WooCommerce Store",
    ct_service_plugin: "Custom Plugin / API",
    ct_service_corp: "Corporate Website",
    ct_service_maint: "Maintenance & Speed",
    ct_message: "Project Details",
    ct_message_ph: "Describe your project and requirements...",
    ct_submit: "Send Request",
    ct_whatsapp: "Message us on WhatsApp",
    ct_email_direct: "Email Us Directly",
    ct_success: "Your request was received! We'll get back within 24 hours.",

    // Quote modal
    qm_title: "Request a Custom Quote",
    qm_sub: "Fill in the details and we'll send a detailed quote within 24 hours.",
    qm_name: "Name",
    qm_email: "Email",
    qm_phone: "Contact Number",
    qm_package: "Package of Interest",
    qm_budget: "Approximate Budget",
    qm_details: "Project Details",
    qm_details_ph: "Describe your requirements and features...",
    qm_submit: "Send Quote Request",
    qm_success: "Your request was sent! We'll send the quote within 24 hours.",

    // Privacy & Terms
    privacy_title: "Privacy Policy",
    privacy_body: "We respect your privacy. We collect only the data necessary to provide our services and respond to your inquiries via forms or WhatsApp. We never sell your data to third parties. All data is stored securely and used exclusively to contact you about your project. You can request deletion of your data at any time by emailing hello@elboni.tech.",
    terms_title: "Terms & Conditions",
    terms_body: "Displayed prices are estimates and finalized after understanding the project scope and signing a clear work agreement. Deliverables, timelines, and revision rounds are specified in writing in the final offer. Payments are made in milestones tied to specific deliverables. Any changes outside the agreed scope are priced separately. Warranty on delivered work is 30 days for technical fixes not caused by third-party modifications.",

    // Footer
    footer_tagline: "Custom WordPress & WooCommerce engineering for KSA & Egypt.",
    footer_links: "Links",
    footer_services: "Services",
    footer_contact: "Contact",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms",
    footer_rights: "All rights reserved",
    footer_made: "Designed & coded with clean code",
  },
};

interface LangContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  t: (key: string) => string;
  toggle: () => void;
  setLang: (l: Lang) => void;
  /** WhatsApp deep link with pre-filled, language-aware consultation message */
  waLink: string;
  /** Raw phone number for tel: links: +201040937943 */
  phone: string;
  /** Formatted phone for display: +20 10 4093 7943 */
  phoneDisplay: string;
}

const LangContext = React.createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>("ar");

  const setLang = React.useCallback((l: Lang) => {
    setLangState(l);
  }, []);

  const toggle = React.useCallback(() => {
    setLangState((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  React.useEffect(() => {
    const dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  const t = React.useCallback(
    (key: string) => translations[lang][key] ?? key,
    [lang]
  );

  const waLink = React.useMemo(() => {
    const msg =
      lang === "ar"
        ? "مرحبًا ElBoni Tech 👋\nأحتاج استشارة عن مشروع:\n- النوع: (متجر / موقع / إضافة / صيانة)\n- الدولة: (السعودية / مصر / أخرى)\n- وصف سريع:"
        : "Hello ElBoni Tech 👋\nI need a consultation about a project:\n- Type: (store / website / plugin / maintenance)\n- Country: (KSA / Egypt / Other)\n- Brief description:";
    return `https://wa.me/201040937943?text=${encodeURIComponent(msg)}`;
  }, [lang]);

  const value = React.useMemo<LangContextValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      t,
      toggle,
      setLang,
      waLink,
      phone: "+201040937943",
      phoneDisplay: "+20 10 4093 7943",
    }),
    [lang, t, toggle, setLang, waLink]
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = React.useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
