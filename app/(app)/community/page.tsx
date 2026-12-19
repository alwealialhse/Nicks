import Link from "next/link";
import { cookies } from "next/headers";
import { Award } from "lucide-react";
import { getCommunityPosts, getFollowingPosts, getGroups } from "@/lib/queries";
import { getCurrentUser } from "@/lib/supabase/server";
import { ComposeBox } from "@/components/ComposeBox";
import { PostCard } from "@/components/PostCard";
import { GroupCard } from "@/components/Cards";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { EmptyState } from "@/components/SectionHeader";

export const dynamic = "force-dynamic";

export default async function CommunityPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; lang?: string }>;
}) {
  const params = await searchParams;
  const tab = params.tab ?? "explore";
  const cookieStore = await cookies();
  const lang = params.lang ?? cookieStore.get("nk_lang")?.value ?? "all";
  const { user, profile } = await getCurrentUser();

  const [latest, following, groups] = await Promise.all([
    getCommunityPosts(lang === "all" ? undefined : lang, 30),
    user ? getFollowingPosts(user.id, 30) : Promise.resolve([]),
    getGroups(lang === "all" ? undefined : lang),
  ]);

  const postsList = tab === "following" ? following : latest;

  const tabs = [
    { key: "explore", label: "استكشف" },
    { key: "now", label: "ينشر الآن" },
    { key: "following", label: "المتابعة" },
  ];

  return (
    <div className="-mx-4">
      {/* شريط التبويبات */}
      <div className="topbar-glass sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-line px-4 pb-3 pt-4">
        <Link
          href="/me"
          aria-label="شاراتي"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-ink/85"
        >
          <Award className="h-[18px] w-[18px]" strokeWidth={1.9} />
        </Link>

        <nav className="flex flex-1 items-center justify-center gap-6">
          {tabs.map((item) => {
            const href = item.key === "explore" ? "/community" : `/community?tab=${item.key}`;
            const active = tab === item.key;
            return (
              <Link
                key={item.key}
                href={href}
                className={`relative shrink-0 text-[14.5px] font-extrabold transition ${
                  active ? "text-accent" : "text-ink/85"
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute inset-x-0 -bottom-[14px] h-[3px] rounded-full bg-accent" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <LanguageSwitcher current={lang} />
      </div>

      {tab === "groups" ? (
        <div className="space-y-2.5 px-4 pt-4">
          {groups.length ? (
            groups.map((group) => <GroupCard key={group.id} group={group} />)
          ) : (
            <EmptyState title="لا توجد مجموعات مطابقة" hint="جرّب تغيير لغة المجتمع." />
          )}
        </div>
      ) : (
        <>
          {tab === "now" ? (
            <div className="px-4 pt-4">
              <ComposeBox
                avatarUrl={profile?.avatar_url}
                displayName={profile?.display_name}
                isAuthed={Boolean(user)}
                language={lang === "all" ? "ar" : lang}
              />
            </div>
          ) : null}

          {!user && tab === "following" ? (
            <div className="px-4 pt-4">
              <EmptyState
                title="تابع مبدعين لترى منشوراتهم هنا"
                hint="سجّل الدخول وابدأ بمتابعة الرسامين والكتّاب وصنّاع المحتوى."
                action={
                  <Link href="/login?next=/community?tab=following" className="btn btn-primary mt-1 px-5 py-2.5 text-[12.5px]">
                    تسجيل الدخول
                  </Link>
                }
              />
            </div>
          ) : null}

          {postsList.length ? (
            <div className="divide-y divide-line/70">
              {postsList.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <div className="px-4 pt-4">
              {tab !== "following" || user ? (
                <EmptyState
                  variant="sparkles"
                  title={tab === "following" ? "لا يوجد جديد ممن تتابعهم" : "لا يوجد محتوى مميز بعد."}
                  hint={
                    tab === "following"
                      ? "تابع المزيد من الأعضاء لتظهر منشوراتهم هنا."
                      : "كن أول من ينشر عملاً في المجتمع."
                  }
                  action={
                    <Link href="/people" className="btn btn-ghost mt-1 px-5 py-2.5 text-[12.5px]">
                      استكشف الأعضاء
                    </Link>
                  }
                />
              ) : null}
            </div>
          )}
        </>
      )}
    </div>
  );
}
