function getOcrReadiness({ isBrowser, isOnline }) {
  if (!isBrowser) {
    return {
      ready: false,
      message: "OCR is available only in a browser.",
    };
  }

  if (!isOnline) {
    return {
      ready: false,
      message: "Connect to the internet once to load OCR language data, or paste the lesson text manually.",
    };
  }

  return {
    ready: true,
    message: "",
  };
}

module.exports = {
  getOcrReadiness,
};
