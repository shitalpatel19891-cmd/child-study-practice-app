export function extractTextWithTesseract(
  file: File,
  options?: {
    onProgress?: (event: { status: string; progress: number }) => void;
  }
): Promise<string>;

export function hasLatinLetter(text: string): boolean;
export function hasGujaratiLetter(text: string): boolean;
export function mergeScriptWords(
  englishWords: Array<{ text: string; confidence: number; x: number; y: number; right: number; bottom: number }>,
  gujaratiWords: Array<{ text: string; confidence: number; x: number; y: number; right: number; bottom: number }>
): string;
