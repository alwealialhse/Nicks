import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { TopBarSlot } from "@/components/TopBarSlot";
import { getCurrentUser } from "@/lib/supabase/server";
import { getUnreadCount } from "@/lib/queries";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [{ profile }, unreadCount] = await Promise.all([getCurrentUser(), getUnreadCount()]);

  return (
    <div className="relative px-4 pb-28">
      <TopBarSlot hideOn={["/community"]}>
        <TopBar avatarUrl={profile?.avatar_url ?? null} />
      </TopBarSlot>
      <main className="animate-fade-up">{children}</main>
      <BottomNav avatarUrl={profile?.avatar_url ?? null} unreadCount={unreadCount} />
    </div>
  );
}
