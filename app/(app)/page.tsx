import { Leaf } from "lucide-react";
import { getContent, getGroups, getProfiles } from "@/lib/queries";
import { SectionHeader } from "@/components/SectionHeader";
import { FilterTabs } from "@/components/FilterTabs";
import { HeroCarousel } from "@/components/HeroCarousel";
import {
  CharacterCard,
  EventGradientCard,
  GroupRoomCard,
  NewsWideCard,
  PosterCard,
  StoriesRow,
} from "@/components/HomeCards";

type SearchParams = Promise<{ wishStatus?: string }>;

const SEASONS = [
  "شتاء",
  "شتاء",
  "ربيع",
  "ربيع",
  "ربيع",
  "صيف",
  "صيف",
  "صيف",
  "خريف",
  "خريف",
  "خريف",
  "شتاء",
];

export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const wishStatus = params.wishStatus ?? "all";

  const [featured, works, wishes, events, promotions, characters, news, groups, people] =
    await Promise.all([
      getContent({ featured: true, limit: 3, orderBy: "published_at" }),
      getContent({ kind: "work", limit: 10 }),
      getContent({
        kind: "wish",
        orderBy: "likes_count",
        limit: 10,
        status: wishStatus === "all" ? undefined : wishStatus,
      }),
      getContent({ kind: "event", limit: 5 }),
      getContent({ kind: "promotion", limit: 5 }),
      getContent({ kind: "character", orderBy: "likes_count", limit: 8 }),
      getContent({ kind: "news", limit: 4 }),
      getGroups(),
      getProfiles(8),
    ]);

  const heroItems = featured.length ? featured : works.slice(0, 3);
  const now = new Date();
  const season = `${SEASONS[now.getMonth()]} ${now.getFullYear()}`;

  return (
    <div className="space-y-7 pt-1">
      <HeroCarousel items={heroItems} />

      <StoriesRow people={people} />

      {/* أحدث نشاط للمجموعات */}
      {groups.length ? (
        <section>
          <SectionHeader title="أحدث نشاط للمجموعات" href="/community?tab=groups" />
          <div className="scroll-x">
            {groups.map((group) => (
              <GroupRoomCard key={group.id} group={group} />
            ))}
          </div>
        </section>
      ) : null}

      {/* أخبار مميزة */}
      {news.length ? (
        <section>
          <SectionHeader title="أخبار مميزة" href="/browse/news" />
          <div className="scroll-x">
            {news.map((item) => (
              <NewsWideCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* أحدث الفعاليات النشطة */}
      {events.length ? (
        <section>
          <SectionHeader title="أحدث الفعاليات النشطة" href="/browse/event" gradient />
          <div className="scroll-x">
            {events.map((item) => (
              <EventGradientCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* الموسم */}
      {works.length ? (
        <section>
          <SectionHeader
            title={season}
            href="/browse/work"
            icon={<Leaf className="h-[18px] w-[18px] text-mint" strokeWidth={2} />}
          />
          <div className="scroll-x !gap-2.5">
            {works.map((item) => (
              <PosterCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      {/* أفضل الأمنيات */}
      <section>
        <SectionHeader
          title="أفضل الأمنيات"
          href="/browse/wish"
          tabs={
            <FilterTabs
              param="wishStatus"
              options={[
                { value: "all", label: "الكل" },
                { value: "ongoing", label: "مستمر" },
                { value: "upcoming", label: "قادم" },
              ]}
            />
          }
        />
        <div className="scroll-x !gap-2.5">
          {wishes.map((item) => (
            <PosterCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* الشخصيات الأكثر إعجابًا */}
      {characters.length ? (
        <section>
          <SectionHeader title="الشخصيات الأكثر إعجابًا" href="/browse/character" action="عرض الكل" />
          <div className="scroll-x !gap-2">
            {characters.map((item) => (
              <CharacterCard key={item.id} item={item} />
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
              <NewsWideCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      ) : null}

      <footer className="pb-2 text-center">
        <p className="text-[10.5px] text-mute/70">نِكس — بوابة الإبداع العربية © {now.getFullYear()}</p>
      </footer>
    </div>
  );
}
