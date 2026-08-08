import type { LessonPlan } from "./lessonParser";

export const STORAGE_KEY: string;
export function readProcessedLessons(storage: Storage): LessonPlan[];
export function saveProcessedLesson(storage: Storage, lesson: LessonPlan): LessonPlan;
export function getProcessedLesson(storage: Storage, lessonId: string): LessonPlan | null;
export function updateProcessedLesson(
  storage: Storage,
  lessonId: string,
  changes: Partial<LessonPlan>
): LessonPlan | null;
export function normalizeLesson(lesson: unknown): LessonPlan | null;
