"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, Send } from "lucide-react";
import { createPost } from "@/lib/actions";

export function ComposeBox({
  avatarUrl,
  displayName,
  isAuthed,
  language = "ar",
}: {
  avatarUrl?: string | null;
  displayName?: string;
  isAuthed: boolean;
  language?: string;
}) {
  const [body, setBody] = useState("");
  const [mediaUrl, setMediaUrl] = useState("");
  const [showMedia, setShowMedia] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  if (!isAuthed) {
    return (
      <div className="card flex items-center gap-3 p-3.5">
        <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-accent/40 to-mint/30" />
        <a href="/login" className="flex-1 text-[13px] text-mute">
          سجّل الدخول لتشارك فكرة أو عملاً مع المجتمع…
        </a>
        <a href="/login" className="rounded-full bg-accent px-3.5 py-2 text-[12px] font-bold text-[#04121a]">
          دخول
        </a>
      </div>
    );
  }

  function submit() {
    setError(null);
    const formData = new FormData();
    formData.set("body", body);
    formData.set("media_url", mediaUrl);
    formData.set("language", language);
    startTransition(async () => {
      const res = await createPost(formData);
      if (!res.ok) {
        setError(res.message ?? "تعذر النشر");
        return;
      }
      setBody("");
      setMediaUrl("");
      setShowMedia(false);
      router.refresh();
    });
  }

  return (
    <div className="card p-3.5">
      <div className="flex gap-3">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatarUrl} alt={displayName ?? ""} className="h-10 w-10 rounded-full border border-line object-cover" />
        ) : (
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent/40 to-mint/30" />
        )}
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={2}
          placeholder="شارك فكرة أو عملاً جديدًا…"
          className="w-full resize-none bg-transparent pt-2 text-[13.5px] leading-6 outline-none placeholder:text-mute"
        />
      </div>

      {showMedia ? (
        <input
          value={mediaUrl}
          onChange={(e) => setMediaUrl(e.target.value)}
          placeholder="ألصق رابط صورة (اختياري)"
          className="field mt-3 text-[12px]"
          dir="ltr"
        />
      ) : null}

      {error ? <p className="mt-2 text-[11.5px] text-rose-400">{error}</p> : null}

      <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
        <button
          type="button"
          onClick={() => setShowMedia((v) => !v)}
          className="flex items-center gap-1.5 text-[12px] font-semibold text-mute"
        >
          <ImagePlus className="h-4 w-4" /> صورة
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={pending || body.trim().length < 2}
          className="btn btn-primary px-4 py-2 text-[12.5px] disabled:opacity-50"
        >
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          نشر
        </button>
      </div>
    </div>
  );
}
