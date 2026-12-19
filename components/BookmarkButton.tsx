"use client";

import { useState, useTransition } from "react";
import { Bookmark } from "lucide-react";
import { toggleBookmark } from "@/lib/actions";

export function BookmarkButton({
  contentType,
  contentId,
  initialSaved = false,
  className = "",
}: {
  contentType: string;
  contentId: string;
  initialSaved?: boolean;
  className?: string;
}) {
  const [saved, setSaved] = useState(initialSaved);
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      aria-label="حفظ"
      aria-pressed={saved}
      disabled={pending}
      onClick={() =>
        startTransition(async () => {
          const res = await toggleBookmark(contentType, contentId);
          if (res.ok) setSaved(res.state === "on");
          else window.location.href = "/login";
        })
      }
      className={`flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card2/80 text-mute transition hover:text-ink ${className}`}
    >
      <Bookmark
        className={`h-4 w-4 ${saved ? "fill-accent text-accent" : ""}`}
        strokeWidth={1.9}
      />
    </button>
  );
}
