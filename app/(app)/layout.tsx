import { BottomNav } from "@/components/BottomNav";
import { TopBar } from "@/components/TopBar";
import { getCurrentUser } from "@/lib/supabase/server";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { profile } = await getCurrentUser();

  return (
    <div className="relative px-4 pb-28">
      <TopBar />
      <main className="animate-fade-up">{children}</main>
      <BottomNav avatarUrl={profile?.avatar_url ?? null} />
    </div>
  );
}
