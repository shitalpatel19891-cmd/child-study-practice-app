export type OfflineLessonRecord = {
  id: string;
  title: string;
  summary: string;
  isFallback: boolean;
  savedAt: string;
};

export function readOfflineLessons(storage: Storage): OfflineLessonRecord[];
export function writeOfflineLessons(
  storage: Storage,
  lessons: Array<Partial<OfflineLessonRecord>>
): OfflineLessonRecord[];
export function saveOfflineLesson(
  storage: Storage,
  lesson: Partial<OfflineLessonRecord>
): OfflineLessonRecord[];
export function removeOfflineLesson(storage: Storage, lessonId: string): OfflineLessonRecord[];
export function clearOfflineLessons(storage: Storage): void;
