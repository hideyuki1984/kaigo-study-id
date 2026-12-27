"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  AlertCircle,
  BookOpenCheck,
  CheckCircle2,
  Lock,
  LogIn,
} from "lucide-react";
import {
  applyInviteToken,
  authenticateLocal,
  DEFAULT_ADMIN_ID,
  DEFAULT_ADMIN_PASSWORD,
  loadSession,
} from "@/lib/local-store";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [inviteNotice, setInviteNotice] = useState<string | null>(null);

  useEffect(() => {
    const inviteToken = searchParams.get("invite");
    if (inviteToken) {
      const applied = applyInviteToken(inviteToken);
      if (applied) {
        setLoginId(applied.loginId);
        setInviteNotice(
          `${applied.displayName} さんのアカウントをこの端末に登録しました！管理者から伝えられたパスワードを入力してログインしてください。`
        );
      }
      return;
    }

    const existing = loadSession();
    if (existing) {
      router.replace(existing.role === "ADMIN" ? "/admin/" : "/");
    }
  }, [searchParams, router]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage(null);
    const result = authenticateLocal(loginId, password);
    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }
    router.push(result.session.role === "ADMIN" ? "/admin/" : "/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-gradient-to-b from-teal-50/70 to-[#f6f9f8]">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-sm">
            <BookOpenCheck className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Kaigo Study ID
          </h1>
          <p className="text-sm text-slate-600">
            介護福祉士 受験対策アプリ / Aplikasi Belajar Ujian Kaigo
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-5">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">
              ログイン / Masuk
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              受講生・管理者どちらも同じ画面からログインできます。
            </p>
          </div>

          {inviteNotice && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{inviteNotice}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-600" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="login-id"
                className="block text-xs font-bold text-slate-700"
              >
                ログインID（ID Masuk）
              </label>
              <input
                id="login-id"
                type="text"
                autoComplete="username"
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="例：sari01 / admin"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="login-password"
                className="block text-xs font-bold text-slate-700"
              >
                パスワード（Kata Sandi）
              </label>
              <input
                id="login-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="パスワードを入力"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 focus:border-teal-600 focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-teal-700 py-3.5 px-4 text-sm font-bold text-white shadow-sm hover:bg-teal-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              ログインする / Masuk
            </button>
          </form>

          <div className="rounded-2xl bg-slate-50 border border-slate-200/70 p-3.5 space-y-1.5 text-xs text-slate-600">
            <p className="font-bold text-slate-800 flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-teal-700" />
              初回ログイン情報（管理画面で変更できます）
            </p>
            <p>
              管理者：ID <code className="font-mono font-bold text-slate-900">{DEFAULT_ADMIN_ID}</code> ／ PW{" "}
              <code className="font-mono font-bold text-slate-900">{DEFAULT_ADMIN_PASSWORD}</code>
            </p>
            <p>
              体験用受講生：ID <code className="font-mono font-bold text-slate-900">sari01</code> ／ PW{" "}
              <code className="font-mono font-bold text-slate-900">sari1234</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
          読み込み中...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
