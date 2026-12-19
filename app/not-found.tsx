import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80dvh] flex-col items-center justify-center gap-4 px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-card text-accent">
        <Compass className="h-7 w-7" />
      </span>
      <h1 className="text-[20px] font-extrabold">الصفحة غير موجودة</h1>
      <p className="text-[12.5px] leading-6 text-mute">
        ربما تم نقل العمل أو حذفه. جرّب العودة إلى الرئيسية واستكشاف المجتمع.
      </p>
      <Link href="/" className="btn btn-primary mt-2 px-6">
        العودة للرئيسية
      </Link>
    </div>
  );
}
