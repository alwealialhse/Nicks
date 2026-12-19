import Link from "next/link";
import { ChevronRight, Globe, Moon, ShieldCheck, User } from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/server";
import { ThemeToggle } from "@/components/ThemeToggle";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const { user, profile } = await getCurrentUser();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Link href="/me" className="text-mute" aria-label="رجوع">
          <ChevronRight className="h-5 w-5" />
        </Link>
        <h1 className="text-[19px] font-extrabold">الإعدادات</h1>
      </div>

      <div className="card divide-y divide-line">
        <Row icon={<User className="h-4 w-4" />} label="الحساب" value={profile?.display_name ?? "زائر"} href={user ? "/me" : "/login"} />
        <Row icon={<Globe className="h-4 w-4" />} label="لغة المجتمع" value="تُختار من صفحة المجتمع" href="/community" />
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <span className="flex items-center gap-2.5 text-[13px] font-semibold">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">
              <Moon className="h-4 w-4" />
            </span>
            المظهر
          </span>
          <ThemeToggle />
        </div>
        <Row icon={<ShieldCheck className="h-4 w-4" />} label="الخصوصية والشروط" value="مقروءة" href="/support" />
      </div>

      <p className="text-center text-[11px] text-mute">
        نِكس · الإصدار 1.0 · مدعوم بـ Supabase و Vercel
      </p>

      {user ? (
        <form action="/auth/signout" method="post">
          <button type="submit" className="btn w-full border border-rose-500/30 bg-rose-500/10 text-rose-300">
            تسجيل الخروج
          </button>
        </form>
      ) : (
        <Link href="/login" className="btn btn-primary w-full">
          تسجيل الدخول
        </Link>
      )}
    </div>
  );
}

function Row({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center justify-between px-4 py-3.5">
      <span className="flex items-center gap-2.5 text-[13px] font-semibold">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">{icon}</span>
        {label}
      </span>
      <span className="flex items-center gap-2 text-[11.5px] text-mute">
        {value}
        {href ? <ChevronRight className="h-4 w-4 rotate-180" /> : null}
      </span>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}
