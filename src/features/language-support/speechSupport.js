function getSpeechReadiness(environment = {}) {
  const supported = Boolean(
    environment.isBrowser && environment.hasSpeechSynthesis && environment.hasUtterance
  );

  return {
    supported,
    message: supported
      ? ""
      : "Read aloud is not available in this browser. You can read the lesson together.",
  };
}

function speakText(text, environment = {}) {
  const readiness = getSpeechReadiness(environment);
  if (!readiness.supported || !text) {
    return false;
  }

  environment.speechSynthesis.cancel();
  const utterance = new environment.SpeechSynthesisUtterance(text);
  utterance.lang = environment.language || "en-IN";
  environment.speechSynthesis.speak(utterance);
  return true;
}

function stopSpeaking(environment = {}) {
  if (environment.speechSynthesis) {
    environment.speechSynthesis.cancel();
  }
}

module.exports = {
  getSpeechReadiness,
  speakText,
  stopSpeaking,
};
