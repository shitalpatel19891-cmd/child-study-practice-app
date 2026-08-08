const POINTS = {
  know: 10,
  practice: 4,
};

function scorePracticeSession(cards, responses = {}) {
  const totalCards = cards.length;
  const answeredCards = cards.filter((card) => responses[card.id]).length;
  const score = cards.reduce((total, card) => total + (POINTS[responses[card.id]] || 0), 0);
  const maxScore = totalCards * POINTS.know;

  return {
    score,
    maxScore,
    answeredCards,
    totalCards,
    encouragement: buildEncouragement(score, maxScore),
  };
}

function buildEncouragement(score, maxScore) {
  if (maxScore === 0) {
    return "Let us try one small practice step.";
  }

  const ratio = score / maxScore;
  if (ratio >= 0.8) {
    return "Amazing focus! You knew many of these ideas.";
  }
  if (ratio >= 0.5) {
    return "Good work! A little more practice will make this lesson stronger.";
  }
  return "Good try! Practice makes new words easier next time.";
}

module.exports = {
  POINTS,
  scorePracticeSession,
};
