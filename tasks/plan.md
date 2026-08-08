# Implementation Plan: Child Study Practice App

## Overview
Build a mobile-first web study app for a 7-year-old that turns uploaded lesson images into simple, child-friendly practice. The first version should help with the English/Gujarati language gap by extracting lesson content, presenting vocabulary and meanings in an easy format, and generating short question-and-answer practice sessions with lightweight progress tracking.

## Architecture Decisions
- Use Next.js App Router plus TypeScript so the app has a modern web foundation with file-based routing, layouts, and browser-first deployment.
- Add a PWA layer with a manifest, service worker, and IndexedDB or Cache Storage so processed lessons remain usable offline after the first processing step.
- Separate the app into capture, lesson processing, practice, language support, and progress modules so OCR/AI behavior can be swapped without rewriting the UI.
- Keep child data local by default and treat any cloud OCR/AI usage as an explicit parent-controlled dependency.
- Make the parent the setup and oversight user, while the child experiences a simple, guided, tap-first interface.

## Task List

### Phase 1: Foundation
- [x] Task 1: Scaffold the web app with responsive routing, theme, and a child-friendly home screen.
- [x] Task 2: Add lesson image import flow from camera, gallery, or file picker with basic validation and preview.

### Checkpoint: Foundation
- [x] Parent can reach the image import flow.
- [x] Uploaded images are validated and previewed.
- [ ] App launch still needs a real Android browser smoke test.

### Phase 2: Core Features
- [x] Task 3: Implement the lesson extraction pipeline interface for OCR and text cleanup, with a local fallback and Tesseract.js adapter.
- [x] Task 4: Build the practice session experience for vocabulary, meanings, and short question-answer drills.
- [x] Task 5: Add Gujarati support for meanings, prompts, and fallback explanations.
- [x] Task 6: Add offline persistence for processed lessons using browser storage and PWA caching.

### Checkpoint: Core Features
- [x] A lesson image can move from import to extracted lesson content when OCR is available.
- [x] The child can complete at least one practice session end-to-end.
- [x] Gujarati-assisted help is visible in the practice flow.
- [x] Previously processed lessons are stored for offline reopening.

### Phase 3: Progress and Polish
- [x] Task 7: Add daily practice tracking, lesson completion state, and simple streak/progress feedback.
- [x] Task 8: Add error states, loading states, and browser-permission fallbacks for weak OCR or incomplete lesson output.
- [x] Task 9: Add focused unit and integration tests for the capture, parsing, practice, OCR fallback, and offline flows.

### Phase 4: Final MVP
- [ ] Task 10: Add child-friendly confidence choices, points, and encouragement to each practice session.
- [ ] Task 11: Add parent review/editing for extracted vocabulary and question answers.
- [ ] Task 12: Add optional read-aloud support with a browser capability fallback.
- [ ] Task 13: Complete Android browser smoke testing and resolve production build/deployment blockers.

### Checkpoint: Final MVP
- [ ] Core flow works in a mobile browser from image upload to practice completion.
- [ ] A child can earn simple progress feedback without needing to type answers.
- [ ] A parent can correct weak OCR before practice.
- [ ] The app remains simple enough for a 7-year-old to use with minimal help.
- [ ] Production build and Android smoke tests pass.

## Risks and Mitigations
| Risk | Impact | Mitigation |
|------|--------|------------|
| OCR quality is poor on school pages | High | Keep the manual text fallback and add parent editing before practice. |
| Gujarati translations are awkward or inconsistent | High | Keep Gujarati as supportive helper text, not the only instruction layer, and allow parent review. |
| The child flow becomes too complex | High | Keep the first version to one lesson at a time, big buttons, and short sessions. |
| External AI/API usage adds cost or privacy concerns | Medium | Make external processing optional and parent-controlled, and document what leaves the device. |
| Web delivery loses native APK advantages like install-time trust, deeper file access, and consistent camera behavior | High | Use a mobile-first responsive UI, test camera/file upload on target Android browsers, and accept that some devices may need gallery upload instead of live capture. |
| Offline lesson data can be lost if browser storage is cleared or evicted | Medium | Keep processed lessons small, warn the parent before clearing data, and design the app so the child can re-download or reprocess a lesson if needed. |
| PWA offline behavior differs across browsers and may be weaker on some mobile devices | Medium | Test offline caching on target Android browsers and provide a clear reconnect path if browser storage is unavailable. |
| Scope expands into a full tutoring platform | Medium | Limit MVP to upload, extract, practice, and progress tracking. |

## Open Questions
- OCR uses local Tesseract.js first; cloud OCR remains optional later.
- Parent editing is planned for the final MVP phase.
- Voice read-aloud is planned as optional progressive enhancement.
- Should lesson files be limited to images only, or include PDFs too?
- Do you want the app to be a pure web app, or should we leave room for a future native wrapper if browser behavior is inconsistent?
