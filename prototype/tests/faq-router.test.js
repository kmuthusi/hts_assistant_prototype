/* Run with `node tests/faq-router.test.js` from prototype/. */
(function (global) {
  if (typeof require === "function") {
    global.window = global;
    require("../faq-data.js");
    require("../faq-router.js");
  }

  const cases = [
    ["what is HIV?", "en", null],
    ["What is HIV testing?", "en", "hiv_testing_basics"],
    ["What is an HIV test?", "en", "hiv_testing_basics"],
    ["What's an HIV test?", "en", "hiv_testing_basics"],
    ["Why should I test for HIV?", "en", "hiv_testing_basics"],
    ["how can I prevent HIV?", "en", "hiv_prevention"],
    ["How can I avoid HIV?", "en", "hiv_prevention"],
    ["Jinsi ya kujikinga na VVU?", "sw", "hiv_prevention"],
    ["What is PEP?", "en", "pep"],
    ["I need PEP after exposure", "en", "pep"],
    ["I was exposed within 72 hours", "en", "pep"],
    ["What is PrEP?", "en", "prep"],
    ["PEP vs PrEP", "en", null],
    ["When should I take an HIV test?", "en", "testing_window"],
    ["How soon can I test after exposure?", "en", "testing_window"],
    ["when to test", "en", "testing_window"],
    ["window period", "en", "testing_window"],
    ["reactive HIV test result", "en", "reactive_test"],
    ["Does a reactive self-test mean I have HIV?", "en", "reactive_test"],
    ["positive self test", "en", "reactive_test"],
    ["self test", "en", "self_test"],
    ["HIV self-testing", "en", "self_test"],
    ["HIV self testing", "en", "self_test"],
    ["HIV self test", "en", "self_test"],
    ["self-testing for HIV", "en", "self_test"],
    ["Is self testing available?", "en", "self_test"],
    ["positive HIV self-test", "en", "reactive_test"],
    ["reactive self-test", "en", "reactive_test"],
    ["test at home", "en", "self_test"],
    ["inconclusive result", "en", "inconclusive_test"],
    ["What does a positive HIV test mean?", "en", "positive_result_meaning"],
    ["What happens when I test for HIV?", "en", "testing_process"],
    ["Where is HIV testing available?", "en", "where_test"],
    ["Is HIV testing available?", "en", "where_test"],
    ["Can I get tested at a clinic?", "en", "where_test"],
    ["Can my partner get tested?", "en", "partner_testing"],
    ["What if my test is inconclusive?", "en", "inconclusive_test"],
    ["When do I retest after exposure?", "en", "testing_window"],
    ["Should I take PEP after exposure?", "en", "pep"],
    ["Where can I get tested?", "en", "where_test"],
    ["Is HIV testing confidential?", "en", "voluntary_private"],
    ["Can I be forced to test?", "en", "voluntary_private"],
    ["How often should I test?", "en", "routine_retesting"],
    ["I'm pregnant, when do I test?", "en", "pregnancy_testing"],
    ["Can a 14 year old get tested?", "en", "adolescent_testing"],
    ["How do they test a baby?", "en", "infant_testing"],
    ["Can my partner be tested?", "en", "partner_testing"],
    ["When do I test on PEP?", "en", "pep_testing"],
    ["When do I test on PrEP?", "en", "prep_testing"],
    ["Can I test with a urine sample?", "en", null],
    ["side effects of PrEP", "en", null],
    ["PEP ni nini?", "sw", "pep"],
    ["Upimaji wa VVU ni nini?", "sw", "hiv_testing_basics"],
    ["Kipimo cha VVU ni nini?", "sw", "hiv_testing_basics"],
    ["ndani ya saa 72", "sw", "pep"],
    ["Ninapaswa kupima VVU lini?", "sw", "testing_window"],
    ["lini kupima VVU", "sw", "testing_window"],
    ["majibu tendaji", "sw", "reactive_test"],
    ["kipimo binafsi", "sw", "self_test"],
    ["kujipima VVU", "sw", "self_test"],
    ["VVU ni nini?", "sw", null],
    ["I had sex yesterday; should I test?", "en", null],
    ["", "en", null]
  ];

  function run() {
    for (const [query, language, expected] of cases) {
      const result = global.HTS_FAQ_ROUTER.findFaq(query, global.HTS_FAQ, language);
      const actual = result ? result.id : null;
      if (actual !== expected) {
        throw new Error(`${language}: ${query}: expected ${expected}, got ${actual}`);
      }
    }
    for (const entry of global.HTS_FAQ) {
      for (const language of ["en", "sw"]) {
        const result = global.HTS_FAQ_ROUTER.findFaq(entry.question[language], global.HTS_FAQ, language);
        if (result?.id !== entry.id) throw new Error(`Question did not route to ${entry.id} (${language})`);
      }
      for (const source of entry.sources || [entry.source]) {
        if (!source.url.includes("#page=")) throw new Error(`Missing guideline page for ${entry.id}`);
      }
      for (const alias of entry.keywords) {
        for (const language of ["en", "sw"]) {
          const result = global.HTS_FAQ_ROUTER.findFaq(alias, global.HTS_FAQ, language);
          if (result?.id !== entry.id) throw new Error(`Alias did not route to ${entry.id}: ${alias} (${language})`);
        }
      }
    }
    return cases.length + global.HTS_FAQ.reduce((count, entry) => count + 2 + entry.keywords.length * 2, 0);
  }

  global.runHtsFaqRouterTests = run;
  if (typeof require === "function") {
    process.stdout.write(`${run()} FAQ routes passed\n`);
  }
})(globalThis);
