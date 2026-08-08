import Link from "next/link";
import { PageFrame } from "@/shared/components/PageFrame";
import { getLessonById } from "@/features/practice/lessonCatalog";
import { ProcessedLessonClient } from "./ProcessedLessonClient";

export default async function LessonPracticePage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = getLessonById(lessonId);

  return (
    <PageFrame
      eyebrow="Practice session"
      title={lesson.title}
      description="The child can move through vocabulary, question-answer practice, and a safe fallback when lesson text is incomplete."
    >
      <ProcessedLessonClient lessonId={lessonId} serverLesson={lesson} />
      <div className="panel">
        <p className="panel-copy">
          Current lesson ID: <strong>{lessonId}</strong>
        </p>
        <Link href="/practice" className="button button-secondary">
          Back to lessons
        </Link>
      </div>
    </PageFrame>
  );
}
