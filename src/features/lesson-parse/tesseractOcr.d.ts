export function extractTextWithTesseract(
  file: File,
  options?: {
    onProgress?: (event: { status: string; progress: number }) => void;
  }
): Promise<string>;
