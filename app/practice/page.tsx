import Link from "next/link";
import { PageFrame } from "@/shared/components/PageFrame";
import { getPracticeLessons } from "@/features/practice/lessonCatalog";
import { SavedLessonsClient } from "./SavedLessonsClient";

export default function PracticeIndexPage() {
  const sampleLessons = getPracticeLessons();

  return (
    <PageFrame
      eyebrow="Practice"
      title="Pick a lesson to review"
      description="Choose a sample lesson, or open a lesson created from the capture screen."
    >
      <div className="card-grid">
        {sampleLessons.map((lesson) => (
          <article key={lesson.id} className="panel lesson-card">
            <p className="lesson-card-kicker">Sample lesson</p>
            <h2 className="lesson-card-title">{lesson.title}</h2>
            <p className="lesson-card-copy">{lesson.summary}</p>
            <Link href={`/practice/${lesson.id}`} className="button button-primary">
              Open practice
            </Link>
          </article>
        ))}
      </div>
      <SavedLessonsClient />
    </PageFrame>
  );
}
