"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { BadgeCheck, Bookmark, Heart, MessageCircle, Share2 } from "lucide-react";
import type { CommunityPost } from "@/lib/types";
import { compactNumber, relativeTime } from "@/lib/format";
import { toggleBookmark, toggleLike } from "@/lib/actions";
import { MoreButton } from "@/components/LikeButton";

export function PostCard({
  post,
  saved = false,
  liked = false,
}: {
  post: CommunityPost;
  saved?: boolean;
  liked?: boolean;
}) {
  const [isLiked, setLiked] = useState(liked);
  const [likes, setLikes] = useState(post.likes_count);
  const [isSaved, setSaved] = useState(saved);
  const [, startTransition] = useTransition();
  const author = post.author;

  function like() {
    startTransition(async () => {
      const res = await toggleLike("post", post.id);
      if (!res.ok) {
        window.location.href = "/login";
        return;
      }
      const on = res.state === "on";
      setLiked(on);
      setLikes((n) => Math.max(0, n + (on ? 1 : -1)));
    });
  }

  function save() {
    startTransition(async () => {
      const res = await toggleBookmark("post", post.id);
      if (res.ok) setSaved(res.state === "on");
      else window.location.href = "/login";
    });
  }

  return (
    <article className="card overflow-hidden">
      <div className="flex items-center gap-2.5 p-3.5 pb-2.5">
        <Link href={author ? `/u/${author.username}` : "/community"} className="shrink-0">
          {author?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={author.avatar_url}
              alt={author.display_name}
              className="h-10 w-10 rounded-full border border-line object-cover"
            />
          ) : (
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent/40 to-mint/30" />
          )}
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <p className="truncate text-[13.5px] font-bold">{author?.display_name ?? "عضو"}</p>
            {author?.is_verified ? (
              <BadgeCheck className="h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
            ) : null}
          </div>
          <p className="truncate text-[11px] text-mute">
            {author?.industry ?? "عضو في نِكس"} · {relativeTime(post.created_at)}
          </p>
        </div>
        <MoreButton />
      </div>

      <p className="whitespace-pre-line px-3.5 pb-3 text-[13.5px] leading-7 text-ink/95">
        {post.body}
      </p>

      {post.media_url ? (
        <div className="px-3.5 pb-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.media_url}
            alt=""
            loading="lazy"
            className="max-h-[360px] w-full rounded-2xl border border-line object-cover"
          />
        </div>
      ) : null}

      <div className="flex items-center justify-between border-t border-line px-3.5 py-2.5 text-mute">
        <button type="button" onClick={like} className="flex items-center gap-1.5 text-[12px] font-semibold">
          <Heart
            className={`h-[18px] w-[18px] ${isLiked ? "fill-rose-500 text-rose-500" : ""}`}
            strokeWidth={1.9}
          />
          {compactNumber(likes)}
        </button>
        <Link href="/community" className="flex items-center gap-1.5 text-[12px] font-semibold">
          <MessageCircle className="h-[18px] w-[18px]" strokeWidth={1.9} />
          {compactNumber(post.comments_count)}
        </Link>
        <button type="button" onClick={save} className="flex items-center gap-1.5 text-[12px] font-semibold">
          <Bookmark
            className={`h-[18px] w-[18px] ${isSaved ? "fill-accent text-accent" : ""}`}
            strokeWidth={1.9}
          />
          حفظ
        </button>
        <button
          type="button"
          onClick={() => {
            if (navigator.share) {
              navigator.share({ title: "نِكس", text: post.body }).catch(() => {});
            } else {
              navigator.clipboard?.writeText(post.body).catch(() => {});
            }
          }}
          className="flex items-center gap-1.5 text-[12px] font-semibold"
          aria-label="مشاركة"
        >
          <Share2 className="h-[18px] w-[18px]" strokeWidth={1.9} />
        </button>
      </div>
    </article>
  );
}
