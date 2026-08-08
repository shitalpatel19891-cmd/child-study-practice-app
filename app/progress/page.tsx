import { PageFrame } from "@/shared/components/PageFrame";
import { OfflineLessonsClient } from "./OfflineLessonsClient";
import { ProgressStatsClient } from "./ProgressStatsClient";

export default function ProgressPage() {
  return (
    <PageFrame
      eyebrow="Progress"
      title="Daily practice progress"
      description="See completed practice, today&apos;s streak, and lessons saved for offline review."
    >
      <ProgressStatsClient />
      <OfflineLessonsClient />
    </PageFrame>
  );
}
