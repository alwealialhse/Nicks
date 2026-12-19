import Link from "next/link";
import {
  BadgeCheck,
  Bookmark,
  ChevronLeft,
  Crown,
  MapPin,
  Plus,
  RefreshCw,
  ShoppingBag,
  Star,
  Users,
} from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/server";
import { getProfiles } from "@/lib/queries";
import { INDUSTRIES, LIBRARY_LINKS, COMMUNITY_LINKS, APP_LINKS } from "@/lib/nav";
import { Icon } from "@/components/Icon";
import { compactNumber } from "@/lib/format";
import type { Profile } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function MePage() {
  const { user, profile } = await getCurrentUser();
  const people = await getProfiles(8);

  const demo: Profile = {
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

  const account = (profile as Profile | null) ?? demo;
  const isGuest = !user;

  return (
    <div className="space-y-6">
      {/* الهوية */}
      <section className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link
              href="/me"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/70 text-mute"
              aria-label="تحديث"
            >
              <RefreshCw className="h-4 w-4" />
            </Link>
            <Link
              href={isGuest ? "/login" : "/community?tab=now"}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/70 text-mute"
              aria-label="إضافة"
            >
              <Plus className="h-4 w-4" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/10 px-3 py-1.5 text-[11.5px] font-bold text-gold">
              <Crown className="h-3.5 w-3.5" /> بريموم
            </span>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={account.avatar_url ?? ""}
                alt={account.display_name}
                className="h-[74px] w-[74px] rounded-full border-2 border-line object-cover"
              />
              <span className="absolute -bottom-1 -left-1 flex h-6 w-6 items-center justify-center rounded-full bg-card ring-2 ring-line">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="truncate text-[22px] font-extrabold">{account.display_name}</h1>
              {account.is_verified ? <BadgeCheck className="h-5 w-5 text-accent" /> : null}
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-mute">
              <MapPin className="h-3.5 w-3.5" /> {account.city ?? "غير محدد"} · {account.industry ?? "عضو"}
            </p>
            <p className="mt-2 max-w-[280px] text-[12px] leading-6 text-mute">{account.bio}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 rounded-3xl border border-line bg-card/60 p-3">
          <Stat label="منشور" value={compactNumber(account.posts_count)} />
          <Stat label="متابع" value={compactNumber(account.followers_count)} />
          <Stat label="أتابع" value={compactNumber(account.following_count)} />
        </div>

        {isGuest ? (
          <Link
            href="/login?next=/me"
            className="mt-3 flex items-center justify-between rounded-3xl border border-accent/40 bg-accent/10 px-4 py-3"
          >
            <div>
              <p className="text-[13px] font-bold text-ink">سجّل الدخول بحساب Google</p>
              <p className="text-[11px] text-mute">لمتابعة المبدعين ونشر أعمالك وحفظ ما تحب</p>
            </div>
            <span className="rounded-full bg-accent px-3.5 py-2 text-[11.5px] font-bold text-[#04121a]">دخول</span>
          </Link>
        ) : null}

        <div className="mt-3 grid grid-cols-2 gap-3">
          <Link href="/browse/event" className="card flex items-center justify-center gap-2 py-4">
            <span className="text-[22px]">📅</span>
            <span className="text-[13px] font-bold">الفعاليات</span>
          </Link>
          <Link href="/browse/promotion" className="card flex items-center justify-center gap-2 py-4">
            <ShoppingBag className="h-5 w-5 text-accent" />
            <span className="text-[13px] font-bold">متجر العناصر</span>
          </Link>
        </div>
      </section>

      {/* الصناعة */}
      <section>
        <h2 className="section-title mb-4">الصناعة</h2>
        <div className="grid grid-cols-4 gap-y-5">
          {INDUSTRIES.map((item) => (
            <Link key={item.slug} href={item.href} className="flex flex-col items-center gap-2">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-full text-white"
                style={{ background: item.color }}
              >
                <Icon name={item.icon} className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <span className="text-[11px] font-semibold text-ink/90">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* التصنيفات */}
      <section>
        <h2 className="section-title mb-3">التصنيفات</h2>
        <Link
          href="/people"
          className="flex items-center justify-between rounded-3xl border p-4"
          style={{
            background:
              "linear-gradient(100deg, color-mix(in srgb, var(--mint) 22%, var(--card)) 0%, var(--card) 70%)",
            borderColor: "color-mix(in srgb, var(--mint) 35%, transparent)",
          }}
        >
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[14.5px] font-extrabold">أعلى المساهمين</p>
              <p className="text-[11.5px] text-mute">اكتشف أبرز المساهمين في المجتمع.</p>
            </div>
          </div>
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-mint/20 text-mint">
            <Users className="h-6 w-6" />
          </span>
        </Link>
      </section>

      {/* مكتبتي */}
      <section>
        <h2 className="section-title mb-3">مكتبتي</h2>
        <MenuList items={LIBRARY_LINKS} />
      </section>

      {/* مجتمعي */}
      <section>
        <h2 className="section-title mb-3">مجتمعي</h2>
        <MenuList items={COMMUNITY_LINKS} />
      </section>

      {/* التطبيق */}
      <section>
        <h2 className="section-title mb-3">التطبيق</h2>
        <MenuList items={APP_LINKS} />

        {isGuest ? null : (
          <form action="/auth/signout" method="post" className="mt-3">
            <button type="submit" className="btn w-full border border-rose-500/30 bg-rose-500/10 text-rose-300">
              تسجيل الخروج
            </button>
          </form>
        )}
      </section>

      {/* بريموم */}
      <Link
        href="/support"
        className="relative block overflow-hidden rounded-3xl border border-gold/40 px-5 py-5"
        style={{
          background: "linear-gradient(100deg, #f0c65f 0%, #d9a544 55%, #b7842f 100%)",
        }}
      >
        <div className="flex items-center gap-3">
          <Crown className="h-9 w-9 text-[#5c3d05]" />
          <div>
            <p className="text-[15px] font-extrabold text-[#4a3003]">اشترك بريموم</p>
            <p className="text-[12px] font-semibold text-[#4a3003]/80">استمتع بامتيازات إضافية قريبًا</p>
          </div>
        </div>
      </Link>

      <section>
        <h2 className="section-title mb-3">أعضاء مقترحون</h2>
        <div className="scroll-x">
          {people.map((person) => (
            <Link
              key={person.id}
              href={`/u/${person.username}`}
              className="card flex w-[132px] shrink-0 flex-col items-center gap-1.5 p-3 text-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.avatar_url ?? ""}
                alt={person.display_name}
                className="h-14 w-14 rounded-full border border-line object-cover"
              />
              <p className="line-clamp-1 text-[12px] font-bold">{person.display_name}</p>
              <p className="text-[10.5px] text-mute">{compactNumber(person.followers_count)} متابع</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[16px] font-extrabold">{value}</span>
      <span className="text-[11px] text-mute">{label}</span>
    </div>
  );
}

function MenuList({ items }: { items: { slug: string; label: string; icon: string; href: string }[] }) {
  return (
    <div className="space-y-2">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={item.href}
          className="flex items-center justify-between rounded-2xl border border-line bg-card px-4 py-3.5"
        >
          <span className="text-[13px] font-semibold">{item.label}</span>
          <span className="flex items-center gap-2 text-mute">
            <Icon name={item.icon} className="h-[18px] w-[18px]" />
            <ChevronLeft className="h-4 w-4" />
          </span>
        </Link>
      ))}
    </div>
  );
}
