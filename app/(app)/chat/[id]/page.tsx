import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getConversation, getMessages } from "@/lib/queries";
import { getCurrentUser } from "@/lib/supabase/server";
import { ChatThread } from "@/components/ChatThread";
import { RulesSheet } from "@/components/RulesSheet";

export const dynamic = "force-dynamic";

export default async function ConversationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user } = await getCurrentUser();
  const conversation = await getConversation(id);
  if (!conversation) notFound();

  const messages = await getMessages(id);

  return (
    <div className="-mx-4">
      <div className="topbar-glass sticky top-0 z-30 flex items-center justify-between border-b border-line px-4 pb-2.5 pt-3">
        <div className="flex items-center gap-2">
          <Link href="/chat" className="text-mute" aria-label="رجوع">
            <ChevronRight className="h-5 w-5" />
          </Link>
          <div>
            <p className="text-[14px] font-bold">{conversation.title ?? "محادثة"}</p>
            <p className="text-[10.5px] text-mute">
              {conversation.kind === "support" ? "الدعم والمساعدة" : "محادثة"}
            </p>
          </div>
        </div>
        <RulesSheet
          variant="chat"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-card2 text-mint"
        />
      </div>

      <div className="px-4">
        <ChatThread
          conversationId={id}
          initialMessages={messages}
          currentUserId={user?.id}
          isAuthed={Boolean(user)}
        />
      </div>
    </div>
  );
}
