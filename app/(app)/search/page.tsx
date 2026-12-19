import Link from "next/link";
import { Search } from "lucide-react";
import { searchAll } from "@/lib/queries";
import { ContentCard, GroupCard, WideCard } from "@/components/Cards";
import { FollowButton } from "@/components/FollowButton";
import { EmptyState } from "@/components/SectionHeader";
import { compactNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const results = await searchAll(q);
  const hasResults =
    results.content.length + results.people.length + results.groups.length > 0;

  return (
    <div className="space-y-5">
      <form action="/search" className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-3">
        <input
          name="q"
          defaultValue={q}
          autoFocus
          placeholder="ابحث عن عمل، شخص، أو مجموعة…"
          className="flex-1 bg-transparent text-[13px] outline-none placeholder:text-mute"
        />
        <Search className="h-4 w-4 text-mute" />
      </form>

      {!q ? (
        <div className="space-y-3">
          <p className="text-[12px] text-mute">بحث سريع</p>
          <div className="flex flex-wrap gap-2">
            {["مانجا", "مقالات", "فعاليات", "شخصيات", "عروض", "اقتباسات"].map((term) => (
              <Link key={term} href={`/search?q=${encodeURIComponent(term)}`} className="chip">
                {term}
              </Link>
            ))}
          </div>
        </div>
      ) : hasResults ? (
        <div className="space-y-5">
          {results.people.length ? (
            <section>
              <h2 className="section-title mb-3">أشخاص</h2>
              <div className="space-y-2">
                {results.people.map((person) => (
                  <div key={person.id} className="card flex items-center gap-3 p-3">
                    <Link href={`/u/${person.username}`} className="shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={person.avatar_url ?? ""}
                        alt={person.display_name}
                        className="h-10 w-10 rounded-full border border-line object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold">{person.display_name}</p>
                      <p className="text-[11px] text-mute">
                        {person.industry} · {compactNumber(person.followers_count)} متابع
                      </p>
                    </div>
                    <FollowButton profileId={person.id} />
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {results.content.length ? (
            <section>
              <h2 className="section-title mb-3">أعمال ومحتوى</h2>
              <div className="space-y-2.5">
                {results.content.map((item) => (
                  <WideCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ) : null}

          {results.groups.length ? (
            <section>
              <h2 className="section-title mb-3">مجموعات</h2>
              <div className="space-y-2.5">
                {results.groups.map((group) => (
                  <GroupCard key={group.id} group={group} />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : (
        <EmptyState title="لا نتائج مطابقة" hint="جرّب كلمة أخرى أو تصفّح الأقسام من الرئيسية." />
      )}
    </div>
  );
}
