"use client";

import { usePathname } from "next/navigation";

/** يخفي الشريط العلوي العام في الصفحات التي لها شريط خاص بها. */
export function TopBarSlot({
  children,
  hideOn = [],
}: {
  children: React.ReactNode;
  hideOn?: string[];
}) {
  const pathname = usePathname() ?? "/";
  const hidden = hideOn.some((path) => pathname === path || pathname.startsWith(`${path}/`));
  if (hidden) return null;
  return <>{children}</>;
}
