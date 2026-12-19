import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Users } from "lucide-react";
import { getCurrentUser } from "@/lib/supabase/server";
import { getCommunityPosts, getGroupById } from "@/lib/queries";
import { Cover } from "@/components/Cards";
import { PostCard } from "@/components/PostCard";
import { JoinGroupButton } from "@/components/JoinGroupButton";
import { compactNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function GroupPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [group, { user }, posts] = await Promise.all([
    getGroupById(id),
    getCurrentUser(),
    getCommunityPosts(undefined, 6),
  ]);
  if (!group) notFound();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Link href="/chat?tab=groups" className="text-mute" aria-label="رجوع">
          <ChevronRight className="h-5 w-5" />
        </Link>
        <h1 className="text-[18px] font-extrabold">{group.name}</h1>
      </div>

      <Cover src={group.cover_url} alt={group.name} ratio="aspect-[16/8]" />

      <div className="card p-4">
        <p className="text-[13px] leading-7 text-ink/90">{group.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-[11.5px] text-mute">
            <Users className="h-4 w-4" /> {compactNumber(group.members_count)} عضو · {group.category}
          </p>
          <JoinGroupButton groupId={group.id} isAuthed={Boolean(user)} />
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="section-title">منشورات المجموعة</h2>
        {posts.slice(0, 4).map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  );
}
