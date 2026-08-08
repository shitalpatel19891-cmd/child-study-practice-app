"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  getImageSelectionError,
  validateLessonImage,
  maxFileSizeBytes,
} from "./imageValidation";
import { buildLessonPlan } from "@/features/lesson-parse/lessonParser";
import { saveProcessedLesson } from "@/features/lesson-parse/processedLessonStore";
import { extractLessonFromImage } from "@/features/lesson-parse/lessonExtractor";
import { extractTextWithTesseract } from "@/features/lesson-parse/tesseractOcr";
import { getOcrReadiness } from "@/features/lesson-parse/ocrReadiness";

type CaptureSource = "camera" | "gallery";

type PreviewState = {
  name: string;
  sizeLabel: string;
  typeLabel: string;
  sourceLabel: string;
  url: string;
};

function formatBytes(bytes: number) {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function describeMimeType(type: string) {
  if (!type) {
    return "Image";
  }

  const value = type.toLowerCase();

  if (value.includes("jpeg") || value.includes("jpg")) {
    return "JPEG image";
  }
  if (value.includes("png")) {
    return "PNG image";
  }
  if (value.includes("webp")) {
    return "WebP image";
  }
  if (value.includes("heic") || value.includes("heif")) {
    return "Phone photo";
  }

  return "Image";
}

export function LessonImageUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [source, setSource] = useState<CaptureSource>("gallery");
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<PreviewState | null>(null);
  const [isPreparing, setIsPreparing] = useState(false);
  const [lessonText, setLessonText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processedLessonId, setProcessedLessonId] = useState<string | null>(null);
  const [processingError, setProcessingError] = useState<string | null>(null);
  const [processingStatus, setProcessingStatus] = useState<string | null>(null);
  const preparationTimerRef = useRef<number | null>(null);
  const selectedFileRef = useRef<File | null>(null);

  const captureAttribute = source === "camera" ? "environment" : undefined;

  useEffect(() => {
    return () => {
      if (preparationTimerRef.current !== null) {
        window.clearTimeout(preparationTimerRef.current);
      }
      if (preview) {
        URL.revokeObjectURL(preview.url);
      }
    };
  }, [preview]);

  function openPicker(nextSource: CaptureSource) {
    setSource(nextSource);
    setError(null);
    window.setTimeout(() => {
      inputRef.current?.click();
    }, 0);
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    const result = validateLessonImage(file ?? null);

    if (!result.ok || !file) {
      setIsPreparing(false);
      setError(!file ? getImageSelectionError(file ?? null, source) : result.error);
      setPreview((current) => {
        if (current) {
          URL.revokeObjectURL(current.url);
        }

        return null;
      });
      event.target.value = "";
      return;
    }

    const url = URL.createObjectURL(file);
    selectedFileRef.current = file;
    setError(null);
    setIsPreparing(true);
    if (preparationTimerRef.current !== null) {
      window.clearTimeout(preparationTimerRef.current);
    }
    preparationTimerRef.current = window.setTimeout(() => {
      setPreview((current) => {
        if (current) {
          URL.revokeObjectURL(current.url);
        }

        return {
          name: file.name,
          sizeLabel: formatBytes(file.size),
          typeLabel: describeMimeType(file.type),
          sourceLabel: source === "camera" ? "Camera" : "Gallery or files",
          url,
        };
      });
      setIsPreparing(false);
      preparationTimerRef.current = null;
    }, 350);
  }

  function clearSelection() {
    if (preparationTimerRef.current !== null) {
      window.clearTimeout(preparationTimerRef.current);
      preparationTimerRef.current = null;
    }
    setIsPreparing(false);
    if (preview) {
      URL.revokeObjectURL(preview.url);
    }
    setPreview(null);
    selectedFileRef.current = null;
    setLessonText("");
    setProcessedLessonId(null);
    setProcessingError(null);
    setProcessingStatus(null);
    setError(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  function processLesson() {
    if (!preview || !lessonText.trim()) {
      setProcessingError("Add the lesson text before creating practice.");
      return;
    }

    setProcessingError(null);
    setProcessingStatus(null);
    setIsProcessing(true);
    const lessonId = "uploaded-" + Date.now();
    const lesson = buildLessonPlan(lessonText, { lessonId });

    window.setTimeout(() => {
      try {
        saveProcessedLesson(window.localStorage, lesson);
        setProcessedLessonId(lesson.id);
      } catch {
        setProcessingError(
          "This browser could not save the lesson. Check storage permission and try again."
        );
      } finally {
        setIsProcessing(false);
      }
    }, 350);
  }

  async function readImageWithOcr() {
    const file = selectedFileRef.current;
    if (!file) {
      setProcessingError("Choose a lesson image before starting OCR.");
      return;
    }

    const readiness = getOcrReadiness({
      isBrowser: typeof window !== "undefined",
      isOnline: typeof navigator !== "undefined" ? navigator.onLine : false,
    });
    if (!readiness.ready) {
      setProcessingError(readiness.message);
      return;
    }

    setProcessingError(null);
    setProcessingStatus(null);
    setProcessedLessonId(null);
    setIsProcessing(true);

    const result = await extractLessonFromImage(file, {
      lessonId: "ocr-" + Date.now(),
      extractText: (image) =>
        extractTextWithTesseract(image, {
          onProgress: ({ status, progress }) => {
            setProcessingStatus(
              status ? "OCR: " + status + " (" + Math.round(progress * 100) + "%)" : null
            );
          },
        }),
    });

    setIsProcessing(false);
    setProcessingStatus(null);
    if (result.status === "ready") {
      setLessonText(result.lesson.sourceText);
      setProcessingError(null);
      setProcessedLessonId(result.lesson.id);
      try {
        saveProcessedLesson(window.localStorage, result.lesson);
      } catch {
        setProcessingError("OCR worked, but this browser could not save the lesson offline.");
      }
      return;
    }

    setProcessingError(result.message);
  }

  return (
    <section className="capture-layout">
      <div className="panel upload-panel">
        <div className="upload-actions">
          <button type="button" className="button button-primary" onClick={() => openPicker("camera")}>
            Open camera
          </button>
          <button type="button" className="button button-secondary" onClick={() => openPicker("gallery")}>
            Choose photo
          </button>
          <input
            ref={inputRef}
            className="sr-only"
            type="file"
            accept="image/*"
            capture={captureAttribute}
            onChange={handleFileChange}
          />
        </div>

        <p className="field-note">
          Use a clear photo of one lesson page. The app accepts common image types and keeps the first
          processed lesson available offline later. Max size: {formatBytes(maxFileSizeBytes)}.
        </p>

        <ul className="help-list" aria-label="Capture tips">
          <li>One page per photo gives the cleanest results.</li>
          <li>Keep the page flat and well lit.</li>
          <li>Blurred or dark photos will be hard to read.</li>
        </ul>

        {error ? (
          <div className="status-banner status-banner-error" role="alert">
            {error}
          </div>
        ) : null}
      </div>

      <div className="panel preview-panel">
        <div className="panel-heading-row">
          <h2 className="panel-title">Preview</h2>
          {preview ? (
            <button type="button" className="button button-ghost" onClick={clearSelection}>
              Remove
            </button>
          ) : null}
        </div>

        {isPreparing ? (
          <div className="status-banner status-banner-info" role="status" aria-live="polite">
            Preparing the image preview...
          </div>
        ) : null}

        {preview && !isPreparing ? (
          <div className="preview-card">
            <div className="preview-image-frame">
              <Image
                className="preview-image"
                src={preview.url}
                alt={`Preview of ${preview.name}`}
                fill
                sizes="(min-width: 720px) 45vw, 100vw"
                unoptimized
              />
            </div>
            <dl className="preview-meta">
              <div>
                <dt>File</dt>
                <dd>{preview.name}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{preview.typeLabel}</dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>{preview.sourceLabel}</dd>
              </div>
              <div>
                <dt>Size</dt>
                <dd>{preview.sizeLabel}</dd>
              </div>
            </dl>
            <div className="lesson-processing-box">
              <label className="field-label" htmlFor="lesson-text">
                Lesson text for practice
              </label>
              <p className="field-note">
                OCR is the next integration. For now, paste the text from the page so the local
                parser can create vocabulary and questions.
              </p>
              <textarea
                id="lesson-text"
                className="lesson-textarea"
                value={lessonText}
                onChange={(event) => setLessonText(event.target.value)}
                placeholder="Plants need water and sunlight..."
                rows={6}
                disabled={isProcessing}
              />
              <button
                type="button"
                className="button button-primary"
                onClick={processLesson}
                disabled={isProcessing}
              >
                {isProcessing ? "Creating practice..." : "Create practice lesson"}
              </button>
              <button
                type="button"
                className="button button-secondary"
                onClick={readImageWithOcr}
                disabled={isProcessing}
              >
                {isProcessing ? "Reading image..." : "Read image with OCR"}
              </button>
              {processingError ? (
                <div className="status-banner status-banner-error" role="alert">
                  {processingError}
                </div>
              ) : null}
              {processingStatus ? (
                <div className="status-banner status-banner-info" role="status" aria-live="polite">
                  {processingStatus}
                </div>
              ) : null}
              {processedLessonId ? (
                <div className="status-banner status-banner-success" role="status">
                  Lesson saved on this device.{" "}
                  <Link href={`/review/${processedLessonId}`} className="inline-link">
                    Review lesson
                  </Link>
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="empty-state" role="status">
            <p className="empty-state-title">No lesson page selected yet</p>
            <p className="empty-state-copy">
              Tap camera or choose photo to upload the first lesson page.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
