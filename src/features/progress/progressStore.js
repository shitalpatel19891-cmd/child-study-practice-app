const STORAGE_KEY = "child-study-practice:progress";

function readProgress(storage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return emptyProgress();
    }

    const parsed = JSON.parse(raw);
    return normalizeProgress(parsed);
  } catch {
    return emptyProgress();
  }
}

function recordSession(storage, session = {}) {
  const current = readProgress(storage);
  const date = normalizeDate(session.date || new Date().toISOString());
  const dates = current.completedDates.includes(date)
    ? current.completedDates
    : [...current.completedDates, date].sort();
  const next = normalizeProgress({
    completedDates: dates,
    completedSessions: current.completedSessions + 1,
    reviewedCards: current.reviewedCards + Math.max(0, Number(session.reviewedCards) || 0),
    lastCompletedAt: session.completedAt || new Date().toISOString(),
  });

  storage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

function getProgressStats(progress, today = new Date()) {
  const normalized = normalizeProgress(progress);
  const currentDate = normalizeDate(today.toISOString ? today.toISOString() : today);
  let streak = 0;
  let cursor = dateFromKey(currentDate);

  while (normalized.completedDates.includes(toDateKey(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  return {
    completedSessions: normalized.completedSessions,
    reviewedCards: normalized.reviewedCards,
    dayStreak: streak,
  };
}

function emptyProgress() {
  return {
    completedDates: [],
    completedSessions: 0,
    reviewedCards: 0,
    lastCompletedAt: "",
  };
}

function normalizeProgress(progress) {
  if (!progress || typeof progress !== "object") {
    return emptyProgress();
  }

  return {
    completedDates: Array.isArray(progress.completedDates)
      ? [...new Set(progress.completedDates.map(normalizeDate).filter(Boolean))].sort()
      : [],
    completedSessions: Math.max(0, Number(progress.completedSessions) || 0),
    reviewedCards: Math.max(0, Number(progress.reviewedCards) || 0),
    lastCompletedAt: String(progress.lastCompletedAt || ""),
  };
}

function normalizeDate(value) {
  const text = String(value || "");
  const match = text.match(/^\d{4}-\d{2}-\d{2}/);
  return match ? match[0] : "";
}

function dateFromKey(value) {
  return new Date(`${value}T00:00:00.000Z`);
}

function toDateKey(value) {
  return value.toISOString().slice(0, 10);
}

module.exports = {
  STORAGE_KEY,
  readProgress,
  recordSession,
  getProgressStats,
  normalizeProgress,
};
