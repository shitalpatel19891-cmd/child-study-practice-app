const test = require("node:test");
const assert = require("node:assert/strict");
const {
  saveProcessedLesson,
  getProcessedLesson,
  readProcessedLessons,
  updateProcessedLesson,
} = require("../../src/features/lesson-parse/processedLessonStore");

function createStorage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) || null,
    setItem: (key, value) => data.set(key, String(value)),
  };
}

test("processed lessons preserve vocabulary and questions for offline practice", () => {
  const storage = createStorage();
  const lesson = {
    id: "plants-1",
    title: "Plants",
    sourceText: "Plants need water.",
    summary: "Plants need water.",
    vocabulary: [{ word: "water", meaning: "What plants drink." }],
    questions: [{ question: "What do plants need?", answer: "Water." }],
    notes: [],
    isFallback: false,
    languageHint: "mixed",
  };

  saveProcessedLesson(storage, lesson);
  const restored = getProcessedLesson(storage, "plants-1");

  assert.equal(restored.vocabulary[0].word, "water");
  assert.equal(restored.questions[0].answer, "Water.");
  assert.equal(readProcessedLessons(storage).length, 1);
});

test("updateProcessedLesson preserves the lesson id while changing parent corrections", () => {
  const storage = createStorage();
  saveProcessedLesson(storage, {
    id: "lesson-1",
    title: "Plants",
    summary: "Plants need water.",
    vocabulary: [{ word: "water", meaning: "Old meaning" }],
    questions: [{ question: "What do plants need?", answer: "Water." }],
  });

  const updated = updateProcessedLesson(storage, "lesson-1", {
    title: "Plants Around Us",
    vocabulary: [{ word: "water", meaning: "What plants drink." }],
  });

  assert.equal(updated.id, "lesson-1");
  assert.equal(updated.title, "Plants Around Us");
  assert.equal(updated.vocabulary[0].meaning, "What plants drink.");
  assert.equal(getProcessedLesson(storage, "missing"), null);
});
