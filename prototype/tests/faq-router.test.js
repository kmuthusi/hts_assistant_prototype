/* Run with `node tests/faq-router.test.js` from prototype/. */
(function (global) {
  if (typeof require === "function") {
    global.window = global;
    require("../faq-data.js");
    require("../faq-router.js");
  }

  const cases = [
    ["what is HIV?", "en", "hiv_basics"],
    ["tell me about HIV", "en", "hiv_basics"],
    ["Please tell me about HIV", "en", "hiv_basics"],
    ["Can you tell me about HIV?", "en", "hiv_basics"],
    ["I want to know about HIV", "en", "hiv_basics"],
    ["Explain HIV", "en", "hiv_basics"],
    ["HIV", "en", "hiv_basics"],
    ["HIV in children", "en", "hiv_children"],
    ["HIV treatment", "en", "hiv_treatment"],
    ["HIV transmission", "en", "hiv_transmission"],
    ["HIV symptoms", "en", "hiv_symptoms"],
    ["HIV cure", "en", "hiv_cure"],
    ["What is the difference between HIV and AIDS?", "en", "hiv_aids_difference"],
    ["Can I get HIV from kissing or sharing food?", "en", "casual_contact"],
    ["What does undetectable mean?", "en", "undetectable"],
    ["Can someone with an undetectable viral load pass HIV through sex?", "en", "undetectable"],
    ["I may have been exposed yesterday; what should I do?", "en", "pep"],
    ["When will an HIV test be accurate?", "en", "testing_window"],
    ["What does a negative self-test mean?", "en", "negative_self_test"],
    ["What if I miss a dose of HIV treatment?", "en", "treatment_adherence"],
    ["What is a viral load test?", "en", "viral_load"],
    ["Can I have children if I have HIV?", "en", "family_planning"],
    ["Can HIV pass to a baby during pregnancy or breastfeeding?", "en", "pregnancy_prevention"],
    ["Do condoms prevent HIV?", "en", "condoms"],
    ["Are HIV and other STIs related?", "en", "hiv_and_stis"],
    ["Can sharing needles pass HIV?", "en", "needle_safety"],
    ["Who should take PrEP?", "en", "prep_eligibility"],
    ["Where can I get support for HIV stigma?", "en", "stigma_support"],
    ["Is there an HIV vaccine?", "en", "hiv_vaccine"],
    ["children and HIV", "en", "hiv_children"],
    ["How does HIV spread?", "en", "hiv_transmission"],
    ["What medicines treat HIV?", "en", "hiv_treatment"],
    ["VVU kwa watoto", "sw", "hiv_children"],
    ["Matibabu ya VVU", "sw", "hiv_treatment"],
    ["VVU vinaambukizwaje?", "sw", "hiv_transmission"],
    ["tell me about HIV testing", "en", "hiv_testing_basics"],
    ["tell me about HIV prevention", "en", "hiv_prevention"],
    ["tell me about self testing", "en", "self_test"],
    ["tell me about PEP", "en", "pep"],
    ["tell me about PrEP", "en", "prep"],
    ["What is HIV testing?", "en", "hiv_testing_basics"],
    ["What is an HIV test?", "en", "hiv_testing_basics"],
    ["What's an HIV test?", "en", "hiv_testing_basics"],
    ["Why should I test for HIV?", "en", "hiv_testing_basics"],
    ["how can I prevent HIV?", "en", "hiv_prevention"],
    ["How can I avoid HIV?", "en", "hiv_prevention"],
    ["Jinsi ya kujikinga na VVU?", "sw", "hiv_prevention"],
    ["Kinga ya VVU", "sw", "hiv_prevention"],
    ["Dawa ya kinga ya VVU", "sw", "prep"],
    ["Can you explain what an HIV test is?", "en", "hiv_testing_basics"],
    ["What are ways to avoid getting HIV?", "en", "hiv_prevention"],
    ["How long after possible exposure should I get tested?", "en", "testing_window"],
    ["Is there medicine after HIV exposure?", "en", "pep"],
    ["Is there medicine to prevent HIV before exposure?", "en", "prep"],
    ["My self-test came back reactive; what next?", "en", "reactive_test"],
    ["What if my HIV result is indeterminate?", "en", "inconclusive_test"],
    ["Can I check my HIV status at home?", "en", "self_test"],
    ["Will my HIV test be kept confidential?", "en", "voluntary_private"],
    ["Where can I get checked for HIV?", "en", "where_test"],
    ["What happens during HIV screening?", "en", "testing_process"],
    ["My HIV test came back negative. What does that mean?", "en", "negative_test"],
    ["Does a positive HIV result mean I have HIV?", "en", "positive_result_meaning"],
    ["What should I do after a confirmed HIV diagnosis?", "en", "positive_test"],
    ["How often is HIV screening done while pregnant?", "en", "pregnancy_testing"],
    ["How do you test a newborn for HIV?", "en", "infant_testing"],
    ["Is HIV testing possible for a teenager?", "en", "adolescent_testing"],
    ["Can my spouse be offered HIV testing?", "en", "partner_testing"],
    ["How frequently should I repeat an HIV test?", "en", "routine_retesting"],
    ["When should someone using PrEP retest for HIV?", "en", "prep_testing"],
    ["Do I need follow-up HIV tests during PEP?", "en", "pep_testing"],
    ["Ninawezaje kujipima VVU nyumbani?", "sw", "self_test"],
    ["Majibu yangu ya kipimo cha VVU ni hasi, maana yake nini?", "sw", "negative_test"],
    ["Nipime VVU lini baada ya tukio la hatari?", "sw", "testing_window"],
    ["Je, upimaji wa VVU ni wa siri?", "sw", "voluntary_private"],
    ["Ninaweza kupata kipimo cha VVU wapi?", "sw", "where_test"],
    ["Ninawezaje kuzuia maambukizi ya VVU?", "sw", "hiv_prevention"],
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
    ["How much does PEP cost?", "en", null],
    ["Can HIV be cured?", "en", "hiv_cure"],
    ["tell me about HIV symptoms", "en", "hiv_symptoms"],
    ["tell me about HIV test results", "en", null],
    ["HIV treatment for a pregnant child", "en", null],
    ["How is my child doing on ART?", "en", null],
    ["Do I have HIV?", "en", null],
    ["What is my personal chance of HIV?", "en", null],
    ["Can I take PrEP while pregnant?", "en", null],
    ["Where can I get PrEP?", "en", null],
    ["Can I use a home HIV test after exposure?", "en", null],
    ["What does a negative self-test mean?", "en", "negative_self_test"],
    ["Is a positive HIV test in pregnancy different?", "en", null],
    ["What happens after a positive HIV test?", "en", null],
    ["What happens after a reactive HIV test?", "en", "reactive_test"],
    ["What happens after a confirmed HIV-positive diagnosis?", "en", "positive_test"],
    ["Where can my partner get tested?", "en", null],
    ["PEP ni nini?", "sw", "pep"],
    ["Upimaji wa VVU ni nini?", "sw", "hiv_testing_basics"],
    ["Kipimo cha VVU ni nini?", "sw", "hiv_testing_basics"],
    ["ndani ya saa 72", "sw", "pep"],
    ["Ninapaswa kupima VVU lini?", "sw", "testing_window"],
    ["lini kupima VVU", "sw", "testing_window"],
    ["majibu tendaji", "sw", "reactive_test"],
    ["kipimo binafsi", "sw", "self_test"],
    ["kujipima VVU", "sw", "self_test"],
    ["VVU ni nini?", "sw", "hiv_basics"],
    ["Nieleze kuhusu VVU", "sw", "hiv_basics"],
    ["I had sex yesterday; should I test?", "en", null],
    ["", "en", null]
  ];

  // One public-facing overview prompt per curated answer concept, in both languages.
  const conceptPrompts = [
    ["hiv_basics", "HIV", "VVU"],
    ["hiv_transmission", "HIV transmission", "maambukizi ya VVU"],
    ["hiv_symptoms", "HIV symptoms", "dalili za VVU"],
    ["hiv_treatment", "HIV treatment", "matibabu ya VVU"],
    ["hiv_cure", "HIV cure", "tiba ya kuondoa VVU"],
    ["hiv_children", "HIV in children", "VVU kwa watoto"],
    ["hiv_aids_difference", "difference between HIV and AIDS", "tofauti ya VVU na UKIMWI"],
    ["casual_contact", "HIV from sharing food", "VVU kwa kushiriki chakula"],
    ["undetectable", "undetectable HIV", "VVU visivyoonekana"],
    ["viral_load", "HIV viral load", "wingi wa virusi"],
    ["treatment_adherence", "HIV treatment adherence", "kuendelea na dawa za VVU"],
    ["pregnancy_prevention", "mother to child HIV", "VVU kutoka mama kwenda mtoto"],
    ["family_planning", "pregnancy planning with HIV", "kupanga ujauzito na VVU"],
    ["condoms", "condoms and HIV", "kondomu na VVU"],
    ["hiv_and_stis", "HIV and STIs", "VVU na maambukizi ya ngono"],
    ["needle_safety", "HIV from sharing needles", "VVU kwa kushiriki sindano"],
    ["prep_eligibility", "PrEP eligibility", "nani anafaa kutumia PrEP"],
    ["stigma_support", "HIV stigma", "unyanyapaa wa VVU"],
    ["hiv_vaccine", "HIV vaccine", "chanjo ya VVU"],
    ["hiv_testing_basics", "HIV testing", "upimaji wa VVU"],
    ["hiv_prevention", "HIV prevention", "kinga ya VVU"],
    ["testing_window", "HIV test timing", "lini kupima VVU"],
    ["pep", "PEP", "PEP"],
    ["prep", "PrEP", "PrEP"],
    ["reactive_test", "reactive HIV test result", "majibu tendaji"],
    ["inconclusive_test", "inconclusive HIV test result", "majibu yasiyo wazi"],
    ["self_test", "HIV self testing", "kujipima VVU"],
    ["voluntary_private", "HIV test privacy", "siri ya upimaji wa VVU"],
    ["where_test", "where to get an HIV test", "wapi kupima VVU"],
    ["testing_process", "HIV testing process", "upimaji hufanyikaje"],
    ["negative_test", "negative HIV test result", "majibu hasi"],
    ["negative_self_test", "negative HIV self-test", "majibu hasi ya kujipima"],
    ["positive_result_meaning", "positive HIV test result", "majibu chanya ya kipimo cha VVU"],
    ["positive_test", "confirmed HIV-positive diagnosis", "kuthibitishwa kuwa na VVU"],
    ["pregnancy_testing", "HIV testing in pregnancy", "upimaji wakati wa ujauzito"],
    ["infant_testing", "baby HIV test", "kipimo cha mtoto"],
    ["adolescent_testing", "teenager HIV testing", "kijana kupima"],
    ["partner_testing", "partner HIV testing", "kupima mwenzi"],
    ["routine_retesting", "routine HIV retesting", "kupima tena"],
    ["prep_testing", "HIV tests while taking PrEP", "vipimo wakati wa PrEP"],
    ["pep_testing", "HIV tests while taking PEP", "vipimo wakati wa PEP"]
  ];

  function run() {
    const covered = new Set(cases.map(([, , expected]) => expected).filter(Boolean));
    const conceptIds = new Set(conceptPrompts.map(([id]) => id));
    if (conceptIds.size !== global.HTS_FAQ.length ||
        global.HTS_FAQ.some(entry => !conceptIds.has(entry.id))) {
      throw new Error("Retrieval concept inventory does not match the curated FAQ");
    }
    for (const [id, english, swahili] of conceptPrompts) {
      for (const [query, language] of [
        [`tell me about ${english}`, "en"],
        [`give me information about ${english}`, "en"],
        [`Nieleze kuhusu ${swahili}`, "sw"],
        [`Maelezo kuhusu ${swahili}`, "sw"]
      ]) {
        const actual = global.HTS_FAQ_ROUTER.findFaq(query, global.HTS_FAQ, language)?.id || null;
        if (actual !== id) throw new Error(`${language}: ${query}: expected ${id}, got ${actual}`);
      }
    }
    for (const [query, language, expected] of cases) {
      const result = global.HTS_FAQ_ROUTER.findFaq(query, global.HTS_FAQ, language);
      const actual = result ? result.id : null;
      if (actual !== expected) {
        throw new Error(`${language}: ${query}: expected ${expected}, got ${actual}`);
      }
    }
    for (const entry of global.HTS_FAQ) {
      if (!covered.has(entry.id)) throw new Error(`No retrieval case for ${entry.id}`);
      for (const language of ["en", "sw"]) {
        const result = global.HTS_FAQ_ROUTER.findFaq(entry.question[language], global.HTS_FAQ, language);
        if (result?.id !== entry.id) throw new Error(`Question did not route to ${entry.id} (${language})`);
      }
      for (const source of entry.sources || [entry.source]) {
        if (!source.url.startsWith("https://") || !source.en || !source.sw) {
          throw new Error(`Missing cited source for ${entry.id}`);
        }
      }
      for (const alias of entry.keywords) {
        for (const language of ["en", "sw"]) {
          const result = global.HTS_FAQ_ROUTER.findFaq(alias, global.HTS_FAQ, language);
          if (result?.id !== entry.id) throw new Error(`Alias did not route to ${entry.id}: ${alias} (${language})`);
        }
      }
    }
    return cases.length + conceptPrompts.length * 4 +
      global.HTS_FAQ.reduce((count, entry) => count + 2 + entry.keywords.length * 2, 0);
  }

  global.runHtsFaqRouterTests = run;
  if (typeof require === "function") {
    process.stdout.write(`${run()} FAQ routes passed\n`);
  }
})(globalThis);
