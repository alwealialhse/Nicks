import Link from "next/link";
import { Bell, Search } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

export function TopBar({
  placeholder = "بحث",
  initialQuery,
}: {
  placeholder?: string;
  initialQuery?: string;
}) {
  return (
    <header className="sticky top-0 z-30 -mx-4 px-4 pb-2 pt-3 backdrop-blur-xl">
      <div className="flex items-center gap-2.5">
        <ThemeToggle />
        <Link
          href="/search"
          className="flex h-11 flex-1 items-center gap-2 rounded-full border border-line bg-card/80 px-4 text-[13px] text-mute"
        >
          <span className="flex-1 truncate">{initialQuery || placeholder}</span>
          <Search className="h-4 w-4" strokeWidth={2} />
        </Link>
        <Link
          href="/notifications"
          aria-label="الإشعارات"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-card/80 text-ink"
        >
          <Bell className="h-[18px] w-[18px]" strokeWidth={1.9} />
        </Link>
      </div>
    </header>
  );
}
