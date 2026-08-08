export type ProgressRecord = {
  completedDates: string[];
  completedSessions: number;
  reviewedCards: number;
  lastCompletedAt: string;
};

export type ProgressStats = {
  completedSessions: number;
  reviewedCards: number;
  dayStreak: number;
};

export function readProgress(storage: Storage): ProgressRecord;
export function recordSession(
  storage: Storage,
  session?: { date?: string; completedAt?: string; reviewedCards?: number }
): ProgressRecord;
export function getProgressStats(progress: ProgressRecord, today?: Date): ProgressStats;
export function normalizeProgress(progress: unknown): ProgressRecord;
