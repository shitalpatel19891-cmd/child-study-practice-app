const test = require("node:test");
const assert = require("node:assert/strict");
const { extractLessonFromImage } = require("../../src/features/lesson-parse/lessonExtractor");

function createImage() {
  return new File(["lesson"], "lesson.jpg", { type: "image/jpeg" });
}

test("extractLessonFromImage converts extractor text into a ready lesson", async () => {
  const result = await extractLessonFromImage(createImage(), {
    lessonId: "lesson-1",
    extractText: async () => "Plants Around Us\n\nPlants need water and sunlight.",
  });

  assert.equal(result.status, "ready");
  assert.equal(result.lesson.id, "lesson-1");
  assert.equal(result.lesson.isFallback, false);
  assert.ok(result.lesson.questions.length > 0);
});

test("extractLessonFromImage returns a safe fallback for empty OCR output", async () => {
  const result = await extractLessonFromImage(createImage(), {
    extractText: () => "  ",
  });

  assert.equal(result.status, "fallback");
  assert.equal(result.lesson.isFallback, true);
  assert.match(result.message, /clearer photo/i);
});

test("extractLessonFromImage reports unavailable OCR without an extractor", async () => {
  const result = await extractLessonFromImage(createImage());

  assert.equal(result.status, "unavailable");
  assert.equal(result.lesson.isFallback, true);
  assert.match(result.message, /not connected/i);
});

test("extractLessonFromImage rejects invalid image input safely", async () => {
  const result = await extractLessonFromImage(null, {
    extractText: () => "Should not run",
  });

  assert.equal(result.status, "error");
  assert.match(result.message, /choose a lesson photo/i);
});
