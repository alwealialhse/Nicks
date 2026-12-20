import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  DEMO_CONTENT,
  DEMO_GROUPS,
  DEMO_MESSAGES,
  DEMO_POSTS,
  DEMO_PROFILES,
} from "@/lib/demo-data";
import type {
  CommunityPost,
  ContentItem,
  Conversation,
  Group,
  Message,
  NotificationItem,
  Profile,
} from "@/lib/types";

const CONTENT_FIELDS =
  "id,slug,kind,title,subtitle,excerpt,body,cover_url,media_url,category,status,author_id,author_name,company,city,location,starts_at,ends_at,likes_count,views_count,comments_count,duration_seconds,rating,episodes,release_year,media_format,is_featured,published_at";

type Response<T> = { data: T | null; error: unknown };

/**
 * عند تعذر الوصول لقاعدة البيانات نتحول مؤقتًا لبيانات العرض بدل تكرار
 * محاولات الشبكة في كل طلب (يُسرّع المعاينة كثيرًا).
 */
let offlineUntil = 0;
const OFFLINE_TTL = 10 * 60_000;

function must<T>(res: Response<T>): T {
  if (res.error) throw res.error;
  return res.data as T;
}

/**
 * يقرأ من Supabase، وإن تعذر الاتصال (شبكة معاينة/انقطاع) يعرض بيانات
 * احتياطية حتى لا تظهر الواجهة فارغة.
 */
async function read<T>(run: () => Promise<T>, demo: () => T): Promise<T> {
  if (!isSupabaseConfigured()) return demo();
  if (Date.now() < offlineUntil) return demo();
  try {
    return await run();
  } catch {
    offlineUntil = Date.now() + OFFLINE_TTL;
    return demo();
  }
}

function demoContent(options: {
  kind?: string;
  kinds?: string[];
  status?: string;
  category?: string;
  featured?: boolean;
  orderBy?: string;
  limit?: number;
  excludeKind?: string;
}): ContentItem[] {
  let items = [...DEMO_CONTENT];
  if (options.kind) items = items.filter((i) => i.kind === options.kind);
  if (options.kinds?.length) items = items.filter((i) => options.kinds!.includes(i.kind));
  if (options.excludeKind) items = items.filter((i) => i.kind !== options.excludeKind);
  if (options.status) items = items.filter((i) => i.status === options.status);
  if (options.category) items = items.filter((i) => i.category === options.category);
  if (options.featured) items = items.filter((i) => i.is_featured);
  const orderBy = options.orderBy ?? "published_at";
  items.sort((a, b) => {
    if (orderBy === "likes_count") return b.likes_count - a.likes_count;
    if (orderBy === "views_count") return b.views_count - a.views_count;
    return new Date(b.published_at).getTime() - new Date(a.published_at).getTime();
  });
  return items.slice(0, options.limit ?? 12);
}

export async function getContent(options: {
  kind?: string;
  kinds?: string[];
  status?: string;
  category?: string;
  featured?: boolean;
  orderBy?: "published_at" | "likes_count" | "views_count";
  limit?: number;
  excludeKind?: string;
}): Promise<ContentItem[]> {
  return read(async () => {
    const supabase = await createClient();
    let query = supabase.from("app_content").select(CONTENT_FIELDS);
    if (options.kind) query = query.eq("kind", options.kind);
    if (options.kinds?.length) query = query.in("kind", options.kinds);
    if (options.excludeKind) query = query.neq("kind", options.excludeKind);
    if (options.status) query = query.eq("status", options.status);
    if (options.category) query = query.eq("category", options.category);
    if (options.featured) query = query.eq("is_featured", true);
    const { data, error } = await query
      .order(options.orderBy ?? "published_at", { ascending: false })
      .limit(options.limit ?? 12);
    if (error) throw error;
    return (data ?? []) as ContentItem[];
  }, () => demoContent(options));
}

export async function getContentBySlug(slug: string): Promise<ContentItem | null> {
  return read(
    async () => {
      const supabase = await createClient();
      const data = must(
        await supabase.from("app_content").select(CONTENT_FIELDS).eq("slug", slug).maybeSingle(),
      );
      return (data as unknown as ContentItem) ?? null;
    },
    () => DEMO_CONTENT.find((item) => item.slug === slug) ?? null,
  );
}

export async function getUnreadCount(): Promise<number> {
  return read(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase.rpc("app_unread_count");
      if (error) throw error;
      return Number(data ?? 0);
    },
    () => 12,
  );
}

export async function getCommunityPosts(language?: string, limit = 20): Promise<CommunityPost[]> {
  return read(
    async () => {
      const supabase = await createClient();
      let query = supabase
        .from("app_posts")
        .select(
          "*,author:app_profiles!app_posts_author_id_fkey(username,display_name,avatar_url,is_verified,industry)",
        )
        .order("created_at", { ascending: false })
        .limit(limit);
      if (language && language !== "all") query = query.eq("language", language);
      return must(await query) as unknown as CommunityPost[];
    },
    () =>
      DEMO_POSTS.filter((post) => !language || language === "all" || post.language === language).slice(
        0,
        limit,
      ),
  );
}

export async function getFollowingPosts(userId: string, limit = 20): Promise<CommunityPost[]> {
  return read(
    async () => {
      const supabase = await createClient();
      const follows = must(
        await supabase.from("app_follows").select("following_profile_id").eq("follower_id", userId),
      );
      const ids = (follows ?? []).map((f) => f.following_profile_id as string);
      if (!ids.length) return [];
      const data = must(
        await supabase
          .from("app_posts")
          .select(
            "*,author:app_profiles!app_posts_author_id_fkey(username,display_name,avatar_url,is_verified,industry)",
          )
          .in("author_id", ids)
          .order("created_at", { ascending: false })
          .limit(limit),
      );
      return data as unknown as CommunityPost[];
    },
    () => DEMO_POSTS.slice(0, Math.min(limit, 6)),
  );
}

export async function getGroups(language?: string, search?: string): Promise<Group[]> {
  return read(
    async () => {
      const supabase = await createClient();
      let query = supabase
        .from("app_groups")
        .select("*")
        .order("members_count", { ascending: false })
        .limit(30);
      if (language && language !== "all") query = query.eq("language", language);
      if (search) query = query.ilike("name", `%${search}%`);
      return must(await query) as Group[];
    },
    () =>
      DEMO_GROUPS.filter(
        (group) =>
          (!language || language === "all" || group.language === language) &&
          (!search || group.name.includes(search)),
      ),
  );
}

export async function getReels(limit = 10): Promise<ContentItem[]> {
  return getContent({ kind: "reel", limit, orderBy: "published_at" });
}

export async function getNextReelAt(): Promise<string | null> {
  return read(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase.rpc("app_next_reel_at");
      if (error) throw error;
      return typeof data === "string" ? data : null;
    },
    () => null,
  );
}

export async function getMyGroups(userId: string): Promise<Group[]> {
  return read(
    async () => {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("app_group_members")
        .select("group:app_groups(*)")
        .eq("user_id", userId);
      if (error) throw error;
      const rows = (data ?? []) as unknown as { group: Group | null }[];
      return rows.map((row) => row.group).filter((group): group is Group => Boolean(group));
    },
    () => [],
  );
}

export async function getGroupById(id: string): Promise<Group | null> {
  return read(
    async () => {
      const supabase = await createClient();
      const data = must(await supabase.from("app_groups").select("*").eq("id", id).maybeSingle());
      return (data as unknown as Group) ?? null;
    },
    () => DEMO_GROUPS.find((group) => group.id === id) ?? null,
  );
}

export async function getProfiles(limit = 12): Promise<Profile[]> {
  return read(
    async () => {
      const supabase = await createClient();
      const data = must(
        await supabase
          .from("app_profiles")
          .select("*")
          .order("followers_count", { ascending: false })
          .limit(limit),
      );
      return data as Profile[];
    },
    () => DEMO_PROFILES.slice(0, limit),
  );
}

export async function getTopContributors(limit = 6): Promise<Profile[]> {
  return getProfiles(limit);
}

export async function getProfileByUsername(username: string): Promise<Profile | null> {
  return read(
    async () => {
      const supabase = await createClient();
      const data = must(
        await supabase.from("app_profiles").select("*").eq("username", username).maybeSingle(),
      );
      return (data as unknown as Profile) ?? null;
    },
    () => DEMO_PROFILES.find((profile) => profile.username === username) ?? null,
  );
}

export async function getNotifications(userId: string): Promise<NotificationItem[]> {
  return read(
    async () => {
      const supabase = await createClient();
      return must(
        await supabase
          .from("app_notifications")
          .select("*")
          .eq("user_id", userId)
          .order("created_at", { ascending: false })
          .limit(20),
      ) as NotificationItem[];
    },
    () => [
      {
        id: "demo-notif-1",
        title: "مرحبًا بك في نِكس",
        body: "أكمل ملفك الشخصي وانشر أول عمل لك.",
        icon: "sparkles",
        is_read: false,
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-notif-2",
        title: "3 فعاليات هذا الأسبوع",
        body: "معرض الحارات الخمس، ورشة كتابة الشرير، وليلة الفيلم القصير.",
        icon: "calendar-clock",
        is_read: false,
        created_at: new Date(Date.now() - 7200000).toISOString(),
      },
    ],
  );
}

const DEMO_CONVERSATION: Conversation = {
  id: "demo-conversation",
  title: "فريق نِكس",
  kind: "support",
  group_id: null,
  last_message: "أهلاً بك في نِكس! هنا تجد آخر التحديثات.",
  last_message_at: new Date().toISOString(),
};

export async function getConversations(userId: string): Promise<Conversation[]> {
  return read(
    async () => {
      const supabase = await createClient();
      const memberships = must(
        await supabase.from("app_conversation_members").select("conversation_id").eq("user_id", userId),
      );
      const ids = (memberships ?? []).map((m) => m.conversation_id as string);
      if (!ids.length) return [];
      return must(
        await supabase
          .from("app_conversations")
          .select("*")
          .in("id", ids)
          .order("last_message_at", { ascending: false }),
      ) as Conversation[];
    },
    () => [DEMO_CONVERSATION],
  );
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  return read(
    async () => {
      const supabase = await createClient();
      return must(
        await supabase
          .from("app_messages")
          .select(
            "*,sender_profile:app_profiles!app_messages_sender_profile_id_fkey(display_name,avatar_url,username)",
          )
          .eq("conversation_id", conversationId)
          .order("created_at", { ascending: true })
          .limit(100),
      ) as unknown as Message[];
    },
    () => DEMO_MESSAGES as Message[],
  );
}

export async function getConversation(id: string): Promise<Conversation | null> {
  return read(
    async () => {
      const supabase = await createClient();
      const data = must(await supabase.from("app_conversations").select("*").eq("id", id).maybeSingle());
      return (data as unknown as Conversation) ?? null;
    },
    () => (id === DEMO_CONVERSATION.id ? DEMO_CONVERSATION : null),
  );
}

export async function getSavedItems(userId: string, contentType?: string): Promise<ContentItem[]> {
  return read(
    async () => {
      const supabase = await createClient();
      let query = supabase
        .from("app_bookmarks")
        .select("content_id,content_type")
        .eq("user_id", userId);
      if (contentType) query = query.eq("content_type", contentType);
      const data = must(await query);
      const ids = (data ?? []).filter((b) => b.content_type !== "post").map((b) => b.content_id as string);
      if (!ids.length) return [];
      return must(
        await supabase.from("app_content").select(CONTENT_FIELDS).in("id", ids),
      ) as ContentItem[];
    },
    () => [],
  );
}

export async function getSavedPosts(userId: string): Promise<CommunityPost[]> {
  return read(
    async () => {
      const supabase = await createClient();
      const bookmarks = must(
        await supabase
          .from("app_bookmarks")
          .select("content_id")
          .eq("user_id", userId)
          .eq("content_type", "post"),
      );
      const ids = (bookmarks ?? []).map((b) => b.content_id as string);
      if (!ids.length) return [];
      return must(
        await supabase
          .from("app_posts")
          .select(
            "*,author:app_profiles!app_posts_author_id_fkey(username,display_name,avatar_url,is_verified,industry)",
          )
          .in("id", ids),
      ) as unknown as CommunityPost[];
    },
    () => [],
  );
}

export async function getLikedIds(userId: string): Promise<Set<string>> {
  return read(
    async () => {
      const supabase = await createClient();
      const data = must(await supabase.from("app_likes").select("content_id").eq("user_id", userId));
      return new Set((data ?? []).map((r) => r.content_id as string));
    },
    () => new Set<string>(),
  );
}

export async function getBookmarkedIds(userId: string): Promise<Set<string>> {
  return read(
    async () => {
      const supabase = await createClient();
      const data = must(await supabase.from("app_bookmarks").select("content_id").eq("user_id", userId));
      return new Set((data ?? []).map((r) => r.content_id as string));
    },
    () => new Set<string>(),
  );
}

export async function searchAll(term: string) {
  const q = term.trim();
  if (!q) return { content: [] as ContentItem[], people: [] as Profile[], groups: [] as Group[] };

  return read(
    async () => {
      const supabase = await createClient();
      const [content, people, groups] = await Promise.all([
        supabase.from("app_content").select(CONTENT_FIELDS).ilike("title", `%${q}%`).limit(20),
        supabase.from("app_profiles").select("*").ilike("display_name", `%${q}%`).limit(10),
        supabase.from("app_groups").select("*").ilike("name", `%${q}%`).limit(10),
      ]);
      return {
        content: (content.data ?? []) as ContentItem[],
        people: (people.data ?? []) as Profile[],
        groups: (groups.data ?? []) as Group[],
      };
    },
    () => ({
      content: DEMO_CONTENT.filter((item) => item.title.includes(q)).slice(0, 20),
      people: DEMO_PROFILES.filter(
        (profile) => profile.display_name.includes(q) || (profile.industry ?? "").includes(q),
      ).slice(0, 10),
      groups: DEMO_GROUPS.filter((group) => group.name.includes(q) || (group.category ?? "").includes(q)),
    }),
  );
}
