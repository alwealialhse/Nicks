"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import {
  Atom,
  BadgeCheck,
  Heart,
  MessageCircleMore,
  Plus,
  ThumbsUp,
} from "lucide-react";
import type { CommunityPost } from "@/lib/types";
import { compactNumber, relativeTime } from "@/lib/format";
import { toggleLike } from "@/lib/actions";
import { MoreButton } from "@/components/LikeButton";

const EMOJIS = ["❤️", "👍", "🔥", "✨", "😂"];

export function PostCard({
  post,
  liked = false,
}: {
  post: CommunityPost;
  liked?: boolean;
}) {
  const [isLiked, setLiked] = useState(liked);
  const [likes, setLikes] = useState(post.likes_count);
  const [reactions, setReactions] = useState<string[]>(["👍", "❤️"]);
  const [picker, setPicker] = useState(false);
  const [mediaBroken, setMediaBroken] = useState(false);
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
      setReactions((current) =>
        on
          ? Array.from(new Set([...current, "❤️"]))
          : current.filter((emoji) => emoji !== "❤️"),
      );
    });
  }

  function addReaction(emoji: string) {
    setReactions((current) =>
      current.includes(emoji) ? current.filter((e) => e !== emoji) : [...current, emoji],
    );
  }

  return (
    <article className="pb-4">
      {/* رأس المنشور */}
      <header className="flex items-start gap-2.5 px-4 pt-3">
        <Link href={author ? `/u/${author.username}` : "/community"} className="shrink-0">
          {author?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={author.avatar_url}
              alt={author.display_name}
              className="h-[54px] w-[54px] rounded-full border border-line object-cover"
            />
          ) : (
            <div className="h-[54px] w-[54px] rounded-full bg-gradient-to-br from-accent/40 to-mint/30" />
          )}
        </Link>

        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-center gap-1.5">
            <Link
              href={author ? `/u/${author.username}` : "/community"}
              className="truncate text-[15px] font-extrabold text-ink"
            >
              {author?.display_name ?? "عضو"}
            </Link>
            {author?.is_verified ? (
              <BadgeCheck className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.2} />
            ) : null}
            <span className="text-mute/70">•</span>
            <Link href="/people" className="shrink-0 text-[12px] font-bold text-mute">
              متابعة
            </Link>
          </div>
          <p className="mt-0.5 truncate text-[12px] text-mute">
            @{author?.username ?? "member"} <span className="px-1 text-mute/60">•</span>
            {relativeTime(post.created_at)}
          </p>
        </div>

        <MoreButton />
      </header>

      {/* قلبان في الطرف */}
      <div className="flex justify-end gap-1.5 px-4 pb-1.5 pt-1">
        <Heart className="h-[17px] w-[17px] text-mute/45" strokeWidth={1.8} />
        <Heart
          className={`h-[17px] w-[17px] ${isLiked ? "fill-white text-white" : "text-white/70"}`}
          strokeWidth={1.8}
        />
      </div>

      {post.body ? (
        <p className="whitespace-pre-line px-4 pb-2.5 text-[13.5px] leading-7 text-ink/95">
          {post.body}
        </p>
      ) : null}

      {post.media_url && !mediaBroken ? (
        <div className="relative w-full bg-card2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.media_url}
            alt=""
            loading="lazy"
            onError={() => setMediaBroken(true)}
            className="max-h-[520px] w-full object-cover"
          />
        </div>
      ) : null}

      {/* التفاعلات */}
      <div className="flex items-center justify-end gap-1.5 px-4 pt-2.5">
        <div className="flex items-center -space-x-1.5">
          {reactions.slice(0, 3).map((emoji) => (
            <span
              key={emoji}
              className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-card text-[12px] ring-1 ring-line"
            >
              {emoji}
            </span>
          ))}
        </div>
        <span className="text-[13px] font-bold text-ink">{compactNumber(likes)}</span>
      </div>

      {/* أزرار التفاعل */}
      <div className="relative grid grid-cols-3 gap-2 px-4 pt-2.5">
        <button
          type="button"
          onClick={like}
          aria-label="إعجاب"
          aria-pressed={isLiked}
          className={`flex h-12 items-center justify-center rounded-full border border-line bg-card transition active:scale-[.98] ${
            isLiked ? "text-accent" : "text-ink/80"
          }`}
        >
          <ThumbsUp className={`h-[19px] w-[19px] ${isLiked ? "fill-accent/20" : ""}`} strokeWidth={1.9} />
        </button>

        <Link
          href={`/community?post=${post.id}`}
          aria-label="تعليق"
          className="flex h-12 items-center justify-center rounded-full border border-line bg-card text-ink/80 transition active:scale-[.98]"
        >
          <MessageCircleMore className="h-[19px] w-[19px]" strokeWidth={1.9} />
        </Link>

        <button
          type="button"
          onClick={() => setPicker((open) => !open)}
          aria-label="تفاعل"
          className={`flex h-12 items-center justify-center rounded-full border border-line bg-card transition active:scale-[.98] ${
            picker ? "text-accent" : "text-ink/80"
          }`}
        >
          <Atom className="h-[19px] w-[19px]" strokeWidth={1.9} />
        </button>

        {picker ? (
          <div className="absolute -top-1 right-4 z-10 flex -translate-y-full items-center gap-1 rounded-full border border-line bg-card2 px-2 py-1.5 shadow-card">
            {EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  addReaction(emoji);
                  setPicker(false);
                }}
                className={`flex h-9 w-9 items-center justify-center rounded-full text-[17px] transition ${
                  reactions.includes(emoji) ? "bg-accent/15" : "hover:bg-white/5"
                }`}
              >
                {emoji}
              </button>
            ))}
            <Link
              href="/community"
              className="flex h-9 w-9 items-center justify-center rounded-full text-mute hover:bg-white/5"
              aria-label="المزيد من التفاعلات"
            >
              <Plus className="h-4 w-4" />
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
