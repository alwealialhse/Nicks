export type IndustryItem = {
  slug: string;
  label: string;
  icon: string;
  color: string;
  href: string;
};

/** شبكة «الصناعة» في صفحة الحساب */
export const INDUSTRIES: IndustryItem[] = [
  { slug: "characters", label: "الشخصيات", icon: "user-round", color: "#3E5C8A", href: "/browse/character" },
  { slug: "manga", label: "المانجا", icon: "layers", color: "#B81F8A", href: "/browse/manga" },
  { slug: "articles", label: "المقالات", icon: "file-text", color: "#E0484C", href: "/browse/article" },
  { slug: "wishes", label: "الأمنيات", icon: "layers", color: "#1AA3D8", href: "/browse/wish" },
  { slug: "offers", label: "العروض", icon: "handshake", color: "#E81F7A", href: "/browse/promotion" },
  { slug: "quotes", label: "الاقتباسات", icon: "quote", color: "#12B5A5", href: "/browse/quote" },
  { slug: "people", label: "الأشخاص", icon: "user", color: "#9A6B3F", href: "/people" },
  { slug: "companies", label: "الشركات", icon: "building", color: "#12A85A", href: "/browse/company" },
  { slug: "videos", label: "الفيديوهات", icon: "video", color: "#E81F7A", href: "/browse/video" },
  { slug: "team", label: "طاقم العمل", icon: "camera", color: "#C4763A", href: "/browse/team" },
  { slug: "clips", label: "التقصص", icon: "clapperboard", color: "#7C5CE0", href: "/browse/clip" },
];

export type LibraryItem = {
  slug: string;
  label: string;
  icon: string;
  href: string;
  hint?: string;
};

export const LIBRARY_LINKS: LibraryItem[] = [
  { slug: "favorites", label: "المفضلة", icon: "star", href: "/library/favorites", hint: "ما حفظته من أعمال ومقالات" },
  { slug: "wishlist", label: "قائمة الأمني والمانجا", icon: "layers", href: "/library/wishlist", hint: "أمنيات ومانجا تتابعها" },
  { slug: "stats", label: "الإحصائيات", icon: "bar-chart", href: "/library/stats", hint: "تفاعل أعمالك خلال الشهر" },
  { slug: "reviews", label: "المراجعات", icon: "message-square", href: "/library/reviews", hint: "ما كتبته من مراجعات" },
  { slug: "articles", label: "المقالات المحفوظة", icon: "bookmark", href: "/library/articles", hint: "مقالات للقراءة لاحقًا" },
];

export const COMMUNITY_LINKS: LibraryItem[] = [
  { slug: "saved-posts", label: "المنشورات المحفوظة", icon: "bookmark", href: "/library/saved-posts" },
  { slug: "saved-reels", label: "الريلز المحفوظة", icon: "clapperboard", href: "/library/saved-reels" },
  { slug: "hidden", label: "المنشورات المخفية", icon: "eye-off", href: "/library/hidden" },
  { slug: "archive", label: "أرشيف المنشورات", icon: "archive", href: "/library/archive" },
];

export const APP_LINKS: LibraryItem[] = [
  { slug: "settings", label: "الإعدادات", icon: "settings", href: "/settings" },
  { slug: "support", label: "الدعم والمساعدة", icon: "help-circle", href: "/support" },
  { slug: "team", label: "طاقم العمل", icon: "camera", href: "/browse/team" },
];

export const COMMUNITY_LANGUAGES = [
  { slug: "en", label: "English", native: "English" },
  { slug: "ar", label: "العربية", native: "العربية" },
  { slug: "es", label: "Español", native: "Español" },
  { slug: "fr", label: "Français", native: "Français" },
  { slug: "ja", label: "日本語", native: "日本語" },
  { slug: "tr", label: "Türkçe", native: "Türkçe" },
];

export const KIND_LABELS: Record<string, string> = {
  work: "أعمال",
  wish: "أمنيات",
  article: "مقالات",
  event: "فعاليات",
  promotion: "عروض ترويجية",
  character: "شخصيات",
  quote: "اقتباسات",
  video: "فيديوهات",
  manga: "مانجا",
  clip: "تقصص",
  news: "أخبار",
  company: "شركات",
  reel: "ريلز",
  team: "طاقم العمل",
};
