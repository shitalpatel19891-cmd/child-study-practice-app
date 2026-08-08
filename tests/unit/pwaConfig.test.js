const test = require("node:test");
const assert = require("node:assert/strict");
const {
  APP_SHELL_URLS,
  STATIC_URLS,
  CACHE_NAME,
  APP_SHELL_CACHE_NAME,
} = require("../../src/shared/pwa/pwaConfig");

test("PWA config includes the app shell routes and static assets", () => {
  assert.deepEqual(APP_SHELL_URLS, ["/", "/capture", "/practice", "/progress", "/offline"]);
  assert.deepEqual(STATIC_URLS, ["/manifest.webmanifest", "/icon.svg"]);
});

test("PWA config uses stable cache names", () => {
  assert.match(CACHE_NAME, /^child-study-practice-pwa-/);
  assert.match(APP_SHELL_CACHE_NAME, /^child-study-practice-shell-/);
});
