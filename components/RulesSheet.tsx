"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Sheet } from "@/components/Sheet";

export function RulesSheet({
  variant = "chat",
  className,
}: {
  variant?: "chat" | "community";
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="الشروط والقوانين"
        className={
          className ?? "flex h-10 w-10 items-center justify-center rounded-full text-mint"
        }
      >
        <ShieldCheck className="h-6 w-6" strokeWidth={1.8} />
      </button>

      <Sheet open={open} onClose={() => setOpen(false)} hideClose>
        <div className="max-h-[74vh] overflow-y-auto no-scrollbar">
          <div className="mb-5 flex flex-col items-center gap-3 text-center">
            <div className="text-[44px] leading-none text-mint">⬟</div>
            <h3 className="text-[21px] font-extrabold">
              شروط وقوانين {variant === "chat" ? "المحادثات" : "المجتمع"}
            </h3>
          </div>

          <div className="space-y-4 text-[13.5px] leading-7 text-mute">
            <h4 className="text-[16px] font-extrabold text-accent">1. شروط الاستخدام</h4>
            <ul className="space-y-3">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mute" />
                <span>التفاعل باحترام مع الآخرين والحفاظ على جو إيجابي.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mute" />
                <span>
                  يُمنع استخدام النقاشات ذات الطابع السياسي أو الديني أو الطائفي أو العرقي إذا كان
                  شأنها إثارة النزاعات أو التفرقة أو الإخلال بالسلم المجتمعي.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mute" />
                <span>
                  يُسمح بالحوار بين أصحاب الخلفيات الفكرية المتقاربة ما دام يتم في إطار الاحترام
                  والتفاهم المتبادل، بعيدًا عن التحزّب أو الاستفزاز أو الإساءة.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mute" />
                <span>
                  تُتخذ الإجراءات المناسبة تجاه أي مخالفة تسبب توترًا أو إساءة أو انقسامًا بين
                  المستخدمين، والتي قد تصل إلى الحظر النهائي بدون سابق إنذار.
                </span>
              </li>
            </ul>

            <h4 className="pt-2 text-[16px] font-extrabold text-accent">2. المحتوى</h4>
            <ul className="space-y-3">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mute" />
                <span>انشر أعمالك فقط، وأشر إلى المصدر عند الاقتباس.</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mute" />
                <span>يُمنع نشر محتوى مخالف أو مسيء أو يتضمن انتهاكًا لحقوق الآخرين.</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 flex gap-3">
            <a href="/support" className="btn btn-primary flex-1">
              الدعم والمساعدة
            </a>
            <button type="button" onClick={() => setOpen(false)} className="btn flex-1 border border-line bg-rose-600/90 text-white">
              إغلاق
            </button>
          </div>
        </div>
      </Sheet>
    </>
  );
}
