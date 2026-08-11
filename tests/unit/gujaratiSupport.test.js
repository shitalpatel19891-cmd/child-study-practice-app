const test = require("node:test");
const assert = require("node:assert/strict");
const {
  buildGujaratiLessonNotes,
  buildGujaratiLessonSummary,
  buildGujaratiPracticeSupport,
  translatePhrase,
} = require("../../src/features/language-support/gujaratiSupport");

test("translatePhrase renders known lesson phrases into Gujarati", () => {
  assert.equal(
    translatePhrase('What is the main idea of "My Pet Cat"?'),
    'આ પાઠનો મુખ્ય વિચાર શું છે: "My Pet Cat"?'
  );
});

test("buildGujaratiPracticeSupport creates Gujarati helper text for vocabulary cards", () => {
  const support = buildGujaratiPracticeSupport({
    type: "vocabulary",
    prompt: "A useful word from the lesson: solar.",
    title: "solar",
  });

  assert.equal(support.label, "શબ્દ મદદ");
  assert.equal(support.copy, "પાઠમાંથી એક ઉપયોગી શબ્દ: solar.");
});

test("buildGujaratiPracticeSupport uses the verified Gujarati vocabulary meaning", () => {
  const support = buildGujaratiPracticeSupport({
    type: "vocabulary",
    prompt: "A useful word from the lesson: water.",
    title: "water",
    gujaratiMeaning: "પાણી",
  });

  assert.equal(support.copy, "પાણી");
});

test("buildGujaratiPracticeSupport creates Gujarati helper text for question cards", () => {
  const support = buildGujaratiPracticeSupport({
    type: "question",
    title: 'What is the main idea of "My Pet Cat"?',
    prompt: "Tap to see the answer.",
  });

  assert.equal(support.label, "પ્રશ્ન મદદ");
  assert.equal(support.copy, 'આ પાઠનો મુખ્ય વિચાર શું છે: "My Pet Cat"?');
});

test("buildGujaratiLessonNotes translates fallback notes", () => {
  const notes = buildGujaratiLessonNotes([
    "No readable lesson text was found.",
    "Try a clearer photo or review the page before trying again.",
  ]);

  assert.deepEqual(notes, [
    "વાંચી શકાય એવો પાઠ મળ્યો નથી.",
    "વધુ સ્પષ્ટ ફોટો અજમાવો અથવા ફરી પ્રયાસ કરતા પહેલાં પાનું ચકાસો.",
  ]);
});

test("buildGujaratiLessonSummary supports completion text", () => {
  assert.equal(
    buildGujaratiLessonSummary("This lesson was normalized from raw OCR text."),
    "આ પાઠ OCR લખાણમાંથી તૈયાર કર્યો છે."
  );
});
