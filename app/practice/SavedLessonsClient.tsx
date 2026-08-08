"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readProcessedLessons } from "@/features/lesson-parse/processedLessonStore";

type SavedLesson = {
  id: string;
  title: string;
  summary: string;
  isFallback: boolean;
};

export function SavedLessonsClient() {
  const [lessons, setLessons] = useState<SavedLesson[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLessons(readProcessedLessons(window.localStorage));
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <section className="panel" aria-busy="true" aria-label="Loading saved lessons">
        <p className="field-note">Loading saved lessons...</p>
      </section>
    );
  }

  if (lessons.length === 0) {
    return (
      <section className="panel empty-state" role="status">
        <p className="empty-state-title">No uploaded lessons yet</p>
        <p className="empty-state-copy">
          Use Capture to create a lesson that can be practiced offline.
        </p>
        <Link href="/capture" className="button button-secondary">
          Capture a lesson
        </Link>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="panel-heading-row">
        <h2 className="panel-title">Saved on this device</h2>
        <span className="field-note">
          {lessons.length} lesson{lessons.length === 1 ? "" : "s"}
        </span>
      </div>
      <div className="card-grid">
        {lessons.map((lesson) => (
          <article key={lesson.id} className="lesson-card list-item">
            <p className="lesson-card-kicker">
              {lesson.isFallback ? "Fallback lesson" : "Uploaded lesson"}
            </p>
            <h3 className="lesson-card-title">{lesson.title}</h3>
            <p className="lesson-card-copy">{lesson.summary}</p>
            <div className="action-row">
              <Link href={"/review/" + lesson.id} className="button button-secondary">
                Review
              </Link>
              <Link href={"/practice/" + lesson.id} className="button button-primary">
                Resume practice
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
