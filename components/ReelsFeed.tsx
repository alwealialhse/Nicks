"use client";

import { useEffect, useRef, useState } from "react";
import { Bookmark, Heart, MessageCircle, Play, Share2, Volume2, VolumeX } from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { compactNumber } from "@/lib/format";
import { toggleBookmark, toggleLike } from "@/lib/actions";

export function ReelsFeed({ reels }: { reels: ContentItem[] }) {
  const [muted, setMuted] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const videos = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-reel]"));
    if (!videos.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
            const i = Number(video.dataset.index ?? 0);
            setIndex(i);
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.6 },
    );

    videos.forEach((v) => observer.observe(v));
    return () => observer.disconnect();
  }, [reels.length]);

  if (!reels.length) {
    return (
      <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
        <Play className="h-9 w-9 text-mute" />
        <p className="text-sm text-mute">لا توجد مقاطع منشورة بعد.</p>
      </div>
    );
  }

  return (
    <div className="relative -mx-4">
      <div className="h-[calc(100dvh-172px)] snap-y snap-mandatory overflow-y-auto no-scrollbar">
        {reels.map((reel, i) => (
          <ReelItem
            key={reel.id}
            reel={reel}
            index={i}
            active={index === i}
            muted={muted}
            onToggleMute={() => setMuted((m) => !m)}
          />
        ))}
      </div>
    </div>
  );
}

function ReelItem({
  reel,
  index,
  active,
  muted,
  onToggleMute,
}: {
  reel: ContentItem;
  index: number;
  active: boolean;
  muted: boolean;
  onToggleMute: () => void;
}) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(reel.likes_count);
  const [saved, setSaved] = useState(false);

  return (
    <section className="relative h-full w-full snap-start px-4 pb-4">
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-line bg-black">
        {reel.media_url ? (
          <video
            ref={ref}
            data-reel
            data-index={index}
            src={reel.media_url}
            poster={reel.cover_url ?? undefined}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={reel.cover_url ?? ""} alt={reel.title} className="h-full w-full object-cover" />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <div className="min-w-0 flex-1 text-white">
            <p className="text-[15px] font-extrabold leading-6">{reel.title}</p>
            <p className="mt-0.5 text-[12px] text-white/75">
              {reel.author_name ?? "نِكس"} · {compactNumber(reel.views_count)} مشاهدة
            </p>
            {reel.subtitle ? (
              <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-5 text-white/70">{reel.subtitle}</p>
            ) : null}
          </div>

          <div className="flex flex-col items-center gap-4 text-white">
            <button
              type="button"
              onClick={async () => {
                const res = await toggleLike("reel", reel.id);
                if (!res.ok) {
                  window.location.href = "/login";
                  return;
                }
                const on = res.state === "on";
                setLiked(on);
                setLikes((n) => Math.max(0, n + (on ? 1 : -1)));
              }}
              className="flex flex-col items-center gap-1"
              aria-label="إعجاب"
            >
              <Heart className={`h-6 w-6 ${liked ? "fill-rose-500 text-rose-500" : ""}`} />
              <span className="text-[10.5px] font-bold">{compactNumber(likes)}</span>
            </button>
            <button type="button" className="flex flex-col items-center gap-1" aria-label="تعليقات">
              <MessageCircle className="h-6 w-6" />
              <span className="text-[10.5px] font-bold">{compactNumber(reel.comments_count)}</span>
            </button>
            <button
              type="button"
              onClick={async () => {
                const res = await toggleBookmark("reel", reel.id);
                if (!res.ok) {
                  window.location.href = "/login";
                  return;
                }
                setSaved(res.state === "on");
              }}
              className="flex flex-col items-center gap-1"
              aria-label="حفظ"
            >
              <Bookmark className={`h-6 w-6 ${saved ? "fill-white" : ""}`} />
              <span className="text-[10.5px] font-bold">حفظ</span>
            </button>
            <button
              type="button"
              onClick={async () => {
                if (navigator.share) {
                  await navigator.share({ title: reel.title, url: window.location.href }).catch(() => {});
                } else {
                  await navigator.clipboard?.writeText(window.location.href).catch(() => {});
                }
              }}
              className="flex flex-col items-center gap-1"
              aria-label="مشاركة"
            >
              <Share2 className="h-6 w-6" />
              <span className="text-[10.5px] font-bold">مشاركة</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
          aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        {active ? null : (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Play className="h-14 w-14 fill-white/80 text-white/80" />
          </div>
        )}
      </div>
    </section>
  );
}
