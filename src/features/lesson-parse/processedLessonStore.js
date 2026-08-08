const STORAGE_KEY = "child-study-practice:processed-lessons";

function readProcessedLessons(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.map(normalizeLesson).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveProcessedLesson(storage, lesson) {
  const current = readProcessedLessons(storage);
  const record = normalizeLesson(lesson);
  const next = [record, ...current.filter((item) => item.id !== record.id)];
  storage.setItem(STORAGE_KEY, JSON.stringify(next));
  return record;
}

function getProcessedLesson(storage, lessonId) {
  return readProcessedLessons(storage).find((lesson) => lesson.id === lessonId) || null;
}

function updateProcessedLesson(storage, lessonId, changes) {
  const current = readProcessedLessons(storage);
  const existing = current.find((lesson) => lesson.id === lessonId);
  if (!existing) {
    return null;
  }

  const updated = normalizeLesson({ ...existing, ...changes, id: lessonId });
  const next = [updated, ...current.filter((lesson) => lesson.id !== lessonId)];
  storage.setItem(STORAGE_KEY, JSON.stringify(next));
  return updated;
}

function normalizeLesson(lesson) {
  if (!lesson || typeof lesson !== "object") {
    return null;
  }

  return {
    id: String(lesson.id || "lesson"),
    title: String(lesson.title || "Lesson practice"),
    sourceText: String(lesson.sourceText || ""),
    summary: String(lesson.summary || ""),
    vocabulary: Array.isArray(lesson.vocabulary) ? lesson.vocabulary : [],
    questions: Array.isArray(lesson.questions) ? lesson.questions : [],
    notes: Array.isArray(lesson.notes) ? lesson.notes : [],
    isFallback: Boolean(lesson.isFallback),
    languageHint: String(lesson.languageHint || "mixed"),
  };
}

module.exports = {
  STORAGE_KEY,
  readProcessedLessons,
  saveProcessedLesson,
  getProcessedLesson,
  updateProcessedLesson,
  normalizeLesson,
};
