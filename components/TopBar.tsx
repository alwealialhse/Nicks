import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function TopBar({
  placeholder = "بحث",
  initialQuery,
  avatarUrl,
}: {
  placeholder?: string;
  initialQuery?: string;
  avatarUrl?: string | null;
}) {
  return (
    <header className="topbar-glass sticky top-0 z-30 -mx-4 px-4 pb-2.5 pt-3">
      <div className="flex items-center gap-2.5">
        {avatarUrl ? (
          <Link
            href="/me"
            aria-label="حسابي"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-mint p-[2px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarUrl} alt="حسابي" className="h-full w-full rounded-full object-cover" />
          </Link>
        ) : (
          <ThemeToggle />
        )}

        <Link
          href="/search"
          className="flex h-12 flex-1 items-center gap-2 rounded-full border border-line bg-card px-4 text-[13px] text-mute"
        >
          <Search className="h-[18px] w-[18px]" strokeWidth={1.9} />
          <span className="flex-1 truncate">{initialQuery || placeholder}</span>
        </Link>

        <Link
          href="/notifications"
          aria-label="الإشعارات"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card text-ink"
        >
          <Bell className="h-[19px] w-[19px]" strokeWidth={1.9} />
        </Link>
      </div>
    </header>
  );
}
