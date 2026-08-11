const test = require("node:test");
const assert = require("node:assert/strict");
const {
  hasGujaratiLetter,
  hasLatinLetter,
  mergeScriptWords,
  wordsForScript,
} = require("../../src/features/lesson-parse/tesseractOcr");

test("keeps OCR words only when they match their expected script", () => {
  const englishWords = wordsForScript(
    [
      { text: "Plants", confidence: 91, bbox: { x0: 10, y0: 10, x1: 50, y1: 20 } },
      { text: "છોડ", confidence: 95, bbox: { x0: 20, y0: 10, x1: 40, y1: 20 } },
    ],
    hasLatinLetter
  );
  const gujaratiWords = wordsForScript(
    [
      { text: "Plants", confidence: 91, bbox: { x0: 10, y0: 10, x1: 50, y1: 20 } },
      { text: "છોડ", confidence: 95, bbox: { x0: 20, y0: 10, x1: 40, y1: 20 } },
    ],
    hasGujaratiLetter
  );

  assert.deepEqual(englishWords.map((word) => word.text), ["Plants"]);
  assert.deepEqual(gujaratiWords.map((word) => word.text), ["છોડ"]);
});

test("merges script-valid OCR words in their page reading order", () => {
  const text = mergeScriptWords(
    [
      { text: "Plants", confidence: 92, x: 10, y: 10, right: 55, bottom: 20 },
      { text: "water", confidence: 88, x: 10, y: 40, right: 50, bottom: 50 },
    ],
    [{ text: "છોડ", confidence: 95, x: 70, y: 10, right: 95, bottom: 20 }]
  );

  assert.equal(text, "Plants છોડ water");
});

test("keeps only the stronger OCR result when script passes overlap", () => {
  const text = mergeScriptWords(
    [{ text: "chhod", confidence: 48, x: 10, y: 10, right: 50, bottom: 25 }],
    [{ text: "છોડ", confidence: 94, x: 10, y: 10, right: 50, bottom: 25 }]
  );

  assert.equal(text, "છોડ");
});
