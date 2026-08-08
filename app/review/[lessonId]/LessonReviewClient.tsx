"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { LessonPlan } from "@/features/lesson-parse/lessonParser";
import {
  getProcessedLesson,
  updateProcessedLesson,
} from "@/features/lesson-parse/processedLessonStore";

export function LessonReviewClient({ lessonId }: { lessonId: string }) {
  const [lesson, setLesson] = useState<LessonPlan | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLesson(getProcessedLesson(window.localStorage, lessonId));
  }, [lessonId]);

  if (!lesson) {
    return (
      <section className="panel empty-state" role="status">
        <p className="empty-state-title">Lesson not found on this device</p>
        <p className="empty-state-copy">
          Create the lesson again from Capture, or choose another saved lesson.
        </p>
        <Link href="/capture" className="button button-secondary">
          Back to capture
        </Link>
      </section>
    );
  }

  function updateVocabulary(index: number, field: "word" | "meaning", value: string) {
    setLesson((current) => {
      if (!current) return current;
      const vocabulary = current.vocabulary.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      );
      return { ...current, vocabulary };
    });
    setSaved(false);
  }

  function updateQuestion(index: number, field: "question" | "answer", value: string) {
    setLesson((current) => {
      if (!current) return current;
      const questions = current.questions.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      );
      return { ...current, questions };
    });
    setSaved(false);
  }

  function saveChanges() {
    if (!lesson) return;
    const updated = updateProcessedLesson(window.localStorage, lesson.id, lesson);
    if (updated) {
      setLesson(updated);
      setSaved(true);
    }
  }

  return (
    <section className="review-layout">
      <div className="panel review-intro">
        <p className="feature-kicker">Parent review</p>
        <h2 className="lesson-card-title">Check this lesson before practice</h2>
        <p className="panel-copy">
          Correct any OCR mistakes now. These changes stay on this device and are used in the child&apos;s practice.
        </p>
        <label className="field-label" htmlFor="review-title">Lesson title</label>
        <input
          id="review-title"
          className="lesson-input"
          value={lesson.title}
          onChange={(event) => {
            setLesson({ ...lesson, title: event.target.value });
            setSaved(false);
          }}
        />
      </div>

      <div className="panel review-section">
        <h2 className="panel-title">Vocabulary</h2>
        <div className="review-list">
          {lesson.vocabulary.map((item, index) => (
            <div className="review-item" key={index}>
              <label className="field-label" htmlFor={"word-" + index}>Word</label>
              <input
                id={"word-" + index}
                className="lesson-input"
                value={item.word}
                onChange={(event) => updateVocabulary(index, "word", event.target.value)}
              />
              <label className="field-label" htmlFor={"meaning-" + index}>Meaning</label>
              <textarea
                id={"meaning-" + index}
                className="lesson-textarea"
                value={item.meaning}
                onChange={(event) => updateVocabulary(index, "meaning", event.target.value)}
                rows={3}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="panel review-section">
        <h2 className="panel-title">Questions and answers</h2>
        <div className="review-list">
          {lesson.questions.map((item, index) => (
            <div className="review-item" key={index}>
              <label className="field-label" htmlFor={"question-" + index}>Question</label>
              <textarea
                id={"question-" + index}
                className="lesson-textarea"
                value={item.question}
                onChange={(event) => updateQuestion(index, "question", event.target.value)}
                rows={3}
              />
              <label className="field-label" htmlFor={"answer-" + index}>Answer</label>
              <textarea
                id={"answer-" + index}
                className="lesson-textarea"
                value={item.answer}
                onChange={(event) => updateQuestion(index, "answer", event.target.value)}
                rows={3}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="action-row review-actions">
        <button type="button" className="button button-primary" onClick={saveChanges}>
          Save corrections
        </button>
        <Link href={"/practice/" + lesson.id} className="button button-secondary">
          Practice lesson
        </Link>
        {saved ? <span className="status-banner status-banner-success" role="status">Saved on this device.</span> : null}
      </div>
    </section>
  );
}
