"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { ContentItem } from "@/lib/types";

const ROTATION_MS = 3000;

export function HeroCarousel({ items }: { items: ContentItem[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);
  const pausedUntil = useRef(0);

  useEffect(() => {
    if (items.length < 2) return;
    const timer = setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setIndex((current) => (current + 1) % items.length);
    }, ROTATION_MS);
    return () => clearInterval(timer);
  }, [items.length]);

  useEffect(() => {
    const track = trackRef.current;
    const target = track?.children[index] as HTMLElement | undefined;
    if (!track || !target) return;
    const trackRect = track.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const delta = targetRect.left + targetRect.width / 2 - (trackRect.left + trackRect.width / 2);
    track.scrollBy({ left: delta, behavior: "smooth" });
  }, [index]);

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const center = trackRect.left + trackRect.width / 2;
    let best = 0;
    let bestDistance = Number.POSITIVE_INFINITY;
    Array.from(track.children).forEach((child, i) => {
      const rect = (child as HTMLElement).getBoundingClientRect();
      const distance = Math.abs(rect.left + rect.width / 2 - center);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = i;
      }
    });
    setIndex((current) => (current === best ? current : best));
  }

  if (!items.length) return null;

  return (
    <section>
      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={() => {
          pausedUntil.current = Date.now() + 7000;
        }}
        onTouchStart={() => {
          pausedUntil.current = Date.now() + 7000;
        }}
        className="scroll-x snap-x snap-mandatory !gap-2"
        aria-live="polite"
      >
        {items.map((item) => (
          <Link
            key={item.id}
            href={item.slug ? `/content/${item.slug}` : "/"}
            className="relative block w-full shrink-0 snap-center overflow-hidden rounded-[28px] border border-line"
            aria-label={item.title}
          >
            <div className="relative aspect-[16/12] w-full bg-card2">
              {item.cover_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.cover_url} alt={item.title} className="h-full w-full object-cover" />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20" />
            </div>

            {/* لوحة زجاجية على يسار البطاقة تحمل عنوان العمل */}
            <div className="absolute inset-y-2.5 left-2.5 flex w-[45%] flex-col items-center justify-center overflow-hidden rounded-[22px] border border-white/30 bg-white/10 px-2 text-center backdrop-blur-md">
              <span className="pointer-events-none absolute left-2 top-1 text-[12px] text-white/70">❄</span>
              <span className="pointer-events-none absolute bottom-2 left-3 text-[12px] text-white/60">❄</span>
              <span className="pointer-events-none absolute bottom-1 right-2 text-[10px] text-white/45">❄</span>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[34px] font-black leading-none text-white/10"
              >
                نِكس
              </span>
              <p className="relative z-10 line-clamp-2 text-[21px] font-extrabold leading-8 text-white drop-shadow">
                {item.title}
              </p>
            </div>

            <div className="absolute inset-y-0 right-0 bottom-0 flex w-[53%] flex-col justify-end pb-4 pl-2 pr-3.5 pt-10">
              <p className="line-clamp-2 text-center text-[13px] font-bold leading-6 text-white drop-shadow">
                {item.excerpt ?? item.subtitle}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-2.5 flex justify-center">
        <div className="flex items-center gap-1.5 rounded-full bg-card px-3 py-1.5">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`الشريحة ${i + 1}`}
              onClick={() => {
                pausedUntil.current = Date.now() + 7000;
                setIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-4 bg-accent" : "w-1.5 bg-white/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
