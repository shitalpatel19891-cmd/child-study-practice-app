"use client";

import { useEffect, useMemo, useState } from "react";
import type { LessonPlan } from "@/features/lesson-parse/lessonParser";
import { buildGujaratiPracticeSupport, buildGujaratiLessonSummary } from "@/features/language-support/gujaratiSupport";
import { createPracticeCards, createPracticeSummary } from "./practiceFlow";
import { saveOfflineLesson } from "@/features/progress/offlineLessonStore";
import { recordSession } from "@/features/progress/progressStore";
import { scorePracticeSession, type CardResponse } from "./sessionScoring";
import {
  getSpeechReadiness,
  speakText,
  stopSpeaking,
} from "@/features/language-support/speechSupport";

type PracticeSessionProps = {
  lesson: LessonPlan;
};

export function PracticeSession({ lesson }: PracticeSessionProps) {
  const cards = useMemo(() => createPracticeCards(lesson), [lesson]);
  const summary = useMemo(() => createPracticeSummary(lesson, cards), [lesson, cards]);
  const summaryGujarati = useMemo(() => buildGujaratiLessonSummary(summary.summary), [summary.summary]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [answerVisible, setAnswerVisible] = useState(false);
  const [practiceComplete, setPracticeComplete] = useState(false);
  const [offlineSaved, setOfflineSaved] = useState(false);
  const [progressSaved, setProgressSaved] = useState(false);
  const [responses, setResponses] = useState<Record<string, CardResponse>>({});
  const [speechSupported, setSpeechSupported] = useState<boolean | null>(null);

  const activeCard = cards[activeIndex];
  const activeGujaratiSupport = useMemo(
    () => buildGujaratiPracticeSupport(activeCard),
    [activeCard]
  );
  const isVocabularyPhase = activeCard?.type === "vocabulary";
  const isQuestionPhase = activeCard?.type === "question";
  const sessionScore = useMemo(
    () => scorePracticeSession(cards, responses),
    [cards, responses]
  );

  useEffect(() => {
    setSpeechSupported(
      getSpeechReadiness({
        isBrowser: true,
        hasSpeechSynthesis: "speechSynthesis" in window,
        hasUtterance: "SpeechSynthesisUtterance" in window,
      }).supported
    );

    return () => stopSpeaking({ speechSynthesis: window.speechSynthesis });
  }, []);

  function readActiveCardAloud() {
    if (typeof window === "undefined") return;
    const text =
      activeCard.type === "question" && activeCard.answer
        ? activeCard.title + ". Answer: " + activeCard.answer
        : activeCard.title + ". " + activeCard.prompt;
    speakText(text, {
      isBrowser: true,
      hasSpeechSynthesis: "speechSynthesis" in window,
      hasUtterance: "SpeechSynthesisUtterance" in window,
      speechSynthesis: window.speechSynthesis,
      SpeechSynthesisUtterance: window.SpeechSynthesisUtterance,
      language: "en-IN",
    });
  }

  function handleResponse(response: CardResponse) {
    setResponses((current) => ({ ...current, [activeCard.id]: response }));
    setAnswerVisible(false);
    if (activeIndex >= cards.length - 1) {
      setPracticeComplete(true);
      return;
    }

    setActiveIndex((current) => current + 1);
  }

  function movePrevious() {
    setPracticeComplete(false);
    setAnswerVisible(false);
    setActiveIndex((current) => Math.max(0, current - 1));
  }

  function restart() {
    setAnswerVisible(false);
    setPracticeComplete(false);
    setActiveIndex(0);
    setResponses({});
  }

  useEffect(() => {
    if (!practiceComplete || typeof window === "undefined") {
      return;
    }

    try {
      saveOfflineLesson(window.localStorage, {
        id: lesson.id,
        title: lesson.title,
        summary: lesson.summary,
        isFallback: lesson.isFallback,
      });
      recordSession(window.localStorage, { reviewedCards: cards.length });
      setOfflineSaved(true);
      setProgressSaved(true);
    } catch {
      setOfflineSaved(false);
      setProgressSaved(false);
    }
  }, [practiceComplete, lesson, cards.length]);

  if (cards.length === 0) {
    return (
      <div className="panel">
        <p className="panel-copy">No practice items are ready yet.</p>
      </div>
    );
  }

  if (practiceComplete) {
    return (
      <div className="practice-session">
        <section className="panel practice-summary-card">
          <p className="feature-kicker">Session complete</p>
          <h2 className="lesson-card-title">{summary.title}</h2>
          <p className="panel-copy">{summary.summary}</p>
          <p className="gujarati-copy">{summaryGujarati}</p>
          <dl className="progress-grid">
            <div>
              <dt>Words</dt>
              <dd>{summary.vocabularyCount}</dd>
            </div>
            <div>
              <dt>Questions</dt>
              <dd>{summary.questionCount}</dd>
            </div>
            <div>
              <dt>Total cards</dt>
              <dd>{summary.totalCount}</dd>
            </div>
            <div>
              <dt>Points</dt>
              <dd>{sessionScore.score}/{sessionScore.maxScore}</dd>
            </div>
          </dl>
          <div className="score-callout" role="status">
            <strong>{sessionScore.encouragement}</strong>
            <span>{sessionScore.answeredCards} of {sessionScore.totalCards} cards reviewed</span>
          </div>
          <div className="status-banner status-banner-success" role="status">
            Parent view: this lesson was practiced from start to finish.
          </div>
          {offlineSaved ? (
            <div className="status-banner status-banner-offline" role="status">
              Offline copy saved. The child can reopen this lesson later without a
              network connection.
            </div>
          ) : null}
          {progressSaved ? (
            <div className="status-banner status-banner-success" role="status">
              Today&apos;s practice is counted in the progress view.
            </div>
          ) : null}
          {summary.isFallback ? (
            <div className="gujarati-callout">
              <p className="field-note">
                This was a fallback lesson because no readable text was available
                yet.
              </p>
              <p className="gujarati-copy">
                વાંચી શકાય એવો પાઠ મળ્યો નથી. આ સલામત અભ્યાસ વિકલ્પ છે.
              </p>
            </div>
          ) : null}
          <div className="action-row">
            <button type="button" className="button button-primary" onClick={restart}>
              Practice again
            </button>
            <a href="/progress" className="button button-secondary">
              View progress
            </a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <section className="practice-session">
      <div className="panel practice-header">
        <div>
          <p className="feature-kicker">Daily practice</p>
          <h2 className="lesson-card-title">{summary.title}</h2>
          <p className="panel-copy">{summary.summary}</p>
          <p className="gujarati-copy">{summaryGujarati}</p>
        </div>
        <dl className="progress-grid">
          <div>
            <dt>Words</dt>
            <dd>{summary.vocabularyCount}</dd>
          </div>
          <div>
            <dt>Questions</dt>
            <dd>{summary.questionCount}</dd>
          </div>
          <div>
            <dt>Step</dt>
            <dd>
              {activeIndex + 1}/{cards.length}
            </dd>
          </div>
        </dl>
      </div>

      <div className="panel practice-card">
        <p className="feature-kicker">
          {isVocabularyPhase ? "Vocabulary" : isQuestionPhase ? "Question" : "Review"}
        </p>
        <h3 className="practice-card-title">{activeCard.title}</h3>
        <p className="practice-card-copy">{activeCard.prompt}</p>
        {speechSupported ? (
          <button type="button" className="button button-ghost" onClick={readActiveCardAloud}>
            Read aloud
          </button>
        ) : null}

        {activeCard.type === "vocabulary" ? (
          <div className="practice-word-box">
            <p className="practice-word">{activeCard.title}</p>
            <p className="practice-meaning">{activeCard.prompt}</p>
            <div className="gujarati-callout">
              <p className="gujarati-label">{activeGujaratiSupport.label}</p>
              <p className="gujarati-copy">{activeGujaratiSupport.copy}</p>
            </div>
          </div>
        ) : null}

        {activeCard.type === "question" ? (
          <div className="practice-answer-box">
            <div className="answer-toolbar">
              <span className="answer-tag">{answerVisible ? "Answer shown" : "Answer hidden"}</span>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setAnswerVisible((current) => !current)}
              >
                {answerVisible ? "Hide answer" : "Show answer"}
              </button>
            </div>
            <div className="gujarati-callout">
              <p className="gujarati-label">{activeGujaratiSupport.label}</p>
              <p className="gujarati-copy">{activeGujaratiSupport.copy}</p>
            </div>
            {answerVisible ? (
              <p className="practice-answer">{activeCard.answer}</p>
            ) : (
              <p className="field-note">
                Read the question out loud, think for a moment, then show the answer.
              </p>
            )}
          </div>
        ) : null}

        <div className="confidence-box">
          <p className="confidence-title">How did that feel?</p>
          <div className="confidence-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => handleResponse("know")}
              disabled={isQuestionPhase && !answerVisible}
            >
              I know it
            </button>
            <button
              type="button"
              className="button button-secondary"
              onClick={() => handleResponse("practice")}
              disabled={isQuestionPhase && !answerVisible}
            >
              Need more practice
            </button>
          </div>
          {isQuestionPhase && !answerVisible ? (
            <p className="field-note">Show the answer first, then choose how it felt.</p>
          ) : null}
        </div>

        <div className="action-row">
          <button type="button" className="button button-secondary" onClick={movePrevious} disabled={activeIndex === 0}>
            Back
          </button>
        </div>
      </div>
    </section>
  );
}
