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
    displayName: 'Grigory Gutnik',
    cyrillicName: 'Григорий Гутник',
    evidence: 'primary',
    story:
      'Maternal great-grandfather and bridge between two extended branches of the tree. Before WWII he lived in Kyiv with his wife Raisa (Rachel) Tesler (1907–1961) and daughters Vera (Strigevsky) and Lilya (Kamenetsky, b. 7 Oct 1937). Drafted into the Red Army before the Nazi occupation of Kyiv (Sept 1941), he was officially reported Missing in Action on 6 October 1941 (cited via Pamyat Naroda prikaz9180236 in Rashel’s 2015 oral history project). Miraculously, Grigory survived — working at a weapons factory in Russia! Raisa never lost faith, refusing a wealthy suitor’s proposal; years later an old family friend outside Lilya’s school in Kyiv gave Raisa his address, and a year later Raisa and Lilya traveled to Russia and reunited with him! He is also recorded married to Hannah (F500026, mother of Dmitry Dunayevsky and Larisa Litvak).',
    notes: [
      'Direct Red Army MIA link (from Rashel’s 2015 project): https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/ — open in a personal browser to read his exact patronymic, birth year, birthplace, and pre-war Kyiv address!',
      'Confirming Grigory’s patronymic (from Pamyat Naroda or Lilya’s 7 Oct 1937 birth certificate) will bridge directly to the 1834/1850 Radomyshl Gutnik households (DAKO 280-2-641 / 1000).',
      'Do not confuse with the unrelated Kiev/Crimea Grigory Gutnik featured in the Centropa archive (1910–1990s), or the 1937/1938 evacuated children on Yad Vashem.',
    ],
    placeIds: ['kyiv', 'radomyshl', 'korostyshiv', 'chernobyl', 'zhytomyr'],
    artifactIds: ['art-lilya-testimony-2015', 'art-raisa-lilya-sister-1940s', 'art-radomyshl-stamp-1927', 'art-radomyshl-synagogue'],
    extraSources: [
      {
        id: 'src-pamyat-naroda-grigory',
        title: 'Red Army MIA Order — Grigory Gutnik (6 Oct 1941)',
        repository: 'Pamyat Naroda (RF Ministry of Defense Archive)',
        callNumber: 'memorial-chelovek_prikaz9180236',
        date: '6 Oct 1941',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        type: 'historical-reference',
        note: 'Cited in footnote 2 of Rashel Strigevsky’s Dec 2015 oral history project. Open directly in browser to extract patronymic & birthplace.',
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
        note: 'Regional surname presence only; direct descent from these specific households awaits patronymic verification.',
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
    cyrillicName: 'Раиса (Рахель) Гутник (Теслер)',
    hebrewName: 'ראיסה (רחל) גוטניק (טסלר)',
    birthPlace: 'Korostyshiv, Ukraine (probable)',
    evidence: 'primary',
    photo: './media/raisa_lilya_sister_1940s.jpg',
    story:
      'Maternal great-grandmother and emotional heart of this archive. Born in 1907 to Rabbi Shimon Tesler of Korostyshiv and Vera (Dvoyra) — one of 13 children. In 1927 (age 20) she sat with a sister at V. B. Grzhibovsky’s historic studio in Radomyshl (negative № 5). Before WWII, she lived in Kyiv with her husband Grigory Gutnik and daughters Vera & Lilya (b. 1937), working at a building-tools factory. When Grigory was drafted into the Red Army (reported MIA 6 Oct 1941), Raisa evacuated Kyiv with her sister, her ~85-year-old mother Dvoyra, and 4.5-year-old Lilya in freezing cattle cars (~100 per wagon) to Uzbekistan — caring single-handedly for two sisters shot in the head during a German bombardment stop while relatives who remained behind were betrayed and murdered in forest pits. Living in a windowless Uzbekistan barak on oilcake (zhmykh), turnips, and bread coupons, she worked day and night as a hostel cleaner and occasional accountant — letting her 85-year-old mother sleep on the lone iron bed and lovingly refusing Lilya’s kindergarten bread scraps. She even turned down a wealthy Polish suitor’s marriage proposal out of unwavering faith that Grigory was alive. Returning to liberated Kyiv (after Nov 6, 1943) to a destroyed home, she shared 2 factory rooms with ~15 relatives (sleeping under a table) and sewed white shoes out of old bedsheets so Lilya could walk to school — until a family friend brought news that Grigory was alive at a Russian weapons factory and the family miraculously reunited! Passed away in 1961.',
    notes: [
      'PRIMARY AUDIT COMPLETE: All 133 pages of Korostyshiv’s 1907 Jewish Birth Register (TsDIAK 1167-1-349) were visually scanned — 0 Tesler entries! Next targets: 1906 (1167-1-345), 1908 (663-1-55), or Radomyshl/Zhytomyr registers (especially noting mother Dvoyra was ~85 in 1941–42).',
      'New visual clue: comparing the identified c. 1944–1946 portrait (Raisa on right, Lilya center, sister left) with the 1927 Radomyshl portrait (IMG_3104) strongly suggests Raisa appears on the RIGHT in both photos!',
      'Read the full 7-page Hebrew oral history testimony ("סיפור בריחה של סבתא רבתא", recorded by Rashel from Great-Aunt Lilya on 1 Dec 2015) in the Artifacts Gallery.',
      'Naming mystery ("The Three Raisas"): granddaughter Raisa (Raya) Strigevsky (I500002) plus nieces Raisa Tesler & Raisa Bezman all share her name.',
    ],
    artifactIds: [
      'art-raisa-lilya-sister-1940s',
      'art-lilya-testimony-2015',
      'art-radomyshl-portrait-1927',
      'art-radomyshl-stamp-1927',
      'art-radomyshl-street',
      'art-radomyshl-synagogue',
      'art-teteriv-1905',
    ],
    placeIds: ['korostyshiv', 'radomyshl', 'kyiv', 'uzbekistan', 'zhytomyr'],
    extraSources: [
      {
        id: 'src-lilya-interview-2015',
        title: 'Oral History Interview with Great-Aunt Lilya Kamenetsky (Full 7-pp. PDF)',
        repository: 'Family Archive — Rashel Strigevsky & Valeria Khotulov',
        date: '1 Dec 2015',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'family-memory',
        originalText: 'סיפור בריחה של סבתא רבתא (ראיון עם ליליה קמנצקי, 1.12.2015)',
        translation: 'Great-Grandmother’s Escape Story (interview with Great-Aunt Lilya Kamenetsky, 1 Dec 2015) — includes c. 1944–1946 portrait of Raisa, Lilya & sister.',
        note: 'Firsthand eyewitness testimony documenting the Kyiv → Uzbekistan WWII evacuation, survival in the barak, return to liberated Kyiv, and miraculous reunion with Grigory.',
      },
      {
        id: 'src-photo-1940s-raisa',
        title: 'Portrait of Raisa Gutnik, Daughter Lilya & Sister (c. 1944–1946)',
        repository: 'Family Archive (via Great-Aunt Lilya Kamenetsky)',
        date: 'c. 1944–1946',
        type: 'primary-photo',
        originalText: 'מימין זו ראיסה גוטניק, באמצע זו בתה ליליה ומשמאל זו אחותה',
        translation: 'On the right is Raisa Gutnik, in the middle is her daughter Lilya, and on the left is her sister.',
      },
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
    cyrillicName: 'Соломон Стрижевский',
    hebrewName: 'שלמה סטריז׳בסקי',
    evidence: 'secondary',
    dataFlag: 'Corrected display: imported Geni/GEDCOM mistakenly encoded Solomon as SEX F and Olga as SEX M.',
    story:
      'Maternal 2nd great-grandfather. Father of Mark, Anatoly, and Maria Strigevsky. Possibly linked to the 19th-century Strigevsky / Strizhavsky (Стрижавский) families recorded continuously in Korostyshiv and Radomyshl (1816, 1834, 1862, 1865, 1897). Forensic audits of both ANU Tree 13552 (282 Strigevsky entries) and Yad Vashem Ukraine confirmed 0 direct matches for Solomon — the 3 Yad Vashem father="Solomon/Shlyoma" records belong to separate Poltava/Vinnitsa families.',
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
      'Maternal 2nd great-grandfather and the earliest documented communal leader in the family tree. The GEDCOM preserves his Hebrew title "רב בעיר קורוסטישיב" — Rabbi in the city of Korostyshiv. He led a family of 13 children with Vera (Dvoyra) in one of Ukraine’s most storied Jewish shtetls (Yiddish: Korshev). Our primary visual audit of all 133 pages of Korostyshiv’s 1907 Jewish Birth Register (TsDIAK 1167-1-349) confirmed that official Crown Rabbi Grinshpun ("Раввинъ Гриншпунъ") signed 1907 civil entries (with circumcisions by Rabbi Moshko Shpigelman) — alongside published Crown Rabbis Horodetsky (1892), Menakhem Bialik (1900s), and Ratner (1914) — strongly confirming Rabbi Shimon served as a spiritual community rabbi (rav) or dayyan rather than state Crown Rabbi.',
    notes: [
      'Chronological Ashkenazi naming clue: TWO grandsons — Shimon Tesler (I500057, son of Boris) and Shimon Tesler (I500066, son of David) — were named directly after Rabbi Shimon, strongly indicating he had already passed away before their births.',
      'Primary 1907 audit (TsDIAK 1167-1-349) verified Crown Rabbi Grinshpun & mohel Rabbi Moshko Shpigelman in 1907; checking DAKO 1-142-526 (1908) may further clarify Shimon’s communal role.',
      'Kyiv → Uzbekistan convergence: Great-Aunt Lilya’s 2015 testimony proves the family lived in Kyiv pre-war and evacuated to Uzbekistan, boosting the Nov 1944 Yad Vashem Collection 5749053 lead for P. S. & S. S. Tesler!',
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
    evidence: 'primary',
    story:
      'Maternal 2nd great-grandmother (estimated birth c. 1856–1857 based on eyewitness granddaughter Lilya’s testimony!). Wife of Rabbi Shimon Tesler of Korostyshiv and mother of 13 children. According to Great-Aunt Lilya Kamenetsky’s Dec 1, 2015 oral history testimony, at approximately 85 years old in 1941 Dvoyra survived the harrowing Red Army cattle-car evacuation from Kyiv to Uzbekistan alongside her daughter Raisa, another daughter, and 4.5-year-old granddaughter Lilya! Inside their tiny windowless Uzbekistan barak, 85-year-old Dvoyra was the only one given the iron bed without a mattress (which doubled as their dining table by day), while the rest of the family slept on wooden beams.',
    notes: [
      'Chronological breakthrough from Lilya’s 2015 testimony: being ~85 years old during the 1941–1942 Uzbekistan evacuation places Dvoyra’s birth around c. 1856–1857!',
      'Maiden surname unknown — locating any of her 13 children’s birth or marriage entries in TsDIAK 1167/663 should reveal it.',
    ],
    placeIds: ['korostyshiv', 'kyiv', 'uzbekistan'],
    artifactIds: ['art-lilya-testimony-2015', 'art-korostyshiv-1628', 'art-radomyshl-street'],
    extraSources: [
      {
        id: 'src-lilya-interview-2015-dvoyra',
        title: 'Oral History Interview with Granddaughter Lilya Kamenetsky (PDF)',
        repository: 'Family Archive (Rashel Strigevsky, 1 Dec 2015)',
        date: '1 Dec 2015',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'family-memory',
        note: 'Documents Dvoyra (~age 85) evacuating Kyiv → Uzbekistan in 1941 with Raisa, Rozaliya, and 4.5-year-old Lilya.',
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
      'Daughter of Rabbi Shimon Tesler of Korostyshiv and Vera (Dvoyra), and lifelong companion of her sister Raisa (Rachel) Gutnik (1907–1961)! Confirmed directly by family: Rozaliya is the sister photographed on the LEFT beside Raisa in BOTH the iconic 1927 Radomyshl studio portrait (V. B. Grzhibovsky, negative № 5) AND the c. 1944–1946 wartime/post-war portrait framing young Lilya Gutnik! Together with Raisa, their ~85-year-old mother Dvoyra, and 4.5-year-old Lilya, Rozaliya survived the harrowing 1941–1943 Red Army cattle-car evacuation from Kyiv to Uzbekistan and lived beside them in the windowless Uzbekistan barak.',
    notes: [
      'Mystery solved (2026): positively identified by family on the LEFT of both IMG_3104 (1927 Radomyshl) and the c. 1944–1946 portrait with Lilya and Raisa!',
    ],
    placeIds: ['korostyshiv', 'radomyshl', 'kyiv', 'uzbekistan'],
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
    displayName: 'Boris Tesler',
    cyrillicName: 'Борис Теслер',
    hebrewName: 'בוריס טסלר',
    evidence: 'secondary',
    story:
      'Son of Rabbi Shimon Tesler and Vera (Dvoyra), brother of Raisa (1907–1961). Married Roza and had three children: Anna, Raisa, and Shimon Tesler. Naming his son Shimon (as did his brother David) is a strong Ashkenazi memorial clue that their father Rabbi Shimon had already passed away; naming his daughter Raisa echoes either his sister Raisa (1907–1961) or an earlier matriarch Rachel/Raizl.',
    placeIds: ['korostyshiv'],
  },
  I500043: {
    displayName: 'Tzila Bezman (née Tesler)',
    maidenName: 'Tesler',
    marriedName: 'Bezman',
    cyrillicName: 'Циля Безман (Теслер)',
    hebrewName: 'צילה בזמן (טסלר)',
    evidence: 'secondary',
    story:
      'Daughter of Rabbi Shimon Tesler and Vera (Dvoyra), sister of Raisa (1907–1961) — a strong candidate for the companion in the 1927 Radomyshl studio portrait. Married Yosif Bezman; mother of Boris, Manya, and Raisa Bezman. A complete audit of all 15 Bezman victims murdered in Korostyshiv in 1941 (Yad Vashem archival list) found ZERO entries for Tzila, Boris, Manya, or Raisa — suggesting her immediate family may have moved or evacuated before July 1941, while adult Korostyshiv Bezmans (Nukhim b. 1889, Brushko b. 1891, Basya b. 1900, Sura b. 1901) may have been her husband Yosif’s relatives.',
    notes: [
      'Chronological verification ruled out Yad Vashem victim "Yos Bezman" (#6207459, b. 1927 — a 14-year-old boy shot in 1941) as Tzila’s husband Yosif Bezman.',
    ],
    placeIds: ['korostyshiv', 'radomyshl'],
    artifactIds: ['art-radomyshl-portrait-1927', 'art-raisa-lilya-sister-1940s'],
    extraSources: [
      {
        id: 'src-yv-bezman-korostyshev',
        title: 'Yad Vashem Audit: All 15 Bezman Victims in Korostyshev (1941–1943)',
        repository: 'Yad Vashem Central Database',
        callNumber: 'Item IDs 6203981–6210410',
        date: '1941–1943',
        url: 'https://collections.yadvashem.org/en/names/search-results-names?page=1&gn_last_name=Bezman&gnt_last_name=yvSynonym&gn_place=Korostyshev&gnt_place=yvSynonym',
        type: 'holocaust-record',
        note: 'All 15 records lack parent/spouse names; Yos Bezman (b. 1927) eliminated by age as Tzila’s husband. Regional Korostyshiv Bezman kin candidates remain.',
      },
    ],
  },
  I500044: {
    displayName: 'Rebeka Tesler',
    maidenName: 'Tesler',
    cyrillicName: 'Ревекка Теслер',
    hebrewName: 'רבקה טסלר',
    evidence: 'secondary',
    story:
      'Daughter of Rabbi Shimon Tesler and Vera (Dvoyra), sister of Raisa (1907–1961). Notably married Samuil Tesler (F500018, son Yanik Tesler) — a same-surname union! In Eastern European rabbinic families, same-surname marriages frequently point either to a cousin marriage preserving rabbinic lineage or to two distinct Tesler branches from the Zhytomyr/Korostyshiv region.',
    notes: ['Confirm with family elders whether Samuil Tesler was a Tesler cousin or from an unrelated Tesler family.'],
    placeIds: ['korostyshiv'],
    artifactIds: ['art-radomyshl-portrait-1927', 'art-raisa-lilya-sister-1940s'],
  },
  I500045: {
    displayName: 'Soniya Nizovsky (née Tesler)',
    maidenName: 'Tesler',
    marriedName: 'Nizovsky',
    cyrillicName: 'Соня Низовская (Теслер)',
    hebrewName: 'סוניה ניזובסקי (טסלר)',
    evidence: 'secondary',
    story:
      'Daughter of Rabbi Shimon Tesler and Vera (Dvoyra), sister of Raisa (1907–1961). Married Emil Nizovsky; mother of Vova Nizovsky (I500100 — manually added in September 2025, signaling direct living family recollection of this branch!). Targeted Yad Vashem searches returned 0 Shoah victim hits for Soniya or Emil Nizovsky, and our ANU audit showed Belarus Tree 3072 (Slutsk) is a separate family.',
    placeIds: ['korostyshiv'],
    artifactIds: ['art-radomyshl-portrait-1927', 'art-raisa-lilya-sister-1940s'],
  },
  I500046: {
    displayName: 'David Tesler',
    cyrillicName: 'Давид Теслер',
    hebrewName: 'דוד טסלר',
    evidence: 'secondary',
    story:
      'Son of Rabbi Shimon Tesler and Vera (Dvoyra). Married Genya (who shares a given name with David’s sister Genya Tesler, I500051) and named their son Shimon Tesler (I500066) — reinforcing the Ashkenazi memorial naming clue alongside his brother Boris’s son Shimon (I500057).',
    placeIds: ['korostyshiv'],
  },
  I500049: {
    displayName: 'Peter Tesler',
    cyrillicName: 'Пётр Теслер',
    hebrewName: 'פטר / פיוטר טסלר',
    evidence: 'secondary',
    story:
      'Son of Rabbi Shimon Tesler and Vera (Dvoyra) of Korostyshiv. HIGH-PRIORITY CANDIDATE LEAD (boosted by Lilya’s 2015 Kyiv → Uzbekistan testimony!): Yad Vashem Collection 5749053 (Nov 1944; audited online: no scan attached) records "P. Tesler" (father initial "S.", Item #6522848) living together with "S. Tesler" (father initial "S.", Item #6523102) at Volosskaya Street 31/8 in Kyiv’s historic Jewish Podil district — both evacuated together to Tashkent (Lakhuti Street 15/3). Because only initials appear online, direct confirmation awaits ordering Collection 5749053 from Yad Vashem or elder confirmation.',
    notes: [
      'Audited online: no scan is attached to Yad Vashem #6522848 or Source Collection 5749053 — order scan via Yad Vashem Reference Desk.',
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
        note: 'Initial-only candidate lead (Volosskaya St. 31/8, Kyiv → Lakhuti St. 15/3, Tashkent). Online scan not yet attached; strengthened by Lilya’s Kyiv → Uzbekistan testimony.',
      },
    ],
  },
  I500050: {
    displayName: 'Shlomo Tesler',
    cyrillicName: 'Шломо (Соломон) Теслер',
    hebrewName: 'שלמה טסלר',
    evidence: 'secondary',
    story:
      'Son of Rabbi Shimon Tesler and Vera (Dvoyra) of Korostyshiv. Shares a high-priority candidate lead with his brother Peter: Yad Vashem Collection 5749053 (#6523102, no online scan attached) records "S. Tesler" (father initial "S.") residing alongside "P. Tesler" (#6522848) at Volosskaya Street 31/8 in Kyiv’s Podil and evacuating together to Tashkent (Lakhuti Street 15/3, Nov 1944) — paralleling Raisa & Dvoyra’s verified Kyiv → Uzbekistan route!',
    placeIds: ['korostyshiv', 'kyiv', 'uzbekistan'],
    extraSources: [
      {
        id: 'src-yv-tesler-podil-s',
        title: 'Yad Vashem Candidate Lead: S. Tesler (Father: S.) — Kyiv Podil → Tashkent',
        repository: 'Yad Vashem Central Database (Collection 5749053)',
        callNumber: 'Item ID 6523102 / Doc 5749053',
        date: 'Nov 1944',
        url: 'https://collections.yadvashem.org/en/names/6523102',
        type: 'holocaust-record',
        note: 'Initial-only candidate lead (Volosskaya St. 31/8, Kyiv → Lakhuti St. 15/3, Tashkent). Only P. & S. Tesler appear at either address.',
      },
    ],
  },
  I500058: {
    displayName: 'Yosif Bezman',
    cyrillicName: 'Иосиф Безман',
    hebrewName: 'יוסף בזמן',
    evidence: 'secondary',
    story:
      'Husband of Tzila Bezman (née Tesler) and father of Boris, Manya, and Raisa Bezman. Yad Vashem’s 1941–1943 Korostyshiv murder list records 15 Bezman victims, including adult men Nukhim (b. 1889), Brushko (b. 1891), and Naum Bezman — potential Korostyshiv kin of Yosif — while "Yos Bezman" (b. 1927, #6207459) was a 14-year-old boy and therefore ruled out as Yosif himself. WWII Jewish veteran rolls also note Bezman soldiers from Kyiv and Ovruch (Zhytomyr region).',
    placeIds: ['korostyshiv'],
  },
  I500062: {
    displayName: 'Samuil Tesler',
    cyrillicName: 'Самуил Теслер',
    hebrewName: 'שמואל טסלר',
    evidence: 'secondary',
    story:
      'Husband of Rebeka Tesler (I500044) and father of Yanik Tesler. Because both spouses carry the surname Tesler, elders should be asked whether Samuil was a cousin from the Korostyshiv rabbinic line or from a second Tesler household.',
    placeIds: ['korostyshiv'],
  },
  I500068: {
    displayName: 'Lilya Kamenetsky (née Gutnik)',
    maidenName: 'Gutnik',
    cyrillicName: 'Лиля Каменецкая (Гутник)',
    evidence: 'primary',
    photo: './media/raisa_lilya_sister_1940s.jpg',
    story:
      'Maternal great-aunt and primary eyewitness keeper of our WWII family history! Born 7 October 1937 to Grigory Gutnik and Raisa (Rachel) Tesler; sister of Vera Strigevsky (Gutnik). On 1 December 2015 she sat down with Rashel Strigevsky for an unforgettable oral history interview ("סיפור בריחה של סבתא רבתא" — preserved in full PDF in the Artifacts Gallery!), recounting how at age 4.5 she was evacuated from Kyiv to Uzbekistan in freezing cattle cars with her mother Raisa, her aunt, and her ~85-year-old grandmother Dvoyra Tesler; how she secretly brought bread scraps from kindergarten so her mother wouldn’t starve; how upon returning to liberated Kyiv (after Nov 6, 1943) they slept under a table in 2 factory rooms shared by 15 relatives and Raisa sewed white shoes out of old bedsheets so Lilya could walk to school; and how they miraculously reunited with her father Grigory at a weapons factory in Russia! Married Lev Kamenetsky (sons Boris and Rostik); after Lev’s passing (F500021), she married Issak Kamenetsky (F500025).',
    notes: [
      'Lilya’s full 7-page oral history interview PDF (1 Dec 2015) and childhood portrait with Raisa & her aunt (c. 1944–1946) are now embedded in the Artifacts Gallery!',
      'Lilya’s 7 Oct 1937 birth certificate (alongside Grigory’s Pamyat Naroda link) is the fastest document to confirm Grigory Gutnik’s patronymic.',
    ],
    placeIds: ['kyiv', 'uzbekistan', 'zhytomyr', 'israel'],
    artifactIds: ['art-raisa-lilya-sister-1940s', 'art-lilya-testimony-2015'],
    extraSources: [
      {
        id: 'src-lilya-interview-2015-lilya',
        title: 'Oral History Interview with Lilya Kamenetsky (Full 7-pp. PDF)',
        repository: 'Family Archive — Rashel Strigevsky & Valeria Khotulov',
        date: '1 Dec 2015',
        url: './docs/raisa_gutnik_escape_testimony_2015.pdf',
        type: 'family-memory',
        note: 'Firsthand eyewitness narrative & c. 1944–1946 photograph of Raisa, Lilya, and Raisa’s sister.',
      },
    ],
  },
  I500081: {
    displayName: 'Hannah',
    cyrillicName: 'Ханна / Анна',
    hebrewName: 'חנה',
    evidence: 'family',
    story:
      'Recorded as a second spouse of Grigory Gutnik (F500026) and mother of Dmitry Dunayevsky and Larisa Litvak — weaving the Dunayevsky and Litvak branches into this blended family story. Passed away (date unrecorded). Touchingly, her great-granddaughter Hannah (I500097, daughter of Valeria Litvak & Andrew) likely carries her name forward across four generations.',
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
    displayName: 'Vova Nizovsky',
    cyrillicName: 'Вова Низовский',
    evidence: 'family',
    story:
      'Son of Emil Nizovsky and Soniya (née Tesler). Notably added to the family tree directly in September 2025 (separate from the April 2023 Geni import), making his descendants a prime living contact for photos and stories of Rabbi Shimon Tesler’s children.',
    placeIds: ['korostyshiv'],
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
