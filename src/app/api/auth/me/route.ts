import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/session";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "未ログイン" }, { status: 401 });
  }
  return NextResponse.json({
    role: session.role,
    loginId: session.loginId,
    displayName: session.displayName,
    studentId: session.studentId ?? null,
  });
}
