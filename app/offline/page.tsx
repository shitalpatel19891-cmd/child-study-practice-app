import Link from "next/link";
import { PageFrame } from "@/shared/components/PageFrame";

export default function OfflinePage() {
  return (
    <PageFrame
      eyebrow="Offline"
      title="You are offline"
      description="The app shell is cached, so you can still open saved lessons and return to the home screen."
    >
      <div className="panel">
        <p className="panel-copy">
          If a lesson was already processed, it should still be available from
          browser storage. New uploads will work again when the connection comes
          back.
        </p>
        <div className="action-row">
          <Link href="/" className="button button-primary">
            Go home
          </Link>
          <Link href="/progress" className="button button-secondary">
            Open progress
          </Link>
        </div>
      </div>
    </PageFrame>
  );
}
