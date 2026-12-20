"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard, Home, MessageCircle, User, Users } from "lucide-react";

const ITEMS = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/community", label: "المجتمع", icon: Users },
  { href: "/chat", label: "الدردشات", icon: MessageCircle },
  { href: "/reels", label: "ريلز", icon: Clapperboard },
  { href: "/me", label: "حسابي", icon: User },
];

export function BottomNav({
  avatarUrl,
  unreadCount = 0,
}: {
  avatarUrl?: string | null;
  unreadCount?: number;
}) {
  const pathname = usePathname() ?? "/";
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[max(10px,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-4 flex w-full max-w-[500px] items-center justify-between gap-1 rounded-[30px] nav-glass px-3 py-2 shadow-card">
        {ITEMS.map((item) => {
          const active = isActive(item.href);
          const IconCmp = item.icon;
          const isProfile = item.href === "/me";
          const showBadge = item.href === "/chat" && unreadCount > 0;

          return (
            <Link key={item.href} href={item.href} className="relative py-1" aria-label={item.label}>
              <span
                className={`relative flex items-center justify-center rounded-full transition-all ${
                  active ? "h-10 w-[56px] rounded-[16px] bg-accent text-[#04121a]" : "h-9 w-9 text-mute"
                }`}
              >
                {isProfile && avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt="حسابي"
                    className={`h-7 w-7 rounded-full border object-cover ${
                      active ? "border-[#04140d]/40" : "border-line"
                    }`}
                  />
                ) : (
                  <IconCmp
                    className={`h-[19px] w-[19px] ${active && isProfile ? "" : ""}`}
                    strokeWidth={active ? 2.2 : 1.85}
                  />
                )}
                {isProfile && !active ? (
                  <span className="absolute -left-0.5 top-0 h-2 w-2 rounded-full border border-[var(--bg)] bg-emerald-400" />
                ) : null}
                {showBadge ? (
                  <span className="absolute -left-1.5 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9.5px] font-extrabold text-white ring-2 ring-[var(--nav)]">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                ) : null}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
