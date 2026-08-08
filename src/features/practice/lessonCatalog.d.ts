import type { LessonPlan } from "@/features/lesson-parse/lessonParser";

export type PracticeLessonSummary = Pick<
  LessonPlan,
  "id" | "title" | "summary" | "isFallback"
>;

export function getLessonById(lessonId: string): LessonPlan;
export function getPracticeLessons(): PracticeLessonSummary[];
