const {
  buildGujaratiLessonNotes,
  buildGujaratiLessonSummary,
} = require("../language-support/gujaratiSupport");
const { formatGujaratiVocabularyMeaning } = require("../language-support/vocabularyGujarati");

const fallbackVocabulary = [
  {
    word: "lesson",
    meaning: "The school page or topic you are learning.",
    gujaratiMeaning: "પાઠ",
  },
  {
    word: "word",
    meaning: "A small unit of language with meaning.",
    gujaratiMeaning: "શબ્દ",
  },
  {
    word: "answer",
    meaning: "What you say after a question.",
    gujaratiMeaning: "જવાબ",
  },
];

const fallbackQuestions = [
  {
    question: "What is this lesson about?",
    answer: "This is a practice lesson built from the page you uploaded.",
  },
  {
    question: "Can you say one important word from the lesson?",
    answer: "Yes. Try one of the vocabulary words shown above.",
  },
];

function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}

function splitLines(text) {
  return text
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function getBodyText(lines) {
  if (lines.length <= 1) {
    return lines.join(" ");
  }

  return lines.slice(1).join(" ");
}

function pickTitle(lines) {
  if (lines.length === 0) {
    return "Lesson practice";
  }

  const firstLine = normalizeWhitespace(lines[0]);

  if (firstLine.length <= 80) {
    return firstLine;
  }

  return "Lesson practice";
}

function extractSentences(text) {
  return normalizeWhitespace(text)
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function buildVocabulary(text) {
  const stopWords = new Set([
    "the",
    "and",
    "with",
    "that",
    "this",
    "from",
    "your",
    "have",
    "will",
    "page",
    "lesson",
    "what",
    "word",
    "words",
    "into",
    "about",
    "there",
    "their",
    "they",
    "them",
    "for",
    "are",
    "you",
    "can",
    "was",
    "were",
    "has",
    "had",
    "but",
    "too",
    "one",
    "two",
    "use",
  ]);

  const tokens = normalizeWhitespace(text)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 3 && !stopWords.has(token));

  const seen = new Set();
  const vocabulary = [];

  for (const token of tokens) {
    if (seen.has(token)) {
      continue;
    }

    seen.add(token);
    vocabulary.push({
      word: token,
      meaning: `A useful word from the lesson: ${token}.`,
      gujaratiMeaning: formatGujaratiVocabularyMeaning(token),
    });

    if (vocabulary.length === 5) {
      break;
    }
  }

  return vocabulary.length > 0 ? vocabulary : fallbackVocabulary;
}

function buildQuestions(text, title) {
  const sentences = extractSentences(text);
  const firstSentence = sentences[0];
  const secondSentence = sentences[1];

  if (!firstSentence) {
    return fallbackQuestions;
  }

  const questions = [
    {
      question: `What is the main idea of "${title}"?`,
      answer: firstSentence,
    },
  ];

  if (secondSentence) {
    questions.push({
      question: "What is one more detail from the lesson?",
      answer: secondSentence,
    });
  } else {
    questions.push(fallbackQuestions[1]);
  }

  return questions;
}

function buildLessonPlan(rawText, options = {}) {
  const cleanedText = normalizeWhitespace(rawText || "");
  const lines = splitLines(rawText || "");
  const title = pickTitle(lines);
  const bodyText = getBodyText(lines);
  const sourceText = cleanedText;
  const isFallback = sourceText.length === 0;

  if (isFallback) {
    return {
      id: options.lessonId || "fallback-lesson",
      title,
      sourceText,
      summary: "No lesson text was detected. This is a safe practice fallback.",
      vocabulary: fallbackVocabulary,
      questions: fallbackQuestions,
      notes: [
        "No readable lesson text was found.",
        "Try a clearer photo or review the page before trying again.",
        ...buildGujaratiLessonNotes([
          "No readable lesson text was found.",
          "Try a clearer photo or review the page before trying again.",
        ]),
      ],
      isFallback: true,
      languageHint: "mixed",
    };
  }

  const vocabulary = buildVocabulary(sourceText);
  const questionSource = bodyText || sourceText;
  const questions = buildQuestions(questionSource, title);

  return {
    id: options.lessonId || "lesson-stub",
    title,
    sourceText,
    summary:
      extractSentences(questionSource)[0] ||
      "Lesson text was detected and turned into practice material.",
    vocabulary,
    questions,
    notes: [
      "This lesson was normalized from raw OCR text.",
      "A real OCR or AI service can replace this stub later.",
      buildGujaratiLessonSummary("This lesson was normalized from raw OCR text."),
      buildGujaratiLessonSummary("A real OCR or AI service can replace this stub later."),
    ],
    isFallback: false,
    languageHint: "mixed",
  };
}

module.exports = {
  buildLessonPlan,
  buildVocabulary,
  buildQuestions,
  normalizeWhitespace,
};
