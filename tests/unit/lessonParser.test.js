const test = require("node:test");
const assert = require("node:assert/strict");
const {
  buildLessonPlan,
  buildQuestions,
  buildVocabulary,
  normalizeWhitespace,
} = require("../../src/features/lesson-parse/lessonParser");

test("normalizeWhitespace collapses OCR noise into a single line", () => {
  const result = normalizeWhitespace("  Sun   rises\n\nin   the   east.  ");

  assert.equal(result, "Sun rises in the east.");
});

test("buildLessonPlan turns raw lesson text into a normalized practice lesson", () => {
  const lesson = buildLessonPlan(
    "My Pet Cat\n\nA cat is a small animal. It likes milk and plays in the sun.",
    { lessonId: "lesson-123" }
  );

  assert.equal(lesson.id, "lesson-123");
  assert.equal(lesson.title, "My Pet Cat");
  assert.equal(lesson.isFallback, false);
  assert.equal(lesson.summary, "A cat is a small animal.");
  assert.ok(lesson.vocabulary.length > 0);
  assert.equal(lesson.questions[0].question, 'What is the main idea of "My Pet Cat"?');
  assert.match(lesson.questions[0].answer, /A cat is a small animal/);
  assert.ok(lesson.notes.some((note) => note.includes("stub later")));
});

test("buildLessonPlan falls back when raw text is missing", () => {
  const lesson = buildLessonPlan("", { lessonId: "empty-lesson" });

  assert.equal(lesson.id, "empty-lesson");
  assert.equal(lesson.isFallback, true);
  assert.equal(lesson.title, "Lesson practice");
  assert.equal(lesson.vocabulary[0].word, "lesson");
  assert.match(lesson.notes[0], /No readable lesson text/i);
});

test("buildVocabulary and buildQuestions can be used independently by later OCR services", () => {
  const vocabulary = buildVocabulary("Solar system and planets are fascinating. The sun is a star.");
  const questions = buildQuestions("Solar system and planets are fascinating. The sun is a star.", "Space");

  assert.ok(vocabulary.length > 0);
  assert.equal(questions.length, 2);
  assert.equal(questions[0].question, 'What is the main idea of "Space"?');
});

test("buildVocabulary supplies Gujarati meanings for known lesson words", () => {
  const vocabulary = buildVocabulary("Plants need water and sunlight.");
  const water = vocabulary.find((item) => item.word === "water");
  const sunlight = vocabulary.find((item) => item.word === "sunlight");

  assert.equal(water.gujaratiMeaning, "પાણી");
  assert.equal(sunlight.gujaratiMeaning, "સૂર્યપ્રકાશ");
});
