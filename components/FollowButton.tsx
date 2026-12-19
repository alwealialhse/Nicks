"use client";

import { useState, useTransition } from "react";
import { UserCheck, UserPlus } from "lucide-react";
import { toggleFollow } from "@/lib/actions";

export function FollowButton({
  profileId,
  initialFollowing = false,
  isSelf = false,
}: {
  profileId: string;
  initialFollowing?: boolean;
  isSelf?: boolean;
}) {
  const [following, setFollowing] = useState(initialFollowing);
  const [pending, startTransition] = useTransition();

  if (isSelf) {
    return <span className="chip">حسابك</span>;
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          const res = await toggleFollow(profileId);
          if (!res.ok) {
            window.location.href = "/login";
            return;
          }
          setFollowing(res.state === "on");
        })
      }
      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold transition ${
        following ? "border border-line bg-card text-mute" : "bg-accent text-[#04121a]"
      }`}
    >
      {following ? <UserCheck className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
      {following ? "متابَع" : "متابعة"}
    </button>
  );
}
