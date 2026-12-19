import Link from "next/link";
import { getNotifications } from "@/lib/queries";
import { getCurrentUser } from "@/lib/supabase/server";
import { Icon } from "@/components/Icon";
import { EmptyState } from "@/components/SectionHeader";
import { relativeTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function NotificationsPage() {
  const { user } = await getCurrentUser();
  const items = user ? await getNotifications(user.id) : [];

  return (
    <div className="space-y-4">
      <h1 className="section-title">الإشعارات</h1>

      {!user ? (
        <EmptyState
          title="سجّل الدخول لعرض إشعاراتك"
          hint="ستصلك تنبيهات بالفعاليات والردود والأعمال الجديدة."
          action={
            <Link href="/login?next=/notifications" className="btn btn-primary mt-1 px-5 py-2.5 text-[12.5px]">
              تسجيل الدخول
            </Link>
          }
        />
      ) : items.length ? (
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className={`card flex items-start gap-3 p-3.5 ${
                item.is_read ? "opacity-70" : ""
              }`}
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                <Icon name={item.icon ?? "sparkles"} className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-bold">{item.title}</p>
                <p className="mt-0.5 text-[11.5px] leading-5 text-mute">{item.body}</p>
                <p className="mt-1 text-[10.5px] text-mute/70">{relativeTime(item.created_at)}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState title="لا توجد إشعارات" hint="ستظهر هنا تنبيهات المجتمع والفعاليات." />
      )}
    </div>
  );
}
