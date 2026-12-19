import Link from "next/link";
import { Suspense } from "react";
import { ChevronRight } from "lucide-react";
import { LoginPanel } from "@/components/LoginPanel";
import { BrandMark } from "@/components/BrandMark";
import { getCurrentUser } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next = "/" } = await searchParams;
  const { user } = await getCurrentUser();
  if (user) redirect(next);

  return (
    <div className="min-h-[100dvh] px-5 pb-10 pt-4">
      <div className="mb-8 flex items-center justify-between">
        <Link href="/" className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-mute" aria-label="رجوع">
          <ChevronRight className="h-5 w-5" />
        </Link>
        <BrandMark />
      </div>

      <div className="mb-7 space-y-2">
        <h1 className="text-[26px] font-extrabold leading-10">مرحبًا بك في نِكس</h1>
        <p className="text-[13px] leading-7 text-mute">
          مجتمع الفنانين والكتّاب وصنّاع المحتوى. سجّل الدخول لتتابع المبدعين، تنشر أعمالك، وتحفظ ما تحب.
        </p>
      </div>

      <Suspense fallback={<div className="h-40 animate-pulse rounded-3xl bg-card" />}>
        <LoginPanel next={next} />
      </Suspense>

      <p className="mt-8 text-center text-[10.5px] leading-6 text-mute">
        بالمتابعة أنت توافق على شروط الاستخدام وسياسة الخصوصية.
        <br />
        الدخول الآمن عبر Supabase Auth.
      </p>
    </div>
  );
}
