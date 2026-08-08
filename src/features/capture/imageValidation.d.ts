export const allowedMimeTypes: Set<string>;
export const maxFileSizeBytes: number;

export type ValidationResult = {
  ok: boolean;
  error: string | null;
};

export function validateLessonImage(file: File | null | undefined): ValidationResult;
export function getImageSelectionError(file: File | null | undefined, source?: "camera" | "gallery"): string;
