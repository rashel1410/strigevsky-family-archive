import rawData from './gedcom_raw.json';
import { BranchKey, EvidenceLevel, FamilyUnit, Person, Side, SourceRef } from '../types';

interface RawIndi {
  id: string;
  rawName: string;
  given: string;
  surname: string;
  marriedName: string;
  sex: string;
  birthDate: string;
  deathDate: string;
  deceased: boolean;
  occupation: string;
  fams: string[];
  famc: string | null;
  geniUrl: string | null;
  geniId: string | null;
  hasPhoto: boolean;
  updated: string;
}

interface RawFam {
  id: string;
  husb: string | null;
  wife: string | null;
  children: string[];
  marriageDate: string;
  deathOfSpouse: boolean;
}

const RAW_INDIS = rawData.individuals as Record<string, RawIndi>;
const RAW_FAMS = rawData.families as Record<string, RawFam>;

export const FAMILIES: Record<string, FamilyUnit> = Object.fromEntries(
  Object.entries(RAW_FAMS).map(([id, f]) => [
    id,
    {
      id,
      husb: f.husb,
      wife: f.wife,
      children: f.children,
      marriageDate: f.marriageDate || undefined,
      deathOfSpouse: f.deathOfSpouse || undefined,
    },
  ])
);

const BRANCH_MAP: Record<string, { branch: BranchKey; side: Side }> = {
  // Core
  I500003: { branch: 'Strigevsky', side: 'both' },
  I500001: { branch: 'Demchenko', side: 'paternal' },
  I500002: { branch: 'Strigevsky', side: 'maternal' },
  // Paternal Demchenko / Pismenko / Korol
  I500004: { branch: 'Demchenko', side: 'paternal' },
  I500005: { branch: 'Pismenko', side: 'paternal' },
  I500006: { branch: 'Demchenko', side: 'paternal' },
  I500009: { branch: 'Pismenko', side: 'paternal' },
  I500010: { branch: 'Pismenko', side: 'paternal' },
  I500011: { branch: 'Demchenko', side: 'paternal' },
  I500012: { branch: 'Demchenko', side: 'paternal' },
  I500013: { branch: 'Demchenko', side: 'paternal' },
  I500014: { branch: 'Demchenko', side: 'paternal' },
  I500015: { branch: 'Demchenko', side: 'paternal' },
  I500016: { branch: 'Demchenko', side: 'paternal' },
  I500017: { branch: 'Demchenko', side: 'paternal' },
  I500018: { branch: 'Demchenko', side: 'paternal' },
  I500019: { branch: 'Demchenko', side: 'paternal' },
  I500020: { branch: 'Demchenko', side: 'paternal' },
  I500021: { branch: 'Korol', side: 'paternal' },
  I500022: { branch: 'Korol', side: 'paternal' },
  I500023: { branch: 'Pismenko', side: 'paternal' },
  I500024: { branch: 'Pismenko', side: 'paternal' },
  I500025: { branch: 'Pismenko', side: 'paternal' },
  I500026: { branch: 'Pismenko', side: 'paternal' },
  // Maternal Strigevsky / Badun
  I500007: { branch: 'Strigevsky', side: 'maternal' },
  I500028: { branch: 'Strigevsky', side: 'maternal' },
  I500029: { branch: 'Badun', side: 'maternal' },
  I500032: { branch: 'Strigevsky', side: 'maternal' },
  I500033: { branch: 'Strigevsky', side: 'maternal' },
  I500034: { branch: 'Badun', side: 'maternal' },
  I500035: { branch: 'Badun', side: 'maternal' },
  I500038: { branch: 'Strigevsky', side: 'maternal' },
  I500039: { branch: 'Strigevsky', side: 'maternal' },
  // Maternal Gutnik & blended lines
  I500008: { branch: 'Gutnik', side: 'maternal' },
  I500027: { branch: 'Gutnik', side: 'maternal' },
  I500081: { branch: 'Gutnik', side: 'collateral' },
};

interface EnrichMeta {
  displayName?: string;
  maidenName?: string;
  marriedName?: string;
  cyrillicName?: string;
  hebrewName?: string;
  occupation?: string;
  occupationOriginal?: string;
  birthPlace?: string;
  deathPlace?: string;
  evidence?: EvidenceLevel;
  story?: string;
  notes?: string[];
  dataFlag?: string;
  extraSources?: SourceRef[];
  artifactIds?: string[];
  placeIds?: string[];
  photo?: string;
}

const ENRICH: Record<string, EnrichMeta> = {
  I500003: {
    displayName: 'Rashel Strigevsky',
    cyrillicName: 'Рашель Стрижевская',
    hebrewName: 'רחל סטריז׳בסקי',
    birthPlace: 'Family record (exact city pending)',
    evidence: 'family',
    story:
      'Central root of this archive, born in 1999 to Vadim Strigevsky (Demchenko) and Raisa (Raya) Strigevsky. Unites two distinct lineages: her paternal Ukrainian Demchenko–Pismenko ancestry and her maternal Strigevsky–Badun–Gutnik–Tesler heritage tracing back to Korostyshiv and Radomyshl in northern Ukraine.',
    notes: ['Private email omitted from the public archive for privacy.'],
    placeIds: ['israel', 'kyiv'],
  },
  I500001: {
    displayName: 'Vadim Strigevsky (Demchenko)',
    cyrillicName: 'Вадим Стрижевский (Демченко)',
    evidence: 'family',
    story:
      'Son of Vladimir Demchenko and Olga (née Pismenko). Married Raisa (Raya) Strigevsky; carries the Strigevsky family surname alongside his birth surname Demchenko.',
    notes: ['Clarify exact year and reason for adopting the Strigevsky surname for the family history narrative.'],
    placeIds: ['israel', 'kyiv'],
  },
  I500002: {
    displayName: 'Raisa (Raya) Strigevsky',
    cyrillicName: 'Раиса (Рая) Стрижевская',
    hebrewName: 'ראיסה (רעיה) סטריז׳בסקי',
    evidence: 'family',
    story:
      'Daughter of Vladimir Strigevsky and Vera (née Gutnik). Likely named in loving memory of her maternal grandmother Raisa (Rachel) Gutnik née Tesler (1907–1961), preserving the traditional Ashkenazi naming custom.',
    placeIds: ['israel', 'kyiv'],
  },
  I500004: {
    displayName: 'Vladimir Demchenko',
    cyrillicName: 'Владимир Демченко',
    evidence: 'family',
    story: 'Paternal grandfather. Son of Maxim Demchenko and Maria. Married Olga Pismenko and had two children: Vadim and Larisa (Korol).',
    notes: ['Birth year, patronymic ("Maximovich"), and Ukrainian birthplace needed to unlock pre-1917 church/civil records.'],
    placeIds: ['kyiv'],
  },
  I500005: {
    displayName: 'Olga Demchenko (née Pismenko)',
    maidenName: 'Pismenko',
    cyrillicName: 'Ольга Демченко (Письменко)',
    evidence: 'family',
    story: 'Paternal grandmother. Daughter of Maxim Pismenko and Marina. Sister of Ivan Pismenko.',
    notes: ['Birth year, patronymic, and hometown needed for archival lookup.'],
    placeIds: ['kyiv'],
  },
  I500006: {
    displayName: 'Larisa Korol (née Demchenko)',
    maidenName: 'Demchenko',
    cyrillicName: 'Лариса Король (Демченко)',
    evidence: 'family',
    story: 'Paternal aunt. Daughter of Vladimir Demchenko and Olga Pismenko; married Yuri Korol and had son Kostya.',
  },
  I500007: {
    displayName: 'Vladimir Strigevsky',
    cyrillicName: 'Владимир Стрижевский',
    evidence: 'family',
    story: 'Maternal grandfather. Son of Mark Strigevsky and Maria (née Badun). Married Vera Gutnik.',
    notes: ['Obtaining Vladimir’s birth certificate will supply Mark Strigevsky’s patronymic and Maria Badun’s birthplace.'],
    placeIds: ['kyiv', 'radomyshl'],
  },
  I500008: {
    displayName: 'Vera Strigevsky (née Gutnik)',
    maidenName: 'Gutnik',
    cyrillicName: 'Вера Стрижевская (Гутник)',
    evidence: 'family',
    story: 'Maternal grandmother. Daughter of Grigory Gutnik and Raisa (Rachel) Tesler (1907–1961). Sister of Lilya Kamenetsky (b. 7 Oct 1937).',
    placeIds: ['kyiv', 'zhytomyr'],
  },
  I500009: {
    displayName: 'Maxim Pismenko',
    cyrillicName: 'Максим Письменко',
    evidence: 'family',
    story: 'Paternal great-grandfather on the Pismenko line. Married Marina; father of Olga (Demchenko) and Ivan Pismenko. Surname Pismenko is a classic Ukrainian surname deriving from "scribe / literate person."',
    notes: ['Check Kiev Governorate WWI lists (SVRT) and regional ZAGS records once village/uyezd is confirmed.'],
    placeIds: ['kyiv'],
  },
  I500011: {
    displayName: 'Maxim Demchenko',
    cyrillicName: 'Максим Демченко',
    evidence: 'family',
    story: 'Paternal great-grandfather. Married Maria; father of Vladimir, Leonid, and Larisa Demchenko. Surname Demchenko derives from the Ukrainian patronymic suffix -enko ("son of Dema / Demyan").',
    notes: ['Search DAZhO filtration files (R-5013) once birth town and dates are gathered.'],
    placeIds: ['kyiv'],
  },
  I500018: {
    displayName: 'Elena Demchenko',
    cyrillicName: 'Елена Демченко',
    evidence: 'family',
    dataFlag: 'Original GEDCOM _MARNM spelled "Denchenko" — standardized here to Demchenko.',
  },
  I500027: {
    displayName: 'Grigory Gutnik',
    cyrillicName: 'Григорий Гутник',
    evidence: 'secondary',
    story:
      'Maternal great-grandfather. Married Raisa (Rachel) Tesler (1907–1961), with whom he had Vera (Strigevsky) and Lilya (Kamenetsky, b. 1937). Also recorded married to Hannah (whose children Dmitry Dunayevsky and Larisa Litvak appear in the tree). The surname Gutnik ("glassworker") is strongly documented in Radomyshl and Chernobyl within Radomysl uyezd (1834 & 1850 Revision Lists).',
    notes: [
      'Awaiting Grigory’s patronymic and birth town to connect him to the 1834/1850 Radomyshl Gutnik households (DAKO 280-2-641 / 280-2-1000).',
      'Do not confuse with the unrelated Kiev/Crimea Grigory Gutnik featured in the Centropa archive (1910–1990s).',
    ],
    placeIds: ['radomyshl', 'korostyshiv', 'chernobyl', 'zhytomyr'],
    artifactIds: ['art-radomyshl-stamp-1927', 'art-radomyshl-synagogue'],
    extraSources: [
      {
        id: 'src-dako-1850-gutnik',
        title: '1850 Radomysl Revision List Summary (Gutnik ×2)',
        repository: 'DAKO (via Russian Jewish Roots)',
        callNumber: 'Fund 280, op. 2, del. 1000',
        date: '20 Oct 1850',
        url: 'http://russianjewishroots.blogspot.com/2019/02/',
        type: 'revision-list',
        note: 'Regional surname presence only; direct descent from these specific households is not yet proven.',
      },
      {
        id: 'src-dako-1834-gutnik',
        title: '1834 Radomysl Uyezd Revision List Index (Gutnik artisans)',
        repository: 'DAKO (via J-Roots)',
        callNumber: 'Fund 280, op. 2, del. 641',
        date: '1834',
        url: 'https://forum.j-roots.info/viewtopic.php?t=4396',
        type: 'revision-list',
        note: 'Lists Gutnik among both craftsmen (цеховые) and townspeople (мещане) in Radomyshl & Chernobyl.',
      },
    ],
  },
  I500028: {
    displayName: 'Mark Strigevsky',
    cyrillicName: 'Марк Стрижевский',
    evidence: 'secondary',
    story:
      'Maternal great-grandfather. Son of Solomon and Olga Strigevsky; brother of Anatoly and Maria. Married Maria Badun; father of Vladimir Strigevsky. Familio & J-Roots indexes place the Strigevsky surname in Radomyshl (including an 1888 birth) and the variant Strizhavsky (Стрижавский) in 1834 Korostyshiv.',
    placeIds: ['radomyshl', 'korostyshiv', 'kyiv'],
    artifactIds: ['art-radomyshl-synagogue', 'art-teteriv-1905'],
    extraSources: [
      {
        id: 'src-familio-strigevsky',
        title: 'Historical Strigevsky Distribution (incl. 1888 Radomysl)',
        repository: 'Familio Surname Archive',
        url: 'https://familio.org/surnames/c9b45d21-7151-4aab-8046-dc88f40612a4',
        type: 'historical-reference',
        note: 'Corroborates regional surname presence in Radomyshl; direct individual link pending verification.',
      },
    ],
  },
  I500029: {
    displayName: 'Maria Strigevsky (née Badun)',
    maidenName: 'Badun',
    cyrillicName: 'Мария Стрижевская (Бадун)',
    evidence: 'secondary',
    story: 'Maternal great-grandmother. Daughter of Alexey Badun and Elizabeth (Liza) Badun. Wife of Mark Strigevsky and mother of Vladimir Strigevsky.',
    placeIds: ['zhytomyr', 'kyiv'],
  },
  I500030: {
    displayName: 'Raisa (Rachel) Gutnik (née Tesler)',
    maidenName: 'Tesler',
    marriedName: 'Gutnik',
    cyrillicName: 'Раиса (Рахель) Гутник (Теслер)',
    hebrewName: 'ראיסה (רחל) גוטניק (טסלר)',
    birthPlace: 'Korostyshiv, Ukraine (probable)',
    evidence: 'primary',
    photo: './media/img_3104.jpg',
    story:
      'Maternal great-grandmother and anchor of the primary historical discovery in this archive. Born in 1907 — daughter of Rabbi Shimon Tesler of Korostyshiv and Vera (Dvoyra) Tesler, one of 13 siblings. In 1927, at age 20, she was photographed alongside a young woman (likely a sister) at V. Grzhibovsky’s photography studio in nearby Radomyshl (negative № 5). Married Grigory Gutnik; mother of Vera (Strigevsky) and Lilya (Kamenetsky, b. 1937). Passed away in 1961.',
    notes: [
      'Digitized 1907 Korostyshiv Jewish birth book (TsDIAK 1167-1-349) survives online — top research target!',
      'Photo IMG_3104 is linked to Raisa; confirming which of the two women is Raisa vs. her sister remains an open mystery.',
    ],
    artifactIds: [
      'art-radomyshl-portrait-1927',
      'art-radomyshl-stamp-1927',
      'art-radomyshl-street',
      'art-radomyshl-synagogue',
      'art-teteriv-1905',
    ],
    placeIds: ['korostyshiv', 'radomyshl', 'zhytomyr'],
    extraSources: [
      {
        id: 'src-photo-1927-front',
        title: 'Studio Portrait of Two Women (IMG_3104 / MH:P500003)',
        repository: 'Family Archive (MyHeritage GEDCOM)',
        date: '1927',
        type: 'primary-photo',
        note: 'Original 1927 photograph attached directly to Raisa (Rachel) Gutnik (Tesler).',
      },
      {
        id: 'src-photo-1927-back',
        title: 'Reverse Studio Stamp — V. Grzhibovsky, Radomyshl',
        repository: 'Family Archive (MyHeritage GEDCOM)',
        callNumber: 'Studio No. 5 / 1927',
        date: '1927',
        type: 'primary-photo',
        originalText: 'ФОТОГРАФИЯ В. ГРЖИБОВСКОГО. Г. РАДОМЫСЛЬ. № 5. 1927 г.',
        translation: 'Photography Studio of V. Grzhibovsky, City of Radomyshl, No. 5, Year 1927.',
      },
      {
        id: 'src-tsdiak-1907',
        title: '1907 Korostyshiv Jewish Community Birth Register',
        repository: 'TsDIAK (via Wikimedia Commons)',
        callNumber: 'Fund 1167, op. 1, del. 349',
        date: '1907',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%A6%D0%94%D0%86%D0%90%D0%9A_1167-1-349_%D0%9C%D0%B5%D1%82%D1%80%D0%B8%D1%87%D0%BD%D0%B0_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D1%94%D0%B2%D1%80%D0%B5%D0%B9%D1%81%D1%8C%D0%BA%D0%BE%D1%97_%D0%B3%D1%80%D0%BE%D0%BC%D0%B0%D0%B4%D0%B8_%D0%BC-%D0%BA%D0%B0_%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D0%B8%D1%88%D1%96%D0%B2_%D0%BF%D1%80%D0%BE_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F_1907.pdf',
        type: 'archive-catalog',
        note: '133-page digitized primary manuscript covering Raisa’s exact birth year. Entry not yet extracted.',
      },
    ],
  },
  I500032: {
    displayName: 'Olga Strigevsky',
    cyrillicName: 'Ольга Стрижевская',
    evidence: 'secondary',
    dataFlag: 'Corrected display: imported Geni/GEDCOM mistakenly encoded Olga as SEX M and Solomon as SEX F.',
    story: 'Maternal 2nd great-grandmother. Wife of Solomon Strigevsky; mother of Mark, Anatoly, and Maria Strigevsky.',
    placeIds: ['radomyshl', 'korostyshiv'],
  },
  I500033: {
    displayName: 'Solomon Strigevsky',
    cyrillicName: 'Соломон Стрижевский',
    hebrewName: 'שלמה סטריז׳בסקי',
    evidence: 'secondary',
    dataFlag: 'Corrected display: imported Geni/GEDCOM mistakenly encoded Solomon as SEX F and Olga as SEX M.',
    story:
      'Maternal 2nd great-grandfather. Father of Mark, Anatoly, and Maria Strigevsky. Possibly linked to the 19th-century Strigevsky / Strizhavsky (Стрижавский) families recorded in Radomysl uyezd and Korostyshiv (DAKO 280-2-641, 1834).',
    placeIds: ['radomyshl', 'korostyshiv'],
    extraSources: [
      {
        id: 'src-dako-1834-strizh',
        title: '1834 Radomysl Revision List — Korostyshiv ("Strizhavsky")',
        repository: 'DAKO (via J-Roots)',
        callNumber: 'Fund 280, op. 2, del. 641, p. 411',
        date: '1834',
        url: 'https://forum.j-roots.info/viewtopic.php?t=4396',
        type: 'revision-list',
        note: 'Spelling variant Стрижавский documented in Korostyshiv townspeople list; direct connection awaits patronymic verification.',
      },
    ],
  },
  I500034: {
    displayName: 'Alexey Badun',
    cyrillicName: 'Алексей Бадун',
    evidence: 'secondary',
    story: 'Maternal 2nd great-grandfather. Married Elizabeth (Liza) Badun; father of Maria Strigevsky née Badun.',
    placeIds: ['zhytomyr'],
  },
  I500035: {
    displayName: 'Elizabeth (Liza) Badun',
    cyrillicName: 'Елизавета (Лиза) Бадун',
    evidence: 'secondary',
    story: 'Maternal 2nd great-grandmother. Married Alexey Badun; mother of Maria Strigevsky née Badun.',
    placeIds: ['zhytomyr'],
  },
  I500036: {
    displayName: 'Rabbi Shimon Tesler',
    cyrillicName: 'Раввин Шимон Теслер',
    hebrewName: 'הרב שמעון טסלר',
    occupation: 'Rabbi in the city of Korostyshiv',
    occupationOriginal: 'רב בעיר קורוסטישיב',
    birthPlace: 'Korostyshiv / Zhytomyr area (probable)',
    evidence: 'secondary',
    story:
      'Maternal 2nd great-grandfather and the earliest documented communal leader in the family tree. The GEDCOM record notes his Hebrew occupation as "רב בעיר קורוסטישיב" — Rabbi in the city of Korostyshiv. Together with Vera (Dvoyra) Tesler, he raised an extraordinary family of 13 children, including Raisa (Rachel) Gutnik (1907–1961).',
    notes: [
      'Published town histories record Shraga Horodetsky (1892), Menachem Bialik (1900s), and Aron-Srul Ratner (1914) as official rabbis — cross-checking DAKO 1-142-526 (1908 Crown Rabbi file) may clarify whether Shimon served as spiritual rabbi (rav) or dayyan.',
      'Note on grandson naming: two grandsons (via sons Boris and David) were named Shimon Tesler after him!',
    ],
    artifactIds: ['art-korostyshiv-1628', 'art-korostyshiv-1683', 'art-radomyshl-synagogue', 'art-market-square'],
    placeIds: ['korostyshiv', 'radomyshl'],
    extraSources: [
      {
        id: 'src-dako-1908-rabbi',
        title: '1908 Dossier: Establishment of Crown Rabbi Office in Korostyshiv',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 1, op. 142, del. 526',
        date: '1908',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf',
        type: 'archive-catalog',
        note: 'Key digitized imperial file to verify community leadership in Korostyshiv.',
      },
      {
        id: 'src-zikaron',
        title: 'Project Zikaron — Korostyshiv Rabbinic & Communal Bibliography',
        repository: 'Touro University Libraries',
        callNumber: 'Locality #94557',
        url: 'https://www.zikaron.tourolib.org/town/94557',
        type: 'historical-reference',
      },
      {
        id: 'src-hebrew-occu',
        title: 'GEDCOM Occupation Entry (Hebrew → English Translation)',
        repository: 'MyHeritage / Geni Import',
        type: 'geni-tree',
        originalText: 'OCCU רב בעיר קורוסטישיב',
        translation: 'Occupation: Rabbi in the city of Korostyshiv',
      },
    ],
  },
  I500037: {
    displayName: 'Vera (Dvoyra) Tesler',
    cyrillicName: 'Вера (Двойра) Теслер',
    hebrewName: 'דבורה טסלר',
    evidence: 'secondary',
    story: 'Maternal 2nd great-grandmother. Wife of Rabbi Shimon Tesler of Korostyshiv and mother of 13 children. Note the classic Russian/Jewish pairing: Hebrew/Yiddish Dvoyra (Deborah) paired with Russian civil name Vera.',
    notes: ['Maiden surname unknown — locating any of her 13 children’s birth or marriage entries in TsDIAK 1167 should reveal it.'],
    placeIds: ['korostyshiv'],
    artifactIds: ['art-korostyshiv-1628', 'art-radomyshl-street'],
  },
  I500068: {
    displayName: 'Lilya Kamenetsky (née Gutnik)',
    maidenName: 'Gutnik',
    cyrillicName: 'Лиля Каменецкая (Гутник)',
    evidence: 'family',
    story:
      'Maternal great-aunt, born 7 October 1937 to Grigory Gutnik and Raisa (Rachel) Tesler. Sister of Vera Strigevsky (Gutnik). Married Lev Kamenetsky (sons Boris and Rostik) and later Issak Kamenetsky.',
    placeIds: ['zhytomyr', 'israel'],
  },
  I500081: {
    displayName: 'Hannah',
    cyrillicName: 'Ханна / Анна',
    evidence: 'family',
    story:
      'Recorded as a second spouse of Grigory Gutnik (F500026) and mother of Dmitry Dunayevsky and Larisa Litvak (fathers not listed in F500027 / F500028). Passed away (date unrecorded).',
  },
};

function inferBranchAndSide(id: string, raw: RawIndi): { branch: BranchKey; side: Side } {
  if (BRANCH_MAP[id]) return BRANCH_MAP[id];
  const full = `${raw.rawName} ${raw.marriedName} ${raw.surname}`.toLowerCase();
  if (full.includes('bezman')) return { branch: 'Bezman', side: 'maternal' };
  if (full.includes('nizovsky')) return { branch: 'Nizovsky', side: 'maternal' };
  if (full.includes('tesler')) return { branch: 'Tesler', side: 'maternal' };
  if (full.includes('kamenetsky')) return { branch: 'Kamenetsky', side: 'maternal' };
  if (full.includes('dunayevsky')) return { branch: 'Dunayevsky', side: 'collateral' };
  if (full.includes('litvak') || id === 'I500096' || id === 'I500097' || id === 'I500098' || id === 'I500099') {
    return { branch: 'Litvak', side: 'collateral' };
  }
  if (full.includes('strigevsky')) return { branch: 'Strigevsky', side: 'maternal' };
  if (full.includes('badun')) return { branch: 'Badun', side: 'maternal' };
  if (full.includes('pismenko')) return { branch: 'Pismenko', side: 'paternal' };
  if (full.includes('korol')) return { branch: 'Korol', side: 'paternal' };
  if (full.includes('demchenko') || full.includes('denchenko')) return { branch: 'Demchenko', side: 'paternal' };
  return { branch: 'Gutnik', side: 'collateral' };
}

function cleanDisplayName(raw: RawIndi): { name: string; given: string; surname: string; maiden?: string } {
  const s = raw.rawName.replace(/\s+/g, ' ').trim();
  const [left, rightPart = ''] = s.split('/');
  const given = (raw.given || left || '').trim();
  const rawSurn = (raw.surname || rightPart.replace(/\//g, '') || '').trim();
  const maidenMatch = rawSurn.match(/\(([^)]+)\)/);
  const maiden = maidenMatch ? maidenMatch[1].trim() : undefined;
  const cleanSurn = rawSurn.replace(/[()]/g, '').trim();

  let displayName = `${given} ${cleanSurn}`.replace(/\s+/g, ' ').trim();
  if (!cleanSurn && raw.marriedName) {
    displayName = `${given} (${raw.marriedName})`.trim();
  }
  if (maiden && raw.marriedName) {
    displayName = `${given} ${raw.marriedName} (née ${maiden})`;
  } else if (maiden && cleanSurn && cleanSurn !== maiden) {
    const outer = cleanSurn.replace(maiden, '').trim();
    if (outer) displayName = `${given} ${outer} (née ${maiden})`;
  } else if (maiden && !raw.marriedName && cleanSurn === maiden) {
    displayName = `${given} ${maiden}`;
  }
  if (given === 'Vadim Strigevsky') {
    return { name: 'Vadim Strigevsky (Demchenko)', given: 'Vadim', surname: 'Strigevsky', maiden: 'Demchenko' };
  }
  if (given === 'Raisa (Raya) Strigevsky') {
    return { name: 'Raisa (Raya) Strigevsky', given: 'Raisa (Raya)', surname: 'Strigevsky' };
  }
  return {
    name: displayName || raw.id,
    given,
    surname: raw.marriedName || cleanSurn.replace(/\s+/g, ' ').trim() || maiden || '—',
    maiden,
  };
}

function parseYear(d: string): number | undefined {
  const m = d.match(/(\d{4})/);
  return m ? Number(m[1]) : undefined;
}

function formatDate(d: string): string | undefined {
  if (!d) return undefined;
  return d
    .replace(/\bOCT\b/i, 'Oct')
    .replace(/\bMAY\b/i, 'May')
    .replace(/\bDEC\b/i, 'Dec')
    .trim();
}

// Compute BFS generation relative to root (I500003)
const GENERATION_MAP: Record<string, number> = { I500003: 0 };
function computeGenerations() {
  const queue: string[] = ['I500003'];
  const visited = new Set<string>(['I500003']);
  while (queue.length > 0) {
    const cur = queue.shift()!;
    const g = GENERATION_MAP[cur];
    const r = RAW_INDIS[cur];
    if (!r) continue;
    if (r.famc && FAMILIES[r.famc]) {
      const f = FAMILIES[r.famc];
      for (const p of [f.husb, f.wife]) {
        if (p && !visited.has(p)) {
          visited.add(p);
          GENERATION_MAP[p] = g + 1;
          queue.push(p);
        }
      }
      for (const c of f.children) {
        if (!visited.has(c)) {
          visited.add(c);
          GENERATION_MAP[c] = g;
          queue.push(c);
        }
      }
    }
    for (const fid of r.fams) {
      const f = FAMILIES[fid];
      if (!f) continue;
      for (const sp of [f.husb, f.wife]) {
        if (sp && !visited.has(sp)) {
          visited.add(sp);
          GENERATION_MAP[sp] = g;
          queue.push(sp);
        }
      }
      for (const c of f.children) {
        if (!visited.has(c)) {
          visited.add(c);
          GENERATION_MAP[c] = g - 1;
          queue.push(c);
        }
      }
    }
  }
}
computeGenerations();

export const PEOPLE_MAP: Record<string, Person> = {};

for (const [id, raw] of Object.entries(RAW_INDIS)) {
  const meta = ENRICH[id] || {};
  const { branch, side } = inferBranchAndSide(id, raw);
  const parsed = cleanDisplayName(raw);
  const sources: SourceRef[] = [
    ...(meta.extraSources || []),
    {
      id: `src-ged-${id}`,
      title: `MyHeritage GEDCOM Export — ${id}`,
      repository: 'Strigevsky Family Tree (Exported 28 Dec 2026)',
      callNumber: `MH:${id}`,
      date: raw.updated ? raw.updated.split(' ').slice(0, 3).join(' ') : undefined,
      type: 'family-gedcom',
      note: 'User-provided starting family record.',
    },
  ];
  if (raw.geniUrl) {
    sources.unshift({
      id: `src-geni-${id}`,
      title: `Geni World Family Tree Profile #${raw.geniId || id}`,
      repository: 'Geni.com (via MyHeritage Person Discovery)',
      callNumber: raw.geniId ? `Item ${raw.geniId}` : undefined,
      url: raw.geniUrl,
      type: 'geni-tree',
      note: 'Collaborative secondary tree record — verify dates and parents against primary civil/metrical registers.',
    });
  }

  const evidence: EvidenceLevel =
    meta.evidence || (raw.geniUrl ? 'secondary' : 'family');

  const occuEng = meta.occupation || (raw.occupation === 'רב בעיר קורוסטישיב' ? 'Rabbi in the city of Korostyshiv' : raw.occupation || undefined);
  const occuOrig = meta.occupationOriginal || (raw.occupation && raw.occupation !== occuEng ? raw.occupation : undefined);

  const defaultStory = raw.geniUrl
    ? `Recorded in the ${branch} branch via the MyHeritage–Geni World Family Tree match. No primary civil or vital register scan is attached yet; verify exact dates and birthplace in Korostyshiv / Radomyshl archival collections.`
    : `Recorded in the ${branch} branch from the exported family tree. Additional dates, patronymics, and town records can be added as family memory and archives are gathered.`;

  PEOPLE_MAP[id] = {
    id,
    name: meta.displayName || parsed.name,
    givenName: parsed.given,
    surname: parsed.surname,
    maidenName: meta.maidenName || parsed.maiden,
    marriedName: raw.marriedName || undefined,
    cyrillicName: meta.cyrillicName,
    hebrewName: meta.hebrewName,
    sex: (raw.sex === 'M' || raw.sex === 'F' ? raw.sex : 'U'),
    birthYear: parseYear(raw.birthDate),
    birthDisplay: formatDate(raw.birthDate),
    birthPlace: meta.birthPlace,
    deathYear: parseYear(raw.deathDate),
    deathDisplay: formatDate(raw.deathDate) || (raw.deceased ? 'Deceased (year unknown)' : undefined),
    deathPlace: meta.deathPlace,
    deceased: raw.deceased,
    occupation: occuEng,
    occupationOriginal: occuOrig,
    branch,
    side,
    evidence,
    generationFromRoot: GENERATION_MAP[id] ?? 0,
    fams: raw.fams,
    famc: raw.famc,
    story: meta.story || defaultStory,
    notes: meta.notes || [],
    dataFlag: meta.dataFlag,
    sources,
    artifactIds: meta.artifactIds || (branch === 'Tesler' && id !== 'I500036' ? ['art-radomyshl-portrait-1927'] : undefined),
    placeIds: meta.placeIds || (branch === 'Tesler' || branch === 'Bezman' || branch === 'Nizovsky' ? ['korostyshiv'] : undefined),
    photo: meta.photo,
  };
}

export const PEOPLE: Person[] = Object.values(PEOPLE_MAP);
export const ROOT_ID = 'I500003';

export function getParents(id: string): { father: Person | null; mother: Person | null; fam: FamilyUnit | null } {
  const p = PEOPLE_MAP[id];
  if (!p || !p.famc || !FAMILIES[p.famc]) return { father: null, mother: null, fam: null };
  const f = FAMILIES[p.famc];
  return {
    father: f.husb ? PEOPLE_MAP[f.husb] || null : null,
    mother: f.wife ? PEOPLE_MAP[f.wife] || null : null,
    fam: f,
  };
}

export function getSpouses(id: string): { spouse: Person; fam: FamilyUnit }[] {
  const p = PEOPLE_MAP[id];
  if (!p) return [];
  const res: { spouse: Person; fam: FamilyUnit }[] = [];
  for (const fid of p.fams) {
    const f = FAMILIES[fid];
    if (!f) continue;
    const spId = f.husb === id ? f.wife : f.husb;
    if (spId && PEOPLE_MAP[spId]) res.push({ spouse: PEOPLE_MAP[spId], fam: f });
  }
  return res;
}

export function getChildren(id: string): Person[] {
  const p = PEOPLE_MAP[id];
  if (!p) return [];
  const ids = new Set<string>();
  for (const fid of p.fams) {
    const f = FAMILIES[fid];
    if (f) f.children.forEach((c) => ids.add(c));
  }
  return Array.from(ids).map((cid) => PEOPLE_MAP[cid]).filter(Boolean);
}

export function getSiblings(id: string): Person[] {
  const p = PEOPLE_MAP[id];
  if (!p || !p.famc || !FAMILIES[p.famc]) return [];
  return FAMILIES[p.famc].children
    .filter((c) => c !== id)
    .map((c) => PEOPLE_MAP[c])
    .filter(Boolean);
}

export function getAuntsUncles(id: string): { person: Person; side: 'paternal' | 'maternal' }[] {
  const { father, mother } = getParents(id);
  const res: { person: Person; side: 'paternal' | 'maternal' }[] = [];
  if (father) {
    for (const s of getSiblings(father.id)) res.push({ person: s, side: 'paternal' });
  }
  if (mother) {
    for (const s of getSiblings(mother.id)) res.push({ person: s, side: 'maternal' });
  }
  return res;
}

export function getCousins(id: string): { person: Person; side: 'paternal' | 'maternal'; parentName: string }[] {
  const res: { person: Person; side: 'paternal' | 'maternal'; parentName: string }[] = [];
  const seen = new Set<string>();
  for (const au of getAuntsUncles(id)) {
    for (const c of getChildren(au.person.id)) {
      if (!seen.has(c.id)) {
        seen.add(c.id);
        res.push({ person: c, side: au.side, parentName: au.person.givenName });
      }
    }
  }
  return res;
}

/**
 * Returns map of Ahnentafel index (1 = root, 2 = father, 3 = mother, 4 = FF, 5 = FM, 6 = MF, 7 = MM, ...)
 * to Person for up to maxGen generations.
 */
export function buildAhnentafel(rootId: string, maxGen: number): Map<number, Person> {
  const map = new Map<number, Person>();
  const root = PEOPLE_MAP[rootId];
  if (!root) return map;
  const maxIndex = Math.pow(2, maxGen) - 1;
  map.set(1, root);
  for (let i = 1; i * 2 <= maxIndex; i++) {
    const p = map.get(i);
    if (!p) continue;
    const { father, mother } = getParents(p.id);
    if (father && i * 2 <= maxIndex) map.set(i * 2, father);
    if (mother && i * 2 + 1 <= maxIndex) map.set(i * 2 + 1, mother);
  }
  return map;
}

export const ALL_BRANCHES: BranchKey[] = [
  'Strigevsky',
  'Tesler',
  'Gutnik',
  'Badun',
  'Bezman',
  'Nizovsky',
  'Kamenetsky',
  'Dunayevsky',
  'Litvak',
  'Demchenko',
  'Pismenko',
  'Korol',
];

export const ARCHIVE_STATS = {
  totalPeople: PEOPLE.length,
  totalFamilies: Object.keys(FAMILIES).length,
  totalBranches: new Set(PEOPLE.map((p) => p.branch)).size,
  primaryCount: PEOPLE.filter((p) => p.evidence === 'primary').length,
  secondaryCount: PEOPLE.filter((p) => p.evidence === 'secondary').length,
  familyCount: PEOPLE.filter((p) => p.evidence === 'family').length,
  maxDepth: Math.max(...PEOPLE.map((p) => p.generationFromRoot)) + 1,
};
