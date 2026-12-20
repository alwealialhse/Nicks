"use client";

import { usePathname } from "next/navigation";

/** يعيد تشغيل حركة الدخول عند كل انتقال صفحة لتكون التنقلات ناعمة. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
