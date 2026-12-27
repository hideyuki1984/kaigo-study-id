"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardPaste,
  Copy,
  Download,
  Heart,
  KeyRound,
  LogOut,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  UserCheck,
  UserX,
  Users,
} from "lucide-react";
import { DATASET_COUNTS } from "@/data";
import {
  buildStudentInviteUrl,
  importEffortReportText,
  loadSession,
  loadStore,
  saveSession,
  saveStore,
  simpleHash,
  summarizeStoredStudent,
  type StoredStudent,
} from "@/lib/local-store";
import { getPartForCategory, type CategoryName, type StudentSummary } from "@/types/study";
import { WeekEffortDots } from "@/components/study/WeekEffortDots";

function generateSimplePassword(): string {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let out = "";
  for (let i = 0; i < 8; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
}

const SAMPLE_IMPORT_JSON = JSON.stringify(
  {
    questions: [
      {
        examRound: 39,
        examLabel: "第39回（令和8年度）",
        number: 1,
        category: "介護の基本",
        questionText: "ここに試験センター公開の問題文をそのまま入力します。",
        choices: ["選択肢1", "選択肢2", "選択肢3", "選択肢4", "選択肢5"],
        officialAnswers: [1],
        pointId: "Poin penjelasan Bahasa Indonesia (opsional)",
      },
    ],
  },
  null,
  2
);

export function AdminDashboard() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [adminName, setAdminName] = useState("管理者");
  const [adminLoginId, setAdminLoginId] = useState("admin");
  const [storedStudents, setStoredStudents] = useState<StoredStudent[]>([]);
  const [summaries, setSummaries] = useState<StudentSummary[]>([]);
  const [customCount, setCustomCount] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Create Student
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newUnit, setNewUnit] = useState("");
  const [newTarget, setNewTarget] = useState("第39回受験予定");
  const [newLoginId, setNewLoginId] = useState("");
  const [newPassword, setNewPassword] = useState(() => generateSimplePassword());
  const [issuedBanner, setIssuedBanner] = useState<{
    displayName: string;
    loginId: string;
    password: string;
    inviteUrl: string;
  } | null>(null);

  // Admin credential change
  const [showAdminConfig, setShowAdminConfig] = useState(false);
  const [editAdminId, setEditAdminId] = useState("");
  const [editAdminPw, setEditAdminPw] = useState("");
  const [editAdminName, setEditAdminName] = useState("");

  // Import student effort report
  const [showReportImport, setShowReportImport] = useState(false);
  const [reportInput, setReportInput] = useState("");

  // Password reset
  const [resetTargetId, setResetTargetId] = useState<string | null>(null);
  const [resetPasswordInput, setResetPasswordInput] = useState("");

  // Cheer message draft
  const [cheerDraft, setCheerDraft] = useState<Record<string, { ja: string; id: string }>>({});

  // Custom question JSON import
  const [showQImport, setShowQImport] = useState(false);
  const [qImportText, setQImportText] = useState("");

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const refresh = useCallback(() => {
    const session = loadSession();
    if (!session || session.role !== "ADMIN") {
      router.replace("/login/");
      return;
    }
    const store = loadStore();
    setAdminName(store.admin.displayName);
    setAdminLoginId(store.admin.loginId);
    setEditAdminId(store.admin.loginId);
    setEditAdminName(store.admin.displayName);
    setStoredStudents([...store.students]);
    const list = store.students.map(summarizeStoredStudent);
    setSummaries(list);
    setCustomCount(store.customQuestions.length);
    if (!expandedId && list.length > 0) setExpandedId(list[0].id);
    setReady(true);
  }, [router, expandedId]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  function handleCreateStudent(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const cleanId = newLoginId.trim();
    if (!/^[a-zA-Z0-9._-]{3,40}$/.test(cleanId)) {
      setErrorMsg("ログインIDは3〜40文字の半角英数字（. _ - 可）にしてください。");
      return;
    }
    if (newPassword.length < 4) {
      setErrorMsg("パスワードは4文字以上にしてください。");
      return;
    }
    const store = loadStore();
    if (
      cleanId === store.admin.loginId ||
      store.students.some((s) => s.loginId === cleanId)
    ) {
      setErrorMsg(`ログインID「${cleanId}」はすでに使用されています。`);
      return;
    }

    const created: StoredStudent = {
      id: `stu-${Date.now()}`,
      loginId: cleanId,
      passwordHash: simpleHash(newPassword),
      displayName: newName.trim(),
      unit: newUnit.trim(),
      targetExam: newTarget.trim() || "第39回受験予定",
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

    store.students.unshift(created);
    saveStore(store);

    const inviteUrl = buildStudentInviteUrl(created);
    setIssuedBanner({
      displayName: created.displayName,
      loginId: created.loginId,
      password: newPassword,
      inviteUrl,
    });
    setNewName("");
    setNewUnit("");
    setNewLoginId("");
    setNewPassword(generateSimplePassword());
    setShowCreateForm(false);
    setExpandedId(created.id);
    refresh();
    notify(`${created.displayName} さんのID・PWを発行しました`);
  }

  function handleResetPassword(student: StudentSummary) {
    const pw = resetPasswordInput.trim();
    if (pw.length < 4) {
      setErrorMsg("パスワードは4文字以上にしてください。");
      return;
    }
    setErrorMsg(null);
    const store = loadStore();
    const target = store.students.find((s) => s.id === student.id);
    if (!target) return;
    target.passwordHash = simpleHash(pw);
    saveStore(store);

    setIssuedBanner({
      displayName: target.displayName,
      loginId: target.loginId,
      password: pw,
      inviteUrl: buildStudentInviteUrl(target),
    });
    setResetTargetId(null);
    setResetPasswordInput("");
    refresh();
    notify(`${target.displayName} さんのパスワードを再設定しました`);
  }

  function handleToggleActive(student: StudentSummary) {
    const store = loadStore();
    const target = store.students.find((s) => s.id === student.id);
    if (!target) return;
    target.isActive = !target.isActive;
    saveStore(store);
    refresh();
    notify(
      target.isActive
        ? `${target.displayName} さんを再開しました`
        : `${target.displayName} さんを一時停止しました`
    );
  }

  function handleDeleteStudent(student: StudentSummary) {
    if (!window.confirm(`${student.displayName} さん（ID: ${student.loginId}）を削除しますか？`)) {
      return;
    }
    const store = loadStore();
    store.students = store.students.filter((s) => s.id !== student.id);
    saveStore(store);
    refresh();
    notify(`${student.displayName} さんを削除しました`);
  }

  function handleSendCheer(student: StudentSummary, ja: string, idText: string) {
    const store = loadStore();
    const target = store.students.find((s) => s.id === student.id);
    if (!target) return;
    target.cheerMessageJa = ja;
    target.cheerMessageId = idText || null;
    target.cheerFrom = store.admin.displayName;
    target.cheerUpdatedAt = new Date().toISOString();
    saveStore(store);
    refresh();

    const inviteUrl = buildStudentInviteUrl(target);
    navigator.clipboard?.writeText(
      `【応援メッセージが届きました！】\n${ja}\n${idText}\n▼下のリンクから開いてね\n${inviteUrl}`
    );
    notify(`${target.displayName} さんへ応援を保存＆共有リンクをコピーしました`);
  }

  function handleSaveAdminConfig(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    const id = editAdminId.trim();
    if (id.length < 3) {
      setErrorMsg("管理者IDは3文字以上にしてください。");
      return;
    }
    const store = loadStore();
    store.admin.loginId = id;
    store.admin.displayName = editAdminName.trim() || "管理者";
    if (editAdminPw.trim()) {
      if (editAdminPw.trim().length < 4) {
        setErrorMsg("新しい管理者パスワードは4文字以上にしてください。");
        return;
      }
      store.admin.passwordHash = simpleHash(editAdminPw.trim());
    }
    saveStore(store);
    saveSession({
      role: "ADMIN",
      loginId: store.admin.loginId,
      displayName: store.admin.displayName,
    });
    setEditAdminPw("");
    setShowAdminConfig(false);
    refresh();
    notify("管理者アカウント設定を更新しました");
  }

  function handleImportReport() {
    setErrorMsg(null);
    const res = importEffortReportText(reportInput);
    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    setReportInput("");
    setShowReportImport(false);
    refresh();
    notify(`${res.studentName} さんの最新学習努力を取り込みました！`);
  }

  function handleImportQuestions() {
    setErrorMsg(null);
    try {
      const parsed = JSON.parse(qImportText);
      const arr = Array.isArray(parsed.questions) ? parsed.questions : [];
      if (arr.length === 0) {
        setErrorMsg("questions 配列が見つかりません。");
        return;
      }
      const store = loadStore();
      let added = 0;
      for (const item of arr) {
        if (item.questionText && Array.isArray(item.choices) && item.choices.length === 5) {
          const cat = (item.category || "介護の基本") as CategoryName;
          const qKey = `custom-${item.examRound || 39}-${item.number || Date.now()}`;
          store.customQuestions = store.customQuestions.filter((x) => x.id !== qKey);
          store.customQuestions.push({
            id: qKey,
            examRound: item.examRound || 39,
            examLabel: item.examLabel || "追加過去問",
            part: getPartForCategory(cat) || "Aパート",
            number: item.number || added + 1,
            category: cat,
            caseText: item.caseText,
            questionText: item.questionText,
            choices: item.choices,
            answerIndices: (item.officialAnswers || [1]).map((n: number) => n - 1),
            pointId: item.pointId,
            isCustom: true,
          });
          added++;
        }
      }
      saveStore(store);
      setQImportText("");
      setShowQImport(false);
      refresh();
      notify(`過去問を ${added}問 追加しました`);
    } catch {
      setErrorMsg("JSON形式を確認してください。");
    }
  }

  function handleExportCsv() {
    const headers = [
      "氏名",
      "ログインID",
      "配属",
      "受験予定",
      "状態",
      "努力ランク",
      "直近7日学習日数",
      "今週解答数",
      "連続日数",
      "累計解答数",
      "正答率(%)",
      "苦手分野",
      "最終学習日",
    ];
    const rows = summaries.map((s) => [
      s.displayName,
      s.loginId,
      s.unit,
      s.targetExam,
      s.isActive ? "有効" : "停止中",
      `${s.effortRank.grade}(${s.effortRank.label})`,
      `${s.activeDays7}/7日`,
      s.weeklyQuestions,
      s.streakDays,
      s.totalAttempts,
      s.accuracy,
      s.weakestCategory,
      s.lastStudyDate ?? "未学習",
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kaigo_effort_report_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("Excel対応CSVをダウンロードしました");
  }

  function copyCredentials(banner: {
    displayName: string;
    loginId: string;
    password: string;
    inviteUrl: string;
  }) {
    const text = [
      `【Kaigo Study ID ログイン案内】`,
      `お名前: ${banner.displayName}`,
      `ID: ${banner.loginId}`,
      `パスワード: ${banner.password}`,
      `▼スマホで下のリンクを開いてログインしてね`,
      banner.inviteUrl,
    ].join("\n");
    navigator.clipboard?.writeText(text);
    notify("招待リンク・ID・パスワードをコピーしました！");
  }

  function handleLogout() {
    saveSession(null);
    router.push("/login/");
  }

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">
        読み込み中...
      </div>
    );
  }

  const activeStudents = summaries.filter((s) => s.isActive);
  const highEffortCount = activeStudents.filter(
    (s) => s.effortRank.grade === "S" || s.effortRank.grade === "A"
  ).length;
  const totalWeeklyQs = activeStudents.reduce(
    (sum, s) => sum + s.weeklyQuestions,
    0
  );
  const avgDays =
    activeStudents.length > 0
      ? (
          activeStudents.reduce((sum, s) => sum + s.activeDays7, 0) /
          activeStudents.length
        ).toFixed(1)
      : "0.0";

  return (
    <div className="min-h-screen bg-[#f6f9f8]">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-bold text-slate-900 truncate">
                Kaigo Study ID 管理画面
              </h1>
              <p className="text-xs text-slate-500 truncate">
                {adminName}（ID: {adminLoginId}）• 受講生ID/PW＆努力モニタリング
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/"
              className="px-3 py-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 text-xs font-bold hover:bg-teal-100 flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">学習画面を見る</span>
            </Link>
            <button
              type="button"
              onClick={() => setShowAdminConfig((v) => !v)}
              className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 cursor-pointer"
              title="管理者ID・パスワード設定"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900 cursor-pointer"
              title="ログアウト"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        {toast && (
          <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
            <Check className="w-4 h-4 text-emerald-400" />
            {toast}
          </div>
        )}

        {errorMsg && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-800 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Admin Credential Change Card */}
        {showAdminConfig && (
          <form
            onSubmit={handleSaveAdminConfig}
            className="rounded-3xl bg-white border border-slate-300 p-5 shadow-xs space-y-3.5 text-xs"
          >
            <h2 className="text-sm font-bold text-slate-900">
              管理者アカウント（ID・パスワード）の変更
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">管理者表示名</label>
                <input
                  type="text"
                  value={editAdminName}
                  onChange={(e) => setEditAdminName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">管理者ID</label>
                <input
                  type="text"
                  required
                  value={editAdminId}
                  onChange={(e) => setEditAdminId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">
                  新パスワード（変更時のみ）
                </label>
                <input
                  type="text"
                  value={editAdminPw}
                  onChange={(e) => setEditAdminPw(e.target.value)}
                  placeholder="空欄なら変更なし"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-mono"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAdminConfig(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold cursor-pointer"
              >
                閉じる
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-teal-700 text-white font-bold cursor-pointer"
              >
                保存する
              </button>
            </div>
          </form>
        )}

        {/* Issued Credentials Banner */}
        {issuedBanner && (
          <div className="rounded-3xl bg-teal-700 text-white p-5 shadow-sm space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-teal-100 font-bold">
                  受講生アカウント＆スマホ招待リンクを発行しました！
                </p>
                <h2 className="text-base font-bold mt-0.5">
                  {issuedBanner.displayName} さん
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIssuedBanner(null)}
                className="text-xs text-teal-100 underline cursor-pointer"
              >
                閉じる
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-white/10 rounded-2xl p-3.5 text-sm">
              <div>
                <span className="text-xs text-teal-100 block">ログインID</span>
                <strong className="font-mono text-base">{issuedBanner.loginId}</strong>
              </div>
              <div>
                <span className="text-xs text-teal-100 block">パスワード</span>
                <strong className="font-mono text-base">{issuedBanner.password}</strong>
              </div>
            </div>
            <button
              type="button"
              onClick={() => copyCredentials(issuedBanner)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white text-teal-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-teal-50"
            >
              <Copy className="w-4 h-4" />
              招待リンク・ID・パスワードをまとめてコピー（LINE等に貼付）
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
            <p className="text-xs text-slate-500">登録受講生</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
              {activeStudents.length}
              <span className="text-xs font-normal text-slate-500 ml-1">名</span>
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
            <p className="text-xs text-slate-500">コツコツ継続（S/A）</p>
            <p className="text-2xl font-extrabold text-teal-700 tabular-nums mt-1">
              {highEffortCount}
              <span className="text-xs font-normal text-slate-500 ml-1">
                /{activeStudents.length}名
              </span>
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
            <p className="text-xs text-slate-500">週平均 学習日数</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
              {avgDays}
              <span className="text-xs font-normal text-slate-500 ml-1">日</span>
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
            <p className="text-xs text-slate-500">今週の総解答数</p>
            <p className="text-2xl font-extrabold text-slate-900 tabular-nums mt-1">
              {totalWeeklyQs}
              <span className="text-xs font-normal text-slate-500 ml-1">問</span>
            </p>
          </div>
        </section>

        {/* Action Toolbar */}
        <section className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCreateForm((v) => !v)}
            className="px-4 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold shadow-xs hover:bg-teal-800 flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            受講生ID・PWを発行
          </button>
          <button
            type="button"
            onClick={() => setShowReportImport((v) => !v)}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-teal-300 text-teal-800 text-xs font-bold hover:bg-teal-50 flex items-center gap-1.5 cursor-pointer"
          >
            <ClipboardPaste className="w-4 h-4" />
            学習報告を取り込む
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:border-teal-500 flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            CSV出力
          </button>
          <button
            type="button"
            onClick={() => setShowQImport((v) => !v)}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:border-teal-500 flex items-center gap-1.5 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            過去問追加（現在 {DATASET_COUNTS.pastTotal + customCount}問＋〇×{DATASET_COUNTS.oxTotal}問）
          </button>
        </section>

        {/* Report Import Panel */}
        {showReportImport && (
          <div className="rounded-3xl bg-white border-2 border-teal-600 p-5 shadow-xs space-y-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                受講生から届いた学習報告を取り込む
              </h2>
              <p className="text-xs text-slate-500">
                受講生がLINE等で送ってきた「KAIGO-REPORT:...」を含むメッセージをそのまま貼り付けると、7日間ヒートマップと成績が即時更新されます。
              </p>
            </div>
            <textarea
              rows={4}
              value={reportInput}
              onChange={(e) => setReportInput(e.target.value)}
              placeholder="受講生から届いた学習報告メッセージをそのまま貼り付け..."
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:outline-none focus:border-teal-600"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowReportImport(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold cursor-pointer"
              >
                閉じる
              </button>
              <button
                type="button"
                onClick={handleImportReport}
                className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer"
              >
                取り込んでグラフを更新
              </button>
            </div>
          </div>
        )}

        {/* Create Student Form */}
        {showCreateForm && (
          <form
            onSubmit={handleCreateStudent}
            className="rounded-3xl bg-white border-2 border-teal-600 p-5 shadow-sm space-y-4"
          >
            <div>
              <h2 className="text-base font-bold text-slate-900">
                新しい受講生アカウントを発行
              </h2>
              <p className="text-xs text-slate-500">
                発行される「招待リンク＋ID＋パスワード」をLINE等で渡すと、受講生のスマホにアカウントが自動設定されます。
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">氏名 *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="例：Budi（ブディ）"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">配属 *</label>
                <input
                  type="text"
                  required
                  value={newUnit}
                  onChange={(e) => setNewUnit(e.target.value)}
                  placeholder="例：3階ユニット"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">受験目標</label>
                <input
                  type="text"
                  value={newTarget}
                  onChange={(e) => setNewTarget(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-600 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">ログインID（半角英数字）*</label>
                <input
                  type="text"
                  required
                  value={newLoginId}
                  onChange={(e) => setNewLoginId(e.target.value)}
                  placeholder="例：budi02"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono focus:bg-white focus:border-teal-600 focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-slate-700">初期パスワード（4文字以上）*</label>
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="flex-1 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 font-mono focus:bg-white focus:border-teal-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setNewPassword(generateSimplePassword())}
                    className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> 生成
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold cursor-pointer"
              >
                キャンセル
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-teal-700 text-white text-xs font-bold hover:bg-teal-800 cursor-pointer"
              >
                アカウントを発行する
              </button>
            </div>
          </form>
        )}

        {/* Custom Question Import */}
        {showQImport && (
          <div className="rounded-3xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-slate-900">
                公式過去問JSONインポート
              </h2>
              <button
                type="button"
                onClick={() => setQImportText(SAMPLE_IMPORT_JSON)}
                className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer"
              >
                ひな形を入力
              </button>
            </div>
            <textarea
              rows={5}
              value={qImportText}
              onChange={(e) => setQImportText(e.target.value)}
              placeholder='{"questions":[...]}'
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 font-mono text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowQImport(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold cursor-pointer"
              >
                閉じる
              </button>
              <button
                type="button"
                onClick={handleImportQuestions}
                className="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold cursor-pointer"
              >
                過去問を取り込む
              </button>
            </div>
          </div>
        )}

        {/* Student Effort Cards */}
        <section className="space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h2 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-teal-700" />
              受講生一覧（日々の努力＆理解度）
            </h2>
            <span className="text-xs text-slate-500">
              努力ランク（S/A/B/C）は直近7日間の学習日数・解答数から判定
            </span>
          </div>

          <div className="space-y-3">
            {summaries.map((s) => {
              const rawStu = storedStudents.find((x) => x.id === s.id);
              const isExpanded = expandedId === s.id;
              const rankCls =
                s.effortRank.grade === "S"
                  ? "bg-emerald-600 text-white"
                  : s.effortRank.grade === "A"
                  ? "bg-teal-700 text-white"
                  : s.effortRank.grade === "B"
                  ? "bg-amber-500 text-white"
                  : "bg-rose-600 text-white";
              const draft = cheerDraft[s.id] ?? { ja: "", id: "" };

              let coachingNote = "";
              if (s.effortRank.grade === "S" && s.accuracy < 60) {
                coachingNote = `正答率はまだ${s.accuracy}%ですが、週${s.activeDays7}日・${s.weeklyQuestions}問も毎日頑張っています！まず日々の努力を褒めて、「${s.weakestCategory}」を一緒に復習すると伸びやすいです。`;
              } else if (s.effortRank.grade === "S") {
                coachingNote = `週${s.activeDays7}日・${s.weeklyQuestions}問と素晴らしい継続力！正答率も${s.accuracy}%で順調です。`;
              } else if (s.effortRank.grade === "C") {
                coachingNote =
                  "直近1週間の学習記録がありません。「通勤中に〇×を3問だけやってみよう」と気軽に声かけするのがおすすめです。";
              } else {
                coachingNote = `週${s.activeDays7}日の良いペースです。「${s.weakestCategory}」の苦手を一緒に確認するとさらに安定します。`;
              }

              return (
                <div
                  key={s.id}
                  className={`rounded-3xl bg-white border shadow-xs overflow-hidden ${
                    s.isActive ? "border-slate-200/80" : "border-slate-200 opacity-65"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : s.id)}
                    className="w-full text-left p-4 sm:p-5 space-y-3.5 hover:bg-slate-50/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-base font-bold text-slate-900">
                            {s.displayName}
                          </span>
                          <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${rankCls}`}>
                            努力 {s.effortRank.grade}・{s.effortRank.label}
                          </span>
                          {!s.isActive && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 text-slate-600 font-bold">
                              停止中
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500">
                          ID: <span className="font-mono font-semibold text-slate-700">{s.loginId}</span> •{" "}
                          {s.unit} • 連続{s.streakDays}日 • 正答率{" "}
                          <strong className="text-slate-800">{s.accuracy}%</strong>
                        </p>
                      </div>
                      <div className="text-slate-400 shrink-0 mt-1">
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="text-slate-500">直近7日間の学習量（問/日）</span>
                        <span className="font-bold text-slate-800 tabular-nums">
                          週 {s.activeDays7}日 / 計 {s.weeklyQuestions}問（累計 {s.totalAttempts}問）
                        </span>
                      </div>
                      <WeekEffortDots dailyCounts={s.dailyCounts} compact />
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-slate-100 bg-slate-50/70 space-y-4 text-xs">
                      <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 space-y-1">
                        <p className="font-bold text-teal-800">日々の努力＆フォロー提案</p>
                        <p className="text-slate-700 leading-relaxed">{coachingNote}</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 space-y-2">
                        <p className="font-bold text-slate-800">
                          分野別 正答率（弱点：{s.weakestCategory}）
                        </p>
                        {s.categoryStats.length === 0 ? (
                          <p className="text-slate-400">まだ解答履歴がありません。</p>
                        ) : (
                          <div className="space-y-1.5">
                            {s.categoryStats.map((c) => (
                              <div key={c.category} className="flex items-center gap-2.5">
                                <span className="w-36 truncate text-slate-600">{c.category}</span>
                                <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                                  <div
                                    className={`h-full ${c.accuracy >= 60 ? "bg-emerald-500" : "bg-rose-500"}`}
                                    style={{ width: `${c.accuracy}%` }}
                                  />
                                </div>
                                <span className="w-20 text-right font-semibold tabular-nums text-slate-700">
                                  {c.correct}/{c.correct + c.wrong} ({c.accuracy}%)
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 space-y-2.5">
                        <p className="font-bold text-slate-800 flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5 text-teal-700" />
                          応援メッセージを送る（保存＋LINE共有リンクをコピー）
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleSendCheer(
                                s,
                                "毎日コツコツ頑張ってるの見てるよ！その調子で合格しよう！",
                                "Saya melihat usaha kerasmu setiap hari! Hebat sekali, semangat terus!"
                              )
                            }
                            className="py-2 px-3 rounded-xl bg-teal-50 text-teal-900 border border-teal-200 font-semibold hover:bg-teal-100 cursor-pointer text-left"
                          >
                            👏 毎日コツコツすごいね！（日/ID）
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleSendCheer(
                                s,
                                "忙しいと思うけど、まずは1日3問から一緒に続けよう！",
                                "Pasti sibuk kerja, yuk mulai pelan-pelan dari 3 soal sehari ya!"
                              )
                            }
                            className="py-2 px-3 rounded-xl bg-slate-50 text-slate-800 border border-slate-200 font-semibold hover:bg-slate-100 cursor-pointer text-left"
                          >
                            🔥 1日3問から頑張ろう！（日/ID）
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                          <input
                            type="text"
                            value={draft.ja}
                            onChange={(e) =>
                              setCheerDraft((prev) => ({
                                ...prev,
                                [s.id]: { ...draft, ja: e.target.value },
                              }))
                            }
                            placeholder="自由メッセージ（日本語）"
                            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                          />
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={draft.id}
                              onChange={(e) =>
                                setCheerDraft((prev) => ({
                                  ...prev,
                                  [s.id]: { ...draft, id: e.target.value },
                                }))
                              }
                              placeholder="インドネシア語訳（任意）"
                              className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200"
                            />
                            <button
                              type="button"
                              disabled={!draft.ja.trim()}
                              onClick={() => {
                                handleSendCheer(s, draft.ja.trim(), draft.id.trim());
                                setCheerDraft((prev) => ({ ...prev, [s.id]: { ja: "", id: "" } }));
                              }}
                              className="px-3 py-2 rounded-xl bg-teal-700 text-white font-bold disabled:opacity-40 cursor-pointer"
                            >
                              送信
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 space-y-2.5">
                        <p className="font-bold text-slate-800">アカウント・パスワード管理</p>
                        {resetTargetId === s.id ? (
                          <div className="flex flex-wrap gap-2">
                            <input
                              type="text"
                              value={resetPasswordInput}
                              onChange={(e) => setResetPasswordInput(e.target.value)}
                              placeholder="新しいパスワード（4文字以上）"
                              className="flex-1 min-w-[160px] px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-mono"
                            />
                            <button
                              type="button"
                              onClick={() => setResetPasswordInput(generateSimplePassword())}
                              className="px-3 py-2 rounded-xl bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                            >
                              自動生成
                            </button>
                            <button
                              type="button"
                              onClick={() => handleResetPassword(s)}
                              className="px-3.5 py-2 rounded-xl bg-teal-700 text-white font-bold cursor-pointer"
                            >
                              保存
                            </button>
                            <button
                              type="button"
                              onClick={() => setResetTargetId(null)}
                              className="px-3 py-2 rounded-xl bg-slate-100 text-slate-600 cursor-pointer"
                            >
                              取消
                            </button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {rawStu && (
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText(buildStudentInviteUrl(rawStu));
                                  notify(`${s.displayName} さんのスマホ招待リンクをコピーしました`);
                                }}
                                className="px-3 py-2 rounded-xl bg-teal-50 text-teal-800 border border-teal-200 font-semibold flex items-center gap-1.5 cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                招待リンクをコピー
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setResetTargetId(s.id);
                                setResetPasswordInput(generateSimplePassword());
                              }}
                              className="px-3 py-2 rounded-xl bg-slate-100 text-slate-800 font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              <KeyRound className="w-3.5 h-3.5" />
                              パスワード再設定
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleActive(s)}
                              className="px-3 py-2 rounded-xl bg-slate-100 text-slate-800 font-semibold flex items-center gap-1.5 cursor-pointer"
                            >
                              {s.isActive ? (
                                <>
                                  <UserX className="w-3.5 h-3.5" /> 一時停止
                                </>
                              ) : (
                                <>
                                  <UserCheck className="w-3.5 h-3.5" /> 再開
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteStudent(s)}
                              className="px-3 py-2 rounded-xl bg-rose-50 text-rose-700 font-semibold flex items-center gap-1.5 cursor-pointer ml-auto"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> 削除
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
