"use client";

import { useEffect, useState } from "react";
import { getProgressStats, readProgress } from "@/features/progress/progressStore";

type Stats = {
  completedSessions: number;
  reviewedCards: number;
  dayStreak: number;
};

const EMPTY_STATS: Stats = {
  completedSessions: 0,
  reviewedCards: 0,
  dayStreak: 0,
};

export function ProgressStatsClient() {
  const [stats, setStats] = useState<Stats>(EMPTY_STATS);

  useEffect(() => {
    setStats(getProgressStats(readProgress(window.localStorage)));
  }, []);

  return (
    <div className="stats-grid">
      <section className="panel stat-card">
        <span className="stat-value">{stats.completedSessions}</span>
        <span className="stat-label">Lessons completed</span>
      </section>
      <section className="panel stat-card">
        <span className="stat-value">{stats.dayStreak}</span>
        <span className="stat-label">Day streak</span>
      </section>
      <section className="panel stat-card">
        <span className="stat-value">{stats.reviewedCards}</span>
        <span className="stat-label">Cards reviewed</span>
      </section>
    </div>
  );
}
