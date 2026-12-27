import { GLOSSARY_TERMS } from "@/data/glossary";
import { RUBY_DICT } from "@/data/ruby-dict";

export type TextToken =
  | { type: "text"; text: string }
  | { type: "ruby"; text: string; reading: string; termKey?: string };

// 専門用語とルビ辞書を統合した最長一致テーブルを構築
interface DictEntry {
  word: string;
  reading: string;
  termKey?: string;
}

const MERGED_ENTRIES: DictEntry[] = (() => {
  const map = new Map<string, DictEntry>();
  for (const [word, reading] of Object.entries(RUBY_DICT)) {
    map.set(word, { word, reading });
  }
  for (const term of GLOSSARY_TERMS) {
    map.set(term.ja, {
      word: term.ja,
      reading: term.reading,
      termKey: term.key,
    });
  }
  return Array.from(map.values()).sort((a, b) => b.word.length - a.word.length);
})();

const ESCAPED_PATTERN = MERGED_ENTRIES.map((e) =>
  e.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
).join("|");

const ENTRY_MAP = new Map<string, DictEntry>(
  MERGED_ENTRIES.map((e) => [e.word, e])
);

// 試験センター音声読み上げHTMLに含まれる「漢字｛よみ｝」と辞書語をトークン化
const COMBINED_REGEX = new RegExp(
  `([一-龯々ヶ]+)[｛{]([ぁ-んァ-ヶー・]+)[｝}]|(${ESCAPED_PATTERN})`,
  "g"
);

export function tokenizeJapanese(input: string): TextToken[] {
  if (!input) return [];
  const tokens: TextToken[] = [];
  let lastIndex = 0;

  COMBINED_REGEX.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = COMBINED_REGEX.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", text: input.slice(lastIndex, match.index) });
    }
    if (match[1] && match[2]) {
      const explicitWord = match[1];
      const explicitReading = match[2];
      const found = ENTRY_MAP.get(explicitWord);
      tokens.push({
        type: "ruby",
        text: explicitWord,
        reading: explicitReading,
        termKey: found?.termKey,
      });
    } else if (match[3]) {
      const entry = ENTRY_MAP.get(match[3]);
      if (entry) {
        tokens.push({
          type: "ruby",
          text: entry.word,
          reading: entry.reading,
          termKey: entry.termKey,
        });
      } else {
        tokens.push({ type: "text", text: match[3] });
      }
    }
    lastIndex = COMBINED_REGEX.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: "text", text: input.slice(lastIndex) });
  }

  return tokens;
}

// 音声読み上げ用：｛よみ｝の括弧だけ除去して自然な日本語テキストにする
export function toPlainSpeechText(input: string): string {
  return input.replace(/[｛{][ぁ-んァ-ヶー・]+[｝}]/g, "");
}

// 問題文中の重要専門用語キーを抽出（学習ヒント・インドネシア語単語カード表示に活用）
export function extractTermKeys(input: string): string[] {
  const tokens = tokenizeJapanese(input);
  const seen = new Set<string>();
  for (const t of tokens) {
    if (t.type === "ruby" && t.termKey) {
      seen.add(t.termKey);
    }
  }
  return Array.from(seen);
}
