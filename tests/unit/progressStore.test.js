const test = require("node:test");
const assert = require("node:assert/strict");
const {
  STORAGE_KEY,
  readProgress,
  recordSession,
  getProgressStats,
} = require("../../src/features/progress/progressStore");

function createStorage() {
  const data = new Map();
  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
  };
}

test("recordSession persists completion totals and deduplicates streak dates", () => {
  const storage = createStorage();

  recordSession(storage, { date: "2026-08-08", completedAt: "2026-08-08T10:00:00Z", reviewedCards: 4 });
  const progress = recordSession(storage, {
    date: "2026-08-08",
    completedAt: "2026-08-08T11:00:00Z",
    reviewedCards: 3,
  });

  assert.deepEqual(progress.completedDates, ["2026-08-08"]);
  assert.equal(progress.completedSessions, 2);
  assert.equal(progress.reviewedCards, 7);
  assert.equal(readProgress(storage).lastCompletedAt, "2026-08-08T11:00:00Z");
});

test("getProgressStats calculates a consecutive current-day streak", () => {
  const progress = {
    completedDates: ["2026-08-06", "2026-08-07", "2026-08-08"],
    completedSessions: 3,
    reviewedCards: 9,
    lastCompletedAt: "2026-08-08T10:00:00Z",
  };

  assert.deepEqual(getProgressStats(progress, new Date("2026-08-08T18:00:00Z")), {
    completedSessions: 3,
    reviewedCards: 9,
    dayStreak: 3,
  });
  assert.equal(getProgressStats(progress, new Date("2026-08-10T18:00:00Z")).dayStreak, 0);
});

test("malformed progress storage falls back safely", () => {
  const storage = createStorage();
  storage.setItem(STORAGE_KEY, "not-json");
  assert.deepEqual(readProgress(storage), {
    completedDates: [],
    completedSessions: 0,
    reviewedCards: 0,
    lastCompletedAt: "",
  });
});
