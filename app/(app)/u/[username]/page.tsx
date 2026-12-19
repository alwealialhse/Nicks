import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, MapPin } from "lucide-react";
import { getProfileByUsername, getContent, getCommunityPosts } from "@/lib/queries";
import { Cover, ContentCard } from "@/components/Cards";
import { SectionHeader } from "@/components/SectionHeader";
import { FollowButton } from "@/components/FollowButton";
import { compactNumber } from "@/lib/format";
import { getCurrentUser } from "@/lib/supabase/server";

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  const profile = await getProfileByUsername(username);
  if (!profile) notFound();

  const [{ user }, works, articles, posts] = await Promise.all([
    getCurrentUser(),
    getContent({ limit: 12, orderBy: "likes_count" }),
    getContent({ kind: "article", limit: 6 }),
    getCommunityPosts(undefined, 6),
  ]);

  const authored = works.filter((item) => item.author_id === profile.id);
  const authoredArticles = articles.filter((item) => item.author_id === profile.id);
  const authoredPosts = posts.filter((post) => post.author_id === profile.id);

  return (
    <div className="space-y-5">
      <div className="-mx-4">
        <Cover src={profile.cover_url} alt={profile.display_name} ratio="aspect-[16/7]" className="rounded-none" />
      </div>

      <section className="-mt-12 flex items-end justify-between gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.avatar_url ?? ""}
          alt={profile.display_name}
          className="h-[86px] w-[86px] rounded-full border-4 border-[var(--bg)] object-cover"
        />
        <FollowButton profileId={profile.id} isSelf={profile.user_id === user?.id} />
      </section>

      <section>
        <div className="flex items-center gap-1.5">
          <h1 className="text-[21px] font-extrabold">{profile.display_name}</h1>
          {profile.is_verified ? <BadgeCheck className="h-5 w-5 text-accent" /> : null}
        </div>
        <p className="text-[11.5px] text-mute">@{profile.username}</p>
        <p className="mt-2 text-[12.5px] leading-6 text-mute">{profile.bio}</p>
        <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-mute">
          <MapPin className="h-3.5 w-3.5" /> {profile.city ?? "غير محدد"} · {profile.industry ?? "عضو"}
        </p>

        <div className="mt-3 grid grid-cols-3 gap-2 rounded-3xl border border-line bg-card/60 p-3">
          <Stat label="منشور" value={compactNumber(profile.posts_count)} />
          <Stat label="متابع" value={compactNumber(profile.followers_count)} />
          <Stat label="أتابع" value={compactNumber(profile.following_count)} />
        </div>
      </section>

      {authored.length ? (
        <section>
          <SectionHeader title="أعمال بارزة" />
          <div className="scroll-x">
            {authored.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {authoredArticles.length ? (
        <section>
          <SectionHeader title="مقالات" />
          <div className="space-y-2.5">
            {authoredArticles.map((item) => (
              <Link key={item.id} href={`/content/${item.slug}`} className="card block p-3.5">
                <p className="text-[13.5px] font-bold">{item.title}</p>
                <p className="mt-1 line-clamp-2 text-[11.5px] leading-5 text-mute">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {authoredPosts.length ? (
        <section>
          <SectionHeader title="منشورات" href="/community" />
          <div className="space-y-2.5">
            {authoredPosts.map((post) => (
              <Link key={post.id} href="/community" className="card block p-3.5">
                <p className="line-clamp-3 text-[12.5px] leading-6">{post.body}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <p className="rounded-2xl border border-line bg-card p-4 text-center text-[12px] text-mute">
          لا توجد منشورات لهذا العضو بعد.
        </p>
      )}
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
