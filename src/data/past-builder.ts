import { getPartForCategory, type CategoryName, type PastQuestion } from "@/types/study";

// [問題番号, 科目名, 問題文(原文), 選択肢5つ(原文), 公式正答番号(1..5の配列), インドネシア語要点ヒント(任意), 共通事例文(任意)]
export type RawPastTuple = [
  number,
  CategoryName,
  string,
  [string, string, string, string, string],
  number[],
  string?,
  string?
];

export function buildExamQuestions(
  examRound: number,
  examLabel: string,
  tuples: RawPastTuple[]
): PastQuestion[] {
  return tuples.map(([num, category, questionText, choices, officialAnswers, pointId, caseText]) => ({
    id: `${examRound}-${num}`,
    examRound,
    examLabel,
    part: getPartForCategory(category),
    number: num,
    category,
    caseText,
    questionText,
    choices,
    answerIndices: officialAnswers.map((a) => a - 1),
    pointId,
  }));
}
