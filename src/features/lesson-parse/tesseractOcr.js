async function extractTextWithTesseract(file, options = {}) {
  if (typeof window === "undefined") {
    throw new Error("Browser OCR can only run in a browser.");
  }

  const { createWorker } = await import("tesseract.js");
  const worker = await createWorker(["eng", "guj"], 1, {
    logger: (event) => {
      if (typeof options.onProgress === "function" && event.status) {
        options.onProgress({
          status: event.status,
          progress: Number(event.progress) || 0,
        });
      }
    },
  });

  try {
    const result = await worker.recognize(file);
    return result.data.text;
  } finally {
    await worker.terminate();
  }
}

module.exports = {
  extractTextWithTesseract,
};
