export type LessonVocabularyItem = {
  word: string;
  meaning: string;
  gujaratiMeaning?: string;
};

export type LessonQuestion = {
  question: string;
  answer: string;
};

export type LessonPlan = {
  id: string;
  title: string;
  sourceText: string;
  summary: string;
  vocabulary: LessonVocabularyItem[];
  questions: LessonQuestion[];
  notes: string[];
  isFallback: boolean;
  languageHint: "english" | "mixed";
};

export type BuildLessonPlanOptions = {
  lessonId?: string;
};

export function normalizeWhitespace(text: string): string;
export function buildVocabulary(text: string): LessonVocabularyItem[];
export function buildQuestions(text: string, title?: string): LessonQuestion[];
export function buildLessonPlan(
  rawText: string,
  options?: BuildLessonPlanOptions
): LessonPlan;
