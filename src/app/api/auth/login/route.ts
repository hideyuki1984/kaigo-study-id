import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createSessionToken,
  getAdminDisplayName,
  isAdminAuthConfigured,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
  verifyAdminCredentials,
} from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";

const loginSchema = z.object({
  loginId: z.string().trim().min(1, "IDを入力してください / Masukkan ID."),
  password: z.string().min(1, "パスワードを入力してください / Masukkan Password."),
});

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          "環境変数 APP_LOGIN_PASSWORD が未設定です。Vercel の Environment Variables に care-app と同じ管理者ログイン情報を設定してください。",
      },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => ({}));
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "入力内容を確認してください。" },
      { status: 400 }
    );
  }

  const { loginId, password } = parsed.data;

  // 1. まず管理者アカウント（care-app と共通の環境変数）を照合
  if (verifyAdminCredentials(loginId, password)) {
    const token = await createSessionToken({
      role: "ADMIN",
      loginId,
      displayName: getAdminDisplayName(),
    });
    const response = NextResponse.json({
      success: true,
      role: "ADMIN",
      redirectTo: "/admin",
    });
    response.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return response;
  }

  // 2. 次にデータベースの受講生アカウントを照合
  try {
    const student = await prisma.student.findUnique({
      where: { loginId },
    });

    if (!student || !verifyPassword(password, student.passwordHash)) {
      return NextResponse.json(
        {
          error:
            "IDまたはパスワードが正しくありません。/ ID atau password salah.",
        },
        { status: 401 }
      );
    }

    if (!student.isActive) {
      return NextResponse.json(
        {
          error:
            "このアカウントは現在停止中です。管理者にお問い合わせください。/ Akun dinonaktifkan.",
        },
        { status: 403 }
      );
    }

    const token = await createSessionToken({
      role: "STUDENT",
      loginId: student.loginId,
      displayName: student.displayName,
      studentId: student.id,
    });

    const response = NextResponse.json({
      success: true,
      role: "STUDENT",
      redirectTo: "/",
    });
    response.cookies.set(SESSION_COOKIE_NAME, token, SESSION_COOKIE_OPTIONS);
    return response;
  } catch (err) {
    console.error("[login] DB lookup error:", err);
    return NextResponse.json(
      {
        error:
          "データベース接続エラーが発生しました。管理者の方は DATABASE_URL 設定を確認してください。",
      },
      { status: 500 }
    );
  }
}
