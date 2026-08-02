# منصة مركز أهل القرآن — GitHub Pages + Supabase

هذه نسخة سحابية مستقلة من الإصدار المحلي `3.2.26`، ورقمها `4.0.0`.

## البنية الجديدة

- **GitHub Pages:** يستضيف الواجهة العربية والصور وقوالب الشهادات.
- **Supabase Auth:** تسجيل دخول المدير والمعلمين.
- **Supabase PostgreSQL:** الطلاب والحلقات والعلامات والحسابات والإعلانات والطلبات.
- **Supabase Storage:** ملفات PDF للمكتبة.
- **Supabase Edge Function:** الصلاحيات، العمليات الإدارية، النسخ الاحتياطي وإرسال تلغرام.

لا تُرفع قاعدة SQLite أو مفتاح `service_role` إلى GitHub.

## ابدأ من هنا

1. اقرأ `SUPABASE_SETUP_AR.md` وأنشئ مشروع Supabase.
2. طبّق المخطط وانشر Edge Function.
3. اقرأ `MIGRATION_GUIDE_AR.md` وانقل بيانات `migration-source/app.db`.
4. اقرأ `GITHUB_SETUP_AR.md` وارفع الحزمة الآمنة إلى مستودع GitHub عام للنشر المجاني عبر Pages. لا تحتوي الحزمة الآمنة على قاعدة البيانات أو الأسرار.

## الملفات المهمة

```text
public/                         واجهة GitHub Pages
supabase/migrations/            مخطط PostgreSQL والسياسات
supabase/functions/center-api/  واجهة API السحابية وتلغرام
scripts/migrate-...             ترحيل SQLite إلى Supabase
migration-source/app.db         قاعدة المصدر المحلية — ممنوع رفعها
migration-output/               تقرير الترحيل وكلمات المرور المؤقتة — ممنوع رفعه
```

## التحقق المحلي

```powershell
npm install
npm run check
```

## ملاحظات أساسية

- لا يمكن نقل كلمات المرور القديمة من SQLite بأمان إلى Supabase Auth؛ ينشئ سكربت الترحيل كلمات مرور مؤقتة للمستخدمين النشطين ويحفظها محليًا في `migration-output/temporary-passwords.csv`.
- الحسابات غير النشطة تُنقل كسجلات إدارية دون إنشاء حساب Auth لها. عند تفعيل أحدها من لوحة المدير يجب إدخال كلمة مرور جديدة.
- النسخ الاحتياطي في النسخة السحابية يُنزّل بصيغة JSON بدل ملف SQLite.
- الحد الافتراضي لملف PDF في الحزمة هو 50 ميغابايت.
