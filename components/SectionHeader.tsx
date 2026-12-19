import Link from "next/link";
import { CalendarClock, ChevronLeft, Sparkles } from "lucide-react";

export function SectionHeader({
  title,
  href,
  action = "المزيد",
  gradient = false,
  tabs,
  icon,
}: {
  title: string;
  href?: string;
  action?: string;
  gradient?: boolean;
  tabs?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <h2
        className={`section-title flex items-center gap-1.5 whitespace-nowrap text-[17.5px] ${
          gradient ? "gradient-text" : ""
        }`}
      >
        {title}
        {icon}
      </h2>
      <div className="min-w-0 flex-1" />
      {tabs}
      {href ? (
        <Link
          href={href}
          className="flex shrink-0 items-center gap-0.5 text-[12.5px] font-semibold text-accent transition hover:opacity-80"
        >
          {action}
          <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2.4} />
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
