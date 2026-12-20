import Link from "next/link";
import {
  MessageCircle,
  Plus,
  SquareUserRound,
  UserRoundPlus,
  UserRoundSearch,
  Users,
  UsersRound,
} from "lucide-react";
import { getConversations, getMyGroups, getUnreadCount } from "@/lib/queries";
import { getCurrentUser } from "@/lib/supabase/server";
import { RulesSheet } from "@/components/RulesSheet";
import { Cover } from "@/components/Cards";
import { compactNumber, relativeTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ChatPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const params = await searchParams;
  const tab = params.tab === "groups" ? "groups" : "messages";
  const { user } = await getCurrentUser();

  const [conversations, groups, unread] = await Promise.all([
    user ? getConversations(user.id) : Promise.resolve([]),
    user ? getMyGroups(user.id) : Promise.resolve([]),
    getUnreadCount(),
  ]);

  const tabs = [
    { key: "messages", label: "المحادثات", href: "/chat", Icon: MessageCircle, badge: 0 },
    {
      key: "groups",
      label: "مجموعات الدردشة",
      href: "/chat?tab=groups",
      Icon: Users,
      badge: unread,
    },
  ];

  return (
    <div className="-mx-4">
      {/* الشريط العلوي للدردشة */}
      <div className="topbar-glass sticky top-0 z-30 border-b border-line px-4 pb-3 pt-4">
        <div className="flex items-center gap-2">
          <Link
            href="/people"
            aria-label="الأعضاء"
            className="flex h-9 w-9 shrink-0 items-center justify-center text-ink/90"
          >
            <Users className="h-[24px] w-[24px]" strokeWidth={1.7} />
          </Link>

          <nav className="flex flex-1 items-center justify-center gap-4">
            {tabs.map((item) => {
              const active = tab === item.key;
              const IconCmp = item.Icon;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  scroll={false}
                  className={`relative flex shrink-0 items-center gap-1.5 pb-0.5 text-[13.5px] font-extrabold transition ${
                    active ? "text-accent" : "text-ink/85"
                  }`}
                >
                  <span className="relative">
                    <IconCmp className="h-[19px] w-[19px]" strokeWidth={1.9} />
                    {item.badge > 0 ? (
                      <span className="absolute -right-2.5 -top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-rose-500 px-1 text-[8.5px] font-extrabold text-white">
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    ) : null}
                  </span>
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-0 -bottom-[14px] h-[3px] rounded-full bg-accent" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <RulesSheet
            variant="chat"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-card2 text-mint"
          />
        </div>
      </div>

      {tab === "messages" ? (
        conversations.length ? (
          <div className="divide-y divide-line/70">
            {conversations.map((conversation) => (
              <Link
                key={conversation.id}
                href={`/chat/${conversation.id}`}
                className="flex items-center gap-3 px-4 py-3 transition active:bg-white/[0.03]"
              >
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent/40 to-mint/30 text-[15px] font-extrabold text-ink">
                  {(conversation.title ?? "نِكس").slice(0, 1)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[14px] font-bold">{conversation.title ?? "محادثة"}</p>
                    <span className="shrink-0 text-[10.5px] text-mute">
                      {relativeTime(conversation.last_message_at)}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] text-mute">{conversation.last_message}</p>
                </div>
                {conversation.unread_count ? (
                  <span className="flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded-full bg-rose-500 px-1 text-[9.5px] font-extrabold text-white">
                    {conversation.unread_count}
                  </span>
                ) : null}
              </Link>
            ))}
          </div>
        ) : (
          <EmptyPane
            icon={<SquareUserRound className="h-[104px] w-[104px]" strokeWidth={1.3} />}
            text="لا توجد جهات تواصل"
            href="/people"
            cta="بدأ محادثة"
          />
        )
      ) : groups.length ? (
        <div className="divide-y divide-line/70">
          {groups.map((group) => (
            <Link
              key={group.id}
              href={`/community?tab=groups`}
              className="flex items-center gap-3 px-4 py-3 transition active:bg-white/[0.03]"
            >
              <Cover
                src={group.cover_url}
                alt={group.name}
                ratio="aspect-square"
                className="w-[52px] rounded-2xl"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-bold">{group.name}</p>
                <p className="mt-0.5 truncate text-[12px] text-mute">{group.description}</p>
              </div>
              <span className="shrink-0 text-[10.5px] text-mute">
                {compactNumber(group.members_count)} عضو
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyPane
          icon={<UsersRound className="h-[104px] w-[104px]" strokeWidth={1.3} />}
          text="أنت غير منضم لأي مجموعة"
          href="/community?tab=groups"
          cta="إنشاء مجموعة"
        />
      )}

      {/* زر عائم */}
      <Link
        href={tab === "groups" ? "/community?tab=groups" : "/people"}
        aria-label={tab === "groups" ? "إنشاء مجموعة" : "بحث عن أشخاص"}
        style={{ left: "max(1.25rem, calc(50% - 252px))" }}
        className="fixed bottom-28 z-30 flex h-14 w-14 items-center justify-center rounded-[18px] bg-accent text-[#04121a] shadow-[0_12px_32px_rgba(47,168,224,0.35)] transition active:scale-95"
      >
        {tab === "groups" ? (
          <UserRoundPlus className="h-6 w-6" strokeWidth={2} />
        ) : (
          <UserRoundSearch className="h-6 w-6" strokeWidth={2} />
        )}
      </Link>
    </div>
  );
}

function EmptyPane({
  icon,
  text,
  href,
  cta,
}: {
  icon: React.ReactNode;
  text: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex min-h-[calc(100dvh-230px)] flex-col items-center justify-center gap-6 px-4 pb-24 text-center">
      <span className="text-ink/95">{icon}</span>
      <p className="text-[15px] font-semibold text-mute">{text}</p>
      <Link href={href} className="flex items-center gap-2 text-[16.5px] font-extrabold text-accent">
        <span>{cta}</span>
        <Plus className="h-[22px] w-[22px]" strokeWidth={2.4} />
      </Link>
    </div>
  );
}
