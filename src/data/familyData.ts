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

const RAW_INDIS: Record<string, RawIndi> = {
  ...(rawData.individuals as Record<string, RawIndi>),
  I500027: {
    ...(rawData.individuals as Record<string, RawIndi>).I500027,
    famc: 'F500035',
  },
  I500036: {
    ...(rawData.individuals as Record<string, RawIndi>).I500036,
    famc: 'F500036',
  },
  I500037: {
    ...(rawData.individuals as Record<string, RawIndi>).I500037,
    famc: 'F500037',
  },
  I500058: {
    ...(rawData.individuals as Record<string, RawIndi>).I500058,
    famc: 'F500038',
  },
  I500101: {
    id: 'I500101',
    rawName: 'Boris /Gutnik/',
    given: 'Boris',
    surname: 'Gutnik',
    marriedName: '',
    sex: 'M',
    birthDate: '',
    deathDate: '',
    deceased: true,
    occupation: '',
    fams: ['F500035'],
    famc: null,
    geniUrl: null,
    geniId: null,
    hasPhoto: false,
    updated: '28 DEC 2026',
  },
  I500102: {
    id: 'I500102',
    rawName: 'Duvid (David) /Tesler/',
    given: 'Duvid (David)',
    surname: 'Tesler',
    marriedName: '',
    sex: 'M',
    birthDate: '',
    deathDate: '',
    deceased: true,
    occupation: '',
    fams: ['F500036'],
    famc: null,
    geniUrl: null,
    geniId: null,
    hasPhoto: false,
    updated: '28 DEC 2026',
  },
  I500103: {
    id: 'I500103',
    rawName: 'Berko (Boris) //',
    given: 'Berko (Boris)',
    surname: '',
    marriedName: '',
    sex: 'M',
    birthDate: '',
    deathDate: '',
    deceased: true,
    occupation: '',
    fams: ['F500037'],
    famc: null,
    geniUrl: null,
    geniId: null,
    hasPhoto: false,
    updated: '28 DEC 2026',
  },
  I500104: {
    id: 'I500104',
    rawName: 'Barukh /Bezman/',
    given: 'Barukh',
    surname: 'Bezman',
    marriedName: '',
    sex: 'M',
    birthDate: '',
    deathDate: '',
    deceased: true,
    occupation: '',
    fams: ['F500038'],
    famc: null,
    geniUrl: null,
    geniId: null,
    hasPhoto: false,
    updated: '28 DEC 2026',
  },
};
const RAW_FAMS: Record<string, RawFam> = {
  ...(rawData.families as Record<string, RawFam>),
  F500035: {
    id: 'F500035',
    husb: 'I500101',
    wife: null,
    children: ['I500027'],
    marriageDate: '',
    deathOfSpouse: false,
  },
  F500036: {
    id: 'F500036',
    husb: 'I500102',
    wife: null,
    children: ['I500036'],
    marriageDate: '',
    deathOfSpouse: false,
  },
  F500037: {
    id: 'F500037',
    husb: 'I500103',
    wife: null,
    children: ['I500037'],
    marriageDate: '',
    deathOfSpouse: false,
  },
  F500038: {
    id: 'F500038',
    husb: 'I500104',
    wife: null,
    children: ['I500058'],
    marriageDate: '',
    deathOfSpouse: false,
  },
};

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
  I500101: { branch: 'Gutnik', side: 'maternal' },
  I500102: { branch: 'Tesler', side: 'maternal' },
  I500103: { branch: 'Tesler', side: 'maternal' },
  I500104: { branch: 'Bezman', side: 'maternal' },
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
  birthYear?: number;
  birthDisplay?: string;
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
  skipGedcomSource?: boolean;
}

const ENRICH: Record<string, EnrichMeta> = {
  I500003: {
    displayName: 'Rashel Strigevsky',
    cyrillicName: 'Рашель Стрижевская',
    hebrewName: 'רשל סטריז׳בסקי',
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
    displayName: 'Grigory Borisovich Gutnik',
    cyrillicName: 'Григорий Борисович Гутник',
    hebrewName: 'גריגורי בוריסוביץ׳ גוטניק',
    birthYear: 1910,
    birthDisplay: '13 Mar 1910',
    birthPlace: 'Kyiv, Ukrainian SSR',
    occupation: 'Red Army Lieutenant · Chief of Ammunition Workshops (824 AP, 297 SD)',
    evidence: 'primary',
    photo: './media/grigory_gutnik_officer.jpg',
    story:
      'Maternal great-grandfather and Red Army officer — newly verified in FULL through five primary Russian Ministry of Defense (TsAMO RF / Pamyat Naroda) archival documents! Born 13 March 1910 in Kyiv to Boris Gutnik (I500101 — newly added to Generation 4!), Grigory lived before WWII with his wife Rakhil (Raisa) S. Teslya/Tesler (1907–1961) and daughters Vera & Lilya (b. 7 Oct 1937) at Frunze Street 44, apt. 2 in Kyiv’s historic Podil district (modern Kyrylivska St. 44 — ~800 m from Volosskaya St. 31/8!). Inducted into the Red Army on 10 October 1932 via Kyiv City Military Commissariat (Киевский ГВК), he rose through Military Technician 2nd Rank (воентехник 2 ранга), Junior Technician-Lieutenant, and Lieutenant, serving as Chief of Ammunition Supply Workshops in the 824th Artillery Regiment, 297th Rifle Division (1st formation). On 6 October 1941 he was officially reported Missing in Action (TsAMO Fond 58, Op. 818883, Delo 644, Entry № 121; Fond 56, Op. 12220, Delo 52, Entry № 76). Miraculously, he survived — transferring to the Siberian Military District (service record ending May 1942, matching Lilya’s eyewitness testimony that he worked at a Russian weapons factory!) and earning the Medal "For Victory over Germany in the Great Patriotic War 1941–1945." The original 1941 exclusion ledger bears a bold margin stamp — "Отмена пр-з № 0643-59" (Canceled by Order № 0643 of 1959) — alongside a penciled "нет" ("not missing")! Years after Kyiv’s liberation, a family friend outside Lilya’s school gave Raisa his address, and Raisa and Lilya traveled to Russia and reunited with him! Also recorded married to Hannah (F500026, mother of Dmitry Dunayevsky and Larisa Litvak).',
    notes: [
      'PRIMARY ARCHIVE BREAKTHROUGH (2026): Five TsAMO RF documents (including his original officer portrait!) confirmed full patronymic Borisovich (unlocking father Boris Gutnik, I500101!), exact DOB 13 Mar 1910, birthplace Kyiv, pre-war Kyiv Podil home ul. Frunze 44/2 (= modern Kyrylivska St. 44), wife "ТЕСЛЯ Рахиль С." (confirming Rachel, maiden surname Teslya/Tesler, father initial S. = Shimon!), Victory Medal, Siberian Military District (May 1942), and the 1959 MIA cancellation stamp (Отмена пр-з № 0643-59)!',
      'Clerical typo verified: Fond 56-12220-52 p. 13 mistyped his wife as "ТЕСЛЯ Рахим С", whereas the original unit report Fond 58-818883-644 p. 437 clearly reads "ТЕСЛЯ Рахиль С."',
      'Podil neighborhood convergence: ul. Frunze 44/2 is only ~800 m (~10 min walk) from Volosskaya St. 31/8 (Podil), where Yad Vashem #6522848/#6523102 record P. S. & S. S. Tesler before evacuating to Tashkent!',
      'Notice the family naming echo: Lilya Kamenetsky named her eldest son Boris Kamenetsky — echoing her grandfather Boris Gutnik (I500101)!',
      'Do not confuse with the unrelated Kiev/Crimea Grigory Gutnik featured in the Centropa archive (1910–1990s), or the 1937/1938 evacuated children on Yad Vashem.',
    ],
    placeIds: ['kyiv', 'radomyshl', 'korostyshiv', 'chernobyl', 'zhytomyr'],
    artifactIds: [
      'art-grigory-portrait-tsamo',
      'art-tsamo-1941-report',
      'art-tsamo-1959-cancel',
      'art-lilya-testimony-2015',
      'art-raisa-lilya-sister-1940s',
      'art-radomyshl-stamp-1927',
    ],
    extraSources: [
      {
        id: 'src-tsamo-58-818883-644',
        title: 'TsAMO RF Irrevocable Losses Report — Entry № 121 (6 Oct 1941)',
        repository: 'Central Archive of the RF Ministry of Defense (TsAMO) via Pamyat Naroda',
        callNumber: 'Fond 58, Op. 818883, Delo 644, p. 437 (Entry № 121)',
        date: '6 Oct 1941',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        type: 'primary-photo',
        originalText: '121. ГУТНИК Григорий Борисович | В/техн. 2р. | Н-к мастерских б/питания 824 АП 297 СД | 1910 г. рожден. | Киевским ГВК | Пропал без вести 6.10.1941 года | Жена. ТЕСЛЯ Рахиль С. Гор. Киев, ул. Фрунзе № 44 / 2. [Margin pencil: "нет"]',
        translation: '121. GUTNIK Grigory Borisovich | Mil. Tech. 2nd rank | Chief of Ammo Workshops, 824th Art. Regt., 297th Rifle Div. | b. 1910 | Drafted by Kyiv GVK | Missing in action 6 Oct 1941 | Wife: TESLYA Rakhil S., Kyiv, Frunze St. 44/2. [Margin pencil: "no" — confirmed alive].',
      },
      {
        id: 'src-tsamo-56-12220-52',
        title: 'TsAMO RF Officer Exclusion Order & 1959 MIA Cancellation Stamp',
        repository: 'Central Archive of the RF Ministry of Defense (TsAMO) via Pamyat Naroda',
        callNumber: 'Fond 56, Op. 12220, Delo 52, p. 13 (Entry № 76) · Stamp: Отмена пр-з № 0643-59',
        date: '1941 / Canceled 1959',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        type: 'primary-photo',
        originalText: '76. Воентехник 2 ранга ГУТНИК Григорий Борисович – начальник мастерских боепитания 824 арт.полка 297 стр.дивизии. Пропал без вести 6.10.41 г. 1910 г. рождения. Жена – ТЕСЛЯ Рахим [sic: Рахиль] С – г.Киев, ул.Фрунзе, 44/2. [Stamp: Отмена пр-з № 0643-59]',
        translation: '76. Mil. Tech. 2nd Rank GUTNIK Grigory Borisovich — Chief of Ammunition Workshops, 824th Artillery Regiment, 297th Rifle Division. MIA 6 Oct 1941, b. 1910. Wife: TESLYA Rakhil S., Kyiv, Frunze St. 44/2. [Official stamp: CANCELED by Order № 0643 of 1959].',
      },
      {
        id: 'src-tsamo-upk-victory',
        title: 'TsAMO Officer Service Card (УПК) & Victory over Germany Medal',
        repository: 'TsAMO RF Officers File Cabinet (Учётно-послужная картотека)',
        callNumber: 'DOB 13.03.1910 · Service 10.10.1932 – __.05.1942 · Siberian Military District',
        date: '1932–1945',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        type: 'historical-reference',
        note: 'Includes original Red Army officer portrait, exact DOB (13 Mar 1910), birthplace (Kyiv), ranks (воентехник 2 ранга / мл. техник-лейтенант / лейтенант), Siberian Military District, and Medal "For Victory over Germany 1941–1945".',
      },
      {
        id: 'src-lilya-interview-2015-g',
        title: 'Oral History Interview with Great-Aunt Lilya Kamenetsky (PDF)',
        repository: 'Family Archive (Rashel Strigevsky, 1 Dec 2015)',
        date: '1 Dec 2015',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'family-memory',
        note: 'Documents Grigory’s Red Army draft, 6.10.1941 MIA notice, survival at a Russian weapons factory, and post-war reunion with Raisa & Lilya.',
      },
      {
        id: 'src-dako-1850-gutnik',
        title: '1850 Radomysl Revision List Summary (Gutnik ×2)',
        repository: 'DAKO (via Russian Jewish Roots)',
        callNumber: 'Fund 280, op. 2, del. 1000',
        date: '20 Oct 1850',
        url: 'http://russianjewishroots.blogspot.com/2019/02/',
        type: 'revision-list',
        note: 'Regional surname presence only; direct descent from these specific households awaits Kyiv 1910 birth/family verification for Boris Gutnik.',
      },
    ],
  },
  I500028: {
    displayName: 'Mark Strigevsky',
    cyrillicName: 'Марк Стрижевский',
    evidence: 'secondary',
    story:
      'Maternal great-grandfather. Son of Solomon and Olga Strigevsky; brother of Anatoly and Maria. Married Maria Badun; father of Vladimir Strigevsky. Regional archives establish a 111-year Strigevsky presence in Korostyshiv and Radomyshl (1816, 1834, 1862, 1865, 1888, 1897). Targeted Yad Vashem searches returned 0 Shoah victim matches for Mark, Anatoly, or Olga Strizhevsky in Ukraine — consistent with wartime survival or evacuation.',
    notes: [
      'Kyiv’s Babi Yar Memorial Book (kby.kiev.ua) lists four regional Strizhevskaya women (Beila Bentsionovna, Bronislava & Esfir Yefimovna, Ester Lvovna) — kept strictly as Kyiv community context until patronymics are confirmed.',
    ],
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
    cyrillicName: 'Раиса (Рахиль) Гутник (Теслер / Тесля)',
    hebrewName: 'ראיסה (רחל) גוטניק (טסלר)',
    birthPlace: 'Korostyshiv, Ukraine (probable)',
    evidence: 'primary',
    photo: './media/raisa_lilya_sister_1940s.jpg',
    story:
      'Maternal great-grandmother and emotional heart of this archive. Born in 1907 to Rabbi Shimon Tesler of Korostyshiv and Vera (Dvoyra) — one of 13 children. In 1927 (age 20) she sat with her sister Rozaliya (I500040) at V. B. Grzhibovsky’s historic studio in Radomyshl (negative № 5). Newly verified in Red Army primary archives (TsAMO RF, Fond 58-818883-644, Entry № 121): before WWII she is officially recorded under her maiden surname and Hebrew given name as "ТЕСЛЯ Рахиль С." (Rakhil S. Teslya — confirming her Hebrew name Rachel, Ukrainian/Russian surname variant Teslya, and patronymic initial S. for Shimon!), living with her husband Lt. Grigory Borisovich Gutnik (b. 13 Mar 1910, Kyiv) and daughters Vera & Lilya (b. 7 Oct 1937) at Frunze Street 44, apt. 2 in Kyiv’s historic Podil district (modern Kyrylivska St. 44 — ~800 m from Volosskaya St. 31/8!), while working at a building-tools factory. When Grigory was reported Missing in Action on 6 Oct 1941, Raisa evacuated Kyiv with Rozaliya, her ~85-year-old mother Dvoyra, and 4.5-year-old Lilya in freezing cattle cars (~100 per wagon) to Uzbekistan — caring single-handedly for two sisters shot in the head during a German bombardment stop while relatives who remained behind were betrayed and murdered in forest pits. Living in a windowless Uzbekistan barak on oilcake (zhmykh), turnips, and bread coupons, she worked day and night as a hostel cleaner and accountant — letting her 85-year-old mother sleep on the lone iron bed, lovingly refusing Lilya’s kindergarten bread scraps, and turning down a wealthy Polish suitor’s marriage proposal out of unwavering faith that Grigory was alive. Returning to liberated Kyiv (after Nov 6, 1943) to a destroyed home, she shared 2 factory rooms with ~15 relatives (sleeping under a table) and sewed white shoes out of old bedsheets so Lilya could walk to school — until a family friend brought news that Grigory was alive at a Russian weapons factory and the family miraculously reunited! Passed away in 1961.',
    notes: [
      'PRIMARY MILITARY VERIFICATION (2026): Grigory’s 1941 TsAMO RF unit report (Fond 58-818883-644, Entry № 121) explicitly names his wife "ТЕСЛЯ Рахиль С." at "г. Киев, ул. Фрунзе № 44/2" (now Kyrylivska St. 44, Podil — only ~800 m from Volosskaya St. 31/8 where P. S. & S. S. Tesler lived!). Confirms her Hebrew name Rakhil, patronymic initial S. (Shimonovna), and keeping her maiden name Teslya on Soviet documents!',
      'PRIMARY AUDIT COMPLETE: All 133 pages of Korostyshiv’s 1907 Jewish Birth Register (TsDIAK 1167-1-349) were visually scanned — 0 Tesler entries! Next targets: 1906 (1167-1-345), 1908 (663-1-55), or Radomyshl/Zhytomyr registers (especially noting mother Dvoyra was ~85 in 1941–42).',
      'Confirmed by family (2026): BOTH the 1927 Radomyshl portrait (IMG_3104) and the c. 1944–1946 portrait with Lilya show sisters Rozaliya Tesler (left) and Raisa Gutnik (right)!',
      'Read the full 7-page Hebrew oral history testimony ("סיפור בריחה של סבתא רבתא", recorded by Rashel from Great-Aunt Lilya on 1 Dec 2015) in the Artifacts Gallery.',
      'Naming mystery ("The Three Raisas"): granddaughter Raisa (Raya) Strigevsky (I500002) plus nieces Raisa Tesler & Raisa Bezman all share her name.',
    ],
    artifactIds: [
      'art-raisa-lilya-sister-1940s',
      'art-radomyshl-portrait-1927',
      'art-tsamo-1941-report',
      'art-tsamo-1959-cancel',
      'art-lilya-testimony-2015',
      'art-radomyshl-stamp-1927',
      'art-radomyshl-street',
    ],
    placeIds: ['korostyshiv', 'radomyshl', 'kyiv', 'uzbekistan', 'zhytomyr'],
    extraSources: [
      {
        id: 'src-tsamo-raisa-1941',
        title: 'TsAMO RF 1941 Losses Report Naming Wife "ТЕСЛЯ Рахиль С." (Kyiv, Frunze 44/2)',
        repository: 'Central Archive of the RF Ministry of Defense (TsAMO) via Pamyat Naroda',
        callNumber: 'Fond 58, Op. 818883, Delo 644, p. 437 (Entry № 121)',
        date: '6 Oct 1941',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        type: 'primary-photo',
        originalText: 'Жена. ТЕСЛЯ Рахиль С. Гор. Киев, ул. Фрунзе № 44 / 2.',
        translation: 'Wife: TESLYA Rakhil S. [Shimonovna]. City of Kyiv, Frunze St. 44, apt. 2 [modern Kyrylivska St. 44, Podil].',
        note: 'Proves her Hebrew given name Rakhil (Rachel), maiden surname variant Teslya (Тесля), father’s initial S. (Shimon), and exact pre-war Kyiv Podil home!',
      },
      {
        id: 'src-lilya-interview-2015',
        title: 'Oral History Interview with Great-Aunt Lilya Kamenetsky (Full 7-pp. PDF)',
        repository: 'Family Archive — Rashel Strigevsky & Valeria Khotulov',
        date: '1 Dec 2015',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'family-memory',
        originalText: 'סיפור בריחה של סבתא רבתא (ראיון עם ליליה קמנצקי, 1.12.2015)',
        translation: 'Great-Grandmother’s Escape Story (interview with Great-Aunt Lilya Kamenetsky, 1 Dec 2015) — includes c. 1944–1946 portrait of Rozaliya, Lilya & Raisa.',
        note: 'Firsthand eyewitness testimony documenting the Kyiv → Uzbekistan WWII evacuation, survival in the barak, return to liberated Kyiv, and miraculous reunion with Grigory.',
      },
      {
        id: 'src-photo-1940s-raisa',
        title: 'Portrait of Rozaliya Tesler, Lilya & Raisa Gutnik (c. 1944–1946)',
        repository: 'Family Archive (via Great-Aunt Lilya Kamenetsky)',
        date: 'c. 1944–1946',
        type: 'primary-photo',
        originalText: 'מימין זו ראיסה גוטניק, באמצע זו בתה ליליה ומשמאל זו אחותה',
        translation: 'On the right is Raisa Gutnik, in the middle is her daughter Lilya, and on the left is her sister [Rozaliya Tesler].',
      },
      {
        id: 'src-photo-1927-front',
        title: 'Studio Portrait of Sisters Rozaliya & Raisa Tesler (IMG_3104 / MH:P500003)',
        repository: 'Family Archive (MyHeritage GEDCOM)',
        date: '1927',
        type: 'primary-photo',
        note: 'Original 1927 photograph attached directly to Raisa (Rachel) Gutnik (Tesler); subjects confirmed by Rashel Strigevsky.',
      },
      {
        id: 'src-photo-1927-back',
        title: 'Reverse Studio Stamp — V. B. Grzhibovsky, Radomyshl',
        repository: 'Family Archive (MyHeritage GEDCOM) & FotoTikon Directory',
        callNumber: 'Studio No. 5 / 1927 (Studio attested 1913)',
        date: '1927',
        url: 'http://fototikon.blogspot.com/2016/04/kievskaya-gubernia-vse-fotatelie-1840-1917.html',
        type: 'primary-photo',
        originalText: 'ФОТОГРАФИЯ В. ГРЖИБОВСКОГО. Г. РАДОМЫСЛЬ. № 5. 1927 г.',
        translation: 'Photography Studio of V. Grzhibovsky, City of Radomyshl, No. 5, Year 1927.',
        note: 'FotoTikon confirms "Гржибовский В. Б. (1913)" as one of only two studios operating in Radomyshl before WWI.',
      },
      {
        id: 'src-tsdiak-1907',
        title: '1907 Korostyshiv Jewish Birth Register — 100% Scanned (0 Matches)',
        repository: 'TsDIAK (via Wikimedia Commons)',
        callNumber: 'Fund 1167, op. 1, del. 349',
        date: '1907',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%A6%D0%94%D0%86%D0%90%D0%9A_1167-1-349_%D0%9C%D0%B5%D1%82%D1%80%D0%B8%D1%87%D0%BD%D0%B0_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D1%94%D0%B2%D1%80%D0%B5%D0%B9%D1%81%D1%8C%D0%BA%D0%BE%D1%97_%D0%B3%D1%80%D0%BE%D0%BC%D0%B0%D0%B4%D0%B8_%D0%BC-%D0%BA%D0%B0_%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D0%B8%D1%88%D1%96%D0%B2_%D0%BF%D1%80%D0%BE_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F_1907.pdf',
        type: 'archive-catalog',
        note: 'All 133 pages visually audited: 0 Tesler/Strigevsky/Gutnik/Bezman entries. Confirmed 1907 Crown Rabbi Grinshpun & mohel Rabbi Moshko Shpigelman.',
      },
    ],
  },
  I500032: {
    displayName: 'Olga Strigevsky',
    cyrillicName: 'Ольга Стрижевская',
    evidence: 'secondary',
    dataFlag: 'Corrected display: imported Geni/GEDCOM mistakenly encoded Olga as SEX M and Solomon as SEX F.',
    story: 'Maternal 2nd great-grandmother. Wife of Solomon Strigevsky; mother of Mark, Anatoly, and Maria Strigevsky. Yad Vashem Ukraine searches returned 0 Shoah victim matches under Olga Strizhevsky.',
    placeIds: ['radomyshl', 'korostyshiv'],
  },
  I500033: {
    displayName: 'Solomon Strigevsky',
    cyrillicName: 'Соломон (Шлема) Стрижевский',
    hebrewName: 'שלמה סטריז׳בסקי',
    evidence: 'secondary',
    dataFlag: 'Corrected display: imported Geni/GEDCOM mistakenly encoded Solomon as SEX F and Olga as SEX M.',
    story:
      'Maternal 2nd great-grandfather. Father of Mark, Anatoly, and Maria Strigevsky. Two remarkable primary DAKO discoveries now anchor his search: (1) In Korostyshiv’s 23 March 1908 Jewish Community Assembly dossier (DAKO 1-142-526, p. 8 & p. 13), Entry № 56 is "Шлема Стрижевскій" (Shlema / Solomon Strizhevsky) — and HIS OWN ORIGINAL HANDWRITTEN RUSSIAN SIGNATURE "Ш. Стрижевскій" survives on Page 13 alongside Udel Strizhevsky’s Yiddish signature! (2) In the 1897 Radomyshl Census (DAKO 384-9-7, p. 22), two boarding students — Rebekka (12, b. ~1885) & Aron (9, b. ~1888) — are recorded as children of a "Solomon Strizhevsky" from Seredy, Volhynia. Both records are kept strictly marked as high-probability candidates until patronymic confirmation.',
    notes: [
      'LANDMARK 1908 KOROSTYSHIV MATCH (DAKO 1-142-526): Voter № 56 "Шлема Стрижевскій" signed the Korostyshiv rabbinate resolution in Russian ("Ш. Стрижевскій") on 23 March 1908! Inspect his highlighted signature directly in the Artifacts Gallery.',
      '1897 RADOMYSHL CENSUS CANDIDATE (DAKO 384-9-7, p. 22): Boarding students Rebekka (12) & Aron (9), children of Solomon Strizhevsky of Seredy, Volhynia — check whether Mark (I500031) was their younger brother or cousin.',
    ],
    placeIds: ['korostyshiv', 'radomyshl'],
    artifactIds: ['art-dako-1908-korostyshiv-shlema', 'art-dako-1897-radomyshl-strigevsky'],
    extraSources: [
      {
        id: 'src-dako-1908-shlema',
        title: '1908 Korostyshiv Assembly Roll № 56 & Handwritten Signature ("Ш. Стрижевскій")',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 1, op. 142, del. 526, pp. 8 & 13',
        date: '23 Mar 1908',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2%D0%B5_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf',
        type: 'primary-photo',
        originalText: '56. Шлема Стрижевскій [подпись:] Ш. Стрижевскій',
        translation: '56. Shlema [Solomon] Strizhevsky [signature:] Sh. Strizhevsky.',
        note: 'High-probability candidate match in Korostyshiv (no patronymic listed on voter roll).',
      },
      {
        id: 'src-dako-1897-radomyshl-solomon',
        title: '1897 Radomyshl Census — Children of Solomon Strizhevsky (Candidate)',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 384, op. 9, del. 7, p. 22',
        date: '28 Jan 1897',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_384-9-7._1897_%D1%80%D1%96%D0%BA._%D0%9B%D0%B8%D1%81%D1%82%D0%B8_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D1%83_%D0%BD%D0%B0%D1%81%D0%B5%D0%BB%D0%B5%D0%BD%D0%BD%D1%8F,_%D0%A0%D0%B0%D0%B4%D0%BE%D0%BC%D0%B8%D1%81%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BF%D0%BE%D0%B2%D1%96%D1%82_%D0%BC._%D0%A0%D0%B0%D0%B4%D0%BE%D0%BC%D0%B8%D1%81%D0%BB%D1%8C,_1-%D0%B0_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D0%BD%D0%B0_%D0%B4%D1%96%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D1%8F,_4-%D0%B0_%D1%80%D0%B0%D1%85%D1%83%D0%BD%D0%BA%D0%BE%D0%B2%D0%B0_%D0%B4%D1%96%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D1%8F.pdf',
        type: 'revision-list',
        note: 'Lists Rebekka (12) & Aron (9), children of Solomon Strizhevsky from Seredy, Volhynia.',
      },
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
    displayName: 'Rabbi Shimon Duvidov Tesler',
    cyrillicName: 'Шимон Дувидович (Раввин Шимон) Теслер',
    hebrewName: 'הרב שמעון (בן דוד) טסלר',
    birthYear: 1857,
    birthDisplay: 'c. 1857 (age 40 in Jan 1897)',
    occupation: 'Blacksmith (1897 Census) / Spiritual Rabbi in Korostyshiv (Family Tradition)',
    occupationOriginal: 'Кузнецъ (1897) / רב בעיר קורוסטישיב',
    birthPlace: 'Brusyliv (м. Брусиловъ), Radomyshl Uyezd, Kyiv Governorate',
    evidence: 'primary',
    story:
      'Maternal 2nd great-grandfather — LANDMARK PRIMARY ARCHIVAL BREAKTHROUGH (Dec 2026)! Found in the First All-Russian Imperial Census of 28 January 1897 (DAKO 384-9-184, Sheets 37–40) living in Kocheriv (с. Кочеровъ, ~18 km east of Korostyshiv) as "Теслеръ Шимонъ Дувидовъ" (age 40, born ~1857 in Brusyliv, Radomyshl Uyezd, registered in the Brusyliv Jewish community) alongside his wife Dvora Berkova (age 35, born ~1862 in Yuriv) and their first NINE children — seven of whom match our family tree name-for-name: Nukhim-Srul/Naum (18), Duvid/David (14), Tsirlya/Tzila (12), Borukh/Boris (10), Sura-Rivka/Rebeka (8), Shimko/Shlomo (6), Leya (4), Enya/Genya (2), and 2-month-old Sheyndlya (Nov 1896), with ~4 more children (including Soniya b. 1904 & Raisa b. 1907) born afterward to complete the 13 children! His patronymic "Duvidov" unlocks Generation 5 ancestor Duvid (David) Tesler of Brusyliv (I500102)! Remarkably, in 1897 his official taxable occupation is listed as Blacksmith (Кузнецъ) while his sons studied Hebrew/Yiddish at home — and DAKO 1-142-526 (1908) confirms Korostyshiv had NO state Crown Rabbi until June 1908 (explaining why 1907 births were missed and why learned rural artisans/scholars served informally as "духовные лица" / spiritual rabbis!).',
    notes: [
      'PRIMARY 1897 CENSUS PROOF (DAKO 384-9-184, Sheets 37–40): Proves exact birth year (~1857), birthplace (Brusyliv), father’s name Duvid Tesler (I500102, Gen 5!), wife Dvora Berkova (I500037), and 9 children in Kocheriv (including Nukhim-Srul 18, Leya 4, and baby Sheyndlya 2 mos.).',
      'WHY "BLACKSMITH" IN 1897 & "RABBI" IN FAMILY MEMORY? In Imperial Russian censuses, only taxable livelihoods were listed; in shtetl life, devout Torah scholars/spiritual leaders ("духовные лица") frequently supported large families via trades (blacksmithing/carpentry — "Tesler" literally means carpenter!) or took a communal rabbinic role after moving from Kocheriv into Korostyshiv (~1898–1907). Ask Yana Bezman & Vladimir Nizovsky!',
      '1908 DAKO 1-142-526 EXPLAINS 1907 BIRTH GAP: Until June 1908, Korostyshiv fell under Radomyshl’s Crown Rabbi 25 versts away, so local spiritual figures ("духовные лица") performed ceremonies that were routinely omitted from civil metrical books!',
    ],
    artifactIds: ['art-dako-1897-tesler-kocheriv', 'art-dako-1908-korostyshiv-shlema', 'art-korostyshiv-1628', 'art-radomyshl-synagogue'],
    placeIds: ['brusyliv', 'kocheriv', 'korostyshiv', 'radomyshl'],
    extraSources: [
      {
        id: 'src-dako-1897-tesler',
        title: '1897 First All-Russian Census — Kocheriv, Household № 42 ("Теслеръ Шимонъ Дувидовъ")',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 384, op. 9, del. 184, pp. 37–40',
        date: '28 Jan 1897',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_384-9-184._1897_%D1%80%D1%96%D0%BA._%D0%9B%D0%B8%D1%81%D1%82%D0%B8_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D1%83,_%D0%A0%D0%B0%D0%B4%D0%BE%D0%BC%D0%B8%D1%81%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BF%D0%BE%D0%B2%D1%96%D1%82_%D0%9A%D0%B8%D1%87%D0%BA%D0%B8%D1%80%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%B2%D0%BE%D0%BB%D0%BE%D1%81%D1%82%D1%8C_%D1%81._%D0%9A%D0%BE%D1%87%D0%B5%D1%80%D1%96%D0%B2,_7-%D0%B0_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D0%BD%D0%B0_%D0%B4%D1%96%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D1%8F,_13-%D0%B0_%D1%80%D0%B0%D1%85%D1%83%D0%BD%D0%BA%D0%BE%D0%B2%D0%B0.pdf',
        type: 'primary-photo',
        originalText: '1. Теслеръ Шимонъ Дувидовъ, 40 л., м. Брусиловъ, Кузнецъ | 2. Двора Беркова, 35 л., д. Юровъ | + 9 детей',
        translation: '1. Tesler Shimon son of Duvid, age 40, b. Brusyliv, Blacksmith | 2. Dvora dau. of Berko, age 35, b. Yuriv | + 9 children.',
        note: 'Direct primary proof matching 7 of 9 children name-for-name and pushing the lineage to Generation 5!',
      },
      {
        id: 'src-dako-1908-rabbi',
        title: '1908 Dossier: Establishment of Crown Rabbi Office in Korostyshiv (26 pp. Audited)',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 1, op. 142, del. 526, pp. 1–26',
        date: 'Feb–Jun 1908',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2%D0%B5_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf',
        type: 'archive-catalog',
        note: 'Proves Korostyshiv had no separate Crown Rabbi until June 1908 (electing Dr. Naum Bialik) and local spiritual rabbis conducted ceremonies often omitted from civil registers.',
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
    displayName: 'Vera (Dvora) Berkova Tesler',
    cyrillicName: 'Двора (Вера) Берковна Теслер',
    hebrewName: 'דבורה (בת ברקו) טסלר',
    birthYear: 1862,
    birthDisplay: 'c. 1862 (age 35 in Jan 1897)',
    birthPlace: 'Yuriv (д. Юровъ), Radomyshl Uyezd, Kyiv Governorate',
    evidence: 'primary',
    story:
      'Maternal 2nd great-grandmother — NOW VERIFIED IN THE 1897 IMPERIAL CENSUS (DAKO 384-9-184, Sheet 38)! Recorded as "Теслеръ Двора Беркова" (Dvora, daughter of Berko), age 35 in January 1897 (born ~1862 in the village of Yuriv, Radomyshl Uyezd, Kyiv Governorate — unlocking Generation 5 ancestor Berko, I500103!). Already mother of 9 children by age 35 in Kocheriv, she went on to bear ~4 more children (including Soniya in 1904 and Raisa in 1907 at age ~45!). At nearly 80–85 years old in 1941 (as remembered by granddaughter Lilya Kamenetsky in her Dec 2015 testimony), Dvora survived the harrowing Red Army cattle-car evacuation from Kyiv to Uzbekistan alongside daughters Raisa and Rozaliya and 4.5-year-old Lilya — where she was given the sole iron bed in their windowless barak while everyone else slept on wooden beams.',
    notes: [
      'PRIMARY 1897 CENSUS PROOF (DAKO 384-9-184, Sheet 38): Proves exact birth year (~1862 — meaning she was ~79–80 in 1941, remarkably close to Lilya’s childhood memory of "~85"!), birthplace Yuriv, and father Berko (I500103, Generation 5!).',
      'Maiden surname still unknown — locating her c. 1877–1878 marriage to Shimon Duvidov Tesler in Brusyliv/Radomyshl Jewish marriage registers will reveal her maiden family name!',
    ],
    placeIds: ['kocheriv', 'korostyshiv', 'kyiv', 'uzbekistan'],
    artifactIds: ['art-dako-1897-tesler-kocheriv', 'art-lilya-testimony-2015', 'art-korostyshiv-1628'],
    extraSources: [
      {
        id: 'src-dako-1897-dvora',
        title: '1897 Imperial Census — Kocheriv ("Теслеръ Двора Беркова", age 35, b. Yuriv)',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 384, op. 9, del. 184, p. 38, Row 2',
        date: '28 Jan 1897',
        type: 'primary-photo',
        originalText: '2. Теслеръ Двора Беркова | ж. | жена | 35 | д. Юровъ',
        translation: '2. Tesler Dvora dau. of Berko | F | wife | age 35 | village of Yuriv.',
      },
      {
        id: 'src-lilya-interview-2015-dvoyra',
        title: 'Oral History Interview with Granddaughter Lilya Kamenetsky (PDF)',
        repository: 'Family Archive (Rashel Strigevsky, 1 Dec 2015)',
        date: '1 Dec 2015',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'family-memory',
        note: 'Documents Dvora evacuating Kyiv → Uzbekistan in 1941 with Raisa, Rozaliya, and 4.5-year-old Lilya.',
      },
    ],
  },
  I500040: {
    displayName: 'Rozaliya Tesler',
    maidenName: 'Tesler',
    cyrillicName: 'Розалия Теслер',
    hebrewName: 'רוזליה טסלר',
    evidence: 'primary',
    photo: './media/img_3104.jpg',
    story:
      'Daughter of Shimon & Dvora Tesler, and lifelong companion of her sister Raisa (Rachel) Gutnik (1907–1961)! Confirmed directly by family: Rozaliya is the sister photographed on the LEFT beside Raisa in BOTH the iconic 1927 Radomyshl studio portrait (V. B. Grzhibovsky, negative № 5) AND the c. 1944–1946 wartime/post-war portrait framing young Lilya Gutnik! Together with Raisa, their elderly mother Dvora, and 4.5-year-old Lilya, Rozaliya survived the harrowing 1941–1943 Red Army cattle-car evacuation from Kyiv to Uzbekistan. Note: in the 1897 Kocheriv census, two young daughters appear as Leya (age 4, b. ~1893) and baby Sheyndlya (2 months, b. Nov 1896) — one of whom may be Rozaliya’s Yiddish birth name (or Rozaliya was born shortly after 1897).',
    notes: [
      'Positively identified by family on the LEFT of both IMG_3104 (1927 Radomyshl) and the c. 1944–1946 portrait with Lilya and Raisa (hover/click her face tag in the Gallery!).',
    ],
    placeIds: ['kocheriv', 'korostyshiv', 'radomyshl', 'kyiv', 'uzbekistan'],
    artifactIds: ['art-radomyshl-portrait-1927', 'art-raisa-lilya-sister-1940s', 'art-lilya-testimony-2015'],
    extraSources: [
      {
        id: 'src-photo-1927-rozaliya',
        title: '1927 Radomyshl Studio Portrait — Rozaliya (left) & Raisa (right)',
        repository: 'Family Archive (IMG_3104 / V. B. Grzhibovsky № 5)',
        date: '1927',
        type: 'primary-photo',
        note: 'Identified by Rashel Strigevsky as sisters Rozaliya Tesler (left) and Raisa Gutnik née Tesler (right).',
      },
      {
        id: 'src-photo-1940s-rozaliya',
        title: 'c. 1944–1946 Portrait — Rozaliya (left), Lilya (center) & Raisa (right)',
        repository: 'Family Archive (via Great-Aunt Lilya Kamenetsky)',
        date: 'c. 1944–1946',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'primary-photo',
        note: 'Same two sisters photographed 17–19 years after the 1927 Radomyshl portrait, framing young Lilya.',
      },
    ],
  },
  I500042: {
    displayName: 'Boris (Borukh) Tesler',
    cyrillicName: 'Борис (Борух) Шимонович Теслер',
    hebrewName: 'בוריס (ברוך) טסלר',
    birthYear: 1887,
    birthDisplay: 'c. 1887 (age 10 in Jan 1897)',
    birthPlace: 'Kocheriv (с. Кочеровъ), Radomyshl Uyezd, Kyiv Gov.',
    evidence: 'primary',
    story:
      'Son of Shimon Duvidov Tesler and Dvora Berkova — VERIFIED IN THE 1897 KOCHERIV CENSUS (DAKO 384-9-184, Sheet 38, Row 6) as "Борухъ Шимоновъ Теслеръ", age 10, born in Kocheriv! Married Roza and had three children: Anna, Raisa, and Shimon Tesler (naming his son after his father Shimon). Family tradition holds that many of the 13 Tesler siblings perished at Babi Yar in September 1941; because no Yad Vashem Pages of Testimony were ever submitted under his name, ask Yana Bezman & Vladimir Nizovsky to confirm his wartime fate.',
    placeIds: ['kocheriv', 'korostyshiv', 'kyiv'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
  },
  I500043: {
    displayName: 'Tzila (Tsirlya) Bezman (née Tesler)',
    maidenName: 'Tesler',
    marriedName: 'Bezman',
    cyrillicName: 'Циля (Цирля) Шимоновна Безман (Теслер)',
    hebrewName: 'צילה (צירליה) בזמן (טסלר)',
    birthYear: 1885,
    birthDisplay: 'c. 1885 (age 12 in 1897; 1889 on 1942 ev. card)',
    birthPlace: 'Kocheriv (с. Кочеровъ), Radomyshl Uyezd, Kyiv Gov.',
    evidence: 'primary',
    story:
      'Daughter of Shimon & Dvora Tesler — DOUBLY VERIFIED IN TWO PRIMARY ARCHIVES (Dec 2026)! (1) In the 1897 Imperial Census of Kocheriv (DAKO 384-9-184, Sheet 38, Row 5), she appears as "Теслеръ Цирля Шимонова", age 12 (born ~1885 in Kocheriv)! (2) In Yad Vashem’s February 1942 Tashkent/Uzbekistan Evacuation Card File (Item #11247758), she appears as "Tzilya Bezman" (father: "Shim", pre-war residence: Kyiv, listed "With Additional Family Members: Children") — PROVING she and her children escaped Babi Yar and evacuated from Kyiv to Tashkent alongside her husband Iosif Barukhovich Bezman (#11247509) and her sister Sofiya Nizovskaya (#11380667)! Her living descendant Yana Bezman resides in Bat Yam, Israel (and Yana’s son Michael & his family live in Australia).',
    notes: [
      'PRIMARY PROOF #1 (1897 Census, DAKO 384-9-184, Row 5): "Цирля Шимонова Теслеръ", age 12, born in Kocheriv!',
      'PRIMARY PROOF #2 (Yad Vashem #11247758, Feb 1942): "Tzilya Bezman", father "Shim", evacuated from Kyiv to Tashkent, Uzbekistan with her children! (Note: the same Feb 1942 Tashkent file also lists Anna Bezman b. 1914 #11247753 & Reveka Bezman b. 1917 #11247881, both father Iosif — ask Yana Bezman in Bat Yam!)',
    ],
    placeIds: ['kocheriv', 'korostyshiv', 'kyiv', 'uzbekistan', 'israel'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
    extraSources: [
      {
        id: 'src-yv-tzilya-tashkent',
        title: 'Yad Vashem Tashkent Evacuation Card (Feb 1942) — Tzilya Bezman (Father: Shim)',
        repository: 'Yad Vashem Central Database (Tashkent/Uzbekistan Card File)',
        callNumber: 'Item ID 11247758',
        date: 'Feb 1942',
        url: 'https://collections.yadvashem.org/en/names/11247758',
        type: 'holocaust-record',
        note: 'Proves Tzila escaped Kyiv and evacuated with her children to Uzbekistan alongside husband Iosif (#11247509) and sister Sofiya Nizovskaya (#11380667).',
      },
    ],
  },
  I500044: {
    displayName: 'Rebeka (Sura-Rivka) Tesler',
    maidenName: 'Tesler',
    cyrillicName: 'Ревекка (Сура-Ривка) Шимоновна Теслер',
    hebrewName: 'רבקה (שרה-רבקה) טסלר',
    birthYear: 1889,
    birthDisplay: 'c. 1889 (age 8 in Jan 1897)',
    birthPlace: 'Kocheriv (с. Кочеровъ), Radomyshl Uyezd, Kyiv Gov.',
    evidence: 'primary',
    story:
      'Daughter of Shimon Duvidov Tesler and Dvora Berkova — VERIFIED IN THE 1897 KOCHERIV CENSUS (DAKO 384-9-184, Sheet 38, Row 7) as "Сура-Ривка Шимонова Теслеръ", age 8 (born ~1889 in Kocheriv)! Married Samuil Tesler (F500018, son Yanik Tesler) — a same-surname union! Ask Yana Bezman and Vladimir Nizovsky about Rebeka & Samuil’s WWII fate (Babi Yar vs. evacuation) and whether Samuil was a cousin.',
    notes: ['1897 Kocheriv Census (Row 7) proves her Yiddish double name Sura-Rivka and birth year ~1889.'],
    placeIds: ['kocheriv', 'korostyshiv'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
  },
  I500045: {
    displayName: 'Soniya (Sofiya) Nizovskaya (née Tesler)',
    maidenName: 'Tesler',
    marriedName: 'Nizovsky',
    cyrillicName: 'София (Соня) Семёновна Низовская (Теслер)',
    hebrewName: 'סוניה (סופיה) ניזובסקי (טסלר)',
    birthYear: 1904,
    birthDisplay: '1904 (Yad Vashem 1942 ev. card)',
    birthPlace: 'Korostyshiv / Radomyshl Uyezd (probable)',
    evidence: 'primary',
    story:
      'Daughter of Shimon & Dvora Tesler, born 1904 (just 3 years before Raisa b. 1907!) — NEWLY VERIFIED IN PRIMARY ARCHIVES (Dec 2026)! Yad Vashem’s February 1942 Tashkent/Uzbekistan Evacuation Card File (Item #11380667) records "Sofiya Nizovskaya", born 1904, father’s name "Semen" (Russian for Shimon!), pre-war residence Kyiv, evacuated to Tashkent/Uzbekistan "With Additional Family Members: Children" — the EXACT same Feb 1942 evacuation card file as her older sister Tzilya Bezman (#11247758)! Married Emil Nizovsky; mother of Vladimir ("Vova") Nizovsky (I500100), who survived as a child with her and today lives in Los Angeles, California!',
    notes: [
      'PRIMARY PROOF (Yad Vashem #11380667, Feb 1942): Proves exact birth year 1904, father "Semen" (= Shimon), Kyiv pre-war residence, and survival via evacuation to Tashkent with her children!',
    ],
    placeIds: ['korostyshiv', 'kyiv', 'uzbekistan', 'los-angeles'],
    artifactIds: ['art-radomyshl-portrait-1927'],
    extraSources: [
      {
        id: 'src-yv-sofiya-tashkent',
        title: 'Yad Vashem Tashkent Evacuation Card (Feb 1942) — Sofiya Nizovskaya (b. 1904, Father: Semen)',
        repository: 'Yad Vashem Central Database (Tashkent/Uzbekistan Card File)',
        callNumber: 'Item ID 11380667',
        date: 'Feb 1942',
        url: 'https://collections.yadvashem.org/en/names/11380667',
        type: 'holocaust-record',
        note: 'Exact same Feb 1942 Tashkent evacuation archive as sister Tzilya Bezman (#11247758).',
      },
    ],
  },
  I500046: {
    displayName: 'David (Duvid) Tesler',
    cyrillicName: 'Давид (Дувид) Шимонович Теслер',
    hebrewName: 'דוד (דוביד) טסלר',
    birthYear: 1883,
    birthDisplay: 'c. 1883 (age 14 in Jan 1897)',
    birthPlace: 'Kocheriv (с. Кочеровъ), Radomyshl Uyezd, Kyiv Gov.',
    evidence: 'primary',
    story:
      'Second son of Shimon Duvidov Tesler and Dvora Berkova — VERIFIED IN THE 1897 KOCHERIV CENSUS (DAKO 384-9-184, Sheet 38, Row 4) as "Дувидъ Шимоновъ Теслеръ", age 14 (born ~1883 in Kocheriv), recorded as literate in Yiddish/Hebrew ("да по евр., дома")! Notably named directly after his paternal grandfather Duvid Tesler of Brusyliv (I500102) — proving grandfather Duvid had already passed away before ~1883! Married Genya and named their son Shimon Tesler (I500066).',
    placeIds: ['kocheriv', 'korostyshiv'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
  },
  I500048: {
    displayName: 'Naum (Nukhim-Srul) Tesler',
    cyrillicName: 'Наум (Нухим-Сруль) Шимонович Теслер',
    hebrewName: 'נחום (נוחים-שרול) טסלר',
    birthYear: 1879,
    birthDisplay: 'c. 1879 (age 18 in Jan 1897)',
    birthPlace: 'Kocheriv (с. Кочеровъ), Radomyshl Uyezd, Kyiv Gov.',
    occupation: 'Blacksmith with his father (1897 Census)',
    occupationOriginal: 'Кузнецъ при отцѣ',
    evidence: 'primary',
    story:
      'Eldest son of Shimon Duvidov Tesler and Dvora Berkova — VERIFIED IN THE 1897 KOCHERIV CENSUS (DAKO 384-9-184, Sheet 38, Row 3) as "Нухимъ-Сруль Шимоновъ Теслеръ", age 18 (born ~1879 in Kocheriv)! Recorded as literate in Yiddish/Hebrew (educated at home) and working alongside his father Shimon as a blacksmith ("Кузнецъ при отцѣ"). Ask Yana Bezman & Vladimir Nizovsky about Naum’s adult family and WWII fate (Babi Yar vs. evacuation).',
    placeIds: ['kocheriv', 'korostyshiv', 'kyiv'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
  },
  I500049: {
    displayName: 'Peter Tesler',
    cyrillicName: 'Пётр Шимонович Теслер',
    hebrewName: 'פטר / פיוטר טסלר',
    evidence: 'secondary',
    story:
      'Son of Shimon & Dvora Tesler. HIGH-PRIORITY CANDIDATE LEAD (dramatically strengthened now that sister Tzila Bezman #11247758 AND sister Soniya Nizovskaya #11380667 are proven in the Tashkent evacuation files!): Yad Vashem Collection 5749053 (Nov 1944, #6522848) records "P. Tesler" (father: "S.") living together with "S. Tesler" (#6523102) at Volosskaya St. 31/8 in Kyiv’s Podil — just ~800 m from Raisa & Grigory Gutnik at Frunze St. 44/2! — and evacuating together to Tashkent (Lakhuti St. 15/3).',
    notes: [
      'Volosskaya St. 31/8 is ~800 meters from Raisa & Grigory’s verified home at Frunze St. 44/2 — ask Vladimir Nizovsky (LA) & Yana Bezman (Bat Yam) if Peter & Shlomo lived on Volosskaya St.!',
    ],
    placeIds: ['korostyshiv', 'kyiv', 'uzbekistan'],
    extraSources: [
      {
        id: 'src-yv-tesler-podil-p',
        title: 'Yad Vashem Candidate Lead: P. Tesler (Father: S.) — Kyiv Podil → Tashkent',
        repository: 'Yad Vashem Central Database (Collection 5749053)',
        callNumber: 'Item ID 6522848 / Doc 5749053',
        date: 'Nov 1944',
        url: 'https://collections.yadvashem.org/en/names/6522848',
        type: 'holocaust-record',
        note: 'Volosskaya St. 31/8 (~800m from Frunze 44/2) → Lakhuti St. 15/3, Tashkent.',
      },
    ],
  },
  I500050: {
    displayName: 'Shlomo (Shimko) Tesler',
    cyrillicName: 'Шломо (Шимко) Шимонович Теслер',
    hebrewName: 'שלמה טסלר',
    birthYear: 1891,
    birthDisplay: 'c. 1891 (age 6 in Jan 1897)',
    birthPlace: 'Kocheriv (с. Кочеровъ), Radomyshl Uyezd, Kyiv Gov.',
    evidence: 'primary',
    story:
      'Son of Shimon Duvidov Tesler and Dvora Berkova — matched to Row 8 of the 1897 Kocheriv Census (DAKO 384-9-184, Sheet 38: "Шимко Шимоновъ Теслеръ", age 6, born ~1891 in Kocheriv)! Shares a high-priority WWII lead with his brother Peter: Yad Vashem Collection 5749053 (#6523102) records "S. Tesler" (father: "S.") residing alongside "P. Tesler" (#6522848) at Volosskaya St. 31/8 in Kyiv’s Podil (~800 m from Raisa at Frunze 44/2) and evacuating together to Tashkent (Lakhuti St. 15/3, Nov 1944).',
    placeIds: ['kocheriv', 'korostyshiv', 'kyiv', 'uzbekistan'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
    extraSources: [
      {
        id: 'src-yv-tesler-podil-s',
        title: 'Yad Vashem Candidate Lead: S. Tesler (Father: S.) — Kyiv Podil → Tashkent',
        repository: 'Yad Vashem Central Database (Collection 5749053)',
        callNumber: 'Item ID 6523102 / Doc 5749053',
        date: 'Nov 1944',
        url: 'https://collections.yadvashem.org/en/names/6523102',
        type: 'holocaust-record',
        note: 'Volosskaya St. 31/8 (~800m from Frunze 44/2) → Lakhuti St. 15/3, Tashkent.',
      },
    ],
  },
  I500051: {
    displayName: 'Genya (Enya) Tesler',
    maidenName: 'Tesler',
    cyrillicName: 'Геня (Эня) Шимоновна Теслер',
    hebrewName: 'גניה (אניה) טסלר',
    birthYear: 1895,
    birthDisplay: 'c. 1895 (age 2 in Jan 1897)',
    birthPlace: 'Kocheriv (с. Кочеровъ), Radomyshl Uyezd, Kyiv Gov.',
    evidence: 'primary',
    story:
      'Daughter of Shimon Duvidov Tesler and Dvora Berkova — VERIFIED IN THE 1897 KOCHERIV CENSUS (DAKO 384-9-184, Sheet 38, Row 10) as "Эня Шимонова Теслеръ", age 2 (born ~1895 in Kocheriv)! Because her married surname is unknown, ask Yana Bezman (Bat Yam) and Vladimir Nizovsky (LA) whether Genya survived WWII or perished at Babi Yar under a married surname.',
    placeIds: ['kocheriv', 'korostyshiv'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
  },
  I500058: {
    displayName: 'Yosif (Iosif) Barukhovich Bezman',
    cyrillicName: 'Иосиф Барухович Безман',
    hebrewName: 'יוסף (בן ברוך) בזמן',
    birthYear: 1888,
    birthDisplay: '1888 (Yad Vashem 1942 ev. card)',
    evidence: 'primary',
    story:
      'Husband of Tzila Bezman (née Tesler, I500043) — NEWLY VERIFIED IN PRIMARY ARCHIVES (Dec 2026)! Yad Vashem’s February 1942 Tashkent/Uzbekistan Evacuation Card File (Item #11247509) records "Iosif Bezman", born 1888, father’s name "Barukh" (unlocking Barukh Bezman, I500104!), pre-war residence Kyiv, evacuated to Tashkent/Uzbekistan in the EXACT same card file as his wife Tzilya Bezman (#11247758)! Note: the same Feb 1942 Tashkent file also lists Anna Bezman (b. 1914, #11247753) and Reveka Bezman (b. 1917, #11247881), both with father "Iosif" — ask living descendant Yana Bezman in Bat Yam whether Anna & Reveka were additional daughters or Yiddish/Russian variants of Manya & Raisa Bezman! Also note 4 Babi Yar Bezman victims in Kyiv (Yankel 53, Sofiya 46, Abram 13, Mariya 10 — Yad Vashem #7601183–7601186): ask Yana whether Yankel Bezman was Yosif’s brother!',
    placeIds: ['kyiv', 'uzbekistan', 'korostyshiv'],
    extraSources: [
      {
        id: 'src-yv-iosif-bezman',
        title: 'Yad Vashem Tashkent Evacuation Card (Feb 1942) — Iosif Bezman (b. 1888, Father: Barukh)',
        repository: 'Yad Vashem Central Database (Tashkent/Uzbekistan Card File)',
        callNumber: 'Item ID 11247509',
        date: 'Feb 1942',
        url: 'https://collections.yadvashem.org/en/names/11247509',
        type: 'holocaust-record',
        note: 'Proves exact birth year 1888, father Barukh Bezman (I500104), Kyiv pre-war residence, and evacuation to Uzbekistan with wife Tzilya (#11247758).',
      },
    ],
  },
  I500062: {
    displayName: 'Samuil Tesler',
    cyrillicName: 'Самуил Теслер',
    hebrewName: 'שמואל טסלר',
    evidence: 'secondary',
    story:
      'Husband of Rebeka (Sura-Rivka) Tesler (I500044) and father of Yanik Tesler. Because both spouses carry the surname Tesler, ask Yana Bezman & Vladimir Nizovsky whether Samuil was a cousin from the Brusyliv/Kocheriv Tesler line.',
    placeIds: ['korostyshiv'],
  },
  I500068: {
    displayName: 'Lilya Kamenetsky (née Gutnik)',
    maidenName: 'Gutnik',
    cyrillicName: 'Лиля Каменецкая (Гутник)',
    evidence: 'primary',
    photo: './media/raisa_lilya_sister_1940s.jpg',
    story:
      'Maternal great-aunt and primary eyewitness keeper of our WWII family history! Born 7 October 1937 in Kyiv to Lt. Grigory Borisovich Gutnik (b. 13 Mar 1910, Kyiv) and Rakhil/Raisa S. Teslya/Tesler (1907–1961), living at Frunze Street 44, apt. 2 in Kyiv’s Podil district (modern Kyrylivska St. 44 — ~800 m from Volosskaya St. 31/8!); sister of Vera Strigevsky (Gutnik). On 1 December 2015 she sat down with Rashel Strigevsky for an unforgettable oral history interview ("סיפור בריחה של סבתא רבתא" — preserved in full PDF in the Artifacts Gallery!), recounting how at age 4.5 she was evacuated from Kyiv to Uzbekistan in freezing cattle cars with her mother Raisa, her aunt Rozaliya (I500040), and her elderly grandmother Dvora Tesler; how she secretly brought bread scraps from kindergarten so her mother wouldn’t starve; how upon returning to liberated Kyiv (after Nov 6, 1943) they slept under a table in 2 factory rooms shared by 15 relatives and Raisa sewed white shoes out of old bedsheets so Lilya could walk to school; and how they miraculously reunited with her father Grigory in Russia (verified in TsAMO RF as the Siberian Military District, where his 1941 MIA order was officially canceled in 1959)! Married Lev Kamenetsky (sons Boris — echoing her grandfather Boris Gutnik! — and Rostik); after Lev’s passing (F500021), she married Issak Kamenetsky (F500025).',
    notes: [
      'Lilya’s full 7-page oral history interview PDF (1 Dec 2015) and childhood portrait with Rozaliya (left) & Raisa (right, c. 1944–1946) are embedded in the Artifacts Gallery!',
      'Her father Grigory’s TsAMO RF military archive (2026) verified his patronymic Borisovich (unlocking grandfather Boris Gutnik, I500101 — echoed in Lilya’s eldest son Boris Kamenetsky!) and their pre-war Kyiv Podil home at Frunze St. 44/2!',
    ],
    placeIds: ['kyiv', 'uzbekistan', 'zhytomyr', 'israel'],
    artifactIds: ['art-raisa-lilya-sister-1940s', 'art-lilya-testimony-2015', 'art-tsamo-1941-report'],
    extraSources: [
      {
        id: 'src-lilya-interview-2015-lilya',
        title: 'Oral History Interview with Lilya Kamenetsky (Full 7-pp. PDF)',
        repository: 'Family Archive — Rashel Strigevsky & Valeria Khotulov',
        date: '1 Dec 2015',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'family-memory',
        note: 'Firsthand eyewitness narrative & c. 1944–1946 photograph of Rozaliya, Lilya, and Raisa.',
      },
    ],
  },
  I500081: {
    displayName: 'Hannah',
    cyrillicName: 'Ханна / Анна',
    hebrewName: 'חנה',
    evidence: 'family',
    story:
      'Recorded as a second spouse of Grigory Borisovich Gutnik (F500026) and mother of Dmitry Dunayevsky and Larisa Litvak — weaving the Dunayevsky and Litvak branches into this blended family story. Passed away (date unrecorded). Touchingly, her great-granddaughter Hannah (I500097, daughter of Valeria Litvak & Andrew) likely carries her name forward across four generations.',
    placeIds: ['kyiv', 'israel'],
  },
  I500097: {
    displayName: 'Hannah',
    hebrewName: 'חנה',
    evidence: 'family',
    story:
      'Daughter of Valeria Litvak and Andrew; sister of Claire. Likely named in loving memory of her great-grandmother Hannah (I500081), continuing a four-generation naming thread.',
  },
  I500100: {
    displayName: 'Vladimir ("Vova") Nizovsky',
    cyrillicName: 'Владимир («Вова») Низовский',
    hebrewName: 'ולדימיר (״וובה״) ניזובסקי',
    evidence: 'family',
    story:
      'Son of Emil Nizovsky and Soniya/Sofiya Semenovna Nizovskaya (née Tesler, b. 1904) — grandson of Shimon & Dvora Tesler! His mother’s newly found Feb 1942 Yad Vashem Tashkent card (#11380667) lists her evacuating from Kyiv to Uzbekistan "with children." Today Vladimir lives in Los Angeles, California, making him one of our most precious living witnesses for photos, stories of grandfather Shimon Tesler, and the fates of the 13 Tesler siblings at Babi Yar and in Germany/USA!',
    notes: [
      'Living family witness in Los Angeles, California (confirmed by Rashel Strigevsky, Dec 2026) — see Open Mysteries for a tailored interview guide to share with Vladimir!',
    ],
    placeIds: ['kyiv', 'uzbekistan', 'los-angeles'],
  },
  I500101: {
    displayName: 'Boris Gutnik',
    cyrillicName: 'Борис Гутник',
    hebrewName: 'בוריס גוטניק',
    birthPlace: 'Kyiv / Kiev Governorate (probable)',
    evidence: 'primary',
    skipGedcomSource: true,
    story:
      'Maternal 2nd great-grandfather (Generation 4) — NEWLY DISCOVERED & VERIFIED IN PRIMARY MILITARY ARCHIVES (2026)! Established directly through his son Grigory Borisovich Gutnik’s ("Гутник Григорий Борисович", b. 13 March 1910 in Kyiv) five primary Soviet military records at TsAMO RF (Fond 58-818883-644 Entry № 121; Fond 56-12220-52 Entry № 76; Officer Service Card УПК). Because Grigory was born in Kyiv on 13 March 1910, Boris Gutnik was born roughly c. 1875–1890 in Kyiv or Kiev Governorate (potentially connecting to the 19th-century Radomyshl/Chernobyl Gutnik artisans in DAKO 280-2-641/1000). Touchingly, his granddaughter Lilya Kamenetsky (née Gutnik) named her eldest son Boris Kamenetsky — preserving Boris Gutnik’s name across generations!',
    notes: [
      'Added from primary TsAMO RF military archives (2026): Grigory’s consistent patronymic "Борисович" across all 5 TsAMO records proves his father’s given name was Boris (Борис / בוריס; Hebrew likely Borukh / Baruch).',
      'Next archival step to push Generation 5: search Kyiv 1910 Jewish Birth Registers (TsDIAK Fond 1164, Op. 1, March 1910!) for Grigory’s birth entry on 13 Mar 1910 (or 28 Feb 1910 Old Style) to reveal Boris Gutnik’s full patronymic, town of registration, and his wife’s name!',
    ],
    placeIds: ['kyiv', 'radomyshl'],
    artifactIds: ['art-tsamo-1941-report', 'art-tsamo-1959-cancel', 'art-grigory-portrait-tsamo'],
    extraSources: [
      {
        id: 'src-tsamo-boris-patronymic',
        title: 'TsAMO RF Military Files — Patronymic Proof ("Гутник Григорий Борисович")',
        repository: 'Central Archive of the RF Ministry of Defense (TsAMO) via Pamyat Naroda',
        callNumber: 'Fond 58-818883-644 (Entry № 121) & Fond 56-12220-52 (Entry № 76)',
        date: '1932–1959',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        type: 'primary-photo',
        originalText: 'ГУТНИК Григорий Борисович, род. 13.03.1910, г. Киев',
        translation: 'GUTNIK Grigory Borisovich [son of Boris], born 13 Mar 1910, Kyiv.',
        note: 'Primary Soviet military proof pushing the maternal Gutnik lineage back to Generation 4.',
      },
    ],
  },
  I500102: {
    displayName: 'Duvid (David) Tesler',
    cyrillicName: 'Дувид (Давид) Теслер',
    hebrewName: 'דוד (דוביד) טסלר',
    birthPlace: 'Brusyliv (м. Брусиловъ), Radomyshl Uyezd, Kyiv Gov. (c. 1825–1835)',
    evidence: 'primary',
    skipGedcomSource: true,
    story:
      'Maternal 3rd great-grandfather (Generation 5 — EARLIEST PRIMARY-VERIFIED ANCESTOR IN OUR ENTIRE FAMILY TREE!!). Discovered in December 2026 via the First All-Russian Imperial Census of 28 January 1897 (DAKO 384-9-184, Sheet 38, Row 1), which records his son Shimon as "Теслеръ Шимонъ Дувидовъ" (Shimon, son of Duvid Tesler), age 40, born and legally registered in the shtetl of Brusyliv (м. Брусиловъ, Radomyshl Uyezd, Kyiv Governorate)! Because Shimon named his second son Duvid (David, I500046, born ~1883 in Kocheriv), Ashkenazi naming tradition strongly indicates that grandfather Duvid Tesler had already passed away before ~1883!',
    notes: [
      'Added from primary 1897 Imperial Census (DAKO 384-9-184, Sheet 38): pushes the maternal Tesler lineage back to Generation 5 (c. 1830s) in Brusyliv!',
      'Next archival step to push Generation 6 (c. 1800): inspect the 1858 & 1850 Brusyliv Jewish Revision Lists (DAKO Fond 280, Op. 2) for Duvid Tesler and his newborn son Shimon (age ~1 in 1858)!',
    ],
    placeIds: ['brusyliv', 'kocheriv'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
    extraSources: [
      {
        id: 'src-dako-1897-duvid',
        title: '1897 Imperial Census — Patronymic Proof ("Теслеръ Шимонъ Дувидовъ", b. Brusyliv)',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 384, op. 9, del. 184, p. 38, Row 1',
        date: '28 Jan 1897',
        type: 'primary-photo',
        originalText: '1. Теслеръ Шимонъ Дувидовъ · 40 · м. Брусиловъ',
        translation: '1. Tesler Shimon son of Duvid · age 40 · town of Brusyliv.',
        note: 'Primary imperial census proof unlocking Generation 5 ancestor Duvid Tesler of Brusyliv!',
      },
    ],
  },
  I500103: {
    displayName: 'Berko (Boris) [of Yuriv]',
    cyrillicName: 'Берко (Борис) [из д. Юров]',
    hebrewName: 'ברקו (בוריס) [מיורוב]',
    birthPlace: 'Yuriv (д. Юровъ), Radomyshl Uyezd, Kyiv Gov. (c. 1830–1840)',
    evidence: 'primary',
    skipGedcomSource: true,
    story:
      'Maternal 3rd great-grandfather (Generation 5 — NEWLY DISCOVERED IN THE 1897 IMPERIAL CENSUS!). Proven directly through Row 2 of DAKO 384-9-184, Sheet 38 (28 Jan 1897, Kocheriv), which names his daughter as "Теслеръ Двора Беркова" (Dvora, daughter of Berko), age 35, born in the village of Yuriv (д. Юровъ, Radomyshl Uyezd, Kyiv Governorate, just ~10 km from Kocheriv!). Touchingly, Dvora named her third son Borukh/Boris Tesler (I500042, born ~1887) — echoing her father Berko (Yiddish diminutive of Barukh/Dov-Ber)!',
    notes: [
      'Added from primary 1897 Imperial Census (DAKO 384-9-184, Sheet 38, Row 2): unlocks Generation 5 on Dvora’s paternal side in Yuriv!',
    ],
    placeIds: ['kocheriv', 'brusyliv'],
    artifactIds: ['art-dako-1897-tesler-kocheriv'],
    extraSources: [
      {
        id: 'src-dako-1897-berko',
        title: '1897 Imperial Census — Patronymic Proof ("Теслеръ Двора Беркова", b. Yuriv)',
        repository: 'DAKO (via Wikimedia Commons)',
        callNumber: 'Fund 384, op. 9, del. 184, p. 38, Row 2',
        date: '28 Jan 1897',
        type: 'primary-photo',
        originalText: '2. Теслеръ Двора Беркова · 35 · д. Юровъ',
        translation: '2. Tesler Dvora dau. of Berko · age 35 · village of Yuriv.',
      },
    ],
  },
  I500104: {
    displayName: 'Barukh Bezman',
    cyrillicName: 'Барух Безман',
    hebrewName: 'ברוך בזמן',
    birthPlace: 'Kyiv / Zhytomyr region (probable)',
    evidence: 'primary',
    skipGedcomSource: true,
    story:
      'Father of Yosif (Iosif) Barukhovich Bezman (I500058, b. 1888) — NEWLY DISCOVERED IN PRIMARY ARCHIVES (Dec 2026)! Proven via Yad Vashem’s February 1942 Tashkent Evacuation Card File (Item #11247509), which records his son Iosif Bezman (b. 1888, Kyiv) with father’s first name "Barukh." Touchingly, Yosif & Tzila named their son Boris (Borukh) Bezman (I500061) — continuing Barukh’s name!',
    placeIds: ['kyiv', 'korostyshiv'],
    extraSources: [
      {
        id: 'src-yv-barukh-bezman',
        title: 'Yad Vashem Tashkent Card File — Patronymic Proof ("Iosif Bezman, Father: Barukh")',
        repository: 'Yad Vashem Central Database',
        callNumber: 'Item ID 11247509',
        date: 'Feb 1942',
        url: 'https://collections.yadvashem.org/en/names/11247509',
        type: 'holocaust-record',
      },
    ],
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
  const sources: SourceRef[] = [...(meta.extraSources || [])];
  if (!meta.skipGedcomSource) {
    sources.push({
      id: `src-ged-${id}`,
      title: `MyHeritage GEDCOM Export — ${id}`,
      repository: 'Strigevsky Family Tree (Exported 28 Dec 2026)',
      callNumber: `MH:${id}`,
      date: raw.updated ? raw.updated.split(' ').slice(0, 3).join(' ') : undefined,
      type: 'family-gedcom',
      note: 'User-provided starting family record.',
    });
  }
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
    birthYear: meta.birthYear ?? parseYear(raw.birthDate),
    birthDisplay: meta.birthDisplay ?? formatDate(raw.birthDate),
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
