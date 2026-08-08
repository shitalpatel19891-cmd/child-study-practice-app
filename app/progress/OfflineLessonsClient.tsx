"use client";

import { useEffect, useState } from "react";
import {
  clearOfflineLessons,
  readOfflineLessons,
  removeOfflineLesson,
} from "@/features/progress/offlineLessonStore";

type OfflineLessonRecord = {
  id: string;
  title: string;
  summary: string;
  isFallback: boolean;
  savedAt: string;
};

function formatSavedAt(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

export function OfflineLessonsClient() {
  const [lessons, setLessons] = useState<OfflineLessonRecord[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    setLessons(readOfflineLessons(window.localStorage));
  }, []);

  function handleRemove(id: string) {
    setLessons(removeOfflineLesson(window.localStorage, id));
  }

  function handleClear() {
    clearOfflineLessons(window.localStorage);
    setLessons([]);
  }

  return (
    <div className="panel">
      <div className="panel-heading-row">
        <h2 className="panel-title">Offline lessons</h2>
        {lessons.length > 0 ? (
          <button type="button" className="button button-ghost" onClick={handleClear}>
            Clear all
          </button>
        ) : null}
      </div>

      {!ready ? (
        <p className="field-note">Loading offline lessons...</p>
      ) : lessons.length === 0 ? (
        <div className="empty-state" role="status">
          <p className="empty-state-title">No saved lessons yet</p>
          <p className="empty-state-copy">
            Once a lesson is practiced, it will be stored here for offline review.
          </p>
        </div>
      ) : (
        <div className="offline-list">
          {lessons.map((lesson) => (
            <article key={lesson.id} className="offline-item">
              <div>
                <p className="lesson-card-kicker">
                  {lesson.isFallback ? "Fallback" : "Saved lesson"}
                </p>
                <h3 className="lesson-card-title">{lesson.title}</h3>
                <p className="lesson-card-copy">{lesson.summary}</p>
              </div>
              <div className="offline-item-meta">
                <span>Saved {formatSavedAt(lesson.savedAt)}</span>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => handleRemove(lesson.id)}
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
