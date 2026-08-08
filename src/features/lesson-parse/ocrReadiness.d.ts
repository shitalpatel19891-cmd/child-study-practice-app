export type OcrReadiness = {
  ready: boolean;
  message: string;
};

export function getOcrReadiness(options: {
  isBrowser: boolean;
  isOnline: boolean;
}): OcrReadiness;
