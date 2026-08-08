import Link from "next/link";
import { PageFrame } from "@/shared/components/PageFrame";
import { LessonImageUpload } from "@/features/capture/LessonImageUpload";

export default function CapturePage() {
  return (
    <PageFrame
      eyebrow="Lesson capture"
      title="Upload a lesson page"
      description="Add a clear lesson photo. The app validates it locally and explains what to do if the camera or text reader cannot use it."
    >
      <div className="panel capture-copy">
        <p className="panel-copy">
          Pick a clean image of one page, paste its extracted text, and create a
          practice lesson. The saved lesson remains available if the connection drops later.
        </p>
        <div className="action-row">
          <Link href="/practice" className="button button-secondary">
            See practice
          </Link>
          <Link href="/progress" className="button button-ghost">
            View progress
          </Link>
        </div>
      </div>
      <LessonImageUpload />
    </PageFrame>
  );
}
