const { buildLessonPlan } = require("../lesson-parse/lessonParser");

const lessonCatalog = {
  "demo-1": buildLessonPlan(
    "A Fruit Basket\n\nApples are red and bananas are yellow. Fruits are healthy and tasty.",
    { lessonId: "demo-1" }
  ),
  "demo-2": buildLessonPlan(
    "My School Day\n\nI wake up early and get ready for school. I read, write, and learn with my teacher.",
    { lessonId: "demo-2" }
  ),
  "fallback-demo": buildLessonPlan("", { lessonId: "fallback-demo" }),
};

function getLessonById(lessonId) {
  return lessonCatalog[lessonId] || lessonCatalog["demo-1"];
}

function getPracticeLessons() {
  return Object.values(lessonCatalog).map((lesson) => ({
    id: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    isFallback: lesson.isFallback,
  }));
}

module.exports = {
  getLessonById,
  getPracticeLessons,
};
