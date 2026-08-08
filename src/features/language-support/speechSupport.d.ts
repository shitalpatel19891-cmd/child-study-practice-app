export type SpeechReadiness = {
  supported: boolean;
  message: string;
};

export function getSpeechReadiness(environment?: {
  isBrowser?: boolean;
  hasSpeechSynthesis?: boolean;
  hasUtterance?: boolean;
}): SpeechReadiness;

export function speakText(
  text: string,
  environment: {
    isBrowser?: boolean;
    hasSpeechSynthesis?: boolean;
    hasUtterance?: boolean;
    speechSynthesis: { cancel(): void; speak(utterance: unknown): void };
    SpeechSynthesisUtterance: new (text: string) => { lang: string };
    language?: string;
  }
): boolean;

export function stopSpeaking(environment?: { speechSynthesis?: { cancel(): void } }): void;
