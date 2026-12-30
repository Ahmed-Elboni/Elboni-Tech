# 🚀 دليل نشر ElBoni Tech على Vercel (مجاني)

## المتطلبات قبل البدء
- حساب GitHub (مجاني على github.com)
- حساب Vercel (مجاني على vercel.com — سجّل بنفس حساب GitHub)

---

## الخطوة 1: رفع المشروع على GitHub

### 1.1 لو معندكش Git مثبّت:
نزّله من https://git-scm.com/downloads وثبّته.

### 1.2 افتح Terminal (أو Git Bash على ويندوز) واكتب:

```bash
# روّح لمجلد المشروع
cd /home/z/my-project

# اعمل repository جديد محلي
git init

# ضيف كل الملفات
git add .

# اعمل أول commit
git commit -m "ElBoni Tech landing page — production ready"
```

### 1.3 اعمل repository جديد على GitHub:
1. روح https://github.com/new
2. اسم الـ repo: `elboni-tech`
3. اختار **Private** أو **Public** (مفيش فرق مع Vercel المجاني)
4. **متختارش** "Add a README" أو "Add .gitignore" (عندنا بالفعل)
5. اضغط **Create repository**

### 1.4 اربط المشروع المحلي بـ GitHub وارفع:

```bash
# انسخ اسم المستخدم بتاعك مكان YOUR_USERNAME
git remote add origin https://github.com/YOUR_USERNAME/elboni-tech.git

# ارفع الكود
git branch -M main
git push -u origin main
```

لو طلب منك اسم المستخدم وكلمة المرور، استخدم **Personal Access Token** بدل كلمة المرور:
- روح https://github.com/settings/tokens
- اضغط **Generate new token (classic)**
- علّم `repo` 
- انسخ الـ token واستخدمه كلمة المرور

---

## الخطوة 2: النشر على Vercel

### 2.1 سجّل دخول على Vercel:
1. روح https://vercel.com
2. اضغط **Sign Up** → **Continue with GitHub**
3. وافّق على الصلاحيات

### 2.2 اعمل import للمشروع:
1. من الـ Dashboard، اضغط **Add New...** → **Project**
2. هتلاقي قائمة بـ repositories بتاعتك — اختار `elboni-tech`
3. لو مش ظاهر، اضغط **Adjust GitHub App Permissions** وادّي صلاحية لـ Vercel على الـ repo

### 2.3 إعدادات الـ Build (مهم!):
Vercel هيتكشّف أوتوماتيك إنه مشروع Next.js، بس اتأكد من:

| الإعداد | القيمة |
|---|---|
| **Framework Preset** | Next.js |
| **Build Command** | `next build` (الافتراضي تمام) |
| **Output Directory** | `.next` (الافتراضي تمام) |
| **Install Command** | `npm install` (الافتراضي تمام) |
| **Root Directory** | `./` (اتركه فاضي) |

### 2.4 Environment Variables:
**مش محتاج أي متغيرات بيئة!** صفحة الهبوط تعمل بالكامل في المتصفح بدون قاعدة بيانات.

لو حابب تضيف (اختياري):
```
DATABASE_URL=file:./dev.db
```
*(مش هيتستخدم، بس عشان prisma generate ما يدهلكش)*

### 2.5 اضغط **Deploy**:
- هتستنى 2-4 دقايق وهيتبني
- لما يخلّص، هتلاقي رابط زي: `elboni-tech-xxx.vercel.app`
- اضغط عليه وشوف موقعك مباشر! 🎉

---

## الخطوة 3: ربط دومين مخصص (اختياري)

### 3.1 من صفحة المشروع على Vercel:
1. اضغط **Settings** → **Domains**
2. اكتب دومينك: `elboni.tech` مثلاً
3. اضغط **Add**

### 3.2 عدّل DNS عند مزود الدومين:
اضيف السجلات دي عند اللي اشتريت منه الدومين (Namecheap, GoDaddy, إلخ):

| النوع | الاسم | القيمة |
|---|---|---|
| **A** | `@` | `76.76.21.21` |
| **CNAME** | `www` | `cname.vercel-dns.com` |

### 3.3 استنى 5-30 دقيقة:
Vercel هيتكشّف الدومين أوتوماتيك ويصدر له شهادة SSL مجانية (HTTPS).

---

## الخطوة 4: كل تحديث جديد بيطلع أوتوماتيك

كل ما تعمل `git push` على فرع `main`:
1. Vercel هيتكشّف التغيير
2. هيعمل build جديد أوتوماتيك
3. ينشر النسخة الجديدة على نفس الرابط
4. لو فيه خطأ، النسخة القديمة بتفضل شغّالة

---

## استكشاف الأخطاء

### المشكلة: Build فشل بـ "prisma generate"
**الحل:** من Vercel Project Settings → Environment Variables، ضيف:
```
DATABASE_URL=file:./dev.db
```
واعمل Redeploy.

### المشكلة: الصور مش بتظهر
**الحل:** تأكد إن `next.config.ts` فيه `images.remotePatterns` — موجود بالفعل في الكود.

### المشكلة: اللغة العربية بتظهر غلط
**الحل:** تأكد إن `<html lang="ar" dir="rtl">` في `layout.tsx` — موجود بالفعل.

---

## ملاحظات مهمة

✅ **الخطة المجانية بتشمل:**
- 100 GB bandwidth شهرياً (كفاية جداً لـ landing page)
- SSL مجاني (HTTPS)
- Deploy previews لكل branch
- Custom domains

❌ **الخطة المجانية ماتدعمش:**
- قاعدة بيانات دائمة (SQLite مش هيشتغل) — لكن صفحتنا مش محتاجاه
- WebSocket services — مش محتاجينها
- أكثر من 100 دقيقة build شهرياً (كفاية جداً)

---

## ملخص سريع (للمتقدمين)

```bash
# 1. ارفع على GitHub
git init && git add . && git commit -m "ElBoni Tech"
# اربط وارفع على github.com

# 2. من vercel.com → New Project → اختار الـ repo → Deploy

# 3. (اختياري) اربط دومين من Settings → Domains
```

**كده موقعك مباشر على الإنترنت مجاناً! 🚀**
