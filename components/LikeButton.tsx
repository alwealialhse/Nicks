"use client";

import { useState, useTransition } from "react";
import { Heart, Lock, MoreHorizontal } from "lucide-react";
import { toggleLike } from "@/lib/actions";
import { compactNumber } from "@/lib/format";

export function LikeButton({
  contentType,
  contentId,
  initialCount,
  initialLiked = false,
  size = "sm",
}: {
  contentType: string;
  contentId: string;
  initialCount: number;
  initialLiked?: boolean;
  size?: "sm" | "md";
}) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);
  const [needLogin, setNeedLogin] = useState(false);
  const [pending, startTransition] = useTransition();

  function onClick() {
    startTransition(async () => {
      const res = await toggleLike(contentType, contentId);
      if (!res.ok) {
        setNeedLogin(true);
        setTimeout(() => setNeedLogin(false), 2600);
        return;
      }
      const on = res.state === "on";
      setLiked(on);
      setCount((c) => Math.max(0, c + (on ? 1 : -1)));
    });
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      className="relative flex items-center gap-1.5 text-xs font-semibold text-mute transition hover:text-ink disabled:opacity-60"
      aria-pressed={liked}
      aria-label="إعجاب"
    >
      <Heart
        className={`${size === "md" ? "h-5 w-5" : "h-4 w-4"} ${
          liked ? "fill-rose-500 text-rose-500" : ""
        }`}
        strokeWidth={1.9}
      />
      <span>{compactNumber(count)}</span>
      {needLogin ? (
        <span className="absolute -top-8 right-0 flex items-center gap-1 whitespace-nowrap rounded-full bg-card2 px-2 py-1 text-[10px] text-mute ring-1 ring-line">
          <Lock className="h-3 w-3" /> سجّل الدخول
        </span>
      ) : null}
    </button>
  );
}

export function MoreButton() {
  return (
    <button
      type="button"
      className="text-mute transition hover:text-ink"
      aria-label="خيارات"
    >
      <MoreHorizontal className="h-5 w-5" />
    </button>
  );
}
