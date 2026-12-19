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

export function BottomNav({ avatarUrl }: { avatarUrl?: string | null }) {
  const pathname = usePathname() ?? "/";

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center pb-[max(10px,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-4 flex w-full max-w-[500px] items-center justify-between gap-1 rounded-[28px] nav-glass px-2.5 py-2 shadow-card">
        {ITEMS.map((item) => {
          const active = isActive(item.href);
          const IconCmp = item.icon;
          const isProfile = item.href === "/me";
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-1 flex-col items-center gap-1 py-1"
            >
              <span
                className={`relative flex h-9 w-9 items-center justify-center rounded-full transition ${
                  active
                    ? "nav-active-icon"
                    : "text-mute"
                }`}
              >
                {isProfile && avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={avatarUrl}
                    alt="حسابي"
                    className={`h-7 w-7 rounded-full border object-cover ${
                      active ? "border-mint" : "border-line"
                    }`}
                  />
                ) : (
                  <IconCmp className="h-[19px] w-[19px]" strokeWidth={active ? 2.2 : 1.8} />
                )}
                {isProfile ? (
                  <span className="absolute -left-0.5 top-0 h-2 w-2 rounded-full border border-[var(--bg)] bg-mint" />
                ) : null}
              </span>
              <span
                className={`text-[10.5px] font-semibold ${active ? "text-ink" : "text-mute"}`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
