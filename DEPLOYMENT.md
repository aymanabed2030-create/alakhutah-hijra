# دليل النشر - على خطاه

هذا الدليل يشرح كيفية نشر موقع على خطاه على الإنترنت.

## 🚀 خيارات النشر

### 1. Vercel (الخيار الأفضل والأسهل)

#### الخطوات:
1. **إنشاء حساب على Vercel**
   - اذهب إلى https://vercel.com
   - انقر على "Sign Up"
   - اختر "Continue with GitHub"

2. **ربط المشروع**
   - رفع المشروع على GitHub
   - في Vercel، انقر على "New Project"
   - اختر المشروع من GitHub

3. **إعدادات البناء**
   - Build Command: `pnpm build`
   - Output Directory: `dist`
   - Install Command: `pnpm install`

4. **متغيرات البيئة**
   - أضف المتغيرات التالية:
   ```
   DATABASE_URL=your-database-url
   JWT_SECRET=your-secret-key
   OPENAI_API_KEY=your-openai-key
   ```

5. **النشر**
   - انقر على "Deploy"
   - سيتم نشر الموقع تلقائياً

#### المميزات:
- ✅ نشر مجاني
- ✅ HTTPS تلقائي
- ✅ CDN عالمي
- ✅ نشر تلقائي عند التحديث

---

### 2. Netlify

#### الخطوات:
1. **إنشاء حساب على Netlify**
   - اذهب إلى https://netlify.com
   - انقر على "Sign up"

2. **ربط المشروع**
   - انقر على "New site from Git"
   - اختر GitHub
   - اختر المشروع

3. **إعدادات البناء**
   - Build command: `pnpm build`
   - Publish directory: `dist`

4. **النشر**
   - سيتم النشر تلقائياً

---

### 3. DigitalOcean App Platform

#### الخطوات:
1. **إنشاء حساب على DigitalOcean**
   - اذهب إلى https://digitalocean.com
   - أنشئ حساباً جديداً

2. **إنشاء تطبيق جديد**
   - اذهب إلى "Apps"
   - انقر على "Create Apps"
   - اختر GitHub

3. **إعدادات التطبيق**
   - Build command: `pnpm build`
   - Run command: `pnpm start`

4. **النشر**
   - انقر على "Deploy"

---

### 4. AWS (خيار متقدم)

#### الخطوات:
1. **إنشاء حساب AWS**
   - اذهب إلى https://aws.amazon.com
   - أنشئ حساباً جديداً

2. **استخدام Amplify**
   - اذهب إلى AWS Amplify
   - انقر على "New app"
   - اختر GitHub

3. **إعدادات البناء**
   - Build command: `pnpm build`
   - Output directory: `dist`

4. **النشر**
   - سيتم النشر تلقائياً

---

## 🌐 ربط النطاق

### خطوات ربط النطاق:

1. **شراء النطاق**
   - GoDaddy: https://godaddy.com
   - Namecheap: https://namecheap.com
   - Google Domains: https://domains.google

2. **تحديث DNS**
   - في لوحة التحكم الخاصة بالنطاق
   - أضف سجلات DNS التالية:

#### لـ Vercel:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

#### لـ Netlify:
```
Type: CNAME
Name: www
Value: your-site.netlify.app
```

3. **انتظر التحديث**
   - قد يستغرق 24-48 ساعة

---

## 🔒 شهادة SSL

### تفعيل HTTPS:

معظم منصات النشر توفر HTTPS مجاني:
- ✅ Vercel: تلقائي
- ✅ Netlify: تلقائي
- ✅ DigitalOcean: تلقائي
- ✅ AWS: باستخدام ACM

---

## 📧 البريد الإلكتروني

### إعداد بريد احترافي:

1. **استخدام Gmail**
   - أنشئ حساب Gmail
   - استخدم SMTP في التطبيق

2. **استخدام Mailgun**
   - اذهب إلى https://mailgun.com
   - أنشئ حساباً
   - احصل على API Key
   - أضف المتغيرات:
   ```
   MAILGUN_API_KEY=your-key
   MAILGUN_DOMAIN=your-domain
   ```

3. **استخدام SendGrid**
   - اذهب إلى https://sendgrid.com
   - أنشئ حساباً
   - احصل على API Key

---

## 🗄️ قاعدة البيانات

### خيارات قاعدة البيانات:

1. **PlanetScale (MySQL)**
   - اذهب إلى https://planetscale.com
   - أنشئ قاعدة بيانات
   - احصل على CONNECTION STRING
   - أضفها إلى متغيرات البيئة

2. **Supabase (PostgreSQL)**
   - اذهب إلى https://supabase.com
   - أنشئ مشروع
   - احصل على DATABASE_URL

3. **MongoDB Atlas**
   - اذهب إلى https://mongodb.com/cloud/atlas
   - أنشئ مجموعة
   - احصل على CONNECTION STRING

---

## 🔍 اختبار قبل النشر

### قائمة التحقق:

- [ ] اختبر جميع الصفحات
- [ ] اختبر الأزرار والروابط
- [ ] اختبر على الهاتف
- [ ] اختبر تحميل الصور
- [ ] اختبر تحميل البروشور
- [ ] اختبر المرشد الذكي
- [ ] اختبر الألغاز
- [ ] تحقق من SEO

### أدوات الاختبار:

```bash
# فحص TypeScript
pnpm check

# تشغيل الاختبارات
pnpm test

# بناء الإنتاج
pnpm build

# تشغيل الخادم
pnpm start
```

---

## 📊 المراقبة والتحليلات

### إضافة Google Analytics:

1. **إنشاء حساب**
   - اذهب إلى https://analytics.google.com
   - أنشئ حساباً

2. **الحصول على Tracking ID**
   - انسخ Tracking ID
   - أضفه إلى `client/index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'GA_ID');
   </script>
   ```

### إضافة Sentry (معالجة الأخطاء):

1. **إنشاء حساب**
   - اذهب إلى https://sentry.io
   - أنشئ مشروع

2. **الحصول على DSN**
   - انسخ DSN
   - أضفه إلى المشروع

---

## 🚨 استكشاف الأخطاء

### المشاكل الشائعة:

**المشكلة**: الموقع لا يحمل
- **الحل**: تحقق من متغيرات البيئة
- **الحل**: تحقق من قاعدة البيانات
- **الحل**: تحقق من السجلات (Logs)

**المشكلة**: الصور لا تظهر
- **الحل**: تحقق من مسارات الصور
- **الحل**: تحقق من صلاحيات الملفات
- **الحل**: استخدم CDN

**المشكلة**: الموقع بطيء
- **الحل**: قلل حجم الصور
- **الحل**: استخدم CDN
- **الحل**: حسّن قاعدة البيانات

---

## ✅ قائمة النشر النهائية

- [ ] تحديث `package.json` بالمعلومات الصحيحة
- [ ] تحديث `README.md` بروابط النشر
- [ ] إضافة متغيرات البيئة
- [ ] اختبار شامل
- [ ] نشر على Vercel/Netlify
- [ ] ربط النطاق
- [ ] إعداد SSL
- [ ] إعداد البريد الإلكتروني
- [ ] إعداد قاعدة البيانات
- [ ] إضافة Google Analytics
- [ ] إضافة Sentry
- [ ] مراقبة الأداء

---

## 📞 الدعم

للمساعدة في النشر:
- Vercel Support: https://vercel.com/support
- Netlify Support: https://netlify.com/support
- DigitalOcean Support: https://digitalocean.com/support

---

آخر تحديث: 2026-02-13
