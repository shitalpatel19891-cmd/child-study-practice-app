const test = require("node:test");
const assert = require("node:assert/strict");
const { buildLessonPlan } = require("../../src/features/lesson-parse/lessonParser");
const { createPracticeCards, createPracticeSummary } = require("../../src/features/practice/practiceFlow");

test("createPracticeCards converts a lesson into vocabulary and question cards", () => {
  const lesson = buildLessonPlan(
    "My Pet Cat\n\nA cat is a small animal. It likes milk and plays in the sun.",
    { lessonId: "lesson-123" }
  );

  const cards = createPracticeCards(lesson);

  assert.ok(cards.length >= 2);
  assert.equal(cards[0].type, "vocabulary");
  assert.equal(cards[cards.length - 1].type, "question");
  assert.ok(cards[0].title.length > 0);
});

test("createPracticeSummary reports lesson counts and fallback state", () => {
  const lesson = buildLessonPlan(
    "My Pet Cat\n\nA cat is a small animal. It likes milk and plays in the sun.",
    { lessonId: "lesson-123" }
  );
  const cards = createPracticeCards(lesson);
  const summary = createPracticeSummary(lesson, cards);

  assert.equal(summary.title, "My Pet Cat");
  assert.equal(summary.vocabularyCount > 0, true);
  assert.equal(summary.questionCount > 0, true);
  assert.equal(summary.isFallback, false);
});
