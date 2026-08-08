import type { LessonPlan } from "@/features/lesson-parse/lessonParser";

export type PracticeCard = {
  id: string;
  type: "vocabulary" | "question";
  title: string;
  prompt: string;
  answer?: string;
};

export type PracticeSummary = {
  title: string;
  summary: string;
  notes: string[];
  vocabularyCount: number;
  questionCount: number;
  totalCount: number;
  isFallback: boolean;
};

export function createPracticeCards(lesson: LessonPlan): PracticeCard[];
export function createPracticeSummary(
  lesson: LessonPlan,
  cards: PracticeCard[]
): PracticeSummary;
