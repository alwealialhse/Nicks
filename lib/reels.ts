/** قواعد الريلز: مدة أقصاها ٣٠ ثانية، وفاصل ٥ دقائق بين كل ريل وآخر للمستخدم نفسه. */
export const REEL_MAX_SECONDS = 30;
export const REEL_COOLDOWN_MINUTES = 5;
export const REEL_COOLDOWN_MS = REEL_COOLDOWN_MINUTES * 60_000;

export function clampReelDuration(value: number): number {
  if (!Number.isFinite(value)) return REEL_MAX_SECONDS;
  return Math.min(REEL_MAX_SECONDS, Math.max(1, Math.round(value)));
}

/** يحوّل الثواني إلى نص بصيغة م:ث */
export function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

/** الوقت المتبقي قبل السماح بنشر ريل جديد (بالميلي ثانية). */
export function cooldownRemaining(nextAllowedAt: string | null | undefined): number {
  if (!nextAllowedAt) return 0;
  const target = new Date(nextAllowedAt).getTime();
  if (Number.isNaN(target)) return 0;
  return Math.max(0, target - Date.now());
}
