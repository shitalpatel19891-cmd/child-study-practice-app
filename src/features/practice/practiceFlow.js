function createPracticeCards(lesson) {
  const vocabularyCards = (lesson.vocabulary || []).map((item, index) => ({
    id: `vocab-${index}`,
    type: "vocabulary",
    title: item.word,
    prompt: item.meaning,
    gujaratiMeaning: item.gujaratiMeaning,
  }));

  const questionCards = (lesson.questions || []).map((item, index) => ({
    id: `question-${index}`,
    type: "question",
    title: item.question,
    prompt: "Tap to see the answer.",
    answer: item.answer,
  }));

  return [...vocabularyCards, ...questionCards];
}

function createPracticeSummary(lesson, cards) {
  const vocabularyCount = cards.filter((card) => card.type === "vocabulary").length;
  const questionCount = cards.filter((card) => card.type === "question").length;

  return {
    title: lesson.title,
    summary: lesson.summary,
    notes: lesson.notes || [],
    vocabularyCount,
    questionCount,
    totalCount: cards.length,
    isFallback: Boolean(lesson.isFallback),
  };
}

module.exports = {
  createPracticeCards,
  createPracticeSummary,
};
