/**
 * بيانات احتياطية للعرض فقط.
 * تُستخدم عندما يتعذر الوصول إلى قاعدة بيانات Supabase (بيئة معاينة بلا شبكة،
 * أو انقطاع مؤقت) حتى لا تظهر الواجهة فارغة. في الإنتاج تُقرأ البيانات الحقيقية.
 */
import type { CommunityPost, ContentItem, Group, Profile } from "@/lib/types";

const PROFILE_SEED: [string, string, string, string, string, number][] = [
  ["almahrakar", "المهركر", "المانجا", "صنعاء", "مانجاكا وكاتب قصص مصورة. أرسم العالم الذي أريد أن أعيش فيه.", 12800],
  ["reem_q", "ريم القحطاني", "المقالات", "الرياض", "كاتبة مقالات وناقدة سينمائية.", 8400],
  ["sara_il", "سارة اليافعي", "الشخصيات", "عدن", "رسامة رقمية ومديرة فنية.", 15300],
  ["abdullah_sh", "عبدالله الشامي", "الفيديوهات", "تعز", "مونتير ومخرج فيديوهات قصيرة.", 4200],
  ["noura_h", "نورا الحداد", "المانجا", "القاهرة", "مؤلفة مانجا.", 22100],
  ["tarek_m", "طارق المقطري", "طاقم العمل", "إب", "مصور فوتوغرافي.", 3100],
  ["lina_j", "لينا الجابري", "الفيديوهات", "دبي", "منتجة محتوى وريلز.", 45600],
  ["yousef_s", "يوسف الصبري", "الشركات", "الرياض", "مصمم هوية بصرية.", 5700],
  ["huda_a", "هدى العبسي", "المقالات", "تونس", "مترجمة مانجا يابانية.", 2300],
  ["fuad_m", "فؤاد المروني", "طاقم العمل", "عمّان", "أنيميتور ومهندس مشاهد.", 9900],
];

export const DEMO_PROFILES: Profile[] = PROFILE_SEED.map(
  ([username, display_name, industry, city, bio, followers], index) => ({
    id: `demo-profile-${username}`,
    user_id: null,
    username,
    display_name,
    bio,
    avatar_url: `https://api.dicebear.com/9.x/notionists/svg?seed=${username}&backgroundColor=1e293b`,
    cover_url: `https://picsum.photos/seed/${username}-cover/1200/500`,
    industry,
    city,
    is_verified: index % 3 !== 2,
    followers_count: followers,
    following_count: 120 + index * 17,
    likes_count: followers * 3 + 900,
    posts_count: 40 + index * 9,
    created_at: new Date(Date.now() - index * 86400000).toISOString(),
  }),
);

const profileId = (name: string) =>
  DEMO_PROFILES.find((p) => p.display_name === name)?.id ?? null;

type Seed = [
  kind: ContentItem["kind"],
  slug: string,
  title: string,
  subtitle: string | null,
  excerpt: string,
  category: string,
  status: string,
  author: string,
  likes: number,
  views: number,
  featured?: boolean,
  days?: number,
];

const CONTENT_SEED: Seed[] = [
  ["work", "work-1", "ظل المدينة الأخير", "رواية مصورة من ثلاث مجلدات", "فتاة تبحث عن أخيها في مدينة لا تنام.", "مانجا", "ongoing", "نورا الحداد", 4820, 32700, true, 2],
  ["work", "work-2", "حين يتكلم البحر", "سلسلة لوحات رقمية", "حوار بين موجة وفتاة تلقي رسائلها في الماء.", "الشخصيات", "completed", "سارة اليافعي", 7310, 51200, true, 5],
  ["work", "work-3", "مقهى الساعة السادسة", "قصة قصيرة مصورة", "مقهى يفتح بابًا واحدًا فقط حين تنام المدينة.", "المقالات", "ongoing", "ريم القحطاني", 2650, 18900, false, 8],
  ["work", "work-4", "ذاكرة المعدن", "مشروع تصميم شخصيات", "ثلاثون شخصية من عالم واحد.", "الشخصيات", "completed", "يوسف الصبري", 1980, 14200, false, 12],
  ["work", "work-5", "الرسالة الأولى", "فيلم قصير — دقيقتان", "رسالة لم تُقرأ منذ عشرين سنة تجد طريقها بالخطأ.", "الفيديوهات", "completed", "عبدالله الشامي", 3410, 22600, true, 15],
  ["work", "work-6", "أطلس الحارات", "توثيق بصري", "خمسون حارة في خمس مدن بلغة الضوء الطبيعي.", "طاقم العمل", "ongoing", "طارق المقطري", 1240, 8900, false, 18],
  ["work", "work-7", "سقف من ورق", "مانجا — المجلد الأول", "عائلة تبني بيتًا من أوراق كتبها القديمة.", "مانجا", "upcoming", "المهركر", 890, 4200, false, 1],
  ["work", "work-8", "حروف لا تُطبع", "مشروع خط عربي", "محاولة لاستعادة خط أندلسي مفقود.", "المقالات", "upcoming", "هدى العبسي", 610, 3100, false, 3],
  ["wish", "wish-1", "أريد أن أرسم غلافًا لمجلة", "أمنية مفتوحة لكل محرر", "أحلم بغلاف يوقف المارة أمام رف المكتبة.", "الشخصيات", "ongoing", "سارة اليافعي", 1560, 9800, false, 4],
  ["wish", "wish-2", "أبحث عن كاتب سيناريو", "شراكة طويلة الأمد", "لدي عالم كامل وأحتاج صوتًا يكتبه.", "مانجا", "ongoing", "المهركر", 2240, 13400, true, 6],
  ["wish", "wish-3", "أول معرض شخصي", "قاعة صغيرة تكفي", "عشرون لوحة تحتاج جدرانًا.", "الشخصيات", "upcoming", "نورا الحداد", 780, 4300, false, 10],
  ["wish", "wish-4", "أن أترجم مانجا كاملة", "من اليابانية إلى العربية", "أمنية مهنية: عقد ترجمة لسلسلة كاملة.", "المقالات", "ongoing", "هدى العبسي", 540, 3900, false, 11],
  ["wish", "wish-5", "فريق لأنيميشن مستقل", "أربعة أشخاص وحلم واحد", "نحتاج رسام خلفيات ومحرك مشاهد.", "طاقم العمل", "upcoming", "فؤاد المروني", 1310, 7600, false, 2],
  ["wish", "wish-6", "أبحث عن ناشر لمجلدين", "عقد عادل وتوزيع حقيقي", "مجلدان جاهزان يبحثان عن بيت.", "مانجا", "ongoing", "نورا الحداد", 1890, 11200, true, 7],
  ["article", "article-1", "لماذا نحتاج المانجا العربية الآن؟", "قراءة في سوق القصص المصورة", "الفراغ ليس في المواهب بل في البنية التي تحملها.", "مانجا", "published", "ريم القحطاني", 980, 14600, true, 1],
  ["article", "article-2", "اللون الأحمر في مشهد واحد", "تحليل بصري", "كيف يمكن لون واحد أن يحمل كل حزن الفيلم؟", "المقالات", "published", "ريم القحطاني", 1420, 21300, false, 3],
  ["article", "article-3", "مونتاج بلا مقص", "تقنيات القطع الخفي", "عن الانتقالات التي لا يراها المشاهد لكن يشعر بها.", "الفيديوهات", "published", "عبدالله الشامي", 760, 9800, false, 4],
  ["article", "article-4", "دليل كتابة الشخصية الشريرة", "من الدافع إلى القرار", "الشخصية الشريرة التي لا تفهمها شخصية ناقصة.", "مانجا", "published", "المهركر", 2310, 28700, true, 6],
  ["article", "article-5", "هوية بصرية لعلامة صغيرة", "خطوات عملية", "كيف تبني هوية بدون ميزانية كبيرة؟", "الشركات", "published", "يوسف الصبري", 1100, 12900, false, 9],
  ["article", "article-6", "الضوء الطبيعي في التصوير", "خمس قواعد", "كيف تصور المدينة بدون فلاش؟", "طاقم العمل", "published", "طارق المقطري", 430, 6200, false, 13],
  ["article", "article-7", "نقد: حين تُترجم الروح", "عن ترجمة المانجا", "الترجمة ليست استبدال كلمات.", "المقالات", "published", "هدى العبسي", 590, 7100, false, 16],
  ["event", "event-1", "معرض الحارات الخمس", "ثلاثة أيام في قلب المدينة", "خمسون صورة، خمس مدن، قاعة واحدة.", "طاقم العمل", "ongoing", "طارق المقطري", 540, 3200, true, 2],
  ["event", "event-2", "ورشة: كيف تكتب الشرير؟", "مقاعد محدودة", "ورشة حضورية لثلاث ساعات مع تمارين كتابة.", "مانجا", "upcoming", "المهركر", 880, 4600, false, 1],
  ["event", "event-3", "ليلة الفيلم القصير", "ستة أفلام وعرض واحد", "أفلام مدتها أقل من ثلاث دقائق.", "الفيديوهات", "upcoming", "عبدالله الشامي", 420, 2900, false, 3],
  ["event", "event-4", "لقاء المترجمين الدوري", "كل خميس", "جلسة عمل مفتوحة للمترجمين.", "المقالات", "ongoing", "هدى العبسي", 210, 1500, false, 5],
  ["promotion", "promo-1", "خصم 40% على دورات الرسم الرقمي", "ينتهي قريبًا", "باقة شاملة: أدوات، تسريد، وتحبير رقمي.", "الشخصيات", "ongoing", "", 320, 5800, true, 1],
  ["promotion", "promo-2", "فرصة: نشر أول عشر صفحات مجانًا", "للفنانين الجدد", "نفتح ملفك للناشرين مجانًا هذا الشهر.", "مانجا", "ongoing", "", 190, 4100, false, 2],
  ["promotion", "promo-3", "اشتراك بريموم", "استمتع بامتيازات إضافية", "أدوات متقدمة وتحميل بجودة عالية.", "الشركات", "published", "", 1290, 18400, true, 4],
  ["promotion", "promo-4", "ورشة المونتاج بسعر مخفض", "يوم واحد فقط", "تخفيض 50% للمشتركين الجدد.", "الفيديوهات", "ongoing", "", 140, 2300, false, 6],
  ["character", "char-1", "ليلى — حاملة الظل", "شخصية أصلية", "تحمل ظلًا لا يتبعها.", "الشخصيات", "published", "سارة اليافعي", 3420, 19800, true, 2],
  ["character", "char-2", "سراج", "شخصية مساندة", "صانع مصابيح ومساعد بلا اسم.", "الشخصيات", "published", "المهركر", 1780, 12300, false, 7],
  ["character", "char-3", "العمة نجيبة", "شخصية محبوبة", "الجارة التي تعرف كل شيء ولا تقول شيئًا.", "الشخصيات", "published", "نورا الحداد", 2660, 16100, true, 9],
  ["character", "char-4", "رامي — رسام الجداريات", "شخصية جديدة", "يرسم على الجدران ما يخافه الناس قوله.", "الشخصيات", "published", "يوسف الصبري", 940, 6700, false, 12],
  ["quote", "quote-1", "المانجا ليست رسمًا، المانجا إيقاع.", "المهركر", "اقتباس من ورشة كتابة القصص المصورة.", "الاقتباسات", "published", "المهركر", 820, 5900, false, 3],
  ["quote", "quote-2", "كل لوحة تحتاج أن تتنفس قبل أن تتكلم.", "سارة اليافعي", "", "الاقتباسات", "published", "سارة اليافعي", 640, 4300, false, 5],
  ["quote", "quote-3", "الترجمة الجيدة صوت يشبه الأصل وليس كلماته.", "هدى العبسي", "", "الاقتباسات", "published", "هدى العبسي", 410, 3100, false, 8],
  ["quote", "quote-4", "التصميم الذي يشرح نفسه تصميم لم يفهمه أحد.", "يوسف الصبري", "", "الاقتباسات", "published", "يوسف الصبري", 530, 3900, false, 10],
  ["video", "video-1", "كواليس رسم غلاف المجلد الأول", "أربع دقائق", "من الورق إلى الملف النهائي.", "الفيديوهات", "published", "نورا الحداد", 1540, 9800, false, 2],
  ["video", "video-2", "دقيقة واحدة عن المونتاج", "نصائح سريعة", "ثلاث قواعد تصلح لكل مشروع.", "الفيديوهات", "published", "عبدالله الشامي", 990, 7300, false, 6],
  ["manga", "manga-1", "ظل المدينة — الفصل 12", "مانجا", "الفصل الذي انتظره القراء.", "مانجا", "published", "نورا الحداد", 2130, 17400, true, 1],
  ["manga", "manga-2", "سقف من ورق — معاينة", "مانجا", "عشر صفحات من المجلد الأول.", "مانجا", "upcoming", "المهركر", 760, 4100, false, 2],
  ["clip", "clip-1", "لقطة من مشهد المطر", "ريكورد شاشة", "ثلاث ثوانٍ تستحق التوقف.", "التقصص", "published", "فؤاد المروني", 340, 2600, false, 4],
  ["clip", "clip-2", "تحبير رقمي مقابل تقليدي", "مقارنة بصرية", "الفرق ليس في النتيجة بل في الوقت.", "التقصص", "published", "سارة اليافعي", 480, 3400, false, 7],
  ["news", "news-1", "انطلق موسم المانجا العربية 2026", "خبر", "سبع دور نشر تعلن خطًا جديدًا للقصص المصورة المحلية.", "مانجا", "published", "", 1200, 8600, true, 0],
  ["news", "news-2", "منصة نِكس تفتح برنامج المساهمين", "خبر", "برنامج جديد يكافئ الأعمال الأكثر تفاعلًا شهريًا.", "الشركات", "published", "", 640, 5100, true, 1],
  ["news", "news-3", "ورشة الترجمة تفتح التسجيل", "خبر", "مقاعد محدودة للمترجمين الجدد.", "المقالات", "published", "", 310, 2400, false, 2],
  ["company", "company-1", "بيت القصص", "دار نشر", "تعمل على قصص مصورة عربية أصلية.", "الشركات", "published", "", 890, 6400, false, 5],
  ["company", "company-2", "استوديو نكس", "استوديو رسم وتحريك", "فريق متكامل من الرسامين والمحركين.", "الشركات", "published", "", 1200, 9100, true, 4],
  ["company", "company-3", "استوديو القطع", "إنتاج فيديو", "محتوى قصير بمعايير سينمائية.", "الشركات", "published", "", 520, 3800, false, 8],
  ["team", "team-1", "فؤاد المروني", "محرك مشاهد", "يقود فريق التحريك في استوديو نكس.", "طاقم العمل", "published", "فؤاد المروني", 760, 5300, false, 6],
  ["team", "team-2", "لينا الجابري", "منتجة محتوى", "تنتج ريلز تعريفية بالأعمال الجديدة.", "طاقم العمل", "published", "لينا الجابري", 1420, 10800, true, 3],
  ["team", "team-3", "طارق المقطري", "مدير تصوير", "يصور الكواليس والمعارض.", "طاقم العمل", "published", "طارق المقطري", 430, 3100, false, 9],
];

const REEL_SEED: [string, string, string, string, number, number, number][] = [
  ["reel-1", "رسم غلاف في ٣٠ ثانية", "نورا الحداد", "مانجا", 3200, 48100, 30],
  ["reel-2", "تحبير سريع — تقنية جديدة", "سارة اليافعي", "الشخصيات", 2100, 36200, 28],
  ["reel-3", "كيف ترسم تعبير الخوف", "المهركر", "الشخصيات", 1800, 29800, 22],
  ["reel-4", "مونتاج مشهد في نصف دقيقة", "عبدالله الشامي", "الفيديوهات", 960, 15300, 30],
  ["reel-5", "جولة في مكتبة القصص", "ريم القحطاني", "المقالات", 740, 11900, 26],
  ["reel-6", "لقطة من مشهد المطر", "فؤاد المروني", "التقصص", 1320, 22400, 18],
];

export const DEMO_CONTENT: ContentItem[] = [
  ...CONTENT_SEED.map((seed, index): ContentItem => {
    const [kind, slug, title, subtitle, excerpt, category, status, author, likes, views, featured, days] = seed;
    const published = new Date(Date.now() - (days ?? index) * 86400000).toISOString();
    return {
      id: `demo-${slug}`,
      slug,
      kind,
      title,
      subtitle,
      excerpt,
      body: `${excerpt}\n\nنص كامل للعمل ضمن بيانات العرض. في نسخة الإنتاج يُقرأ المحتوى من قاعدة بيانات Supabase مباشرة، ويتضمن النص الكامل والصور وروابط الأعمال.`,
      cover_url: `https://picsum.photos/seed/nicks-${slug}/800/600`,
      media_url: kind === "video" ? "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" : null,
      category,
      status,
      author_id: author ? profileId(author) : null,
      author_name: author || null,
      company: null,
      city: kind === "event" ? ["صنعاء", "عدن", "القاهرة", "ريمي"][index % 4] : null,
      location: kind === "event" ? "المركز الثقافي — القاعة الكبرى" : null,
      starts_at: kind === "event" ? new Date(Date.now() + (index + 2) * 86400000).toISOString() : null,
      ends_at: null,
      likes_count: likes,
      views_count: views,
      comments_count: Math.round(likes / 12),
      duration_seconds: kind === "video" ? 240 : null,
      rating: [9.4, 9.1, 8.6, 8.2, 9.7, 7.9, 8.8, 8.5][index % 8],
      episodes: kind === "work" || kind === "manga" || kind === "wish" ? [null, 12, null, 24, 3, null, 13, 9][index % 8] : null,
      release_year: 2026 - (index % 3),
      media_format: kind === "work" && index % 4 === 0 ? "فيلم" : "مسلسل",
      is_featured: Boolean(featured),
      published_at: published,
    };
  }),
  ...REEL_SEED.map(([slug, title, author, category, likes, views, duration]): ContentItem => ({
    id: `demo-${slug}`,
    slug,
    kind: "reel",
    title,
    subtitle: "ريلز",
    excerpt: null,
    body: null,
    cover_url: `https://picsum.photos/seed/nicks-${slug}/720/1280`,
    media_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    category,
    status: "published",
    author_id: profileId(author),
    author_name: author,
    company: null,
    city: null,
    location: null,
    starts_at: null,
    ends_at: null,
    likes_count: likes,
    views_count: views,
    comments_count: Math.round(likes / 10),
    duration_seconds: duration,
    rating: null,
    episodes: null,
    release_year: 2026,
    media_format: "ريلز",
    is_featured: false,
    published_at: new Date(Date.now() - Math.random() * 6 * 86400000).toISOString(),
  })),
];

export const DEMO_POSTS: CommunityPost[] = [
  ["almahrakar", "انتهيت اليوم من الصفحة 28 من المجلد الثاني. رسمت زقاقًا يضيق كلما مشى فيه البطل… عمدًا. ما رأيكم في الفكرة؟", 412, 37, 35],
  ["sara_il", "ثلاث ساعات على لوحة واحدة، والنتيجة: تغيير درجة اللون الأزرق فقط. هذا هو الإدمان الحقيقي.", 890, 64, 120],
  ["reem_q", "قرأت مانجا عربية اليوم وأخذتني. الموهبة موجودة، والدليل أمامكم.", 640, 58, 240],
  ["abdullah_sh", "نصيحة مونتاج: إذا لم تجد موقع القطع، أطفئ الصوت وشاهد. عينك تعرف.", 310, 22, 360],
  ["lina_j", "جمعت لكم 7 ريلز لأعمال أعضاء المجتمع هذا الأسبوع. شاركوني الأفضل عندكم.", 1580, 120, 540],
  ["noura_h", "سؤال للكتّاب: كيف تتعاملون مع شخصية صارت أقوى من الحبكة؟ دائمًا يحدث لي.", 720, 143, 780],
  ["fuad_m", "تجربة اليوم: تحريك مشهد قتال بـ 12 إطارًا فقط بدلًا من 24. النتيجة أنعم مما توقعت.", 480, 39, 1440],
  ["tarek_m", "الصباح في الحارة القديمة. الضوء يدوم عشر دقائق فقط، وبعدها النهار يصير عاديًا.", 960, 71, 1680],
  ["yousef_s", "حذفت نصف الشعار اليوم، وصار أفضل. القاعدة: ابتعد عن العنصر الأضعف.", 350, 18, 2880],
  ["huda_a", "ترجمة أسماء المؤذيات: ثلاثة خيارات، ولكل خيار عائلة قراء تخاصمك.", 290, 44, 3120],
  ["almahrakar", "ورشة يوم الجمعة في عدن: ثلاث مقاعد باقية. من يريد حضورها يراسلني.", 210, 26, 4320],
  ["sara_il", "فتحت أرشيفي القديم وجدت أول رسمة لي بعمر 11 سنة. لا بأس أبدًا بالفشل الأول.", 1740, 205, 5760],
].map(([username, body, likes, comments, minutesAgo], index) => {
  const profile = DEMO_PROFILES.find((p) => p.username === username);
  return {
    id: `demo-post-${index}`,
    author_id: profile?.id ?? "",
    body: body as string,
    media_url: index % 2 === 0 ? `https://picsum.photos/seed/nicks-post-${index}/900/700` : null,
    media_kind: index % 2 === 0 ? "image" : null,
    language: "ar",
    likes_count: likes as number,
    comments_count: comments as number,
    created_at: new Date(Date.now() - (minutesAgo as number) * 60000).toISOString(),
    author: profile
      ? {
          username: profile.username,
          display_name: profile.display_name,
          avatar_url: profile.avatar_url,
          is_verified: profile.is_verified,
          industry: profile.industry,
        }
      : null,
  };
});

export const DEMO_GROUPS: Group[] = [
  ["مجموعات الدرج", "مجموعة الرسامين والمانجاكا العرب. ورشة دائمة، ونقد بناء فقط.", "مانجا", 1240, "almahrakar"],
  ["بيت الكتّاب", "لكل من يكتب: سيناريو، رواية، أو قصة قصيرة.", "المقالات", 860, "reem_q"],
  ["غرفة المونتاج", "تقنيات المونتاج والفيديو القصير، وخامات مجانية.", "الفيديوهات", 430, "abdullah_sh"],
  ["الترجمة كنقل", "مجموعة المترجمين: مصطلحات، حقوق، وأدوات.", "المقالات", 320, "huda_a"],
  ["استوديو الأحلام", "لمن يحلم بمشروع أنميشن مستقل.", "طاقم العمل", 180, "fuad_m"],
  ["الحارة القديمة", "مجموعة فوتوغرافية للتصوير في المدن العربية القديمة.", "طاقم العمل", 540, "tarek_m"],
].map(([name, description, category, members, owner], index) => ({
  id: `demo-group-${index}`,
  name: name as string,
  description: description as string,
  cover_url: `https://picsum.photos/seed/nicks-group-${index + 1}/800/400`,
  category: category as string,
  language: "ar",
  privacy: "public",
  members_count: members as number,
  reactions: index % 2 === 0 ? "👏😊" : null,
  room_cover_url: `https://picsum.photos/seed/nicks-group-${index + 1}/800/400`,
  owner_id: profileId(DEMO_PROFILES.find((p) => p.username === owner)?.display_name ?? "") ?? null,
  created_at: new Date(Date.now() - index * 86400000).toISOString(),
}));

export const DEMO_MESSAGES = [
  {
    id: "demo-msg-1",
    conversation_id: "demo-conversation",
    sender_id: null,
    sender_profile_id: DEMO_PROFILES.find((p) => p.username === "lina_j")?.id ?? null,
    body: "أهلاً بك في نِكس 👋 هنا مساحة المجتمع للفنانين والكتّاب وصنّاع المحتوى.",
    created_at: new Date(Date.now() - 600000).toISOString(),
    sender_profile: { display_name: "لينا الجابري", avatar_url: null, username: "lina_j" },
  },
  {
    id: "demo-msg-2",
    conversation_id: "demo-conversation",
    sender_id: null,
    sender_profile_id: DEMO_PROFILES.find((p) => p.username === "lina_j")?.id ?? null,
    body: "يمكنك متابعة الأعضاء، نشر أعمالك، وحفظ ما يعجبك في مكتبتك. ابدأ بنشر أول عمل لك!",
    created_at: new Date(Date.now() - 300000).toISOString(),
    sender_profile: { display_name: "لينا الجابري", avatar_url: null, username: "lina_j" },
  },
];
