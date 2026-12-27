import { NextResponse } from "next/server";
import { getServerSession } from "@/lib/session";
import { prisma } from "@/lib/prisma";
import { buildStudentSummary, getLast7JstDates } from "@/lib/metrics";
import type { CategoryName, ExamPart, PastQuestion } from "@/types/study";

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: "認証が必要です。" }, { status: 401 });
  }

  // カスタム追加過去問をDBから読み込み
  const rawCustom = await prisma.customQuestion.findMany({
    orderBy: { createdAt: "desc" },
  });

  const customQuestions: PastQuestion[] = rawCustom.map((q) => {
    let choices: [string, string, string, string, string] = ["", "", "", "", ""];
    let answerIndices: number[] = [0];
    try {
      const parsedChoices = JSON.parse(q.choicesJson);
      if (Array.isArray(parsedChoices) && parsedChoices.length === 5) {
        choices = parsedChoices as [string, string, string, string, string];
      }
      const parsedAns = JSON.parse(q.answerIndicesJson);
      if (Array.isArray(parsedAns) && parsedAns.length > 0) {
        answerIndices = parsedAns;
      }
    } catch {}

    return {
      id: q.questionKey,
      examRound: q.examRound,
      examLabel: q.examLabel,
      part: q.part as ExamPart,
      number: q.number,
      category: q.category as CategoryName,
      caseText: q.caseText ?? undefined,
      questionText: q.questionText,
      choices,
      answerIndices,
      pointId: q.pointId ?? undefined,
      isCustom: true,
    };
  });

  // 管理者がプレビュー表示している場合は空の進捗を返す
  if (session.role === "ADMIN" || !session.studentId) {
    return NextResponse.json({
      role: session.role,
      displayName: session.displayName,
      loginId: session.loginId,
      summary: {
        id: "admin-preview",
        loginId: session.loginId,
        displayName: `${session.displayName}（プレビュー）`,
        unit: "管理者モード",
        targetExam: "確認用",
        isActive: true,
        cheerMessageJa: null,
        cheerMessageId: null,
        cheerFrom: null,
        cheerUpdatedAt: null,
        streakDays: 0,
        lastStudyDate: null,
        activeDays7: 0,
        weeklyQuestions: 0,
        todayCount: 0,
        dailyCounts: getLast7JstDates().map((d) => ({ ...d, count: 0 })),
        totalAttempts: 0,
        totalCorrect: 0,
        accuracy: 0,
        pastSolved: 0,
        pastCorrect: 0,
        oxSolved: 0,
        oxCorrect: 0,
        wrongCount: 0,
        learnedTermsCount: 0,
        weakestCategory: "なし",
        categoryStats: [],
        effortRank: { grade: "B", label: "プレビュー", detail: "管理者プレビュー表示中" },
        daysSinceLastStudy: null,
      },
      correctKeys: [],
      wrongKeys: [],
      learnedTermKeys: [],
      customQuestions,
    });
  }

  const student = await prisma.student.findUnique({
    where: { id: session.studentId },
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

  if (!student) {
    return NextResponse.json({ error: "アカウントが見つかりません。" }, { status: 404 });
  }

  const summary = buildStudentSummary(student);
  const correctKeys = student.progresses
    .filter((p) => p.isCorrect)
    .map((p) => p.questionKey);
  const wrongKeys = student.progresses
    .filter((p) => !p.isCorrect)
    .map((p) => p.questionKey);
  const learnedTermKeys = student.learnedTerms.map((t) => t.termKey);

  return NextResponse.json({
    role: session.role,
    displayName: student.displayName,
    loginId: student.loginId,
    summary,
    correctKeys,
    wrongKeys,
    learnedTermKeys,
    customQuestions,
  });
}
