import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { getPartForCategory, type CategoryName } from "@/types/study";

const importItemSchema = z.object({
  examRound: z.number().int().min(1).max(99),
  examLabel: z.string().trim().min(1),
  number: z.number().int().min(1).max(200),
  category: z.string().trim().min(1),
  caseText: z.string().optional(),
  questionText: z.string().trim().min(1),
  choices: z.array(z.string().trim().min(1)).length(5),
  officialAnswers: z.array(z.number().int().min(1).max(5)).min(1),
  pointId: z.string().optional(),
});

const importPayloadSchema = z.object({
  questions: z.array(importItemSchema).min(1).max(200),
});

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "管理者権限が必要です。" }, { status: 403 });
  }

  const body = await request.json().catch(() => ({}));
  const parsed = importPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "JSON形式を確認してください（5択・officialAnswersは1〜5の配列）。" },
      { status: 400 }
    );
  }

  let imported = 0;
  for (const item of parsed.data.questions) {
    const questionKey = `custom-${item.examRound}-${item.number}`;
    const part = getPartForCategory(item.category as CategoryName) ?? "Aパート";
    await prisma.customQuestion.upsert({
      where: { questionKey },
      create: {
        questionKey,
        examRound: item.examRound,
        examLabel: item.examLabel,
        part,
        number: item.number,
        category: item.category,
        caseText: item.caseText ?? null,
        questionText: item.questionText,
        choicesJson: JSON.stringify(item.choices),
        answerIndicesJson: JSON.stringify(item.officialAnswers.map((a) => a - 1)),
        pointId: item.pointId ?? null,
      },
      update: {
        examLabel: item.examLabel,
        part,
        category: item.category,
        caseText: item.caseText ?? null,
        questionText: item.questionText,
        choicesJson: JSON.stringify(item.choices),
        answerIndicesJson: JSON.stringify(item.officialAnswers.map((a) => a - 1)),
        pointId: item.pointId ?? null,
      },
    });
    imported++;
  }

  return NextResponse.json({ imported });
}
