const STORAGE_KEY = "child-study-practice:offline-lessons";

function readOfflineLessons(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(Boolean).map(normalizeLessonRecord);
  } catch {
    return [];
  }
}

function writeOfflineLessons(storage, lessons) {
  const normalized = Array.isArray(lessons) ? lessons.map(normalizeLessonRecord) : [];
  storage.setItem(STORAGE_KEY, JSON.stringify(normalized));
  return normalized;
}

function saveOfflineLesson(storage, lesson) {
  const existing = readOfflineLessons(storage);
  const record = normalizeLessonRecord(lesson);
  const next = [record, ...existing.filter((item) => item.id !== record.id)];

  writeOfflineLessons(storage, next);
  return next;
}

function removeOfflineLesson(storage, lessonId) {
  const existing = readOfflineLessons(storage);
  const next = existing.filter((item) => item.id !== lessonId);

  writeOfflineLessons(storage, next);
  return next;
}

function clearOfflineLessons(storage) {
  storage.removeItem(STORAGE_KEY);
}

function normalizeLessonRecord(lesson) {
  return {
    id: String(lesson.id || "lesson"),
    title: String(lesson.title || "Lesson"),
    summary: String(lesson.summary || ""),
    isFallback: Boolean(lesson.isFallback),
    savedAt: String(lesson.savedAt || new Date().toISOString()),
  };
}

module.exports = {
  STORAGE_KEY,
  readOfflineLessons,
  writeOfflineLessons,
  saveOfflineLesson,
  removeOfflineLesson,
  clearOfflineLessons,
  normalizeLessonRecord,
};
