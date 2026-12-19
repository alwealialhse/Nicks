"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Mail, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.5 14.5 0 0 1 9.77 24c0-1.6.27-3.14.76-4.59l-7.98-6.19A23.94 23.94 0 0 0 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function LoginPanel({ next = "/" }: { next?: string }) {
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [isSignUp, setSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlError = searchParams.get("error");

  function googleSignIn() {
    setError(null);
    const supabase = createClient();
    supabase.auth
      .signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          queryParams: { prompt: "select_account" },
        },
      })
      .then(({ error: oauthError }) => {
        if (oauthError) setError(oauthError.message);
      });
  }

  function submit() {
    setError(null);
    setMessage(null);
    const supabase = createClient();
    startTransition(async () => {
      if (mode === "magic") {
        const { error: otpError } = await supabase.auth.signInWithOtp({
          email,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });
        if (otpError) setError(otpError.message);
        else setMessage("أرسلنا رابط دخول إلى بريدك. تفقّد الرسائل.");
        return;
      }

      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
          },
        });
        if (signUpError) setError(signUpError.message);
        else setMessage("تحقق من بريدك لتأكيد الحساب، ثم سجّل الدخول.");
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
      if (signInError) {
        setError(signInError.message);
        return;
      }
      router.push(next);
      router.refresh();
    });
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={googleSignIn}
        className="flex w-full items-center justify-center gap-3 rounded-2xl bg-white px-4 py-3.5 text-[14px] font-bold text-[#1a1a1a] shadow-lg transition active:scale-[.99]"
      >
        <GoogleLogo />
        المتابعة باستخدام Google
      </button>

      <div className="flex items-center gap-3 text-[11px] text-mute">
        <span className="h-px flex-1 bg-line" />
        أو بالبريد الإلكتروني
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="space-y-2.5">
        <input
          type="email"
          dir="ltr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@example.com"
          className="field text-left"
          autoComplete="email"
        />
        {mode === "password" ? (
          <input
            type="password"
            dir="ltr"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="field text-left"
            autoComplete={isSignUp ? "new-password" : "current-password"}
          />
        ) : null}
      </div>

      {error || urlError ? (
        <p className="rounded-2xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-[12px] text-rose-300">
          {error ?? urlError}
        </p>
      ) : null}
      {message ? (
        <p className="rounded-2xl border border-mint/30 bg-mint/10 px-3.5 py-2.5 text-[12px] text-mint">
          {message}
        </p>
      ) : null}

      <button
        type="button"
        onClick={submit}
        disabled={pending || !email || (mode === "password" && password.length < 6)}
        className="btn btn-primary w-full disabled:opacity-50"
      >
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
        {mode === "magic" ? "أرسل رابط الدخول" : isSignUp ? "إنشاء حساب" : "تسجيل الدخول"}
      </button>

      <div className="flex items-center justify-between text-[12px] text-mute">
        <button
          type="button"
          onClick={() => {
            setMode(mode === "magic" ? "password" : "magic");
            setError(null);
            setMessage(null);
          }}
          className="underline decoration-dotted"
        >
          {mode === "magic" ? "استخدام كلمة المرور" : "الدخول برابط سريع"}
        </button>
        {mode === "password" ? (
          <button
            type="button"
            onClick={() => {
              setSignUp((v) => !v);
              setError(null);
            }}
            className="font-semibold text-accent"
          >
            {isSignUp ? "لدي حساب بالفعل" : "إنشاء حساب جديد"}
          </button>
        ) : null}
      </div>

      <p className="flex items-center justify-center gap-1.5 pt-1 text-[10.5px] text-mute">
        <ShieldCheck className="h-3.5 w-3.5" />
        بياناتك محفوظة في Supabase وتُستخدم فقط لتسجيل الدخول
      </p>
    </div>
  );
}
