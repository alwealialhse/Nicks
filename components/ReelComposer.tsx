"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Clapperboard, Clock3, Loader2, Plus } from "lucide-react";
import { Sheet } from "@/components/Sheet";
import { createReel } from "@/lib/actions";
import {
  REEL_COOLDOWN_MINUTES,
  REEL_MAX_SECONDS,
  cooldownRemaining,
  formatClock,
} from "@/lib/reels";

export function ReelComposer({
  nextAllowedAt,
  isAuthed,
}: {
  nextAllowedAt: string | null;
  isAuthed: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [remaining, setRemaining] = useState(() => cooldownRemaining(nextAllowedAt));
  const [duration, setDuration] = useState(REEL_MAX_SECONDS);
  const [message, setMessage] = useState<string | null>(null);
  const [succeeded, setSucceeded] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    setRemaining(cooldownRemaining(nextAllowedAt));
    const timer = setInterval(
      () => setRemaining(cooldownRemaining(nextAllowedAt)),
      1000,
    );
    return () => clearInterval(timer);
  }, [nextAllowedAt]);

  function submit(formData: FormData) {
    startTransition(async () => {
      formData.set("duration_seconds", String(duration));
      const res = await createReel(formData);
      setMessage(res.message ?? null);
      setSucceeded(res.ok);
      if (res.ok) {
        setOpen(false);
        router.refresh();
      }
    });
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          if (!isAuthed) {
            window.location.href = "/login?next=/reels";
            return;
          }
          setMessage(null);
          setOpen(true);
        }}
        aria-label="نشر ريل"
        style={{ left: "max(1.25rem, calc(50% - 252px))" }}
        className="fixed bottom-28 z-30 flex h-14 w-14 items-center justify-center rounded-[18px] bg-accent text-[#04121a] shadow-[0_12px_32px_rgba(47,168,224,0.35)] transition active:scale-95"
      >
        <Plus className="h-7 w-7" strokeWidth={2.4} />
      </button>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="ريل جديد"
        subtitle={`المدة القصوى ${REEL_MAX_SECONDS} ثانية · فاصل ${REEL_COOLDOWN_MINUTES} دقائق بين كل ريل وآخر`}
      >
        <form action={submit} className="space-y-3.5 pb-2">
          <label className="block space-y-1.5">
            <span className="text-[12px] font-bold text-mute">الوصف</span>
            <textarea
              name="title"
              required
              rows={2}
              maxLength={140}
              placeholder="ماذا يظهر في الريل؟"
              className="w-full resize-none rounded-2xl border border-line bg-card px-3.5 py-3 text-[13px] outline-none placeholder:text-mute/70 focus:border-accent/50"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-[12px] font-bold text-mute">رابط الفيديو</span>
            <input
              name="media_url"
              required
              type="url"
              dir="ltr"
              placeholder="https://…"
              className="w-full rounded-2xl border border-line bg-card px-3.5 py-3 text-[13px] outline-none placeholder:text-mute/70 focus:border-accent/50"
            />
          </label>

          <div className="rounded-2xl border border-line bg-card px-3.5 py-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[12px] font-bold text-mute">
                <Clock3 className="h-3.5 w-3.5" />
                مدة الريل
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11.5px] font-extrabold ${
                  duration > REEL_MAX_SECONDS
                    ? "bg-rose-500/15 text-rose-300"
                    : "bg-accent/15 text-accent"
                }`}
              >
                {formatClock(duration)} / {formatClock(REEL_MAX_SECONDS)}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={REEL_MAX_SECONDS}
              step={1}
              value={duration}
              onChange={(event) => setDuration(Number(event.target.value))}
              className="mt-2.5 w-full accent-[var(--accent)]"
            />
            <p className="mt-1 text-[10.5px] text-mute">
              لا يمكن تجاوز {REEL_MAX_SECONDS} ثانية — يُقصّ الفيديو تلقائيًا عند هذا الحد.
            </p>
          </div>

          {remaining > 0 ? (
            <p className="flex items-center gap-2 rounded-2xl border border-gold/30 bg-gold/10 px-3.5 py-3 text-[12px] font-semibold text-gold">
              <Clock3 className="h-4 w-4" />
              يمكنك النشر بعد {formatClock(remaining / 1000)} — الفاصل {REEL_COOLDOWN_MINUTES} دقائق بين الريلز
            </p>
          ) : null}

          {message ? (
            <p
              className={`rounded-2xl border px-3.5 py-3 text-[12px] font-semibold ${
                succeeded
                  ? "border-mint/30 bg-mint/10 text-mint"
                  : "border-rose-500/30 bg-rose-500/10 text-rose-300"
              }`}
            >
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending || remaining > 0}
            className="btn btn-primary flex w-full items-center justify-center gap-2 py-3 disabled:opacity-50"
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Clapperboard className="h-4 w-4" />
            )}
            نشر الريل
          </button>
        </form>
      </Sheet>
    </>
  );
}
