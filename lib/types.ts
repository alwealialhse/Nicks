export type Profile = {
  id: string;
  user_id: string | null;
  username: string;
  display_name: string;
  bio: string | null;
  avatar_url: string | null;
  cover_url: string | null;
  industry: string | null;
  city: string | null;
  is_verified: boolean;
  followers_count: number;
  following_count: number;
  likes_count: number;
  posts_count: number;
  created_at: string;
};

export type ContentKind =
  | "work"
  | "wish"
  | "article"
  | "event"
  | "promotion"
  | "character"
  | "quote"
  | "video"
  | "manga"
  | "clip"
  | "news"
  | "company"
  | "reel"
  | "team";

export type ContentItem = {
  id: string;
  slug: string | null;
  kind: ContentKind;
  title: string;
  subtitle: string | null;
  excerpt: string | null;
  body: string | null;
  cover_url: string | null;
  media_url: string | null;
  category: string | null;
  status: string | null;
  author_id: string | null;
  author_name: string | null;
  company: string | null;
  city: string | null;
  location: string | null;
  starts_at: string | null;
  ends_at: string | null;
  likes_count: number;
  views_count: number;
  comments_count: number;
  duration_seconds: number | null;
  rating: number | null;
  episodes: number | null;
  release_year: number | null;
  media_format: string | null;
  is_featured: boolean;
  published_at: string;
  author?: Pick<Profile, "username" | "avatar_url" | "display_name" | "is_verified"> | null;
};

export type CommunityPost = {
  id: string;
  author_id: string;
  body: string;
  media_url: string | null;
  media_kind: string | null;
  language: string;
  likes_count: number;
  comments_count: number;
  created_at: string;
  author?: Pick<Profile, "username" | "display_name" | "avatar_url" | "is_verified" | "industry"> | null;
};

export type Group = {
  id: string;
  name: string;
  description: string | null;
  cover_url: string | null;
  category: string | null;
  language: string;
  privacy: string;
  members_count: number;
  owner_id: string | null;
  reactions: string | null;
  room_cover_url: string | null;
  created_at: string;
};

export type Conversation = {
  id: string;
  title: string | null;
  kind: string;
  group_id: string | null;
  last_message: string | null;
  last_message_at: string;
  unread_count?: number;
};

export type Message = {
  id: string;
  conversation_id: string;
  sender_id: string | null;
  sender_profile_id: string | null;
  body: string;
  created_at: string;
  sender_profile?: Pick<Profile, "display_name" | "avatar_url" | "username"> | null;
};

export type NotificationItem = {
  id: string;
  title: string;
  body: string | null;
  icon: string | null;
  is_read: boolean;
  created_at: string;
};
