const test = require("node:test");
const assert = require("node:assert/strict");
const {
  formatGujaratiVocabularyMeaning,
  getGujaratiMeaning,
} = require("../../src/features/language-support/vocabularyGujarati");

test("returns a Gujarati meaning for known vocabulary", () => {
  assert.equal(getGujaratiMeaning("Water"), "પાણી");
});

test("does not invent Gujarati meanings for unknown vocabulary", () => {
  assert.equal(formatGujaratiVocabularyMeaning("quasar"), "“quasar” નો ગુજરાતી અર્થ તપાસો.");
});
