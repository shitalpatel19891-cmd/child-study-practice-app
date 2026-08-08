import type { LessonPlan } from "./lessonParser";

export type LessonExtractionResult = {
  status: "ready" | "fallback" | "unavailable" | "error";
  message: string;
  lesson: LessonPlan;
};

export function extractLessonFromImage(
  file: File | null | undefined,
  options?: {
    lessonId?: string;
    extractText?: (file: File) => string | Promise<string>;
  }
): Promise<LessonExtractionResult>;
