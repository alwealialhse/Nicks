import Link from "next/link";

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span
        className="relative flex h-9 w-9 items-center justify-center rounded-2xl text-[15px] font-black text-[#04121a]"
        style={{ background: "linear-gradient(140deg,#63d4ff,#2f9fe0 60%,#35d6a4)" }}
      >
        ن
      </span>
      {compact ? null : (
        <span className="text-[15px] font-extrabold tracking-tight">
          نِكس<span className="text-accent">.</span>
        </span>
      )}
    </Link>
  );
}
