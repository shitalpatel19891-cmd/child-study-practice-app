export type CardResponse = "know" | "practice";

export type SessionScore = {
  score: number;
  maxScore: number;
  answeredCards: number;
  totalCards: number;
  encouragement: string;
};

export const POINTS: { know: number; practice: number };
export function scorePracticeSession(
  cards: Array<{ id: string }>,
  responses?: Record<string, CardResponse>
): SessionScore;
