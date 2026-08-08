const { validateLessonImage } = require("../capture/imageValidation");
const { buildLessonPlan } = require("./lessonParser");

async function extractLessonFromImage(file, options = {}) {
  const validation = validateLessonImage(file);
  const lessonId = options.lessonId || "extracted-lesson";

  if (!validation.ok) {
    return {
      status: "error",
      message: validation.error,
      lesson: buildLessonPlan("", { lessonId }),
    };
  }

  if (typeof options.extractText !== "function") {
    return {
      status: "unavailable",
      message: "Image text reading is not connected yet. Paste the lesson text to continue.",
      lesson: buildLessonPlan("", { lessonId }),
    };
  }

  try {
    const rawText = await options.extractText(file);
    if (!String(rawText || "").trim()) {
      return {
        status: "fallback",
        message: "No readable text was found. Try a clearer photo or enter the lesson text manually.",
        lesson: buildLessonPlan("", { lessonId }),
      };
    }

    return {
      status: "ready",
      message: "Lesson text was read and converted into practice.",
      lesson: buildLessonPlan(String(rawText), { lessonId }),
    };
  } catch {
    return {
      status: "error",
      message: "The image could not be read. Try a clearer photo or enter the lesson text manually.",
      lesson: buildLessonPlan("", { lessonId }),
    };
  }
}

module.exports = {
  extractLessonFromImage,
};
