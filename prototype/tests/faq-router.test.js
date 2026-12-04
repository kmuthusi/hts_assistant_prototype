/* Run with `node tests/faq-router.test.js` from prototype/. */
(function (global) {
  if (typeof require === "function") {
    global.window = global;
    require("../faq-data.js");
    require("../faq-router.js");
  }

  const cases = [
    ["what is HIV?", "en", null],
    ["What is PEP?", "en", "pep"],
    ["I need PEP after exposure", "en", "pep"],
    ["I was exposed within 72 hours", "en", "pep"],
    ["What is PrEP?", "en", "prep"],
    ["PEP vs PrEP", "en", null],
    ["When should I take an HIV test?", "en", "testing_window"],
    ["when to test", "en", "testing_window"],
    ["window period", "en", "testing_window"],
    ["reactive HIV test result", "en", "reactive_test"],
    ["positive self test", "en", "reactive_test"],
    ["self test", "en", "self_test"],
    ["test at home", "en", "self_test"],
    ["inconclusive result", "en", "inconclusive_test"],
    ["side effects of PrEP", "en", null],
    ["PEP ni nini?", "sw", "pep"],
    ["ndani ya saa 72", "sw", "pep"],
    ["Ninapaswa kupima VVU lini?", "sw", "testing_window"],
    ["lini kupima VVU", "sw", "testing_window"],
    ["majibu tendaji", "sw", "reactive_test"],
    ["kipimo binafsi", "sw", "self_test"],
    ["VVU ni nini?", "sw", null],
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
    return cases.length;
  }

  global.runHtsFaqRouterTests = run;
  if (typeof require === "function") {
    process.stdout.write(`${run()} FAQ routes passed\n`);
  }
})(globalThis);
