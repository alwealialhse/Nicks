import { Rows3, Timer } from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/server";
import { getNextReelAt, getReels } from "@/lib/queries";
import { ReelsFeed } from "@/components/ReelsFeed";
import { ReelComposer } from "@/components/ReelComposer";
import { REEL_COOLDOWN_MINUTES, REEL_MAX_SECONDS } from "@/lib/reels";

export const dynamic = "force-dynamic";

export default async function ReelsPage() {
  const [{ user }, reels, nextAllowedAt] = await Promise.all([
    getCurrentUser(),
    getReels(12),
    getNextReelAt(),
  ]);

  return (
    <div className="-mx-4">
      <div className="topbar-glass sticky top-0 z-30 border-b border-line px-4 pb-2.5 pt-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[18px] font-extrabold leading-6">ريلز</h1>
            <p className="text-[10.5px] text-mute">
              {REEL_MAX_SECONDS} ثانية كحد أقصى · فاصل {REEL_COOLDOWN_MINUTES} دقائق بين كل ريل
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="flex items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[10.5px] font-bold text-ink/80">
              <Timer className="h-3.5 w-3.5 text-accent" />
              ٠:{String(REEL_MAX_SECONDS).padStart(2, "0")}
            </span>
            <Rows3 className="h-[18px] w-[18px] text-mute" strokeWidth={1.8} />
          </div>
        </div>
      </div>

      <ReelsFeed reels={reels} />
      <ReelComposer nextAllowedAt={nextAllowedAt} isAuthed={Boolean(user)} />
    </div>
  );
}
