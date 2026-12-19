"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

export function FilterTabs({
  options,
  param = "status",
  className = "",
}: {
  options: { value: string; label: string }[];
  param?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get(param) ?? options[0]?.value;

  function hrefFor(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === options[0]?.value) params.delete(param);
    else params.set(param, value);
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  return (
    <div
      className={`flex items-center gap-1 rounded-full border border-line bg-card/70 p-1 ${className}`}
    >
      {options.map((opt) => (
        <Link
          key={opt.value}
          href={hrefFor(opt.value)}
          className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold transition ${
            active === opt.value ? "bg-ink/15 text-ink" : "text-mute hover:text-ink"
          }`}
        >
          {opt.label}
        </Link>
      ))}
    </div>
  );
}

export function SegmentedTabs({
  options,
  param = "tab",
  className = "",
}: {
  options: { value: string; label: string; icon?: React.ReactNode }[];
  param?: string;
  className?: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const active = searchParams.get(param) ?? options[0]?.value;

  function hrefFor(value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value === options[0]?.value) params.delete(param);
    else params.set(param, value);
    const qs = params.toString();
    return qs ? `${pathname}?${qs}` : pathname;
  }

  return (
    <div className={`flex items-center gap-6 ${className}`}>
      {options.map((opt) => (
        <Link
          key={opt.value}
          href={hrefFor(opt.value)}
          className={`relative flex items-center gap-1.5 pb-2 text-[13.5px] font-bold transition ${
            active === opt.value ? "text-ink" : "text-mute"
          }`}
        >
          {opt.icon}
          {opt.label}
          {active === opt.value ? (
            <span className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-accent" />
          ) : null}
        </Link>
      ))}
    </div>
  );
}
