"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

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
