import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { buildStudentSummary } from "@/lib/metrics";

const updateStudentSchema = z.object({
  displayName: z.string().trim().min(1).max(50).optional(),
  unit: z.string().trim().min(1).max(50).optional(),
  targetExam: z.string().trim().min(1).max(50).optional(),
  isActive: z.boolean().optional(),
  newPassword: z.string().min(4, "パスワードは4文字以上にしてください。").max(64).optional(),
  cheerMessageJa: z.string().trim().max(300).nullable().optional(),
  cheerMessageId: z.string().trim().max(300).nullable().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "管理者権限が必要です。" }, { status: 403 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const parsed = updateStudentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "入力内容を確認してください。" },
      { status: 400 }
    );
  }

  const {
    displayName,
    unit,
    targetExam,
    isActive,
    newPassword,
    cheerMessageJa,
    cheerMessageId,
  } = parsed.data;

  const updateData: Record<string, unknown> = {};
  if (displayName !== undefined) updateData.displayName = displayName;
  if (unit !== undefined) updateData.unit = unit;
  if (targetExam !== undefined) updateData.targetExam = targetExam;
  if (isActive !== undefined) updateData.isActive = isActive;
  if (newPassword !== undefined) updateData.passwordHash = hashPassword(newPassword);
  if (cheerMessageJa !== undefined) {
    updateData.cheerMessageJa = cheerMessageJa;
    updateData.cheerMessageId = cheerMessageId ?? null;
    updateData.cheerFrom = cheerMessageJa ? session.displayName : null;
    updateData.cheerUpdatedAt = cheerMessageJa ? new Date() : null;
  }

  const updated = await prisma.student.update({
    where: { id },
    data: updateData,
    include: {
      attempts: { select: { studyDate: true, isCorrect: true } },
      progresses: {
        select: {
          questionKey: true,
          mode: true,
          category: true,
          isCorrect: true,
          wrongCount: true,
        },
      },
      learnedTerms: { select: { termKey: true } },
    },
  });

  return NextResponse.json({
    student: buildStudentSummary(updated),
    resetPassword: newPassword ?? null,
  });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "管理者権限が必要です。" }, { status: 403 });
  }

  const { id } = await context.params;
  await prisma.student.delete({ where: { id } });
  return NextResponse.json({ deleted: true });
}
