export function relativeTime(input: string | null | undefined): string {
  if (!input) return "";
  const date = new Date(input);
  const diff = Date.now() - date.getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 0) {
    const ahead = Math.abs(mins);
    if (ahead < 60) return `بعد ${ahead} دقيقة`;
    if (ahead < 60 * 24) return `بعد ${Math.round(ahead / 60)} ساعة`;
    return `بعد ${Math.round(ahead / 1440)} يوم`;
  }
  if (mins < 1) return "الآن";
  if (mins < 60) return `قبل ${mins} دقيقة`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `قبل ${hours} ساعة`;
  const days = Math.round(hours / 24);
  if (days < 30) return `قبل ${days} يوم`;
  const months = Math.round(days / 30);
  if (months < 12) return `قبل ${months} شهر`;
  return `قبل ${Math.round(months / 12)} سنة`;
}

export function compactNumber(value: number | null | undefined): string {
  const n = Number(value ?? 0);
  if (n < 1000) return String(n).replace(/\d/g, (d) => "0123456789"[Number(d)]);
  if (n < 1_000_000) {
    const v = n / 1000;
    return `${v.toFixed(v < 10 ? 1 : 0).replace(/\.0$/, "")}K`;
  }
  const v = n / 1_000_000;
  return `${v.toFixed(v < 10 ? 1 : 0).replace(/\.0$/, "")}M`;
}

export function arabicDate(input: string | null | undefined): string {
  if (!input) return "";
  const d = new Date(input);
  return new Intl.DateTimeFormat("ar", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function durationLabel(seconds: number | null | undefined): string {
  const s = Number(seconds ?? 0);
  if (!s) return "";
  const m = Math.floor(s / 60);
  const rest = s % 60;
  return `${m}:${String(rest).padStart(2, "0")}`;
}

export const STATUS_LABELS: Record<string, string> = {
  ongoing: "مستمر",
  upcoming: "قادم",
  completed: "مكتمل",
  published: "منشور",
};
