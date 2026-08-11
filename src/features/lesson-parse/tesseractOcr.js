function hasLatinLetter(text) {
  return /[a-z]/i.test(text);
}

function hasGujaratiLetter(text) {
  return /[\u0A80-\u0AFF]/.test(text);
}

function wordsForScript(words, acceptsWord) {
  return (words || [])
    .filter((word) => acceptsWord(String(word.text || "").trim()))
    .map((word) => ({
      text: String(word.text || "").trim(),
      confidence: Number(word.confidence) || 0,
      x: Number(word.bbox?.x0) || 0,
      y: Number(word.bbox?.y0) || 0,
      right: Number(word.bbox?.x1) || 0,
      bottom: Number(word.bbox?.y1) || 0,
    }));
}

function overlaps(left, right) {
  return (
    left.x < right.right &&
    left.right > right.x &&
    left.y < right.bottom &&
    left.bottom > right.y
  );
}

function mergeScriptWords(englishWords, gujaratiWords) {
  const words = [...englishWords, ...gujaratiWords]
    .filter((word) => word.confidence >= 35)
    .sort((left, right) => right.confidence - left.confidence);
  const distinctWords = words.reduce((accepted, word) => {
    if (!accepted.some((candidate) => overlaps(candidate, word))) {
      accepted.push(word);
    }
    return accepted;
  }, []);

  return distinctWords
    .sort((left, right) => left.y - right.y || left.x - right.x)
    .map((word) => word.text)
    .join(" ");
}

async function recognizeScript(createWorker, file, language, onProgress) {
  const worker = await createWorker(language, 1, {
    logger: (event) => {
      if (event.status) {
        onProgress({
          status: `${language}: ${event.status}`,
          progress: Number(event.progress) || 0,
        });
      }
    },
  });

  try {
    return await worker.recognize(file);
  } finally {
    await worker.terminate();
  }
}

async function extractTextWithTesseract(file, options = {}) {
  if (typeof window === "undefined") {
    throw new Error("Browser OCR can only run in a browser.");
  }

  const { createWorker } = await import("tesseract.js");
  const onProgress = typeof options.onProgress === "function" ? options.onProgress : () => {};
  const [englishResult, gujaratiResult] = await Promise.all([
    recognizeScript(createWorker, file, "eng", onProgress),
    recognizeScript(createWorker, file, "guj", onProgress),
  ]);

  // Separate OCR passes prevent one script model from inventing words in the other script.
  return mergeScriptWords(
    wordsForScript(englishResult.data.words, hasLatinLetter),
    wordsForScript(gujaratiResult.data.words, hasGujaratiLetter)
  );
}

module.exports = {
  extractTextWithTesseract,
  hasLatinLetter,
  hasGujaratiLetter,
  wordsForScript,
  overlaps,
  mergeScriptWords,
};
