import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

function publicKey() {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    ""
  );
}

export const isSupabaseConfigured = () =>
  Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && publicKey());

const fetchWithTimeout: typeof fetch = (input, init) =>
  fetch(input, { ...init, signal: AbortSignal.timeout(2500) });

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    publicKey(),
    {
      global: { fetch: fetchWithTimeout },
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options);
            });
          } catch {
            // يُستدعى من Server Component — تحديث الجلسة يتم عبر middleware
          }
        },
      },
    },
  );
}

/** يعيد بيانات المستخدم الحالي وملفه الشخصي (أو null للزائر) */
export async function getCurrentUser() {
  if (!isSupabaseConfigured()) return { user: null, profile: null } as const;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { user: null, profile: null } as const;

  const { data: profile } = await supabase
    .from("app_profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  return { user, profile } as const;
}
