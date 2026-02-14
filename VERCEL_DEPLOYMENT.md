# نشر الموقع على Vercel

## 🚀 خطوات النشر السريعة

### الخطوة 1: إعداد GitHub
```bash
# تأكد من أن المشروع في git
cd /home/ubuntu/alakhutah-hijra
git log --oneline | head -5

# إذا لم يكن هناك مستودع بعيد، أضفه
# git remote add origin https://github.com/YOUR_USERNAME/alakhutah-hijra.git
# git push -u origin main
```

### الخطوة 2: الدخول إلى Vercel
1. اذهب إلى https://vercel.com
2. سجل الدخول بحسابك: `aymanabed2030-5476`
3. انقر على "New Project"

### الخطوة 3: استيراد المشروع
1. اختر "Import Git Repository"
2. ابحث عن `alakhutah-hijra`
3. انقر على "Import"

### الخطوة 4: إعدادات المشروع
```
Project Name: alakhutah-hijra
Framework: Other (Vite)
Root Directory: ./
Build Command: pnpm build
Output Directory: dist
Install Command: pnpm install
```

### الخطوة 5: متغيرات البيئة
أضف المتغيرات التالية:
```
DATABASE_URL=<من قاعدة البيانات>
JWT_SECRET=<مفتاح سري عشوائي>
VITE_APP_ID=<معرف التطبيق>
OAUTH_SERVER_URL=https://api.manus.im
VITE_OAUTH_PORTAL_URL=<رابط بوابة OAuth>
OPENAI_API_KEY=<مفتاح OpenAI>
```

### الخطوة 6: النشر
1. انقر على "Deploy"
2. انتظر حتى ينتهي النشر (عادة 2-3 دقائق)
3. ستحصل على رابط مثل: `https://alakhutah-hijra.vercel.app`

---

## 🌐 ربط النطاق المخصص

إذا كان لديك نطاق مثل `alakhutah.com`:

1. اذهب إلى إعدادات المشروع في Vercel
2. انقر على "Domains"
3. أضف النطاق الخاص بك
4. اتبع التعليمات لتحديث DNS

---

## ✅ التحقق من النشر

بعد النشر، تحقق من:
- ✅ الصفحة الرئيسية تحميل بسرعة
- ✅ جميع الصفحات تعمل
- ✅ الصور تظهر بشكل صحيح
- ✅ المرشد الذكي يعمل
- ✅ البروشور قابل للتحميل

---

## 📝 ملاحظات مهمة

- المشروع يستخدم Node.js 18+
- قاعدة البيانات تحتاج إلى إعداد منفصل
- OpenAI API مطلوب للمرشد الذكي
- تأكد من أن جميع المتغيرات البيئية صحيحة

---

## 🆘 استكشاف الأخطاء

إذا واجهت مشاكل:
1. تحقق من السجلات في Vercel Dashboard
2. تأكد من أن جميع المتغيرات البيئية موجودة
3. تأكد من أن قاعدة البيانات متصلة
4. جرب إعادة النشر

---

**النشر جاهز!** 🎉
