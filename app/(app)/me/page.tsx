import Link from "next/link";
import {
  ArchiveX,
  Atom,
  BarChart3,
  Bell,
  Bookmark,
  Building2,
  ChevronLeft,
  Clapperboard,
  Coins,
  Crown,
  EyeOff,
  Facebook,
  FileText,
  Globe,
  Grid2x2,
  Instagram,
  Layers,
  LayoutGrid,
  MessageSquareText,
  PieChart,
  Play,
  Quote,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  UserRound,
  Users,
  UsersRound,
  Youtube,
} from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/server";
import { getNotifications } from "@/lib/queries";
import { RefreshButton } from "@/components/RefreshButton";
import type { Profile } from "@/lib/types";

export const dynamic = "force-dynamic";

const DEMO_ACCOUNT: Profile = {
  id: "demo",
  user_id: null,
  username: "almahrakar",
  display_name: "المهركر",
  bio: "مانجاكا وكاتب قصص مصورة. أرسم العالم الذي أريد أن أعيش فيه.",
  avatar_url: "https://api.dicebear.com/9.x/notionists/svg?seed=almahrakar&backgroundColor=1e293b",
  cover_url: "https://picsum.photos/seed/almahrakar-cover/1200/500",
  industry: "المانجا",
  city: "صنعاء",
  is_verified: true,
  followers_count: 12800,
  following_count: 214,
  likes_count: 45200,
  posts_count: 142,
  created_at: new Date().toISOString(),
};

const INDUSTRY_GRID = [
  { label: "الأنمي", href: "/browse/work", color: "#2f8fd0", Icon: LayoutGrid },
  { label: "المقالات", href: "/browse/article", color: "#f0554d", Icon: FileText },
  { label: "المانجا", href: "/browse/manga", color: "#d1267c", Icon: Grid2x2 },
  { label: "الشخصيات", href: "/browse/character", color: "#6b7f9e", Icon: UserRound },
  { label: "الشركات", href: "/browse/company", color: "#1fa45c", Icon: Building2 },
  { label: "الأشخاص", href: "/people", color: "#b8813f", Icon: Users },
  { label: "الاقتباسات", href: "/browse/quote", color: "#1fa9a0", Icon: Quote },
  { label: "الفيديوهات", href: "/browse/video", color: "#f4173c", Icon: Play },
];

const LIBRARY_ROWS = [
  { label: "المفضلة", href: "/library/favorites", Icon: Star },
  { label: "قائمة الأنمي والمانجا", href: "/library/wishlist", Icon: Layers },
  { label: "الإحصائيات", href: "/library/stats", Icon: PieChart },
  { label: "المراجعات", href: "/library/reviews", Icon: MessageSquareText },
  { label: "المقالات المحفوظة", href: "/library/articles", Icon: Bookmark },
];

const COMMUNITY_ROWS = [
  { label: "المنشورات المحفوظة", href: "/library/saved-posts", Icon: Bookmark },
  { label: "الريلز المحفوظة", href: "/reels", Icon: Clapperboard },
  { label: "المنشورات المخفية", href: "/library/hidden", Icon: EyeOff },
  { label: "أرشيف المنشورات", href: "/library/archive", Icon: ArchiveX },
];

const APP_ROWS = [
  { label: "الإعدادات", href: "/settings", Icon: Settings },
  { label: "الدعم والمساعدة", href: "/support", Icon: Globe },
  { label: "طاقم العمل", href: "/browse/team", Icon: UsersRound },
];

const SOCIALS = [
  { label: "YouTube", href: "https://youtube.com", Icon: Youtube },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "X", href: "https://x.com", Icon: XLogo },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "Telegram", href: "https://telegram.org", Icon: SendArrow },
  { label: "الموقع", href: "https://nicks.app", Icon: Globe },
];

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M18.9 2H22l-7 8 7.6 12h-6.3l-4.9-7.7L5 22H2l7.5-8.6L2 2h6.4l4.5 7.1L18.9 2Zm-1.1 18h1.7L7.3 3.8H5.5L17.8 20Z" />
    </svg>
  );
}

function SendArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M21.5 3.2 2.9 10.4c-.9.3-.9 1.6 0 1.9l5 1.8 1.9 5.9c.3.9 1.5 1 2 .2l2.4-3.5 4.7 3.4c.7.5 1.7.1 1.9-.7l3-15c.2-.9-.7-1.6-1.4-1.2Z" />
    </svg>
  );
}

export default async function MePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const tab = params.tab === "followers" ? "followers" : "following";
  const { user, profile } = await getCurrentUser();
  const account = (profile as Profile | null) ?? DEMO_ACCOUNT;
  const notifications = user ? await getNotifications(user.id) : [];
  const unread = notifications.filter((item) => !item.is_read).length;

  return (
    <div className="-mx-4 space-y-6 pb-6">
      {/* بطاقة البروفايل العلوية */}
      <section className="relative px-4 pt-2">
        <div className="absolute left-4 top-2 flex flex-col items-center gap-3">
          <RefreshButton />
          <Link
            href="/settings"
            aria-label="تخصيص الحساب"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-mute"
          >
            <SlidersHorizontal className="h-[17px] w-[17px]" strokeWidth={1.9} />
          </Link>
        </div>

        <Link
          href={`/u/${account.username}`}
          className="flex items-center justify-center gap-3 pl-10"
          aria-label={`فتح ملف ${account.display_name}`}
        >
          <div className="min-w-0 text-center">
            <h1 className="truncate text-[20px] font-extrabold leading-7 text-ink">
              {account.display_name}
            </h1>
            <p className="mt-0.5 truncate text-[14px] font-semibold text-mute">
              @{account.username}
            </p>
          </div>

          <span className="relative flex h-[84px] w-[84px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#3f8f3f] text-[34px] font-black text-white">
            {account.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={account.avatar_url}
                alt={account.display_name}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              account.display_name.slice(0, 1)
            )}
          </span>
        </Link>

        <div className="mt-3.5 flex items-center justify-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#f7d67a] to-[#c98f2a] text-[#4a3003] shadow-inner">
            <Crown className="h-5 w-5" strokeWidth={1.7} />
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-[#6d5bd0]/60 bg-card px-3 py-1.5 text-[12.5px] font-extrabold text-ink">
            0
            <Atom className="h-4 w-4 text-[#8b7bf0]" strokeWidth={1.9} />
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-gold/60 bg-card px-3 py-1.5 text-[12.5px] font-extrabold text-ink">
            0
            <Coins className="h-4 w-4 text-gold" strokeWidth={1.9} />
          </span>
        </div>
      </section>

      {/* شريط المتابعة والبحث */}
      <section className="border-y border-line py-2.5">
        <div className="flex items-center gap-3 px-4">
          <Link
            href="/me"
            className={`text-[14px] font-extrabold transition ${
              tab === "following" ? "text-ink" : "text-mute"
            }`}
          >
            أتابع
          </Link>
          <span className="h-1.5 w-1.5 rounded-full bg-mute/60" />
          <Link
            href="/me?tab=followers"
            className={`text-[14px] font-extrabold transition ${
              tab === "followers" ? "text-ink" : "text-mute"
            }`}
          >
            المتابعين
          </Link>

          <div className="min-w-0 flex-1" />

          <Link
            href="/search"
            aria-label="بحث"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-card text-ink/85"
          >
            <Search className="h-[19px] w-[19px]" strokeWidth={2} />
          </Link>
          <Link
            href="/notifications"
            aria-label="الإشعارات"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-card text-ink/85"
          >
            <Bell className="h-[19px] w-[19px]" strokeWidth={2} />
            <span className="absolute -right-1 -top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9.5px] font-extrabold text-white ring-2 ring-[var(--bg)]">
              {unread}
            </span>
          </Link>
        </div>
      </section>

      {/* بطاقتا المتجر والفعاليات */}
      <section className="grid grid-cols-2 gap-3 px-4">
        <PromoCard
          href="/browse/promotion"
          emoji="🛍️"
          label="متجر العناصر"
          color="#3ea6e8"
        />
        <PromoCard href="/browse/event" emoji="🎪" label="الفعّاليات" color="#f09a3c" />
      </section>

      {/* الصناعة */}
      <section className="px-4">
        <SectionTitle>الصناعة</SectionTitle>
        <div className="mt-4 grid grid-cols-4 gap-y-6">
          {INDUSTRY_GRID.map(({ label, href, color, Icon }) => (
            <Link key={label} href={href} className="flex flex-col items-center gap-2">
              <span
                className="flex h-[58px] w-[58px] items-center justify-center rounded-full text-white shadow-[inset_0_-6px_14px_rgba(0,0,0,0.18)]"
                style={{ background: color }}
              >
                <Icon className="h-[26px] w-[26px]" strokeWidth={1.7} />
              </span>
              <span className="text-[12.5px] font-extrabold text-ink">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* التصنيفات */}
      <section className="px-4">
        <SectionTitle>التصنيفات</SectionTitle>
        <Link
          href="/people"
          className="relative mt-3 flex items-center gap-3 overflow-hidden rounded-[32px] px-4 py-4"
          style={{
            background:
              "linear-gradient(100deg, rgba(53,214,164,0.20) 0%, rgba(20,60,48,0.55) 45%, rgba(11,15,20,0.9) 100%)",
            border: "1px solid rgba(53,214,164,0.22)",
          }}
        >
          <ShieldCheck
            className="pointer-events-none absolute left-14 top-1/2 h-16 w-16 -translate-y-1/2 text-mint/20"
            strokeWidth={1.2}
          />
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/5 text-ink">
            <BarChart3 className="h-[22px] w-[22px]" strokeWidth={1.9} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[16px] font-extrabold text-ink">أعلى المساهمين</p>
            <p className="mt-0.5 text-[12px] text-mute">اكتشف أبرز المساهمين في المجتمع.</p>
          </div>
          <ChevronLeft className="h-5 w-5 shrink-0 text-mute" />
        </Link>
      </section>

      {/* مكتبتي */}
      <section className="px-4">
        <SectionTitle>مكتبتي</SectionTitle>
        <div className="mt-3 space-y-2.5">
          {LIBRARY_ROWS.map((row) => (
            <MenuRow key={row.label} {...row} />
          ))}
        </div>
      </section>

      {/* مجتمعي */}
      <section className="px-4">
        <SectionTitle>مجتمعي</SectionTitle>
        <div className="mt-3 space-y-2.5">
          {COMMUNITY_ROWS.map((row) => (
            <MenuRow key={row.label} {...row} />
          ))}
        </div>
      </section>

      {/* التطبيق */}
      <section className="px-4">
        <SectionTitle>التطبيق</SectionTitle>
        <div className="mt-3 space-y-2.5">
          {APP_ROWS.map((row) => (
            <MenuRow key={row.label} {...row} />
          ))}
        </div>
      </section>

      {/* بريميوم */}
      <section className="px-4">
        <Link
          href="/support"
          className="relative flex items-center justify-between gap-3 overflow-hidden rounded-[32px] px-5 py-4"
          style={{
            background:
              "linear-gradient(100deg, #f4d79a 0%, #d9a94d 48%, #8a6420 78%, #4a3413 100%)",
          }}
        >
          <div className="min-w-0 text-right">
            <p className="text-[16px] font-extrabold text-[#b3271f]">إشتراك بريميوم</p>
            <p className="mt-0.5 text-[12.5px] font-semibold text-[#5a3a06]/85">
              استمتع بجميع إمتيازات عضوية البريميوم.
            </p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/25 text-[#7a4b05] backdrop-blur">
            <Crown className="h-6 w-6" strokeWidth={1.8} />
          </span>
        </Link>
      </section>

      {/* جدنا على */}
      <section className="px-4">
        <SectionTitle>جدنا على</SectionTitle>
        <div className="mt-5 flex items-center justify-between px-1">
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center text-ink transition active:scale-95"
            >
              <Icon className="h-[26px] w-[26px]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="section-title text-[17.5px]">{children}</h2>;
}

function PromoCard({
  href,
  emoji,
  label,
  color,
}: {
  href: string;
  emoji: string;
  label: string;
  color: string;
}) {
  return (
    <Link
      href={href}
      className="relative flex h-[88px] items-center justify-between overflow-hidden rounded-[26px] border border-line bg-card px-3 transition active:scale-[.99]"
    >
      <div className="flex min-w-0 flex-1 flex-col items-center gap-1">
        <span className="text-[22px] leading-none">{emoji}</span>
        <span
          className="whitespace-nowrap border-b-2 pb-0.5 text-[13px] font-extrabold"
          style={{ color, borderColor: color }}
        >
          {label}
        </span>
      </div>
      <ChevronLeft className="h-4 w-4 shrink-0 text-mute" />
    </Link>
  );
}

function MenuRow({
  href,
  label,
  Icon,
}: {
  href: string;
  label: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}) {
  return (
    <Link
      href={href}
      className="flex h-[54px] items-center gap-3 rounded-full border border-line bg-card2 px-4 transition active:bg-card"
    >
      <span className="flex h-7 w-7 shrink-0 items-center justify-center text-ink">
        <Icon className="h-[21px] w-[21px]" strokeWidth={2} />
      </span>
      <span className="min-w-0 flex-1 truncate text-[15px] font-extrabold text-ink">{label}</span>
      <ChevronLeft className="h-[18px] w-[18px] shrink-0 text-mute" />
    </Link>
  );
}
