# رفع المشروع إلى GitHub Pages

## 1. أنشئ مستودعًا عامًا للنشر المجاني

الاسم المقترح:

```text
quran-center-platform
```

اجعله **Public** لأن GitHub Pages المجاني يعمل من المستودعات العامة. الكود المخصص للرفع لا يحتوي قاعدة SQLite أو بيانات الطلاب أو مفاتيح سرية. المستودع الخاص يحتاج خطة GitHub مدفوعة لتشغيل Pages.

## 2. احذف البيانات المحلية من نسخة الرفع

لا ترفع:

```text
migration-source/app.db
migration-source/library/
migration-output/
.env
node_modules/
```

الحزمة المسماة `github-safe` جاهزة دون قاعدة البيانات أو ملفات الترحيل الحساسة.

## 3. الرفع باستخدام Git

```powershell
git init
git branch -M main
git add .
git commit -m "Convert platform to GitHub Pages and Supabase"
git remote add origin https://github.com/YOUR_USERNAME/quran-center-platform.git
git push -u origin main
```

## 4. إعداد متغيرات GitHub Pages

من:

```text
Repository → Settings → Secrets and variables → Actions
```

أضف **Repository variable**:

```text
SUPABASE_URL
```

وأضف **Repository secret**:

```text
SUPABASE_ANON_KEY
```

مفتاح anon/publishable مصمم للاستخدام في الواجهة، لكن وضعه كـSecret يمنع نسخه يدويًا داخل المستودع.

## 5. إعداد نشر Supabase من GitHub

أضف الأسرار التالية:

```text
SUPABASE_ACCESS_TOKEN
SUPABASE_PROJECT_ID
SUPABASE_DB_PASSWORD
```

تستخدمها `.github/workflows/deploy-supabase.yml` لتطبيق migrations ونشر Edge Function عند تغيير مجلد `supabase/`.

لا تضف `SUPABASE_SERVICE_ROLE_KEY` إلى الواجهة أو GitHub Pages.

## 6. تفعيل Pages

من:

```text
Repository → Settings → Pages
```

اختر:

```text
Source: GitHub Actions
```

ثم افتح تبويب Actions وتأكد من نجاح:

```text
Deploy GitHub Pages
```

سيكون الرابط غالبًا:

```text
https://YOUR_USERNAME.github.io/quran-center-platform/
```

## 7. أول اختبار

- افتح الصفحة الرئيسية.
- تأكد من ظهور الإعلانات والأرقام.
- سجّل دخول المدير.
- أضف علامة اختبارية وتأكد من وصول رسالة تلغرام.
- ارفع PDF صغيرًا واختبر التنزيل.
- صدّر شهادة.
- نزّل نسخة احتياطية JSON.
