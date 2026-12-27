import type { DailyActivity, EffortRank, StudentSummary } from "@/types/study";

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;
const WEEKDAY_JA = ["日", "月", "火", "水", "木", "金", "土"];

export function getJstDateString(date: Date = new Date()): string {
  const jst = new Date(date.getTime() + JST_OFFSET_MS);
  return jst.toISOString().slice(0, 10);
}

export function getLast7JstDates(): Array<{ date: string; label: string; isToday: boolean }> {
  const now = new Date();
  const result: Array<{ date: string; label: string; isToday: boolean }> = [];
  for (let i = 6; i >= 0; i--) {
    const target = new Date(now.getTime() - i * 86400000);
    const jst = new Date(target.getTime() + JST_OFFSET_MS);
    const dateStr = jst.toISOString().slice(0, 10);
    const dayOfWeek = jst.getUTCDay();
    result.push({
      date: dateStr,
      label: WEEKDAY_JA[dayOfWeek],
      isToday: i === 0,
    });
  }
  return result;
}

export function computeStreakDays(uniqueStudyDates: Set<string>): number {
  if (uniqueStudyDates.size === 0) return 0;
  const now = new Date();
  const today = getJstDateString(now);
  const yesterday = getJstDateString(new Date(now.getTime() - 86400000));

  let startOffset = -1;
  if (uniqueStudyDates.has(today)) startOffset = 0;
  else if (uniqueStudyDates.has(yesterday)) startOffset = 1;
  else return 0;

  let streak = 0;
  for (let i = startOffset; i < 365; i++) {
    const d = getJstDateString(new Date(now.getTime() - i * 86400000));
    if (uniqueStudyDates.has(d)) streak++;
    else break;
  }
  return streak;
}

export function evaluateEffortRank(activeDays7: number, weeklyQuestions: number): EffortRank {
  if (activeDays7 >= 5 || weeklyQuestions >= 30) {
    return {
      grade: "S",
      label: "毎日コツコツ",
      detail: `直近7日で${activeDays7}日・計${weeklyQuestions}問取り組んでいます`,
    };
  }
  if (activeDays7 >= 3 || weeklyQuestions >= 15) {
    return {
      grade: "A",
      label: "いいペース",
      detail: `直近7日で${activeDays7}日・計${weeklyQuestions}問の継続ペースです`,
    };
  }
  if (activeDays7 >= 1 || weeklyQuestions >= 1) {
    return {
      grade: "B",
      label: "スタート中",
      detail: `直近7日で${activeDays7}日・計${weeklyQuestions}問。習慣化を応援しよう`,
    };
  }
  return {
    grade: "C",
    label: "声かけ推奨",
    detail: "直近7日間の学習記録がありません。1日3問から声かけしよう",
  };
}

interface RawStudentRecord {
  id: string;
  loginId: string;
  displayName: string;
  unit: string;
  targetExam: string;
  isActive: boolean;
  cheerMessageJa: string | null;
  cheerMessageId: string | null;
  cheerFrom: string | null;
  cheerUpdatedAt: Date | null;
  attempts: Array<{
    studyDate: string;
    isCorrect: boolean;
  }>;
  progresses: Array<{
    questionKey: string;
    mode: string;
    category: string;
    isCorrect: boolean;
    wrongCount: number;
  }>;
  learnedTerms: Array<{ termKey: string }>;
}

export function buildStudentSummary(s: RawStudentRecord): StudentSummary {
  const dateCountMap = new Map<string, number>();
  const uniqueDates = new Set<string>();
  let latestDate: string | null = null;

  for (const a of s.attempts) {
    uniqueDates.add(a.studyDate);
    dateCountMap.set(a.studyDate, (dateCountMap.get(a.studyDate) ?? 0) + 1);
    if (!latestDate || a.studyDate > latestDate) {
      latestDate = a.studyDate;
    }
  }

  const last7 = getLast7JstDates();
  const dailyCounts: DailyActivity[] = last7.map((d) => ({
    ...d,
    count: dateCountMap.get(d.date) ?? 0,
  }));

  const activeDays7 = dailyCounts.filter((d) => d.count > 0).length;
  const weeklyQuestions = dailyCounts.reduce((sum, d) => sum + d.count, 0);
  const todayCount = dailyCounts[dailyCounts.length - 1]?.count ?? 0;
  const streakDays = computeStreakDays(uniqueDates);

  const pastProgress = s.progresses.filter((p) => p.mode === "PAST");
  const oxProgress = s.progresses.filter((p) => p.mode === "OX");

  const pastSolved = pastProgress.length;
  const pastCorrect = pastProgress.filter((p) => p.isCorrect).length;
  const oxSolved = oxProgress.length;
  const oxCorrect = oxProgress.filter((p) => p.isCorrect).length;
  const wrongCount = s.progresses.filter((p) => !p.isCorrect).length;

  const totalAttempts = s.attempts.length;
  const totalCorrect = s.attempts.filter((a) => a.isCorrect).length;
  const accuracy =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const catMap = new Map<string, { correct: number; wrong: number }>();
  for (const p of s.progresses) {
    const cur = catMap.get(p.category) ?? { correct: 0, wrong: 0 };
    if (p.isCorrect) cur.correct++;
    else cur.wrong++;
    catMap.set(p.category, cur);
  }

  const categoryStats = Array.from(catMap.entries())
    .map(([category, st]) => {
      const total = st.correct + st.wrong;
      return {
        category,
        correct: st.correct,
        wrong: st.wrong,
        accuracy: total > 0 ? Math.round((st.correct / total) * 100) : 0,
      };
    })
    .sort((a, b) => a.accuracy - b.accuracy);

  const weakestCategory =
    categoryStats.find((c) => c.wrong > 0)?.category ?? "なし";

  let daysSinceLastStudy: number | null = null;
  if (latestDate) {
    const todayStr = getJstDateString();
    const diffMs =
      new Date(`${todayStr}T00:00:00Z`).getTime() -
      new Date(`${latestDate}T00:00:00Z`).getTime();
    daysSinceLastStudy = Math.max(0, Math.floor(diffMs / 86400000));
  }

  return {
    id: s.id,
    loginId: s.loginId,
    displayName: s.displayName,
    unit: s.unit,
    targetExam: s.targetExam,
    isActive: s.isActive,
    cheerMessageJa: s.cheerMessageJa,
    cheerMessageId: s.cheerMessageId,
    cheerFrom: s.cheerFrom,
    cheerUpdatedAt: s.cheerUpdatedAt ? s.cheerUpdatedAt.toISOString() : null,
    streakDays,
    lastStudyDate: latestDate,
    activeDays7,
    weeklyQuestions,
    todayCount,
    dailyCounts,
    totalAttempts,
    totalCorrect,
    accuracy,
    pastSolved,
    pastCorrect,
    oxSolved,
    oxCorrect,
    wrongCount,
    learnedTermsCount: s.learnedTerms.length,
    weakestCategory,
    categoryStats,
    effortRank: evaluateEffortRank(activeDays7, weeklyQuestions),
    daysSinceLastStudy,
  };
}
