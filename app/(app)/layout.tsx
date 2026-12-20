import { BottomNav } from "@/components/BottomNav";
import { NavProgress } from "@/components/NavProgress";
import { PageTransition } from "@/components/PageTransition";
import { TopBar } from "@/components/TopBar";
import { TopBarSlot } from "@/components/TopBarSlot";
import { getCurrentUser } from "@/lib/supabase/server";
import { getUnreadCount } from "@/lib/queries";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const [{ profile }, unreadCount] = await Promise.all([getCurrentUser(), getUnreadCount()]);

  return (
    <div className="relative px-4 pb-28">
      <NavProgress />
      <TopBarSlot hideOn={["/community", "/chat", "/reels", "/me"]}>
        <TopBar avatarUrl={profile?.avatar_url ?? null} />
      </TopBarSlot>
      <main>
        <PageTransition>{children}</PageTransition>
      </main>
      <BottomNav avatarUrl={profile?.avatar_url ?? null} unreadCount={unreadCount} />
    </div>
  );
}
