import { PAST_38_A } from "@/data/past-38-a";
import { PAST_38_B } from "@/data/past-38-b";
import { PAST_38_C } from "@/data/past-38-c";
import { PAST_37 } from "@/data/past-37";
import { PAST_36 } from "@/data/past-36";
import { OX_QUESTIONS } from "@/data/ox-questions";
import { GLOSSARY_TERMS } from "@/data/glossary";
import type { PastQuestion } from "@/types/study";

export const BUILTIN_PAST_QUESTIONS: PastQuestion[] = [
  ...PAST_38_A,
  ...PAST_38_B,
  ...PAST_38_C,
  ...PAST_37,
  ...PAST_36,
];

export const DATASET_COUNTS = {
  past38: PAST_38_A.length + PAST_38_B.length + PAST_38_C.length,
  past37: PAST_37.length,
  past36: PAST_36.length,
  pastTotal:
    PAST_38_A.length +
    PAST_38_B.length +
    PAST_38_C.length +
    PAST_37.length +
    PAST_36.length,
  oxTotal: OX_QUESTIONS.length,
  glossaryTotal: GLOSSARY_TERMS.length,
  totalQuestions:
    PAST_38_A.length +
    PAST_38_B.length +
    PAST_38_C.length +
    PAST_37.length +
    PAST_36.length +
    OX_QUESTIONS.length,
};

export { OX_QUESTIONS, GLOSSARY_TERMS };
