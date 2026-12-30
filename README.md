# ElBoni Tech — الموقع الرسمي

موقع تعريفي (Landing Page) لشركة **ElBoni Tech** المتخصصة في هندسة WordPress وWooCommerce بكود مخصّص لأسواق السعودية ومصر، مع تكاملات الدفع المحلية (Mada، Tabby، Tamara، Fawry، Paymob) والفوترة الإلكترونية ZATCA.

الموقع ثنائي اللغة بالكامل (عربي / إنجليزي) مع دعم كامل لاتجاه RTL، ومتجاوب مع جميع الأحجام.

## الأقسام

| القسم | الوظيفة |
|---|---|
| Hero | عرض القيمة الأساسية مع دعوة لطلب عرض سعر |
| Trust Strip | شعارات تقنيات ومنصات موثوقة |
| Advantage | لماذا الكود المخصّص أفضل من القوالب الجاهزة |
| Services | 4 خدمات رئيسية: متاجر WooCommerce، إضافات مخصّصة، مواقع تعريفية، إنقاذ المتاجر |
| Portfolio | نماذج أعمال سابقة |
| Pricing | باقات وأسعار واضحة |
| Testimonials | آراء العملاء |
| FAQ | أسئلة شائعة |
| Contact | نموذج تواصل + واتساب + بريد إلكتروني |

إضافة إلى: زر واتساب عائم، نافذة طلب عرض سعر، وسياسات قانونية (خصوصية وشروط).

## التقنيات

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** + **shadcn/ui** (مكوّنات Radix UI)
- **Framer Motion** للحركات
- نظام ترجمة داخلي (AR/EN) بدون مكتبات خارجية ثقيلة

## التشغيل محلياً

```bash
npm install
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000).

## النشر

المشروع منشور تلقائياً على **Vercel** عبر ربط مستودع GitHub:

- كل `git push` على فرع `main` يُطلق build ونشراً جديداً تلقائياً.
- الإعدادات في `vercel.json`: إطار Next.js، أوامر البناء والتثبيت، ومنطقة `sin1` (سنغافورة).
- لا يحتاج النشر أي متغيرات بيئة إلزامية. يمكن إضافة `DATABASE_URL` من إعدادات المشروع في Vercel عند الحاجة.

### خطوات النشر اليدوي (إن لزم)

1. ارفع المستودع إلى GitHub.
2. في Vercel: **Add New → Project** → اختر المستودع.
3. تأكد أن Framework Preset هو **Next.js** ثم اضغط **Deploy**.

## التواصل

- البريد: hello@elboni.tech
- الهاتف / واتساب: +20 10 4093 7943
- الموقع: https://elboni.tech

---

## English

Official website for **ElBoni Tech** — custom WordPress & WooCommerce engineering for the Saudi Arabian and Egyptian markets. Fully bilingual (Arabic/English) with RTL support, built with Next.js 16, React 19, TypeScript, Tailwind CSS v4 and shadcn/ui. Automatically deployed on Vercel from the `main` branch.
