import { getReels } from "@/lib/queries";
import { ReelsFeed } from "@/components/ReelsFeed";

export const dynamic = "force-dynamic";

export default async function ReelsPage() {
  const reels = await getReels(10);
  return (
    <div className="-mx-4">
      <ReelsFeed reels={reels} />
    </div>
  );
}
