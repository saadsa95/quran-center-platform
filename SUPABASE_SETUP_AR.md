# إعداد Supabase خطوة بخطوة

## 1. إنشاء المشروع

أنشئ مشروعًا جديدًا في Supabase واحفظ القيم التالية:

- **Project Ref** من رابط لوحة المشروع.
- **Database Password** الذي تختاره أثناء الإنشاء.
- **Project URL**.
- **Anon / Publishable Key**.
- **Service Role Key** — محلي فقط ولا يوضع في GitHub Pages.

## 2. تثبيت الحزم

من داخل مجلد المشروع:

```powershell
npm install
```

ثم ثبّت أو شغّل Supabase CLI:

```powershell
npx supabase login
npx supabase link --project-ref YOUR_PROJECT_REF
```

سيطلب كلمة مرور قاعدة البيانات.

## 3. إنشاء الجداول والسياسات وStorage

اعرض ما سيُطبّق أولًا:

```powershell
npx supabase db push --dry-run
```

ثم طبّق المخطط:

```powershell
npx supabase db push
```

ينشئ هذا الأمر:

- جداول المنصة.
- الفهارس والعلاقات.
- سياسات منع الوصول المباشر للبيانات.
- Bucket عام باسم `library` لملفات PDF.
- سياسات رفع وحذف ملفات المكتبة للمدير فقط.

## 4. نشر Edge Function

```powershell
npx supabase functions deploy center-api --use-api
```

ضُبطت الدالة في `supabase/config.toml` على `verify_jwt = false` لأنها تستقبل أيضًا بيانات الصفحة العامة وطلبات التسجيل. الدالة نفسها تتحقق داخليًا من جلسة المستخدم وصلاحيته قبل أي عملية محمية.

## 5. إعداد تلغرام

```powershell
npx supabase secrets set `
  TELEGRAM_SEND_ENABLED=true `
  TELEGRAM_BOT_TOKEN=YOUR_BOT_TOKEN `
  TELEGRAM_CHAT_ID=YOUR_CHAT_ID `
  TELEGRAM_MESSAGE_THREAD_ID= `
  ALLOWED_ORIGINS=https://YOUR_GITHUB_USERNAME.github.io
```

يمكن حذف `TELEGRAM_MESSAGE_THREAD_ID` إن لم تكن المجموعة تستخدم Topics.

لا تحتاج إلى ضبط `SUPABASE_URL` أو `SUPABASE_SERVICE_ROLE_KEY` يدويًا داخل Edge Function؛ توفرهما Supabase تلقائيًا للدوال المنشورة.

## 6. إعداد روابط تسجيل الدخول

من Supabase Dashboard:

```text
Authentication → URL Configuration
```

اضبط:

```text
Site URL:
https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY/

Redirect URLs:
https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY/**
```

## 7. اختبار الدالة

بعد الترحيل ورفع الواجهة افتح الموقع وسجّل بحساب المدير المؤقت الموجود في:

```text
migration-output/temporary-passwords.csv
```

ثم غيّر كلمة المرور من داخل النظام.
