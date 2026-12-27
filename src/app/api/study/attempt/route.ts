import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { getJstDateString } from "@/lib/metrics";

const attemptSchema = z.object({
  questionKey: z.string().min(1),
  mode: z.enum(["PAST", "OX"]),
  category: z.string().min(1),
  isCorrect: z.boolean(),
});

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "認証が必要です。" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const parsed = attemptSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "入力形式が正しくありません。" }, { status: 400 });
  }

  // 管理者プレビュー時はDB保存せず成功を返す
  if (session.role === "ADMIN" || !session.studentId) {
    return NextResponse.json({ saved: false, preview: true });
  }

  const { questionKey, mode, category, isCorrect } = parsed.data;
  const studyDate = getJstDateString();

  await prisma.$transaction([
    prisma.studyAttempt.create({
      data: {
        studentId: session.studentId,
        questionKey,
        mode,
        category,
        isCorrect,
        studyDate,
      },
    }),
    prisma.questionProgress.upsert({
      where: {
        studentId_questionKey: {
          studentId: session.studentId,
          questionKey,
        },
      },
      create: {
        studentId: session.studentId,
        questionKey,
        mode,
        category,
        isCorrect,
        attemptCount: 1,
        wrongCount: isCorrect ? 0 : 1,
        lastAnsweredAt: new Date(),
      },
      update: {
        isCorrect,
        category,
        attemptCount: { increment: 1 },
        wrongCount: isCorrect ? undefined : { increment: 1 },
        lastAnsweredAt: new Date(),
      },
    }),
  ]);

  return NextResponse.json({ saved: true, studyDate });
}
