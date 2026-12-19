"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = (localStorage.getItem("nk-theme") as "dark" | "light" | null) ?? "dark";
    setTheme(stored);
    document.documentElement.dataset.theme = stored;
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    localStorage.setItem("nk-theme", next);
    document.documentElement.dataset.theme = next;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="تبديل الوضع الليلي"
      className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow-glow transition active:scale-95"
      style={{
        background:
          "radial-gradient(120% 120% at 30% 20%, #63d4ff 0%, #2f9fe0 45%, #1c6fb5 100%)",
      }}
    >
      {theme === "dark" ? (
        <Moon className="h-[18px] w-[18px] fill-white/20" strokeWidth={1.9} />
      ) : (
        <Sun className="h-[18px] w-[18px]" strokeWidth={1.9} />
      )}
    </button>
  );
}
