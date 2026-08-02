# ترحيل بيانات SQLite إلى Supabase

## تنبيه

نفّذ هذه الخطوات على جهازك فقط. لا ترفع الملفات التالية إلى GitHub:

```text
.env
migration-source/app.db
migration-source/library/
migration-output/
```

## 1. تأكد من قاعدة المصدر

النسخة المرفقة موجودة في:

```text
migration-source/app.db
```

وتحتوي وقت إعداد الحزمة على:

- 752 طالبًا.
- 62 حلقة.
- 26 معلمًا.
- 1562 علامة.
- حسابات المدير والمعلمين.

## 2. إنشاء ملف الإعدادات

انسخ:

```text
.env.example
```

إلى:

```text
.env
```

ثم أدخل:

```env
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_ANON_KEY=YOUR_ANON_OR_PUBLISHABLE_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVICE_ROLE_KEY

SQLITE_SOURCE=./migration-source/app.db
SQLITE_LIBRARY_DIR=./migration-source/library
MIGRATION_OUTPUT_DIR=./migration-output
RESET_EXISTING_PASSWORDS=false
```

## 3. فحص الترحيل دون إرسال بيانات

```powershell
npm run migrate:dry
```

يقرأ السكربت الجداول ويولّد تقريرًا محليًا دون الاتصال بقاعدة البيانات.

## 4. تنفيذ الترحيل

تأكد أولًا من تطبيق Migration في Supabase، ثم نفّذ:

```powershell
npm run migrate
```

يقوم السكربت بما يلي:

1. ينقل الجداول مع الحفاظ على المعرفات القديمة.
2. ينشئ حسابات Supabase Auth للحسابات النشطة فقط.
3. ينشئ كلمات مرور مؤقتة عشوائية.
4. يربط Auth بسجلات `profiles`.
5. يرفع ملفات PDF القديمة إن كانت موجودة.
6. يضبط متتاليات المعرفات بعد الاستيراد.

## 5. ملفات النتيجة

```text
migration-output/migration-report.json
migration-output/temporary-passwords.csv
```

احتفظ بملف كلمات المرور في مكان آمن، وسلّم كل معلم بياناته على نحو منفصل. احذف الملف بعد تغيير الجميع لكلمات المرور.

## إعادة التشغيل

الترحيل يستخدم `upsert` ويمكن تشغيله مرة أخرى لتحديث البيانات. لكنه لا يحذف سجلات أضيفت في Supabase بعد الترحيل.

لا تضبط:

```env
RESET_EXISTING_PASSWORDS=true
```

إلا عندما تريد عمدًا إعادة تعيين كلمات مرور حسابات Auth الموجودة وإنشاء ملف كلمات مرور جديد.
