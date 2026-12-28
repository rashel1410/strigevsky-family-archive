import { Artifact, BranchKey, EvidenceLevel, Side } from '../types';

export type Lang = 'en' | 'he' | 'ru';

export interface UiStrings {
  pageTitle: string;
  brandTitle: string;
  brandSubtitle: string;
  nav: {
    tree: string;
    gallery: string;
    map: string;
    timeline: string;
    mysteries: string;
  };
  searchBtn: string;
  searchPlaceholder: string;
  dirSearchPlaceholder: string;
  noSearchResults: (q: string) => string;
  lightMode: string;
  darkMode: string;
  intro: {
    tree: { eyebrow: string; titleMain: string; titleEm: string; lead: string };
    gallery: { eyebrow: string; titleMain: string; titleEm: string; lead: string };
    map: { eyebrow: string; titleMain: string; titleEm: string; lead: string };
    timeline: { eyebrow: string; titleMain: string; titleEm: string; lead: string };
    mysteries: { eyebrow: string; titleMain: string; titleEm: string; lead: string };
  };
  stats: {
    individuals: string;
    surnames: string;
    artifacts: string;
    mysteries: string;
  };
  treeModes: {
    family: string;
    pedigree: string;
    fan: string;
    list: string;
  };
  inspect1927Btn: string;
  footerLeftTitle: string;
  footerLeftBody: string;
  footerRight: string;
  evidenceFull: Record<EvidenceLevel, string>;
  evidenceCompact: Record<EvidenceLevel, string>;
  branches: Record<BranchKey, string>;
  sides: Record<Side, string>;
  familyView: {
    focusedOn: string;
    clickHint: string;
    resetRoot: string;
    gen4: string;
    gen3: string;
    gen2: string;
    gen1: string;
    paternalSide: string;
    maternalSide: string;
    paternalAuntUncle: string;
    maternalAuntUncle: string;
    father: string;
    mother: string;
    sibling: string;
    spouse: string;
    cousin: (side: 'paternal' | 'maternal') => string;
    children: (n: number) => string;
    extendedBand: string;
    teslerClanTitle: string;
    collateralTitle: string;
    dragHint: string;
    deceased: string;
    rabbiTag: string;
    cardTooltip: (name: string) => string;
  };
  pedigreeView: {
    generations: (n: number) => string;
    knownAncestors: string;
    dashedHint: string;
    genShort: (n: number) => string;
    hints: {
      demchenko: string;
      pismenko: string;
      strigevsky: string;
      tesler: string;
    };
  };
  fanView: {
    rings: (n: number) => string;
    fan180: string;
    arc250: string;
    paternalArc: string;
    maternalArc: string;
    inspectingAncestor: string;
    rootPerson: string;
    openDossier: string;
    fanLegend: string;
    legendPrimary: string;
    legendSecondary: string;
    legendFamily: string;
    legendOpen: string;
    bornShort: string;
  };
  directory: {
    evidenceLabel: string;
    allLevels: string;
    sortLabel: string;
    sortGen: string;
    sortName: string;
    sortBranch: string;
    showing: (shown: number, total: number) => string;
    allBranches: string;
    matrixTitle: string;
    matrixSub: (n: number) => string;
    colPerson: string;
    colBranch: string;
    colSide: string;
    colDates: string;
    colRole: string;
    colEvidence: string;
    statusRecords: string;
    statusRegional: string;
    statusFamily: string;
    dataFlagNoted: string;
    artifactsLinked: (n: number) => string;
  };
  drawer: {
    photoCaption: string;
    birth: string;
    death: string;
    unknown: string;
    deceased: string;
    living: string;
    occupation: string;
    originalLabel: string;
    centerTree: (name: string) => string;
    dataFlagTitle: string;
    biographicalNote: string;
    familyConnections: string;
    linkedArtifacts: (n: number) => string;
    researchNotes: string;
    sourcesTitle: (n: number) => string;
    translationLabel: string;
    openSource: string;
    marriedShort: string;
    relFather: string;
    relMother: string;
    relSpouse: string;
    relSibling: string;
    relChild: string;
    relAuntUncle: (side: 'paternal' | 'maternal') => string;
    defaultGeniStory: (branch: string) => string;
    defaultFamilyStory: (branch: string) => string;
  };
  gallery: {
    all: string;
    categories: Record<Artifact['category'], string>;
    originalTranscription: string;
    translationHeading: string;
    citationHeading: string;
    viewRecord: string;
    linkedPeople: string;
    searchPlaceholder: string;
    markedFindings: (n: number) => string;
    highlightsOn: string;
    highlightsOff: string;
    findingsHeading: string;
    facesHeading: string;
    verifiedTag: string;
    candidateTag: string;
    viewProfile: string;
    shareLink: string;
    copiedLink: string;
    textSizeToggle: string;
    noMatches: string;
  };
  map: {
    fullArc: string;
    zoomRadomysl: string;
    legendDoc: string;
    legendBoth: string;
    legendRegional: string;
    viewArtifact: string;
  };
  timeline: {
    interleaved: (n: number) => string;
    familyEvents: string;
    regionalHistory: string;
    familyMilestone: string;
    historicalContext: string;
    familyRecord: string;
    openArtifact: string;
    archivalSource: string;
  };
  mysteries: {
    all: (n: number) => string;
    solved: string;
    high: string;
    medium: string;
    lead: string;
    resolvedLocally: string;
    priorityBadge: Record<'solved' | 'high' | 'medium' | 'lead', string>;
    whyItMatters: string;
    nextSteps: string;
    elderQuestions: string;
    directArchives: string;
    markOpen: string;
    markResolved: string;
  };
  searchGroups: {
    People: string;
    Artifacts: string;
    Places: string;
    Mysteries: string;
  };
}

export const UI_TRANSLATIONS: Record<Lang, UiStrings> = {
  en: {
    pageTitle: 'Strigevsky & Demchenko — Family History Archive',
    brandTitle: 'Strigevsky & Demchenko',
    brandSubtitle: 'Family History Archive',
    nav: { tree: 'Tree', gallery: 'Gallery', map: 'Atlas', timeline: 'Timeline', mysteries: 'Mysteries' },
    searchBtn: 'Search archive…',
    searchPlaceholder: 'Search people (English, Cyrillic, Hebrew), artifacts, places, mysteries…',
    dirSearchPlaceholder: 'Search English, Cyrillic, Hebrew (טסלר), Polish…',
    noSearchResults: (q) => `No matching records for “${q}”.`,
    lightMode: 'Light mode',
    darkMode: 'Dark mode',
    intro: {
      tree: {
        eyebrow: 'Korostyshiv · Radomyshl · Zhytomyr · Kyiv · Israel',
        titleMain: 'Both Sides of the ',
        titleEm: 'Family Ledger',
        lead: 'Tracing the maternal Strigevsky, Badun, Gutnik & Rabbi Shimon Tesler lines alongside the paternal Demchenko, Pismenko & Korol lines — distinguishing verified primary records from collaborative trees and family memory.',
      },
      gallery: {
        eyebrow: 'Primary Photographs & Archival Manuscripts',
        titleMain: 'Artifacts & ',
        titleEm: 'Archival Gallery',
        lead: 'Including the 1927 studio portrait from V. B. Grzhibovsky in Radomyshl (with reverse stamp transcription), pre-war synagogues, the Teteriv River, and 1628–1683 Korostyshiv charters.',
      },
      map: {
        eyebrow: 'Geography & Historical Migration',
        titleMain: 'Geography & ',
        titleEm: 'Migration Atlas',
        lead: 'Mapping the ~22 km Teteriv River corridor between Korostyshiv and Radomyshl, the historic Radomysl uyezd archives, Kyiv, and contemporary family life in Israel.',
      },
      timeline: {
        eyebrow: 'Dual-Track Chronology · 1602–2025',
        titleMain: 'Four Centuries of ',
        titleEm: 'Context',
        lead: 'Interleaving documented family milestones with pivotal historical events across Kiev Governorate, the Pale of Settlement, the 1919 pogroms, the Holocaust, and late-20th-century Aliyah.',
      },
      mysteries: {
        eyebrow: 'Open Archival Questions & Primary Records',
        titleMain: 'Open Mysteries & ',
        titleEm: 'Research Roadmap',
        lead: 'Direct links to surviving digitized Ukrainian archive books — including the 1907 Korostyshiv Jewish birth register, the 1908 Crown Rabbi dossier, and verified Yad Vashem leads.',
      },
    },
    stats: { individuals: 'Individuals', surnames: 'Surnames', artifacts: 'Artifacts', mysteries: 'Mysteries' },
    treeModes: { family: 'Family View', pedigree: 'Pedigree (8 Gen)', fan: 'Radial Fan', list: 'Directory' },
    inspect1927Btn: 'Inspect 1927 Radomyshl Photo',
    footerLeftTitle: 'Strigevsky & Demchenko Family Archive',
    footerLeftBody: 'Compiled from family GEDCOM (28 Dec 2026) & public historical archives (TsDIAK, DAKO, Yad Vashem, ANU, YIVO, Wikimedia Commons).',
    footerRight: 'Press ⌘K / Ctrl+K to search · Evidence tiers explicitly distinguished',
    evidenceFull: {
      primary: 'Verified · Primary',
      secondary: 'Secondary / Geni',
      family: 'Family Memory',
      hypothesis: 'Hypothesis',
    },
    evidenceCompact: { primary: 'Verified', secondary: 'Geni', family: 'Family', hypothesis: 'Lead' },
    branches: {
      Strigevsky: 'Strigevsky',
      Tesler: 'Tesler',
      Gutnik: 'Gutnik',
      Badun: 'Badun',
      Bezman: 'Bezman',
      Nizovsky: 'Nizovsky',
      Kamenetsky: 'Kamenetsky',
      Dunayevsky: 'Dunayevsky',
      Litvak: 'Litvak',
      Demchenko: 'Demchenko',
      Pismenko: 'Pismenko',
      Korol: 'Korol',
    },
    sides: { paternal: 'Paternal', maternal: 'Maternal', both: 'Both Sides', collateral: 'Collateral' },
    familyView: {
      focusedOn: 'Focused on',
      clickHint: 'Click any card for dossier · Double-click to recenter',
      resetRoot: 'Reset to Rashel',
      gen4: 'Generation IV · Great-Grandparents',
      gen3: 'Generation III · Grandparents (Both Sides)',
      gen2: 'Generation II · Parents, Aunts & Uncles',
      gen1: 'Generation I · Focus, Siblings & Cousins',
      paternalSide: 'Paternal Side · Demchenko & Pismenko',
      maternalSide: 'Maternal Side · Strigevsky & Gutnik',
      paternalAuntUncle: 'Paternal Aunt/Uncle',
      maternalAuntUncle: 'Maternal Aunt/Uncle',
      father: 'Father',
      mother: 'Mother',
      sibling: 'Sibling',
      spouse: 'Spouse',
      cousin: (side) => `1st Cousin (${side === 'paternal' ? 'paternal' : 'maternal'})`,
      children: (n) => `Children (${n})`,
      extendedBand: 'Extended Branches · Great-Aunts, Great-Uncles & Collateral Lines',
      teslerClanTitle: 'Tesler Clan — 12 Siblings of Raisa (Rachel) Tesler Gutnik (children of Rabbi Shimon Tesler of Korostyshiv)',
      collateralTitle: 'Strigevsky · Kamenetsky · Demchenko/Pismenko · Gutnik–Dunayevsky–Litvak Collateral Relatives',
      dragHint: 'Drag canvas to pan · Ctrl/⌘ + scroll to zoom',
      deceased: 'Deceased',
      rabbiTag: '· Rabbi',
      cardTooltip: (name) => `${name} — Click for dossier, double-click to recenter`,
    },
    pedigreeView: {
      generations: (n) => `${n} Generations`,
      knownAncestors: 'Known ancestors:',
      dashedHint: 'Dashed slots indicate unresearched lines pointing to target Ukrainian archives',
      genShort: (n) => `GEN ${n}`,
      hints: {
        demchenko: 'Target: Demchenko church/civil',
        pismenko: 'Target: Pismenko records',
        strigevsky: 'Target: DAKO 280-2-641 / Badun',
        tesler: 'Target: TsDIAK 1167 / DAKO 280',
      },
    },
    fanView: {
      rings: (n) => `${n} Rings`,
      fan180: '180° Fan',
      arc250: '250° Arc',
      paternalArc: '← PATERNAL (DEMCHENKO / PISMENKO)',
      maternalArc: 'MATERNAL (STRIGEVSKY / TESLER) →',
      inspectingAncestor: 'Inspecting Ancestor',
      rootPerson: 'Root Person',
      openDossier: 'Open Full Dossier',
      fanLegend: 'Fan Legend',
      legendPrimary: 'Primary record / photo verified',
      legendSecondary: 'Geni World Family Tree / secondary',
      legendFamily: 'Family memory (awaiting vital scan)',
      legendOpen: 'Open ancestral research slot',
      bornShort: 'b.',
    },
    directory: {
      evidenceLabel: 'Evidence:',
      allLevels: 'All levels',
      sortLabel: 'Sort:',
      sortGen: 'Generation (Oldest → Youngest)',
      sortName: 'Alphabetical',
      sortBranch: 'Surname Branch',
      showing: (shown, total) => `Showing ${shown} of ${total} people`,
      allBranches: 'All Branches',
      matrixTitle: 'Surname Spelling & Etymology Matrix',
      matrixSub: (n) => `Hebrew · Yiddish · Cyrillic · Polish · Latin (${n} branches)`,
      colPerson: 'Person',
      colBranch: 'Branch',
      colSide: 'Side',
      colDates: 'Dates',
      colRole: 'Role / Notes',
      colEvidence: 'Evidence',
      statusRecords: 'Records',
      statusRegional: 'Regional Lead',
      statusFamily: 'Family Only',
      dataFlagNoted: 'Data flag noted',
      artifactsLinked: (n) => `${n} artifact${n > 1 ? 's' : ''} linked`,
    },
    drawer: {
      photoCaption: '1927 Studio Portrait, Radomyshl · Click to inspect in Lightbox',
      birth: 'Birth',
      death: 'Death',
      unknown: 'Unknown',
      deceased: 'Deceased',
      living: 'Living / unrecorded',
      occupation: 'Occupation / Title',
      originalLabel: 'Original:',
      centerTree: (name) => `Center Tree on ${name}`,
      dataFlagTitle: 'Archival Data Flag:',
      biographicalNote: 'Biographical Note',
      familyConnections: 'Family Connections',
      linkedArtifacts: (n) => `Linked Artifacts (${n})`,
      researchNotes: 'Research Notes',
      sourcesTitle: (n) => `Sources & Citations (${n})`,
      translationLabel: 'Translation:',
      openSource: 'Open source',
      marriedShort: 'm.',
      relFather: 'Father',
      relMother: 'Mother',
      relSpouse: 'Spouse',
      relSibling: 'Sibling',
      relChild: 'Child',
      relAuntUncle: (side) => `${side === 'paternal' ? 'Paternal' : 'Maternal'} Aunt/Uncle`,
      defaultGeniStory: (branch) =>
        `Recorded in the ${branch} branch via the MyHeritage–Geni World Family Tree match. No primary civil or vital register scan is attached yet; verify exact dates and birthplace in Korostyshiv / Radomyshl archival collections.`,
      defaultFamilyStory: (branch) =>
        `Recorded in the ${branch} branch from the exported family tree. Additional dates, patronymics, and town records can be added as family memory and archives are gathered.`,
    },
    gallery: {
      all: 'All',
      categories: {
        'Family Photograph': 'Family Photograph',
        'Studio Stamp': 'Studio Stamp',
        'Archival Document': 'Archival Document',
        'Synagogue & Town': 'Synagogue & Town',
        Landscape: 'Landscape',
      },
      originalTranscription: 'Original Transcription',
      translationHeading: 'Translation',
      citationHeading: 'Archival Citation & Provenance',
      viewRecord: 'View Archival Record',
      linkedPeople: 'Linked People',
      searchPlaceholder: 'Search scans, handwriting, names, places…',
      markedFindings: (n) => `${n} marked`,
      highlightsOn: 'Highlights ON',
      highlightsOff: 'Highlights OFF',
      findingsHeading: 'Marked Findings on This Scan',
      facesHeading: 'Tagged People in Photo',
      verifiedTag: 'Verified against scan',
      candidateTag: 'Candidate — verify with family',
      viewProfile: 'Open profile →',
      shareLink: 'Copy direct link',
      copiedLink: 'Link copied!',
      textSizeToggle: 'Toggle larger text (Aa)',
      noMatches: 'No matching scans or transcriptions.',
    },
    map: {
      fullArc: 'Full Migration Arc (Ukraine → Israel)',
      zoomRadomysl: 'Zoom: Radomysl Uyezd Shtetls',
      legendDoc: 'Documented Line',
      legendBoth: 'Both Sides / Modern',
      legendRegional: 'Regional Lead / Archive',
      viewArtifact: 'View Artifact',
    },
    timeline: {
      interleaved: (n) => `Interleaved (${n})`,
      familyEvents: 'Family Events',
      regionalHistory: 'Regional History',
      familyMilestone: 'Family Milestone',
      historicalContext: 'Historical Context',
      familyRecord: 'Family Record',
      openArtifact: 'Open Artifact',
      archivalSource: 'Archival Source',
    },
    mysteries: {
      all: (n) => `All (${n})`,
      solved: 'Verified & Solved',
      high: 'High priority',
      medium: 'Medium',
      lead: 'Research leads',
      resolvedLocally: 'Verified / resolved:',
      priorityBadge: { solved: 'verified & solved', high: 'high priority', medium: 'medium priority', lead: 'research lead' },
      whyItMatters: 'Why it matters:',
      nextSteps: 'Next Research Steps',
      elderQuestions: 'Questions for Living Family Elders',
      directArchives: 'Direct Digitized Archives & Call Numbers',
      markOpen: 'Mark as open',
      markResolved: 'Mark as resolved',
    },
    searchGroups: { People: 'People', Artifacts: 'Artifacts', Places: 'Places', Mysteries: 'Mysteries' },
  },

  he: {
    pageTitle: 'סטריז׳בסקי ודמצ׳נקו — ארכיון תולדות המשפחה',
    brandTitle: 'סטריז׳בסקי ודמצ׳נקו',
    brandSubtitle: 'ארכיון תולדות המשפחה',
    nav: { tree: 'עץ המשפחה', gallery: 'גלריה', map: 'מפה', timeline: 'ציר זמן', mysteries: 'תעלומות' },
    searchBtn: 'חיפוש בארכיון…',
    searchPlaceholder: 'חפשו אנשים (עברית, קירילית, אנגלית), מסמכים, עיירות, תעלומות…',
    dirSearchPlaceholder: 'חיפוש בעברית (טסלר), קירילית (Теслер), אנגלית או פולנית…',
    noSearchResults: (q) => `לא נמצאו רשומות תואמות עבור ״${q}״.`,
    lightMode: 'מצב בהיר',
    darkMode: 'מצב כהה',
    intro: {
      tree: {
        eyebrow: 'קורוסטישיב · רדומישל · ז׳יטומיר · קייב · ישראל',
        titleMain: 'שני צדי ',
        titleEm: 'ספר המשפחה',
        lead: 'תיעוד ענפי האם (סטריז׳בסקי, בדון, גוטניק והרב שמעון טסלר) לצד ענפי האב (דמצ׳נקו, פיסמנקו וקורול) — תוך הפרדה שקופה בין מסמכי מקור מאומתים, אילנות משותפים וזיכרון משפחתי.',
      },
      gallery: {
        eyebrow: 'צילומי מקור וכתבי יד ארכיוניים',
        titleMain: 'פריטים ו',
        titleEm: 'גלריית ארכיון',
        lead: 'כולל דיוקן הסטודיו מ-1927 של הצלם ו. ב. גרז׳יבובסקי מרדומישל (כולל תעתוק החותמת מאחור), תצלום 1944–46, עדות ליליה המלאה ב-PDF, בתי כנסת ורשומות קורוסטישיב מ-1628–1683.',
      },
      map: {
        eyebrow: 'גיאוגרפיה והגירה היסטורית',
        titleMain: 'אטלס גיאוגרפיה ו',
        titleEm: 'נדודים',
        lead: 'מיפוי מסדרון נהר הטטריב (~22 ק״מ) בין קורוסטישיב לרדומישל, קייב, מסלול הפינוי לאוזבקיסטן במלה״ע II וחיי המשפחה בישראל.',
      },
      timeline: {
        eyebrow: 'כרונולוגיה דו-מסלולית · 1602–2025',
        titleMain: 'ארבע מאות שנות ',
        titleEm: 'הקשר היסטורי',
        lead: 'שילוב ציוני הדרך המשפחתיים עם אירועי המפתח של פלך קייב, תחום המושב, פרעות 1919, השואה, הבריחה לאוזבקיסטן והעלייה לישראל.',
      },
      mysteries: {
        eyebrow: 'שאלות מחקר פתוחות ורשומות מקור',
        titleMain: 'תעלומות פתוחות ו',
        titleEm: 'מפת דרכים למחקר',
        lead: 'קישורים ישירים לספרי ארכיונים אוקראיניים סרוקים, קישור Pamyat Naroda של גריגורי גוטניק וקצות חוט מאומתים מיד ושם.',
      },
    },
    stats: { individuals: 'אנשים', surnames: 'שמות משפחה', artifacts: 'פריטים', mysteries: 'תעלומות' },
    treeModes: { family: 'תצוגת משפחה', pedigree: 'אילן אבות (8 דורות)', fan: 'מניפה רדיאלית', list: 'מדריך ושמות' },
    inspect1927Btn: 'צפייה בתצלום רדומישל 1927',
    footerLeftTitle: 'ארכיון משפחות סטריז׳בסקי ודמצ׳נקו',
    footerLeftBody: 'עובד מתוך קובץ ה-GEDCOM המשפחתי (28.12.2026) וארכיונים היסטוריים פומביים (TsDIAK, DAKO, יד ושם, אנו, YIVO, Wikimedia Commons).',
    footerRight: 'לחצו ⌘K / Ctrl+K לחיפוש · רמות האמינות מסומנות במפורש',
    evidenceFull: {
      primary: 'מאומת · מקור ראשוני',
      secondary: 'עץ משני / Geni',
      family: 'זיכרון משפחתי',
      hypothesis: 'השערת מחקר',
    },
    evidenceCompact: { primary: 'מאומת', secondary: 'Geni', family: 'משפחה', hypothesis: 'קצה חוט' },
    branches: {
      Strigevsky: 'סטריז׳בסקי',
      Tesler: 'טסלר',
      Gutnik: 'גוטניק',
      Badun: 'בדון',
      Bezman: 'בזמן',
      Nizovsky: 'ניזובסקי',
      Kamenetsky: 'קמנצקי',
      Dunayevsky: 'דונייבסקי',
      Litvak: 'ליטבק',
      Demchenko: 'דמצ׳נקו',
      Pismenko: 'פיסמנקו',
      Korol: 'קורול',
    },
    sides: { paternal: 'צד האב', maternal: 'צד האם', both: 'שני הצדדים', collateral: 'ענף משיק' },
    familyView: {
      focusedOn: 'מוקד התצוגה:',
      clickHint: 'לחיצה על כרטיס פותחת תיק אישי · לחיצה כפולה ממקדת את העץ',
      resetRoot: 'חזרה לרשל',
      gen4: 'דור ד׳ · סבים רבא וסבתות רבא',
      gen3: 'דור ג׳ · סבים וסבתות (שני הצדדים)',
      gen2: 'דור ב׳ · הורים, דודים ודודות',
      gen1: 'דור א׳ · מוקד העץ, אחים ובני דודים',
      paternalSide: 'צד האב · דמצ׳נקו ופיסמנקו',
      maternalSide: 'צד האם · סטריז׳בסקי וגוטניק',
      paternalAuntUncle: 'דוד/ה מצד האב',
      maternalAuntUncle: 'דוד/ה מצד האם',
      father: 'אב',
      mother: 'אם',
      sibling: 'אח/ות',
      spouse: 'בן/בת זוג',
      cousin: (side) => `בן/בת דוד (${side === 'paternal' ? 'צד האב' : 'צד האם'})`,
      children: (n) => `ילדים (${n})`,
      extendedBand: 'ענפים מורחבים · דודים רבא וקרובים משיקים',
      teslerClanTitle: 'שבט טסלר — 12 אחיה של ראיסה (רחל) טסלר גוטניק (ילדי הרב שמעון טסלר מקורוסטישיב)',
      collateralTitle: 'קרובים בענפי סטריז׳בסקי · קמנצקי · דמצ׳נקו/פיסמנקו · גוטניק–דונייבסקי–ליטבק',
      dragHint: 'גררו להזזת העץ · Ctrl/⌘ + גלילה לזום',
      deceased: 'נפטר/ה',
      rabbiTag: '· רב',
      cardTooltip: (name) => `${name} — לחיצה לתיק אישי, לחיצה כפולה למרכוז`,
    },
    pedigreeView: {
      generations: (n) => `${n} דורות`,
      knownAncestors: 'אבות מתועדים:',
      dashedHint: 'משבצות מקווקוות מצביעות על ענפים פתוחים וארכיונים באוקראינה לבדיקה',
      genShort: (n) => `דור ${n}`,
      hints: {
        demchenko: 'יעד: רישומי דמצ׳נקו',
        pismenko: 'יעד: רישומי פיסמנקו',
        strigevsky: 'יעד: DAKO 280-2-641 / בדון',
        tesler: 'יעד: TsDIAK 1167 / DAKO 280',
      },
    },
    fanView: {
      rings: (n) => `${n} טבעות`,
      fan180: 'מניפת 180°',
      arc250: 'קשת 250°',
      paternalArc: '← צד האב (דמצ׳נקו / פיסמנקו)',
      maternalArc: 'צד האם (סטריז׳בסקי / טסלר) →',
      inspectingAncestor: 'עיון בבן/בת משפחה',
      rootPerson: 'שורש העץ',
      openDossier: 'פתיחת תיק מלא',
      fanLegend: 'מקרא המניפה',
      legendPrimary: 'מקור ראשוני / תצלום מאומת',
      legendSecondary: 'עץ Geni עולמי / מקור משני',
      legendFamily: 'זיכרון משפחתי (ממתין לתעודה)',
      legendOpen: 'משבצת מחקר פתוחה',
      bornShort: 'נ.',
    },
    directory: {
      evidenceLabel: 'ראיה:',
      allLevels: 'כל הרמות',
      sortLabel: 'מיון:',
      sortGen: 'לפי דור (מהעתיק לצעיר)',
      sortName: 'אלפביתי',
      sortBranch: 'לפי שם משפחה',
      showing: (shown, total) => `מציג ${shown} מתוך ${total} בני משפחה`,
      allBranches: 'כל הענפים',
      matrixTitle: 'מטריצת כתיב ואטימולוגיה של שמות המשפחה',
      matrixSub: (n) => `עברית · יידיש · קירילית · פולנית · לטינית (${n} ענפים)`,
      colPerson: 'אדם',
      colBranch: 'ענף',
      colSide: 'צד',
      colDates: 'תאריכים',
      colRole: 'תפקיד / הערות',
      colEvidence: 'אמינות',
      statusRecords: 'יש תיעוד',
      statusRegional: 'קצה חוט אזורי',
      statusFamily: 'זיכרון משפחתי',
      dataFlagNoted: 'סומנה הערת תיקון',
      artifactsLinked: (n) => `${n} פריטים מקושרים`,
    },
    drawer: {
      photoCaption: 'דיוקן סטודיו 1927, רדומישל · לחצו להגדלה',
      birth: 'לידה',
      death: 'פטירה',
      unknown: 'לא ידוע',
      deceased: 'נפטר/ה',
      living: 'חי/ה או לא תועד',
      occupation: 'עיסוק / תואר',
      originalLabel: 'מקור:',
      centerTree: (name) => `מרכז את העץ סביב ${name}`,
      dataFlagTitle: 'הערת ביקורת נתונים:',
      biographicalNote: 'הסיפור הביוגרפי',
      familyConnections: 'קשרי משפחה',
      linkedArtifacts: (n) => `פריטים מקושרים (${n})`,
      researchNotes: 'הערות מחקר',
      sourcesTitle: (n) => `מקורות ומראי מקום (${n})`,
      translationLabel: 'תרגום:',
      openSource: 'פתיחת מקור',
      marriedShort: 'נישואין',
      relFather: 'אב',
      relMother: 'אם',
      relSpouse: 'בן/בת זוג',
      relSibling: 'אח/ות',
      relChild: 'ילד/ה',
      relAuntUncle: (side) => `דוד/ה (${side === 'paternal' ? 'צד האב' : 'צד האם'})`,
      defaultGeniStory: (branch) =>
        `מתועד/ת בענף ${branch} מתוך התאמת אילן היוחסין העולמי של Geni ב-MyHeritage. טרם צורפה סריקת תעודת לידה/נישואין מקורית; מומלץ לאמת תאריכים ומקום לידה בספרי קורוסטישיב ורדומישל.`,
      defaultFamilyStory: (branch) =>
        `מתועד/ת בענף ${branch} מתוך קובץ העץ המשפחתי. ניתן להוסיף תאריכים, שמות אב ועיירות מוצא עם איסוף מידע נוסף מבני המשפחה והארכיונים.`,
    },
    gallery: {
      all: 'הכול',
      categories: {
        'Family Photograph': 'תצלום משפחתי',
        'Studio Stamp': 'חותמת סטודיו',
        'Archival Document': 'מסמך ארכיוני',
        'Synagogue & Town': 'בית כנסת ועיירה',
        Landscape: 'נוף היסטורי',
      },
      originalTranscription: 'תעתוק המקור',
      translationHeading: 'תרגום',
      citationHeading: 'מראה מקום ומקור ארכיוני',
      viewRecord: 'לרשומה בארכיון',
      linkedPeople: 'בני משפחה קשורים',
      searchPlaceholder: 'חיפוש בסריקות, כתב יד, שמות, עיירות…',
      markedFindings: (n) => `${n} סימונים`,
      highlightsOn: 'סימונים פעילים',
      highlightsOff: 'הצג סימונים',
      findingsHeading: 'ממצאים מסומנים במסמך',
      facesHeading: 'דמויות מתויגות בתצלום',
      verifiedTag: 'מאומת מול הסריקה',
      candidateTag: 'מועמד — לאימות משפחתי',
      viewProfile: 'לפרופיל ←',
      shareLink: 'העתק קישור ישיר',
      copiedLink: 'הקישור הועתק!',
      textSizeToggle: 'הגדלת טקסט (Aa)',
      noMatches: 'לא נמצאו סריקות או תעתוקים מתאימים.',
    },
    map: {
      fullArc: 'מסלול הנדודים המלא (אוקראינה → ישראל)',
      zoomRadomysl: 'זום: עיירות נפת רדומישל',
      legendDoc: 'ענף מתועד',
      legendBoth: 'שני הצדדים / הווה',
      legendRegional: 'קצה חוט / ארכיון אזורי',
      viewArtifact: 'צפייה בפריט',
    },
    timeline: {
      interleaved: (n) => `משולב (${n})`,
      familyEvents: 'אירועי משפחה',
      regionalHistory: 'היסטוריה אזורית',
      familyMilestone: 'אבן דרך משפחתית',
      historicalContext: 'הקשר היסטורי',
      familyRecord: 'תיעוד משפחתי',
      openArtifact: 'פתיחת פריט',
      archivalSource: 'מקור ארכיוני',
    },
    mysteries: {
      all: (n) => `הכול (${n})`,
      solved: 'מאומת ונפתר',
      high: 'עדיפות גבוהה',
      medium: 'בינונית',
      lead: 'קצות חוט',
      resolvedLocally: 'מאומת / נפתר:',
      priorityBadge: { solved: 'מאומת ונפתר', high: 'עדיפות גבוהה', medium: 'עדיפות בינונית', lead: 'קצה חוט' },
      whyItMatters: 'למה זה חשוב:',
      nextSteps: 'צעדי המחקר הבאים',
      elderQuestions: 'שאלות לזקני המשפחה',
      directArchives: 'ארכיונים דיגיטליים ומספרי תיקים ישירים',
      markOpen: 'סמן כפתוח',
      markResolved: 'סמן כנפתר',
    },
    searchGroups: { People: 'אנשים', Artifacts: 'פריטים', Places: 'מקומות', Mysteries: 'תעלומות' },
  },

  ru: {
    pageTitle: 'Стрижевские и Демченко — Семейный исторический архив',
    brandTitle: 'Стрижевские и Демченко',
    brandSubtitle: 'Семейный исторический архив',
    nav: { tree: 'Древо', gallery: 'Галерея', map: 'Карта', timeline: 'Хронология', mysteries: 'Загадки' },
    searchBtn: 'Поиск по архиву…',
    searchPlaceholder: 'Поиск людей (русский, иврит, английский), фото, городов, загадок…',
    dirSearchPlaceholder: 'Поиск по-русски (Теслер), на иврите (טסלר), по-английски…',
    noSearchResults: (q) => `По запросу «${q}» ничего не найдено.`,
    lightMode: 'Светлая тема',
    darkMode: 'Тёмная тема',
    intro: {
      tree: {
        eyebrow: 'Коростышев · Радомышль · Житомир · Киев · Израиль',
        titleMain: 'Обе ветви ',
        titleEm: 'семейной летописи',
        lead: 'История материнских родов (Стрижевские, Бадун, Гутник и раввин Шимон Теслер) и отцовских родов (Демченко, Письменко и Король) — с чётким разделением архивных первоисточников, общих древ и семейной памяти.',
      },
      gallery: {
        eyebrow: 'Подлинные фотографии и архивные документы',
        titleMain: 'Артефакты и ',
        titleEm: 'архивная галерея',
        lead: 'Включая студийный портрет 1927 года из Радомышля, портрет 1944–46 гг., полный PDF-файл интервью тёти Лили, довоенные синагоги и описи Коростышева 1628–1683 гг.',
      },
      map: {
        eyebrow: 'География и маршруты миграции',
        titleMain: 'Атлас городов и ',
        titleEm: 'переселений',
        lead: 'Карта коридора вдоль реки Тетерев между Коростышевом и Радомышлем, Киева, эвакуации ВОВ в Узбекистан и современной жизни семьи в Израиле.',
      },
      timeline: {
        eyebrow: 'Двухлинейная хронология · 1602–2025',
        titleMain: 'Четыре века ',
        titleEm: 'исторического контекста',
        lead: 'Семейные события в переплетении с историей Киевской губернии, черты оседлости, погромов 1919 года, Холокоста, эвакуации в Узбекистан и репатриации в Израиль.',
      },
      mysteries: {
        eyebrow: 'Открытые вопросы и оцифрованные архивы',
        titleMain: 'Семейные загадки и ',
        titleEm: 'план поиска',
        lead: 'Прямые ссылки на оцифрованные метрические книги Украины, запись Григория Гутника на «Память народа» и проверенные находки Яд Вашем.',
      },
    },
    stats: { individuals: 'Человек', surnames: 'Фамилий', artifacts: 'Артефактов', mysteries: 'Загадок' },
    treeModes: { family: 'Семейный вид', pedigree: 'Родословная (8 пок.)', fan: 'Веер предков', list: 'Справочник' },
    inspect1927Btn: 'Открыть фото 1927 г. (Радомышль)',
    footerLeftTitle: 'Семейный архив Стрижевских и Демченко',
    footerLeftBody: 'Составлено на основе семейного GEDCOM (28.12.2026) и открытых архивов (ЦГИАК, ГАКО, Яд Вашем, Музей АНУ, YIVO, Викисклад).',
    footerRight: 'Нажмите ⌘K / Ctrl+K для поиска · Уровни достоверности указаны явно',
    evidenceFull: {
      primary: 'Подтверждено · первоисточник',
      secondary: 'Вторичный / Geni',
      family: 'Семейная память',
      hypothesis: 'Гипотеза',
    },
    evidenceCompact: { primary: 'Подтверждено', secondary: 'Geni', family: 'Семья', hypothesis: 'Версия' },
    branches: {
      Strigevsky: 'Стрижевские',
      Tesler: 'Теслер',
      Gutnik: 'Гутник',
      Badun: 'Бадун',
      Bezman: 'Безман',
      Nizovsky: 'Низовские',
      Kamenetsky: 'Каменецкие',
      Dunayevsky: 'Дунаевские',
      Litvak: 'Литвак',
      Demchenko: 'Демченко',
      Pismenko: 'Письменко',
      Korol: 'Король',
    },
    sides: { paternal: 'Линия отца', maternal: 'Линия матери', both: 'Обе линии', collateral: 'Боковая ветвь' },
    familyView: {
      focusedOn: 'В центре древа:',
      clickHint: 'Нажмите на карточку, чтобы открыть историю · Двойной клик — перенести в центр',
      resetRoot: 'Вернуться к Рашель',
      gen4: 'Поколение IV · Прадеды и прабабушки',
      gen3: 'Поколение III · Дедушки и бабушки (обе стороны)',
      gen2: 'Поколение II · Родители, дяди и тёти',
      gen1: 'Поколение I · Центр, братья, сёстры и кузены',
      paternalSide: 'Линия отца · Демченко и Письменко',
      maternalSide: 'Линия матери · Стрижевские и Гутник',
      paternalAuntUncle: 'Тётя / дядя по отцу',
      maternalAuntUncle: 'Тётя / дядя по матери',
      father: 'Отец',
      mother: 'Мать',
      sibling: 'Брат / сестра',
      spouse: 'Супруг(а)',
      cousin: (side) => `Двоюродн. (${side === 'paternal' ? 'по отцу' : 'по матери'})`,
      children: (n) => `Дети (${n})`,
      extendedBand: 'Расширенные ветви · Двоюродные дедушки, бабушки и родня',
      teslerClanTitle: 'Род Теслер — 12 братьев и сестёр Раисы (Рахели) Теслер-Гутник (дети раввина Шимона Теслера из Коростышева)',
      collateralTitle: 'Родственники по ветвям Стрижевских · Каменецких · Демченко/Письменко · Гутник–Дунаевских–Литвак',
      dragHint: 'Перетаскивайте схему мышью · Ctrl/⌘ + колёсико для масштаба',
      deceased: 'Ушёл(а) из жизни',
      rabbiTag: '· Раввин',
      cardTooltip: (name) => `${name} — Нажмите для подробностей, двойной клик — в центр`,
    },
    pedigreeView: {
      generations: (n) => `${n} поколений`,
      knownAncestors: 'Известных предков:',
      dashedHint: 'Пунктирные ячейки — неизученные линии с указанием нужных украинских архивов',
      genShort: (n) => `ПОК. ${n}`,
      hints: {
        demchenko: 'Поиск: метрики Демченко',
        pismenko: 'Поиск: архивы Письменко',
        strigevsky: 'Поиск: ГАКО 280-2-641 / Бадун',
        tesler: 'Поиск: ЦГИАК 1167 / ГАКО 280',
      },
    },
    fanView: {
      rings: (n) => `${n} колец`,
      fan180: 'Веер 180°',
      arc250: 'Дуга 250°',
      paternalArc: '← ОТЦОВСКАЯ ЛИНИЯ (ДЕМЧЕНКО / ПИСЬМЕНКО)',
      maternalArc: 'МАТЕРИНСКАЯ ЛИНИЯ (СТРИЖЕВСКИЕ / ТЕСЛЕР) →',
      inspectingAncestor: 'Просмотр предка',
      rootPerson: 'Корень древа',
      openDossier: 'Открыть полную историю',
      fanLegend: 'Легенда веера',
      legendPrimary: 'Подтверждено архивом / фото',
      legendSecondary: 'Мировое древо Geni / вторичный источник',
      legendFamily: 'Семейная память (ждёт документа)',
      legendOpen: 'Открытая ячейка для поиска',
      bornShort: 'род.',
    },
    directory: {
      evidenceLabel: 'Источник:',
      allLevels: 'Все уровни',
      sortLabel: 'Сортировка:',
      sortGen: 'По поколениям (от старших)',
      sortName: 'По алфавиту',
      sortBranch: 'По фамилии',
      showing: (shown, total) => `Показано ${shown} из ${total} человек`,
      allBranches: 'Все ветви',
      matrixTitle: 'Словарь фамилий: написания и происхождение',
      matrixSub: (n) => `Кириллица · Иврит · Идиш · Польский · Латиница (${n} ветвей)`,
      colPerson: 'Человек',
      colBranch: 'Ветвь',
      colSide: 'Линия',
      colDates: 'Годы жизни',
      colRole: 'Роль / заметки',
      colEvidence: 'Статус',
      statusRecords: 'Есть архивы',
      statusRegional: 'Зацепка в уезде',
      statusFamily: 'Только семья',
      dataFlagNoted: 'Есть примечание',
      artifactsLinked: (n) => `Связано фото/док.: ${n}`,
    },
    drawer: {
      photoCaption: 'Студийный портрет 1927 г., Радомышль · Нажмите для увеличения',
      birth: 'Рождение',
      death: 'Смерть',
      unknown: 'Неизвестно',
      deceased: 'Ушёл(а) из жизни',
      living: 'Жив(а) / не указано',
      occupation: 'Род занятий / титул',
      originalLabel: 'Оригинал:',
      centerTree: (name) => `Показать древо от: ${name}`,
      dataFlagTitle: 'Архивная пометка:',
      biographicalNote: 'История и биография',
      familyConnections: 'Семейные связи',
      linkedArtifacts: (n) => `Связанные артефакты (${n})`,
      researchNotes: 'Заметки исследователя',
      sourcesTitle: (n) => `Источники и ссылки (${n})`,
      translationLabel: 'Перевод:',
      openSource: 'Открыть источник',
      marriedShort: 'брак',
      relFather: 'Отец',
      relMother: 'Мать',
      relSpouse: 'Супруг(а)',
      relSibling: 'Брат / сестра',
      relChild: 'Ребёнок',
      relAuntUncle: (side) => `Тётя / дядя (${side === 'paternal' ? 'по отцу' : 'по матери'})`,
      defaultGeniStory: (branch) =>
        `Записан(а) в ветви «${branch}» по совпадению с мировым древом Geni в MyHeritage. Скан метрической записи пока не прикреплён; точные даты и место рождения предстоит проверить по фондам Коростышева и Радомышля.`,
      defaultFamilyStory: (branch) =>
        `Записан(а) в ветви «${branch}» на основе семейного древа. Даты, отчества и названия городов можно дополнить по воспоминаниям родных и семейным документам.`,
    },
    gallery: {
      all: 'Все',
      categories: {
        'Family Photograph': 'Семейное фото',
        'Studio Stamp': 'Штамп ателье',
        'Archival Document': 'Архивный документ',
        'Synagogue & Town': 'Синагога и город',
        Landscape: 'Пейзаж',
      },
      originalTranscription: 'Оригинальный текст',
      translationHeading: 'Перевод',
      citationHeading: 'Архивная ссылка и происхождение',
      viewRecord: 'Открыть документ в архиве',
      linkedPeople: 'Связанные члены семьи',
      searchPlaceholder: 'Поиск по сканам, рукописям, именам, городам…',
      markedFindings: (n) => `${n} отметок`,
      highlightsOn: 'Отметки ВКЛ',
      highlightsOff: 'Показать отметки',
      findingsHeading: 'Найденные записи на этом скане',
      facesHeading: 'Люди на фотографии',
      verifiedTag: 'Проверено по скану',
      candidateTag: 'Кандидат — проверить с родными',
      viewProfile: 'Открыть профиль →',
      shareLink: 'Скопировать ссылку',
      copiedLink: 'Ссылка скопирована!',
      textSizeToggle: 'Крупный шрифт (Aa)',
      noMatches: 'Подходящих сканов или расшифровок не найдено.',
    },
    map: {
      fullArc: 'Весь маршрут (Украина → Израиль)',
      zoomRadomysl: 'Приблизить: местечки Радомысльского уезда',
      legendDoc: 'Подтверждённая ветвь',
      legendBoth: 'Обе линии / современность',
      legendRegional: 'Архивная зацепка / центр',
      viewArtifact: 'Открыть артефакт',
    },
    timeline: {
      interleaved: (n) => `Все события (${n})`,
      familyEvents: 'Семья',
      regionalHistory: 'История региона',
      familyMilestone: 'Семейная веха',
      historicalContext: 'Исторический контекст',
      familyRecord: 'Семейная запись',
      openArtifact: 'Открыть фото / документ',
      archivalSource: 'Архивный источник',
    },
    mysteries: {
      all: (n) => `Все (${n})`,
      solved: 'Подтверждено',
      high: 'Высокий приоритет',
      medium: 'Средний',
      lead: 'Зацепки',
      resolvedLocally: 'Подтверждено / решено:',
      priorityBadge: { solved: 'подтверждено и решено', high: 'высокий приоритет', medium: 'средний приоритет', lead: 'зацепка' },
      whyItMatters: 'Почему это важно:',
      nextSteps: 'Следующие шаги поиска',
      elderQuestions: 'Вопросы к старшим в семье',
      directArchives: 'Прямые ссылки на оцифрованные дела',
      markOpen: 'Отметить открытой',
      markResolved: 'Отметить решённой',
    },
    searchGroups: { People: 'Люди', Artifacts: 'Артефакты', Places: 'Места', Mysteries: 'Загадки' },
  },
};

// Clean display-name transliteration for collateral GEDCOM members who do not have explicit cyrillicName/hebrewName
const GIVEN_RU: Record<string, string> = {
  Rashel: 'Рашель', Vadim: 'Вадим', Raisa: 'Раиса', Raya: 'Рая', Vladimir: 'Владимир',
  Olga: 'Ольга', Larisa: 'Лариса', Vera: 'Вера', Maxim: 'Максим', Marina: 'Марина',
  Maria: 'Мария', Leonid: 'Леонид', Genya: 'Геня', Oleg: 'Олег', Georgy: 'Георгий',
  Elena: 'Елена', Nastya: 'Настя', Natalia: 'Наталья', Yuri: 'Юрий', Kostya: 'Костя',
  Ivan: 'Иван', Nina: 'Нина', Tamara: 'Тамара', Grigory: 'Григорий', Mark: 'Марк',
  Rachel: 'Рахель', Solomon: 'Соломон', Alexey: 'Алексей', Elizabeth: 'Елизавета',
  Liza: 'Лиза', Shimon: 'Шимон', Dvoyra: 'Двойра', Anatoly: 'Анатолий', Rozaliya: 'Розалия',
  Emil: 'Эмиль', Boris: 'Борис', Tzila: 'Циля', Rebeka: 'Ревекка', Soniya: 'Соня',
  David: 'Давид', Michael: 'Михаил', Naum: 'Наум', Peter: 'Пётр', Shlomo: 'Шломо',
  Rafael: 'Рафаэль', Roza: 'Роза', Anna: 'Анна', Yosif: 'Иосиф', Manya: 'Маня',
  Samuil: 'Самуил', Yanik: 'Яник', Lilya: 'Лиля', Lev: 'Лев', Rostik: 'Ростик',
  Alena: 'Алёна', Gabriel: 'Габриэль', Nikol: 'Николь', Svata: 'Света', Leo: 'Лео',
  Vincent: 'Винсент', Eliot: 'Элиот', Issak: 'Исаак', Hannah: 'Ханна', Dmitry: 'Дмитрий',
  Mila: 'Мила', Jenia: 'Женя', Yoni: 'Йони', Irena: 'Ирена', Liam: 'Лиам', Dana: 'Дана',
  Viktoria: 'Виктория', Nadav: 'Надав', Agam: 'Агам', Alexander: 'Александр', Vlad: 'Влад',
  Valeria: 'Валерия', Andrew: 'Эндрю', Claire: 'Клэр', Bianca: 'Бьянка', Vova: 'Вова',
};

const GIVEN_HE: Record<string, string> = {
  Rashel: 'רשל', Vadim: 'ואדים', Raisa: 'ראיסה', Raya: 'רעיה', Vladimir: 'ולדימיר',
  Olga: 'אולגה', Larisa: 'לריסה', Vera: 'ורה', Maxim: 'מקסים', Marina: 'מרינה',
  Maria: 'מריה', Leonid: 'לאוניד', Genya: 'גניה', Oleg: 'אולג', Georgy: 'גאורגי',
  Elena: 'אלנה', Nastya: 'נסטיה', Natalia: 'נטליה', Yuri: 'יורי', Kostya: 'קוסטיה',
  Ivan: 'איוואן', Nina: 'נינה', Tamara: 'תמרה', Grigory: 'גריגורי', Mark: 'מארק',
  Rachel: 'רחל', Solomon: 'שלמה', Alexey: 'אלכסיי', Elizabeth: 'אליזבטה',
  Liza: 'ליזה', Shimon: 'שמעון', Dvoyra: 'דבורה', Anatoly: 'אנטולי', Rozaliya: 'רוזליה',
  Emil: 'אמיל', Boris: 'בוריס', Tzila: 'צילה', Rebeka: 'רבקה', Soniya: 'סוניה',
  David: 'דוד', Michael: 'מיכאל', Naum: 'נחום', Peter: 'פטר', Shlomo: 'שלמה',
  Rafael: 'רפאל', Roza: 'רוזה', Anna: 'אנה', Yosif: 'יוסף', Manya: 'מניה',
  Samuil: 'שמואל', Yanik: 'יאניק', Lilya: 'ליליה', Lev: 'לב', Rostik: 'רוסטיק',
  Alena: 'אלונה', Gabriel: 'גבריאל', Nikol: 'ניקול', Svata: 'סווטה', Leo: 'לאו',
  Vincent: 'וינסנט', Eliot: 'אליוט', Issak: 'יצחק', Hannah: 'חנה', Dmitry: 'דמיטרי',
  Mila: 'מילה', Jenia: 'ז׳ניה', Yoni: 'יוני', Irena: 'אירנה', Liam: 'ליאם', Dana: 'דנה',
  Viktoria: 'ויקטוריה', Nadav: 'נדב', Agam: 'אגם', Alexander: 'אלכסנדר', Vlad: 'ולאד',
  Valeria: 'ולריה', Andrew: 'אנדרו', Claire: 'קלייר', Bianca: 'ביאנקה', Vova: 'וובה',
};

const SURN_RU: Record<string, string> = {
  Strigevsky: 'Стрижевский', Tesler: 'Теслер', Gutnik: 'Гутник', Badun: 'Бадун',
  Bezman: 'Безман', Nizovsky: 'Низовский', Kamenetsky: 'Каменецкий',
  Dunayevsky: 'Дунаевский', Litvak: 'Литвак', Demchenko: 'Демченко',
  Pismenko: 'Письменко', Korol: 'Король',
};

const SURN_RU_F: Record<string, string> = {
  Strigevsky: 'Стрижевская', Nizovsky: 'Низовская', Kamenetsky: 'Каменецкая', Dunayevsky: 'Дунаевская',
};

const SURN_HE: Record<string, string> = {
  Strigevsky: 'סטריז׳בסקי', Tesler: 'טסלר', Gutnik: 'גוטניק', Badun: 'בדון',
  Bezman: 'בזמן', Nizovsky: 'ניזובסקי', Kamenetsky: 'קמנצקי',
  Dunayevsky: 'דונייבסקי', Litvak: 'ליטבק', Demchenko: 'דמצ׳נקו',
  Pismenko: 'פיסמנקו', Korol: 'קורול',
};

export function translateNameToken(name: string, sex: 'M' | 'F' | 'U', lang: Lang): string {
  if (lang === 'en') return name;
  const gMap = lang === 'ru' ? GIVEN_RU : GIVEN_HE;
  const sMap = lang === 'ru' ? SURN_RU : SURN_HE;
  return name
    .replace(/\bRabbi\b/g, lang === 'ru' ? 'Раввин' : 'הרב')
    .replace(/\bnée\b/g, lang === 'ru' ? 'урожд.' : 'לבית')
    .replace(/[A-Za-z]+/g, (tok) => {
      if (lang === 'ru' && sex === 'F' && SURN_RU_F[tok]) return SURN_RU_F[tok];
      if (sMap[tok]) return sMap[tok];
      if (gMap[tok]) return gMap[tok];
      return tok;
    });
}
