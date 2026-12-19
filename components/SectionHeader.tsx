import Link from "next/link";
import { CalendarClock, ChevronLeft, Sparkles } from "lucide-react";

export function SectionHeader({
  title,
  href,
  action = "المزيد",
}: {
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="section-title">{title}</h2>
      {href ? (
        <Link
          href={href}
          className="flex items-center gap-1 text-[13px] font-semibold text-accent transition hover:opacity-80"
        >
          {action}
          <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
        </Link>
      ) : null}
    </div>
  );
}

export function EmptyState({
  variant = "calendar",
  title,
  hint,
  action,
}: {
  variant?: "calendar" | "sparkles";
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  const IconComp = variant === "sparkles" ? Sparkles : CalendarClock;
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-10 text-center">
      <IconComp className="h-9 w-9 text-mute" strokeWidth={1.5} />
      <p className="text-sm text-mute">{title}</p>
      {hint ? <p className="text-xs text-mute/70">{hint}</p> : null}
      {action}
    </div>
  );
}
