import Link from "next/link";
import { PageFrame } from "@/shared/components/PageFrame";
import { LessonReviewClient } from "./LessonReviewClient";

export default async function LessonReviewPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;

  return (
    <PageFrame
      eyebrow="Parent review"
      title="Review lesson content"
      description="Check vocabulary and answers before your child starts practice."
    >
      <LessonReviewClient lessonId={lessonId} />
      <Link href="/practice" className="button button-ghost">
        Back to lessons
      </Link>
    </PageFrame>
  );
}
