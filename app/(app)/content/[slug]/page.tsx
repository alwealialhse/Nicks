import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, CalendarClock, Eye, MapPin, MessageCircle } from "lucide-react";
import { getContentBySlug, getContent, getBookmarkedIds, getLikedIds } from "@/lib/queries";
import { getCurrentUser } from "@/lib/supabase/server";
import { Cover, ContentCard } from "@/components/Cards";
import { LikeButton } from "@/components/LikeButton";
import { BookmarkButton } from "@/components/BookmarkButton";
import { SectionHeader } from "@/components/SectionHeader";
import { compactNumber, relativeTime, STATUS_LABELS, arabicDate } from "@/lib/format";

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = await getContentBySlug(slug);
  if (!item) notFound();

  const { user } = await getCurrentUser();
  const [related, likedIds, bookmarkedIds] = await Promise.all([
    item.kind === "reel"
      ? Promise.resolve([])
      : getContent({ kind: item.kind, limit: 6, orderBy: "likes_count" }),
    user ? getLikedIds(user.id) : Promise.resolve(new Set<string>()),
    user ? getBookmarkedIds(user.id) : Promise.resolve(new Set<string>()),
  ]);

  return (
    <article className="space-y-5">
      <div className="-mx-4">
        <Cover src={item.cover_url} alt={item.title} ratio="aspect-[16/10]" className="rounded-none" />
      </div>

      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-mute">
          <span className="rounded-full bg-accent/15 px-2.5 py-1 font-bold text-accent">{item.category}</span>
          {item.status && item.status !== "published" ? (
            <span className="rounded-full bg-mint/15 px-2.5 py-1 font-bold text-mint">
              {STATUS_LABELS[item.status] ?? item.status}
            </span>
          ) : null}
          <span className="flex items-center gap-1">
            <CalendarClock className="h-3.5 w-3.5" /> {relativeTime(item.published_at)}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {compactNumber(item.views_count)}
          </span>
        </div>

        <h1 className="text-[23px] font-extrabold leading-9">{item.title}</h1>
        {item.subtitle ? <p className="text-[13px] text-mute">{item.subtitle}</p> : null}

        <div className="flex items-center justify-between gap-3 pt-1">
          <Link
            href={`/search?q=${encodeURIComponent(item.author_name ?? "")}`}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent/40 to-mint/30 text-[13px] font-bold">
              {(item.author_name ?? item.company ?? "ن").slice(0, 1)}
            </div>
            <div>
              <p className="flex items-center gap-1 text-[13px] font-bold">
                {item.author_name ?? item.company ?? "نِكس"}
                <BadgeCheck className="h-3.5 w-3.5 text-accent" />
              </p>
              <p className="text-[10.5px] text-mute">{item.city ?? "مجتمع نِكس"}</p>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <LikeButton
              contentType={item.kind}
              contentId={item.id}
              initialCount={item.likes_count}
              initialLiked={likedIds.has(item.id)}
              size="md"
            />
            <BookmarkButton
              contentType={item.kind}
              contentId={item.id}
              initialSaved={bookmarkedIds.has(item.id)}
            />
          </div>
        </div>
      </header>

      {item.starts_at ? (
        <div className="card flex items-center gap-3 p-3.5">
          <CalendarClock className="h-5 w-5 text-accent" />
          <div className="text-[12px]">
            <p className="font-bold text-ink">{arabicDate(item.starts_at)}</p>
            <p className="flex items-center gap-1 text-mute">
              <MapPin className="h-3.5 w-3.5" /> {item.location ?? "يُعلن لاحقًا"} · {item.city}
            </p>
          </div>
        </div>
      ) : null}

      {item.media_url ? (
        <video
          src={item.media_url}
          poster={item.cover_url ?? undefined}
          controls
          playsInline
          className="w-full rounded-2xl border border-line"
        />
      ) : null}

      <div className="space-y-3 text-[14px] leading-8 text-ink/90">
        {item.excerpt ? <p className="font-semibold text-ink">{item.excerpt}</p> : null}
        {(item.body ?? item.excerpt ?? "")
          .split("\n")
          .filter(Boolean)
          .map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
      </div>

      <div className="flex items-center justify-between border-t border-line pt-4">
        <p className="flex items-center gap-1.5 text-[12px] text-mute">
          <MessageCircle className="h-4 w-4" /> {compactNumber(item.comments_count)} تعليق
        </p>
        <Link href="/community" className="text-[12px] font-semibold text-accent">
          شارك في النقاش
        </Link>
      </div>

      {related.length ? (
        <section>
          <SectionHeader title="أعمال مشابهة" href={`/browse/${item.kind}`} />
          <div className="scroll-x">
            {related
              .filter((r) => r.id !== item.id)
              .slice(0, 6)
              .map((r) => (
                <ContentCard key={r.id} item={r} />
              ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
