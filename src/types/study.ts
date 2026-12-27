export type ExamPart = "Aパート" | "Bパート" | "Cパート";

export type CategoryName =
  | "人間の尊厳と自立"
  | "介護の基本"
  | "社会の理解"
  | "人間関係とコミュニケーション"
  | "コミュニケーション技術"
  | "生活支援技術"
  | "こころとからだのしくみ"
  | "発達と老化の理解"
  | "認知症の理解"
  | "障害の理解"
  | "医療的ケア"
  | "介護過程"
  | "総合問題";

export const CATEGORY_ID_LABELS: Record<CategoryName, string> = {
  人間の尊厳と自立: "Martabat Manusia & Kemandirian",
  介護の基本: "Dasar-dasar Kaigo",
  社会の理解: "Pemahaman Masyarakat & Sistem",
  人間関係とコミュニケーション: "Hubungan Manusia & Komunikasi",
  コミュニケーション技術: "Teknik Komunikasi",
  生活支援技術: "Teknik Dukungan Kehidupan",
  こころとからだのしくみ: "Mekanisme Tubuh & Jiwa",
  発達と老化の理解: "Perkembangan & Penuaan",
  認知症の理解: "Pemahaman Demensia",
  障害の理解: "Pemahaman Disabilitas",
  医療的ケア: "Perawatan Medis Dasar",
  介護過程: "Proses Kaigo",
  総合問題: "Soal Terpadu (Kasus)",
};

export function getPartForCategory(category: CategoryName): ExamPart {
  switch (category) {
    case "人間の尊厳と自立":
    case "介護の基本":
    case "社会の理解":
    case "人間関係とコミュニケーション":
    case "コミュニケーション技術":
    case "生活支援技術":
      return "Aパート";
    case "こころとからだのしくみ":
    case "発達と老化の理解":
    case "認知症の理解":
    case "障害の理解":
    case "医療的ケア":
      return "Bパート";
    case "介護過程":
    case "総合問題":
      return "Cパート";
  }
}

export interface PastQuestion {
  id: string;
  examRound: number;
  examLabel: string;
  part: ExamPart;
  number: number;
  category: CategoryName;
  caseText?: string;
  questionText: string;
  choices: [string, string, string, string, string];
  answerIndices: number[]; // 0-indexed (0..4)
  pointJa?: string;
  pointId?: string;
  isCustom?: boolean;
}

export interface OxQuestion {
  id: string;
  category: CategoryName;
  statement: string;
  statementId: string;
  answer: boolean;
  explanationJa: string;
  explanationId: string;
}

export interface GlossaryTerm {
  key: string;
  ja: string;
  reading: string;
  category: CategoryName;
  id: string;
  descJa: string;
  descId: string;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD
  label: string; // 日..土
  count: number;
  isToday: boolean;
}

export interface EffortRank {
  grade: "S" | "A" | "B" | "C";
  label: string;
  detail: string;
}

export interface StudentSummary {
  id: string;
  loginId: string;
  displayName: string;
  unit: string;
  targetExam: string;
  isActive: boolean;
  cheerMessageJa: string | null;
  cheerMessageId: string | null;
  cheerFrom: string | null;
  cheerUpdatedAt: string | null;
  streakDays: number;
  lastStudyDate: string | null;
  activeDays7: number;
  weeklyQuestions: number;
  todayCount: number;
  dailyCounts: DailyActivity[];
  totalAttempts: number;
  totalCorrect: number;
  accuracy: number;
  pastSolved: number;
  pastCorrect: number;
  oxSolved: number;
  oxCorrect: number;
  wrongCount: number;
  learnedTermsCount: number;
  weakestCategory: string;
  categoryStats: Array<{
    category: string;
    correct: number;
    wrong: number;
    accuracy: number;
  }>;
  effortRank: EffortRank;
  daysSinceLastStudy: number | null;
}
