import Link from "next/link";
import { cookies } from "next/headers";
import { Compass, Globe, UserPlus, Zap } from "lucide-react";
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
    { key: "explore", label: "استكشف", icon: <Compass className="h-4 w-4" /> },
    { key: "now", label: "ينشر الآن", icon: <Zap className="h-4 w-4" /> },
    { key: "following", label: "المتابعة", icon: <UserPlus className="h-4 w-4" /> },
    { key: "groups", label: "المجموعات", icon: <Globe className="h-4 w-4" /> },
  ];

  return (
    <div className="-mx-4 space-y-4">
      {/* شريط التبويبات */}
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 pb-2 pt-1">
        <div className="scroll-x flex-1 items-center gap-5">
          {tabs.map((item) => {
            const href = item.key === "explore" ? "/community" : `/community?tab=${item.key}`;
            const active = tab === item.key;
            return (
              <Link
                key={item.key}
                href={href}
                className={`relative flex shrink-0 items-center gap-1.5 pb-1.5 text-[13.5px] font-bold transition ${
                  active ? "text-ink" : "text-mute"
                }`}
              >
                {item.icon}
                {item.label}
                {active ? (
                  <span className="absolute -bottom-[9px] h-[3px] w-10 rounded-full bg-accent" />
                ) : null}
              </Link>
            );
          })}
        </div>
        <LanguageSwitcher current={lang} />
      </div>

      <div className="px-4">
        {tab === "groups" ? (
          <div className="space-y-2.5">
            {groups.length ? (
              groups.map((group) => <GroupCard key={group.id} group={group} />)
            ) : (
              <EmptyState title="لا توجد مجموعات مطابقة" hint="جرّب تغيير لغة المجتمع." />
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {tab === "now" ? (
              <ComposeBox
                avatarUrl={profile?.avatar_url}
                displayName={profile?.display_name}
                isAuthed={Boolean(user)}
                language={lang === "all" ? "ar" : lang}
              />
            ) : null}

            {!user && tab === "following" ? (
              <EmptyState
                title="تابع مبدعين لترى منشوراتهم هنا"
                hint="سجّل الدخول وابدأ بمتابعة الرسامين والكتّاب وصنّاع المحتوى."
                action={
                  <Link href="/login?next=/community?tab=following" className="btn btn-primary mt-1 px-5 py-2.5 text-[12.5px]">
                    تسجيل الدخول
                  </Link>
                }
              />
            ) : null}

            {postsList.length ? (
              postsList.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              tab !== "following" || user ? (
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
              ) : null
            )}
          </div>
        )}
      </div>
    </div>
  );
}
