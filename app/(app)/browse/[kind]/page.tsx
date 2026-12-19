import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getContent } from "@/lib/queries";
import { ContentCard, WideCard, QuoteCard, EventCard } from "@/components/Cards";
import { EmptyState } from "@/components/SectionHeader";
import { KIND_LABELS } from "@/lib/nav";

const VALID_KINDS = Object.keys(KIND_LABELS);

export default async function BrowsePage({
  params,
  searchParams,
}: {
  params: Promise<{ kind: string }>;
  searchParams: Promise<{ status?: string }>;
}) {
  const { kind } = await params;
  const { status } = await searchParams;
  if (!VALID_KINDS.includes(kind)) notFound();

  const filterStatus = status && status !== "all" ? status : undefined;
  const items = await getContent({ kind, status: filterStatus, limit: 40, orderBy: "published_at" });
  const all = await getContent({ kind, limit: 40, orderBy: "published_at" });

  const title = KIND_LABELS[kind];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="text-mute" aria-label="رجوع">
            <ChevronRight className="h-5 w-5" />
          </Link>
          <h1 className="text-[19px] font-extrabold">{title}</h1>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10.5px] text-mute">{all.length}</span>
        </div>

        {kind === "work" || kind === "wish" ? (
          <div className="flex items-center gap-1 rounded-full border border-line bg-card/70 p-1">
            {[
              { value: "all", label: "الكل" },
              { value: "ongoing", label: "مستمر" },
              { value: "upcoming", label: "قادم" },
            ].map((opt) => {
              const active = (status ?? "all") === opt.value;
              return (
                <Link
                  key={opt.value}
                  href={opt.value === "all" ? `/browse/${kind}` : `/browse/${kind}?status=${opt.value}`}
                  className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
                    active ? "bg-ink/15 text-ink" : "text-mute"
                  }`}
                >
                  {opt.label}
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>

      {items.length ? (
        kind === "quote" ? (
          <div className="scroll-x flex-wrap">
            {items.map((item) => (
              <QuoteCard key={item.id} item={item} />
            ))}
          </div>
        ) : kind === "event" ? (
          <div className="grid grid-cols-1 gap-3">
            {items.map((item) => (
              <EventCard key={item.id} item={item} />
            ))}
          </div>
        ) : kind === "article" || kind === "news" ? (
          <div className="space-y-3">
            {items.map((item) => (
              <WideCard key={item.id} item={item} />
            ))}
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
          title="لا توجد أعمال مطابقة لهذا التصنيف."
          hint="جرّب تصنيفًا آخر أو تصفّح بقية الأقسام."
          action={
            <Link href={`/browse/${kind}`} className="btn btn-ghost mt-1 px-5 py-2.5 text-[12.5px]">
              عرض الكل
            </Link>
          }
        />
      )}
    </div>
  );
}
