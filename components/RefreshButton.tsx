"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

export function RefreshButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      onClick={() => startTransition(() => router.refresh())}
      aria-label="تحديث"
      className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-ink/80 transition active:scale-95"
    >
      <RefreshCw className={`h-[18px] w-[18px] ${pending ? "animate-spin" : ""}`} strokeWidth={1.9} />
    </button>
  );
}
