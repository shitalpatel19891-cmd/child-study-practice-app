const test = require("node:test");
const assert = require("node:assert/strict");
const {
  STORAGE_KEY,
  readOfflineLessons,
  saveOfflineLesson,
  removeOfflineLesson,
  clearOfflineLessons,
} = require("../../src/features/progress/offlineLessonStore");

function createStorage(initial = {}) {
  const data = new Map(Object.entries(initial));

  return {
    getItem(key) {
      return data.has(key) ? data.get(key) : null;
    },
    setItem(key, value) {
      data.set(key, String(value));
    },
    removeItem(key) {
      data.delete(key);
    },
  };
}

test("saveOfflineLesson stores the latest lesson first and replaces duplicates", () => {
  const storage = createStorage();

  saveOfflineLesson(storage, {
    id: "demo-1",
    title: "A Fruit Basket",
    summary: "Apples are red.",
    isFallback: false,
  });
  const next = saveOfflineLesson(storage, {
    id: "demo-1",
    title: "A Fruit Basket",
    summary: "Apples are red and bananas are yellow.",
    isFallback: false,
  });

  assert.equal(next.length, 1);
  assert.equal(next[0].summary, "Apples are red and bananas are yellow.");
});

test("readOfflineLessons safely handles missing or malformed storage", () => {
  const emptyStorage = createStorage();
  const malformedStorage = createStorage({ [STORAGE_KEY]: "{not-json" });

  assert.deepEqual(readOfflineLessons(emptyStorage), []);
  assert.deepEqual(readOfflineLessons(malformedStorage), []);
});

test("removeOfflineLesson deletes a lesson and clearOfflineLessons removes the cache", () => {
  const storage = createStorage();

  saveOfflineLesson(storage, {
    id: "demo-1",
    title: "A Fruit Basket",
    summary: "Apples are red.",
    isFallback: false,
  });
  saveOfflineLesson(storage, {
    id: "demo-2",
    title: "My School Day",
    summary: "I read and write.",
    isFallback: false,
  });

  const afterRemove = removeOfflineLesson(storage, "demo-1");

  assert.equal(afterRemove.length, 1);
  assert.equal(afterRemove[0].id, "demo-2");

  clearOfflineLessons(storage);
  assert.equal(storage.getItem(STORAGE_KEY), null);
});
