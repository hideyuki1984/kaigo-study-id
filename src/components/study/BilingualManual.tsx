"use client";

import { RubyText } from "@/components/study/RubyText";

interface BilingualManualProps {
  showRuby: boolean;
  onSelectTerm: (termKey: string) => void;
}

export function BilingualManual({ showRuby, onSelectTerm }: BilingualManualProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-2">
        <span className="inline-block text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full">
          PANDUAN BELAJAR • 外国人スタッフ向け学習マニュアル
        </span>
        <h2 className="text-lg font-bold text-slate-900">
          <RubyText
            text="介護福祉士 合格への学習ガイド"
            showRuby={showRuby}
            onSelectTerm={onSelectTerm}
          />
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          毎日5分ずつ続けるだけで、漢字と日本の介護制度がしっかり身につきます！<br />
          Belajar 5 menit setiap hari secara konsisten adalah kunci utama lulus ujian nasional Kaigo Fukushishi.
        </p>
      </div>

      {/* Step 1 */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
            1
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              アプリの便利な使い方
            </h3>
            <p className="text-xs text-slate-500">Cara Menggunakan Fitur Aplikasi</p>
          </div>
        </div>
        <div className="space-y-2.5 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <p className="font-bold text-slate-800">① 右上の「ルビ」「ID」ボタン</p>
            <p className="text-slate-600 leading-relaxed">
              漢字のふりがな（ルビ）とインドネシア語ヒントをいつでもON/OFFできます。<br />
              Tekan tombol <strong>ルビ</strong> (furigana) dan <strong>ID</strong> (Bahasa Indonesia) kapan saja.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <p className="font-bold text-slate-800">② 点線の言葉をタップ（ミニ辞書）</p>
            <p className="text-slate-600 leading-relaxed">
              点線がついた専門用語をタップすると、インドネシア語の意味と音声発音が出ます。<br />
              Ketuk kata bergaris titik untuk melihat arti Bahasa Indonesia dan mendengarkan suaranya.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <p className="font-bold text-slate-800">③ 音声読み上げ（ふつう／ゆっくり）</p>
            <p className="text-slate-600 leading-relaxed">
              耳から聞きながら読むと、難しい漢字の読み方も自然に覚えられます。<br />
              Gunakan fitur audio pelan agar lebih cepat hafal bacaan kanji dan istilah medis.
            </p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <p className="font-bold text-slate-800">④ スマホの「ホーム画面に追加」（PWA）</p>
            <p className="text-slate-600 leading-relaxed">
              Safariの共有ボタンまたはChromeメニューから「ホーム画面に追加」すると、アプリのようにワンタップで開けます。<br />
              Pilih &ldquo;Add to Home Screen&rdquo; agar mudah dibuka seperti aplikasi biasa.
            </p>
          </div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
            2
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              シフト勤務でも続く！1日5分ルーティン
            </h3>
            <p className="text-xs text-slate-500">Rutinitas Belajar 5 Menit di Sela Shift</p>
          </div>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex gap-3 p-3.5 rounded-2xl bg-slate-50">
            <span className="font-bold text-teal-700 w-16 shrink-0">通勤・朝</span>
            <div>
              <p className="font-bold text-slate-800">〇×一問一答を 5問（約2分）</p>
              <p className="text-slate-500 mt-0.5">Jawab 5 soal Benar/Salah saat perjalanan ke tempat kerja.</p>
            </div>
          </div>
          <div className="flex gap-3 p-3.5 rounded-2xl bg-slate-50">
            <span className="font-bold text-teal-700 w-16 shrink-0">休憩時間</span>
            <div>
              <p className="font-bold text-slate-800">公式過去問（5択）を 2問（約2分）</p>
              <p className="text-slate-500 mt-0.5">Coba 2 soal asli 5 pilihan saat jam istirahat.</p>
            </div>
          </div>
          <div className="flex gap-3 p-3.5 rounded-2xl bg-slate-50">
            <span className="font-bold text-teal-700 w-16 shrink-0">寝る前</span>
            <div>
              <p className="font-bold text-slate-800">間違えた問題と用語を3つ復習（約1分）</p>
              <p className="text-slate-500 mt-0.5">Ulangi soal yang salah &amp; hafalkan 3 kosakata baru sebelum tidur.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
            3
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              介護福祉士国家試験のルールを知ろう
            </h3>
            <p className="text-xs text-slate-500">Info Penting Ujian Nasional</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <p className="text-slate-500">出題数と合格基準</p>
            <p className="text-sm font-bold text-slate-900">全125問（5択）</p>
            <p className="text-slate-500">総得点60%程度＋全11科目群で得点</p>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-50 space-y-1">
            <p className="text-slate-500">パート合格制度</p>
            <p className="text-sm font-bold text-slate-900">A・B・C の3パート</p>
            <p className="text-slate-500">合格したパートは翌年・翌々年免除</p>
          </div>
        </div>
        <div className="p-3.5 rounded-2xl bg-teal-50/70 border border-teal-100 text-xs leading-relaxed space-y-1">
          <p className="font-bold text-teal-900">外国人受験者向けの配慮（Dukungan Peserta Asing）</p>
          <p className="text-slate-700">
            本番試験ではすべての漢字に<strong>ふりがな</strong>が付いた問題用紙を使用できます。普段から「ルビON」で読みながら、専門用語の意味を覚えていきましょう。
          </p>
          <p className="text-slate-500">
            Pada ujian resmi tersedia soal dengan furigana penuh. Biasakan berlatih membaca memakai fitur ルビ ON.
          </p>
        </div>
      </div>

      {/* Step 4 */}
      <div className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-3">
        <div className="flex items-center gap-3">
          <span className="w-7 h-7 rounded-full bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0">
            4
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              試験で点が伸びる 4つの攻略ポイント
            </h3>
            <p className="text-xs text-slate-500">4 Rahasia Menjawab Soal dengan Tepat</p>
          </div>
        </div>
        <ul className="space-y-2.5 text-xs leading-relaxed">
          <li className="p-3.5 rounded-2xl bg-slate-50">
            <strong className="text-slate-900">① 問題文の最後「適切」か「誤り」かを必ず確認</strong>
            <p className="text-slate-500 mt-0.5">Selalu cek akhir pertanyaan: diminta jawaban yang TEPAT (適切/正しい) atau yang SALAH (誤り).</p>
          </li>
          <li className="p-3.5 rounded-2xl bg-slate-50">
            <strong className="text-slate-900">②「必ず」「〜だけ」「一切不要」は不正解になりやすい</strong>
            <p className="text-slate-500 mt-0.5">Pilihan dengan kata terlalu ekstrem (&ldquo;selalu / hanya / sama sekali tidak&rdquo;) sering kali salah.</p>
          </li>
          <li className="p-3.5 rounded-2xl bg-slate-50">
            <strong className="text-slate-900">③ 迷ったら「利用者を否定しない・共感する・自立を支える」</strong>
            <p className="text-slate-500 mt-0.5">Jawaban benar dalam kaigo selalu menghormati keinginan pengguna, berempati, dan mendukung kemandirian.</p>
          </li>
          <li className="p-3.5 rounded-2xl bg-slate-50">
            <strong className="text-slate-900">④「社会の理解」はインドネシア語で仕組みを理解してから暗記</strong>
            <p className="text-slate-500 mt-0.5">Sistem asuransi &amp; hukum Jepang tidak ada di Indonesia—pahami dulu konsepnya lewat penjelasan Bahasa Indonesia.</p>
          </li>
        </ul>
      </div>
    </div>
  );
}
