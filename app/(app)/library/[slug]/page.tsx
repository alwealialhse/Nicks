import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  getContent,
  getSavedItems,
  getSavedPosts,
  getProfiles,
  getBookmarkedIds,
  getLikedIds,
} from "@/lib/queries";
import { getCurrentUser } from "@/lib/supabase/server";
import { ContentCard, WideCard } from "@/components/Cards";
import { PostCard } from "@/components/PostCard";
import { EmptyState } from "@/components/SectionHeader";
import { LIBRARY_LINKS, COMMUNITY_LINKS } from "@/lib/nav";
import { compactNumber } from "@/lib/format";

const ALL = [...LIBRARY_LINKS, ...COMMUNITY_LINKS];

export const dynamic = "force-dynamic";

export default async function LibraryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = ALL.find((item) => item.slug === slug);
  if (!entry) notFound();

  const { user } = await getCurrentUser();

  if (!user) {
    return (
      <div className="space-y-4">
        <Header title={entry.label} />
        <EmptyState
          title="سجّل الدخول لعرض مكتبتك"
          hint="مكتبتك تضم ما حفظته من أعمال ومقالات وريلز."
          action={
            <Link href="/login?next=/library/favorites" className="btn btn-primary mt-1 px-5 py-2.5 text-[12.5px]">
              تسجيل الدخول
            </Link>
          }
        />
      </div>
    );
  }

  if (slug === "stats") {
    const [saved, savedPosts, people, likes] = await Promise.all([
      getSavedItems(user.id),
      getSavedPosts(user.id),
      getProfiles(5),
      getLikedIds(user.id),
    ]);
    return (
      <div className="space-y-4">
        <Header title="الإحصائيات" />
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="عناصر محفوظة" value={compactNumber(saved.length)} />
          <StatCard label="منشورات محفوظة" value={compactNumber(savedPosts.length)} />
          <StatCard label="إعجابات" value={compactNumber(likes.size)} />
          <StatCard label="متابَعون مقترحون" value={compactNumber(people.length)} />
        </div>
        <p className="rounded-2xl border border-line bg-card p-4 text-[12px] leading-6 text-mute">
          تزداد إحصائياتك بتفاعلك مع المجتمع: النشر، الإعجاب، والتعليق ترفع ظهور أعمالك في الرئيسية.
        </p>
      </div>
    );
  }

  if (slug === "saved-posts" || slug === "hidden" || slug === "archive") {
    const [posts, bookmarks] = await Promise.all([getSavedPosts(user.id), getBookmarkedIds(user.id)]);
    return (
      <div className="space-y-4">
        <Header title={entry.label} />
        {slug === "saved-posts" && posts.length ? (
          posts.map((post) => <PostCard key={post.id} post={post} saved={bookmarks.has(post.id)} />)
        ) : (
          <EmptyState
            title={slug === "saved-posts" ? "لا توجد منشورات محفوظة" : "الأرشيف فارغ"}
            hint="احفظ المنشورات التي تعجبك لتجدها هنا لاحقًا."
            action={
              <Link href="/community" className="btn btn-ghost mt-1 px-5 py-2.5 text-[12.5px]">
                تصفح المجتمع
              </Link>
            }
          />
        )}
      </div>
    );
  }

  let items = [] as Awaited<ReturnType<typeof getSavedItems>>;
  if (slug === "favorites" || slug === "articles" || slug === "saved-reels") {
    const type = slug === "articles" ? "article" : slug === "saved-reels" ? "reel" : undefined;
    items = await getSavedItems(user.id, type);
  }
  if (slug === "wishlist") {
    const [wishes, manga] = await Promise.all([
      getContent({ kind: "wish", limit: 12 }),
      getContent({ kind: "manga", limit: 12 }),
    ]);
    items = [...wishes, ...manga];
  }
  if (slug === "reviews") {
    items = [];
  }

  return (
    <div className="space-y-4">
      <Header title={entry.label} />
      {items.length ? (
        items.some((item) => item.kind === "article") ? (
          <div className="space-y-3">
            {items.map((item) =>
              item.kind === "article" ? (
                <WideCard key={item.id} item={item} />
              ) : (
                <ContentCard key={item.id} item={item} width="w-full" ratio="aspect-[16/9]" />
              ),
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-3 gap-y-5">
            {items.map((item) => (
              <ContentCard key={item.id} item={item} width="w-full" ratio="aspect-[4/3]" />
            ))}
          </div>
        )
      ) : (
        <EmptyState
          title={slug === "reviews" ? "لم تكتب مراجعات بعد" : "لا يوجد شيء محفوظ هنا بعد"}
          hint="ابدأ بحفظ الأعمال والمقالات التي تعجبك."
          action={
            <Link href="/" className="btn btn-ghost mt-1 px-5 py-2.5 text-[12.5px]">
              تصفح الأعمال
            </Link>
          }
        />
      )}
    </div>
  );
}

function Header({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2">
      <Link href="/me" className="text-mute" aria-label="رجوع">
        <ChevronRight className="h-5 w-5" />
      </Link>
      <h1 className="text-[19px] font-extrabold">{title}</h1>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="card flex flex-col items-center gap-1 py-5">
      <span className="text-[22px] font-extrabold text-accent">{value}</span>
      <span className="text-[11.5px] text-mute">{label}</span>
    </div>
  );
}
