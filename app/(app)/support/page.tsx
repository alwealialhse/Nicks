import Link from "next/link";
import { ChevronRight, Mail, MessageCircle, ShieldQuestion } from "lucide-react";

const FAQ = [
  {
    q: "كيف أنشر عملي الأول؟",
    a: "سجّل الدخول، ثم من صفحة المجتمع اختر «ينشر الآن» واكتب وصف العمل مع رابط الصورة.",
  },
  {
    q: "كيف أحفظ الأعمال؟",
    a: "اضغط أيقونة الحفظ على أي عمل أو منشور، وستجده في «مكتبتي» داخل حسابك.",
  },
  {
    q: "كيف تصبح عضوًا مميزًا؟",
    a: "التفاعل المستمر ونشر أعمال أصلية يرفع ظهورك في «أعلى المساهمين».",
  },
  {
    q: "هل يمكنني تسجيل الدخول بحساب Google؟",
    a: "نعم، من صفحة الدخول اضغط «المتابعة باستخدام Google» وسيتم إنشاء ملفك تلقائيًا.",
  },
];

export default function SupportPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Link href="/me" className="text-mute" aria-label="رجوع">
          <ChevronRight className="h-5 w-5" />
        </Link>
        <h1 className="text-[19px] font-extrabold">الدعم والمساعدة</h1>
      </div>

      <div className="card flex items-center gap-3 p-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mint/15 text-mint">
          <MessageCircle className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <p className="text-[13px] font-bold">محادثة مع فريق نِكس</p>
          <p className="text-[11px] text-mute">متاحون للرد على استفساراتك</p>
        </div>
        <Link href="/chat" className="rounded-full bg-accent px-3.5 py-2 text-[11.5px] font-bold text-[#04121a]">
          ابدأ
        </Link>
      </div>

      <section className="space-y-2">
        <h2 className="section-title mb-3">الأسئلة الشائعة</h2>
        {FAQ.map((item) => (
          <details key={item.q} className="card px-4 py-3.5 [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer items-center justify-between gap-2 text-[13px] font-semibold">
              {item.q}
              <ShieldQuestion className="h-4 w-4 shrink-0 text-mute" />
            </summary>
            <p className="mt-2 text-[12px] leading-6 text-mute">{item.a}</p>
          </details>
        ))}
      </section>

      <a
        href="mailto:support@nicks.app"
        className="card flex items-center justify-between px-4 py-3.5"
      >
        <span className="flex items-center gap-2.5 text-[13px] font-semibold">
          <Mail className="h-4 w-4 text-accent" /> راسلنا بالبريد
        </span>
        <span className="text-[11.5px] text-mute" dir="ltr">
          support@nicks.app
        </span>
      </a>
    </div>
  );
}
