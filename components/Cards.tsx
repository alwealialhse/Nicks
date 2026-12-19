import Link from "next/link";
import { BadgeCheck, CalendarClock, MapPin, Play } from "lucide-react";
import type { ContentItem, Group, Profile } from "@/lib/types";
import { compactNumber, durationLabel, relativeTime, STATUS_LABELS } from "@/lib/format";
import { LikeButton } from "@/components/LikeButton";

export function Cover({
  src,
  alt,
  className = "",
  ratio = "aspect-[16/10]",
}: {
  src?: string | null;
  alt: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-card2 ${ratio} ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-accent/30 via-card2 to-mint/20" />
      )}
    </div>
  );
}

export function StatusBadge({ status }: { status?: string | null }) {
  if (!status || status === "published") return null;
  const color =
    status === "ongoing"
      ? "bg-mint/15 text-mint"
      : status === "upcoming"
        ? "bg-accent/15 text-accent"
        : "bg-white/10 text-ink";
  return (
    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${color}`}>
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

/** بطاقة محتوى عامة تُستخدم في الصفوف الأفقية والشبكات */
export function ContentCard({
  item,
  width = "w-[236px]",
  ratio = "aspect-[16/11]",
  showLike = false,
}: {
  item: ContentItem;
  width?: string;
  ratio?: string;
  showLike?: boolean;
}) {
  const href = item.slug ? `/content/${item.slug}` : "/";
  return (
    <article className={`shrink-0 ${width} snap-start`}>
      <Link href={href} className="block">
        <div className="relative">
          <Cover src={item.cover_url} alt={item.title} ratio={ratio} />
          <div className="absolute right-2 top-2 flex gap-1">
            <StatusBadge status={item.status} />
          </div>
          {item.kind === "reel" || item.kind === "video" ? (
            <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
              <Play className="h-3 w-3 fill-white" /> {durationLabel(item.duration_seconds) || "مقطع"}
            </span>
          ) : null}
        </div>
        <h3 className="mt-2.5 line-clamp-1 text-[14px] font-bold">{item.title}</h3>
        <p className="line-clamp-1 text-[12px] text-mute">
          {item.author_name ?? item.company ?? item.category ?? "نِكس"}
        </p>
      </Link>
      <div className="mt-2 flex items-center justify-between text-mute">
        <LikeButton
          contentType={item.kind}
          contentId={item.id}
          initialCount={item.likes_count}
        />
        <span className="text-[11px]">{compactNumber(item.views_count)} مشاهدة</span>
      </div>
    </article>
  );
}

/** بطاقة عريضة لصف كامل */
export function WideCard({ item }: { item: ContentItem }) {
  const href = item.slug ? `/content/${item.slug}` : "/";
  return (
    <Link href={href} className="card mb-3 flex items-stretch gap-3 overflow-hidden p-2.5">
      <Cover src={item.cover_url} alt={item.title} ratio="aspect-square" className="w-24 shrink-0 rounded-xl" />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
        <div className="flex items-center gap-2">
          <StatusBadge status={item.status} />
          <span className="text-[11px] text-mute">{item.category}</span>
        </div>
        <h3 className="line-clamp-1 text-sm font-bold">{item.title}</h3>
        <p className="line-clamp-2 text-[12px] leading-5 text-mute">{item.excerpt}</p>
        <div className="mt-1 flex items-center gap-3 text-[11px] text-mute">
          <span>{item.author_name ?? item.company ?? "نِكس"}</span>
          <span className="flex items-center gap-1">
            <CalendarClock className="h-3.5 w-3.5" /> {relativeTime(item.published_at)}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function EventCard({ item }: { item: ContentItem }) {
  return (
    <Link href={item.slug ? `/content/${item.slug}` : "/"} className="card block overflow-hidden">
      <Cover src={item.cover_url} alt={item.title} ratio="aspect-[16/9]" className="rounded-none" />
      <div className="p-3.5">
        <div className="mb-1.5 flex items-center gap-2 text-[11px] text-mute">
          <CalendarClock className="h-3.5 w-3.5 text-accent" />
          <span>{relativeTime(item.starts_at)}</span>
        </div>
        <h3 className="line-clamp-1 text-sm font-bold">{item.title}</h3>
        <p className="mt-1 flex items-center gap-1 text-[11.5px] text-mute">
          <MapPin className="h-3.5 w-3.5" /> {item.city ?? "عن بعد"} · {item.location ?? "يُعلن لاحقًا"}
        </p>
      </div>
    </Link>
  );
}

export function QuoteCard({ item }: { item: ContentItem }) {
  return (
    <Link
      href={item.slug ? `/content/${item.slug}` : "/"}
      className="relative flex w-[268px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-3xl border border-line p-5"
      style={{
        background:
          "linear-gradient(150deg, color-mix(in srgb, var(--accent) 18%, var(--card)) 0%, var(--card) 60%, color-mix(in srgb, var(--mint) 12%, var(--card)) 100%)",
      }}
    >
      <p className="text-[17px] font-bold leading-8">«{item.title}»</p>
      <div className="mt-4 flex items-center justify-between text-[11px] text-mute">
        <span>{item.author_name}</span>
        <span>{compactNumber(item.likes_count)} إعجاب</span>
      </div>
    </Link>
  );
}

export function PersonCard({ profile }: { profile: Profile }) {
  return (
    <Link
      href={`/u/${profile.username}`}
      className="card flex w-[150px] shrink-0 snap-start flex-col items-center gap-2 px-3 py-4 text-center"
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.avatar_url ?? ""}
          alt={profile.display_name}
          className="h-16 w-16 rounded-full border border-line object-cover"
        />
        {profile.is_verified ? (
          <BadgeCheck className="absolute -bottom-0.5 -left-0.5 h-5 w-5 rounded-full bg-card text-accent" />
        ) : null}
      </div>
      <p className="line-clamp-1 text-[13px] font-bold">{profile.display_name}</p>
      <p className="line-clamp-1 text-[11px] text-mute">{profile.industry ?? "عضو"}</p>
      <p className="text-[10.5px] text-mute">{compactNumber(profile.followers_count)} متابع</p>
    </Link>
  );
}

export function GroupCard({ group }: { group: Group }) {
  return (
    <Link href={`/groups/${group.id}`} className="card flex items-center gap-3 overflow-hidden p-2.5">
      <Cover src={group.cover_url} alt={group.name} ratio="aspect-square" className="w-16 shrink-0 rounded-xl" />
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-1 text-sm font-bold">{group.name}</h3>
        <p className="line-clamp-1 text-[11.5px] text-mute">{group.description}</p>
        <p className="mt-1 text-[11px] text-accent">{compactNumber(group.members_count)} عضو</p>
      </div>
    </Link>
  );
}

export function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-1 flex-col items-center">
      <span className="text-[15px] font-extrabold">{value}</span>
      <span className="text-[11px] text-mute">{label}</span>
    </div>
  );
}
