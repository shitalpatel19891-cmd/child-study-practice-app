const phraseMap = [
  {
    match: /^A useful word from the lesson: (.+)\.$/i,
    translate: (_match, word) => `પાઠમાંથી એક ઉપયોગી શબ્દ: ${word}.`,
  },
  {
    match: /^What is the main idea of "(.+)"\?$/i,
    translate: (_match, title) => `આ પાઠનો મુખ્ય વિચાર શું છે: "${title}"?`,
  },
  {
    match: /^What is one more detail from the lesson\?$/i,
    translate: () => "પાઠમાંથી એક વધુ વિગતો શું છે?",
  },
  {
    match: /^Tap to see the answer\.$/i,
    translate: () => "જવાબ જોવા માટે ટૅપ કરો.",
  },
  {
    match: /^Read the question out loud, think for a moment, then show the answer\.$/i,
    translate: () => "પ્રશ્નને ધીમેથી વાંચો, થોડો વિચાર કરો, પછી જવાબ જુઓ.",
  },
  {
    match: /^No lesson text was detected\. This is a safe practice fallback\.$/i,
    translate: () => "વાંચી શકાય એવો પાઠ મળ્યો નથી. આ સલામત અભ્યાસ વિકલ્પ છે.",
  },
  {
    match: /^No readable lesson text was found\.$/i,
    translate: () => "વાંચી શકાય એવો પાઠ મળ્યો નથી.",
  },
  {
    match: /^Try a clearer photo or review the page before trying again\.$/i,
    translate: () => "વધુ સ્પષ્ટ ફોટો અજમાવો અથવા ફરી પ્રયાસ કરતા પહેલાં પાનું ચકાસો.",
  },
  {
    match: /^This lesson was normalized from raw OCR text\.$/i,
    translate: () => "આ પાઠ OCR લખાણમાંથી તૈયાર કર્યો છે.",
  },
  {
    match: /^A real OCR or AI service can replace this stub later\.$/i,
    translate: () => "પછી સાચી OCR અથવા AI સેવા આ જગ્યાએ આવી શકે છે.",
  },
  {
    match: /^Lesson text was detected and turned into practice material\.$/i,
    translate: () => "પાઠ લખાણ મળ્યું અને તેને અભ્યાસ માટે તૈયાર કર્યું.",
  },
];

function translatePhrase(text) {
  const input = String(text || "").trim();

  if (!input) {
    return "";
  }

  for (const entry of phraseMap) {
    const match = input.match(entry.match);
    if (match) {
      return entry.translate(...match);
    }
  }

  return `ગુજરાતીમાં મદદ: ${input}`;
}

function buildGujaratiPracticeSupport(card) {
  if (!card) {
    return {
      label: "ગુજરાતી મદદ",
      copy: "",
    };
  }

  if (card.type === "vocabulary") {
    return {
      label: "શબ્દ મદદ",
      copy: card.gujaratiMeaning || translatePhrase(card.prompt),
    };
  }

  if (card.type === "question") {
    return {
      label: "પ્રશ્ન મદદ",
      copy: translatePhrase(card.title),
    };
  }

  return {
    label: "ગુજરાતી મદદ",
    copy: translatePhrase(card.prompt || card.title),
  };
}

function buildGujaratiLessonNotes(notes) {
  return (notes || []).map((note) => translatePhrase(note));
}

function buildGujaratiLessonSummary(summary) {
  return translatePhrase(summary);
}

module.exports = {
  translatePhrase,
  buildGujaratiPracticeSupport,
  buildGujaratiLessonNotes,
  buildGujaratiLessonSummary,
};
