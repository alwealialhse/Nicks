import Link from "next/link";
import { BadgeCheck, Heart, MessageCircle, Star, Users } from "lucide-react";
import type { ContentItem, Group, Profile } from "@/lib/types";
import { compactNumber } from "@/lib/format";

/** شريط الأعضاء النشطين (دوائر مع نقطة اتصال) */
export function StoriesRow({ people }: { people: Profile[] }) {
  if (!people.length) return null;
  return (
    <section className="-mx-4">
      <div className="scroll-x px-4">
        {people.map((person) => (
          <Link
            key={person.id}
            href={`/u/${person.username}`}
            className="flex w-[76px] shrink-0 snap-start flex-col items-center gap-1.5"
          >
            <span className="relative">
              <span className="block rounded-full p-[2px] ring-1 ring-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={person.avatar_url ?? ""}
                  alt={person.display_name}
                  className="h-[68px] w-[68px] rounded-full object-cover"
                />
              </span>
              <span className="absolute bottom-0.5 left-0.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--bg)] bg-emerald-400" />
            </span>
            <span className="line-clamp-1 text-[11.5px] font-semibold text-ink/90">
              {person.display_name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** بطاقة غرفة/مجموعة طويلة مع عدّاد الأعضاء والتفاعلات */
export function GroupRoomCard({ group }: { group: Group }) {
  return (
    <Link
      href={`/groups/${group.id}`}
      className="relative block w-[152px] shrink-0 snap-start overflow-hidden rounded-[26px] border border-line"
    >
      <div className="relative aspect-[7/10] w-full bg-card2">
        {group.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={group.cover_url}
            alt={group.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-accent/30 to-mint/20" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/35" />
      </div>

      <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/55 px-2 py-1 text-[11px] font-bold text-white backdrop-blur">
        {compactNumber(group.members_count)}
        <Users className="h-3.5 w-3.5" strokeWidth={2} />
      </span>

      <div className="absolute inset-x-3 bottom-3 flex flex-col items-center gap-1.5">
        <span className="h-[70px] w-[70px] shrink-0 overflow-hidden rounded-[20px] border-2 border-white/40 shadow-lg">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={group.room_cover_url ?? group.cover_url ?? ""}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </span>
        <p className="line-clamp-1 w-full text-center text-[11.5px] font-bold text-white">{group.name}</p>
        {group.reactions ? <p className="text-[14px] leading-none">{group.reactions}</p> : null}
      </div>
    </Link>
  );
}

/** بطاقة خبر عريضة مع عنوان فوق الصورة */
export function NewsWideCard({ item }: { item: ContentItem }) {
  return (
    <Link
      href={item.slug ? `/content/${item.slug}` : "/"}
      className="relative block w-[300px] shrink-0 snap-start overflow-hidden rounded-3xl border border-line"
    >
      <div className="relative aspect-[16/10] w-full bg-card2">
        {item.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.cover_url} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
        <p className="absolute inset-x-3 bottom-3 line-clamp-2 text-center text-[13px] font-extrabold leading-6 text-white drop-shadow">
          {item.title}
        </p>
      </div>
    </Link>
  );
}

/** بطاقة فعالية بإطار متدرج */
export function EventGradientCard({ item }: { item: ContentItem }) {
  return (
    <Link
      href={item.slug ? `/content/${item.slug}` : "/"}
      className="block w-[250px] shrink-0 snap-start rounded-[26px] p-[1.5px]"
      style={{ background: "linear-gradient(120deg,#39c6ff 0%,#a855f7 52%,#ff2d95 100%)" }}
    >
      <div className="relative overflow-hidden rounded-[24.5px] bg-card">
        <div className="relative aspect-[16/10] w-full bg-card2">
          {item.cover_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.cover_url} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/25 to-black/20" />
        </div>

        <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-fuchsia-500 text-white shadow-lg">
          <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
        </span>

        <div className="absolute inset-x-3 bottom-3">
          <div className="flex items-stretch gap-2">
            <span className="w-[3px] shrink-0 rounded-full bg-gradient-to-b from-rose-400 via-fuchsia-500 to-indigo-400" />
            <p className="line-clamp-2 flex-1 text-[13.5px] font-extrabold leading-6 text-white">
              {item.title}
            </p>
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1 text-[10.5px] font-bold text-white backdrop-blur">
              <BadgeCheck className="h-3.5 w-3.5 text-accent" />
              {item.author_name ?? item.company ?? "نِكس"}
            </span>
            {item.starts_at ? (
              <span className="rounded-full bg-white/15 px-2 py-1 text-[10px] font-semibold text-white/90 backdrop-blur">
                {item.city ?? "قريبًا"}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </Link>
  );
}

/** ملصق (بوستر) مع التقييم */
export function PosterCard({ item, href }: { item: ContentItem; href?: string }) {
  return (
    <Link href={href ?? (item.slug ? `/content/${item.slug}` : "/")} className="block w-[106px] shrink-0 snap-start">
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl border border-line bg-card2">
        {item.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.cover_url} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
        ) : null}
        <span className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded-lg bg-black/70 px-1.5 py-0.5 text-[11px] font-extrabold text-white backdrop-blur">
          {item.rating ? Number(item.rating).toFixed(1) : "N/A"}
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" strokeWidth={0} />
        </span>
      </div>
      <p className="mt-1.5 line-clamp-1 text-[12px] font-bold">{item.title}</p>
      <p className="mt-0.5 flex items-center gap-1 text-[10px] text-mute">
        <span className="text-accent">{item.media_format ?? "مسلسل"}</span>
        <span className="text-mute/50">•</span>
        <span>{item.release_year ?? 2026}</span>
        <span className="text-mute/50">•</span>
        <span>{item.episodes ? `${item.episodes} حلقة` : "؟ حلقة"}</span>
      </p>
    </Link>
  );
}

/** بطاقة شخصية رأسية مع عدد الإعجابات */
export function CharacterCard({ item }: { item: ContentItem }) {
  return (
    <Link href={item.slug ? `/content/${item.slug}` : "/"} className="block w-[99px] shrink-0 snap-start">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-card2">
        {item.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.cover_url} alt={item.title} loading="lazy" className="h-full w-full object-cover" />
        ) : null}
        <span className="absolute bottom-1.5 right-1.5 flex items-center gap-1 rounded-lg bg-black/70 px-1.5 py-0.5 text-[10.5px] font-extrabold text-white backdrop-blur">
          {compactNumber(item.likes_count)}
          <Heart className="h-2.5 w-2.5 fill-rose-500 text-rose-500" strokeWidth={0} />
        </span>
      </div>
      <p className="mt-1.5 line-clamp-1 text-[11.5px] font-bold">{item.title}</p>
    </Link>
  );
}
