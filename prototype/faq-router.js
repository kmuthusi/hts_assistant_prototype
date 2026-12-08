/* Match related questions to one reviewed FAQ; never compose a new answer. */
(function (global) {
  const common = new Set([
    "a", "about", "am", "an", "and", "are", "as", "at", "be", "been", "can", "could",
    "do", "does", "done", "for", "get", "getting", "had", "have", "how", "i", "if",
    "in", "is", "it", "me", "my", "need", "of", "on", "or", "our", "please", "should",
    "someone", "something", "the", "there", "this", "to", "what", "which", "who", "why",
    "will", "with", "was", "would", "you", "your", "hiv", "vvu", "ni", "nini", "na",
    "ya", "wa", "kwa", "je", "kuhusu", "ninaweza", "ninawezaje", "yangu", "yake",
    "people", "person", "ways", "possible", "kept", "offered", "available", "using",
    "take", "much", "then", "next", "came", "back", "up", "la", "tukio",
    "maambukizi", "myself", "kupata", "tell", "information", "overview", "know",
    "want", "like", "nieleze", "niambie", "habari", "maelezo", "tafadhali",
    "has", "have", "jinsi"
  ]);
  // One vocabulary is used for every curated answer and all its search phrases.
  const concept = {
    test: "test", tests: "test", tested: "test", testing: "test", check: "test",
    checked: "test", screening: "test", screen: "test", kipimo: "test", vipimo: "test",
    kupima: "test", upimaji: "test", nipime: "test", hupimwaje: "test",
    prevent: "prevent", prevention: "prevent", preventing: "prevent", avoid: "prevent",
    protect: "prevent", protecting: "prevent", reduce: "prevent", kujikinga: "prevent",
    kuzuia: "prevent", kinga: "prevent", kupunguza: "prevent",
    risk: "risk", hatari: "risk", medicine: "medicine", medicines: "medicine",
    medication: "medicine", dawa: "medicine",
    result: "result", results: "result", majibu: "result", negative: "negative",
    hasi: "negative", positive: "positive", chanya: "positive", reactive: "reactive",
    tendaji: "reactive", inconclusive: "inconclusive", indeterminate: "inconclusive",
    unclear: "inconclusive", uncertain: "inconclusive", wazi: "inconclusive",
    home: "home", nyumbani: "home", self: "selftest", binafsi: "selftest",
    kujipima: "selftest", confidentiality: "privacy",
    confidential: "privacy", private: "privacy", privacy: "privacy", consent: "privacy",
    voluntary: "privacy", siri: "privacy", ridhaa: "privacy", hiari: "privacy",
    where: "location", wapi: "location", near: "location", nearby: "location",
    location: "location", clinic: "location", hospital: "location", facility: "location",
    centre: "location", center: "location", kituo: "location",
    when: "timing", lini: "timing", timing: "timing", window: "timing", soon: "timing",
    long: "timing", during: "during", while: "during", wakati: "during",
    after: "after", baada: "after", before: "before", kabla: "before",
    often: "frequency", frequently: "frequency", frequency: "frequency", ngapi: "frequency",
    retest: "repeat", retested: "repeat", retesting: "repeat", repeat: "repeat",
    again: "repeat", follow: "repeat", tena: "repeat",
    happens: "process", happen: "process", process: "process", works: "process",
    work: "process", fanyikaje: "process", explain: "definition", meaning: "meaning",
    mean: "meaning", means: "meaning", maana: "meaning", yanamaanisha: "meaning",
    pregnant: "pregnancy", pregnancy: "pregnancy", antenatal: "pregnancy",
    breastfeeding: "pregnancy", mjamzito: "pregnancy", ujauzito: "pregnancy",
    kunyonyesha: "pregnancy", baby: "infant", infant: "infant", newborn: "infant",
    mtoto: "infant", teenager: "adolescent", adolescent: "adolescent",
    minor: "adolescent", kijana: "adolescent", partner: "partner", spouse: "partner",
    family: "partner", mwenzi: "partner", familia: "partner", diagnosis: "diagnosis",
    diagnosed: "diagnosis", confirmed: "diagnosis", kuthibitishwa: "diagnosis",
    transmission: "transmission", transmitted: "transmission", spread: "transmission",
    spreads: "transmission", passed: "transmission", vinaambukizwaje: "transmission",
    huambukizwaje: "transmission", vinaeneaje: "transmission", kuenea: "transmission",
    treatment: "treatment", treat: "treatment", treating: "treatment", treated: "treatment",
    matibabu: "treatment", hutibiwaje: "treatment", vinatibiwaje: "treatment",
    child: "child", children: "child", kids: "child", kid: "child",
    paediatric: "child", pediatric: "child", watoto: "child",
    symptom: "symptom", symptoms: "symptom", signs: "symptom", sign: "symptom",
    dalili: "symptom", ishara: "symptom", cure: "cure", cured: "cure",
    curable: "cure", kuponywa: "cure", kuponya: "cure"
  };
  const singleTopic = new Set(["pep", "prep", "prevent", "inconclusive", "reactive",
    "transmission", "treatment", "child", "symptom", "cure"]);
  const mustPreserve = new Set([
    "prevent", "positive", "negative", "reactive", "inconclusive", "selftest", "home",
    "pep", "prep", "pregnancy", "infant", "adolescent", "partner", "privacy",
    "location", "exposure", "after", "before", "transmission", "treatment", "child",
    "symptom", "cure"
  ]);
  const indexes = new WeakMap();

  function normalize(value) {
    return String(value).toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\bwhat's\b/g, "what is")
      .replace(/\bi'm\b/g, "i am")
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .replace(/\s+/g, " ").trim();
  }

  function topicWords(value) {
    const prepared = normalize(value)
      .replace(/\bwhat is\b/g, "definition")
      .replace(/\bself test(?:ing)?\b/g, "selftest test")
      .replace(/\bnon reactive\b/g, "negative")
      .replace(/\bmara ngapi\b/g, "frequency")
      .replace(/\byasiyo wazi\b/g, "inconclusive")
      .replace(/\bmtoto mchanga\b/g, "infant")
      .replace(/\bpost exposure\b/g, "after exposure")
      .replace(/\bpre exposure\b/g, "before exposure");
    return [...new Set(prepared.split(" ").filter(word => word && !common.has(word))
      .map(word => concept[word] || word))];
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

  function matchWord(word, words) {
    if (words.has(word)) return word;
    return [...words].find(candidate => word.length >= 5 && candidate.length >= 5 &&
      editDistance(word, candidate) <= 1);
  }

  function getIndex(entries, language) {
    let languages = indexes.get(entries);
    if (!languages) {
      languages = new Map();
      indexes.set(entries, languages);
    }
    if (languages.has(language)) return languages.get(language);
    const exact = new Map();
    const documents = entries.map(entry => {
      const keywords = Array.isArray(entry.keywords)
        ? entry.keywords : entry.keywords[language] || [];
      const phrases = [entry.question[language], ...keywords];
      for (const phrase of phrases) {
        const key = normalize(phrase);
        if (exact.has(key) && exact.get(key) !== entry) exact.set(key, null);
        else if (!exact.has(key)) exact.set(key, entry);
      }
      const tokens = phrases.map(phrase => new Set(topicWords(phrase)));
      return { entry, phrases: tokens, vocabulary: new Set(tokens.flatMap(words => [...words])) };
    });
    const frequency = new Map();
    for (const doc of documents) {
      for (const word of doc.vocabulary) frequency.set(word, (frequency.get(word) || 0) + 1);
    }
    const index = { exact, documents, frequency };
    languages.set(language, index);
    return index;
  }

  function findFaq(query, entries, language) {
    const normalized = normalize(query);
    if (!normalized) return null;
    const { exact, documents, frequency } = getIndex(entries, language);
    if (exact.has(normalized)) return exact.get(normalized);
    const overviewTopic = normalized.replace(
      /^(?:please )?(?:(?:can|could) you )?(?:tell me about|explain|give me information about|give an overview of|i want to know about|i would like to know about|what is) /,
      ""
    ).replace(/^(?:tafadhali )?(?:nieleze kuhusu|niambie kuhusu|maelezo kuhusu|habari kuhusu) /, "");
    if (overviewTopic !== normalized && exact.has(overviewTopic)) return exact.get(overviewTopic);

    const words = topicWords(query);
    if (!words.length) return null;
    if (words.includes("pep") && words.includes("prep")) return null;
    if (words.includes("pregnancy") && (words.includes("pep") || words.includes("prep")) &&
        !words.includes("test")) return null;
    // A single positive screening test must not be treated as a confirmed diagnosis.
    if (words.includes("positive") && words.includes("test") && words.includes("after") &&
        !words.includes("diagnosis") && !words.includes("reactive")) return null;

    const candidates = documents.map(doc => {
      if (doc.entry.id === "negative_self_test" &&
          !words.includes("selftest") && !words.includes("home")) return null;
      if (words.some(word => mustPreserve.has(word) && !matchWord(word, doc.vocabulary))) return null;
      const matched = words.filter(word => matchWord(word, doc.vocabulary));
      const coverage = matched.length / words.length;
      if (coverage < (words.length <= 2 ? 1 : 2 / 3)) return null;
      if (matched.length < 2 && !singleTopic.has(words[0])) return null;
      const rarity = matched.reduce((total, word) =>
        total + 1 + Math.log((entries.length + 1) / ((frequency.get(word) || 0) + 1)), 0);
      const phraseFit = Math.max(0, ...doc.phrases.map(phrase => {
        const overlap = words.filter(word => matchWord(word, phrase)).length;
        return phrase.size ? (overlap / words.length + overlap / phrase.size) / 2 : 0;
      }));
      return { entry: doc.entry, score: coverage * 100 + rarity * 2 + phraseFit * 30 };
    }).filter(Boolean).sort((left, right) => right.score - left.score);

    // A close second match means the question needs clarification or a new FAQ.
    return candidates.length && (candidates.length === 1 || candidates[0].score - candidates[1].score >= 4)
      ? candidates[0].entry : null;
  }

  global.HTS_FAQ_ROUTER = { findFaq };
  if (typeof module !== "undefined") module.exports = { findFaq };
})(globalThis);
