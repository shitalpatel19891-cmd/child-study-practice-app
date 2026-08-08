const test = require("node:test");
const assert = require("node:assert/strict");
const { validateLessonImage } = require("../../src/features/capture/imageValidation");
const { buildLessonPlan } = require("../../src/features/lesson-parse/lessonParser");
const { createPracticeCards } = require("../../src/features/practice/practiceFlow");
const {
  readOfflineLessons,
  saveOfflineLesson,
} = require("../../src/features/progress/offlineLessonStore");

function createStorage() {
  const data = new Map();
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

test("lesson capture to practice remains restorable offline", () => {
  const image = new File(["lesson image"], "plants.jpg", { type: "image/jpeg" });
  const storage = createStorage();

  assert.equal(validateLessonImage(image).ok, true);

  const lesson = buildLessonPlan(
    "Plants Around Us\n\nPlants need water and sunlight. They grow in soil.",
    { lessonId: "plants-1" }
  );
  const cards = createPracticeCards(lesson);

  assert.equal(lesson.isFallback, false);
  assert.ok(cards.some((card) => card.type === "vocabulary"));
  assert.ok(cards.some((card) => card.type === "question"));

  saveOfflineLesson(storage, lesson);
  const restored = readOfflineLessons(storage);

  assert.equal(restored.length, 1);
  assert.equal(restored[0].id, "plants-1");
  assert.equal(restored[0].title, "Plants Around Us");
  assert.equal(restored[0].isFallback, false);
});

test("incomplete extracted text produces usable fallback practice", () => {
  const lesson = buildLessonPlan("", { lessonId: "weak-1" });
  const cards = createPracticeCards(lesson);

  assert.equal(lesson.isFallback, true);
  assert.ok(cards.length > 0);
  assert.match(lesson.notes[0], /readable lesson text/i);
});
