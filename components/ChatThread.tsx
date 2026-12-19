"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, Send } from "lucide-react";
import type { Message } from "@/lib/types";
import { relativeTime } from "@/lib/format";
import { sendMessage } from "@/lib/actions";
import { createClient } from "@/lib/supabase/client";

export function ChatThread({
  conversationId,
  initialMessages,
  currentUserId,
  isAuthed,
}: {
  conversationId: string;
  initialMessages: Message[];
  currentUserId?: string;
  isAuthed: boolean;
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [text, setText] = useState("");
  const [pending, setPending] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  useEffect(() => {
    if (!isAuthed) return;
    let channel: ReturnType<ReturnType<typeof createClient>["channel"]> | null = null;
    try {
      const supabase = createClient();
      channel = supabase
        .channel(`chat-${conversationId}`)
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "app_messages",
            filter: `conversation_id=eq.${conversationId}`,
          },
          (payload) => {
            const incoming = payload.new as Message;
            setMessages((prev) =>
              prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming],
            );
          },
        )
        .subscribe();
    } catch {
      /* تجاهل أخطاء الاتصال الحيّ */
    }
    return () => {
      try {
        channel?.unsubscribe();
      } catch {}
    };
  }, [conversationId, isAuthed]);

  async function submit() {
    const body = text.trim();
    if (!body) return;
    setPending(true);
    setText("");
    const optimistic: Message = {
      id: `temp-${Date.now()}`,
      conversation_id: conversationId,
      sender_id: currentUserId ?? null,
      sender_profile_id: null,
      body,
      created_at: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimistic]);
    const res = await sendMessage(conversationId, body);
    setPending(false);
    if (!res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== optimistic.id));
      setText(body);
    }
  }

  return (
    <div className="flex h-[calc(100dvh-190px)] flex-col">
      <div className="flex-1 space-y-3 overflow-y-auto no-scrollbar py-3">
        {messages.length === 0 ? (
          <p className="py-10 text-center text-[13px] text-mute">لا توجد رسائل بعد. ابدأ الحديث.</p>
        ) : null}
        {messages.map((message) => {
          const mine = currentUserId ? message.sender_id === currentUserId : false;
          return (
            <div key={message.id} className={`flex ${mine ? "justify-start" : "justify-end"}`}>
              <div
                className={`max-w-[80%] rounded-3xl px-3.5 py-2.5 text-[13px] leading-6 ${
                  mine
                    ? "bg-accent text-[#04121a]"
                    : "border border-line bg-card text-ink"
                }`}
              >
                {!mine && message.sender_profile?.display_name ? (
                  <p className="mb-0.5 text-[10.5px] font-bold text-accent">
                    {message.sender_profile.display_name}
                  </p>
                ) : null}
                <p className="whitespace-pre-line">{message.body}</p>
                <p className={`mt-1 text-[9.5px] ${mine ? "text-[#04121a] opacity-60" : "text-mute"}`}>
                  {relativeTime(message.created_at)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {isAuthed ? (
        <div className="sticky bottom-0 flex items-center gap-2 border-t border-line bg-surface/90 py-3 backdrop-blur">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            placeholder="اكتب رسالة…"
            className="field flex-1"
          />
          <button
            type="button"
            onClick={submit}
            disabled={pending || !text.trim()}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-[#04121a] disabled:opacity-50"
            aria-label="إرسال"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
      ) : (
        <div className="border-t border-line py-3">
          <a href="/login" className="btn btn-primary w-full">
            سجّل الدخول للمشاركة في المحادثة
          </a>
        </div>
      )}
    </div>
  );
}
