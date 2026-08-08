const test = require("node:test");
const assert = require("node:assert/strict");
const { getOcrReadiness } = require("../../src/features/lesson-parse/ocrReadiness");

test("OCR is ready in an online browser", () => {
  assert.deepEqual(getOcrReadiness({ isBrowser: true, isOnline: true }), {
    ready: true,
    message: "",
  });
});

test("OCR explains the first-run offline limitation", () => {
  const result = getOcrReadiness({ isBrowser: true, isOnline: false });

  assert.equal(result.ready, false);
  assert.match(result.message, /connect to the internet once/i);
});

test("OCR is unavailable outside a browser", () => {
  const result = getOcrReadiness({ isBrowser: false, isOnline: true });

  assert.equal(result.ready, false);
  assert.match(result.message, /only in a browser/i);
});
