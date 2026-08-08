const test = require("node:test");
const assert = require("node:assert/strict");
const {
  getSpeechReadiness,
  speakText,
  stopSpeaking,
} = require("../../src/features/language-support/speechSupport");

test("speech support reports browser capability", () => {
  assert.equal(
    getSpeechReadiness({ isBrowser: true, hasSpeechSynthesis: true, hasUtterance: true }).supported,
    true
  );
  assert.match(getSpeechReadiness({ isBrowser: false }).message, /not available/i);
});

test("speakText cancels existing speech and starts a localized utterance", () => {
  const calls = [];
  function FakeUtterance(text) {
    this.text = text;
    this.lang = "";
  }
  const environment = {
    isBrowser: true,
    hasSpeechSynthesis: true,
    hasUtterance: true,
    speechSynthesis: {
      cancel: () => calls.push("cancel"),
      speak: (utterance) => calls.push(utterance),
    },
    SpeechSynthesisUtterance: FakeUtterance,
  };

  assert.equal(speakText("Water means liquid.", environment), true);
  assert.deepEqual(calls.map((call) => (typeof call === "string" ? call : call.lang)), ["cancel", "en-IN"]);
  stopSpeaking(environment);
  assert.equal(calls.filter((call) => call === "cancel").length, 2);
});
