const gujaratiMeanings = {
  animal: "પ્રાણી",
  answer: "જવાબ",
  bird: "પક્ષી",
  book: "પુસ્તક",
  cat: "બિલાડી",
  children: "બાળકો",
  day: "દિવસ",
  earth: "પૃથ્વી",
  flower: "ફૂલ",
  food: "ખોરાક",
  friend: "મિત્ર",
  lesson: "પાઠ",
  light: "પ્રકાશ",
  milk: "દૂધ",
  moon: "ચંદ્ર",
  plant: "છોડ",
  plants: "છોડ",
  rain: "વરસાદ",
  school: "શાળા",
  sentence: "વાક્ય",
  sky: "આકાશ",
  solar: "સૂર્ય સંબંધિત",
  star: "તારો",
  sun: "સૂર્ય",
  sunlight: "સૂર્યપ્રકાશ",
  system: "તંત્ર",
  teacher: "શિક્ષક",
  tree: "વૃક્ષ",
  water: "પાણી",
  word: "શબ્દ",
};

function getGujaratiMeaning(word) {
  return gujaratiMeanings[String(word || "").trim().toLowerCase()] || "";
}

function formatGujaratiVocabularyMeaning(word) {
  return getGujaratiMeaning(word) || `“${word}” નો ગુજરાતી અર્થ તપાસો.`;
}

module.exports = {
  formatGujaratiVocabularyMeaning,
  getGujaratiMeaning,
};
