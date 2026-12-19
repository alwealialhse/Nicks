import Link from "next/link";
import { cookies } from "next/headers";
import { MessageCircle, Search, Users } from "lucide-react";
import { getConversations, getGroups } from "@/lib/queries";
import { getCurrentUser } from "@/lib/supabase/server";
import { RulesSheet } from "@/components/RulesSheet";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { EmptyState } from "@/components/SectionHeader";
import { relativeTime, compactNumber } from "@/lib/format";
import { Cover } from "@/components/Cards";

export const dynamic = "force-dynamic";

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string; q?: string }>;
}) {
  const params = await searchParams;
  const tab = params.tab ?? "messages";
  const cookieStore = await cookies();
  const lang = cookieStore.get("nk_lang")?.value ?? "all";
  const { user } = await getCurrentUser();

  const [conversations, groups] = await Promise.all([
    user ? getConversations(user.id) : Promise.resolve([]),
    getGroups(lang === "all" ? undefined : lang, params.q),
  ]);

  return (
    <div className="-mx-4 space-y-4">
      <div className="flex items-center justify-between border-b border-line px-4">
        <div className="flex items-center gap-5">
          <Link
            href="/chat"
            className={`relative flex items-center gap-1.5 pb-2.5 text-[13.5px] font-bold ${
              tab === "messages" ? "text-ink" : "text-mute"
            }`}
          >
            <MessageCircle className="h-4 w-4" />
            المحادثات
            {tab === "messages" ? (
              <span className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-accent" />
            ) : null}
          </Link>
          <Link
            href="/chat?tab=groups"
            className={`relative flex items-center gap-1.5 pb-2.5 text-[13.5px] font-bold ${
              tab === "groups" ? "text-ink" : "text-mute"
            }`}
          >
            <Users className="h-4 w-4" />
            مجموعات الدرج
            {tab === "groups" ? (
              <span className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-accent" />
            ) : null}
          </Link>
        </div>
        <RulesSheet />
      </div>

      <div className="flex items-center gap-2 px-4">
        <LanguageSwitcher current={lang} />
        <form action="/chat" className="flex flex-1 items-center gap-2 rounded-full border border-line bg-card/70 px-4 py-2.5">
          <input type="hidden" name="tab" value="groups" />
          <input
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="بحث عن مجموعة…"
            className="flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-mute"
          />
          <Search className="h-4 w-4 text-mute" />
        </form>
      </div>

      <div className="px-4">
        {tab === "groups" ? (
          <div className="space-y-2.5">
            {groups.length ? (
              groups.map((group) => (
                <Link
                  key={group.id}
                  href={`/groups/${group.id}`}
                  className="card flex items-center gap-3 p-3"
                >
                  <Cover src={group.cover_url} alt={group.name} ratio="aspect-square" className="w-14 rounded-2xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-bold">{group.name}</p>
                    <p className="truncate text-[11.5px] text-mute">{group.description}</p>
                    <p className="mt-0.5 text-[11px] text-accent">
                      {compactNumber(group.members_count)} عضو · {group.category}
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              <EmptyState title="لا توجد مجموعات مطابقة" hint="جرّب كلمة بحث أخرى أو غيّر اللغة." />
            )}
          </div>
        ) : conversations.length ? (
          <div className="space-y-1.5">
            {conversations.map((conversation) => (
              <Link
                key={conversation.id}
                href={`/chat/${conversation.id}`}
                className="card flex items-center gap-3 p-3"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent/40 to-mint/30 text-[13px] font-bold">
                  {(conversation.title ?? "نِكس").slice(0, 1)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[13.5px] font-bold">{conversation.title ?? "محادثة"}</p>
                    <span className="shrink-0 text-[10.5px] text-mute">
                      {relativeTime(conversation.last_message_at)}
                    </span>
                  </div>
                  <p className="truncate text-[11.5px] text-mute">{conversation.last_message}</p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            title="لا توجد محادثات بعد"
            hint={user ? "ابدأ محادثة مع فريق نِكس أو انضم لمجموعة." : "سجّل الدخول لبدء محادثة مع فريق نِكس."}
            action={
              <Link href={user ? "/chat?tab=groups" : "/login?next=/chat"} className="btn btn-primary mt-1 px-5 py-2.5 text-[12.5px]">
                {user ? "استكشف المجموعات" : "تسجيل الدخول"}
              </Link>
            }
          />
        )}
      </div>
    </div>
  );
}
