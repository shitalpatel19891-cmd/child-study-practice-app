const test = require("node:test");
const assert = require("node:assert/strict");
const { scorePracticeSession } = require("../../src/features/practice/sessionScoring");

const cards = [{ id: "one" }, { id: "two" }, { id: "three" }];

test("scorePracticeSession rewards knowing a card more than reviewing it", () => {
  const result = scorePracticeSession(cards, {
    one: "know",
    two: "practice",
  });

  assert.equal(result.score, 14);
  assert.equal(result.maxScore, 30);
  assert.equal(result.answeredCards, 2);
  assert.match(result.encouragement, /practice makes/i);
});

test("scorePracticeSession gives high-score encouragement", () => {
  const result = scorePracticeSession(cards, {
    one: "know",
    two: "know",
    three: "know",
  });

  assert.equal(result.score, 30);
  assert.match(result.encouragement, /amazing/i);
});

test("scorePracticeSession safely handles an unfinished session", () => {
  const result = scorePracticeSession(cards);

  assert.equal(result.score, 0);
  assert.equal(result.answeredCards, 0);
  assert.match(result.encouragement, /good try/i);
});
