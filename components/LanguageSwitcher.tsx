"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Globe, Users } from "lucide-react";
import { Sheet } from "@/components/Sheet";

const LANGUAGES = [
  { slug: "en", label: "English" },
  { slug: "ar", label: "العربية" },
  { slug: "es", label: "Español" },
  { slug: "fr", label: "Français" },
  { slug: "ja", label: "日本語" },
  { slug: "tr", label: "Türkçe" },
];

export function LanguageSwitcher({ current }: { current: string }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(current);
  const router = useRouter();

  function choose(slug: string) {
    setSelected(slug);
    document.cookie = `nk_lang=${slug}; path=/; max-age=31536000`;
    setOpen(false);
    router.refresh();
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 items-center gap-1.5 rounded-full border border-line bg-card/70 px-3 text-mute"
        aria-label="لغة المجتمع"
      >
        <Globe className="h-4 w-4" strokeWidth={1.8} />
        <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.2} />
      </button>

      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title="لغة المجتمع"
        subtitle="اختر لغة المجتمع المفضلة لديك."
      >
        <div className="space-y-1">
          {LANGUAGES.map((lang) => {
            const active = selected === lang.slug;
            return (
              <button
                key={lang.slug}
                type="button"
                onClick={() => choose(lang.slug)}
                className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition ${
                  active ? "border-accent/50 bg-accent/10" : "border-transparent hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Globe className={`h-4 w-4 ${active ? "text-accent" : "text-mute"}`} />
                  <Users className="h-4 w-4 text-mute" />
                </span>
                <span className="flex items-center gap-2.5">
                  <span className={`text-[14px] font-semibold ${active ? "text-ink" : "text-mute"}`}>
                    {lang.label}
                  </span>
                  {active ? (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-[#04121a]">
                      <Check className="h-4 w-4" strokeWidth={3} />
                    </span>
                  ) : (
                    <span className="h-6 w-6" />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </Sheet>
    </>
  );
}
