import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";

const termSchema = z.object({
  termKey: z.string().min(1),
  learned: z.boolean(),
});

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "認証が必要です。" }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const parsed = termSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "不正なリクエストです。" }, { status: 400 });
  }

  if (session.role === "ADMIN" || !session.studentId) {
    return NextResponse.json({ saved: false, preview: true });
  }

  const { termKey, learned } = parsed.data;
  if (learned) {
    await prisma.learnedTerm.upsert({
      where: {
        studentId_termKey: { studentId: session.studentId, termKey },
      },
      create: { studentId: session.studentId, termKey },
      update: {},
    });
  } else {
    await prisma.learnedTerm.deleteMany({
      where: { studentId: session.studentId, termKey },
    });
  }

  return NextResponse.json({ saved: true });
}
