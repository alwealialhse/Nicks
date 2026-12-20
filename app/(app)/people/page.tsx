import Link from "next/link";
import { getProfiles } from "@/lib/queries";
import { FollowButton } from "@/components/FollowButton";
import { compactNumber } from "@/lib/format";
import { getCurrentUser } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function PeoplePage() {
  const [people, { user }] = await Promise.all([getProfiles(30), getCurrentUser()]);

  return (
    <div className="-mx-4 space-y-4">
      <div className="flex items-center justify-between px-4">
        <h1 className="section-title px-0">أعلى المساهمين</h1>
        <span className="text-[11px] text-mute">{people.length} عضو</span>
      </div>

      <div className="divide-y divide-line/70">
        {people.map((person, index) => (
          <div key={person.id} className="flex items-center gap-3 px-4 py-3 transition active:bg-white/[0.03]">
            <span className="w-5 shrink-0 text-center text-[12px] font-extrabold text-mute">{index + 1}</span>
            <Link href={`/u/${person.username}`} className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.avatar_url ?? ""}
                alt={person.display_name}
                className="h-[52px] w-[52px] rounded-full border border-line object-cover"
              />
            </Link>
            <Link href={`/u/${person.username}`} className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-bold">{person.display_name}</p>
              <p className="mt-0.5 truncate text-[11.5px] text-mute">
                {person.industry} · {compactNumber(person.followers_count)} متابع · {compactNumber(person.likes_count)} إعجاب
              </p>
            </Link>
            <FollowButton profileId={person.id} isSelf={person.user_id === user?.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
