"use client";

import {
  computeStreakDays,
  evaluateEffortRank,
  getJstDateString,
  getLast7JstDates,
} from "@/lib/metrics";
import type {
  DailyActivity,
  PastQuestion,
  StudentSummary,
} from "@/types/study";

export const DEFAULT_ADMIN_ID = "admin";
export const DEFAULT_ADMIN_PASSWORD = "kaigo2026";

const STORE_KEY = "kaigo_study_id_store_v1";
const SESSION_KEY = "kaigo_study_id_session_v1";

export interface LocalSession {
  role: "ADMIN" | "STUDENT";
  loginId: string;
  displayName: string;
  studentId?: string;
}

export interface StoredProgress {
  questionKey: string;
  mode: "PAST" | "OX";
  category: string;
  isCorrect: boolean;
  attemptCount: number;
  wrongCount: number;
}

export interface StoredStudent {
  id: string;
  loginId: string;
  passwordHash: string;
  displayName: string;
  unit: string;
  targetExam: string;
  isActive: boolean;
  cheerMessageJa: string | null;
  cheerMessageId: string | null;
  cheerFrom: string | null;
  cheerUpdatedAt: string | null;
  dailyCounts: Record<string, number>; // "YYYY-MM-DD" -> count
  totalAttempts: number;
  totalCorrect: number;
  progresses: Record<string, StoredProgress>;
  learnedTerms: string[];
  createdAt: string;
}

export interface LocalStore {
  admin: {
    loginId: string;
    passwordHash: string;
    displayName: string;
  };
  students: StoredStudent[];
  customQuestions: PastQuestion[];
}

// 軽量ハッシュ（HTTPS/HTTP両対応で依存ゼロ）
export function simpleHash(input: string): string {
  const salted = `kaigo_id_salt_2026::${input}`;
  let h1 = 0xdeadbeef ^ salted.length;
  let h2 = 0x41c6ce57 ^ salted.length;
  for (let i = 0; i < salted.length; i++) {
    const ch = salted.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, "0")}${(h1 >>> 0)
    .toString(16)
    .padStart(8, "0")}`;
}

function encodeBase64UrlUtf8(obj: unknown): string {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeBase64UrlUtf8<T>(str: string): T | null {
  try {
    const clean = str.trim();
    const padded =
      clean.replace(/-/g, "+").replace(/_/g, "/") +
      "=".repeat((4 - (clean.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
}

function createInitialStore(): LocalStore {
  const days = getLast7JstDates().map((d) => d.date);
  return {
    admin: {
      loginId: DEFAULT_ADMIN_ID,
      passwordHash: simpleHash(DEFAULT_ADMIN_PASSWORD),
      displayName: "管理者",
    },
    // 初回お試し用にデモ受講生1名（sari01 / sari1234）を入れておく（管理画面から削除・編集可能）
    students: [
      {
        id: "stu-demo-sari",
        loginId: "sari01",
        passwordHash: simpleHash("sari1234"),
        displayName: "Sari（サンプル）",
        unit: "2階ユニット",
        targetExam: "第39回受験予定",
        isActive: true,
        cheerMessageJa:
          "毎日5分コツコツ続けよう！わからない漢字はタップするとインドネシア語が出るよ。",
        cheerMessageId:
          "Ayo belajar 5 menit setiap hari! Ketuk kanji bergaris titik untuk melihat arti Bahasa Indonesia.",
        cheerFrom: "管理者",
        cheerUpdatedAt: new Date().toISOString(),
        dailyCounts: {
          [days[2]]: 5,
          [days[3]]: 8,
          [days[4]]: 6,
          [days[5]]: 7,
        },
        totalAttempts: 26,
        totalCorrect: 19,
        progresses: {
          "38-3": { questionKey: "38-3", mode: "PAST", category: "介護の基本", isCorrect: true, attemptCount: 1, wrongCount: 0 },
          "38-16": { questionKey: "38-16", mode: "PAST", category: "社会の理解", isCorrect: false, attemptCount: 1, wrongCount: 1 },
          "38-45": { questionKey: "38-45", mode: "PAST", category: "生活支援技術", isCorrect: true, attemptCount: 1, wrongCount: 0 },
          "ox-1": { questionKey: "ox-1", mode: "OX", category: "社会の理解", isCorrect: true, attemptCount: 1, wrongCount: 0 },
        },
        learnedTerms: ["kaigohoken", "sokutei", "hakunaishou"],
        createdAt: new Date().toISOString(),
      },
    ],
    customQuestions: [],
  };
}

export function loadStore(): LocalStore {
  if (typeof window === "undefined") return createInitialStore();
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as LocalStore;
      if (parsed && parsed.admin && Array.isArray(parsed.students)) {
        return parsed;
      }
    }
  } catch {}
  const initial = createInitialStore();
  saveStore(initial);
  return initial;
}

export function saveStore(store: LocalStore): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
  } catch {}
}

export function loadSession(): LocalSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as LocalSession) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: LocalSession | null): void {
  if (typeof window === "undefined") return;
  if (!session) {
    window.localStorage.removeItem(SESSION_KEY);
  } else {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

export function authenticateLocal(
  loginId: string,
  password: string
): { ok: true; session: LocalSession } | { ok: false; error: string } {
  const store = loadStore();
  const cleanId = loginId.trim();
  const hashed = simpleHash(password);

  if (cleanId === store.admin.loginId && hashed === store.admin.passwordHash) {
    const session: LocalSession = {
      role: "ADMIN",
      loginId: store.admin.loginId,
      displayName: store.admin.displayName,
    };
    saveSession(session);
    return { ok: true, session };
  }

  const student = store.students.find((s) => s.loginId === cleanId);
  if (!student || student.passwordHash !== hashed) {
    return {
      ok: false,
      error: "IDまたはパスワードが正しくありません。/ ID atau password salah.",
    };
  }
  if (!student.isActive) {
    return {
      ok: false,
      error:
        "このアカウントは現在停止中です。管理者に確認してください。/ Akun sedang dinonaktifkan.",
    };
  }

  const session: LocalSession = {
    role: "STUDENT",
    loginId: student.loginId,
    displayName: student.displayName,
    studentId: student.id,
  };
  saveSession(session);
  return { ok: true, session };
}

export function summarizeStoredStudent(s: StoredStudent): StudentSummary {
  const last7 = getLast7JstDates();
  const dailyCounts: DailyActivity[] = last7.map((d) => ({
    ...d,
    count: s.dailyCounts?.[d.date] ?? 0,
  }));
  const activeDays7 = dailyCounts.filter((d) => d.count > 0).length;
  const weeklyQuestions = dailyCounts.reduce((sum, d) => sum + d.count, 0);
  const todayCount = dailyCounts[dailyCounts.length - 1]?.count ?? 0;

  const uniqueDates = new Set(
    Object.entries(s.dailyCounts || {})
      .filter(([, count]) => count > 0)
      .map(([d]) => d)
  );
  const streakDays = computeStreakDays(uniqueDates);

  let latestDate: string | null = null;
  for (const d of uniqueDates) {
    if (!latestDate || d > latestDate) latestDate = d;
  }

  const progressValues = Object.values(s.progresses || {});
  const pastProg = progressValues.filter((p) => p.mode === "PAST");
  const oxProg = progressValues.filter((p) => p.mode === "OX");

  const accuracy =
    s.totalAttempts > 0
      ? Math.round((s.totalCorrect / s.totalAttempts) * 100)
      : 0;

  const catMap = new Map<string, { correct: number; wrong: number }>();
  for (const p of progressValues) {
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
    cheerUpdatedAt: s.cheerUpdatedAt,
    streakDays,
    lastStudyDate: latestDate,
    activeDays7,
    weeklyQuestions,
    todayCount,
    dailyCounts,
    totalAttempts: s.totalAttempts,
    totalCorrect: s.totalCorrect,
    accuracy,
    pastSolved: pastProg.length,
    pastCorrect: pastProg.filter((p) => p.isCorrect).length,
    oxSolved: oxProg.length,
    oxCorrect: oxProg.filter((p) => p.isCorrect).length,
    wrongCount: progressValues.filter((p) => !p.isCorrect).length,
    learnedTermsCount: s.learnedTerms?.length ?? 0,
    weakestCategory,
    categoryStats,
    effortRank: evaluateEffortRank(activeDays7, weeklyQuestions),
    daysSinceLastStudy,
  };
}

// 1問解答を保存
export function recordLocalAttempt(
  studentId: string,
  params: {
    questionKey: string;
    mode: "PAST" | "OX";
    category: string;
    isCorrect: boolean;
  }
): LocalStore {
  const store = loadStore();
  const stu = store.students.find((s) => s.id === studentId);
  if (!stu) return store;

  const today = getJstDateString();
  stu.dailyCounts[today] = (stu.dailyCounts[today] ?? 0) + 1;
  stu.totalAttempts += 1;
  if (params.isCorrect) stu.totalCorrect += 1;

  const prev = stu.progresses[params.questionKey];
  stu.progresses[params.questionKey] = {
    questionKey: params.questionKey,
    mode: params.mode,
    category: params.category,
    isCorrect: params.isCorrect,
    attemptCount: (prev?.attemptCount ?? 0) + 1,
    wrongCount: (prev?.wrongCount ?? 0) + (params.isCorrect ? 0 : 1),
  };

  saveStore(store);
  return store;
}

export function toggleLocalLearnedTerm(
  studentId: string,
  termKey: string
): LocalStore {
  const store = loadStore();
  const stu = store.students.find((s) => s.id === studentId);
  if (!stu) return store;
  if (stu.learnedTerms.includes(termKey)) {
    stu.learnedTerms = stu.learnedTerms.filter((k) => k !== termKey);
  } else {
    stu.learnedTerms.push(termKey);
  }
  saveStore(store);
  return store;
}

// ==============================================
// 招待URL（管理者 → 受講生スマホへID/PW＋応援を1タップ登録）
// ==============================================
interface InvitePayload {
  loginId: string;
  passwordHash: string;
  displayName: string;
  unit: string;
  targetExam: string;
  cheerJa?: string | null;
  cheerId?: string | null;
  cheerFrom?: string | null;
}

export function buildStudentInviteUrl(student: StoredStudent): string {
  const baseUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${window.location.pathname.replace(/\/admin\/?$/, "/login/")}`
      : "";
  const payload: InvitePayload = {
    loginId: student.loginId,
    passwordHash: student.passwordHash,
    displayName: student.displayName,
    unit: student.unit,
    targetExam: student.targetExam,
    cheerJa: student.cheerMessageJa,
    cheerId: student.cheerMessageId,
    cheerFrom: student.cheerFrom,
  };
  return `${baseUrl}?invite=${encodeBase64UrlUtf8(payload)}`;
}

export function applyInviteToken(token: string): InvitePayload | null {
  const payload = decodeBase64UrlUtf8<InvitePayload>(token);
  if (!payload || !payload.loginId || !payload.passwordHash || !payload.displayName) {
    return null;
  }
  const store = loadStore();
  const existing = store.students.find((s) => s.loginId === payload.loginId);
  if (existing) {
    existing.passwordHash = payload.passwordHash;
    existing.displayName = payload.displayName;
    existing.unit = payload.unit;
    existing.targetExam = payload.targetExam;
    existing.isActive = true;
    if (payload.cheerJa) {
      existing.cheerMessageJa = payload.cheerJa;
      existing.cheerMessageId = payload.cheerId ?? null;
      existing.cheerFrom = payload.cheerFrom ?? "管理者";
      existing.cheerUpdatedAt = new Date().toISOString();
    }
  } else {
    store.students.push({
      id: `stu-${Date.now()}`,
      loginId: payload.loginId,
      passwordHash: payload.passwordHash,
      displayName: payload.displayName,
      unit: payload.unit,
      targetExam: payload.targetExam,
      isActive: true,
      cheerMessageJa: payload.cheerJa ?? null,
      cheerMessageId: payload.cheerId ?? null,
      cheerFrom: payload.cheerFrom ?? null,
      cheerUpdatedAt: payload.cheerJa ? new Date().toISOString() : null,
      dailyCounts: {},
      totalAttempts: 0,
      totalCorrect: 0,
      progresses: {},
      learnedTerms: [],
      createdAt: new Date().toISOString(),
    });
  }
  saveStore(store);
  return payload;
}

// ==============================================
// 学習努力レポートコード（受講生スマホ → 管理者画面へ1タップ同期）
// ==============================================
interface EffortReportPayload {
  loginId: string;
  displayName: string;
  unit: string;
  targetExam: string;
  dailyCounts: Record<string, number>;
  totalAttempts: number;
  totalCorrect: number;
  learnedTermsCount: number;
  catSummary: Array<{ c: string; ok: number; ng: number }>;
  exportedAt: string;
}

export function buildEffortReportText(student: StoredStudent): string {
  const summary = summarizeStoredStudent(student);
  // 直近30日分の dailyCounts に絞ってコンパクト化
  const recentDaily: Record<string, number> = {};
  const entries = Object.entries(student.dailyCounts || {})
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 30);
  for (const [k, v] of entries) recentDaily[k] = v;

  const payload: EffortReportPayload = {
    loginId: student.loginId,
    displayName: student.displayName,
    unit: student.unit,
    targetExam: student.targetExam,
    dailyCounts: recentDaily,
    totalAttempts: student.totalAttempts,
    totalCorrect: student.totalCorrect,
    learnedTermsCount: student.learnedTerms.length,
    catSummary: summary.categoryStats.map((x) => ({
      c: x.category,
      ok: x.correct,
      ng: x.wrong,
    })),
    exportedAt: new Date().toISOString(),
  };

  const code = `KAIGO-REPORT:${encodeBase64UrlUtf8(payload)}`;
  return [
    `【Kaigo Study 学習報告】${student.displayName}（${student.unit}）`,
    `今日: ${summary.todayCount}問 / 今週: ${summary.weeklyQuestions}問（週${summary.activeDays7}日・連続${summary.streakDays}日）`,
    `正答率: ${summary.accuracy}% / 苦手分野: ${summary.weakestCategory}`,
    code,
  ].join("\n");
}

export function importEffortReportText(
  rawText: string
): { ok: true; studentName: string } | { ok: false; error: string } {
  const match = rawText.match(/KAIGO-REPORT:([A-Za-z0-9_-]+)/);
  if (!match) {
    return {
      ok: false,
      error: "報告コード（KAIGO-REPORT:...）が見つかりませんでした。",
    };
  }
  const payload = decodeBase64UrlUtf8<EffortReportPayload>(match[1]);
  if (!payload || !payload.loginId) {
    return { ok: false, error: "報告コードの形式が正しくありません。" };
  }

  const store = loadStore();
  let stu = store.students.find((s) => s.loginId === payload.loginId);
  if (!stu) {
    stu = {
      id: `stu-${Date.now()}`,
      loginId: payload.loginId,
      passwordHash: simpleHash("temp1234"),
      displayName: payload.displayName,
      unit: payload.unit,
      targetExam: payload.targetExam,
      isActive: true,
      cheerMessageJa: null,
      cheerMessageId: null,
      cheerFrom: null,
      cheerUpdatedAt: null,
      dailyCounts: {},
      totalAttempts: 0,
      totalCorrect: 0,
      progresses: {},
      learnedTerms: [],
      createdAt: new Date().toISOString(),
    };
    store.students.push(stu);
  }

  // 日別学習量をマージ（大きい値を採用して減らないようにする）
  for (const [d, cnt] of Object.entries(payload.dailyCounts || {})) {
    stu.dailyCounts[d] = Math.max(stu.dailyCounts[d] ?? 0, cnt);
  }
  stu.totalAttempts = Math.max(stu.totalAttempts, payload.totalAttempts);
  stu.totalCorrect = Math.max(stu.totalCorrect, payload.totalCorrect);

  // カテゴリ集計を progresses へ反映（管理画面の分野別バー表示用）
  if (Array.isArray(payload.catSummary)) {
    for (const cs of payload.catSummary) {
      for (let i = 0; i < cs.ok; i++) {
        const key = `sync-${cs.c}-ok-${i}`;
        stu.progresses[key] = {
          questionKey: key,
          mode: "PAST",
          category: cs.c,
          isCorrect: true,
          attemptCount: 1,
          wrongCount: 0,
        };
      }
      for (let i = 0; i < cs.ng; i++) {
        const key = `sync-${cs.c}-ng-${i}`;
        stu.progresses[key] = {
          questionKey: key,
          mode: "PAST",
          category: cs.c,
          isCorrect: false,
          attemptCount: 1,
          wrongCount: 1,
        };
      }
    }
  }

  saveStore(store);
  return { ok: true, studentName: stu.displayName };
}
