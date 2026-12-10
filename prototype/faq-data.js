const HTS_GUIDELINE = "https://nephak.or.ke/wp-content/uploads/2026/10/2026-Integrated-Guideline-on-the-Treatment-and-Prevention-of-HIV-STI-and-VH-1.pdf";
window.HTS_GUIDELINE_URL = HTS_GUIDELINE;
const WHO_HIV_SOURCE = {
  en: "WHO HIV and AIDS fact sheet (2026)",
  sw: "WHO: taarifa kuhusu VVU na UKIMWI (2026)",
  url: "https://www.who.int/news-room/fact-sheets/detail/hiv-aids"
};
const WHO_HIV_QA = {
  en: "WHO HIV and AIDS questions and answers",
  sw: "WHO: maswali na majibu kuhusu VVU na UKIMWI",
  url: "https://www.who.int/news-room/questions-and-answers/item/hiv-aids"
};
function guideline(page) {
  return { en: `Kenya integrated HIV guidelines (2026), PDF p. ${page}`,
    sw: `Mwongozo jumuishi wa VVU wa Kenya (2026), ukurasa wa PDF ${page}`,
    url: `${HTS_GUIDELINE}#page=${page}` };
}
function faq(id, question, answer, keywords, related, page) {
  const pages = Array.isArray(page) ? page : [page];
  return { id, question, answer, keywords, related,
    source: guideline(pages[0]), sources: pages.map(guideline) };
}
function whoFaq(id, question, answer, keywords, related) {
  return { id, question, answer, keywords, related, source: WHO_HIV_QA };
}
window.HTS_FAQ = [
  {
    id: "hiv_basics",
    question: {en: "What is HIV?", sw: "VVU ni nini?"},
    answer: {
      en: "HIV is a virus that weakens the immune system. It can pass through blood, semen, vaginal fluids and breast milk, but not through hugs, handshakes or shared food. AIDS is the most advanced stage of HIV infection. An HIV test helps you learn your status, and treatment helps people living with HIV lead long, healthy lives.",
      sw: "VVU ni virusi vinavyodhoofisha mfumo wa kinga ya mwili. Vinaweza kuenea kupitia damu, shahawa, majimaji ya uke na maziwa ya mama, lakini si kwa kukumbatiana, kupeana mikono au kushiriki chakula. UKIMWI ni hatua ya juu zaidi ya maambukizi ya VVU. Kipimo cha VVU hukusaidia kujua hali yako, na matibabu huwasaidia watu wenye VVU kuishi maisha marefu yenye afya."
    },
    keywords: ["HIV", "what does HIV mean", "HIV basics", "HIV overview", "tell me about HIV",
      "VVU ni nini", "nieleze kuhusu VVU", "maelezo kuhusu VVU"],
    related: ["hiv_testing_basics", "hiv_prevention", "where_test"],
    source: WHO_HIV_SOURCE
  },
  {
    id: "hiv_transmission",
    question: {en: "How is HIV passed from one person to another?", sw: "VVU vinaambukizwaje?"},
    answer: {
      en: "HIV can pass through certain body fluids, including blood, semen, vaginal fluids and breast milk. This can happen through sex, sharing needles, or from a parent to a baby during pregnancy, birth or breastfeeding. HIV does not spread through hugging, handshakes or sharing food. Testing and prevention advice can help you understand a specific exposure.",
      sw: "VVU vinaweza kuenea kupitia baadhi ya majimaji ya mwili, ikiwa ni pamoja na damu, shahawa, majimaji ya uke na maziwa ya mama. Hili linaweza kutokea wakati wa ngono, kutumia sindano kwa pamoja, au kutoka kwa mzazi kwenda kwa mtoto wakati wa ujauzito, kujifungua au kunyonyesha. VVU havienei kwa kukumbatiana, kupeana mikono au kushiriki chakula. Upimaji na ushauri wa kinga unaweza kukusaidia kuelewa tukio mahususi."
    },
    keywords: ["HIV transmission", "how HIV spreads", "how is HIV transmitted", "how do people get HIV", "ways HIV is passed", "maambukizi ya VVU", "VVU vinaeneaje", "VVU huambukizwaje"],
    related: ["hiv_prevention", "hiv_basics", "testing_window"],
    source: WHO_HIV_SOURCE
  },
  {
    id: "hiv_treatment",
    question: {en: "How is HIV treated?", sw: "VVU vinatibiwaje?"},
    answer: {
      en: "HIV is treated with antiretroviral therapy (ART), medicines that control the virus and protect the immune system. ART is not a cure, but with treatment and follow-up people living with HIV can live long, healthy lives. A health professional can explain treatment and help someone start and stay on care after a confirmed diagnosis.",
      sw: "VVU hutibiwa kwa dawa za kupunguza makali ya virusi (ART), ambazo hudhibiti virusi na kulinda kinga ya mwili. ART si tiba ya kuondoa VVU kabisa, lakini kwa matibabu na ufuatiliaji watu wenye VVU wanaweza kuishi maisha marefu yenye afya. Mhudumu wa afya anaweza kueleza matibabu na kusaidia mtu kuanza na kuendelea na huduma baada ya kuthibitishwa kuwa na VVU."
    },
    keywords: ["HIV treatment", "treating HIV", "antiretroviral therapy", "ART for HIV", "HIV medicines", "HIV medication", "matibabu ya VVU", "dawa za VVU", "VVU hutibiwaje"],
    related: ["positive_test", "hiv_basics", "hiv_children"],
    source: WHO_HIV_SOURCE
  },
  {
    id: "hiv_symptoms",
    question: {en: "What are the symptoms of HIV?", sw: "Dalili za VVU ni zipi?"},
    answer: {
      en: "Some people have no symptoms soon after getting HIV. Others may have fever, rash, a sore throat or other flu-like symptoms. These symptoms can have many causes, so they cannot tell you whether you have HIV. An HIV test is the way to learn your status; tell a testing provider if an exposure may have been recent.",
      sw: "Baadhi ya watu hawana dalili muda mfupi baada ya kupata VVU. Wengine wanaweza kuwa na homa, upele, maumivu ya koo au dalili zinazofanana na mafua. Dalili hizi zinaweza kuwa na sababu nyingi, hivyo haziwezi kukuambia kama una VVU. Kipimo cha VVU ndicho njia ya kujua hali yako; mwambie mhudumu wa upimaji ikiwa tukio la hatari lilikuwa la karibuni."
    },
    keywords: ["HIV symptoms", "signs of HIV", "symptoms of HIV infection", "early HIV symptoms", "dalili za VVU", "ishara za VVU"],
    related: ["testing_window", "hiv_testing_basics", "hiv_basics"],
    source: WHO_HIV_SOURCE
  },
  {
    id: "hiv_cure",
    question: {en: "Is there a cure for HIV?", sw: "Je, VVU vinaweza kuponywa kabisa?"},
    answer: {
      en: "There is currently no cure for HIV. Antiretroviral therapy (ART) controls the virus, protects health and helps people living with HIV live long, healthy lives. A health professional can explain treatment options and ongoing care.",
      sw: "Kwa sasa hakuna tiba ya kuondoa VVU kabisa. Dawa za kupunguza makali ya virusi (ART) hudhibiti virusi, hulinda afya na huwasaidia watu wenye VVU kuishi maisha marefu yenye afya. Mhudumu wa afya anaweza kueleza matibabu na huduma za kuendelea."
    },
    keywords: ["HIV cure", "can HIV be cured", "is HIV curable", "cure for HIV", "kuponya VVU", "tiba ya kuondoa VVU"],
    related: ["hiv_treatment", "hiv_basics"],
    source: WHO_HIV_SOURCE
  },
  {
    id: "hiv_children",
    question: {en: "What should I know about HIV in children?", sw: "Ninapaswa kujua nini kuhusu VVU kwa watoto?"},
    answer: {
      en: "Children can acquire HIV during pregnancy, birth or breastfeeding. A child who may have been exposed needs testing suited to their age; a baby may need tests different from an adult's. Children confirmed to have HIV can receive antiretroviral treatment and regular care. Speak with a child health provider about testing, prevention and treatment for a particular child.",
      sw: "Watoto wanaweza kupata VVU wakati wa ujauzito, kujifungua au kunyonyesha. Mtoto ambaye huenda ameathiriwa anahitaji kipimo kinachofaa umri wake; mtoto mchanga anaweza kuhitaji vipimo tofauti na vya mtu mzima. Watoto waliothibitishwa kuwa na VVU wanaweza kupata dawa za kupunguza makali ya virusi na huduma za mara kwa mara. Zungumza na mhudumu wa afya ya mtoto kuhusu upimaji, kinga na matibabu kwa mtoto husika."
    },
    keywords: ["HIV in children", "children and HIV", "children with HIV", "child with HIV", "paediatric HIV", "pediatric HIV", "HIV in kids", "VVU kwa watoto", "watoto wenye VVU", "VVU kwa mtoto"],
    related: ["infant_testing", "pregnancy_testing", "hiv_treatment"],
    source: guideline(76), sources: [guideline(76), WHO_HIV_SOURCE]
  },
  whoFaq("hiv_aids_difference", {en:"What is the difference between HIV and AIDS?",sw:"Kuna tofauti gani kati ya VVU na UKIMWI?"},
    {en:"HIV is the virus that weakens the immune system. AIDS describes the most advanced stage of HIV infection. Having HIV does not mean someone has AIDS. With effective treatment, many people living with HIV do not progress to AIDS.",sw:"VVU ni virusi vinavyodhoofisha kinga ya mwili. UKIMWI ni hatua ya juu zaidi ya maambukizi ya VVU. Kuwa na VVU hakumaanishi mtu ana UKIMWI. Kwa matibabu yanayofaa, watu wengi wenye VVU hawafikii hatua ya UKIMWI."},
    ["HIV versus AIDS", "HIV and AIDS difference", "difference between HIV and AIDS", "is HIV the same as AIDS", "VVU na UKIMWI tofauti", "tofauti ya VVU na UKIMWI"], ["hiv_basics", "hiv_treatment"]),
  whoFaq("casual_contact", {en:"Can HIV spread through everyday contact?",sw:"Je, VVU huenea kwa kugusana kawaida?"},
    {en:"No. HIV does not spread through hugging, handshakes, sharing food or water, or ordinary social contact. It spreads through specific body fluids and exposures. If you are concerned about a particular exposure, speak with a health professional.",sw:"Hapana. VVU havienei kwa kukumbatiana, kupeana mikono, kushiriki chakula au maji, au kugusana kawaida. Vinaenea kupitia majimaji fulani ya mwili na matukio maalum. Ikiwa una wasiwasi kuhusu tukio fulani, zungumza na mhudumu wa afya."},
    ["HIV from kissing", "HIV from sharing food", "HIV from hugging", "HIV from toilet seats", "HIV casual contact", "can I get HIV from kissing or sharing food", "VVU kwa kubusiana", "VVU kwa kushiriki chakula", "VVU kwa kukumbatiana"], ["hiv_transmission", "hiv_basics"]),
  whoFaq("undetectable", {en:"What does undetectable mean for HIV?",sw:"VVU visivyoonekana kwenye kipimo cha wingi wa virusi maana yake nini?"},
    {en:"Undetectable means HIV treatment has lowered the amount of virus in the blood below the level a standard viral-load test can detect. A person who takes treatment and maintains an undetectable viral load will not transmit HIV through sex (U=U). Undetectable does not mean cured; keep taking treatment and follow the provider's monitoring plan.",sw:"Kutokuonekana kwenye kipimo kunamaanisha matibabu yamepunguza kiwango cha VVU kwenye damu hadi kipimo cha kawaida cha wingi wa virusi hakiwezi kuvigundua. Mtu anayetumia matibabu na kudumisha kiwango hicho hawezi kuambukiza VVU kwa njia ya ngono (U=U). Haimaanishi amepona; aendelee na dawa na ufuatiliaji wa mhudumu."},
    ["undetectable HIV", "U=U", "undetectable untransmittable", "can undetectable HIV spread through sex", "can someone with an undetectable viral load pass HIV through sex", "virusi visivyoonekana", "VVU visivyoonekana", "U sawa U"], ["viral_load", "hiv_treatment", "hiv_transmission"]),
  whoFaq("viral_load", {en:"What is an HIV viral-load test?",sw:"Kipimo cha wingi wa virusi vya VVU ni nini?"},
    {en:"A viral-load test measures how much HIV is in a person's blood. Providers use it to check how well HIV treatment is working. It is different from a routine HIV test used to learn whether someone has HIV. Ask your provider to explain your own result.",sw:"Kipimo cha wingi wa virusi hupima kiwango cha VVU kwenye damu ya mtu. Wahudumu hukitumia kufuatilia jinsi matibabu yanavyofanya kazi. Ni tofauti na kipimo cha kawaida cha kujua kama mtu ana VVU. Muulize mhudumu wako akueleze majibu yako."},
    ["HIV viral load", "viral load test", "what is viral load", "HIV virus level", "wingi wa virusi", "kipimo cha wingi wa virusi"], ["undetectable", "hiv_treatment"]),
  whoFaq("treatment_adherence", {en:"Why is it important to keep taking HIV treatment?",sw:"Kwa nini ni muhimu kuendelea kutumia dawa za VVU?"},
    {en:"Taking antiretroviral treatment as prescribed helps keep HIV controlled and protects health. If you miss a dose or have trouble taking treatment, contact your treatment provider or pharmacist for advice about your specific medicines; do not guess at a replacement schedule.",sw:"Kutumia dawa za kupunguza makali ya VVU kama ulivyoelekezwa husaidia kudhibiti virusi na kulinda afya. Ukisahau dozi au una shida kutumia dawa, wasiliana na mhudumu wako au mfamasia kwa ushauri kuhusu dawa zako; usibuni ratiba nyingine mwenyewe."},
    ["missed HIV dose", "missed ART dose", "taking HIV medication", "staying on HIV treatment", "HIV treatment adherence", "nimesahau dozi ya VVU", "kuendelea na dawa za VVU"], ["hiv_treatment", "viral_load"]),
  whoFaq("pregnancy_prevention", {en:"Can HIV pass from a mother to a baby?",sw:"Je, VVU vinaweza kutoka kwa mama kwenda kwa mtoto?"},
    {en:"HIV can pass during pregnancy, birth or breastfeeding. HIV testing, prompt treatment for a mother living with HIV, and care for the baby can greatly reduce this risk. A maternal and child health provider can make a testing and care plan for the family.",sw:"VVU vinaweza kutoka kwa mama kwenda kwa mtoto wakati wa ujauzito, kujifungua au kunyonyesha. Upimaji, matibabu ya mapema kwa mama mwenye VVU, na huduma kwa mtoto vinaweza kupunguza hatari hii sana. Mhudumu wa afya ya mama na mtoto anaweza kupanga upimaji na huduma kwa familia."},
    ["mother to child HIV", "HIV during pregnancy and breastfeeding", "HIV to baby during pregnancy", "prevent HIV in baby", "vertical transmission HIV", "VVU kutoka mama kwenda mtoto", "VVU wakati wa ujauzito na kunyonyesha"], ["pregnancy_testing", "infant_testing", "hiv_children"]),
  whoFaq("family_planning", {en:"Can someone living with HIV plan to have a baby?",sw:"Je, mtu mwenye VVU anaweza kupanga kupata mtoto?"},
    {en:"Yes. Someone living with HIV can discuss pregnancy plans with a health provider. HIV treatment and appropriate care during pregnancy and after birth greatly reduce the chance of passing HIV to a baby. A provider can help plan testing, treatment and infant care for your circumstances.",sw:"Ndiyo. Mtu mwenye VVU anaweza kujadili mpango wa kupata mtoto na mhudumu wa afya. Matibabu ya VVU na huduma zinazofaa wakati wa ujauzito na baada ya kujifungua hupunguza sana uwezekano wa kumwambukiza mtoto. Mhudumu anaweza kupanga upimaji, matibabu na huduma ya mtoto kulingana na hali yako."},
    ["have a baby with HIV", "can I have children if I have HIV", "pregnancy planning with HIV", "fertility and HIV", "kupata mtoto nikiwa na VVU", "kupanga ujauzito na VVU"], ["pregnancy_prevention", "pregnancy_testing", "hiv_treatment"]),
  whoFaq("condoms", {en:"Do condoms help prevent HIV?",sw:"Je, kondomu husaidia kuzuia VVU?"},
    {en:"Yes. Condoms used correctly and consistently reduce the chance of HIV passing during sex. They also help prevent other sexually transmitted infections. A health professional can discuss condoms alongside other prevention options such as PrEP.",sw:"Ndiyo. Kondomu zikitumiwa kwa usahihi kila wakati hupunguza uwezekano wa maambukizi ya VVU wakati wa ngono. Pia husaidia kuzuia maambukizi mengine ya ngono. Mhudumu wa afya anaweza kujadili kondomu pamoja na kinga nyingine kama PrEP."},
    ["condoms and HIV", "do condoms prevent HIV", "HIV condom protection", "kondomu na VVU", "kondomu kuzuia VVU"], ["hiv_prevention", "prep"]),
  whoFaq("hiv_and_stis", {en:"How are HIV and other sexually transmitted infections related?",sw:"VVU na maambukizi mengine ya ngono vinahusianaje?"},
    {en:"Having another sexually transmitted infection can increase the chance of getting or passing HIV. Testing and treatment for STIs, condoms, and HIV prevention services can help. A clinician can advise on symptoms or testing for a particular STI.",sw:"Kuwa na maambukizi mengine ya ngono kunaweza kuongeza uwezekano wa kupata au kuambukiza VVU. Upimaji na matibabu ya maambukizi ya ngono, kondomu, na huduma za kinga ya VVU vinaweza kusaidia. Mhudumu anaweza kushauri kuhusu dalili au kipimo cha maambukizi fulani."},
    ["HIV and STIs", "HIV and sexually transmitted infections", "HIV and other STDs", "does an STI increase HIV risk", "VVU na magonjwa ya ngono", "VVU na maambukizi ya ngono"], ["hiv_prevention", "condoms"]),
  whoFaq("needle_safety", {en:"Can sharing needles pass HIV?",sw:"Je, kushiriki sindano kunaweza kuambukiza VVU?"},
    {en:"Yes. Sharing needles, syringes or other injecting equipment can pass HIV through blood. Using sterile equipment each time helps prevent infection. If a possible exposure was recent, seek prompt medical advice about PEP.",sw:"Ndiyo. Kushiriki sindano au vifaa vingine vya kudungia kunaweza kuambukiza VVU kupitia damu. Kutumia vifaa safi kila mara husaidia kuzuia maambukizi. Ikiwa tukio la hatari lilikuwa la karibuni, tafuta ushauri wa haraka kuhusu PEP."},
    ["HIV from sharing needles", "sharing syringes HIV", "needle safety HIV", "HIV injection equipment", "VVU kwa kushiriki sindano", "sindano na VVU"], ["hiv_transmission", "pep"]),
  whoFaq("prep_eligibility", {en:"Who might benefit from PrEP?",sw:"Nani anaweza kufaidika na PrEP?"},
    {en:"PrEP may help someone who does not have HIV and has an ongoing chance of exposure. A health professional can discuss your circumstances, confirm your HIV status, and explain the available options and follow-up testing. PrEP is for prevention, not treatment of HIV.",sw:"PrEP inaweza kumsaidia mtu asiye na VVU ambaye ana uwezekano unaoendelea wa kupata maambukizi. Mhudumu wa afya anaweza kujadili hali yako, kuthibitisha hali yako ya VVU, na kueleza chaguo na vipimo vya ufuatiliaji. PrEP ni kinga, si matibabu ya VVU."},
    ["who should take PrEP", "am I eligible for PrEP", "PrEP eligibility", "who needs PrEP", "nani anafaa kutumia PrEP", "nani anahitaji PrEP"], ["prep", "prep_testing", "hiv_prevention"]),
  whoFaq("stigma_support", {en:"Where can I get support about HIV stigma or worry?",sw:"Ninaweza kupata wapi msaada kuhusu unyanyapaa wa VVU?"},
    {en:"HIV-related worry, stigma or discrimination can make it harder to seek care. You can ask a trusted health provider or community service for confidential counselling and support. You deserve respectful care. If you are worried about your safety when sharing your status, ask a provider to help plan a safe next step.",sw:"Wasiwasi, unyanyapaa au ubaguzi kuhusu VVU unaweza kufanya iwe vigumu kutafuta huduma. Unaweza kuomba ushauri na msaada wa siri kutoka kwa mhudumu unayemwamini au huduma ya jamii. Unastahili huduma yenye heshima. Ikiwa una wasiwasi kuhusu usalama wako unapotoa taarifa ya hali yako, muombe mhudumu akusaidie kupanga hatua salama."},
    ["HIV stigma", "HIV discrimination", "HIV counselling support", "afraid to tell someone about HIV", "unyanyapaa wa VVU", "ubaguzi wa VVU", "msaada kuhusu VVU"], ["voluntary_private", "partner_testing", "where_test"]),
  whoFaq("hiv_vaccine", {en:"Is there an HIV vaccine?",sw:"Je, kuna chanjo ya VVU?"},
    {en:"There is currently no vaccine available to prevent HIV. Prevention options include condoms, PrEP, PEP after a recent possible exposure, and treatment that maintains an undetectable viral load for people living with HIV. Ask a provider which options fit your situation.",sw:"Kwa sasa hakuna chanjo inayopatikana ya kuzuia VVU. Njia za kinga ni pamoja na kondomu, PrEP, PEP baada ya tukio la karibuni la hatari, na matibabu yanayodumisha kiwango cha virusi kisichoonekana kwa watu wenye VVU. Muulize mhudumu njia zinazokufaa."},
    ["HIV vaccine", "vaccine for HIV", "HIV vaccination", "chanjo ya VVU", "kuna chanjo ya VVU"], ["hiv_prevention", "prep", "pep"]),
  faq("hiv_testing_basics", {en:"What is HIV testing?",sw:"Upimaji wa VVU ni nini?"},
    {en:"HIV testing uses tests to find out whether you have HIV. In Kenya it is voluntary: a provider asks for your consent, explains your result, and connects you to prevention or care. You can get tested at a health facility or through community services.",sw:"Upimaji wa VVU hutumia vipimo kujua kama una VVU. Nchini Kenya upimaji ni wa hiari: mhudumu huomba ridhaa yako, hueleza majibu, na kukuunganisha na huduma za kinga au matibabu. Unaweza kupima katika kituo cha afya au kupitia huduma za jamii."},
    ["HIV testing", "HIV test", "what is an HIV test", "what's an HIV test", "why should I test for HIV", "why get an HIV test", "upimaji wa VVU", "kipimo cha VVU ni nini", "kwa nini nipime VVU"],
    ["testing_process", "where_test", "self_test"], 35),
  faq("hiv_prevention", {en:"How can I reduce my risk of HIV?",sw:"Ninawezaje kupunguza hatari ya kupata VVU?"},
    {en:"Using condoms correctly every time and not sharing needles can help prevent HIV. If you may have been exposed in the past 72 hours, ask a health professional urgently about PEP, medicine taken after possible exposure. If exposure may continue, ask about PrEP, medicine used before possible exposure. A provider can help you choose prevention and testing that fit your situation.",sw:"Kutumia kondomu kwa usahihi kila mara na kutoshiriki sindano kunaweza kusaidia kuzuia VVU. Ikiwa huenda ulihatarishwa kupata VVU ndani ya saa 72 zilizopita, muulize mhudumu wa afya haraka kuhusu PEP, dawa inayotumika baada ya tukio la hatari. Ikiwa hatari inaweza kuendelea, uliza kuhusu PrEP, dawa inayotumika kabla ya tukio la hatari. Mhudumu anaweza kukusaidia kuchagua kinga na upimaji unaokufaa."},
    ["how can I prevent HIV", "how do I prevent HIV", "prevent HIV", "HIV prevention", "how can I avoid HIV", "protect myself from HIV", "reduce HIV risk", "jinsi ya kujikinga na VVU", "kuzuia VVU", "kupunguza hatari ya VVU"],
    ["prep", "pep", "testing_window"], [50, 48, 51]),
  {
    id: "testing_window",
    question: {
      en: "When should I take an HIV test?",
      sw: "Ninapaswa kupima VVU lini?"
    },
    answer: {
      en: "If you may have been exposed to HIV recently, ask for a test and tell the provider when it happened. A test taken soon after exposure can miss an early infection. Kenya's guidance recommends another test after four weeks for a recent higher-risk exposure; a provider can explain whether you need more tests. If the exposure was within 72 hours, ask about PEP, medicine that may prevent HIV after exposure, as soon as possible.",
      sw: "Ikiwa huenda ulihatarishwa kupata VVU hivi karibuni, omba kipimo na umwambie mhudumu ilitokea lini. Kipimo kilichofanywa mapema kinaweza kukosa maambukizi ya mwanzo. Mwongozo wa Kenya unapendekeza kipimo kingine baada ya wiki nne kwa tukio la karibuni lenye hatari kubwa; mhudumu ataeleza kama unahitaji vipimo zaidi. Ikiwa tukio lilikuwa ndani ya saa 72, uliza haraka kuhusu PEP, dawa inayoweza kuzuia VVU baada ya tukio la hatari."
    },
    keywords: ["window period", "test timing", "when to test", "test after exposure", "retest after exposure", "how soon can i test after exposure", "when will an HIV test be accurate", "HIV test accuracy after exposure", "lini kupima VVU", "kipindi cha dirisha", "muda wa kupima"],
    related: ["pep", "self_test"],
    source: guideline(38)
  },
  {
    id: "pep",
    question: {
      en: "What is PEP?",
      sw: "PEP ni nini?"
    },
    answer: {
      en: "PEP is medicine that may help prevent HIV after a possible exposure. If you think you may need it, contact a health professional as soon as possible; it needs to be started within 72 hours.",
      sw: "PEP ni dawa inayoweza kusaidia kuzuia VVU baada ya uwezekano wa kupata VVU. Ikiwa unafikiri unaweza kuihitaji, wasiliana na mhudumu wa afya haraka iwezekanavyo; inapaswa kuanzishwa ndani ya saa 72."
    },
    keywords: ["pep", "post exposure prophylaxis", "after exposure", "recent exposure", "exposed within 72 hours", "i need pep after exposure", "should i take pep after exposure", "I may have been exposed yesterday what should I do", "possible HIV exposure yesterday", "dawa ya pep", "baada ya kupata VVU", "ndani ya saa 72"],
    related: ["testing_window", "prep"],
    source: guideline(48)
  },
  {
    id: "prep",
    question: {
      en: "What is PrEP?",
      sw: "PrEP ni nini?"
    },
    answer: {
      en: "PrEP is medicine that helps prevent HIV. A health professional can help you decide whether it may be right for you.",
      sw: "PrEP ni dawa inayosaidia kuzuia VVU. Mhudumu wa afya anaweza kukushauri kama inaweza kukufaa."
    },
    keywords: ["prep", "pre exposure prophylaxis", "prevention medicine", "dawa ya kinga ya VVU"],
    related: ["pep", "testing_window"],
    source: guideline(51)
  },
  {
    id: "reactive_test",
    question: {
      en: "What if my HIV self-test shows a possible positive result?",
      sw: "Nifanye nini ikiwa kipimo changu binafsi kinaonyesha uwezekano wa kuwa na VVU?"
    },
    answer: {
      en: "A reactive self-test means the kit showed a possible positive result. It does not confirm HIV. Visit a trained testing provider for the follow-up tests needed to confirm your status.",
      sw: "Majibu tendaji ya kujipima yanamaanisha kifaa kilionyesha uwezekano wa kuwa na VVU. Hayathibitishi VVU. Nenda kwa mhudumu aliyefunzwa kwa vipimo vya ufuatiliaji vinavyohitajika kuthibitisha hali yako."
    },
    keywords: ["reactive result", "positive self test", "reactive self test", "reactive self test mean hiv", "majibu tendaji"],
    related: ["inconclusive_test", "testing_window"],
    source: guideline(36)
  },
  {
    id: "inconclusive_test",
    question: {
      en: "What if my HIV test result is unclear?",
      sw: "Nifanye nini ikiwa majibu ya kipimo changu cha VVU hayako wazi?"
    },
    answer: {
      en: "An unclear result does not confirm whether you have HIV. Kenya's usual testing steps call for another test after 14 days. Arrange follow-up with a provider, who can explain if a different schedule applies during pregnancy or for a baby.",
      sw: "Majibu yasiyo wazi hayathibitishi kama una VVU. Hatua za kawaida za upimaji nchini Kenya zinahitaji kipimo kingine baada ya siku 14. Panga ufuatiliaji na mhudumu, ambaye ataeleza kama ratiba tofauti inahitajika wakati wa ujauzito au kwa mtoto mchanga."
    },
    keywords: ["unclear result", "inconclusive", "indeterminate", "majibu yasiyo wazi"],
    related: ["reactive_test", "testing_window"],
    source: guideline(46)
  },
  {
    id: "self_test",
    question: {
      en: "Can I test for HIV at home?",
      sw: "Je, ninaweza kupima VVU nyumbani?"
    },
    answer: {
      en: "Yes. Approved HIV self-test kits use a mouth swab or a small blood sample. Follow the kit's instructions. If it shows a possible positive result, visit a trained provider for follow-up tests. Ask a testing provider where to get an approved kit or help with your result.",
      sw: "Ndiyo. Vifaa vilivyoidhinishwa vya kujipima VVU hutumia usufi wa mdomo au kiasi kidogo cha damu. Fuata maelekezo ya kifaa. Kikionyesha uwezekano wa kuwa na VVU, nenda kwa mhudumu aliyefunzwa kwa vipimo vya ufuatiliaji. Muulize mhudumu mahali pa kupata kifaa kilichoidhinishwa au msaada kuhusu majibu yako."
    },
    keywords: ["home test", "self test", "self-testing", "self testing available", "kupima nyumbani", "kipimo binafsi", "kujipima VVU"],
    related: ["reactive_test", "testing_window"],
    source: guideline(36)
  },
  faq("voluntary_private", {en:"Is HIV testing voluntary and private?",sw:"Je, kupima VVU ni kwa hiari na kwa siri?"},
    {en:"Yes. Kenya's testing guidance calls for informed consent, confidentiality, counselling, correct results, connection to care or prevention, and a supportive setting. Ask the provider how your information will be handled before testing.",sw:"Ndiyo. Mwongozo wa Kenya unahitaji ridhaa, usiri, ushauri, majibu sahihi, kuunganishwa na huduma, na mazingira ya kuunga mkono. Muulize mhudumu taarifa zako zitatunzwa vipi kabla ya kupima."},
    ["confidential", "private test", "consent", "voluntary testing", "can i be forced to test", "hiv test privacy", "siri", "ridhaa", "hiari"], ["testing_process", "where_test"], 35),
  faq("where_test", {en:"Where can I get an HIV test?",sw:"Ninaweza kupima VVU wapi?"},
    {en:"HIV testing is offered at health facilities and through community services in Kenya. Approved self-test kits are another option. Use Find services to search nearby services, then confirm availability directly with the provider.",sw:"Upimaji wa VVU unapatikana katika vituo vya afya na huduma za kijamii nchini Kenya. Vifaa vya kujipima vilivyoidhinishwa ni chaguo jingine. Tumia Tafuta huduma kutafuta huduma karibu nawe, kisha hakikisha upatikanaji wake moja kwa moja."},
    ["where to test", "where can i get tested", "where is HIV testing available", "is HIV testing available", "can i get tested at a clinic", "testing location", "testing centre", "testing center", "facility", "clinic", "hospital", "wapi kupima", "kituo cha kupima"], ["self_test", "testing_process"], 35),
  faq("testing_process", {en:"What happens during an HIV test?",sw:"Nini hutokea wakati wa kupima VVU?"},
    {en:"A provider explains the test and asks if you agree to it. The provider follows Kenya's recommended sequence of tests and may be able to give you results the same day. They explain what your result means and help you find prevention or care services if needed.",sw:"Mhudumu hueleza kipimo na kukuuliza kama unakubali. Hufuata mpangilio wa vipimo unaopendekezwa nchini Kenya na anaweza kukupa majibu siku hiyo. Hueleza maana ya majibu na kukusaidia kupata huduma za kinga au matibabu inapohitajika."},
    ["testing process", "how does testing work", "what happens when i test for hiv", "before test", "after test counselling", "counselling", "ushauri kabla ya kipimo", "upimaji hufanyikaje"], ["voluntary_private", "negative_test"], 39),
  faq("negative_test", {en:"What does a negative HIV test mean?",sw:"Majibu hasi ya kipimo cha VVU yanamaanisha nini?"},
    {en:"A negative result means HIV was not detected by that test. If exposure was recent, a provider may recommend repeat testing because an early infection can be missed. Ask about prevention options such as condoms or PrEP if you have ongoing exposure.",sw:"Majibu hasi yanamaanisha kipimo hicho hakikugundua VVU. Ikiwa tukio la hatari lilikuwa la karibuni, mhudumu anaweza kupendekeza kupima tena kwa sababu maambukizi ya mwanzo yanaweza kukosekana. Uliza kuhusu kinga kama kondomu au PrEP ikiwa hatari inaendelea."},
    ["negative result", "negative test", "tested negative", "non reactive", "hasi", "majibu hasi"], ["testing_window", "prep"], 39),
  faq("negative_self_test", {en:"What does a negative HIV self-test mean?",sw:"Majibu hasi ya kujipima VVU yanamaanisha nini?"},
    {en:"A negative self-test means the kit did not detect HIV at the time you used it. A recent infection may not show yet, so a negative result after a recent exposure may need repeat testing. Follow the kit instructions and ask a testing provider when to test again; seek prompt PEP advice if a possible exposure was within 72 hours.",sw:"Majibu hasi ya kujipima yanamaanisha kifaa hakikugundua VVU wakati ulipotumia. Maambukizi ya karibuni yanaweza yasionekane bado, hivyo huenda ukahitaji kupima tena. Fuata maelekezo ya kifaa na muulize mhudumu lini urudie kipimo; tafuta ushauri wa haraka kuhusu PEP ikiwa tukio la hatari lilikuwa ndani ya saa 72."},
    ["negative self test", "negative HIV self-test", "negative home HIV test", "what does a negative self test mean", "majibu hasi ya kujipima", "kipimo binafsi hasi"], ["testing_window", "negative_test", "self_test"], [36, 38]),
  faq("positive_result_meaning", {en:"What does a positive HIV test result mean?",sw:"Majibu chanya ya kipimo cha VVU yanamaanisha nini?"},
    {en:"A trained provider confirms an HIV-positive diagnosis using Kenya's recommended sequence of tests. One test showing a possible positive result is not enough. Ask which tests were done and how to get care. If you used a self-test, see the related answer about a possible positive self-test.",sw:"Mhudumu aliyefunzwa huthibitisha hali ya VVU kwa kufuata mpangilio wa vipimo unaopendekezwa nchini Kenya. Kipimo kimoja kinachoonyesha uwezekano wa VVU hakitoshi. Uliza ni vipimo gani vilifanywa na jinsi ya kupata huduma. Ikiwa ulijipima, soma jibu linalohusiana kuhusu majibu yanayoonyesha uwezekano wa VVU."},
    ["positive hiv test result", "positive hiv test mean", "tested positive for hiv", "majibu chanya ya kipimo cha vvu"], ["reactive_test", "positive_test"], 41),
  faq("positive_test", {en:"What happens after an HIV-positive diagnosis?",sw:"Nini hutokea baada ya kuthibitishwa kuwa na VVU?"},
    {en:"A trained provider confirms the result with Kenya's recommended tests and helps you start HIV care and treatment. The guideline recommends starting treatment early. You can discuss your result and next steps privately with the provider.",sw:"Mhudumu aliyefunzwa huthibitisha majibu kwa vipimo vinavyopendekezwa nchini Kenya na kukusaidia kuanza huduma na matibabu ya VVU. Mwongozo unapendekeza kuanza matibabu mapema. Unaweza kujadili majibu yako na hatua zinazofuata kwa faragha na mhudumu."},
    ["positive diagnosis", "confirmed positive", "hiv positive", "diagnosed hiv", "chanya", "nina vvu"], ["reactive_test", "voluntary_private"], 46),
  faq("pregnancy_testing", {en:"When is HIV testing offered during pregnancy and breastfeeding?",sw:"Upimaji wa VVU hutolewa lini wakati wa ujauzito na kunyonyesha?"},
    {en:"Kenya's guideline offers an HIV test at the first pregnancy clinic visit. If that test was negative, it recommends another test in the last three months of pregnancy and testing again during labour or delivery. During breastfeeding, testing is offered at six weeks, six months, and every six months until breastfeeding ends. Ask your provider which dates apply to you.",sw:"Mwongozo wa Kenya hutoa kipimo cha VVU katika ziara ya kwanza ya kliniki ya ujauzito. Ikiwa majibu yalikuwa hasi, unapendekeza kipimo kingine katika miezi mitatu ya mwisho ya ujauzito na tena wakati wa kujifungua. Wakati wa kunyonyesha, upimaji hutolewa wiki sita, miezi sita, na kila miezi sita hadi kunyonyesha kuisha. Muulize mhudumu tarehe zinazokuhusu."},
    ["pregnant testing", "pregnancy test", "antenatal", "breastfeeding test", "retest in pregnancy", "i'm pregnant when do i test", "mjamzito", "ujauzito", "kunyonyesha"], ["infant_testing", "testing_window"], 37),
  faq("infant_testing", {en:"How is a baby exposed to HIV tested?",sw:"Mtoto aliye katika hatari ya VVU hupimwaje?"},
    {en:"A baby who may have been exposed to HIV needs different tests from an adult. Kenya's guideline recommends a special test for babies (HIV DNA PCR) at birth or at the first visit within two weeks, followed by more tests and prevention medicine as directed by a provider. Ask a maternal or child health provider about the baby's plan as soon as possible.",sw:"Mtoto mchanga ambaye huenda alihatarishwa kupata VVU anahitaji vipimo tofauti na mtu mzima. Mwongozo wa Kenya unapendekeza kipimo maalumu cha watoto (HIV DNA PCR) wakati wa kuzaliwa au ziara ya kwanza ndani ya wiki mbili, kisha vipimo zaidi na dawa ya kinga kama mhudumu atakavyoelekeza. Muulize mhudumu wa afya ya mama na mtoto kuhusu mpango wa mtoto haraka iwezekanavyo."},
    ["baby hiv test", "how do they test a baby", "infant testing", "newborn test", "child under 18 months", "mtoto mchanga", "kipimo cha mtoto"], ["pregnancy_testing", "where_test"], 36),
  faq("adolescent_testing", {en:"Can a teenager get an HIV test?",sw:"Je, kijana anaweza kupima VVU?"},
    {en:"Yes. Kenya's guideline says that a person under 15 usually needs written permission from a parent or guardian and must also agree to the test. Some young people can consent for themselves under specific legal exceptions. A trained provider can explain the rules and privacy protections for your situation.",sw:"Ndiyo. Mwongozo wa Kenya unasema mtu aliye chini ya miaka 15 kwa kawaida anahitaji ruhusa ya maandishi ya mzazi au mlezi na pia akubali kupima. Baadhi ya vijana wanaweza kujipa ridhaa chini ya masharti maalumu ya kisheria. Mhudumu aliyefunzwa anaweza kueleza sheria na usiri kwa hali yako."},
    ["teenager test", "can a 14 year old get tested", "adolescent testing", "minor consent", "under 15 test", "child consent", "kijana kupima", "ridhaa ya kijana"], ["voluntary_private", "where_test"], 37),
  faq("partner_testing", {en:"Should my partner or family be offered HIV testing?",sw:"Je, mwenzi au familia yangu wanapaswa kupewa upimaji wa VVU?"},
    {en:"The guideline recommends offering testing to sexual partners, biological children, and needle-sharing contacts of people diagnosed with HIV. The service should be safe, ethical, voluntary, and confidential. A provider can help plan disclosure and testing safely.",sw:"Mwongozo unapendekeza kuwapa nafasi ya kupima wenzi wa ngono, watoto wa kuzaliwa, na watu walioshirikiana sindano na mtu aliyethibitishwa kuwa na VVU. Huduma inapaswa kuwa salama, ya hiari, na ya siri. Mhudumu anaweza kusaidia kupanga namna salama ya kutoa taarifa na kupima."},
    ["partner testing", "can my partner be tested", "can my partner get tested", "test my partner", "family testing", "contact testing", "mwenzi wangu", "kupima mwenzi", "kupima familia"], ["voluntary_private", "where_test"], 36),
  faq("routine_retesting", {en:"How often should I retest for HIV?",sw:"Nipime VVU mara ngapi?"},
    {en:"Retesting depends on exposure and circumstances. The guideline recommends screening at each visit for the general population, with testing every two years when there is no new exposure. Recent exposure, PrEP, PEP, and some other groups need different schedules. Ask a provider which schedule applies to you.",sw:"Kupima tena kunategemea tukio la hatari na hali yako. Mwongozo unapendekeza kuchunguzwa katika kila ziara kwa watu wa jumla na kupima kila miaka miwili ikiwa hakuna hatari mpya. Waliopata tukio la karibuni, wanaotumia PrEP au PEP, na makundi mengine wana ratiba tofauti. Muulize mhudumu ratiba inayokufaa."},
    ["how often test", "retest interval", "routine testing", "regular hiv test", "mara ngapi kupima", "kupima tena"], ["testing_window", "prep_testing"], 38),
  faq("prep_testing", {en:"Do I need HIV tests while taking PrEP?",sw:"Je, nahitaji vipimo vya VVU nikitumia PrEP?"},
    {en:"Yes. You need an HIV test before starting PrEP and regular tests while using it. For PrEP tablets or the vaginal ring, Kenya's guideline recommends testing when you start, after one month, then every three months. Testing schedules for injections differ by medicine. Your PrEP provider can tell you when your next test is due.",sw:"Ndiyo. Unahitaji kipimo cha VVU kabla ya kuanza PrEP na vipimo vya mara kwa mara unapoitumia. Kwa tembe za PrEP au pete ya ukeni, mwongozo wa Kenya unapendekeza kupima unapoanza, baada ya mwezi mmoja, kisha kila miezi mitatu. Ratiba za sindano hutofautiana kulingana na dawa. Mhudumu wako wa PrEP anaweza kukuambia lini utapima tena."},
    ["test while on prep", "when do i test on prep", "prep test schedule", "testing on prep", "hiv test on prep", "vipimo wakati wa prep"], ["prep", "routine_retesting"], 38),
  faq("pep_testing", {en:"When should I test while taking PEP?",sw:"Nipime VVU lini nikitumia PEP?"},
    {en:"The guideline recommends an HIV test when starting PEP, then repeat tests at 28 days and 12 weeks. A provider can arrange this follow-up and advise on other care after exposure.",sw:"Mwongozo unapendekeza kipimo cha VVU unapoanza PEP, kisha kupima tena baada ya siku 28 na wiki 12. Mhudumu anaweza kupanga ufuatiliaji huu na kutoa ushauri kuhusu huduma nyingine baada ya tukio la hatari."},
    ["test while on pep", "when do i test on pep", "pep test schedule", "testing on pep", "hiv test on pep", "vipimo wakati wa pep"], ["pep", "testing_window"], 38)
];

if (typeof module !== "undefined") module.exports = window.HTS_FAQ;
