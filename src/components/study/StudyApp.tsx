"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  BookOpen,
  BookOpenCheck,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Globe,
  Heart,
  Home,
  LogOut,
  Repeat,
  Search,
  ShieldCheck,
  Volume2,
  X,
  Zap,
} from "lucide-react";
import {
  BUILTIN_PAST_QUESTIONS,
  DATASET_COUNTS,
  GLOSSARY_TERMS,
  OX_QUESTIONS,
} from "@/data";
import { GLOSSARY_MAP } from "@/data/glossary";
import { extractTermKeys, toPlainSpeechText } from "@/lib/text-helper";
import {
  CATEGORY_ID_LABELS,
  type OxQuestion,
  type PastQuestion,
  type StudentSummary,
} from "@/types/study";
import { RubyText } from "@/components/study/RubyText";
import { WeekEffortDots } from "@/components/study/WeekEffortDots";
import { BilingualManual } from "@/components/study/BilingualManual";

type MainTab = "home" | "ox" | "past" | "guide";

interface StudyStateResponse {
  role: "ADMIN" | "STUDENT";
  displayName: string;
  loginId: string;
  summary: StudentSummary;
  correctKeys: string[];
  wrongKeys: string[];
  learnedTermKeys: string[];
  customQuestions: PastQuestion[];
}

function speakJapanese(text: string, rate = 1.0) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(toPlainSpeechText(text));
  utter.lang = "ja-JP";
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function StudyApp() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState<"ADMIN" | "STUDENT">("STUDENT");
  const [summary, setSummary] = useState<StudentSummary | null>(null);
  const [correctKeys, setCorrectKeys] = useState<Set<string>>(new Set());
  const [wrongKeys, setWrongKeys] = useState<Set<string>>(new Set());
  const [learnedTerms, setLearnedTerms] = useState<Set<string>>(new Set());
  const [customQuestions, setCustomQuestions] = useState<PastQuestion[]>([]);

  const [tab, setTab] = useState<MainTab>("home");
  const [guideSub, setGuideSub] = useState<"manual" | "glossary">("manual");
  const [showRuby, setShowRuby] = useState(true);
  const [alwaysShowId, setAlwaysShowId] = useState(false);
  const [activeTermKey, setActiveTermKey] = useState<string | null>(null);

  // 〇× session state
  const [oxFilter, setOxFilter] = useState<"RANDOM10" | "ALL" | "WRONG">("RANDOM10");
  const [oxQueue, setOxQueue] = useState<OxQuestion[]>([]);
  const [oxIndex, setOxIndex] = useState(0);
  const [oxSelected, setOxSelected] = useState<boolean | null>(null);
  const [oxLocalId, setOxLocalId] = useState(false);
  const [oxSessionCorrect, setOxSessionCorrect] = useState(0);
  const [oxFinished, setOxFinished] = useState(false);

  // Past exam session state
  const [pastRoundFilter, setPastRoundFilter] = useState<"ALL" | "38" | "37" | "36" | "CUSTOM">("ALL");
  const [pastPartFilter, setPastPartFilter] = useState<"ALL" | "Aパート" | "Bパート" | "Cパート" | "WRONG">("ALL");
  const [pastCategoryFilter, setPastCategoryFilter] = useState<string>("すべて");
  const [pastQueue, setPastQueue] = useState<PastQuestion[]>([]);
  const [pastIndex, setPastIndex] = useState(0);
  const [pastSelected, setPastSelected] = useState<number | null>(null);
  const [pastLocalId, setPastLocalId] = useState(false);
  const [pastSessionCorrect, setPastSessionCorrect] = useState(0);
  const [pastFinished, setPastFinished] = useState(false);

  // Glossary state
  const [glossarySearch, setGlossarySearch] = useState("");
  const [glossaryCat, setGlossaryCat] = useState("すべて");

  const allPastQuestions = useMemo(
    () => [...BUILTIN_PAST_QUESTIONS, ...customQuestions],
    [customQuestions]
  );

  const fetchStudyState = useCallback(async () => {
    try {
      const res = await fetch("/api/study/state", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      if (!res.ok) return;
      const data: StudyStateResponse = await res.json();
      setRole(data.role);
      setSummary(data.summary);
      setCorrectKeys(new Set(data.correctKeys));
      setWrongKeys(new Set(data.wrongKeys));
      setLearnedTerms(new Set(data.learnedTermKeys));
      setCustomQuestions(data.customQuestions || []);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchStudyState();
  }, [fetchStudyState]);

  const startOxSession = useCallback(
    (mode: "RANDOM10" | "ALL" | "WRONG") => {
      setOxFilter(mode);
      let list: OxQuestion[];
      if (mode === "WRONG") {
        list = OX_QUESTIONS.filter((q) => wrongKeys.has(q.id));
      } else if (mode === "RANDOM10") {
        list = shuffleArray(OX_QUESTIONS).slice(0, 10);
      } else {
        list = [...OX_QUESTIONS];
      }
      setOxQueue(list);
      setOxIndex(0);
      setOxSelected(null);
      setOxLocalId(false);
      setOxSessionCorrect(0);
      setOxFinished(false);
      setTab("ox");
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [wrongKeys]
  );

  const buildPastQueue = useCallback(
    (
      roundF: "ALL" | "38" | "37" | "36" | "CUSTOM",
      partF: "ALL" | "Aパート" | "Bパート" | "Cパート" | "WRONG",
      catF: string
    ) => {
      let list = [...allPastQuestions];
      if (roundF === "38") list = list.filter((q) => q.examRound === 38);
      else if (roundF === "37") list = list.filter((q) => q.examRound === 37);
      else if (roundF === "36") list = list.filter((q) => q.examRound === 36);
      else if (roundF === "CUSTOM") list = list.filter((q) => q.isCustom);

      if (partF === "WRONG") {
        list = list.filter((q) => wrongKeys.has(q.id));
      } else if (partF !== "ALL") {
        list = list.filter((q) => q.part === partF);
      }

      if (catF !== "すべて") {
        list = list.filter((q) => q.category === catF);
      }

      setPastRoundFilter(roundF);
      setPastPartFilter(partF);
      setPastCategoryFilter(catF);
      setPastQueue(list);
      setPastIndex(0);
      setPastSelected(null);
      setPastLocalId(false);
      setPastSessionCorrect(0);
      setPastFinished(false);
    },
    [allPastQuestions, wrongKeys]
  );

  useEffect(() => {
    if (!loading && pastQueue.length === 0 && allPastQuestions.length > 0) {
      buildPastQueue("38", "ALL", "すべて");
    }
    if (!loading && oxQueue.length === 0) {
      setOxQueue(shuffleArray(OX_QUESTIONS).slice(0, 10));
    }
  }, [loading, allPastQuestions.length, pastQueue.length, oxQueue.length, buildPastQueue]);

  async function recordAttempt(params: {
    questionKey: string;
    mode: "PAST" | "OX";
    category: string;
    isCorrect: boolean;
  }) {
    // 画面を即時更新（楽観的UI）
    setCorrectKeys((prev) => {
      const next = new Set(prev);
      if (params.isCorrect) next.add(params.questionKey);
      else next.delete(params.questionKey);
      return next;
    });
    setWrongKeys((prev) => {
      const next = new Set(prev);
      if (params.isCorrect) next.delete(params.questionKey);
      else next.add(params.questionKey);
      return next;
    });

    await fetch("/api/study/attempt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
    // 努力ヒートマップや連続日数を最新化
    fetchStudyState();
  }

  async function toggleLearnedTerm(termKey: string) {
    const nextLearned = !learnedTerms.has(termKey);
    setLearnedTerms((prev) => {
      const next = new Set(prev);
      if (nextLearned) next.add(termKey);
      else next.delete(termKey);
      return next;
    });
    await fetch("/api/study/term", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ termKey, learned: nextLearned }),
    });
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  const pastWrongCount = useMemo(
    () => allPastQuestions.filter((q) => wrongKeys.has(q.id)).length,
    [allPastQuestions, wrongKeys]
  );
  const oxWrongCount = useMemo(
    () => OX_QUESTIONS.filter((q) => wrongKeys.has(q.id)).length,
    [wrongKeys]
  );

  const glossaryCategories = useMemo(
    () => ["すべて", ...Array.from(new Set(GLOSSARY_TERMS.map((t) => t.category)))],
    []
  );

  const filteredGlossary = useMemo(() => {
    const q = glossarySearch.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      const matchCat = glossaryCat === "すべて" || t.category === glossaryCat;
      const matchQ =
        !q ||
        t.ja.toLowerCase().includes(q) ||
        t.reading.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.descId.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [glossarySearch, glossaryCat]);

  const activeTerm = activeTermKey ? GLOSSARY_MAP[activeTermKey] : null;

  if (loading || !summary) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
        学習データを読み込み中...
      </div>
    );
  }

  const dailyGoal = 5;
  const goalPct = Math.min(100, Math.round((summary.todayCount / dailyGoal) * 100));

  return (
    <div className="max-w-lg mx-auto min-h-screen flex flex-col bg-[#f6f9f8]">
      {/* Slim Single-Row Header */}
      <header className="sticky top-0 z-30 bg-[#f6f9f8]/95 backdrop-blur border-b border-slate-200/80 px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0 shadow-xs">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">
                {summary.displayName}
              </p>
              <p className="text-xs text-slate-500 truncate">
                Kaigo Study ID • {summary.unit}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div className="flex items-center gap-0.5 p-1 rounded-full bg-white border border-slate-200">
              <button
                type="button"
                onClick={() => setShowRuby((v) => !v)}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  showRuby
                    ? "bg-teal-700 text-white"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                ルビ
              </button>
              <button
                type="button"
                onClick={() => setAlwaysShowId((v) => !v)}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  alwaysShowId
                    ? "bg-teal-700 text-white"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                ID
              </button>
            </div>

            {role === "ADMIN" && (
              <Link
                href="/admin"
                className="p-2 rounded-full bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100"
                title="管理者画面へ戻る"
              >
                <ShieldCheck className="w-4 h-4" />
              </Link>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-slate-900 cursor-pointer"
              title="ログアウト"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 pb-24 space-y-5">
        {/* ================= HOME TAB ================= */}
        {tab === "home" && (
          <>
            {summary.cheerMessageJa && (
              <section className="rounded-2xl bg-white border border-teal-200 p-4 shadow-xs">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Heart className="w-4 h-4" />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <p className="text-xs font-bold text-teal-700">
                      {summary.cheerFrom ?? "管理者"} からの応援メッセージ
                    </p>
                    <p className="text-sm font-medium text-slate-900 leading-snug">
                      {summary.cheerMessageJa}
                    </p>
                    {summary.cheerMessageId && (
                      <p className="text-xs text-slate-500 leading-snug">
                        {summary.cheerMessageId}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* Hero Daily Effort Card */}
            <section className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-slate-500">
                    Selamat belajar! 今日の目標
                  </p>
                  <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                    今日 <span className="text-teal-700 tabular-nums">{summary.todayCount}</span> / {dailyGoal} 問
                  </h2>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-50 border border-teal-100 text-xs font-bold text-teal-800">
                  <Flame className="w-4 h-4 text-teal-700" />
                  <span className="tabular-nums">{summary.streakDays}日連続</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-600 transition-all duration-300"
                    style={{ width: `${goalPct}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-500">
                  <span>
                    {summary.todayCount >= dailyGoal
                      ? "今日の目標達成！Hebat sekali!"
                      : `あと ${dailyGoal - summary.todayCount}問で達成！`}
                  </span>
                  <span className="tabular-nums font-medium">
                    今週 {summary.weeklyQuestions}問 • 正答率 {summary.accuracy}%
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-500">
                    直近7日間のがんばり（解答数）
                  </span>
                  <span className="font-bold text-teal-700">
                    週 {summary.activeDays7}日 学習
                  </span>
                </div>
                <WeekEffortDots dailyCounts={summary.dailyCounts} compact />
              </div>
            </section>

            {/* Primary Learning Menus */}
            <section className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-bold text-slate-500">
                  学習メニュー • Mulai Belajar
                </h3>
                <span className="text-xs font-semibold text-teal-700">
                  全 {allPastQuestions.length + OX_QUESTIONS.length}問 収録
                </span>
              </div>

              <button
                type="button"
                onClick={() => startOxSession("RANDOM10")}
                className="w-full p-4 rounded-2xl bg-teal-700 text-white shadow-sm flex items-center justify-between gap-3 hover:bg-teal-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold">
                      スキマ時間に！〇×ランダム10問
                    </div>
                    <div className="text-xs text-teal-100 mt-0.5">
                      Latihan Cepat Benar/Salah（全{OX_QUESTIONS.length}問）
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full shrink-0">
                  開始
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  buildPastQueue("38", "ALL", "すべて");
                  setTab("past");
                }}
                className="w-full p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex items-center justify-between gap-3 hover:border-teal-500 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      公式過去問 5択（第36〜38回）
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      Soal Asli Resmi • 全{allPastQuestions.length}問（A/B/Cパート別）
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                  {summary.pastCorrect}/{allPastQuestions.length}
                </span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  disabled={pastWrongCount === 0}
                  onClick={() => {
                    buildPastQueue("ALL", "WRONG", "すべて");
                    setTab("past");
                  }}
                  className={`p-4 rounded-2xl bg-white border border-slate-200/80 text-left space-y-2 transition-colors ${
                    pastWrongCount > 0
                      ? "hover:border-rose-400 cursor-pointer"
                      : "opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                      <Repeat className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-extrabold tabular-nums text-rose-600">
                      {pastWrongCount}問
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">苦手を復習</div>
                    <div className="text-xs text-slate-500">Ulangi Soal Salah</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setGuideSub("manual");
                    setTab("guide");
                  }}
                  className="p-4 rounded-2xl bg-white border border-slate-200/80 text-left space-y-2 hover:border-teal-500 transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                      <Compass className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-teal-700">ID対応</span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900">学習マニュアル</div>
                    <div className="text-xs text-slate-500">Panduan &amp; Kamus</div>
                  </div>
                </button>
              </div>
            </section>
          </>
        )}

        {/* ================= O/X QUIZ TAB ================= */}
        {tab === "ox" && (
          <section className="space-y-4">
            <div className="flex gap-1.5 overflow-x-auto pb-0.5">
              {(
                [
                  ["RANDOM10", "ランダム10問"],
                  ["ALL", `全${OX_QUESTIONS.length}問`],
                  ["WRONG", `苦手のみ (${oxWrongCount})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => startOxSession(key)}
                  className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    oxFilter === key
                      ? "bg-teal-700 text-white"
                      : "bg-white text-slate-600 border border-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {oxQueue.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
                <p className="text-sm font-bold text-slate-900">
                  苦手な〇×問題はありません！
                </p>
                <button
                  type="button"
                  onClick={() => startOxSession("RANDOM10")}
                  className="px-4 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer"
                >
                  ランダム10問に挑戦する
                </button>
              </div>
            ) : oxFinished ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-6 text-center space-y-4 shadow-xs">
                <div className="w-14 h-14 mx-auto rounded-full bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">〇×トレーニング完了</p>
                  <h2 className="text-xl font-bold text-slate-900 mt-1">
                    おつかれさま！Bagus sekali!
                  </h2>
                  <p className="text-sm font-bold text-teal-700 mt-1 tabular-nums">
                    {oxSessionCorrect} / {oxQueue.length} 問 正解（
                    {Math.round((oxSessionCorrect / oxQueue.length) * 100)}%）
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => startOxSession("RANDOM10")}
                  className="w-full py-3 rounded-xl bg-teal-700 text-white font-bold text-sm cursor-pointer"
                >
                  次のランダム10問へ挑戦
                </button>
              </div>
            ) : (
              (() => {
                const q = oxQueue[oxIndex];
                const answered = oxSelected !== null;
                const isCorrect = answered && oxSelected === q.answer;
                const showId = alwaysShowId || oxLocalId;

                return (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-teal-700">
                        {q.category} • {CATEGORY_ID_LABELS[q.category]}
                      </span>
                      <span className="text-slate-500 font-semibold tabular-nums">
                        {oxIndex + 1} / {oxQueue.length}
                      </span>
                    </div>

                    <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400 font-semibold">
                          Benar atau Salah?
                        </span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => speakJapanese(q.statement, 1.0)}
                            className="px-2.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1 cursor-pointer hover:border-teal-500"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> 読上げ
                          </button>
                          <button
                            type="button"
                            onClick={() => speakJapanese(q.statement, 0.72)}
                            className="px-2.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1 cursor-pointer hover:border-teal-500"
                          >
                            <Clock className="w-3.5 h-3.5" /> ゆっくり
                          </button>
                        </div>
                      </div>

                      <div className="text-base leading-8 font-medium text-slate-900 py-1">
                        <RubyText
                          text={q.statement}
                          showRuby={showRuby}
                          onSelectTerm={setActiveTermKey}
                        />
                      </div>

                      {!alwaysShowId && (
                        <button
                          type="button"
                          onClick={() => setOxLocalId((v) => !v)}
                          className="w-full py-2.5 px-3.5 rounded-xl bg-slate-50 text-xs font-semibold flex items-center justify-between cursor-pointer hover:bg-slate-100"
                        >
                          <span className="flex items-center gap-1.5 text-slate-600">
                            <Globe className="w-3.5 h-3.5" /> Bahasa Indonesia
                          </span>
                          <span className="text-teal-700">
                            {showId ? "隠す" : "表示"}
                          </span>
                        </button>
                      )}

                      {showId && (
                        <p className="p-3.5 rounded-2xl bg-teal-50/60 border border-teal-100 text-xs leading-relaxed text-slate-800">
                          {q.statementId}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          setOxSelected(true);
                          const ok = q.answer === true;
                          if (ok) setOxSessionCorrect((c) => c + 1);
                          recordAttempt({
                            questionKey: q.id,
                            mode: "OX",
                            category: q.category,
                            isCorrect: ok,
                          });
                        }}
                        className={`py-6 rounded-2xl border-2 text-center transition-all ${
                          answered
                            ? q.answer === true
                              ? "border-emerald-500 bg-white ring-2 ring-emerald-500/20"
                              : oxSelected === true
                              ? "border-rose-500 bg-white"
                              : "border-slate-200 bg-white opacity-45"
                            : "border-slate-200 bg-white hover:border-emerald-500 cursor-pointer shadow-xs"
                        }`}
                      >
                        <div className="text-3xl font-bold text-emerald-600">〇</div>
                        <div className="text-xs font-bold text-slate-700 mt-1">
                          正しい • Benar
                        </div>
                      </button>

                      <button
                        type="button"
                        disabled={answered}
                        onClick={() => {
                          setOxSelected(false);
                          const ok = q.answer === false;
                          if (ok) setOxSessionCorrect((c) => c + 1);
                          recordAttempt({
                            questionKey: q.id,
                            mode: "OX",
                            category: q.category,
                            isCorrect: ok,
                          });
                        }}
                        className={`py-6 rounded-2xl border-2 text-center transition-all ${
                          answered
                            ? q.answer === false
                              ? "border-emerald-500 bg-white ring-2 ring-emerald-500/20"
                              : oxSelected === false
                              ? "border-rose-500 bg-white"
                              : "border-slate-200 bg-white opacity-45"
                            : "border-slate-200 bg-white hover:border-rose-500 cursor-pointer shadow-xs"
                        }`}
                      >
                        <div className="text-3xl font-bold text-rose-600">×</div>
                        <div className="text-xs font-bold text-slate-700 mt-1">
                          間違い • Salah
                        </div>
                      </button>
                    </div>

                    {answered && (
                      <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-3.5">
                        <div
                          className={`flex items-center gap-2 font-bold text-sm ${
                            isCorrect ? "text-emerald-700" : "text-rose-600"
                          }`}
                        >
                          {isCorrect ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <X className="w-4 h-4" />
                          )}
                          {isCorrect
                            ? "正解！ Benar sekali!"
                            : `正解は「${q.answer ? "〇" : "×"}」`}
                        </div>
                        <div className="space-y-2 text-xs leading-6">
                          <p className="p-3.5 rounded-2xl bg-slate-50 text-slate-800">
                            <RubyText
                              text={q.explanationJa}
                              showRuby={showRuby}
                              onSelectTerm={setActiveTermKey}
                            />
                          </p>
                          <p className="p-3.5 rounded-2xl bg-teal-50/60 text-slate-700">
                            <strong className="text-teal-800">ID: </strong>
                            {q.explanationId}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            if (oxIndex + 1 < oxQueue.length) {
                              setOxIndex((i) => i + 1);
                              setOxSelected(null);
                              setOxLocalId(false);
                            } else {
                              setOxFinished(true);
                            }
                            window.scrollTo({ top: 0, behavior: "smooth" });
                          }}
                          className="w-full py-3.5 rounded-xl bg-teal-700 text-white font-bold text-sm cursor-pointer"
                        >
                          {oxIndex + 1 < oxQueue.length ? "次の問題へ" : "結果を見る"}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })()
            )}
          </section>
        )}

        {/* ================= OFFICIAL PAST EXAM TAB ================= */}
        {tab === "past" && (
          <section className="space-y-4">
            {/* Compact Filter Chips */}
            <div className="space-y-2">
              <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                {(
                  [
                    ["38", `第38回 (${DATASET_COUNTS.past38})`],
                    ["37", `第37回 (${DATASET_COUNTS.past37})`],
                    ["36", `第36回 (${DATASET_COUNTS.past36})`],
                    ["ALL", `全回 (${allPastQuestions.length})`],
                    ...(customQuestions.length > 0
                      ? ([["CUSTOM", `追加 (${customQuestions.length})`]] as const)
                      : []),
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => buildPastQueue(key, pastPartFilter, pastCategoryFilter)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      pastRoundFilter === key
                        ? "bg-teal-700 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                {(
                  [
                    ["ALL", "全パート"],
                    ["Aパート", "Aパート"],
                    ["Bパート", "Bパート"],
                    ["Cパート", "Cパート"],
                    ["WRONG", `苦手 (${pastWrongCount})`],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => buildPastQueue(pastRoundFilter, key, pastCategoryFilter)}
                    className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      pastPartFilter === key
                        ? "bg-slate-900 text-white"
                        : "bg-white text-slate-600 border border-slate-200"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {pastQueue.length === 0 ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-8 text-center space-y-3">
                <p className="text-sm font-bold text-slate-900">
                  条件に合う問題がありません
                </p>
                <button
                  type="button"
                  onClick={() => buildPastQueue("38", "ALL", "すべて")}
                  className="px-4 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer"
                >
                  第38回 全125問を表示
                </button>
              </div>
            ) : pastFinished ? (
              <div className="rounded-3xl bg-white border border-slate-200 p-6 text-center space-y-4 shadow-xs">
                <div className="w-14 h-14 mx-auto rounded-full bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">公式過去問演習 終了</p>
                  <h2 className="text-xl font-bold text-slate-900 mt-1">
                    {Math.round((pastSessionCorrect / pastQueue.length) * 100) >= 60
                      ? "合格ライン達成！Lulus!"
                      : "おつかれさま！Semangat!"}
                  </h2>
                  <p className="text-sm font-bold text-teal-700 mt-1 tabular-nums">
                    {pastSessionCorrect} / {pastQueue.length} 問 正解
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => buildPastQueue(pastRoundFilter, pastPartFilter, pastCategoryFilter)}
                  className="w-full py-3 rounded-xl bg-teal-700 text-white font-bold text-sm cursor-pointer"
                >
                  もう一度解く
                </button>
              </div>
            ) : (
              (() => {
                const q = pastQueue[pastIndex];
                const answered = pastSelected !== null;
                const isCorrect =
                  answered && q.answerIndices.includes(pastSelected!);
                const showId = alwaysShowId || pastLocalId;
                const detectedTerms = extractTermKeys(
                  `${q.questionText} ${q.choices.join(" ")}`
                );

                return (
                  <div className="space-y-4">
                    {/* Question Card */}
                    <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-bold text-teal-700">
                              {q.examLabel} 問題{q.number}
                            </span>
                            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-semibold">
                              {q.part}
                            </span>
                            {correctKeys.has(q.id) && (
                              <span className="text-xs text-emerald-700 font-bold">
                                ✓ 済
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {q.category} • {CATEGORY_ID_LABELS[q.category]}
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <span className="text-xs font-semibold text-slate-400 tabular-nums mr-1">
                            {pastIndex + 1}/{pastQueue.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakJapanese(q.questionText, 1.0)}
                            className="p-2 rounded-full bg-slate-50 border border-slate-200 text-slate-600 hover:border-teal-500 cursor-pointer"
                            title="読上げ"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => speakJapanese(q.questionText, 0.72)}
                            className="p-2 rounded-full bg-slate-50 border border-slate-200 text-slate-600 hover:border-teal-500 cursor-pointer"
                            title="ゆっくり読上げ"
                          >
                            <Clock className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {q.caseText && (
                        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70 text-xs leading-7 text-slate-700 whitespace-pre-line">
                          <RubyText
                            text={q.caseText}
                            showRuby={showRuby}
                            onSelectTerm={setActiveTermKey}
                          />
                        </div>
                      )}

                      <div className="text-[15px] leading-8 font-medium text-slate-900 whitespace-pre-line">
                        <RubyText
                          text={q.questionText}
                          showRuby={showRuby}
                          onSelectTerm={setActiveTermKey}
                        />
                      </div>

                      {/* Detected Glossary Chips for instant Bahasa Indonesia help */}
                      {detectedTerms.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="text-xs text-slate-400">重要語:</span>
                          {detectedTerms.slice(0, 5).map((tk) => (
                            <button
                              key={tk}
                              type="button"
                              onClick={() => setActiveTermKey(tk)}
                              className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold hover:bg-teal-100 cursor-pointer"
                            >
                              {GLOSSARY_MAP[tk]?.ja}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* 5 Choices */}
                    <div className="space-y-2.5">
                      {q.choices.map((choice, idx) => {
                        const isRightChoice = q.answerIndices.includes(idx);
                        let cardCls =
                          "border-slate-200/80 bg-white hover:border-teal-500";
                        let numCls =
                          "bg-slate-50 text-slate-500 border border-slate-200";

                        if (answered) {
                          if (isRightChoice) {
                            cardCls =
                              "border-emerald-500 bg-white ring-2 ring-emerald-500/20";
                            numCls = "bg-emerald-600 text-white border-emerald-600";
                          } else if (idx === pastSelected) {
                            cardCls = "border-rose-500 bg-white";
                            numCls = "bg-rose-600 text-white border-rose-600";
                          } else {
                            cardCls = "border-slate-200/60 bg-white opacity-55";
                          }
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={answered}
                            onClick={() => {
                              setPastSelected(idx);
                              const ok = q.answerIndices.includes(idx);
                              if (ok) setPastSessionCorrect((c) => c + 1);
                              recordAttempt({
                                questionKey: q.id,
                                mode: "PAST",
                                category: q.category,
                                isCorrect: ok,
                              });
                            }}
                            className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${cardCls} ${
                              answered ? "cursor-default" : "cursor-pointer shadow-xs"
                            }`}
                          >
                            <span
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${numCls}`}
                            >
                              {idx + 1}
                            </span>
                            <span className="text-sm leading-7 text-slate-900 flex-1">
                              <RubyText
                                text={choice}
                                showRuby={showRuby}
                                onSelectTerm={setActiveTermKey}
                              />
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Feedback & Indonesian Key Point */}
                    {answered && (
                      <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`flex items-center gap-1.5 font-bold text-sm ${
                              isCorrect ? "text-emerald-700" : "text-rose-600"
                            }`}
                          >
                            {isCorrect ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <X className="w-4 h-4" />
                            )}
                            {isCorrect
                              ? "正解！ Benar!"
                              : `正解は ${q.answerIndices
                                  .map((i) => `${i + 1}番`)
                                  .join("・")}`}
                          </span>
                          <span className="text-xs text-slate-400">
                            解説はアプリ独自
                          </span>
                        </div>

                        {q.pointId && (
                          <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-100 text-xs leading-relaxed text-slate-800 space-y-1">
                            <p className="font-bold text-teal-800">
                              🇮🇩 Poin Penting (Bahasa Indonesia)
                            </p>
                            <p>{q.pointId}</p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          {pastIndex > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                setPastIndex((i) => i - 1);
                                setPastSelected(null);
                                setPastLocalId(false);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className="px-4 py-3 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs cursor-pointer"
                            >
                              前へ
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              if (pastIndex + 1 < pastQueue.length) {
                                setPastIndex((i) => i + 1);
                                setPastSelected(null);
                                setPastLocalId(false);
                              } else {
                                setPastFinished(true);
                              }
                              window.scrollTo({ top: 0, behavior: "smooth" });
                            }}
                            className="flex-1 py-3 rounded-xl bg-teal-700 text-white font-bold text-sm cursor-pointer"
                          >
                            {pastIndex + 1 < pastQueue.length
                              ? "次の問題へ →"
                              : "結果を見る"}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Quick Jump & Source Attribution */}
                    {!answered && (
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <button
                          type="button"
                          disabled={pastIndex === 0}
                          onClick={() => setPastIndex((i) => Math.max(0, i - 1))}
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                        >
                          ← 前の問題
                        </button>
                        {q.pointId && !showId && (
                          <button
                            type="button"
                            onClick={() => setPastLocalId(true)}
                            className="text-teal-700 font-semibold cursor-pointer"
                          >
                            ヒント(ID)
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={pastIndex + 1 >= pastQueue.length}
                          onClick={() =>
                            setPastIndex((i) =>
                              Math.min(pastQueue.length - 1, i + 1)
                            )
                          }
                          className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-600 disabled:opacity-40 cursor-pointer"
                        >
                          スキップ →
                        </button>
                      </div>
                    )}

                    {!answered && showId && q.pointId && (
                      <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-100 text-xs text-slate-700">
                        <strong className="text-teal-800">IDヒント: </strong>
                        {q.pointId}
                      </div>
                    )}

                    <p className="text-xs text-slate-400 leading-relaxed px-1">
                      出典：公益財団法人 社会福祉振興・試験センター {q.examLabel}
                      （文言変更なし）。解説・翻訳・ルビは当アプリ独自であり、同センターとは関係ありません。
                    </p>
                  </div>
                );
              })()
            )}
          </section>
        )}

        {/* ================= GUIDE & GLOSSARY TAB ================= */}
        {tab === "guide" && (
          <section className="space-y-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-white border border-slate-200">
              <button
                type="button"
                onClick={() => setGuideSub("manual")}
                className={`py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  guideSub === "manual"
                    ? "bg-teal-700 text-white"
                    : "text-slate-500"
                }`}
              >
                学習マニュアル • Panduan
              </button>
              <button
                type="button"
                onClick={() => setGuideSub("glossary")}
                className={`py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  guideSub === "glossary"
                    ? "bg-teal-700 text-white"
                    : "text-slate-500"
                }`}
              >
                介護用語帳 ({GLOSSARY_TERMS.length}語)
              </button>
            </div>

            {guideSub === "manual" ? (
              <BilingualManual
                showRuby={showRuby}
                onSelectTerm={setActiveTermKey}
              />
            ) : (
              <div className="space-y-3">
                <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-800">
                      介護専門用語ミニ辞書
                    </span>
                    <span className="font-bold text-teal-700">
                      覚えた {learnedTerms.size} / {GLOSSARY_TERMS.length}
                    </span>
                  </div>
                  <div className="relative">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={glossarySearch}
                      onChange={(e) => setGlossarySearch(e.target.value)}
                      placeholder="日本語・ひらがな・インドネシア語で検索..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-teal-600 focus:bg-white"
                    />
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto pb-0.5">
                    {glossaryCategories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setGlossaryCat(cat)}
                        className={`whitespace-nowrap px-3 py-1 rounded-full text-xs font-semibold cursor-pointer ${
                          glossaryCat === cat
                            ? "bg-teal-700 text-white"
                            : "bg-slate-50 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {filteredGlossary.map((t) => {
                    const learned = learnedTerms.has(t.key);
                    return (
                      <div
                        key={t.key}
                        className={`rounded-2xl bg-white border p-4 space-y-2 ${
                          learned ? "border-emerald-400" : "border-slate-200/80"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <span className="text-xs text-slate-400">
                              {t.category}
                            </span>
                            <div className="flex items-baseline gap-2 flex-wrap">
                              <span className="text-base font-bold text-slate-900">
                                {t.ja}
                              </span>
                              <span className="text-xs text-slate-500">
                                {t.reading}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-teal-700 mt-0.5">
                              {t.id}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakJapanese(t.ja, 0.85)}
                              className="p-2 rounded-full bg-slate-50 border border-slate-200 text-slate-600 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleLearnedTerm(t.key)}
                              className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                                learned
                                  ? "bg-emerald-600 text-white"
                                  : "bg-slate-50 text-slate-600 border border-slate-200"
                              }`}
                            >
                              {learned ? "覚えた" : "未習得"}
                            </button>
                          </div>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed pt-2 border-t border-slate-100">
                          {t.descJa}
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          {t.descId}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>
        )}
      </main>

      {/* Fixed Mobile Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40"
        aria-label="ボトムナビゲーション"
      >
        <div className="max-w-lg mx-auto bg-white/95 backdrop-blur border-t border-slate-200/80 px-2 py-1.5">
          <div className="grid grid-cols-4 gap-1">
            {(
              [
                ["home", "ホーム", Home],
                ["ox", "〇×", CheckCircle2],
                ["past", "過去問", BookOpen],
                ["guide", "ガイド", Compass],
              ] as const
            ).map(([key, label, Icon]) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setTab(key);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-xs transition-colors cursor-pointer ${
                    active
                      ? "text-teal-700 font-bold bg-teal-50/70"
                      : "text-slate-500 font-medium hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-5 h-5 mb-0.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Tappable Term Dictionary Modal */}
      {activeTerm && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
          onClick={() => setActiveTermKey(null)}
        >
          <div
            className="w-full max-w-sm rounded-3xl bg-white border border-slate-200 p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-teal-700">
                  ミニ用語辞書 • Kamus Mini
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  {activeTerm.ja}
                </h3>
                <p className="text-xs text-slate-500">{activeTerm.reading}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTermKey(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 space-y-2">
              <p className="text-xs font-semibold text-slate-400">
                Bahasa Indonesia
              </p>
              <p className="text-sm font-bold text-teal-700">{activeTerm.id}</p>
              <p className="text-xs text-slate-800 leading-relaxed pt-2 border-t border-slate-200">
                {activeTerm.descJa}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                {activeTerm.descId}
              </p>
            </div>

            <button
              type="button"
              onClick={() => speakJapanese(activeTerm.ja, 0.85)}
              className="w-full py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" /> 発音を聞く（Dengar）
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
