export type GujaratiPracticeSupport = {
  label: string;
  copy: string;
};

export function translatePhrase(text: string): string;
export function buildGujaratiPracticeSupport(card: {
  type?: "vocabulary" | "question" | string;
  prompt?: string;
  title?: string;
  gujaratiMeaning?: string;
} | null | undefined): GujaratiPracticeSupport;
export function buildGujaratiLessonNotes(notes: string[] | null | undefined): string[];
export function buildGujaratiLessonSummary(summary: string): string;
