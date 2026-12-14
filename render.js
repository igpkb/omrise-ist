/* Generic page renderer — bilingual EN/NL.
   Reads window.BOOK (EN) / window.BOOK_NL (NL) + CONCEPTS / CONCEPTS_NL / SCAN_INDEX / CONSULTANTS / SKILL_CONTEXT
   and renders the page named in <main id="app" data-page="...">. Identical across the three book sites. */
(function () {
  "use strict";

  var LANG = window.SITE_LANG || (function () {
    try { var l = localStorage.getItem("site_lang"); if (l) return l; } catch (e) {}
    return ((navigator.language || "en").toLowerCase().indexOf("nl") === 0) ? "nl" : "en";
  })();
  window.BOOK_EN = window.BOOK;
  if (LANG === "nl") {
    if (window.BOOK_NL) window.BOOK = window.BOOK_NL;
    if (window.CONCEPTS_NL) window.CONCEPTS = window.CONCEPTS_NL;
  }

  var I18N = {
    en: {
      connectDefault: "Want to take this further with the authors?",
      connectBtn: "Connect via LinkedIn →",
      keyNarratives: "Key narratives",
      argumentIn: function (n) { return "The argument of the book, in " + n + " moves"; },
      chapterByChapter: "Chapter by chapter", theChapters: " — the chapters",
      chapterWord: "Chapter", officialChapter: "Official chapter page ↗", bookPage: "Book page ↗",
      discussAuthors: "Discuss with the authors",
      conceptVocab: "Concept vocabulary",
      conceptsTitle: "Concepts, models, frameworks, theories, skills & practices",
      conceptsLede: function (n) { return "The complete working vocabulary of the book — " + n + " entries, each with its chapter reference. Filter by type or search."; },
      searchPh: "Search terms and definitions…", all: "All", noMatch: "No entries match.", of: "of",
      teachingKicker: "Teaching", teachingTitle: "Teach with the book",
      decksTitle: "Talk decks — pick your length", downloadDeck: "Download deck",
      exercisesTitle: "Practice exercises", exercisesLede: "Classroom- and workshop-ready. Each maps to a chapter.",
      workbooksTitle: "Workbooks & reading", download: "Download", open: "Open",
      teachingConnect: "Teaching a course with the book? The authors are glad to hear about it.",
      consultingKicker: "Consulting", consultingTitle: "Consult with the book",
      outcomes: "Outcomes:", caseVignettes: "Case vignettes", consultantKit: "Consultant & practitioner kit", getIt: "Get it",
      kitLockLede: "Below is what's in the consultant & practitioner kit. The downloads are shared on request — enter your access code to download them, or request a code from the authors.",
      teachLockLede: "Below is what's available to teach with the book. The downloadable resources are shared on request — enter your access code to download them, or request a code from the authors.",
      skillsLockLede: "The book's AI skills file (skills.md) is shared on request — enter your access code to download it, or request a code from the authors.",
      kitLocked: "🔒 Code required",
      kitCodePlaceholder: "6-character code",
      kitUnlockBtn: "Unlock kit",
      kitRequest: "Request a code from the authors →",
      kitBadCode: "That code wasn't recognised. Please check it, or request a fresh one from the authors.",
      kitUnlocked: "Kit unlocked — thank you. Your downloads are below.",
      kitNoCrypto: "To unlock the kit, please open this page over the web (the secure unlock feature is unavailable when the page is opened directly from disk). You can request access from the authors via the Contact page.",
      consultingNotice: 'Consulting based on this book? See the <a href="consultants.html">consultants map</a> and the listing process — then <a href="contact.html">contact the authors</a>.',
      scanKicker: "Diagnostic scan", methodTitle: "Methodology — fully disclosed",
      betaTag: "Beta",
      scanRequest: '<span class="disc-head">Institutions: request inclusion, correction, or removal.</span>If your organization appears in this scan — or believes it should — you may ask the authors to add, update, or remove its entry at any time. To guard against impersonation, a request will be considered only when it is sent from an official email address at the organization\'s own internet domain. <a href="contact.html">Contact the authors →</a>',
      betaDisclaimer: '<span class="disc-head">Beta — an experimental, work-in-progress research initiative.</span>This diagnostic scan is offered in a spirit of open, constructive research. Its findings are assembled from publicly available feeds and sources, and are therefore only as complete and accurate as those public feeds allow. A great deal of relevant detail is simply not publicly accessible, so the scan may not reflect the full or current picture of any organization, and individual scores or signals may be incomplete or mistaken. Nothing here is a definitive judgement, ranking, or statement of fact about any institution, company, or individual. We share these results humbly and warmly welcome corrections and additional context — the kind of constructive perspective a research initiative deserves. No harm to any organization or person is intended, and any errors or adverse impressions are wholly unintentional. By using this scan you acknowledge its experimental nature and agree, as the implied terms of use, that the authors accept no liability for any loss or damage — direct or indirect — arising from it, that its results are not to be relied upon as authoritative, and that they are not intended to give rise to any claim or dispute. We invite you to engage with this initiative in the same collaborative, good-faith spirit in which it is shared.',
      version: "Version:", frameworksUsed: "Frameworks used:", sources: "Sources:", scoring: "Scoring:",
      illustrativeData: "Illustrative data", illustrative: "Illustrative",
      scannedOnMap: function (t) { return "Scanned " + t + "s on the map"; },
      selfScanTitle: function (t) { return "Self-scan: run the diagnostic for your " + t; },
      selfScanLede: function (n) { return n + " statements, 0 (not at all) to 5 (fully true). Scores are computed in your browser only — nothing is uploaded."; },
      computeScan: "Compute my scan", printReport: "Download report (print / save as PDF)",
      yourResult: "Your scan result — ", evidence: "Evidence signals:", evidenceTitle: "Evidence signals",
      openReport: "Open detailed report →", overall: "overall",
      computedLocally: " · computed locally in your browser · ",
      discussResults: "Discuss results with the authors",
      scanConnect: "Want a facilitated scan with evidence-based scoring?",
      methodology: "Methodology", reportNotFound: "Report not found", backToScan: "← Back to the scan",
      reportKicker: "Diagnostic report · ", overallTitle: "Overall: ", dimDetail: "Dimension detail",
      frameworks: "Frameworks:", requestScan: "Request a facilitated scan",
      source: "source",
      mapCounter: function (n, loc) { return n + " mapped · " + loc + (loc === 1 ? " location" : " locations"); },
      orgCount: function (n) { return n + " organisations here"; },
      consultantCount: function (n) { return n + " consultants here"; },
      topScore: "top",
      clickBubble: "Click a bubble on the map — or a name below — to inspect an organization.",
      howTitle: "How the scan works",
      sourcesTitle: "Sources consulted for this organization",
      sourcesNote: "All evidence signals derive from the public sources below, accessed on the dates shown. No non-public information is used.",
      /* --- IST instrument v2 --- */
      kTier: {
        k1: { label: "K1 · Objective", gloss: "Scientific, measurable facts" },
        k2: { label: "K2 · Experiential", gloss: "Tacit, reflective know-how" },
        k3: { label: "K3 · Subtle", gloss: "Intuitive, relational knowing" },
        k4: { label: "K4 · Identity", gloss: "Knowledge by identity — the horizon" }
      },
      instrumentKicker: "The instrument",
      instrumentTitle: "What the scan actually looks at",
      instrumentLede: function (f, p, i) { return "The scan is the book's own assessment instrument, published in full: " + f + " fields, " + p + " properties and " + i + " indicators. Every indicator carries the book's description and quotes, the metrics behind it, which kind of knowing it belongs to, the public signals that reveal it, the exact search terms we use, and the interview questions for what public data cannot reach."; },
      searchInstrument: "Search indicators, metrics, signals…",
      onlyPublic: "Only indicators visible in public data",
      indicatorsWord: "indicators", propsWord: "properties",
      bookCore: "Core category (Ch 1–3)",
      metricsTitle: "What we look at", quotesTitle: "From the book", kMapTitle: "Kind of knowing",
      signalsTitle: "Public signals", whereTitle: "Where to look", whatTitle: "Exact search terms",
      interviewTitle: "If we could interview you",
      visPublic: "public", visPartly: "partly public", visMostly: "mostly interview",
      visLed: "interview-led", visOnly: "interview only",
      instrumentSource: "Instrument:",
      dimsTitle: "The six fields we score",
      formulaeTitle: "How the numbers are computed",
      formulae: [
        "<strong>Property score</strong> = mean of its scored indicators (0–5). Unscored indicators are left out, never counted as zero.",
        "<strong>Field score</strong> = mean of its scored properties. <strong>Overall</strong> = mean of the six field scores.",
        "<strong>Coverage</strong> = scored indicators ÷ all indicators in the instrument.",
        "<strong>Visibility ceiling</strong> = mean public-visibility weight of all indicators — how much of this instrument any public-source scan could ever reach.",
        "<strong>Reach of the scan</strong> = coverage ÷ visibility ceiling, capped at 100%. It asks how close the scan got to the limit of what is publicly knowable, not how right it is.",
        "<strong>K-tier score</strong> K<sub>j</sub> = mean of the scored indicators weighted by each indicator's share of tier j.",
        "<strong>Perceivable–subtle gap</strong> Δ = mean(K1,K2) − mean(K3,K4). Positive means the organisation reads most clearly in what can be measured; the book's argument is that the subtle end carries the practice.",
        "<strong>Spectrum balance</strong> β = 1 − (highest K − lowest K) ÷ 5. Closer to 1 means the four kinds of knowing are evenly covered.",
        "<strong>Subtle blind spot</strong> = the share of all K3 + K4 weight in the instrument that no public signal could score."
      ],
      quickMode: "Quick · one per property", deepMode: "Deep · every indicator",
      modeHint: "Quick gives you the shape; deep gives you the agenda.",
      rateOn: "Rate your organization on",
      answeredLabel: "answered",
      v1Badge: "v1 · six dimensions", v2Badge: "v2 · full instrument",
      legacyNote: "This record predates the indicator-level instrument: it holds six dimension scores only. The scheduled scan will deepen it to the full instrument on a future run.",
      coverageLabel: "indicators scored", coverageHint: "How many of the instrument's indicators found a public signal strong enough to score.",
      visibilityLabel: "visibility ceiling", visibilityHint: "How much of this instrument any public-source scan could ever reach. The rest needs interviews.",
      confidenceLabel: "reach of the scan", confidenceHint: "Coverage as a share of the visibility ceiling. 100% means the scan found everything the instrument expects to be publicly visible — it says nothing about whether the scores are right.",
      blindLabel: "subtle blind spot", blindHint: "The share of subtle knowing (K3 + K4) in the instrument that no public signal could reach.",
      gapLabel: "perceivable–subtle gap", gapHint: "Mean(K1,K2) − mean(K3,K4). Positive means the organisation is read most clearly in what can be measured.",
      balanceLabel: "spectrum balance", balanceHint: "1 = the four kinds of knowing are covered evenly; 0 = one tier dominates.",
      kProfileTitle: "Knowing profile (K1–K4)",
      kProfileHint: "Each indicator belongs to one or more kinds of knowing. This is how the organisation scores across them — not how good it is, but where it is legible.",
      agendaTitle: "Simplification agenda",
      agendaHint: "The three weakest scored properties, and the question to start with in each.",
      agendaWeakest: "Weakest indicator:",
      notScoredTitle: "Not scored — no public signal",
      notScoredHint: "These indicators found no public evidence strong enough to score. Most of them are subtle or relational by nature; the instrument says so in advance rather than guessing.",
      noPublicSignal: "no public signal",
      fieldDetail: "Field detail — properties and indicators",
      step1t: "Collect public signals", step1d: "One pass per organisation across strategy documents, annual reports, regulator data, reviews, job ads and press — using the exact search terms the instrument specifies. Every signal is recorded with its source URL and access date. Nothing non-public is used.",
      step2t: "Attach signals to indicators", step2d: "Each signal is attached to the indicators it actually evidences. An indicator with no signal stays unscored — it is never filled in by assumption.",
      step3t: "Score and roll up", step3d: "Each evidenced indicator is scored 0–5 against the book's description, then rolled up to properties, fields and an overall score, with a K-profile and a confidence figure alongside.",
      step4t: "Publish, fully traceable", step4d: "Every report lists its indicator scores, its evidence with links and dates, what could not be scored, and the methodology version — so any reader can check every number.",
      /* --- About the scan --- */
      aboutNav: "About the scan",
      aboutStatFields: "fields", aboutStatProps: "properties", aboutStatInd: "indicators",
      aboutStatOrgs: "organizations mapped", aboutStatSources: "public sources cited",
      diagInstrument: "the instrument", diagOverall: "overall score",
      rollupF1: "scored 0–5 from public evidence, or left out",
      rollupF2: "mean of the scored indicators beneath",
      rollupF3: "mean of the scored properties beneath",
      rollupF4: "mean of the six field scores",
      thField: "Field", thChapter: "Chapter", thSource: "Source", thProps: "Properties",
      thInd: "Indicators", thVisibility: "Visibility ceiling",
      thTier: "Tier", thGloss: "What it is", thShare: "Share of instrument", thReach: "Publicly reachable",
      thProperty: "Property", thIndScores: "Indicator scores", thMean: "Mean",
      workbookWord: "Workbook", weightWord: "weight", updatedWord: "last refreshed",
      anatomyExample: "Example indicator",
      kSplitNote: "K2 → K3 is where the perceivable ends and the scan starts running out of public evidence",
      workedStep1: "the field with the most scored indicators in this record. Each property is the mean of the indicators beneath it; a dash is an indicator no public signal reached.",
      workedStep2: "The field score is the mean of those property scores:",
      workedStep3: "The same happens in the other five fields:",
      workedStep4: "The overall figure is the mean of the six field scores:",
      archiveTitle: "Signal archive — the sources this score was read from",
      archiveHint: "Every source below was captured when the scan ran and is kept in the repository at",
      archiveShaNote: "The SHA-256 is of the archived extracted-text file. It proves the capture has not been altered since the scan — not that the live page still says the same thing.",
      archiveNavTitle: "Where the evidence is kept",
      sourcesWord: "sources", independentWord: "independent of the organisation",
      thType: "Type", thFetched: "Fetched", thCapture: "Capture", thEvidences: "Evidences",
      shaHint: "SHA-256 of the archived extracted text",
      srcOfficial: "official", srcAnnual: "annual report", srcRegulator: "regulator",
      srcPeer: "peer-reviewed", srcCase: "case study", srcPress: "press",
      srcReview: "review platform", srcJobAd: "job ad", srcGov: "government", srcOther: "other",
      thOrganisation: "Organisation", thCaptured: "Captured", thCountry: "Country",
      archiveEmpty: "No sources have been archived for this organisation yet. Its record predates the archive; the next scheduled run will capture them.",
      catJump: "Jump to a field:", descTitle: "What the book says",
      derivTriangulated: "triangulated", derivSingle: "single source",
      derivUnscored: "not scored", derivNone: "no linked source",
      derivSingleNote: "Scored from one source only.",
      approxTag: "approximation", approxTitle: "Approximations and judgment calls",
      approxNone: "None flagged in this record.",
      auditLegendTitle: "How to read this audit",
      auditTallyTitle: "What was found, field by field",
      auditEvidence: "Signals gathered", auditNote: "How this score was reached",
      auditWhySearched: "What was searched, and why nothing qualified",
      auditWouldNeed: "What it would take to score this",
      auditFullTitle: "Every indicator, one by one",
      arithTitle: "The arithmetic, field by field",
      thSources: "Distinct sources", thScored: "Scored", thScore: "Score", thIndicator: "Indicator",
      thVisIndicator: "Public visibility",
      ctaScan: "Open the scan", ctaWorkbooks: "Download the workbooks",
      methodFull: "Full methodology, in depth →", methodShort: "Methodology, in short",
      consultantsKicker: "Consultants worldwide", consultantsTitle: "Who consults with this book",
      contactArrow: "Contact →", linkedin: "LinkedIn ↗",
      askKicker: "Ask AI", askTitle: "Chat with the book’s knowledge base",
      keyPanelTitle: "1 · Your AI provider & key",
      keyPanelText: "Your key is stored <strong>only in this browser</strong> (localStorage) and sent <strong>only to the provider you select</strong>. This site has no server and never sees your key. Clear it any time.",
      pasteKey: "Paste your API key", save: "Save", clear: "Clear", getKey: "Get a key:",
      keySaved: "Key saved ✓", noKey: "No key saved",
      chatHello: "The assistant answers from the book’s frameworks. Try a starter prompt below.",
      chatPh: "Ask anything about the book and how to apply it…", send: "Send",
      saveKeyFirst: "Save an API key first (panel above) — or use the skills.md route below.",
      chatError: function (m) { return "Error: " + m + " (check your key, or note that some browsers/networks block direct API calls — the skills.md route always works)."; },
      noKeyTitle: "No key? Use the book with your own AI",
      downloadSkills: "Download skills.md", starterPrompts: "Starter prompts", copy: "Copy",
      dlKicker: "Downloads", dlTitle: "Everything, in one place",
      dlLede: "Posters, decks, workbooks, figures — and the skill files that let any AI work with the book. Files marked PPT/PDF are synced into this site by launch.bat / deploy.bat.",
      dlHowTo: "How to use the skills with your AI",
      dlPrompts: 'Example prompts live on the <a href="ask-ai.html">Ask AI page</a>.',
      contactKicker: "Contact", contactTitle: "Connect with the author",
      reasonsTitle: "Good reasons to reach out",
      orderKicker: "Order the book", orderTitle: "Get your copy — from the publisher",
      format: "Format", isbn: "ISBN", price: "Price", notes: "Notes",
      orderConnect: "Bulk or course orders? The authors can advise.",
      answerInLang: ""
    },
    nl: {
      connectDefault: "Hierover doorpraten met de auteurs?",
      connectBtn: "Verbind via LinkedIn →",
      keyNarratives: "Kernverhalen",
      argumentIn: function (n) { return "Het betoog van het boek, in " + n + " stappen"; },
      chapterByChapter: "Hoofdstuk voor hoofdstuk", theChapters: " — de hoofdstukken",
      chapterWord: "Hoofdstuk", officialChapter: "Officiële hoofdstukpagina ↗", bookPage: "Boekpagina ↗",
      discussAuthors: "Bespreek met de auteurs",
      conceptVocab: "Begrippenkader",
      conceptsTitle: "Concepten, modellen, raamwerken, theorieën, vaardigheden & praktijken",
      conceptsLede: function (n) { return "Het volledige werkvocabulaire van het boek — " + n + " begrippen, elk met hoofdstukverwijzing. Filter op type of zoek."; },
      searchPh: "Zoek in termen en definities…", all: "Alle", noMatch: "Geen resultaten.", of: "van",
      teachingKicker: "Onderwijs", teachingTitle: "Doceren met het boek",
      decksTitle: "Presentaties — kies uw lengte", downloadDeck: "Download presentatie",
      exercisesTitle: "Praktijkoefeningen", exercisesLede: "Klaar voor collegezaal en workshop. Elke oefening hoort bij een hoofdstuk.",
      workbooksTitle: "Werkboeken & lezen", download: "Download", open: "Openen",
      teachingConnect: "Geeft u een vak met het boek? De auteurs horen het graag.",
      consultingKicker: "Consulting", consultingTitle: "Adviseren met het boek",
      outcomes: "Resultaten:", caseVignettes: "Casusvignetten", consultantKit: "Consultant- & practitionerkit", getIt: "Bekijk",
      kitLockLede: "Hieronder ziet u wat de consultant- & practitionerkit bevat. De downloads worden op aanvraag gedeeld — voer uw toegangscode in om ze te downloaden, of vraag een code aan bij de auteurs.",
      teachLockLede: "Hieronder ziet u wat er beschikbaar is om met het boek les te geven. De downloadbare materialen worden op aanvraag gedeeld — voer uw toegangscode in om ze te downloaden, of vraag een code aan bij de auteurs.",
      skillsLockLede: "Het AI-skills-bestand van het boek (skills.md) wordt op aanvraag gedeeld — voer uw toegangscode in om het te downloaden, of vraag een code aan bij de auteurs.",
      kitLocked: "🔒 Code vereist",
      kitCodePlaceholder: "6-tekenige code",
      kitUnlockBtn: "Kit ontgrendelen",
      kitRequest: "Vraag een code aan bij de auteurs →",
      kitBadCode: "Deze code werd niet herkend. Controleer hem, of vraag een nieuwe aan bij de auteurs.",
      kitUnlocked: "Kit ontgrendeld — dank u. Uw downloads staan hieronder.",
      kitNoCrypto: "Om de kit te ontgrendelen, opent u deze pagina via het web (de beveiligde ontgrendelfunctie is niet beschikbaar wanneer de pagina rechtstreeks vanaf schijf wordt geopend). U kunt toegang aanvragen bij de auteurs via de Contactpagina.",
      consultingNotice: 'Adviseert u op basis van dit boek? Zie de <a href="consultants.html">consultantskaart</a> en de aanmeldprocedure — en <a href="contact.html">neem contact op met de auteurs</a>.',
      scanKicker: "Diagnostische scan", methodTitle: "Methodologie — volledig transparant",
      betaTag: "Bèta",
      scanRequest: '<span class="disc-head">Instellingen: verzoek tot opname, correctie of verwijdering.</span>Als uw organisatie in deze scan voorkomt — of vindt dat dit zou moeten — kunt u de auteurs op elk moment vragen de vermelding toe te voegen, bij te werken of te verwijderen. Ter bescherming tegen misbruik wordt een verzoek alleen in behandeling genomen wanneer het wordt verzonden vanaf een officieel e-mailadres binnen het eigen internetdomein van de organisatie. <a href="contact.html">Neem contact op met de auteurs →</a>',
      betaDisclaimer: '<span class="disc-head">Bèta — een experimenteel onderzoeksinitiatief in ontwikkeling.</span>Deze diagnostische scan wordt aangeboden in een geest van open, constructief onderzoek. De bevindingen zijn samengesteld uit openbaar beschikbare bronnen en feeds, en zijn daarom slechts zo volledig en accuraat als die openbare bronnen toelaten. Veel relevante details zijn eenvoudigweg niet openbaar toegankelijk, dus de scan geeft mogelijk niet het volledige of actuele beeld van een organisatie, en afzonderlijke scores of signalen kunnen onvolledig of onjuist zijn. Niets hierin is een definitief oordeel, rangschikking of feitelijke uitspraak over een instelling, bedrijf of persoon. Wij delen deze resultaten met bescheidenheid en verwelkomen correcties en aanvullende context van harte — het soort constructieve perspectief dat een onderzoeksinitiatief verdient. Er is geen schade aan welke organisatie of persoon dan ook beoogd, en eventuele fouten of ongunstige indrukken zijn geheel onbedoeld. Door deze scan te gebruiken erkent u het experimentele karakter ervan en gaat u, als impliciete gebruiksvoorwaarden, ermee akkoord dat de auteurs geen aansprakelijkheid aanvaarden voor enige schade — direct of indirect — die eruit voortvloeit, dat de resultaten niet als gezaghebbend mogen worden beschouwd, en dat zij niet bedoeld zijn om aanleiding te geven tot enige claim of geschil. Wij nodigen u uit om met dit initiatief om te gaan in dezelfde samenwerkende, welwillende geest waarin het wordt gedeeld.',
      version: "Versie:", frameworksUsed: "Gebruikte raamwerken:", sources: "Bronnen:", scoring: "Scoring:",
      illustrativeData: "Illustratieve data", illustrative: "Illustratief",
      scannedOnMap: function (t) { return "Gescande organisaties op de kaart"; },
      selfScanTitle: function (t) { return "Zelfscan: voer de diagnose uit voor uw " + t; },
      selfScanLede: function (n) { return n + " stellingen, 0 (helemaal niet) tot 5 (volledig waar). Scores worden alleen in uw browser berekend — er wordt niets verzonden."; },
      computeScan: "Bereken mijn scan", printReport: "Rapport downloaden (printen / opslaan als PDF)",
      yourResult: "Uw scanresultaat — ", evidence: "Bewijssignalen:", evidenceTitle: "Bewijssignalen",
      openReport: "Open gedetailleerd rapport →", overall: "totaal",
      computedLocally: " · lokaal in uw browser berekend · ",
      discussResults: "Bespreek de resultaten met de auteurs",
      scanConnect: "Wilt u een begeleide scan met evidence-based scoring?",
      methodology: "Methodologie", reportNotFound: "Rapport niet gevonden", backToScan: "← Terug naar de scan",
      reportKicker: "Diagnostisch rapport · ", overallTitle: "Totaal: ", dimDetail: "Detail per dimensie",
      frameworks: "Raamwerken:", requestScan: "Vraag een begeleide scan aan",
      source: "bron",
      mapCounter: function (n, loc) { return n + " op de kaart · " + loc + (loc === 1 ? " locatie" : " locaties"); },
      orgCount: function (n) { return n + " organisaties hier"; },
      consultantCount: function (n) { return n + " consultants hier"; },
      topScore: "hoogste",
      clickBubble: "Klik op een bel op de kaart \u2014 of op een naam hieronder \u2014 om een organisatie te bekijken.",
      howTitle: "Hoe de scan werkt",
      sourcesTitle: "Geraadpleegde bronnen voor deze organisatie",
      sourcesNote: "Alle bewijssignalen zijn ontleend aan onderstaande openbare bronnen, geraadpleegd op de vermelde data. Er wordt geen niet-openbare informatie gebruikt.",
      /* --- IST-instrument v2 --- */
      kTier: {
        k1: { label: "K1 · Objectief", gloss: "Wetenschappelijke, meetbare feiten" },
        k2: { label: "K2 · Ervaringsgericht", gloss: "Impliciete, reflectieve kennis" },
        k3: { label: "K3 · Subtiel", gloss: "Intuïtief, relationeel weten" },
        k4: { label: "K4 · Identiteit", gloss: "Kennis door identiteit — de horizon" }
      },
      instrumentKicker: "Het instrument",
      instrumentTitle: "Waar de scan werkelijk naar kijkt",
      instrumentLede: function (f, p, i) { return "De scan is het eigen assessment-instrument van het boek, volledig gepubliceerd: " + f + " velden, " + p + " eigenschappen en " + i + " indicatoren. Bij elke indicator staan de beschrijving en citaten uit het boek, de onderliggende maatstaven, het soort weten waartoe hij behoort, de openbare signalen die hem zichtbaar maken, de exacte zoektermen die wij gebruiken, en de interviewvragen voor wat openbare data niet kan bereiken."; },
      searchInstrument: "Zoek in indicatoren, maatstaven, signalen…",
      onlyPublic: "Alleen indicatoren die zichtbaar zijn in openbare data",
      indicatorsWord: "indicatoren", propsWord: "eigenschappen",
      bookCore: "Kerncategorie (H 1–3)",
      metricsTitle: "Waar we naar kijken", quotesTitle: "Uit het boek", kMapTitle: "Soort weten",
      signalsTitle: "Openbare signalen", whereTitle: "Waar te zoeken", whatTitle: "Exacte zoektermen",
      interviewTitle: "Als we u konden interviewen",
      visPublic: "openbaar", visPartly: "deels openbaar", visMostly: "vooral interview",
      visLed: "interviewgestuurd", visOnly: "alleen interview",
      instrumentSource: "Instrument:",
      dimsTitle: "De zes velden die we scoren",
      formulaeTitle: "Hoe de cijfers worden berekend",
      formulae: [
        "<strong>Score per eigenschap</strong> = gemiddelde van de gescoorde indicatoren (0–5). Niet-gescoorde indicatoren tellen niet mee en worden nooit als nul gerekend.",
        "<strong>Score per veld</strong> = gemiddelde van de gescoorde eigenschappen. <strong>Totaal</strong> = gemiddelde van de zes veldscores.",
        "<strong>Dekking</strong> = gescoorde indicatoren ÷ alle indicatoren in het instrument.",
        "<strong>Zichtbaarheidsplafond</strong> = gemiddeld zichtbaarheidsgewicht van alle indicatoren — hoe veel van dit instrument een scan op openbare bronnen überhaupt kan bereiken.",
        "<strong>Bereik van de scan</strong> = dekking ÷ zichtbaarheidsplafond, afgetopt op 100%. Het zegt hoe dicht de scan bij de grens van het openbaar kenbare kwam, niet hoe juist hij is.",
        "<strong>K-score</strong> K<sub>j</sub> = gemiddelde van de gescoorde indicatoren, gewogen naar het aandeel van elke indicator in laag j.",
        "<strong>Kloof waarneembaar–subtiel</strong> Δ = gemiddelde(K1,K2) − gemiddelde(K3,K4). Positief betekent dat de organisatie het duidelijkst leesbaar is in wat meetbaar is; het betoog van het boek is dat juist het subtiele uiteinde de praktijk draagt.",
        "<strong>Spectrumbalans</strong> β = 1 − (hoogste K − laagste K) ÷ 5. Dichter bij 1 betekent dat de vier soorten weten gelijkmatig gedekt zijn.",
        "<strong>Subtiele blinde vlek</strong> = het aandeel van al het K3- + K4-gewicht in het instrument dat geen enkel openbaar signaal kon scoren."
      ],
      quickMode: "Snel · één per eigenschap", deepMode: "Diep · elke indicator",
      modeHint: "Snel geeft u de vorm; diep geeft u de agenda.",
      rateOn: "Beoordeel uw organisatie op",
      answeredLabel: "beantwoord",
      v1Badge: "v1 · zes dimensies", v2Badge: "v2 · volledig instrument",
      legacyNote: "Deze vermelding dateert van vóór het indicatorinstrument en bevat alleen zes dimensiescores. De geplande scan verdiept die bij een volgende ronde tot het volledige instrument.",
      coverageLabel: "indicatoren gescoord", coverageHint: "Hoeveel indicatoren van het instrument een openbaar signaal vonden dat sterk genoeg was om te scoren.",
      visibilityLabel: "zichtbaarheidsplafond", visibilityHint: "Hoeveel van dit instrument een scan op openbare bronnen überhaupt kan bereiken. De rest vraagt interviews.",
      confidenceLabel: "bereik van de scan", confidenceHint: "Dekking als aandeel van het zichtbaarheidsplafond. 100% betekent dat de scan alles vond wat het instrument openbaar zichtbaar acht — het zegt niets over de juistheid van de scores.",
      blindLabel: "subtiele blinde vlek", blindHint: "Het aandeel subtiel weten (K3 + K4) in het instrument dat geen openbaar signaal kon bereiken.",
      gapLabel: "kloof waarneembaar–subtiel", gapHint: "Gemiddelde(K1,K2) − gemiddelde(K3,K4). Positief betekent dat de organisatie het duidelijkst leesbaar is in wat meetbaar is.",
      balanceLabel: "spectrumbalans", balanceHint: "1 = de vier soorten weten zijn gelijkmatig gedekt; 0 = één laag domineert.",
      kProfileTitle: "Wetenprofiel (K1–K4)",
      kProfileHint: "Elke indicator hoort bij een of meer soorten weten. Dit is hoe de organisatie daarover scoort — niet hoe goed zij is, maar waar zij leesbaar is.",
      agendaTitle: "Vereenvoudigingsagenda",
      agendaHint: "De drie zwakst gescoorde eigenschappen, met de vraag waarmee u bij elk kunt beginnen.",
      agendaWeakest: "Zwakste indicator:",
      notScoredTitle: "Niet gescoord — geen openbaar signaal",
      notScoredHint: "Voor deze indicatoren is geen openbaar bewijs gevonden dat sterk genoeg was om te scoren. De meeste zijn van nature subtiel of relationeel; het instrument zegt dat vooraf in plaats van te gissen.",
      noPublicSignal: "geen openbaar signaal",
      fieldDetail: "Velddetail — eigenschappen en indicatoren",
      step1t: "Openbare signalen verzamelen", step1d: "Eén ronde per organisatie langs strategiedocumenten, jaarverslagen, toezichtdata, reviews, vacatures en pers — met de exacte zoektermen die het instrument voorschrijft. Elk signaal wordt vastgelegd met bron-URL en raadpleegdatum. Niet-openbare informatie wordt nooit gebruikt.",
      step2t: "Signalen aan indicatoren koppelen", step2d: "Elk signaal wordt gekoppeld aan de indicatoren die het werkelijk onderbouwt. Een indicator zonder signaal blijft ongescoord — hij wordt nooit op aanname ingevuld.",
      step3t: "Scoren en optellen", step3d: "Elke onderbouwde indicator krijgt 0–5 langs de beschrijving in het boek, en wordt vervolgens opgeteld naar eigenschappen, velden en een totaalscore, met daarnaast een K-profiel en een betrouwbaarheidscijfer.",
      step4t: "Publiceren, volledig herleidbaar", step4d: "Elk rapport vermeldt de indicatorscores, het bewijs met links en data, wat niet gescoord kon worden, en de methodologieversie — zodat iedere lezer elk cijfer kan controleren.",
      /* --- Over de scan --- */
      aboutNav: "Over de scan",
      aboutStatFields: "velden", aboutStatProps: "eigenschappen", aboutStatInd: "indicatoren",
      aboutStatOrgs: "organisaties op de kaart", aboutStatSources: "openbare bronnen aangehaald",
      diagInstrument: "het instrument", diagOverall: "totaalscore",
      rollupF1: "0–5 gescoord op openbaar bewijs, of weggelaten",
      rollupF2: "gemiddelde van de gescoorde indicatoren eronder",
      rollupF3: "gemiddelde van de gescoorde eigenschappen eronder",
      rollupF4: "gemiddelde van de zes veldscores",
      thField: "Veld", thChapter: "Hoofdstuk", thSource: "Herkomst", thProps: "Eigenschappen",
      thInd: "Indicatoren", thVisibility: "Zichtbaarheidsplafond",
      thTier: "Laag", thGloss: "Wat het is", thShare: "Aandeel van instrument", thReach: "Openbaar bereikbaar",
      thProperty: "Eigenschap", thIndScores: "Indicatorscores", thMean: "Gemiddelde",
      workbookWord: "Werkboek", weightWord: "gewicht", updatedWord: "laatst ververst",
      anatomyExample: "Voorbeeldindicator",
      kSplitNote: "Bij K2 → K3 houdt het waarneembare op en raakt de scan door zijn openbare bewijs heen",
      workedStep1: "het veld met de meeste gescoorde indicatoren in dit record. Elke eigenschap is het gemiddelde van de indicatoren eronder; een streepje is een indicator die geen openbaar signaal bereikte.",
      workedStep2: "De veldscore is het gemiddelde van die eigenschapscores:",
      workedStep3: "Hetzelfde gebeurt in de andere vijf velden:",
      workedStep4: "Het totaalcijfer is het gemiddelde van de zes veldscores:",
      archiveTitle: "Signaalarchief — de bronnen waaruit deze score is gelezen",
      archiveHint: "Elke bron hieronder is vastgelegd toen de scan liep en wordt bewaard in de repository onder",
      archiveShaNote: "De SHA-256 is van het gearchiveerde tekstbestand. Hij bewijst dat de vastlegging sinds de scan niet is gewijzigd — niet dat de live pagina nog hetzelfde zegt.",
      archiveNavTitle: "Waar het bewijs bewaard wordt",
      sourcesWord: "bronnen", independentWord: "onafhankelijk van de organisatie",
      thType: "Soort", thFetched: "Opgehaald", thCapture: "Vastlegging", thEvidences: "Onderbouwt",
      shaHint: "SHA-256 van de gearchiveerde tekst",
      srcOfficial: "officieel", srcAnnual: "jaarverslag", srcRegulator: "toezichthouder",
      srcPeer: "peer-reviewed", srcCase: "casestudie", srcPress: "pers",
      srcReview: "reviewplatform", srcJobAd: "vacature", srcGov: "overheid", srcOther: "overig",
      thOrganisation: "Organisatie", thCaptured: "Vastgelegd", thCountry: "Land",
      archiveEmpty: "Voor deze organisatie zijn nog geen bronnen gearchiveerd. Het record dateert van vóór het archief; de volgende geplande ronde legt ze vast.",
      catJump: "Ga naar een veld:", descTitle: "Wat het boek zegt",
      derivTriangulated: "getrianguleerd", derivSingle: "één bron",
      derivUnscored: "niet gescoord", derivNone: "geen gekoppelde bron",
      derivSingleNote: "Gescoord op basis van één bron.",
      approxTag: "benadering", approxTitle: "Benaderingen en beoordelingskeuzes",
      approxNone: "Geen gemarkeerd in dit record.",
      auditLegendTitle: "Hoe u deze verantwoording leest",
      auditTallyTitle: "Wat er is gevonden, per veld",
      auditEvidence: "Verzamelde signalen", auditNote: "Hoe deze score tot stand kwam",
      auditWhySearched: "Waarnaar is gezocht, en waarom niets voldeed",
      auditWouldNeed: "Wat er nodig is om dit te kunnen scoren",
      auditFullTitle: "Elke indicator, één voor één",
      arithTitle: "De rekenkunde, per veld",
      thSources: "Unieke bronnen", thScored: "Gescoord", thScore: "Score", thIndicator: "Indicator",
      thVisIndicator: "Openbare zichtbaarheid",
      ctaScan: "Open de scan", ctaWorkbooks: "Download de werkboeken",
      methodFull: "Volledige methodologie, uitgebreid →", methodShort: "Methodologie, in het kort",
      consultantsKicker: "Consultants wereldwijd", consultantsTitle: "Wie adviseert met dit boek",
      contactArrow: "Contact →", linkedin: "LinkedIn ↗",
      askKicker: "Vraag AI", askTitle: "Chat met de kennisbank van het boek",
      keyPanelTitle: "1 · Uw AI-provider & sleutel",
      keyPanelText: "Uw sleutel wordt <strong>alleen in deze browser</strong> opgeslagen (localStorage) en <strong>alleen naar de gekozen provider</strong> verzonden. Deze site heeft geen server en ziet uw sleutel nooit. U kunt hem altijd wissen.",
      pasteKey: "Plak uw API-sleutel", save: "Opslaan", clear: "Wissen", getKey: "Sleutel aanvragen:",
      keySaved: "Sleutel opgeslagen ✓", noKey: "Geen sleutel opgeslagen",
      chatHello: "De assistent antwoordt vanuit de raamwerken van het boek. Probeer een startprompt hieronder.",
      chatPh: "Vraag wat u wilt over het boek en de toepassing ervan…", send: "Verstuur",
      saveKeyFirst: "Sla eerst een API-sleutel op (paneel hierboven) — of gebruik de skills.md-route hieronder.",
      chatError: function (m) { return "Fout: " + m + " (controleer uw sleutel; sommige browsers/netwerken blokkeren directe API-aanroepen — de skills.md-route werkt altijd)."; },
      noKeyTitle: "Geen sleutel? Gebruik het boek met uw eigen AI",
      downloadSkills: "Download skills.md", starterPrompts: "Startprompts", copy: "Kopieer",
      dlKicker: "Downloads", dlTitle: "Alles op één plek",
      dlLede: "Posters, presentaties, werkboeken, figuren — en de skill-bestanden waarmee elke AI met het boek kan werken. Bestanden gemarkeerd PPT/PDF worden door launch.bat / deploy.bat gesynchroniseerd.",
      dlHowTo: "Zo gebruikt u de skills met uw AI",
      dlPrompts: 'Voorbeeldprompts staan op de <a href="ask-ai.html">Vraag AI-pagina</a>.',
      contactKicker: "Contact", contactTitle: "Verbind met de auteur",
      reasonsTitle: "Goede redenen om contact op te nemen",
      orderKicker: "Bestel het boek", orderTitle: "Uw exemplaar — via de uitgever",
      format: "Uitvoering", isbn: "ISBN", price: "Prijs", notes: "Opmerkingen",
      orderConnect: "Bulk- of cursusbestellingen? De auteurs adviseren graag.",
      answerInLang: " Antwoord in het Nederlands."
    }
  };
  var T = I18N[LANG] || I18N.en;

  var B = window.BOOK || {};
  var esc = function (s) { return window.RU.escapeHtml(s); };

  function chips(arr, cls) {
    return (arr || []).map(function (t) { return '<span class="' + (cls || "card-tag") + '">' + esc(t) + "</span>"; }).join("");
  }
  function connectStrip(msg) {
    return '<div class="connect-strip"><strong>' + esc(msg || T.connectDefault) +
      '</strong> <a class="btn btn-small btn-primary" href="contact.html">' + T.connectBtn + "</a></div>";
  }

  /* ---------------- HOME ---------------- */
  function renderHome(app) {
    var h = B.hero || {};
    var html =
      '<section class="hero"><div class="wrap"><div class="hero-grid"><div>' +
      '<div class="kicker">' + esc(h.kicker || "") + "</div>" +
      "<h1>" + esc(B.title) + "</h1>" +
      '<p class="sub">' + esc(B.subtitle) + "</p>" +
      '<p class="authors">' + esc(B.authorsLine) + " · " + esc(B.publisher) + " " + B.year + "</p>" +
      '<p class="lede">' + esc(h.lede || "") + "</p>" +
      '<div class="btn-row">' + (h.ctas || []).map(function (c) {
        return '<a class="btn ' + c.cls + '" href="' + c.href + '">' + esc(c.label) + "</a>";
      }).join("") + "</div></div>" +
      '<div class="cover-frame"><img src="' + B.cover + '" alt="' + esc(B.title) + '" onerror="this.parentElement.innerHTML=\'<div class=map-fallback>Cover: run launch.bat to sync assets.</div>\'">' +
      '<div class="cover-credit">' + esc(B.coverCredit) + "</div></div>" +
      "</div></div></section>";

    if (B.stats && B.stats.length) {
      html += '<section class="band dark"><div class="wrap"><div class="grid cols-4">' +
        B.stats.map(function (s) {
          var inner = '<div class="story-num">' + esc(s.num) + "</div><div>" + esc(s.label) + "</div>";
          return s.href
            ? '<a class="stat-tile" href="' + s.href + '">' + inner + "</a>"
            : '<div class="stat-tile">' + inner + "</div>";
        }).join("") + "</div></div></section>";
    }

    html += '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.keyNarratives + "</div><h2>" + T.argumentIn((B.narratives || []).length) + "</h2>";
    (B.narratives || []).forEach(function (n, i) {
      html += '<div class="story-row' + (i % 2 ? " flip" : "") + '">' +
        '<div><div class="story-num">' + esc(n.num) + "</div><h3>" + esc(n.title) + "</h3><p>" + esc(n.text) + "</p></div>" +
        '<div class="story-fig"><img src="' + n.fig + '" alt="' + esc(n.figCaption || n.title) + '" loading="lazy">' +
        (n.figCaption ? '<figcaption style="font-size:.82rem;color:var(--muted);margin-top:8px;font-style:italic">' + esc(n.figCaption) + "</figcaption>" : "") +
        "</div></div>";
    });
    html += connectStrip() + "</div></section>";
    app.innerHTML = html;
  }

  /* ---------------- CHAPTERS ---------------- */
  function renderChapters(app) {
    var html = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.chapterByChapter + "</div><h2>" + esc(B.title) + T.theChapters + "</h2>" +
      '<p class="lede">' + esc(B.chapterLinkNote || "") + "</p>";
    (B.parts || []).forEach(function (p) {
      html += '<div class="part-head"><div class="roman">' + esc(p.roman) + "</div><h2>" + esc(p.title) + "</h2></div>";
      p.chapters.forEach(function (c) {
        html += '<div class="chapter-card"><div class="ch-grid"><div class="ch-body">' +
          '<div class="ch-num">' + T.chapterWord + " " + c.n + "</div><h3>" + esc(c.title) + "</h3>" +
          "<p>" + esc(c.summary) + "</p>" +
          '<div class="ch-frameworks">' + chips(c.frameworks) + "</div>" +
          '<div class="ch-links">' +
          (c.url ? '<a class="btn btn-small btn-outline" href="' + c.url + '" target="_blank" rel="noopener">' + T.officialChapter + "</a> " : "") +
          '<a class="btn btn-small btn-outline" href="' + (B.productUrl || "order.html") + '" target="_blank" rel="noopener">' + T.bookPage + "</a> " +
          '<a class="btn btn-small btn-outline" href="contact.html">' + T.discussAuthors + "</a>" +
          "</div></div>" +
          (c.fig ? '<div class="ch-fig"><img src="' + c.fig + '" alt="Ch ' + c.n + '" loading="lazy"></div>' : "") +
          "</div></div>";
      });
    });
    html += "</div></section>";
    app.innerHTML = html;
  }

  /* ---------------- CONCEPTS ---------------- */
  function renderConcepts(app) {
    var data = window.CONCEPTS || [];
    var types = [];
    data.forEach(function (c) { if (types.indexOf(c.type) < 0) types.push(c.type); });
    types.sort();
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.conceptVocab + "</div><h2>" + T.conceptsTitle + "</h2>" +
      '<p class="lede">' + T.conceptsLede(data.length) + "</p>" +
      '<div class="toolbar"><input id="q" type="search" placeholder="' + T.searchPh + '">' +
      '<div class="tag-row"><button class="tag active" data-t="">' + T.all + "</button>" +
      types.map(function (t) { return '<button class="tag" data-t="' + esc(t) + '">' + esc(t) + "</button>"; }).join("") +
      '</div><span class="count-note" id="count"></span></div>' +
      '<div class="grid cols-2" id="cards"></div></div></section>';

    var active = "", q = "";
    function draw() {
      var out = data.filter(function (c) {
        if (active && c.type !== active) return false;
        if (q && (c.term + " " + c.def + " " + c.ch).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      document.getElementById("cards").innerHTML = out.map(function (c) {
        return '<div class="card"><div><span class="chip chip-navy">' + esc(c.type) + '</span><span class="card-tag">' + esc(c.ch) + "</span></div>" +
          "<h3>" + esc(c.term) + "</h3><p class='card-tagline'>" + esc(c.def) + "</p></div>";
      }).join("") || '<p class="empty-note">' + T.noMatch + "</p>";
      document.getElementById("count").textContent = out.length + " " + T.of + " " + data.length;
    }
    app.addEventListener("click", function (e) {
      var b = e.target.closest("button.tag"); if (!b) return;
      app.querySelectorAll("button.tag").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active"); active = b.getAttribute("data-t"); draw();
    });
    document.getElementById("q").addEventListener("input", function (e) { q = e.target.value.toLowerCase(); draw(); });
    draw();
  }

  /* ---------------- TEACHING ---------------- */
  function renderTeaching(app) {
    var Tg = B.teaching || {};
    function build(unlocked, justUnlocked) {
      return '<section class="band"><div class="wrap">' +
        '<div class="section-kicker">' + T.teachingKicker + "</div><h2>" + T.teachingTitle + '</h2><p class="lede">' + esc(Tg.intro || "") + "</p>" +
        (justUnlocked ? '<p class="kit-ok">' + T.kitUnlocked + "</p>" : "") +
        "<h3>" + T.decksTitle + "</h3><div class='grid cols-3'>" +
        (Tg.decks || []).map(function (d) {
          return '<div class="card"><span class="chip chip-gold">' + esc(d.len) + "</span><h3>" + esc(d.title) + "</h3>" +
            '<p class="card-tagline">' + esc(d.desc) + "</p>" + gatedDownloadBtn(d.file, T.downloadDeck, unlocked) + "</div>";
        }).join("") + "</div><hr class='sep'>" +
        "<h3>" + T.exercisesTitle + "</h3><p class='lede'>" + T.exercisesLede + "</p><div class='grid cols-2'>" +
        (Tg.exercises || []).map(function (x, i) {
          return '<div class="card"><h3><span class="num-badge">' + (i + 1) + "</span>" + esc(x.title) + '</h3><p class="card-tagline">' + esc(x.text) + "</p></div>";
        }).join("") + "</div><hr class='sep'>" +
        "<h3>" + T.workbooksTitle + "</h3><div class='grid cols-2'>" +
        (Tg.workbooks || []).map(function (w) {
          return '<div class="card"><h3>' + esc(w.title) + '</h3><p class="card-tagline">' + esc(w.desc) + "</p>" + gatedDownloadBtn(w.file, T.download, unlocked) + "</div>";
        }).join("") + "</div>" +
        (unlocked ? "" : kitLockHtml(T.teachLockLede)) +
        connectStrip(T.teachingConnect) +
        "</div></section>";
    }
    app.innerHTML = build(kitUnlocked(), false);
    wireUnlockForm(app, function () { app.innerHTML = build(true, true); });
  }

  /* ---------------- CONSULTING ---------------- */
  function renderConsulting(app) {
    var C = B.consulting || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.consultingKicker + "</div><h2>" + T.consultingTitle + '</h2><p class="lede">' + esc(C.intro || "") + "</p>" +
      "<div class='grid cols-2'>" +
      (C.offerings || []).map(function (o) {
        return '<div class="card"><span class="chip chip-rust">' + esc(o.format) + "</span><h3>" + esc(o.title) + "</h3>" +
          '<p class="card-tagline">' + esc(o.desc) + '</p><p style="font-size:.85rem"><strong>' + T.outcomes + "</strong> " + esc(o.outcomes) + "</p></div>";
      }).join("") + "</div><hr class='sep'><h3>" + T.caseVignettes + "</h3><div class='grid cols-2'>" +
      (C.cases || []).map(function (c) {
        return '<div class="card"><h3>' + esc(c.title) + '</h3><p class="card-tagline">' + esc(c.text) + "</p></div>";
      }).join("") + "</div><hr class='sep'><h3>" + T.consultantKit + "</h3>" +
      '<div id="kit-zone"></div>' +
      '<div class="notice">' + T.consultingNotice + "</div>" +
      "</div></section>";
    mountKit(C.kit || []);
  }

  /* ---- consultant/practitioner kit: titles + descriptions ALWAYS visible; DOWNLOAD gated by code ---- */
  function kitUnlocked() {
    try { return localStorage.getItem("kit_unlocked") === "1"; } catch (e) { return false; }
  }
  function kitCardsHtml(kit, unlocked) {
    return '<div class="grid cols-3">' + (kit || []).map(function (k) {
      var action = unlocked
        ? '<a class="btn btn-small btn-outline" style="margin-top:auto" href="' + k.file + '" download>' + T.getIt + "</a>"
        : '<span class="btn btn-small btn-locked" style="margin-top:auto" aria-disabled="true">' + T.kitLocked + "</span>";
      return '<div class="card"><h3>' + esc(k.title) + '</h3><p class="card-tagline">' + esc(k.desc) + "</p>" + action + "</div>";
    }).join("") + "</div>";
  }
  function kitLockHtml(lede) {
    var noCrypto = !window.ACCESS;
    return '<div class="kit-lock"><div class="kit-lock-icon" aria-hidden="true">&#128274;</div>' +
      '<p class="kit-lock-lede">' + (lede || T.kitLockLede) + "</p>" +
      (noCrypto
        ? '<p class="kit-lock-msg kit-lock-err">' + T.kitNoCrypto + "</p>"
        : '<form id="kit-form" class="kit-lock-form" autocomplete="off">' +
          '<input id="kit-code" type="text" maxlength="6" spellcheck="false" autocapitalize="characters" placeholder="' + T.kitCodePlaceholder + '" aria-label="' + T.kitCodePlaceholder + '">' +
          '<button type="submit" class="btn btn-gold">' + T.kitUnlockBtn + "</button>" +
          '</form><p class="kit-lock-msg" id="kit-msg" role="status"></p>') +
      '<p class="kit-lock-req"><a href="contact.html">' + T.kitRequest + "</a></p>" +
      "</div>";
  }
  function kitZoneHtml(kit, unlocked, justUnlocked) {
    return (justUnlocked ? '<p class="kit-ok">' + T.kitUnlocked + "</p>" : "") +
      kitCardsHtml(kit, unlocked) +
      (unlocked ? "" : kitLockHtml(T.kitLockLede));
  }
  function gatedDownloadBtn(file, label, unlocked) {
    return unlocked
      ? '<a class="btn btn-small btn-primary" style="margin-top:auto" href="' + file + '" download>' + label + "</a>"
      : '<span class="btn btn-small btn-locked" style="margin-top:auto" aria-disabled="true">' + T.kitLocked + "</span>";
  }
  function wireUnlockForm(scope, onSuccess) {
    var form = scope.querySelector("#kit-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = scope.querySelector("#kit-code"), msg = scope.querySelector("#kit-msg");
      var code = (inp && inp.value || "").trim().toUpperCase();
      if (!code) return;
      if (msg) { msg.className = "kit-lock-msg"; msg.textContent = "…"; }
      verifyKitCode(code).then(function (ok) {
        if (ok) { try { localStorage.setItem("kit_unlocked", "1"); } catch (e2) {} onSuccess(); }
        else if (msg) { msg.className = "kit-lock-msg kit-lock-err"; msg.textContent = T.kitBadCode; }
      });
    });
  }
  function mountKit(kit) {
    var zone = document.getElementById("kit-zone");
    if (!zone) return;
    zone.innerHTML = kitZoneHtml(kit, kitUnlocked(), false);
    wireKitForm(zone, kit);
  }
  function wireKitForm(zone, kit) {
    var form = zone.querySelector("#kit-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var inp = zone.querySelector("#kit-code"), msg = zone.querySelector("#kit-msg");
      var code = (inp && inp.value || "").trim().toUpperCase();
      if (!code) return;
      if (msg) { msg.className = "kit-lock-msg"; msg.textContent = "…"; }
      verifyKitCode(code).then(function (ok) {
        if (ok) {
          try { localStorage.setItem("kit_unlocked", "1"); } catch (e2) {}
          zone.innerHTML = kitZoneHtml(kit, true, true);
        } else if (msg) {
          msg.className = "kit-lock-msg kit-lock-err";
          msg.textContent = T.kitBadCode;
        }
      });
    });
  }
  function utf8Bytes(s) {
    if (typeof TextEncoder !== "undefined") return new TextEncoder().encode(s);
    var u = unescape(encodeURIComponent(s)), out = new Uint8Array(u.length);
    for (var i = 0; i < u.length; i++) out[i] = u.charCodeAt(i);
    return out;
  }
  function sha256Bytes(input) {
    var K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    var bitLen = input.length * 8, total = ((input.length + 9 + 63) >> 6) << 6;
    var data = new Uint8Array(total); data.set(input); data[input.length] = 0x80;
    var view = new DataView(data.buffer); view.setUint32(total - 4, bitLen >>> 0, false);
    view.setUint32(total - 8, Math.floor(bitLen / 0x100000000), false);
    var h = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var w = new Uint32Array(64), rotr = function (x, n) { return (x >>> n) | (x << (32 - n)); };
    for (var off = 0; off < total; off += 64) {
      var j;
      for (j = 0; j < 16; j++) w[j] = view.getUint32(off + j * 4, false);
      for (j = 16; j < 64; j++) {
        var s0 = rotr(w[j-15],7) ^ rotr(w[j-15],18) ^ (w[j-15] >>> 3);
        var s1 = rotr(w[j-2],17) ^ rotr(w[j-2],19) ^ (w[j-2] >>> 10);
        w[j] = (w[j-16] + s0 + w[j-7] + s1) >>> 0;
      }
      var a=h[0],b=h[1],c=h[2],d=h[3],e=h[4],f=h[5],g=h[6],hh=h[7];
      for (j = 0; j < 64; j++) {
        var S1=rotr(e,6)^rotr(e,11)^rotr(e,25), ch=(e&f)^((~e)&g);
        var t1=(hh+S1+ch+K[j]+w[j])>>>0, S0=rotr(a,2)^rotr(a,13)^rotr(a,22);
        var maj=(a&b)^(a&c)^(b&c), t2=(S0+maj)>>>0;
        hh=g; g=f; f=e; e=(d+t1)>>>0; d=c; c=b; b=a; a=(t1+t2)>>>0;
      }
      h[0]=(h[0]+a)>>>0; h[1]=(h[1]+b)>>>0; h[2]=(h[2]+c)>>>0; h[3]=(h[3]+d)>>>0;
      h[4]=(h[4]+e)>>>0; h[5]=(h[5]+f)>>>0; h[6]=(h[6]+g)>>>0; h[7]=(h[7]+hh)>>>0;
    }
    var out = new Uint8Array(32), outView = new DataView(out.buffer);
    for (var n = 0; n < 8; n++) outView.setUint32(n * 4, h[n], false);
    return out;
  }
  function hmacSha256(key, message) {
    if (key.length > 64) key = sha256Bytes(key);
    var inner = new Uint8Array(64 + message.length), outer = new Uint8Array(96);
    for (var i = 0; i < 64; i++) { var k = key[i] || 0; inner[i] = k ^ 0x36; outer[i] = k ^ 0x5c; }
    inner.set(message, 64); outer.set(sha256Bytes(inner), 64);
    return sha256Bytes(outer);
  }
  function pbkdf2Sha256Fallback(password, salt, iterations) {
    var block = new Uint8Array(salt.length + 4); block.set(salt); block[block.length - 1] = 1;
    var u = hmacSha256(password, block), result = new Uint8Array(u);
    return new Promise(function (resolve) {
      var i = 1;
      function batch() {
        var end = Math.min(i + 1000, iterations);
        for (; i < end; i++) {
          u = hmacSha256(password, u);
          for (var j = 0; j < 32; j++) result[j] ^= u[j];
        }
        if (i < iterations) setTimeout(batch, 0); else resolve(result);
      }
      batch();
    });
  }
  function bytesToBase64(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }
  function verifyKitCode(code) {
    var A = window.ACCESS;
    if (!A) return Promise.resolve(false);
    if (!(window.crypto && window.crypto.subtle)) {
      return pbkdf2Sha256Fallback(utf8Bytes(code), utf8Bytes(A.salt), A.iters)
        .then(function (bytes) { return (A.hashes || []).indexOf(bytesToBase64(bytes)) !== -1; })
        .catch(function () { return false; });
    }
    var enc = new TextEncoder();
    return window.crypto.subtle.importKey("raw", enc.encode(code), { name: "PBKDF2" }, false, ["deriveBits"])
      .then(function (keyMat) {
        return window.crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(A.salt), iterations: A.iters, hash: "SHA-256" }, keyMat, 256);
      })
      .then(function (bits) {
        return (A.hashes || []).indexOf(bytesToBase64(new Uint8Array(bits))) !== -1;
      })
      .catch(function () { return false; });
  }

  /* ---------------- SCAN ---------------- */
  function dimBars(scores, dims) {
    return dims.map(function (d) {
      var v = scores[d.key] != null ? scores[d.key] : 0;
      return '<div class="dim-bar-row"><div title="' + esc(d.desc) + '">' + esc(d.label) + "</div>" +
        '<div class="dim-bar-track"><div class="dim-bar-fill" style="width:' + (v / 5 * 100) + '%"></div></div>' +
        "<div><strong>" + v.toFixed(1) + "</strong></div></div>";
    }).join("");
  }

  /* ================= IST INSTRUMENT — model, maths, shared UI =================
     The instrument (window.IST_INSTRUMENT) is the single source of truth for the
     scan: 6 fields -> 19 properties -> 52 indicators. Organisation records in
     SCAN_INDEX carry either
       v2:  ind: { "<indicator-id>": 0-5, ... }   (indicator-level, the new pipeline)
       v1:  scores: { primary, attune, craft, freedom, ict, purpose }  (legacy)
     All roll-ups, the K-profile, coverage/visibility/confidence and the
     simplification agenda are computed here, in the browser, from those numbers. */

  var INST = window.IST_INSTRUMENT || { fields: [], version: "" };
  var INST_NL = (LANG === "nl" && window.IST_NL) ? window.IST_NL : null;

  function tField(f) {
    var n = INST_NL && INST_NL.fields ? INST_NL.fields[f.key] : null;
    return { key: f.key, ch: f.ch, source: f.source, quotes: f.quotes || [],
             label: n ? n.label : f.label, desc: n ? n.desc : f.desc,
             note: n && n.note ? n.note : (f.note || "") };
  }
  function tProp(p) {
    var n = INST_NL && INST_NL.props ? INST_NL.props[p.id] : null;
    return { id: p.id, tag: p.tag, indicators: p.indicators, label: n || p.label };
  }
  function tInd(i) {
    var n = INST_NL && INST_NL.ind ? INST_NL.ind[i.id] : null;
    if (!n) return i;
    return { id: i.id, k: i.k, kNote: i.kNote, vis: i.vis, visLabel: i.visLabel,
             quotes: i.quotes, what: i.what,
             short: n.short, label: n.label, desc: n.desc, metrics: n.metrics,
             signals: n.signals, where: n.where, interview: n.interview };
  }
  function instFields() { return (INST.fields || []).map(tField); }
  function fieldRaw(key) { return (INST.fields || []).filter(function (f) { return f.key === key; })[0]; }
  function propsOf(key) { var f = fieldRaw(key); return f ? f.properties.map(tProp) : []; }
  function allProps() {
    var out = []; (INST.fields || []).forEach(function (f) { f.properties.forEach(function (p) { out.push(tProp(p)); }); }); return out;
  }
  function allInds() {
    var out = []; (INST.fields || []).forEach(function (f) { f.properties.forEach(function (p) { p.indicators.forEach(function (i) { out.push(tInd(i)); }); }); }); return out;
  }
  function propOfInd(id) { var r = null; (INST.fields || []).forEach(function (f) { f.properties.forEach(function (p) { p.indicators.forEach(function (i) { if (i.id === id) r = p; }); }); }); return r; }
  function fieldOfProp(pid) { var r = null; (INST.fields || []).forEach(function (f) { f.properties.forEach(function (p) { if (p.id === pid) r = f; }); }); return r; }

  function isV2(o) { return !!(o && o.ind && Object.keys(o.ind).length); }
  function mean(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; }

  /* Core roll-up. scoresById: { indicatorId: 0-5 }.  Returns the full analysis. */
  function analyse(scoresById) {
    var res = { ind: scoresById || {}, prop: {}, field: {}, overall: null,
                scored: 0, total: 0, coverage: 0, visibility: 0, confidence: 0,
                k: { k1: null, k2: null, k3: null, k4: null }, gap: null, balance: null,
                blind: null, missing: [] };
    var kNum = { k1: 0, k2: 0, k3: 0, k4: 0 }, kDen = { k1: 0, k2: 0, k3: 0, k4: 0 };
    var subtleAll = 0, subtleScored = 0, visSum = 0;
    var fieldVals = {};
    (INST.fields || []).forEach(function (f) {
      var pv = [];
      f.properties.forEach(function (p) {
        var iv = [];
        p.indicators.forEach(function (i) {
          res.total++;
          visSum += i.vis;
          subtleAll += (i.k.k3 + i.k.k4);
          var s = res.ind[i.id];
          if (s == null || isNaN(s)) { res.missing.push(i.id); return; }
          res.scored++;
          iv.push(s);
          subtleScored += (i.k.k3 + i.k.k4);
          ["k1", "k2", "k3", "k4"].forEach(function (kk) {
            if (i.k[kk] > 0) { kNum[kk] += i.k[kk] * s; kDen[kk] += i.k[kk]; }
          });
        });
        var pm = mean(iv);
        res.prop[p.id] = pm;
        if (pm != null) pv.push(pm);
      });
      var fm = mean(pv);
      res.field[f.key] = fm;
      if (fm != null) fieldVals[f.key] = fm;
    });
    var fvals = Object.keys(fieldVals).map(function (k) { return fieldVals[k]; });
    res.overall = mean(fvals);
    res.coverage = res.total ? res.scored / res.total : 0;
    res.visibility = res.total ? visSum / res.total : 0;
    /* confidence: how far the scan got, relative to how far public data can go */
    res.confidence = res.visibility > 0 ? Math.min(1, res.coverage / res.visibility) : 0;
    ["k1", "k2", "k3", "k4"].forEach(function (kk) { res.k[kk] = kDen[kk] > 0 ? kNum[kk] / kDen[kk] : null; });
    var perceivable = [res.k.k1, res.k.k2].filter(function (x) { return x != null; });
    var subtle = [res.k.k3, res.k.k4].filter(function (x) { return x != null; });
    if (perceivable.length && subtle.length) res.gap = mean(perceivable) - mean(subtle);
    var kv = ["k1", "k2", "k3", "k4"].map(function (kk) { return res.k[kk]; }).filter(function (x) { return x != null; });
    if (kv.length > 1) res.balance = 1 - (Math.max.apply(null, kv) - Math.min.apply(null, kv)) / 5;
    res.blind = subtleAll > 0 ? 1 - (subtleScored / subtleAll) : null;
    return res;
  }

  /* Legacy v1 record -> the same shape, field scores only. */
  function analyseLegacy(o) {
    var res = { legacy: true, ind: {}, prop: {}, field: {}, overall: null, scored: 0,
                total: 0, coverage: null, visibility: null, confidence: null,
                k: { k1: null, k2: null, k3: null, k4: null }, gap: null, balance: null, blind: null, missing: [] };
    var vals = [];
    (INST.fields || []).forEach(function (f) {
      var v = o.scores ? o.scores[f.key] : null;
      res.field[f.key] = (v == null ? null : v);
      if (v != null) vals.push(v);
    });
    res.overall = mean(vals);
    return res;
  }
  function analyseOrg(o) { return isV2(o) ? analyse(o.ind) : analyseLegacy(o); }

  /* three weakest scored properties, with the weakest indicator inside each */
  function agenda(res, n) {
    var rows = [];
    allProps().forEach(function (p) {
      var v = res.prop[p.id];
      if (v == null) return;
      var worst = null;
      p.indicators.forEach(function (i) {
        var s = res.ind[i.id];
        if (s == null) return;
        if (!worst || s < worst.s) worst = { i: tInd(i), s: s };
      });
      var f = fieldOfProp(p.id);
      rows.push({ prop: p, field: f ? tField(f) : null, score: v, worst: worst });
    });
    rows.sort(function (a, b) { return a.score - b.score; });
    return rows.slice(0, n || 3);
  }

  function pct(x) { return Math.round((x || 0) * 100) + "%"; }
  function num(x, d) { return x == null ? "—" : Number(x).toFixed(d == null ? 1 : d); }
  function clip(s, n) {
    s = String(s || "");
    if (s.length <= n) return s;
    var cut = s.slice(0, n), sp = cut.lastIndexOf(" ");
    return (sp > n * 0.6 ? cut.slice(0, sp) : cut).replace(/[ ,;:.]+$/, "") + "…";
  }

  function kBadges(k) {
    return ["k1", "k2", "k3", "k4"].filter(function (kk) { return k[kk] > 0; }).map(function (kk) {
      return '<span class="badge-k badge-' + kk + '" title="' + esc(T.kTier[kk].label + " — " + T.kTier[kk].gloss) + '">' +
        kk.toUpperCase() + (k[kk] < 1 ? " · " + Math.round(k[kk] * 100) + "%" : "") + "</span>";
    }).join("");
  }
  function visBadge(i) {
    var map = { "public": "visPublic", "partly-public": "visPartly", "mostly-interview": "visMostly",
                "interview-led": "visLed", "interview-only": "visOnly" };
    var cls = i.visLabel === "public" ? "vis-hi" : (i.vis >= 0.5 ? "vis-mid" : "vis-lo");
    return '<span class="badge-vis ' + cls + '">' + esc(T[map[i.visLabel] || "visPartly"]) + "</span>";
  }

  /* bars for an arbitrary list of {label, desc, value} */
  function barRows(rows) {
    return rows.map(function (r) {
      var v = r.value;
      var w = v == null ? 0 : (v / 5 * 100);
      return '<div class="dim-bar-row"><div title="' + esc(r.desc || "") + '">' + esc(r.label) + "</div>" +
        '<div class="dim-bar-track"><div class="dim-bar-fill' + (v == null ? " bar-empty" : "") + '" style="width:' + w + '%"></div></div>' +
        "<div><strong>" + (v == null ? "—" : v.toFixed(1)) + "</strong></div></div>";
    }).join("");
  }
  function fieldBars(res) {
    return barRows(instFields().map(function (f) {
      return { label: f.label, desc: f.desc, value: res.field[f.key] };
    }));
  }
  function kStrip(res) {
    return '<div class="k-strip">' + ["k1", "k2", "k3", "k4"].map(function (kk) {
      var v = res.k[kk];
      return '<div class="k-cell k-' + kk + '"><div class="k-cell-num">' + num(v) + "</div>" +
        '<div class="k-cell-lbl">' + esc(T.kTier[kk].label) + "</div>" +
        '<div class="k-cell-gloss">' + esc(T.kTier[kk].gloss) + "</div></div>";
    }).join("") + "</div>";
  }
  function miniStats(items) {
    return '<div class="ist-mini">' + items.map(function (s) {
      return '<div class="ist-mini-cell"' + (s.hint ? ' title="' + esc(s.hint) + '"' : "") + '><div class="ist-mini-num">' + s.value + "</div><div class=\"ist-mini-lbl\">" + esc(s.label) + "</div></div>";
    }).join("") + "</div>";
  }

  /* ---------------- SIGNAL ARCHIVE (shared by report + about) ----------------
     window.SOURCE_ARCHIVE is generated from signal-archive/<country>/<org>/manifest.json
     by tools/book-to-website/scripts/archive-signal.js. Metadata only — the captured
     text stays in the repository and is never published. */
  var ARCHIVE = window.SOURCE_ARCHIVE || {};

  function archiveFor(orgId) { return ARCHIVE[orgId] || null; }

  function srcTypeLabel(t) {
    var map = { "official": T.srcOfficial, "annual-report": T.srcAnnual, "regulator": T.srcRegulator,
                "peer-reviewed": T.srcPeer, "case-study": T.srcCase, "press": T.srcPress,
                "review-platform": T.srcReview, "job-ad": T.srcJobAd, "government": T.srcGov, "other": T.srcOther };
    return map[t] || t;
  }
  function srcTypeCls(t) {
    return (t === "peer-reviewed" || t === "case-study" || t === "regulator" || t === "government") ? "src-indep"
         : (t === "official" || t === "annual-report") ? "src-self" : "src-other";
  }
  function kb(n) { return (n / 1024).toFixed(1) + " KB"; }

  /* the full archive table for one organisation */
  function archiveTable(a) {
    var indep = a.sources.filter(function (s) { return srcTypeCls(s.type) === "src-indep"; }).length;
    return '<div class="card archive-card"><div class="archive-head"><h3>' + T.archiveTitle + "</h3>" +
      '<span class="chip chip-gold">' + a.sources.length + " " + T.sourcesWord + "</span>" +
      '<span class="chip">' + indep + " " + T.independentWord + "</span>" +
      '<span class="chip">' + kb(a.sources.reduce(function (x, s) { return x + s.bytes; }, 0)) + "</span></div>" +
      "<p class='ist-sub'>" + T.archiveHint + " <code>" + esc(a.dir) + "/</code></p>" +
      "<table class='about-table archive-table'><thead><tr>" +
      "<th>#</th><th>" + T.thSource + "</th><th>" + T.thType + "</th><th>" + T.thFetched + "</th>" +
      "<th>" + T.thCapture + "</th><th>" + T.thEvidences + "</th></tr></thead><tbody>" +
      a.sources.map(function (s) {
        return "<tr><td>" + s.n + "</td>" +
          '<td><a href="' + s.url + '" target="_blank" rel="noopener">' + esc(s.title) + "</a>" +
          "<div class='ist-sub'>" + esc(s.publisher || "") + (s.lang ? " · " + esc(s.lang.toUpperCase()) : "") + "</div>" +
          (s.quote ? '<blockquote class="ist-quote archive-quote">' + esc(s.quote) + "</blockquote>" : "") + "</td>" +
          '<td><span class="src-type ' + srcTypeCls(s.type) + '">' + esc(srcTypeLabel(s.type)) + "</span></td>" +
          "<td>" + esc(s.date) + "</td>" +
          "<td class='ist-sub'><code>" + esc(s.file.replace(/^sources\//, "")) + "</code><br>" + kb(s.bytes) +
          "<br><span class='ist-mono' title='" + esc(T.shaHint) + "'>sha256 " + esc(s.sha256.slice(0, 16)) + "…</span></td>" +
          "<td class='ist-sub'>" + (s.for && s.for.length
            ? s.for.map(function (f) { return "<code>" + esc(f) + "</code>"; }).join(" ")
            : "—") + "</td></tr>";
      }).join("") + "</tbody></table>" +
      "<p class='ist-sub'>" + T.archiveShaNote + "</p></div>";
  }

  function evidenceFor(o, indId) {
    return (o.evidence || []).filter(function (e) { return e.for && e.for.indexOf(indId) >= 0; });
  }

  function renderScan(app) {
    var S = B.scan || {}, orgs = window.SCAN_INDEX || [], FIELDS = instFields();
    var cache = {};
    function res(o) { if (!cache[o.id]) cache[o.id] = analyseOrg(o); return cache[o.id]; }
    function avgOf(o) { var r = res(o); return r.overall == null ? 0 : r.overall; }

    /* ---------- instrument explorer ---------- */
    function indHtml(i) {
      i = tInd(i);
      return '<details class="ist-ind" data-ind="' + esc(i.id) + '">' +
        '<summary><span class="ist-ind-name">' + esc(i.label) + "</span>" + kBadges(i.k) + visBadge(i) + "</summary>" +
        '<div class="ist-ind-body">' +
        "<p>" + esc(i.desc) + "</p>" +
        "<p class=\"ist-h\">" + T.metricsTitle + "</p><ul class='metric-list'>" + i.metrics.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>" +
        (i.quotes && i.quotes.length ? "<p class=\"ist-h\">" + T.quotesTitle + "</p><blockquote class='ist-quote'>" + i.quotes.map(esc).join("</blockquote><blockquote class='ist-quote'>") + "</blockquote>" : "") +
        "<p class=\"ist-h\">" + T.kMapTitle + "</p><p class='ist-sub'>" + esc(i.kNote) + "</p>" +
        "<p class=\"ist-h\">" + T.signalsTitle + "</p><p class='ist-sub'>" + esc(i.signals) + "</p>" +
        (i.where ? "<p class=\"ist-h\">" + T.whereTitle + "</p><p class='ist-sub'>" + esc(i.where) + "</p>" : "") +
        (i.what ? "<p class=\"ist-h\">" + T.whatTitle + "</p><p class='ist-sub ist-mono'>" + esc(i.what) + "</p>" : "") +
        (i.interview && i.interview.length ? "<p class=\"ist-h\">" + T.interviewTitle + "</p><ul class='metric-list'>" + i.interview.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>" : "") +
        "</div></details>";
    }
    function instrumentHtml(q, only, fkey) {
      q = (q || "").toLowerCase();
      var shown = 0;
      var html = (INST.fields || []).map(function (f) {
        if (fkey && fkey !== f.key) return "";
        var tf = tField(f);
        var props = f.properties.map(function (p) {
          var tp = tProp(p);
          var inds = p.indicators.filter(function (i) {
            var ti = tInd(i);
            if (only && ti.vis < 0.5) return false;
            if (!q) return true;
            return (ti.label + " " + ti.desc + " " + ti.metrics.join(" ") + " " + ti.signals + " " + (i.what || "")).toLowerCase().indexOf(q) >= 0;
          });
          if (!inds.length) return "";
          shown += inds.length;
          return '<div class="ist-prop"><div class="ist-prop-head">' + esc(tp.label) +
            (tp.tag ? ' <span class="chip chip-gold">' + esc(tp.tag) + "</span>" : "") +
            ' <span class="ist-count">' + inds.length + " " + T.indicatorsWord + "</span></div>" +
            inds.map(indHtml).join("") + "</div>";
        }).join("");
        if (!props) return "";
        return '<div class="card ist-field"><div class="ist-field-head"><h3>' + esc(tf.label) + "</h3>" +
          '<span class="chip">' + esc(tf.ch) + "</span>" +
          (tf.source === "book-core" ? '<span class="chip">' + T.bookCore + "</span>" : "") + "</div>" +
          '<p class="card-tagline">' + esc(tf.desc) + "</p>" +
          (tf.note ? '<p class="ist-note">' + esc(tf.note) + "</p>" : "") +
          props + "</div>";
      }).join("");
      return { html: html || '<p class="empty-note">' + T.noMatch + "</p>", shown: shown };
    }

    /* ---------- self-scan form ---------- */
    var mode = "quick";
    function selfItems() {
      if (mode === "deep") {
        return allInds().map(function (i) {
          var p = propOfInd(i.id), f = fieldOfProp(p.id);
          return { key: i.id, kind: "ind", group: tField(f).label + " · " + tProp(p).label,
                   title: i.label, bullets: i.metrics };
        });
      }
      return allProps().map(function (p) {
        var f = fieldOfProp(p.id);
        return { key: p.id, kind: "prop", group: tField(f).label,
                 title: p.label, bullets: p.indicators.map(function (i) { return tInd(i).short; }) };
      });
    }
    function selfFormHtml() {
      var items = selfItems();
      return '<div class="mode-toggle no-print">' +
        '<button type="button" class="btn btn-small ' + (mode === "quick" ? "btn-gold" : "btn-outline") + '" data-mode="quick">' + T.quickMode + "</button>" +
        '<button type="button" class="btn btn-small ' + (mode === "deep" ? "btn-gold" : "btn-outline") + '" data-mode="deep">' + T.deepMode + "</button>" +
        '<span class="ist-sub">' + esc(T.modeHint) + "</span></div>" +
        "<p class='lede'>" + T.selfScanLede(items.length) + "</p>" +
        '<form id="quiz">' + items.map(function (it, n) {
          return '<div class="quiz-q"><div class="q-dim">' + esc(it.group) + "</div>" +
            "<p><strong>" + (n + 1) + ".</strong> " + T.rateOn + " <strong>" + esc(it.title) + "</strong></p>" +
            "<ul class='metric-list'>" + it.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>" +
            '<div class="quiz-scale">' + [0, 1, 2, 3, 4, 5].map(function (v) {
              return '<label><input type="radio" name="' + esc(it.key) + '" value="' + v + '">' + v + "</label>";
            }).join("") + "</div></div>";
        }).join("") +
        '<div class="btn-row"><button type="submit" class="btn btn-gold">' + T.computeScan + "</button></div></form>" +
        '<div id="quiz-result"></div>';
    }

    /* ---------- page ---------- */
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.scanKicker + "</div><h2>" + esc(S.title) + ' <sup class="beta-badge">' + T.betaTag + '</sup></h2><p class="lede">' + esc(S.intro) + "</p>" +
      '<p class="no-print"><a class="btn btn-small btn-outline" href="about-scan.html">' + T.methodFull + "</a></p>" +
      '<div class="scan-disclaimer">' + T.betaDisclaimer + "</div>" +
      '<div class="scan-disclaimer scan-request">' + T.scanRequest + "</div>" +
      /* ---- 1. MAP FIRST ---- */
      '<div class="scan-grid">' +
      '<div class="scan-map-col"><div id="map" class="leaflet-map scan-map"></div><div id="map-fb" class="map-fallback" style="display:none"></div>' +
      '<div class="map-counter" id="map-counter" style="font-size:.78rem;color:var(--muted);margin:6px 0 0;text-align:center"></div>' +
      '<div class="org-chips" id="org-chips"></div></div>' +
      '<aside class="scan-side" id="org-detail"><p class="empty-note">' + T.clickBubble + "</p></aside>" +
      "</div>" +
      /* ---- 2. THE INSTRUMENT ---- */
      "<hr class='sep'><div class='section-kicker'>" + T.instrumentKicker + "</div><h2>" + T.instrumentTitle + "</h2>" +
      "<p class='lede'>" + T.instrumentLede(INST.fields.length, allProps().length, allInds().length) + "</p>" +
      (INST_NL ? "<p class='ist-note'>" + esc(INST_NL.quotesNote) + "</p>" : "") +
      '<div class="ist-filter no-print">' +
      '<input type="search" id="ist-q" placeholder="' + T.searchInstrument + '">' +
      '<span class="ist-chips"><button type="button" class="tag active" data-f="">' + T.all + "</button>" +
      FIELDS.map(function (f) { return '<button type="button" class="tag" data-f="' + esc(f.key) + '">' + esc(f.label) + "</button>"; }).join("") + "</span>" +
      '<label class="ist-only"><input type="checkbox" id="ist-only"> ' + T.onlyPublic + "</label>" +
      '<span class="ist-sub" id="ist-count"></span></div>' +
      '<div id="ist-body"></div>' +
      /* ---- 3. METHODOLOGY ---- */
      "<hr class='sep'><div class='section-kicker'>" + T.methodology + "</div><h2>" + T.howTitle + "</h2>" +
      '<div class="grid cols-4 method-steps">' +
      [[T.step1t, T.step1d], [T.step2t, T.step2d], [T.step3t, T.step3d], [T.step4t, T.step4d]].map(function (st, i) {
        return '<div class="card method-step"><div class="step-num">' + (i + 1) + "</div><h3>" + st[0] + '</h3><p class="card-tagline">' + st[1] + "</p></div>";
      }).join("") + "</div>" +
      "<h3 style='margin-top:34px'>" + T.dimsTitle + "</h3><div class='grid cols-3'>" +
      FIELDS.map(function (f) {
        var np = propsOf(f.key).length, ni = propsOf(f.key).reduce(function (a, p) { return a + p.indicators.length; }, 0);
        return '<div class="card dim-card"><span class="chip chip-gold">' + ni + " " + T.indicatorsWord + '</span><h3>' + esc(f.label) + '</h3><p class="card-tagline">' + esc(f.desc) + "</p>" +
          '<p class="ist-sub">' + esc(f.ch) + " · " + np + " " + T.propsWord + (f.source === "book-core" ? " · " + T.bookCore : "") + "</p></div>";
      }).join("") + "</div>" +
      '<div class="card method-meta"><h3>' + T.methodShort + "</h3>" +
      '<div class="method-meta-grid"><div>' +
      "<p><strong>" + T.version + "</strong> " + esc(S.methodology.version) + " · " + esc(INST.version || "") + "</p>" +
      "<p><strong>" + T.instrumentSource + "</strong> " + esc(INST.source || "") + "</p>" +
      "<p><strong>" + T.frameworksUsed + "</strong></p><ul>" + S.methodology.frameworks.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      "</div><div>" +
      "<p><strong>" + T.sources + "</strong> " + esc(S.methodology.sources) + "</p>" +
      "<p><strong>" + T.scoring + "</strong> " + esc(S.methodology.scoring) + "</p>" +
      '<p><span class="badge-illustrative">' + T.illustrativeData + "</span> " + esc(S.methodology.disclaimer) + "</p>" +
      "</div></div>" +
      '<div class="btn-row"><a class="btn btn-small btn-gold" href="about-scan.html">' + T.methodFull + "</a></div>" +
      "</div>" +
      /* ---- 4. SELF-SCAN ---- */
      "<hr class='sep'><h3>" + T.selfScanTitle(esc(S.targetLabel)) + "</h3>" +
      '<div id="self-wrap"></div>' +
      connectStrip(T.scanConnect) +
      "</div></section>";

    /* ---------- instrument wiring ---------- */
    var istQ = "", istOnly = false, istF = "";
    function drawInst() {
      var r = instrumentHtml(istQ, istOnly, istF);
      document.getElementById("ist-body").innerHTML = r.html;
      document.getElementById("ist-count").textContent = r.shown + " " + T.indicatorsWord;
    }
    drawInst();
    document.getElementById("ist-q").addEventListener("input", function (e) { istQ = e.target.value; drawInst(); });
    document.getElementById("ist-only").addEventListener("change", function (e) { istOnly = e.target.checked; drawInst(); });
    app.querySelector(".ist-chips").addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]"); if (!b) return;
      istF = b.getAttribute("data-f");
      app.querySelectorAll(".ist-chips .tag").forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active"); drawInst();
    });

    /* ---------- selected-organisation side panel ---------- */
    function showOrg(o, scroll) {
      var r = res(o), det = document.getElementById("org-detail");
      det.innerHTML =
        '<div class="side-head"><span class="badge-illustrative">' + (r.legacy ? T.v1Badge : T.v2Badge) + "</span>" +
        '<div class="overall-num">' + num(r.overall) + "<span>/5</span></div></div>" +
        "<h3>" + esc(o.name) + "</h3>" +
        '<p class="card-tagline">' + esc(o.country) + " · " + esc(o.note || "") + "</p>" +
        (r.legacy ? '<p class="ist-note">' + T.legacyNote + "</p>" : miniStats([
          { value: r.scored + "/" + r.total, label: T.coverageLabel, hint: T.coverageHint },
          { value: pct(r.confidence), label: T.confidenceLabel, hint: T.confidenceHint },
          { value: (r.gap == null ? "—" : (r.gap > 0 ? "+" : "") + num(r.gap)), label: T.gapLabel, hint: T.gapHint }
        ])) +
        fieldBars(r) +
        (r.legacy ? "" : kStrip(r)) +
        "<p style='margin:14px 0 6px'><strong>" + T.evidence + "</strong></p><ul class='evidence-list'>" +
        (o.evidence || []).slice(0, 4).map(function (e) {
          return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + "</li>";
        }).join("") + "</ul>" +
        '<a class="btn btn-small btn-gold" style="margin-top:8px" href="report.html?org=' + encodeURIComponent(o.id) + '">' + T.openReport + "</a>";
      document.querySelectorAll(".org-chip").forEach(function (c) {
        c.classList.toggle("active", c.getAttribute("data-org") === o.id);
      });
      if (scroll) det.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    document.getElementById("org-chips").innerHTML = orgs.map(function (o) {
      return '<button type="button" class="org-chip' + (isV2(o) ? " org-chip-v2" : "") + '" data-org="' + esc(o.id) + '">' + esc(o.name) + " · " + avgOf(o).toFixed(1) + "</button>";
    }).join("");
    document.getElementById("org-chips").addEventListener("click", function (e) {
      var c = e.target.closest("[data-org]"); if (!c) return;
      var o = orgs.filter(function (x) { return x.id === c.getAttribute("data-org"); })[0];
      if (o) showOrg(o, false);
    });

    window.RU.initMap("map", "map-fb", function (map) {
      var bounds = [], groups = {};
      orgs.forEach(function (o) {
        if (o.lat == null) return;
        var key = (+o.lat).toFixed(3) + "," + (+o.lng).toFixed(3);
        if (!groups[key]) groups[key] = { lat: o.lat, lng: o.lng, items: [] };
        groups[key].items.push(o);
      });
      Object.keys(groups).forEach(function (key) {
        var g = groups[key];
        var items = g.items.slice().sort(function (a, b) { return avgOf(b) - avgOf(a); });
        var best = items[0], topAvg = avgOf(best), multi = items.length > 1;
        var m = L.circleMarker([g.lat, g.lng], {
          radius: 8 + topAvg * 2.2 + (items.length - 1) * 2.5, color: "#E0A000", weight: 2, fillColor: "#002040", fillOpacity: .78
        }).addTo(map);
        m.bindTooltip(
          multi ? "<strong>" + esc(T.orgCount(items.length)) + "</strong><br>" + T.topScore + " " + topAvg.toFixed(1) + "/5"
                : "<strong>" + esc(best.name) + "</strong><br>" + topAvg.toFixed(1) + "/5",
          { direction: "top", sticky: true, opacity: 0.95 }
        );
        var rows = items.map(function (o) {
          return '<div class="map-pop-row" data-org="' + esc(o.id) + '" style="cursor:pointer;display:flex;justify-content:space-between;gap:10px;align-items:center;padding:6px 8px;border-radius:6px;border:1px solid #eee;margin:4px 0">' +
            '<span style="font-weight:700;font-size:12px;color:#002040">' + esc(o.name) + '</span>' +
            '<span style="font-weight:800;font-size:12px;color:#C04020">' + avgOf(o).toFixed(1) + '/5</span></div>';
        }).join("");
        m.bindPopup(
          '<div style="font-size:12px;min-width:230px">' +
          '<div style="font-weight:800;color:#002040;font-size:14px;border-bottom:2px solid #E0A000;padding-bottom:5px;margin-bottom:8px">' +
          esc(multi ? T.orgCount(items.length) : best.name) + '</div>' +
          '<div style="max-height:240px;overflow-y:auto">' + rows + '</div>' +
          '<a href="report.html?org=' + encodeURIComponent(best.id) + '" style="display:block;text-align:center;margin-top:8px;padding:7px;background:#002040;color:#fff;border-radius:6px;text-decoration:none;font-size:11px;font-weight:700">' + esc(T.openReport) + '</a></div>',
          { maxWidth: 300, maxHeight: 380 }
        );
        m.on("click", function () { showOrg(best, false); });
        m.on("popupopen", function (e) {
          var el = e.popup.getElement(); if (!el) return;
          el.querySelectorAll("[data-org]").forEach(function (row) {
            row.addEventListener("click", function () {
              var o = items.filter(function (x) { return x.id === row.getAttribute("data-org"); })[0];
              if (o) { showOrg(o, false); map.closePopup(); }
            });
          });
        });
        bounds.push([g.lat, g.lng]);
      });
      if (bounds.length) map.fitBounds(bounds, { padding: [40, 40] }); else map.setView([30, 10], 2);
      var ctr = document.getElementById("map-counter");
      if (ctr) ctr.textContent = T.mapCounter(orgs.length, Object.keys(groups).length);
    });
    /* preselect: the deepest-scanned organisation, else the strongest */
    if (orgs.length) {
      var pick = orgs.slice().sort(function (a, b) {
        var d = (isV2(b) ? 1 : 0) - (isV2(a) ? 1 : 0);
        return d !== 0 ? d : avgOf(b) - avgOf(a);
      })[0];
      showOrg(pick, false);
    }

    /* ---------- self-scan wiring ---------- */
    function mountSelf() {
      document.getElementById("self-wrap").innerHTML = selfFormHtml();
      document.querySelectorAll("#self-wrap [data-mode]").forEach(function (b) {
        b.addEventListener("click", function () { mode = b.getAttribute("data-mode"); mountSelf(); });
      });
      document.getElementById("quiz").addEventListener("submit", function (e) {
        e.preventDefault();
        var byInd = {};
        if (mode === "deep") {
          allInds().forEach(function (i) {
            var sel = document.querySelector('input[name="' + i.id + '"]:checked');
            if (sel) byInd[i.id] = Number(sel.value);
          });
        } else {
          allProps().forEach(function (p) {
            var sel = document.querySelector('input[name="' + p.id + '"]:checked');
            if (!sel) return;
            p.indicators.forEach(function (i) { byInd[i.id] = Number(sel.value); });
          });
        }
        var r = analyse(byInd);
        var avg = r.overall == null ? 0 : r.overall;
        var band = (S.bands || []).filter(function (b) { return avg >= b.min; })[0] || { label: "—", advice: "" };
        try { localStorage.setItem("selfscan", JSON.stringify({ ind: byInd, field: r.field, avg: avg, mode: mode, when: new Date().toISOString() })); } catch (err) {}
        document.getElementById("quiz-result").innerHTML =
          '<div class="scan-detail" id="self-result"><h3>' + T.yourResult + esc(band.label) + " (" + num(avg) + "/5)</h3>" +
          miniStats([
            { value: r.scored + "/" + r.total, label: T.answeredLabel },
            { value: (r.gap == null ? "—" : (r.gap > 0 ? "+" : "") + num(r.gap)), label: T.gapLabel, hint: T.gapHint },
            { value: (r.balance == null ? "—" : num(r.balance, 2)), label: T.balanceLabel, hint: T.balanceHint }
          ]) +
          fieldBars(r) + kStrip(r) +
          "<p style='margin-top:14px'>" + esc(band.advice) + "</p>" +
          agendaHtml(r) +
          "<p style='font-size:.8rem;color:var(--muted)'>" + T.methodology + " " + esc(S.methodology.version) + T.computedLocally + new Date().toLocaleDateString(LANG === "nl" ? "nl-NL" : "en-GB") + "</p>" +
          '<div class="btn-row no-print"><button class="btn btn-gold" onclick="window.print()">' + T.printReport + "</button>" +
          '<a class="btn btn-outline" href="contact.html">' + T.discussResults + "</a></div></div>";
        document.getElementById("self-result").scrollIntoView({ behavior: "smooth" });
      });
    }
    mountSelf();
  }

  /* simplification agenda block — shared by the self-scan and the report */
  function agendaHtml(r) {
    var rows = agenda(r, 3);
    if (!rows.length) return "";
    return '<div class="agenda"><h3>' + T.agendaTitle + '</h3><p class="ist-sub">' + T.agendaHint + "</p>" +
      rows.map(function (row, n) {
        return '<div class="agenda-card"><div class="agenda-num">' + (n + 1) + "</div><div>" +
          '<div class="q-dim">' + esc(row.field ? row.field.label : "") + "</div>" +
          "<h4>" + esc(row.prop.label) + " — " + num(row.score) + "/5</h4>" +
          (row.worst ? "<p class='ist-sub'>" + T.agendaWeakest + " <strong>" + esc(row.worst.i.label) + "</strong> (" + num(row.worst.s) + "/5)</p>" +
            "<ul class='metric-list'>" + row.worst.i.interview.slice(0, 2).map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>" : "") +
          "</div></div>";
      }).join("") + "</div>";
  }

  /* ---------------- REPORT ---------------- */
  function renderReport(app) {
    var S = B.scan || {};
    var id = window.RU.qsParam("org");
    var o = (window.SCAN_INDEX || []).filter(function (x) { return x.id === id; })[0];
    if (!o) { app.innerHTML = '<section class="band"><div class="wrap"><h2>' + T.reportNotFound + '</h2><p><a href="scan.html">' + T.backToScan + "</a></p></div></section>"; return; }
    var r = analyseOrg(o);
    var avg = r.overall == null ? 0 : r.overall;
    var band = (S.bands || []).filter(function (b) { return avg >= b.min; })[0] || { label: "—", advice: "" };

    function indRow(i) {
      var ti = tInd(i), s = r.ind[i.id], ev = evidenceFor(o, i.id);
      return '<div class="ind-row' + (s == null ? " ind-row-missing" : "") + '">' +
        '<div class="ind-row-head"><span class="ind-name">' + esc(ti.label) + "</span>" +
        '<span class="ind-score">' + (s == null ? T.noPublicSignal : num(s) + "/5") + "</span></div>" +
        '<div class="ind-row-meta">' + kBadges(ti.k) + visBadge(ti) + "</div>" +
        (ev.length ? "<ul class='evidence-list'>" + ev.map(function (e) {
          return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + " <em>(" + esc(e.date) + ")</em></li>";
        }).join("") + "</ul>" : "") +
        "</div>";
    }

    var fieldDetail = r.legacy ? "" : instFields().map(function (f) {
      var props = propsOf(f.key);
      return '<div class="card ist-field"><div class="ist-field-head"><h3>' + esc(f.label) + " — " + num(r.field[f.key]) + "/5</h3>" +
        '<span class="chip">' + esc(f.ch) + "</span></div>" +
        '<p class="card-tagline">' + esc(f.desc) + "</p>" +
        barRows(props.map(function (p) { return { label: p.label, value: r.prop[p.id] }; })) +
        props.map(function (p) {
          return '<details class="ist-prop-det"><summary>' + esc(p.label) + " · " + num(r.prop[p.id]) + "/5</summary>" +
            p.indicators.map(indRow).join("") + "</details>";
        }).join("") + "</div>";
    }).join("");

    var missingHtml = (r.legacy || !r.missing.length) ? "" :
      '<div class="card"><h3>' + T.notScoredTitle + " (" + r.missing.length + ")</h3><p class='ist-sub'>" + T.notScoredHint + "</p><ul class='metric-list'>" +
      r.missing.map(function (mid) {
        var i = tInd(allIndById(mid)); if (!i) return "";
        return "<li>" + esc(i.label) + " " + visBadge(i) + "</li>";
      }).join("") + "</ul></div>";

    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<p class="no-print"><a href="scan.html">' + T.backToScan + "</a></p>" +
      '<div class="section-kicker">' + T.reportKicker + esc(S.methodology.version) + ' <sup class="beta-badge">' + T.betaTag + "</sup></div>" +
      "<h1>" + esc(o.name) + "</h1><p class='lede'>" + esc(o.country) + " · " + esc(o.note || "") + "</p>" +
      '<p><span class="badge-illustrative">' + (r.legacy ? T.v1Badge : T.v2Badge) + "</span> " + esc(S.methodology.disclaimer) + "</p>" +
      '<div class="scan-disclaimer">' + T.betaDisclaimer + "</div>" +
      '<div class="scan-detail"><h3>' + T.overallTitle + esc(band.label) + " (" + num(avg) + "/5)</h3>" +
      (r.legacy ? '<p class="ist-note">' + T.legacyNote + "</p>" : miniStats([
        { value: r.scored + "/" + r.total, label: T.coverageLabel, hint: T.coverageHint },
        { value: pct(r.visibility), label: T.visibilityLabel, hint: T.visibilityHint },
        { value: pct(r.confidence), label: T.confidenceLabel, hint: T.confidenceHint },
        { value: (r.blind == null ? "—" : pct(r.blind)), label: T.blindLabel, hint: T.blindHint }
      ])) +
      fieldBars(r) +
      "<p style='margin-top:14px'>" + esc(band.advice) + "</p></div>" +
      (r.legacy ? "" : '<div class="scan-detail"><h3>' + T.kProfileTitle + '</h3><p class="ist-sub">' + T.kProfileHint + "</p>" +
        kStrip(r) + miniStats([
          { value: (r.gap == null ? "—" : (r.gap > 0 ? "+" : "") + num(r.gap)), label: T.gapLabel, hint: T.gapHint },
          { value: (r.balance == null ? "—" : num(r.balance, 2)), label: T.balanceLabel, hint: T.balanceHint }
        ]) + "</div>") +
      (r.legacy ? "" : agendaHtml(r)) +
      (r.legacy ? "" : "<h3 style='margin-top:30px'>" + T.fieldDetail + "</h3>" + fieldDetail) +
      missingHtml +
      "<h3>" + T.evidenceTitle + "</h3><ul class='evidence-list'>" +
      (o.evidence || []).map(function (e) {
        return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + " <em>(" + esc(e.date) + ")</em></li>";
      }).join("") + "</ul>" +
      (function () {
        var a = archiveFor(o.id);
        if (a && a.sources.length) return archiveTable(a);
        var seen = {}, srcs = [];
        (o.evidence || []).forEach(function (e) {
          if (!e.url) return;
          if (!seen[e.url]) { seen[e.url] = { url: e.url, dates: [] }; srcs.push(seen[e.url]); }
          if (seen[e.url].dates.indexOf(e.date) < 0) seen[e.url].dates.push(e.date);
        });
        if (!srcs.length) return "";
        return '<div class="card" style="margin:18px 0"><h3>' + T.sourcesTitle + "</h3><p style='font-size:.9rem'>" + T.sourcesNote + "</p><ol class='evidence-list'>" +
          srcs.map(function (s) {
            return '<li><a href="' + s.url + '" target="_blank" rel="noopener" style="word-break:break-all">' + esc(s.url) + "</a> <em>(" + s.dates.map(esc).join(", ") + ")</em></li>";
          }).join("") + "</ol></div>";
      })() +
      '<div class="card"><h3>' + T.methodology + "</h3>" +
      "<p><strong>" + T.version + "</strong> " + esc(S.methodology.version) + " · " + esc(INST.version || "") + "</p>" +
      "<p><strong>" + T.instrumentSource + "</strong> " + esc(INST.source || "") + "</p>" +
      "<p><strong>" + T.frameworks + "</strong> " + S.methodology.frameworks.map(esc).join(" · ") + "</p>" +
      "<p><strong>" + T.sources + "</strong> " + esc(S.methodology.sources) + "</p><p><strong>" + T.scoring + "</strong> " + esc(S.methodology.scoring) + "</p>" +
      "<h4>" + T.formulaeTitle + "</h4><ul class='metric-list'>" + T.formulae.map(function (f) { return "<li>" + f + "</li>"; }).join("") + "</ul>" +
      '<div class="btn-row no-print"><a class="btn btn-small btn-outline" href="about-scan.html">' + T.methodFull + "</a></div></div>" +
      '<div class="btn-row no-print"><button class="btn btn-gold" onclick="window.print()">' + T.printReport + "</button>" +
      '<a class="btn btn-outline" href="contact.html">' + T.requestScan + "</a></div>" +
      "</div></section>";
  }

  function allIndById(id) {
    var r = null;
    (INST.fields || []).forEach(function (f) { f.properties.forEach(function (p) { p.indicators.forEach(function (i) { if (i.id === id) r = i; }); }); });
    return r;
  }


  /* ---------------- CONSULTANTS ---------------- */
  function renderConsultants(app) {
    var list = window.CONSULTANTS || [];
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.consultantsKicker + "</div><h2>" + T.consultantsTitle + "</h2>" +
      '<p class="lede">' + esc((B.consultants || {}).intro || "") + "</p>" +
      '<div id="map" class="leaflet-map"></div><div id="map-fb" class="map-fallback" style="display:none"></div>' +
      '<div class="map-counter" id="map-counter" style="font-size:.78rem;color:var(--muted);margin:6px 0 10px;text-align:center"></div>' +
      '<div class="grid cols-3" style="margin-top:24px">' +
      list.map(function (c) {
        return '<div class="card"><h3>' + esc(c.name) + '</h3><p class="card-tagline">' + esc(c.region) + " · " + esc(c.focus) + "</p>" +
          (c.linkedin ? '<a class="btn btn-small btn-primary" style="margin-top:auto" href="' + c.linkedin + '" target="_blank" rel="noopener">' + T.linkedin + "</a>" : '<span class="card-tag">' + esc(c.note || "") + "</span>") +
          "</div>";
      }).join("") + "</div>" +
      '<div class="notice">' + esc((B.consultants || {}).becomeNote || "") + ' <a href="contact.html">' + T.contactArrow + "</a></div>" +
      "</div></section>";
    window.RU.initMap("map", "map-fb", function (map) {
      var bounds = [], groups = {}, shown = 0;
      list.forEach(function (c) {
        if (c.lat == null) return;
        shown++;
        var key = (+c.lat).toFixed(3) + "," + (+c.lng).toFixed(3);
        if (!groups[key]) groups[key] = { lat: c.lat, lng: c.lng, items: [] };
        groups[key].items.push(c);
      });
      Object.keys(groups).forEach(function (key) {
        var g = groups[key], items = g.items, multi = items.length > 1;
        var m = L.circleMarker([g.lat, g.lng], {
          radius: 9 + (items.length - 1) * 2.5, color: "#C04020", weight: 2, fillColor: "#E0A000", fillOpacity: .85
        }).addTo(map);
        m.bindTooltip(
          multi ? "<strong>" + esc(T.consultantCount(items.length)) + "</strong>"
                : "<strong>" + esc(items[0].name) + "</strong><br>" + esc(items[0].focus),
          { direction: "top", sticky: true, opacity: 0.95 }
        );
        var rows = items.map(function (c) {
          return '<div style="padding:6px 0;border-bottom:1px solid #f0f0f0">' +
            '<div style="font-weight:700;font-size:12px;color:#002040">' + esc(c.name) + '</div>' +
            '<div style="font-size:10px;color:#666;margin:2px 0">' + esc(c.region) + ' · ' + esc(c.focus) + '</div>' +
            (c.linkedin ? '<a href="' + c.linkedin + '" target="_blank" rel="noopener" style="font-size:11px;color:#C04020;font-weight:700">' + esc(T.linkedin) + '</a>'
                        : (c.note ? '<span style="font-size:10px;color:#888">' + esc(c.note) + '</span>' : '')) +
            '</div>';
        }).join("");
        m.bindPopup(
          '<div style="font-size:12px;min-width:220px">' +
          '<div style="font-weight:800;color:#002040;font-size:14px;border-bottom:2px solid #E0A000;padding-bottom:5px;margin-bottom:6px">' +
          esc(multi ? T.consultantCount(items.length) : items[0].name) + '</div>' +
          '<div style="max-height:240px;overflow-y:auto">' + rows + '</div></div>',
          { maxWidth: 280, maxHeight: 360 }
        );
        bounds.push([g.lat, g.lng]);
      });
      if (bounds.length) map.fitBounds(bounds, { padding: [60, 60], maxZoom: 6 }); else map.setView([30, 10], 2);
      var ctr = document.getElementById("map-counter");
      if (ctr) ctr.textContent = T.mapCounter(shown, Object.keys(groups).length);
    });
  }

  /* ---------------- ASK AI ---------------- */
  function renderAskAI(app) {
    var A = B.askai || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.askKicker + "</div><h2>" + T.askTitle + "</h2>" +
      '<p class="lede">' + esc(A.intro || "") + "</p>" +
      '<div class="key-panel"><h3>' + T.keyPanelTitle + "</h3>" +
      '<p style="font-size:.88rem">' + T.keyPanelText + "</p>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">' +
      '<select id="provider"><option value="anthropic">Anthropic (Claude)</option><option value="openai">OpenAI (GPT)</option></select>' +
      '<input id="apikey" type="password" placeholder="' + T.pasteKey + '" style="flex:1 1 240px">' +
      '<button class="btn btn-small btn-primary" id="savekey">' + T.save + "</button>" +
      '<button class="btn btn-small btn-outline" id="clearkey">' + T.clear + "</button>" +
      '<span id="keystate" style="font-size:.82rem;color:var(--muted)"></span></div>' +
      '<p style="font-size:.8rem;color:var(--muted);margin:8px 0 0">' + T.getKey + ' <a href="https://console.anthropic.com/" target="_blank" rel="noopener">console.anthropic.com</a> · <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">platform.openai.com</a></p></div>' +
      '<div class="chat-shell"><div class="chat-log" id="log"><div class="msg sys">' + T.chatHello + "</div></div>" +
      '<div class="chat-input-row"><textarea id="chat-in" placeholder="' + T.chatPh + '"></textarea>' +
      '<button class="btn btn-gold" id="send">' + T.send + "</button></div></div>" +
      "<hr class='sep'><h3>" + T.noKeyTitle + "</h3><ol>" +
      ((B.aiUsage || {}).steps || []).map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>" +
      '<div id="skills-dl"></div>' +
      "<h3 style='margin-top:30px'>" + T.starterPrompts + "</h3><div class='grid cols-2'>" +
      (A.prompts || []).map(function (p, i) {
        return '<div class="card prompt-card"><h3>' + esc(p.title) + '</h3><pre id="pp' + i + '">' + esc(p.text) + "</pre>" +
          '<button class="copy-btn" data-copy-target="#pp' + i + '">' + T.copy + "</button></div>";
      }).join("") + "</div></div></section>";

    (function () {
      var sd = document.getElementById("skills-dl");
      if (!sd) return;
      function paint(unlocked, justUnlocked) {
        sd.innerHTML = (justUnlocked ? '<p class="kit-ok">' + T.kitUnlocked + "</p>" : "") +
          (unlocked
            ? '<p><a class="btn btn-small btn-primary" href="assets/downloads/skills.md" download>' + T.downloadSkills + "</a></p>"
            : '<p><span class="btn btn-small btn-locked" aria-disabled="true">' + T.kitLocked + "</span></p>" + kitLockHtml(T.skillsLockLede));
        wireUnlockForm(sd, function () { paint(true, true); });
      }
      paint(kitUnlocked(), false);
    })();

    var keyEl = document.getElementById("apikey"), provEl = document.getElementById("provider"), state = document.getElementById("keystate");
    function loadKey() {
      try {
        var k = localStorage.getItem("askai_key"), p = localStorage.getItem("askai_provider");
        if (p) provEl.value = p;
        state.textContent = k ? T.keySaved : T.noKey;
        return k;
      } catch (e) { return null; }
    }
    loadKey();
    document.getElementById("savekey").onclick = function () {
      try { localStorage.setItem("askai_key", keyEl.value.trim()); localStorage.setItem("askai_provider", provEl.value); } catch (e) {}
      keyEl.value = ""; loadKey();
    };
    document.getElementById("clearkey").onclick = function () {
      try { localStorage.removeItem("askai_key"); } catch (e) {} loadKey();
    };

    var history = [];
    function add(role, text) {
      var log = document.getElementById("log");
      var d = document.createElement("div");
      d.className = "msg " + role; d.textContent = text;
      log.appendChild(d); log.scrollTop = log.scrollHeight;
      return d;
    }
    function send() {
      var t = document.getElementById("chat-in").value.trim();
      if (!t) return;
      var key = null; try { key = localStorage.getItem("askai_key"); } catch (e) {}
      if (!key) { add("sys", T.saveKeyFirst); return; }
      document.getElementById("chat-in").value = "";
      add("user", t); history.push({ role: "user", content: t });
      var pending = add("ai", "…");
      var sys = (window.SKILL_CONTEXT || "You are a helpful assistant for the book " + B.title + ".") + T.answerInLang;
      var prov = provEl.value;
      var p;
      if (prov === "anthropic") {
        p = fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
          body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1500, system: sys, messages: history })
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (j.error) throw new Error(j.error.message || "API error");
          return j.content.map(function (c) { return c.text || ""; }).join("");
        });
      } else {
        p = fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "content-type": "application/json", "authorization": "Bearer " + key },
          body: JSON.stringify({ model: "gpt-4o-mini", max_tokens: 1500, messages: [{ role: "system", content: sys }].concat(history) })
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (j.error) throw new Error(j.error.message || "API error");
          return j.choices[0].message.content;
        });
      }
      p.then(function (text) {
        pending.textContent = text; history.push({ role: "assistant", content: text });
      }).catch(function (err) {
        pending.className = "msg sys";
        pending.textContent = T.chatError(err.message);
      });
    }
    document.getElementById("send").onclick = send;
    document.getElementById("chat-in").addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
    });
  }

  /* ---------------- DOWNLOADS ---------------- */
  function renderDownloads(app) {
    var html = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.dlKicker + "</div><h2>" + T.dlTitle + "</h2>" +
      '<p class="lede">' + T.dlLede + "</p>";
    (B.downloads || []).forEach(function (g) {
      html += "<h3>" + esc(g.group) + "</h3><div class='grid cols-2'>" +
        g.items.map(function (it) {
          return '<div class="card"><div class="dl-row"><div class="dl-icon">' + esc(it.kind) + '</div><div>' +
            "<h3 style='font-size:1.05rem'>" + esc(it.title) + '</h3><p class="card-tagline">' + esc(it.desc) + "</p>" +
            '<a class="btn btn-small btn-primary" href="' + it.file + '"' + (/\.(html)$/i.test(it.file) ? "" : " download") + ">" +
            (/\.(html)$/i.test(it.file) ? T.open : T.download) + "</a></div></div></div>";
        }).join("") + "</div>";
    });
    html += "<h3>" + T.dlHowTo + "</h3><ol>" +
      ((B.aiUsage || {}).steps || []).map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ol>" +
      "<p>" + T.dlPrompts + "</p>" +
      "</div></section>";
    app.innerHTML = html;
  }

  /* ---------------- CONTACT ---------------- */
  function renderContact(app) {
    var C = B.contact || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.contactKicker + "</div><h2>" + T.contactTitle + '</h2><p class="lede">' + esc(C.intro || "") + "</p>" +
      "<div class='grid cols-2'>" +
      (C.people || []).map(function (p) {
        return '<div class="card"><h3>' + esc(p.name) + '</h3><p class="card-tagline">' + esc(p.role) + "</p>" +
          '<div class="btn-row"><a class="btn btn-small btn-primary" href="' + p.linkedin + '" target="_blank" rel="noopener">' + T.linkedin + "</a>" +
          (p.links || []).map(function (l) { return '<a class="btn btn-small btn-outline" href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>"; }).join("") +
          "</div></div>";
      }).join("") + "</div>" +
      "<h3 style='margin-top:34px'>" + T.reasonsTitle + "</h3><ul>" +
      (C.reasons || []).map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") + "</ul>" +
      "</div></section>";
  }

  /* ---------------- ORDER ---------------- */
  function renderOrder(app) {
    var O = B.order || {};
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<div class="section-kicker">' + T.orderKicker + "</div><h2>" + T.orderTitle + "</h2>" +
      '<p class="lede">' + esc(O.intro || "") + "</p>" +
      (O.promo ? '<div class="notice promo-notice">' + O.promo + "</div>" : "") +
      '<table class="tbl"><tr><th>' + T.format + "</th><th>" + T.isbn + "</th><th>" + T.price + "</th><th>" + T.notes + "</th></tr>" +
      (O.formats || []).map(function (f) {
        return "<tr><td><strong>" + esc(f.format) + "</strong></td><td>" + esc(f.isbn) + "</td><td>" + esc(f.price) + "</td><td>" + esc(f.note) + "</td></tr>";
      }).join("") + "</table>" +
      '<div class="btn-row" style="margin-top:24px">' +
      (O.links || []).map(function (l) { return '<a class="btn btn-gold" href="' + l.url + '" target="_blank" rel="noopener">' + esc(l.label) + " ↗</a>"; }).join("") + "</div>" +
      '<div class="notice">' + esc(O.note || "") + "</div>" +
      connectStrip(T.orderConnect) +
      "</div></section>";
  }

  /* ---------------- ABOUT THE SCAN ---------------- */
  function renderAboutScan(app) {
    var S = B.scan || {}, A = B.aboutscan || {}, FIELDS = instFields();
    var orgs = window.SCAN_INDEX || [];
    var props = allProps(), inds = allInds();

    function fieldInds(key) {
      return propsOf(key).reduce(function (a, p) { return a.concat(p.indicators); }, []);
    }
    function meanVis(list) {
      if (!list.length) return 0;
      return list.reduce(function (a, i) { return a + tInd(i).vis; }, 0) / list.length;
    }

    /* ---- hero stats ---- */
    var v2orgs = orgs.filter(isV2);
    var urlSet = {}; orgs.forEach(function (o) { (o.evidence || []).forEach(function (e) { if (e.url) urlSet[e.url] = 1; }); });
    var heroStats = [
      { n: FIELDS.length, l: T.aboutStatFields },
      { n: props.length, l: T.aboutStatProps },
      { n: inds.length, l: T.aboutStatInd },
      { n: orgs.length, l: T.aboutStatOrgs },
      { n: Object.keys(urlSet).length, l: T.aboutStatSources }
    ];

    /* ---- structure funnel (inline SVG, theme-aware) ---- */
    function funnel() {
      var rows = [
        { w: 200, t: T.diagInstrument, n: 1, c: "var(--ink)" },
        { w: 340, t: T.aboutStatFields, n: FIELDS.length, c: "var(--gold)" },
        { w: 480, t: T.aboutStatProps, n: props.length, c: "var(--orange)" },
        { w: 640, t: T.aboutStatInd, n: inds.length, c: "var(--rust)" }
      ];
      var y = 12, h = 52, gap = 12, out = "";
      rows.forEach(function (r, i) {
        var x = (700 - r.w) / 2;
        out += '<g><rect x="' + x + '" y="' + y + '" width="' + r.w + '" height="' + h + '" rx="8" fill="' + r.c + '" opacity="' + (0.16 + i * 0.06) + '" stroke="' + r.c + '" stroke-width="1.5"/>' +
          '<text x="350" y="' + (y + 22) + '" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">' + r.n + "</text>" +
          '<text x="350" y="' + (y + 40) + '" text-anchor="middle" font-size="11.5" fill="var(--muted)" letter-spacing="1.2">' + esc(String(r.t).toUpperCase()) + "</text></g>";
        if (i < rows.length - 1) {
          out += '<path d="M350 ' + (y + h + 1) + ' l0 ' + (gap - 5) + '" stroke="var(--border)" stroke-width="2"/>' +
            '<path d="M346 ' + (y + h + gap - 6) + ' l4 5 l4 -5" fill="none" stroke="var(--muted)" stroke-width="1.6"/>';
        }
        y += h + gap;
      });
      return '<svg class="diagram" viewBox="0 0 700 ' + y + '" role="img" aria-label="' + esc(T.diagInstrument) + '">' + out + "</svg>";
    }

    /* ---- roll-up ladder (bottom-up) ---- */
    function rollupLadder() {
      var steps = [
        { n: inds.length, l: T.aboutStatInd, f: T.rollupF1 },
        { n: props.length, l: T.aboutStatProps, f: T.rollupF2 },
        { n: FIELDS.length, l: T.aboutStatFields, f: T.rollupF3 },
        { n: 1, l: T.diagOverall, f: T.rollupF4 }
      ];
      return '<div class="rollup">' + steps.map(function (s, i) {
        return (i ? '<div class="rollup-arrow" aria-hidden="true">↑</div>' : "") +
          '<div class="rollup-row"><div class="rollup-n">' + s.n + "</div>" +
          '<div><div class="rollup-l">' + esc(s.l) + "</div><div class=\"ist-sub\">" + esc(s.f) + "</div></div></div>";
      }).reverse().join("") + "</div>";
    }

    /* ---- anatomy of one indicator ---- */
    function anatomy() {
      var raw = allIndById("attune-1") || (INST.fields[1] && INST.fields[1].properties[0].indicators[0]);
      if (!raw) return "";
      var i = tInd(raw), p = tProp(propOfInd(raw.id)), f = tField(fieldOfProp(p.id));
      var parts = [
        { body: "<p>" + esc(i.desc) + "</p>" },
        { body: (i.quotes || []).map(function (q) { return '<blockquote class="ist-quote">' + esc(q) + "</blockquote>"; }).join("") },
        { body: "<ul class='metric-list'>" + i.metrics.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>" },
        { body: '<p class="anat-badges">' + kBadges(i.k) + "</p><p class='ist-sub'>" + esc(i.kNote) + "</p>" },
        { body: '<p class="anat-badges">' + visBadge(i) + "</p><p class='ist-sub'>" + esc(i.signals) + "</p>" },
        { body: "<p class='ist-sub'>" + esc(i.where) + "</p>" },
        { body: "<p class='ist-sub ist-mono'>" + esc(i.what) + "</p>" },
        { body: "<ul class='metric-list'>" + (i.interview || []).map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>" }
      ];
      return '<div class="card anat-card"><div class="anat-head">' +
        '<span class="ist-sub">' + esc(T.anatomyExample) + "</span>" +
        "<h3>" + esc(i.label) + "</h3>" +
        '<p class="card-tagline">' + esc(f.label) + " · " + esc(p.label) + " · <code>" + esc(i.id) + "</code></p></div>" +
        (A.anatomy || []).map(function (a, n) {
          return '<div class="anat-part"><div class="anat-num">' + (n + 1) + "</div><div class=\"anat-body\">" +
            '<div class="anat-label">' + esc(a.part) + "</div>" +
            (parts[n] ? parts[n].body : "") +
            '<p class="anat-why">' + esc(a.why) + "</p></div></div>";
        }).join("") + "</div>";
    }

    /* ---- visibility ladder ---- */
    function visLadder() {
      var order = ["public", "partly-public", "mostly-interview", "interview-led", "interview-only"];
      var names = { "public": T.visPublic, "partly-public": T.visPartly, "mostly-interview": T.visMostly, "interview-led": T.visLed, "interview-only": T.visOnly };
      var buckets = {};
      inds.forEach(function (i) { (buckets[i.visLabel] = buckets[i.visLabel] || []).push(i); });
      var ceiling = meanVis(inds);
      return '<div class="vis-ladder">' + order.filter(function (k) { return buckets[k]; }).map(function (k) {
        var list = buckets[k], w = list[0].vis;
        return '<div class="vis-row"><div class="vis-name">' + esc(names[k]) + '<span class="ist-sub"> · ' + T.weightWord + " " + w.toFixed(2) + "</span></div>" +
          '<div class="vis-bar"><div class="vis-fill" style="width:' + (w * 100) + '%"></div></div>' +
          '<div class="vis-count">' + list.length + "</div></div>";
      }).join("") +
        '<div class="vis-total"><strong>' + T.visibilityLabel + "</strong> " + pct(ceiling) + " <span class='ist-sub'>" + esc(T.visibilityHint) + "</span></div></div>";
    }

    /* ---- K spectrum ---- */
    function kSpectrum() {
      var tot = { k1: 0, k2: 0, k3: 0, k4: 0 }, reach = { k1: 0, k2: 0, k3: 0, k4: 0 };
      inds.forEach(function (i) {
        ["k1", "k2", "k3", "k4"].forEach(function (kk) { tot[kk] += i.k[kk]; reach[kk] += i.k[kk] * i.vis; });
      });
      var sum = tot.k1 + tot.k2 + tot.k3 + tot.k4;
      return '<div class="k-spectrum-wrap">' +
        '<div class="k-spectrum-head"><span>' + esc(A.kPerceivable || "") + "</span><span>" + esc(A.kBeyond || "") + "</span></div>" +
        '<div class="k-spectrum">' + ["k1", "k2", "k3", "k4"].map(function (kk) {
          return '<div class="k-seg k-' + kk + '" style="flex:' + (tot[kk] / sum) + '"><strong>' + T.kTier[kk].label + "</strong><span>" + Math.round(tot[kk] / sum * 100) + "%</span></div>";
        }).join("") + "</div>" +
        '<div class="k-spectrum-split" aria-hidden="true"><span>' + esc(T.kSplitNote) + "</span></div>" +
        "<table class='about-table'><thead><tr><th>" + T.thTier + "</th><th>" + T.thGloss + "</th><th>" + T.thShare + "</th><th>" + T.thReach + "</th></tr></thead><tbody>" +
        ["k1", "k2", "k3", "k4"].map(function (kk) {
          return "<tr><td><strong>" + T.kTier[kk].label + "</strong></td><td class='ist-sub'>" + T.kTier[kk].gloss + "</td>" +
            "<td>" + Math.round(tot[kk] / sum * 100) + "%</td>" +
            "<td>" + (tot[kk] > 0 ? Math.round(reach[kk] / tot[kk] * 100) + "%" : "—") + "</td></tr>";
        }).join("") + "</tbody></table>" +
        "<p class='ist-sub'>" + esc(A.kWeightNote || "") + "</p></div>";
    }

    /* ---- full indicator catalogue, field by field ---- */
    function catalogue() {
      return '<div class="cat-jump no-print"><span class="ist-sub">' + T.catJump + "</span>" +
        FIELDS.map(function (f) {
          return '<a class="tag" href="#cat-' + esc(f.key) + '">' + esc(f.label) + " <em>" + fieldInds(f.key).length + "</em></a>";
        }).join("") + "</div>" +
        (INST.fields || []).map(function (rawF) {
          var f = tField(rawF), fi = fieldInds(f.key), n = 0;
          return '<section class="cat-field" id="cat-' + esc(f.key) + '">' +
            '<div class="cat-field-head">' +
            "<h3>" + esc(f.label) + "</h3>" +
            '<div class="cat-field-chips"><span class="chip chip-gold">' + fi.length + " " + T.indicatorsWord + "</span>" +
            '<span class="chip">' + rawF.properties.length + " " + T.propsWord + "</span>" +
            '<span class="chip">' + esc(f.ch) + "</span>" +
            '<span class="chip">' + (f.source === "book-core" ? T.bookCore : T.workbookWord) + "</span>" +
            '<span class="chip">' + T.thVisibility + " " + pct(meanVis(fi)) + "</span></div></div>" +
            "<p>" + esc(f.desc) + "</p>" +
            ((f.quotes || []).length ? '<div class="cat-quotes"><div class="ist-h">' + T.quotesTitle + "</div>" +
              f.quotes.map(function (q) { return '<blockquote class="ist-quote">' + esc(q) + "</blockquote>"; }).join("") + "</div>" : "") +
            (f.note ? '<p class="ist-note">' + esc(f.note) + "</p>" : "") +
            rawF.properties.map(function (rawP) {
              var p = tProp(rawP);
              return '<div class="cat-prop"><div class="cat-prop-head"><h4>' + esc(p.label) + "</h4>" +
                (p.tag ? '<span class="chip chip-gold">' + esc(p.tag) + "</span>" : "") +
                '<span class="ist-sub">' + rawP.indicators.length + " " + T.indicatorsWord + "</span></div>" +
                rawP.indicators.map(function (rawI) {
                  var i = tInd(rawI); n++;
                  function row(label, body) {
                    return '<div class="cat-row"><div class="cat-row-l">' + label + '</div><div class="cat-row-b">' + body + "</div></div>";
                  }
                  return '<article class="cat-ind" id="ind-' + esc(i.id) + '">' +
                    '<div class="cat-ind-head"><span class="cat-ind-n">' + n + "</span>" +
                    '<div><h5>' + esc(i.label) + "</h5>" +
                    '<div class="cat-ind-meta"><code>' + esc(i.id) + "</code>" + kBadges(i.k) + visBadge(i) + "</div></div></div>" +
                    row(T.descTitle, "<p>" + esc(i.desc) + "</p>") +
                    ((i.quotes || []).length ? row(T.quotesTitle, i.quotes.map(function (q) { return '<blockquote class="ist-quote">' + esc(q) + "</blockquote>"; }).join("")) : "") +
                    row(T.metricsTitle, "<ul class='metric-list'>" + i.metrics.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>") +
                    row(T.kMapTitle, "<p>" + esc(i.kNote) + "</p>") +
                    row(T.signalsTitle, "<p>" + esc(i.signals) + "</p>") +
                    (i.where ? row(T.whereTitle, "<p>" + esc(i.where) + "</p>") : "") +
                    (i.what ? row(T.whatTitle, '<p class="ist-mono">' + esc(i.what) + "</p>") : "") +
                    ((i.interview || []).length ? row(T.interviewTitle, "<ul class='metric-list'>" + i.interview.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>") : "") +
                    "</article>";
                }).join("") + "</div>";
            }).join("") + "</section>";
        }).join("");
    }

    /* ---- detailed, verifiable audit of one organisation ---- */
    function audit() {
      var o = v2orgs.slice().sort(function (a, b) { return Object.keys(b.ind).length - Object.keys(a.ind).length; })[0];
      if (!o) return "";
      var r = analyseOrg(o), notes = o.indNote || {}, uns = o.unscoredNote || {};

      function evFor(id) { return (o.evidence || []).filter(function (e) { return e.for && e.for.indexOf(id) >= 0; }); }
      function srcCount(id) {
        var seen = {}; evFor(id).forEach(function (e) { if (e.url) seen[e.url] = 1; });
        return Object.keys(seen).length;
      }
      function deriv(id) {
        var s = r.ind[id];
        if (s == null) return { cls: "unscored", label: T.derivUnscored };
        var c = srcCount(id);
        if (c >= 2) return { cls: "tri", label: T.derivTriangulated + " · " + c };
        if (c === 1) return { cls: "single", label: T.derivSingle };
        return { cls: "none", label: T.derivNone };
      }
      function isApprox(id) {
        var t = (notes[id] || "").toLowerCase();
        return t.indexOf("approximation") === 0 || t.indexOf("benadering") === 0 || t.indexOf("single-source") >= 0 || t.indexOf("single source") >= 0 || t.indexOf("één bron") >= 0;
      }

      /* per-field tallies */
      var tally = FIELDS.map(function (f) {
        var fi = fieldInds(f.key);
        var scored = fi.filter(function (i) { return r.ind[i.id] != null; });
        var srcs = {};
        fi.forEach(function (i) { evFor(i.id).forEach(function (e) { if (e.url) srcs[e.url] = 1; }); });
        var tri = scored.filter(function (i) { return srcCount(i.id) >= 2; }).length;
        return { f: f, total: fi.length, scored: scored.length, tri: tri, srcs: Object.keys(srcs).length, score: r.field[f.key] };
      });

      /* the arithmetic, every field */
      var arithmetic = FIELDS.map(function (f) {
        return '<div class="arith-field"><div class="arith-head"><strong>' + esc(f.label) + "</strong>" +
          '<span class="arith-out">' + num(r.field[f.key]) + "/5</span></div>" +
          "<table class='about-table'><thead><tr><th>" + T.thProperty + "</th><th>" + T.thIndScores + "</th><th>" + T.thMean + "</th></tr></thead><tbody>" +
          propsOf(f.key).map(function (p) {
            return "<tr><td>" + esc(p.label) + "</td><td class='ist-mono'>" +
              p.indicators.map(function (i) {
                var v = r.ind[i.id];
                return v == null ? '<span class="mono-none" title="' + esc(tInd(i).label) + '">–</span>'
                                 : '<span title="' + esc(tInd(i).label) + '">' + num(v) + "</span>";
              }).join(" · ") + "</td><td><strong>" + num(r.prop[p.id]) + "</strong></td></tr>";
          }).join("") + "</tbody></table></div>";
      }).join("");

      /* full indicator-by-indicator audit */
      var full = (INST.fields || []).map(function (rawF) {
        var f = tField(rawF);
        return '<section class="audit-field"><h4>' + esc(f.label) + " <span class='ist-sub'>" + num(r.field[f.key]) + "/5</span></h4>" +
          rawF.properties.map(function (rawP) {
            var p = tProp(rawP);
            return '<div class="audit-prop"><div class="audit-prop-head">' + esc(p.label) +
              '<span class="ist-sub"> · ' + num(r.prop[p.id]) + "/5</span></div>" +
              rawP.indicators.map(function (rawI) {
                var i = tInd(rawI), s = r.ind[i.id], d = deriv(i.id), ev = evFor(i.id);
                return '<div class="audit-ind' + (s == null ? " audit-unscored" : "") + '">' +
                  '<div class="audit-ind-head"><div class="audit-ind-name">' + esc(i.label) +
                  ' <code>' + esc(i.id) + "</code></div>" +
                  '<div class="audit-ind-score">' + (s == null ? '<span class="mono-none">' + T.noPublicSignal + "</span>" : "<strong>" + num(s) + "</strong>/5") + "</div></div>" +
                  '<div class="audit-badges"><span class="deriv deriv-' + d.cls + '">' + esc(d.label) + "</span>" +
                  kBadges(i.k) + visBadge(i) + (isApprox(i.id) ? '<span class="deriv deriv-approx">' + T.approxTag + "</span>" : "") + "</div>" +
                  (ev.length ? '<div class="audit-block"><div class="ist-h">' + T.auditEvidence + "</div><ul class='evidence-list'>" +
                    ev.map(function (e) {
                      return "<li>" + esc(e.signal) + (e.url ? ' — <a href="' + e.url + '" target="_blank" rel="noopener">' + T.source + "</a>" : "") + " <em>(" + esc(e.date) + ")</em></li>";
                    }).join("") + "</ul></div>" : "") +
                  (notes[i.id] ? '<div class="audit-block"><div class="ist-h">' + T.auditNote + "</div><p class='ist-sub'>" + esc(notes[i.id]) + "</p></div>" : "") +
                  (s == null ? '<div class="audit-block"><div class="ist-h">' + T.auditWhySearched + "</div><p class='ist-sub'>" + esc(uns[i.id] || "") + "</p>" +
                    '<div class="ist-h">' + T.auditWouldNeed + "</div><ul class='metric-list'>" +
                    (i.interview || []).map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul></div>" : "") +
                  "</div>";
              }).join("") + "</div>";
          }).join("") + "</section>";
      }).join("");

      /* approximations roll-up */
      var approxList = [];
      allInds().forEach(function (i) {
        if (r.ind[i.id] != null && (isApprox(i.id) || srcCount(i.id) === 1)) {
          approxList.push({ i: i, s: r.ind[i.id], note: notes[i.id] || "", single: srcCount(i.id) === 1 });
        }
      });

      return '<div class="card audit-card">' +
        '<div class="worked-head"><h3>' + esc(o.name) + "</h3>" +
        '<span class="chip chip-gold">' + r.scored + "/" + r.total + " " + T.indicatorsWord + "</span>" +
        '<span class="chip">' + T.updatedWord + " " + esc(o.updated || "") + "</span>" +
        '<span class="chip">' + esc(o.scanVersion || "v2") + "</span></div>" +
        '<p class="card-tagline">' + esc(o.country) + " · " + esc(o.note || "") + "</p>" +

        '<div class="ist-h">' + T.auditLegendTitle + "</div>" +
        '<div class="legend">' +
        '<span class="deriv deriv-tri">' + T.derivTriangulated + "</span>" + (A.auditLegend && A.auditLegend[0] ? '<span class="ist-sub">' + esc(A.auditLegend[0]) + "</span>" : "") +
        '<span class="deriv deriv-single">' + T.derivSingle + "</span>" + (A.auditLegend && A.auditLegend[1] ? '<span class="ist-sub">' + esc(A.auditLegend[1]) + "</span>" : "") +
        '<span class="deriv deriv-approx">' + T.approxTag + "</span>" + (A.auditLegend && A.auditLegend[2] ? '<span class="ist-sub">' + esc(A.auditLegend[2]) + "</span>" : "") +
        '<span class="deriv deriv-unscored">' + T.derivUnscored + "</span>" + (A.auditLegend && A.auditLegend[3] ? '<span class="ist-sub">' + esc(A.auditLegend[3]) + "</span>" : "") +
        "</div>" +

        "<h4>" + T.auditTallyTitle + "</h4>" +
        "<table class='about-table'><thead><tr><th>" + T.thField + "</th><th>" + T.thScored + "</th><th>" + T.derivTriangulated + "</th><th>" + T.thSources + "</th><th>" + T.thMean + "</th></tr></thead><tbody>" +
        tally.map(function (t) {
          return "<tr><td>" + esc(t.f.label) + "</td><td>" + t.scored + " / " + t.total + "</td><td>" + t.tri + "</td><td>" + t.srcs + "</td><td><strong>" + num(t.score) + "</strong></td></tr>";
        }).join("") +
        "<tr class='tr-total'><td><strong>" + T.diagOverall + "</strong></td><td><strong>" + r.scored + " / " + r.total + "</strong></td><td>—</td><td>—</td><td><strong>" + num(r.overall) + "</strong></td></tr>" +
        "</tbody></table>" +

        "<h4>" + T.arithTitle + "</h4><p class='ist-sub'>" + esc(A.arithLede || "") + "</p>" +
        arithmetic +
        '<div class="arith-final"><span>' + T.workedStep4 + "</span><strong>" + num(r.overall) + "/5</strong></div>" +
        kStrip(r) +
        miniStats([
          { value: r.scored + "/" + r.total, label: T.coverageLabel },
          { value: pct(r.visibility), label: T.visibilityLabel },
          { value: pct(r.confidence), label: T.confidenceLabel },
          { value: (r.gap == null ? "—" : (r.gap > 0 ? "+" : "") + num(r.gap)), label: T.gapLabel },
          { value: (r.balance == null ? "—" : num(r.balance, 2)), label: T.balanceLabel },
          { value: (r.blind == null ? "—" : pct(r.blind)), label: T.blindLabel }
        ]) +

        "<h4>" + T.approxTitle + "</h4><p class='ist-sub'>" + esc(A.approxLede || "") + "</p>" +
        (approxList.length ? "<table class='about-table'><thead><tr><th>" + T.thIndicator + "</th><th>" + T.thScore + "</th><th>" + T.auditNote + "</th></tr></thead><tbody>" +
          approxList.map(function (a) {
            return "<tr><td>" + esc(a.i.label) + " <code>" + esc(a.i.id) + "</code></td><td>" + num(a.s) + "</td><td class='ist-sub'>" +
              esc(a.note || (a.single ? T.derivSingleNote : "")) + "</td></tr>";
          }).join("") + "</tbody></table>" : "<p class='ist-sub'>" + T.approxNone + "</p>") +

        "<h4>" + T.notScoredTitle + " (" + r.missing.length + ")</h4>" +
        (r.missing.length ? "<table class='about-table'><thead><tr><th>" + T.thIndicator + "</th><th>" + T.thVisIndicator + "</th><th>" + T.auditWhySearched + "</th></tr></thead><tbody>" +
          r.missing.map(function (mid) {
            var i = tInd(allIndById(mid));
            return "<tr><td>" + esc(i.label) + " <code>" + esc(mid) + "</code></td><td>" + visBadge(i) + "</td><td class='ist-sub'>" + esc(uns[mid] || "") + "</td></tr>";
          }).join("") + "</tbody></table>" : "") +

        "<h4>" + T.auditFullTitle + "</h4><p class='ist-sub'>" + esc(A.auditFullLede || "") + "</p>" +
        full +
        '<div class="btn-row"><a class="btn btn-small btn-gold" href="report.html?org=' + encodeURIComponent(o.id) + '">' + T.openReport + "</a>" +
        '<a class="btn btn-small btn-outline" href="scan.html">' + T.ctaScan + "</a></div></div>";
    }

    /* ---- where the evidence is kept ---- */
    function archiveSection() {
      var rows = Object.keys(ARCHIVE).map(function (id) {
        var a = ARCHIVE[id];
        return { id: id, a: a, n: a.sources.length,
                 bytes: a.sources.reduce(function (x, s) { return x + s.bytes; }, 0),
                 indep: a.sources.filter(function (s) { return srcTypeCls(s.type) === "src-indep"; }).length };
      }).sort(function (x, y) { return y.n - x.n; });
      var totalSrc = rows.reduce(function (a, r) { return a + r.n; }, 0);
      var totalB = rows.reduce(function (a, r) { return a + r.bytes; }, 0);
      return '<div class="archive-layout"><pre>' + esc(
        "signal-archive/\n" +
        "  <country>/\n" +
        "    <organisation-id>/\n" +
        "      manifest.json      url · publisher · type · date · sha256 · indicators · quote\n" +
        "      README.md          the same, human-readable\n" +
        "      sources/\n" +
        "        001-<slug>.txt   the extracted text, exactly as it was read") + "</pre></div>" +
      (rows.length ? "<table class='about-table'><thead><tr><th>" + T.thOrganisation + "</th><th>" + T.thCountry + "</th>" +
        "<th>" + T.sourcesWord + "</th><th>" + T.independentWord + "</th><th>" + T.thCaptured + "</th><th>" + T.updatedWord + "</th></tr></thead><tbody>" +
        rows.map(function (r) {
          return "<tr><td><a href='report.html?org=" + encodeURIComponent(r.id) + "'>" + esc(r.a.name) + "</a> <code>" + esc(r.id) + "</code></td>" +
            "<td>" + esc(r.a.country) + "</td><td>" + r.n + "</td><td>" + r.indep + "</td><td>" + kb(r.bytes) + "</td><td>" + esc(r.a.updated) + "</td></tr>";
        }).join("") +
        "<tr class='tr-total'><td><strong>" + rows.length + " " + T.aboutStatOrgs + "</strong></td><td>—</td><td><strong>" + totalSrc + "</strong></td><td>—</td><td><strong>" + kb(totalB) + "</strong></td><td>—</td></tr>" +
        "</tbody></table>" : "") +
      (A.archiveBody || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    }

    /* ---- page ---- */
    app.innerHTML = '<section class="band"><div class="wrap">' +
      '<p class="no-print"><a href="scan.html">' + T.backToScan + "</a></p>" +
      '<div class="section-kicker">' + esc(A.kicker || "") + ' <sup class="beta-badge">' + T.betaTag + "</sup></div>" +
      "<h1>" + esc(A.title || "") + '</h1><p class="lede">' + esc(A.lede || "") + "</p>" +
      '<div class="about-stats">' + heroStats.map(function (s) {
        return '<div class="about-stat"><div class="about-stat-n">' + s.n + '</div><div class="about-stat-l">' + esc(s.l) + "</div></div>";
      }).join("") + "</div>" +
      (A.intro || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +

      /* 1 provenance */
      "<hr class='sep'><h2>" + esc(A.provenanceTitle || "") + "</h2>" +
      '<div class="prov-flow">' + (A.provenance || []).map(function (p, i) {
        return '<div class="prov-card"><div class="prov-n">' + (i + 1) + "</div>" +
          "<h3>" + esc(p.step) + '</h3><span class="chip">' + esc(p.tag) + "</span>" +
          '<p class="card-tagline">' + esc(p.text) + "</p></div>";
      }).join("") + "</div>" +

      /* 2 structure */
      "<hr class='sep'><h2>" + esc(A.structureTitle || "") + "</h2>" +
      "<p>" + esc(A.structureNote || "") + "</p>" +
      funnel() +
      "<h3>" + esc(A.fieldTableTitle || "") + "</h3>" +
      "<table class='about-table'><thead><tr><th>" + T.thField + "</th><th>" + T.thChapter + "</th><th>" + T.thSource + "</th><th>" + T.thProps + "</th><th>" + T.thInd + "</th><th>" + T.thVisibility + "</th></tr></thead><tbody>" +
      FIELDS.map(function (f) {
        var fi = fieldInds(f.key), mv = meanVis(fi);
        return "<tr><td><strong>" + esc(f.label) + "</strong><div class='ist-sub'>" + esc(clip(f.desc, 110)) + "</div></td>" +
          "<td>" + esc(f.ch) + "</td><td class='ist-sub'>" + (f.source === "book-core" ? T.bookCore : T.workbookWord) + "</td>" +
          "<td>" + propsOf(f.key).length + "</td><td>" + fi.length + "</td>" +
          '<td><div class="vis-bar mini"><div class="vis-fill" style="width:' + (mv * 100) + '%"></div></div><span class="ist-sub">' + pct(mv) + "</span></td></tr>";
      }).join("") + "</tbody></table>" +

      /* 3 anatomy */
      "<hr class='sep'><h2>" + esc(A.anatomyTitle || "") + "</h2>" +
      "<p class='lede'>" + esc(A.anatomyLede || "") + "</p>" + anatomy() +

      /* 3b full catalogue */
      "<hr class='sep'><h2>" + esc(A.catalogueTitle || "") + "</h2>" +
      "<p class='lede'>" + esc(A.catalogueLede || "") + "</p>" +
      (A.catalogueNote ? '<p class="ist-note">' + esc(A.catalogueNote) + "</p>" : "") +
      catalogue() +

      /* 4 pipeline */
      "<hr class='sep'><h2>" + esc(A.pipelineTitle || "") + "</h2>" +
      "<p>" + esc(A.pipelineNote || "") + "</p>" +
      '<div class="grid cols-4 method-steps">' +
      [[T.step1t, T.step1d], [T.step2t, T.step2d], [T.step3t, T.step3d], [T.step4t, T.step4d]].map(function (st, i) {
        return '<div class="card method-step"><div class="step-num">' + (i + 1) + "</div><h3>" + st[0] + '</h3><p class="card-tagline">' + st[1] + "</p></div>";
      }).join("") + "</div>" +

      /* 5 rubric */
      "<h3 style='margin-top:34px'>" + esc(A.rubricTitle || "") + "</h3>" +
      "<p>" + esc(A.rubricNote || "") + "</p>" +
      '<div class="rubric-scale">' + (A.rubric || []).map(function (r, i) {
        return '<div class="rubric-cell rub-' + i + '"><div class="rubric-v">' + esc(r.v) + "</div>" +
          '<div class="rubric-l">' + esc(r.label) + '</div><div class="rubric-d">' + esc(r.desc) + "</div></div>";
      }).join("") + "</div>" +

      /* 6 omission */
      '<div class="callout"><h3>' + esc(A.omissionTitle || "") + "</h3>" +
      (A.omission || []).map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>" +

      /* 7 visibility */
      "<hr class='sep'><h2>" + esc(A.visibilityTitle || "") + "</h2>" +
      "<p>" + esc(A.visibilityNote || "") + "</p>" + visLadder() +

      /* 7b where the evidence is kept */
      "<hr class='sep'><h2>" + esc(A.archiveTitle || T.archiveNavTitle) + "</h2>" +
      "<p class='lede'>" + esc(A.archiveLede || "") + "</p>" + archiveSection() +

      /* 8 roll-up + formulae */
      "<hr class='sep'><h2>" + esc(A.rollupTitle || "") + "</h2>" +
      "<p>" + esc(A.rollupNote || "") + "</p>" + rollupLadder() +
      "<h3>" + esc(A.formulaeTitle || "") + "</h3>" +
      '<div class="grid cols-2">' + (A.formulaCards || []).map(function (c) {
        return '<div class="card formula-card"><h3>' + esc(c.name) + "</h3>" +
          '<code class="formula">' + esc(c.formula) + "</code>" +
          "<p>" + esc(c.means) + '</p><p class="ist-sub">' + esc(c.reading) + "</p></div>";
      }).join("") + "</div>" +

      /* 9 K model */
      "<hr class='sep'><h2>" + esc(A.kTitle || "") + "</h2>" +
      "<p>" + esc(A.kNote || "") + "</p>" + kSpectrum() +

      /* 10 worked example */
      "<hr class='sep'><h2>" + esc(A.exampleTitle || "") + "</h2>" +
      "<p class='lede'>" + esc(A.exampleLede || "") + "</p>" + audit() +

      /* 11 limits */
      "<hr class='sep'><h2>" + esc(A.limitsTitle || "") + "</h2>" +
      '<div class="grid cols-3">' + (A.limits || []).map(function (l) {
        return '<div class="card limit-card"><h3>' + esc(l.t) + '</h3><p class="card-tagline">' + esc(l.d) + "</p></div>";
      }).join("") + "</div>" +
      '<div class="scan-disclaimer">' + T.betaDisclaimer + "</div>" +
      '<div class="scan-disclaimer scan-request">' + T.scanRequest + "</div>" +

      /* 12 cadence + changelog */
      "<hr class='sep'><div class='grid cols-2'>" +
      '<div class="card"><h3>' + esc(A.cadenceTitle || "") + "</h3>" +
      (A.cadence || []).map(function (p) { return '<p class="card-tagline">' + esc(p) + "</p>"; }).join("") +
      "<p class='ist-sub'>" + T.version + " " + esc(S.methodology ? S.methodology.version : "") + " · " + esc(INST.version || "") + "</p>" +
      "<p class='ist-sub'>" + T.instrumentSource + " " + esc(INST.source || "") + "</p></div>" +
      '<div class="card"><h3>' + esc(A.changelogTitle || "") + "</h3>" +
      (A.changelog || []).map(function (c) {
        return '<div class="chg"><div class="chg-v">' + esc(c.v) + '<span class="ist-sub"> · ' + esc(c.date) + "</span></div>" +
          '<p class="card-tagline">' + esc(c.text) + "</p></div>";
      }).join("") + "</div></div>" +

      /* 13 CTA */
      "<hr class='sep'><h2>" + esc(A.ctaTitle || "") + "</h2><p class='lede'>" + esc(A.ctaText || "") + "</p>" +
      '<div class="btn-row"><a class="btn btn-gold" href="scan.html">' + T.ctaScan + "</a>" +
      '<a class="btn btn-outline" href="downloads.html">' + T.ctaWorkbooks + "</a>" +
      '<a class="btn btn-outline" href="contact.html">' + T.requestScan + "</a></div>" +
      connectStrip(T.scanConnect) +
      "</div></section>";
  }

  /* ---------------- boot ---------------- */
  var renderers = {
    home: renderHome, chapters: renderChapters, concepts: renderConcepts,
    teaching: renderTeaching, consulting: renderConsulting, scan: renderScan,
    report: renderReport, aboutscan: renderAboutScan, consultants: renderConsultants, askai: renderAskAI,
    downloads: renderDownloads, contact: renderContact, order: renderOrder
  };
  function boot() {
    var app = document.getElementById("app");
    if (!app) return;
    var page = app.getAttribute("data-page");
    var fn = renderers[page];
    if (fn) fn(app);
    document.documentElement.setAttribute("lang", LANG);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
