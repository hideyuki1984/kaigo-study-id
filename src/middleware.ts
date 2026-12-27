import { NextResponse, type NextRequest } from "next/server";
import {
  isAdminAuthConfigured,
  SESSION_COOKIE_NAME,
  verifySessionToken,
} from "@/lib/auth";

const PUBLIC_PATHS = ["/login", "/api/auth/login", "/api/auth/logout"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon.ico") ||
    pathname === "/manifest.json" ||
    pathname.match(/\.(?:svg|png|jpg|jpeg|gif|webp|ico)$/)
  ) {
    return NextResponse.next();
  }

  const isProduction = process.env.NODE_ENV === "production";
  const authConfigured = isAdminAuthConfigured();

  // ローカル開発時で環境変数未設定でもクラッシュしないようログイン画面へ誘導
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = authConfigured ? await verifySessionToken(token) : null;

  const isPublic = PUBLIC_PATHS.some((p) => pathname.startsWith(p));

  if (isPublic) {
    if (pathname === "/login" && session) {
      const dest = session.role === "ADMIN" ? "/admin" : "/";
      return NextResponse.redirect(new URL(dest, request.url));
    }
    return NextResponse.next();
  }

  if (!session) {
    if (!isProduction && !authConfigured) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "認証が必要です。再度ログインしてください。" },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/login", request.url);
    if (pathname !== "/") {
      loginUrl.searchParams.set("next", pathname + request.nextUrl.search);
    }
    return NextResponse.redirect(loginUrl);
  }

  // 受講生が管理者ルートへアクセスした場合はブロック
  if (
    (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) &&
    session.role !== "ADMIN"
  ) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "管理者権限が必要です。" },
        { status: 403 }
      );
    }
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
