import { NextResponse } from "next/server";
import { z } from "zod";
import { getServerSession } from "@/lib/session";
import { getExpectedAdminLoginId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { buildStudentSummary } from "@/lib/metrics";

const createStudentSchema = z.object({
  loginId: z
    .string()
    .trim()
    .min(3, "ログインIDは3文字以上で入力してください。")
    .max(40, "ログインIDは40文字以内にしてください。")
    .regex(/^[a-zA-Z0-9._-]+$/, "ログインIDは半角英数字と . _ - のみ使用できます。"),
  password: z
    .string()
    .min(4, "パスワードは4文字以上で入力してください。")
    .max(64, "パスワードは64文字以内にしてください。"),
  displayName: z.string().trim().min(1, "氏名を入力してください。").max(50),
  unit: z.string().trim().min(1, "配属先を入力してください。").max(50),
  targetExam: z.string().trim().max(50).optional().default("第39回受験予定"),
});

export async function GET() {
  const session = await getServerSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "管理者権限が必要です。" }, { status: 403 });
  }

  const students = await prisma.student.findMany({
    orderBy: [{ isActive: "desc" }, { createdAt: "desc" }],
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

  const summaries = students.map(buildStudentSummary);
  const customCount = await prisma.customQuestion.count();

  return NextResponse.json({
    adminName: session.displayName,
    students: summaries,
    customQuestionCount: customCount,
  });
}

export async function POST(request: Request) {
  const session = await getServerSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "管理者権限が必要です。" }, { status: 403 });
  }

  const body = await request.json().catch(() => ({}));
  const parsed = createStudentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "入力内容を確認してください。" },
      { status: 400 }
    );
  }

  const { loginId, password, displayName, unit, targetExam } = parsed.data;

  // 管理者IDと重複しないようにガード
  if (loginId === getExpectedAdminLoginId()) {
    return NextResponse.json(
      { error: "管理者アカウントと同じIDは使用できません。別のIDにしてください。" },
      { status: 409 }
    );
  }

  const existing = await prisma.student.findUnique({ where: { loginId } });
  if (existing) {
    return NextResponse.json(
      { error: `ログインID「${loginId}」はすでに登録されています。` },
      { status: 409 }
    );
  }

  const created = await prisma.student.create({
    data: {
      loginId,
      passwordHash: hashPassword(password),
      displayName,
      unit,
      targetExam,
      isActive: true,
    },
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

  return NextResponse.json(
    {
      student: buildStudentSummary(created),
      issuedCredentials: { loginId, password },
    },
    { status: 201 }
  );
}
