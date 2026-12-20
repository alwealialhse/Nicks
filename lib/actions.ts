"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  REEL_COOLDOWN_MS,
  REEL_COOLDOWN_MINUTES,
  REEL_MAX_SECONDS,
  formatClock,
} from "@/lib/reels";

type ActionResult = { ok: boolean; message?: string; state?: "on" | "off" };

export async function toggleLike(
  contentType: string,
  contentId: string,
): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول أولًا" };

  const { data: existing } = await supabase
    .from("app_likes")
    .select("id")
    .eq("user_id", user.id)
    .eq("content_type", contentType)
    .eq("content_id", contentId)
    .maybeSingle();

  if (existing) {
    await supabase.from("app_likes").delete().eq("id", existing.id);
    revalidatePath("/");
    return { ok: true, state: "off" };
  }

  await supabase.from("app_likes").insert({
    user_id: user.id,
    content_type: contentType,
    content_id: contentId,
  });
  revalidatePath("/");
  return { ok: true, state: "on" };
}

export async function toggleBookmark(
  contentType: string,
  contentId: string,
): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول أولًا" };

  const { data: existing } = await supabase
    .from("app_bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("content_type", contentType)
    .eq("content_id", contentId)
    .maybeSingle();

  if (existing) {
    await supabase.from("app_bookmarks").delete().eq("id", existing.id);
    revalidatePath("/library");
    return { ok: true, state: "off" };
  }

  await supabase.from("app_bookmarks").insert({
    user_id: user.id,
    content_type: contentType,
    content_id: contentId,
  });
  return { ok: true, state: "on" };
}

export async function createPost(formData: FormData): Promise<ActionResult> {
  const body = String(formData.get("body") ?? "").trim();
  const mediaUrl = String(formData.get("media_url") ?? "").trim();
  const language = String(formData.get("language") ?? "ar");

  if (body.length < 2) return { ok: false, message: "اكتب شيئًا قبل النشر" };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول للنشر" };

  const { data: profile } = await supabase
    .from("app_profiles")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!profile) return { ok: false, message: "لم يتم العثور على الملف الشخصي" };

  const { error } = await supabase.from("app_posts").insert({
    author_id: profile.id,
    body,
    media_url: mediaUrl || null,
    media_kind: mediaUrl ? "image" : null,
    language,
  });

  if (error) return { ok: false, message: error.message };

  revalidatePath("/community");
  revalidatePath("/");
  return { ok: true };
}

export async function createComment(
  contentType: string,
  contentId: string,
  body: string,
): Promise<ActionResult> {
  const text = body.trim();
  if (!text) return { ok: false, message: "اكتب تعليقًا" };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول للتعليق" };

  const { data: profile } = await supabase
    .from("app_profiles")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!profile) return { ok: false, message: "لم يتم العثور على الملف الشخصي" };

  const { error } = await supabase.from("app_comments").insert({
    content_type: contentType,
    content_id: contentId,
    author_id: profile.id,
    body: text,
  });
  if (error) return { ok: false, message: error.message };
  return { ok: true };
}

export async function sendMessage(conversationId: string, body: string): Promise<ActionResult> {
  const text = body.trim();
  if (!text) return { ok: false, message: "اكتب رسالة" };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول للمحادثة" };

  const { error } = await supabase
    .from("app_messages")
    .insert({ conversation_id: conversationId, sender_id: user.id, body: text });
  if (error) return { ok: false, message: error.message };

  await supabase
    .from("app_conversations")
    .update({ last_message: text, last_message_at: new Date().toISOString() })
    .eq("id", conversationId);

  revalidatePath(`/chat/${conversationId}`);
  revalidatePath("/chat");
  return { ok: true };
}

export async function startConversation(): Promise<void> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: conversation } = await supabase
    .from("app_conversations")
    .insert({ title: "فريق نِكس", kind: "support", last_message: "كيف نساعدك؟" })
    .select("id")
    .single();

  if (conversation) {
    await supabase
      .from("app_conversation_members")
      .insert({ conversation_id: conversation.id, user_id: user.id });
    redirect(`/chat/${conversation.id}`);
  }
  redirect("/chat");
}

export async function toggleFollow(profileId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول للمتابعة" };

  const { data: existing } = await supabase
    .from("app_follows")
    .select("id")
    .eq("follower_id", user.id)
    .eq("following_profile_id", profileId)
    .maybeSingle();

  if (existing) {
    await supabase.from("app_follows").delete().eq("id", existing.id);
    return { ok: true, state: "off" };
  }
  await supabase.from("app_follows").insert({ follower_id: user.id, following_profile_id: profileId });
  return { ok: true, state: "on" };
}

export async function joinGroup(groupId: string): Promise<ActionResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول للانضمام" };

  const { data: existing } = await supabase
    .from("app_group_members")
    .select("id")
    .eq("group_id", groupId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    await supabase.from("app_group_members").delete().eq("id", existing.id);
    return { ok: true, state: "off" };
  }
  await supabase.from("app_group_members").insert({ group_id: groupId, user_id: user.id });
  return { ok: true, state: "on" };
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function createReel(
  formData: FormData,
): Promise<ActionResult & { nextAllowedAt?: string }> {
  const title = String(formData.get("title") ?? "").trim();
  const mediaUrl = String(formData.get("media_url") ?? "").trim();
  const duration = Number(formData.get("duration_seconds") ?? 0);

  if (title.length < 2) return { ok: false, message: "اكتب وصفًا قصيرًا للريل" };
  if (!/^https?:\/\//i.test(mediaUrl)) return { ok: false, message: "أضف رابط فيديو صحيحًا" };
  if (!Number.isFinite(duration) || duration < 1) {
    return { ok: false, message: "حدّد مدة الريل بالثواني" };
  }
  if (duration > REEL_MAX_SECONDS) {
    return { ok: false, message: `أقصى مدة للريل ${REEL_MAX_SECONDS} ثانية فقط` };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, message: "سجّل الدخول لنشر ريل" };

  const { data: profile } = await supabase
    .from("app_profiles")
    .select("id,display_name")
    .eq("user_id", user.id)
    .maybeSingle();

  // الفاصل الزمني: ٥ دقائق بين كل ريل وآخر
  const { data: lastReel } = await supabase
    .from("app_content")
    .select("created_at")
    .eq("kind", "reel")
    .eq("author_id", user.id)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (lastReel?.created_at) {
    const nextAt = new Date(lastReel.created_at).getTime() + REEL_COOLDOWN_MS;
    if (Date.now() < nextAt) {
      const waitSeconds = Math.ceil((nextAt - Date.now()) / 1000);
      return {
        ok: false,
        message: `عليك الانتظار ${formatClock(waitSeconds)} — الفاصل بين الريلز ${REEL_COOLDOWN_MINUTES} دقائق`,
        nextAllowedAt: new Date(nextAt).toISOString(),
      };
    }
  }

  const { error } = await supabase.from("app_content").insert({
    kind: "reel",
    title,
    subtitle: "ريلز",
    media_url: mediaUrl,
    media_format: "ريلز",
    duration_seconds: Math.round(duration),
    status: "published",
    author_id: user.id,
    author_name: profile?.display_name ?? null,
    published_at: new Date().toISOString(),
  });

  if (error) {
    if (error.message?.includes("REEL_COOLDOWN")) {
      return {
        ok: false,
        message: `الفاصل بين الريلز ${REEL_COOLDOWN_MINUTES} دقائق — حاول بعد قليل`,
      };
    }
    if (error.message?.includes("app_content_reel_duration_ck")) {
      return { ok: false, message: `أقصى مدة للريل ${REEL_MAX_SECONDS} ثانية فقط` };
    }
    return { ok: false, message: "تعذّر نشر الريل، حاول لاحقًا" };
  }

  revalidatePath("/reels");
  revalidatePath("/");
  return { ok: true };
}
