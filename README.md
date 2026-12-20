# نِكس — Nicks

تطبيق مجتمع عربي للفنانين وصنّاع المحتوى: أعمال، مانجا، أمنيات، مقالات، فعاليات، عروض، شخصيات، وريلز،
مع مجتمع للنشر، ومحادثات مباشرة، ومجموعات.

مبني بـ **Next.js 15 (App Router)** + **TypeScript** + **Tailwind CSS**، قاعدة البيانات والمصادقة عبر
**Supabase**، والنشر على **Vercel**. الواجهة عربية بالكامل (RTL) بتصميم داكن/فاتح.

---

## المزايا

| القسم | الوصف |
| --- | --- |
| الرئيسية | بطاقة مميزة + أحدث نشاط للمجموعات + أخبار مميزة + فعاليات + أحدث/أفضل الأعمال والأمنيات (مع تبويبات الكل/مستمر/قادم) + الشخصيات + العروض + المقالات + اقتباسات |
| المجتمع | تبويبات استكشف / ينشر الآن / المتابعة / المجموعات، محرّر نشر فوري، اختيار لغة المجتمع، حفظ وإعجاب |
| الدردشات | المحادثات المباشرة (Realtime)، مجموعات الدرج، بحث، ونافذة شروط وقوانين المحادثات |
| ريلز | تغذية رأسية للفيديوهات مع تشغيل تلقائي، وإعجاب/حفظ/مشاركة |
| حسابي | الملف الشخصي، الإحصائيات، شبكة «الصناعة»، التصنيفات، مكتبتي، مجتمعي، الإعدادات، وبانر بريموم |
| المصادقة | تسجيل الدخول عبر Google (OAuth) + بريد/كلمة مرور + رابط سحري، وإنشاء ملف شخصي تلقائيًا |
| البحث | بحث موحّد في الأعمال والأشخاص والمجموعات |

---

## التشغيل محليًا

```bash
npm install
cp .env.example .env.local   # ثم عدّل القيم
npm run dev                  # http://localhost:3000
```

### متغيرات البيئة

| المتغير | الوصف |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | رابط مشروع Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | مفتاح `anon` أو `publishable` العام |
| `NEXT_PUBLIC_SITE_URL` | رابط الموقع (اختياري) |

> ملاحظة: إذا تعذّر الوصول إلى قاعدة البيانات (مثلاً بيئة معاينة بلا شبكة) يعرض التطبيق
> **بيانات احتياطية للعرض** من `lib/demo-data.ts` حتى لا تظهر الواجهة فارغة. في الإنتاج
> تُقرأ البيانات الحقيقية من Supabase.

---

## قاعدة البيانات

الجداول الأساسية (كلها بادئة `app_` حتى لا تتعارض مع أي جداول أخرى في المشروع):

- `app_profiles` — الملفات الشخصية (مرتبطة بـ `auth.users`، وتُنشأ تلقائيًا عند أول دخول)
- `app_content` — المحتوى الموحّد لكل الأنواع: `work, wish, article, event, promotion, character, quote, video, manga, clip, news, company, team, reel`
- `app_posts` — منشورات المجتمع
- `app_groups` + `app_group_members` — مجموعات الدرج
- `app_follows`, `app_likes`, `app_bookmarks`, `app_comments`
- `app_conversations` + `app_conversation_members` + `app_messages` — الدردشات (Realtime)
- `app_notifications`, `app_categories`

المزايا المُفعّلة: Row Level Security لكل الجداول، دالة `app_handle_new_user` لإنشاء الملف الشخصي،
ومُشغّل `app_welcome_user` ينشئ محادثة ترحيبية + إشعارات + عضوية مجموعتين لكل عضو جديد.

### إعداد Google OAuth في Supabase

1. أنشئ OAuth Client في [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. أضف `https://<PROJECT-REF>.supabase.co/auth/v1/callback` ضمن Authorized redirect URIs.
3. في Supabase → Authentication → Providers → Google: ضع Client ID و Secret وفعّل المزوّد.
4. في Authentication → URL Configuration أضف:
   - Site URL: `https://<your-app>.vercel.app`
   - Redirect URLs: `https://<your-app>.vercel.app/**` و `http://localhost:3000/**`

---

## النشر على Vercel

**النشر الحالي (production):** <https://nicks-ragnarok-8fd3.vercel.app> — المشروع `nicks` في حساب Vercel.
آخر نشر: `dpl_guk3PjHJRuGP839acYA8dmkDGKeN` (READY، مبني من `arena/4c152327-nicks`).

**قواعد الريلز:** مدة الريل ٣٠ ثانية كحد أقصى (مفروض في الواجهة + الخادم + قيد CHECK في PostgreSQL)،
وفاصل ٥ دقائق بين كل ريل وآخر للمستخدم نفسه (مشغّل `app_reel_cooldown_trg` + عدّاد في نافذة النشر).

**الرئيسية (آخر تحديث):** كاروسيل علوي يتغيّر تلقائيًا كل ٣ ثوان، صف الأعضاء النشطين،
«أحدث نشاط للمجموعات»، «أخبار مميزة»، «أحدث الفعاليات النشطة»، قسم الموسم بملصقات التقييم،
«أفضل الأمنيات» بتبويبات الكل/مستمر/قادم، «الشخصيات الأكثر إعجابًا»، و«أحدث العروض الترويجية».

ملاحظات مهمة:

1. **حماية النشر (Deployment Protection):** الحساب يفعّل «Vercel Authentication» افتراضيًا، لذا يظهر
   رابط النشر لغير المسجّلين في Vercel شاشة تسجيل الدخول. لجعل التطبيق عامًا:
   Project → Settings → Deployment Protection → Vercel Authentication → **Disabled**
   (أو اربط دومين مخصّص، فالدومينات المخصّصة مستثناة من هذه الحماية).
2. **ربط المستودع:** تكامل GitHub غير ممنوح لهذا المستودع بعد، لذلك النشر الحالي يستخدم
   `deploy/vercel-bootstrap` (ينزّل الشيفرة من GitHub أثناء البناء). لتفعيل النشر التلقائي عند كل دفعة:
   ثبّت تطبيق Vercel في GitHub لهذا المستودع ثم اربطه من Project → Settings → Git، وبعدها
   احذف `buildCommand` المخصّص (`node bootstrap.mjs && next build`) واستخدم البناء الافتراضي `next build`.
3. أضف متغيرات البيئة `NEXT_PUBLIC_SUPABASE_URL` و `NEXT_PUBLIC_SUPABASE_ANON_KEY` (مضافة بالفعل).
4. بعد أي تغيير في رابط النشر، حدّث Redirect URLs في Supabase → Authentication → URL Configuration.

---

## بنية المشروع

```
app/
  (app)/            # الصفحات داخل الهيكل (شريط علوي + تنقل سفلي)
    page.tsx        # الرئيسية
    community/      # المجتمع
    chat/           # الدردشات + محادثة مباشرة
    reels/          # الريلز
    me/             # حسابي
    browse/[kind]/  # قوائم الأقسام (مع تبويبات الحالة)
    content/[slug]/ # صفحة العمل/المقال/الفعالية
    groups/[id]/    # صفحة مجموعة
    u/[username]/   # ملف عضو
    library/[slug]/ # مكتبتي ومجتمعي والإحصائيات
    people/ search/ notifications/ settings/ support/
  login/            # تسجيل الدخول (Google + بريد)
  auth/callback/    # تبادل رمز OAuth
components/         # مكوّنات الواجهة (بطاقات، شرائح، دردشة، ريلز…)
lib/                # الاتصال بـ Supabase، الاستعلامات، الإجراءات، الأنواع
```

---

## أوامر

```bash
npm run dev     # تطوير
npm run build   # بناء الإنتاج
npm run start   # تشغيل نسخة الإنتاج
```
