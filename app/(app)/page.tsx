import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import {
  getCommunityPosts,
  getContent,
  getGroups,
  getProfiles,
} from "@/lib/queries";
import { ContentCard, EventCard, GroupCard, PersonCard, QuoteCard, WideCard, Cover } from "@/components/Cards";
import { SectionHeader } from "@/components/SectionHeader";
import { FilterTabs } from "@/components/FilterTabs";
import { compactNumber, relativeTime } from "@/lib/format";

type SearchParams = Promise<{ workStatus?: string; wishStatus?: string }>;

export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const workStatus = params.workStatus ?? "all";
  const wishStatus = params.wishStatus ?? "all";

  const [
    featured,
    latestWorks,
    bestWorks,
    latestWishes,
    bestWishes,
    events,
    promotions,
    articles,
    characters,
    news,
    groups,
    topPeople,
    latestPosts,
  ] = await Promise.all([
    getContent({ featured: true, limit: 5, orderBy: "published_at" }),
    getContent({ kind: "work", limit: 8 }),
    getContent({ kind: "work", orderBy: "likes_count", limit: 8, status: workStatus === "all" ? undefined : workStatus }),
    getContent({ kind: "wish", limit: 8 }),
    getContent({ kind: "wish", orderBy: "likes_count", limit: 8, status: wishStatus === "all" ? undefined : wishStatus }),
    getContent({ kind: "event", limit: 4 }),
    getContent({ kind: "promotion", limit: 6 }),
    getContent({ kind: "article", limit: 6 }),
    getContent({ kind: "character", orderBy: "likes_count", limit: 6 }),
    getContent({ kind: "news", limit: 3 }),
    getGroups(),
    getProfiles(10),
    getCommunityPosts(undefined, 3),
  ]);

  const hero = featured[0];

  return (
    <div className="space-y-7">
      {/* البطاقة المميزة */}
      {hero ? (
        <section>
          <Link href={hero.slug ? `/content/${hero.slug}` : "/"} className="relative block overflow-hidden rounded-[26px] border border-line">
            <div className="relative aspect-[16/11] w-full">
              <Cover src={hero.cover_url} alt={hero.title} ratio="aspect-[16/11]" className="rounded-none" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-4 text-white">
              <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[10.5px] font-bold backdrop-blur">
                <Sparkles className="h-3 w-3" /> مميز الآن
              </span>
              <h2 className="text-[19px] font-extrabold leading-7">{hero.title}</h2>
              <p className="mt-1 line-clamp-2 text-[12px] leading-5 text-white/75">{hero.excerpt}</p>
              <div className="mt-2.5 flex items-center gap-3 text-[11px] text-white/70">
                <span>{hero.author_name ?? hero.company ?? "نِكس"}</span>
                <span>·</span>
                <span>{compactNumber(hero.likes_count)} إعجاب</span>
                <span>·</span>
                <span>{relativeTime(hero.published_at)}</span>
              </div>
            </div>
          </Link>

          <div className="scroll-x mt-3">
            {featured.slice(1).map((item) => (
              <ContentCard key={item.id} item={item} width="w-[168px]" ratio="aspect-[4/3]" />
            ))}
          </div>
        </section>
      ) : null}

      {/* أحدث نشاط للمجموعات */}
      <section>
        <SectionHeader title="أحدث نشاط للمجموعات" href="/community?tab=groups" />
        <div className="space-y-2.5">
          {groups.slice(0, 3).map((group) => (
            <GroupCard key={group.id} group={group} />
          ))}
        </div>
      </section>

      {/* أخبار مميزة */}
      {news.length ? (
        <section>
          <SectionHeader title="أخبار مميزة" href="/browse/news" />
          <div className="space-y-2.5">
            {news.map((item) => (
              <WideCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* أحدث الفعاليات */}
      {events.length ? (
        <section>
          <SectionHeader title="أحدث الفعاليات" href="/browse/event" />
          <div className="scroll-x">
            {events.map((item) => (
              <div key={item.id} className="w-[268px] shrink-0 snap-start">
                <EventCard item={item} />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* أحدث الأعمال */}
      <section>
        <SectionHeader title="أحدث الأعمال" href="/browse/work" />
        <div className="scroll-x">
          {latestWorks.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* أفضل الأعمال */}
      <section>
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="flex flex-col gap-2">
            <h2 className="section-title">أفضل الأعمال</h2>
          </div>
          <FilterTabs
            param="workStatus"
            options={[
              { value: "all", label: "الكل" },
              { value: "ongoing", label: "مستمر" },
              { value: "upcoming", label: "قادم" },
            ]}
          />
        </div>
        <div className="scroll-x">
          {bestWorks.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* أحدث الأمنيات */}
      <section>
        <SectionHeader title="أحدث الأمنيات" href="/browse/wish" />
        <div className="scroll-x">
          {latestWishes.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* أفضل الأمنيات */}
      <section>
        <div className="mb-3 flex items-start justify-between gap-2">
          <h2 className="section-title">أفضل الأمنيات</h2>
          <FilterTabs
            param="wishStatus"
            options={[
              { value: "all", label: "الكل" },
              { value: "ongoing", label: "مستمر" },
              { value: "upcoming", label: "قادم" },
            ]}
          />
        </div>
        <div className="scroll-x">
          {bestWishes.map((item) => (
            <ContentCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* الشخصيات الأكثر إعجابًا */}
      {characters.length ? (
        <section>
          <SectionHeader title="الشخصيات الأكثر إعجابًا" href="/browse/character" />
          <div className="scroll-x">
            {characters.map((item) => (
              <ContentCard key={item.id} item={item} width="w-[176px]" ratio="aspect-[3/4]" />
            ))}
          </div>
        </section>
      ) : null}

      {/* أحدث العروض الترويجية */}
      {promotions.length ? (
        <section>
          <SectionHeader title="أحدث العروض الترويجية" href="/browse/promotion" />
          <div className="scroll-x">
            {promotions.map((item) => (
              <ContentCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* أحدث المقالات */}
      {articles.length ? (
        <section>
          <SectionHeader title="أحدث المقالات" href="/browse/article" />
          <div className="space-y-2.5">
            {articles.slice(0, 4).map((item) => (
              <WideCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* من المجتمع */}
      <section>
        <SectionHeader title="من المجتمع" href="/community" action="ينشر الآن" />
        <div className="space-y-2.5">
          {latestPosts.map((post) => (
            <Link key={post.id} href="/community" className="card block p-3.5">
              <div className="flex items-center gap-2.5">
                {post.author?.avatar_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={post.author.avatar_url}
                    alt={post.author.display_name}
                    className="h-9 w-9 rounded-full border border-line object-cover"
                  />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-accent/30" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold">{post.author?.display_name}</p>
                  <p className="text-[11px] text-mute">{relativeTime(post.created_at)}</p>
                </div>
                <ArrowLeft className="h-4 w-4 text-mute" />
              </div>
              <p className="mt-2 line-clamp-2 text-[12.5px] leading-6 text-ink/90">{post.body}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* أشخاص */}
      <section>
        <SectionHeader title="أشخاص يستحقون المتابعة" href="/people" />
        <div className="scroll-x">
          {topPeople.map((profile) => (
            <PersonCard key={profile.id} profile={profile} />
          ))}
        </div>
      </section>

      {/* اقتباسات */}
      <QuotesStrip />

      <footer className="pb-2 pt-4 text-center">
        <p className="text-[11px] text-mute">نِكس — بوابة الإبداع العربية على الإنترنت</p>
        <p className="mt-1 text-[10px] text-mute/70">
          كل الأعمال محفوظة لأصحابها © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}

async function QuotesStrip() {
  const quotes = await getContent({ kind: "quote", limit: 5, orderBy: "likes_count" });
  if (!quotes.length) return null;
  return (
    <section>
      <SectionHeader title="اقتباسات" href="/browse/quote" />
      <div className="scroll-x">
        {quotes.map((item) => (
          <QuoteCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
