"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Clock3,
  Heart,
  MessageCircle,
  Play,
  Share2,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { ContentItem } from "@/lib/types";
import { compactNumber } from "@/lib/format";
import { toggleBookmark, toggleLike } from "@/lib/actions";
import { REEL_MAX_SECONDS, formatClock } from "@/lib/reels";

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
            setIndex(Number(video.dataset.index ?? 0));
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
      <div className="flex flex-col items-center justify-center gap-4 px-6 py-24 text-center">
        <ClapperboardEmpty />
        <p className="text-[15px] font-semibold text-mute">لا توجد ريلز بعد</p>
        <p className="text-[12px] text-mute/80">انشر أول ريل — ٣٠ ثانية كحد أقصى.</p>
      </div>
    );
  }

  return (
    <div className="snap-y snap-mandatory overflow-y-auto no-scrollbar h-[calc(100dvh-196px)]">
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
  );
}

function ClapperboardEmpty() {
  return (
    <span className="flex h-[104px] w-[104px] items-center justify-center rounded-[28px] border-[2.5px] border-ink/90 text-ink/90">
      <Play className="h-12 w-12" strokeWidth={1.4} />
    </span>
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
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(reel.likes_count);
  const [saved, setSaved] = useState(false);
  const [progress, setProgress] = useState(0);

  // شريط تقدم لا يتجاوز ٣٠ ثانية
  useEffect(() => {
    if (!active) {
      setProgress(0);
      return;
    }
    if (reel.media_url) {
      const video = videoRef.current;
      const onTime = () => {
        if (!video) return;
        setProgress(Math.min(1, video.currentTime / REEL_MAX_SECONDS));
      };
      video?.addEventListener("timeupdate", onTime);
      return () => video?.removeEventListener("timeupdate", onTime);
    }
    const started = Date.now();
    const timer = setInterval(() => {
      setProgress(Math.min(1, (Date.now() - started) / (REEL_MAX_SECONDS * 1000)));
    }, 200);
    return () => clearInterval(timer);
  }, [active, reel.media_url]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
    if (active) video.play().catch(() => {});
    else video.pause();
  }, [active, muted]);

  const duration = Math.min(reel.duration_seconds ?? REEL_MAX_SECONDS, REEL_MAX_SECONDS);
  const author = reel.author_name ?? "نِكس";

  return (
    <section className="relative h-full w-full snap-start snap-always py-1.5">
      <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-line bg-black">
        {reel.media_url ? (
          <video
            ref={videoRef}
            data-reel
            data-index={index}
            src={`${reel.media_url}#t=0,${duration}`}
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

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/45" />

        {/* شريط التقدم + المدة */}
        <div className="absolute inset-x-3 top-3 flex items-center gap-2">
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25">
            <span
              className="block h-full rounded-full bg-white transition-[width] duration-150"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <span className="flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">
            <Clock3 className="h-3 w-3" />
            {formatClock(duration)}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          className="absolute left-3 top-11 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur"
          aria-label={muted ? "تشغيل الصوت" : "كتم الصوت"}
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>

        {active ? null : (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Play className="h-14 w-14 fill-white/70 text-white/70" />
          </div>
        )}

        {/* الأسفل: الكاتب والوصف + أزرار التفاعل */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
          <div className="min-w-0 flex-1 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-white/15 text-[12px] font-extrabold backdrop-blur">
                {author.slice(0, 1)}
              </span>
              <span className="truncate text-[13px] font-extrabold">{author}</span>
              <span className="rounded-full border border-white/40 px-2 py-0.5 text-[10px] font-bold">
                متابعة
              </span>
            </div>
            <p className="mt-2 line-clamp-2 text-[13px] font-semibold leading-6 text-white/95">
              {reel.title}
            </p>
            {reel.category ? (
              <p className="mt-1 text-[11px] font-bold text-accent">#{reel.category}</p>
            ) : null}
            <p className="mt-1 text-[10.5px] text-white/60">
              {compactNumber(reel.views_count)} مشاهدة
            </p>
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
              <Heart className={`h-[26px] w-[26px] ${liked ? "fill-rose-500 text-rose-500" : ""}`} />
              <span className="text-[10.5px] font-bold">{compactNumber(likes)}</span>
            </button>
            <Link href="/community" className="flex flex-col items-center gap-1" aria-label="تعليقات">
              <MessageCircle className="h-[26px] w-[26px]" />
              <span className="text-[10.5px] font-bold">{compactNumber(reel.comments_count)}</span>
            </Link>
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
              <Bookmark className={`h-[26px] w-[26px] ${saved ? "fill-white" : ""}`} />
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
              <Share2 className="h-[26px] w-[26px]" />
              <span className="text-[10.5px] font-bold">مشاركة</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
