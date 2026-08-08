"use client";

import { useEffect, useState } from "react";
import type { LessonPlan } from "@/features/lesson-parse/lessonParser";
import { getProcessedLesson } from "@/features/lesson-parse/processedLessonStore";
import { PracticeSession } from "@/features/practice/PracticeSession";

export function ProcessedLessonClient({
  lessonId,
  serverLesson,
}: {
  lessonId: string;
  serverLesson: LessonPlan;
}) {
  const [lesson, setLesson] = useState(serverLesson);

  useEffect(() => {
    const storedLesson = getProcessedLesson(window.localStorage, lessonId);
    if (storedLesson) {
      setLesson(storedLesson);
    }
  }, [lessonId]);

  return <PracticeSession lesson={lesson} />;
}
