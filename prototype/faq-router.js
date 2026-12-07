/* Route questions only to an FAQ whose topic is represented in the query. */
(function (global) {
  const common = new Set([
    "a", "about", "am", "an", "and", "are", "at", "be", "can", "could", "do", "does",
    "for", "get", "had", "have", "how", "i", "if", "in", "is", "it", "my", "need", "of", "on",
    "should", "the", "to", "what", "when", "where", "who", "why", "with",
    "was", "within", "would", "you", "your", "hiv", "vvu", "test", "testing", "kipimo",
    "kupima", "upimaji", "je", "ni", "nini", "na", "ya", "wa", "kwa",
    "kuhusu", "ninaweza"
  ]);

  function normalize(value) {
    return String(value).toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\bwhat's\b/g, "what is")
      .replace(/\bi'm\b/g, "i am")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ").trim();
  }

  function topicWords(value) {
    return [...new Set(normalize(value).split(" ").filter(word => word && !common.has(word)))];
  }

  function editDistance(left, right) {
    const row = Array.from({ length: right.length + 1 }, (_, index) => index);
    for (let i = 1; i <= left.length; i++) {
      let diagonal = row[0];
      row[0] = i;
      for (let j = 1; j <= right.length; j++) {
        const previous = row[j];
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1,
          diagonal + (left[i - 1] === right[j - 1] ? 0 : 1));
        diagonal = previous;
      }
    }
    return row[right.length];
  }

  function findFaq(query, entries, language) {
    const normalized = normalize(query);
    if (!normalized) return null;
    const exact = entries.filter(entry => {
      const keywords = Array.isArray(entry.keywords)
        ? entry.keywords : entry.keywords[language] || [];
      return normalized === normalize(entry.question[language]) ||
        keywords.some(keyword => normalized === normalize(keyword));
    });
    if (exact.length) return exact.length === 1 ? exact[0] : null;

    const words = topicWords(query);
    if (!words.length) return null;

    const candidates = entries.map(entry => {
      const keywords = Array.isArray(entry.keywords)
        ? entry.keywords : entry.keywords[language] || [];
      // Match against one complete curated phrase. Combining words from separate
      // phrases made "self-testing" tie with "positive self-test".
      const phrases = [entry.question[language], ...keywords];
      const scores = phrases.map(phrase => {
        const phraseWords = topicWords(phrase);
        if (!phraseWords.length) return null;
        let score = 0;
        const matched = new Set();
        for (const word of words) {
          const exact = phraseWords.find(candidate => candidate === word);
          const close = exact || phraseWords.find(candidate =>
            word.length >= 5 && candidate.length >= 5 && editDistance(word, candidate) <= 1);
          if (!close) return null;
          matched.add(close);
          score += exact ? 4 : 1;
        }
        // A phrase with an unmentioned qualifier is a weaker match. For example,
        // "positive self-test" should not win for a question about self-testing.
        const coverage = matched.size / phraseWords.length;
        return coverage >= 2 / 3 ? score - 2 * (phraseWords.length - matched.size) : null;
      }).filter(score => score !== null && score >= 4);
      return scores.length ? { entry, score: Math.max(...scores) } : null;
    }).filter(Boolean).sort((left, right) => right.score - left.score);

    // A tie means the question does not distinguish between two curated answers.
    return candidates.length && (candidates.length === 1 || candidates[0].score > candidates[1].score)
      ? candidates[0].entry : null;
  }

  global.HTS_FAQ_ROUTER = { findFaq };
  if (typeof module !== "undefined") module.exports = { findFaq };
})(globalThis);
