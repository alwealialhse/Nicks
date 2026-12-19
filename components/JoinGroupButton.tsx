"use client";

import { useState, useTransition } from "react";
import { Check, Plus } from "lucide-react";
import { joinGroup } from "@/lib/actions";

export function JoinGroupButton({ groupId, isAuthed }: { groupId: string; isAuthed: boolean }) {
  const [joined, setJoined] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!isAuthed) {
          window.location.href = "/login";
          return;
        }
        startTransition(async () => {
          const res = await joinGroup(groupId);
          if (res.ok) setJoined(res.state === "on");
        });
      }}
      className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-bold ${
        joined ? "border border-line bg-card text-mute" : "bg-accent text-[#04121a]"
      }`}
    >
      {joined ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
      {joined ? "عضو" : "انضم"}
    </button>
  );
}
