# Child Study Practice

A mobile-first web app for turning school lesson pages into simple English and Gujarati practice for a child.

## What works

- Capture a lesson image from camera, gallery, or files.
- Run English and Gujarati OCR in the browser with Tesseract.js when online.
- Paste lesson text when OCR is unavailable.
- Review and correct vocabulary, meanings, questions, and answers as a parent.
- Practice with read-aloud support, confidence choices, points, and encouragement.
- Save processed lessons, practice progress, and streaks locally for offline use.
- Install the web app as a PWA on supported Android browsers.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a mobile-sized browser. The first OCR run needs an internet connection to load the English and Gujarati language data. After a lesson is processed, practice content is stored on the device and does not require a network connection.

## Verify changes

```bash
npm run verify
npm run lint
npm run build
```

`npm run verify` runs the 39 automated tests and TypeScript checking. The current managed development environment may return `spawn EPERM` during Next.js production builds; run `npm run build` in a normal local terminal or CI runner before deployment.

## Android smoke test

1. Start the app on a reachable development or staging URL over HTTPS.
2. Test camera and gallery upload, including permission denial and cancellation.
3. Run OCR once online, review corrections, and finish practice.
4. Turn on airplane mode and reopen Practice, Progress, and the saved lesson.
5. Confirm read-aloud works when supported and text practice remains usable when it is not.
