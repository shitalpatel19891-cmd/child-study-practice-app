# Spec: Child Study Practice App

## Assumptions I'm Making
1. This is a new greenfield web app, optimized for mobile browsers and packaged as a PWA from the start.
2. The first version is for one parent-managed child account, not a multi-user classroom product.
3. Lesson pages will be uploaded as images from the phone camera or gallery.
4. The app will support English content with Gujarati assistance for meaning and explanation.
5. The app will focus on simple daily practice, not full tutoring, grading, or school administration.
6. The app may use AI/OCR services to extract and simplify lesson content.
7. After a lesson is processed, the child should be able to keep practicing offline from saved content.

## Objective
Build a kid-friendly web app that helps a 7-year-old practice school lessons every day on a phone browser.

The main problem is a language gap: the child studies in English but is more comfortable in Gujarati. The app should let a parent upload or scan a lesson page, then turn that page into easy practice activities:
- vocabulary with meanings
- Gujarati-assisted explanations
- simple question and answer practice
- lightweight repetition so the child can learn a little each day

Success means the child can use the app with minimal adult help and stay engaged long enough to learn from the uploaded lesson page.

## Tech Stack
Proposed stack for MVP:
- Web app: Next.js App Router
- Language: TypeScript
- Styling: responsive component-based UI with Tailwind CSS or similar
- Local state: browser storage or lightweight client cache
- Offline support: PWA manifest, service worker, and IndexedDB or Cache Storage for processed lesson content
- Backend: optional for MVP, but recommended if OCR/AI processing is needed
- OCR / text extraction: cloud API or browser/device-adjacent OCR depending on cost and quality
- AI content simplification: cloud LLM service or equivalent text-processing pipeline

This stack is the current default choice for implementation.

## Commands
These commands are placeholders until the app is scaffolded:
- Dev: `npm run dev`
- Test: `npm test`
- Build: `npm run build`
- Lint: `npm run lint`

If the implementation uses a different package manager or deployment target, these commands must be replaced with the real project commands before coding starts.

## Project Structure
Proposed structure for a web app:

```text
app/
  layout.tsx               -> app shell, routing, layout, and metadata
  page.tsx                 -> home screen
  capture/page.tsx         -> camera, upload, and image preview flow
  practice/[lessonId]/     -> vocabulary, Q&A, and quiz screens
  progress/page.tsx        -> practice streaks and completion tracking
src/
  features/
    lesson-parse/          -> OCR and lesson extraction logic
    language-support/      -> Gujarati translation and display helpers
  shared/
    components/            -> reusable UI components
    services/              -> API clients, IndexedDB, and storage helpers
    models/                -> shared data models
tests/
  unit/
  component/
  integration/
public/
  manifest.webmanifest     -> PWA manifest
  icons/                   -> app icons
docs/
  child-study-app-spec.md
```

## Code Style
Keep the app simple, readable, and child-safe.

Example:

```tsx
type PracticeCardProps = {
  word: string;
  meaning: string;
};

export function PracticeCard({ word, meaning }: PracticeCardProps) {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm">
      <h2 className="text-2xl font-semibold">{word}</h2>
      <p className="mt-2 text-lg">{meaning}</p>
    </article>
  );
}
```

Conventions:
- Use clear, child-friendly labels and short sentences.
- Prefer small widgets and straightforward state flow.
- Avoid dense screens and complex navigation.
- Keep English as the primary teaching language and Gujarati as support, not noise.
- Use large tap targets and readable typography.

## Testing Strategy
Testing should focus on correctness, clarity, and safety of the child-facing flow.

Required test layers:
- Unit tests for lesson parsing, content formatting, and Gujarati/English mapping
- Component tests for upload flow, practice cards, quiz screens, and empty/error states
- Integration tests for end-to-end upload-to-practice flow
- Offline tests for cached lesson content and reconnect fallback

Initial coverage priorities:
- Image upload path in mobile browsers
- Lesson text extraction handling
- Vocabulary and Q&A generation display
- Error states when OCR or AI processing fails or browser permissions are denied
- Persistence of daily practice progress
- Offline reopening of previously processed lessons

## Boundaries
- Always:
  - Keep the UI simple enough for a 7-year-old.
  - Validate uploaded image inputs before processing.
  - Show clear fallback states when OCR or AI output is weak.
  - Run tests before merging changes.
  - Keep Gujarati support readable and easy to switch on/off.
- Ask first:
  - Any dependency that sends lesson images to a third-party service.
  - Adding login, accounts, or cloud sync.
  - Storing child data beyond local device storage.
  - Changing the app from web-first to native mobile.
  - Any paid API or model usage.
- Never:
  - Expose raw OCR output without cleaning it first.
  - Show adult-oriented UI or ads.
  - Collect unnecessary personal data.
  - Make the child depend on typing long text.
  - Hide costs or external service usage from the parent.

## Success Criteria
The MVP is successful when:
- A parent can upload or scan a lesson page image.
- The app extracts lesson content with acceptable accuracy for common school pages.
- The app presents at least three practice modes:
  - word meaning practice
  - simple question and answer practice
  - review or repetition mode
- Gujarati support helps explain unfamiliar English words or phrases.
- The child can complete a practice session without confusion about what to do next.
- The app works smoothly on a typical Android phone browser.
- After processing, the lesson content remains available offline for review and practice.
- Basic progress is visible, such as a streak, completed lessons, or reviewed words.

## Open Questions
- Should lesson processing happen fully on-device, fully in the cloud, or as a hybrid?
- Do you want voice support, such as read-aloud English pronunciation?
- Should the app support only uploaded photos, or also PDF lesson files?
- Should the parent be able to review or edit extracted questions and answers before the child sees them?
