const test = require("node:test");
const assert = require("node:assert/strict");
const {
  validateLessonImage,
  getImageSelectionError,
  maxFileSizeBytes,
} = require("../../src/features/capture/imageValidation");

function createFile({ name, type, size }) {
  return new File(["x".repeat(Math.max(1, size))], name, { type });
}

test("accepts common image files", () => {
  const result = validateLessonImage(
    createFile({
      name: "lesson-page.jpg",
      type: "image/jpeg",
      size: 1024,
    })
  );

  assert.equal(result.ok, true);
});

test("rejects files that are too large", () => {
  const result = validateLessonImage(
    createFile({
      name: "lesson-page.png",
      type: "image/png",
      size: maxFileSizeBytes + 1,
    })
  );

  assert.equal(result.ok, false);
  assert.match(result.error, /too large/i);
});

test("rejects non image files", () => {
  const result = validateLessonImage(
    createFile({
      name: "notes.txt",
      type: "text/plain",
      size: 1024,
    })
  );

  assert.equal(result.ok, false);
  assert.match(result.error, /choose a jpg, png, webp, gif, heic, or heif image/i);
});

test("explains when camera selection returns no file", () => {
  const error = getImageSelectionError(null, "camera");

  assert.match(error, /camera or file picker/i);
  assert.match(error, /permission/i);
});
