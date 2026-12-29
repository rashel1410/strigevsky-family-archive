import { MysteryItem } from '../types';

export const MYSTERIES: MysteryItem[] = [
  {
    id: 'mys-raisa-1907',
    title: 'Locate Raisa (Rachel) Tesler’s Birth Record (1907 Korostyshiv Book Audited!)',
    priority: 'high',
    branch: 'Tesler',
    summary:
      'PRIMARY SCAN COMPLETED: Every single entry across all 133 pages (65 Russian/Hebrew spreads, Jan–Dec 1907) of the Korostyshiv Jewish Birth Register (TsDIAK 1167-1-349) has been visually audited — with ZERO entries for Tesler, Strigevsky, Gutnik, Bezman, Nizovsky, Kamenetsky, Litvak, Dunayevsky, or Badun! Combined with Great-Aunt Lilya’s testimony that Raisa’s mother Dvoyra was ~85 during the 1941–1942 Uzbekistan evacuation (born c. 1856–1857), Raisa’s birth was likely registered a year earlier/later (1906 or 1908) or in a neighboring community (Radomyshl, Zhytomyr, or Kyiv).',
    whyItMatters:
      'Eliminating the 1907 Korostyshiv volume focuses our search cleanly on 1906 (TsDIAK 1167-1-345, 151 pp.), 1908 (663-1-55), earlier sibling years (1880s–1905), and Radomyshl/Zhytomyr registers to unlock Dvoyra’s maiden surname and Rabbi Shimon’s patronymic.',
    hypotheses: [
      'SCANNED & RULED OUT: TsDIAK 1167-1-349 (1907 Korostyshiv Jewish births, 133 pp.) contains 0 Tesler / Strigevsky / Gutnik / Bezman entries (only unrelated lookalike "Beizerman" on pp. 53 & 119).',
      'Civil age offset ±1 year: check 1906 (TsDIAK 1167-1-345, 151 pp.) or 1908 (TsDIAK 663-1-55) — or slightly earlier births given Dvoyra’s ~age 85 in 1941–1942.',
      'Alternatively, Rabbi Shimon’s family may have been registered in Radomyshl, Kocheriv (1897 exact "Теслер" in DAKO 384-9-184), Zhytomyr, or Kyiv by 1907.',
    ],
    nextSteps: [
      'Scan TsDIAK 1167-1-345 (1906 Korostyshiv Jewish Births, 151 pp.) and 1903–1905 / 1908 volumes for Raisa or her 12 siblings.',
      'Inspect 1897 Census DAKO 384-9-184 (Kocheriv "Теслер") and DAKO 384-9-11 (Radomyshl "Теслеров") for Rabbi Shimon’s household.',
      'Cross-check Korostyshiv marriage registers (TsDIAK 663-1-63..111, 1854–1914) for Shimon & Dvoyra’s marriage (likely c. 1875–1890!).',
    ],
    elderQuestions: [
      'Did Raisa celebrate her birthday on a specific civil or Hebrew date — or could she have been born slightly before/after 1907?',
      'What was her mother Dvoyra/Vera’s maiden surname, and did elders recall her exact age during the 1941–43 Uzbekistan evacuation (~85 per Lilya)?',
      'Which sister is photographed on the left beside Raisa & Lilya in the c. 1944–1946 portrait, and which two sisters were wounded in the head during the train escape?',
    ],
    searchPortals: [
      { label: 'Yad Vashem — Tesler', url: 'https://collections.yadvashem.org/en/names/search-results?lastName=Tesler' },
      { label: 'JewishGen Ukraine DB', url: 'https://www.jewishgen.org/databases/Ukraine/' },
      { label: 'Gravez (Israel)', url: 'https://gravez.me/en/search' },
    ],
    archiveLinks: [
      {
        label: '1907 Korostyshiv Births (AUDITED: 0 matches)',
        callNumber: 'TsDIAK 1167-1-349',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%A6%D0%94%D0%86%D0%90%D0%9A_1167-1-349_%D0%9C%D0%B5%D1%82%D1%80%D0%B8%D1%87%D0%BD%D0%B0_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D1%94%D0%B2%D1%80%D0%B5%D0%B9%D1%81%D1%8C%D0%BA%D0%BE%D1%97_%D0%B3%D1%80%D0%BE%D0%BC%D0%B0%D0%B4%D0%B8_%D0%BC-%D0%BA%D0%B0_%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D0%B8%D1%88%D1%96%D0%B2_%D0%BF%D1%80%D0%BE_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F_1907.pdf',
        note: '100% visually scanned (all 133 pp.): 0 Tesler/Strigevsky/Gutnik/Bezman entries; confirmed 1907 Crown Rabbi Grinshpun & mohel Rabbi Moshko Shpigelman.',
      },
      {
        label: '1906 Korostyshiv Jewish Birth Register (Next PDF Target)',
        callNumber: 'TsDIAK 1167-1-345',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%A6%D0%94%D0%86%D0%90%D0%9A_1167-1-345_%D0%9C%D0%B5%D1%82%D1%80%D0%B8%D1%87%D0%BD%D0%B0_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D1%94%D0%B2%D1%80%D0%B5%D0%B9%D1%81%D1%8C%D0%BA%D0%BE%D1%97_%D0%B3%D1%80%D0%BE%D0%BC%D0%B0%D0%B4%D0%B8_%D0%BC-%D0%BA%D0%B0_%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D0%B8%D1%88%D1%96%D0%B2_%D0%BF%D1%80%D0%BE_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F_1906.pdf',
        note: '151 pages — next primary target if Raisa’s birth was offset by a year.',
      },
      {
        label: 'Complete TsDIAK 663 / 1167 Inventory (J-Roots)',
        callNumber: 'TsDIAK 663-1-1..204',
        url: 'https://forum.j-roots.info/viewtopic.php?t=5951',
        note: 'Lists 203 Korostyshiv Rabbinate files (births 1844–1916, marriages 1854–1914, deaths 1854–1915).',
      },
    ],
    linkedPersonIds: ['I500030', 'I500036', 'I500037'],
  },
  {
    id: 'mys-shimon-rabbi',
    title: 'BREAKTHROUGH: Shimon Duvidov Tesler Found in 1897 Kocheriv Census! (Verify Blacksmith → Rabbi Transition)',
    priority: 'lead',
    branch: 'Tesler',
    summary:
      'MAJOR BREAKTHROUGH (Dec 2026): We located the EXACT 11-person household of Shimon & Vera (Dvora) Tesler in the 1897 Russian Imperial Census of Kocheriv (DAKO 384-9-184, Sheets 37–40)! It proves Shimon Duvidov Tesler (age 40, b. ~1857 in Brusyliv, father Duvid Tesler I500102!), wife Dvora Berkova (age 35, b. ~1862 in Yuriv, father Berko I500103!), and their first 9 children — 7 matching our tree name-for-name! In 1897, Shimon’s official taxable trade was Blacksmith (Кузнецъ), while his sons studied Yiddish/Hebrew at home — and our 26-page audit of DAKO 1-142-526 (1908) proved Korostyshiv had NO separate Crown Rabbi until June 1908, so informal spiritual leaders ("духовные лица") conducted ceremonies that were omitted from civil registers.',
    whyItMatters:
      'This single census sheet pushed BOTH Shimon’s and Dvora’s lines back to Generation 5 (c. 1830s in Brusyliv & Yuriv)! Clarifying when they moved from Kocheriv to Korostyshiv (~1898–1907) and how Shimon balanced blacksmithing with his rabbinic/spiritual role completes his life story.',
    hypotheses: [
      'In shtetl life ("Torah im Derekh Eretz"), learned rural spiritual rabbis/teachers frequently held an official trade (blacksmithing/carpentry — "Tesler" means carpenter!) to support 13 children.',
      'Between 1897 and 1907 the family moved ~18 km west from Kocheriv into Korostyshiv, where Shimon may have served one of its 5 prayer houses (cited in DAKO 1-142-526, p. 19).',
      'Brusyliv’s 1855 & 1856 birth books (TsDIAK 1167-1-1/2), 1858 marriages (1167-1-5), and 1846 omitted Jews (DAKO 280-174-1897) have now been visually audited (0 Tesler entries; 1855 "Kesler/קסלר" eliminated via Hebrew column!), narrowing Shimon’s birth sharply to 1857 or the 1858 Brusyliv Revision List (DAKO 280-2)!',
    ],
    nextSteps: [
      'Inspect Brusyliv’s 1858 & 1850 Jewish Revision Lists (DAKO Fond 280, Op. 2) and remaining 1897 Brusyliv Census volumes (DAKO 384-9-20, 22–29) to find Duvid Tesler’s kin and push to Generation 6!',
      'Search Brusyliv / Radomyshl Jewish marriage registers (c. 1877–1878) for Shimon Duvidov Tesler & Dvora Berkova to unlock Dvora’s maiden surname!',
      'Ask living grandchildren/descendants Yana Bezman (Bat Yam) & Vladimir Nizovsky (Los Angeles) about Shimon’s life as blacksmith/rabbi and his move from Kocheriv to Korostyshiv.',
    ],
    elderQuestions: [
      'For Yana Bezman (Bat Yam) & Vladimir Nizovsky (LA): Did your parents (Tzila Bezman / Soniya Nizovskaya) ever mention grandfather Shimon living in Kocheriv or Brusyliv, or working as a blacksmith as well as a rabbi/scholar?',
      'Do you remember Dvora Berkova’s maiden surname, or when & where Shimon passed away?',
      'Do you recognize the two extra 1897 daughters — Leya (b. ~1893) and Sheyndlya (b. Nov 1896) — as Yiddish birth names of Rozaliya or another sister?',
    ],
    searchPortals: [
      { label: 'DAKO 384-9-184 (1897 Kocheriv PDF)', url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_384-9-184._1897_%D1%80%D1%96%D0%BA._%D0%9B%D0%B8%D1%81%D1%82%D0%B8_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D1%83,_%D0%A0%D0%B0%D0%B4%D0%BE%D0%BC%D0%B8%D1%81%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BF%D0%BE%D0%B2%D1%96%D1%82_%D0%9A%D0%B8%D1%87%D0%BA%D0%B8%D1%80%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%B2%D0%BE%D0%BB%D0%BE%D1%81%D1%82%D1%8C_%D1%81._%D0%9A%D0%BE%D1%87%D0%B5%D1%80%D1%96%D0%B2,_7-%D0%B0_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D0%BD%D0%B0_%D0%B4%D1%96%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D1%8F,_13-%D0%B0_%D1%80%D0%B0%D1%85%D1%83%D0%BD%D0%BA%D0%BE%D0%B2%D0%B0.pdf' },
      { label: 'DAKO 1-142-526 (1908 Korostyshiv)', url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf' },
    ],
    archiveLinks: [
      {
        label: '1897 Kocheriv Census — Shimon & Dvora Tesler (Sheets 37–40)',
        callNumber: 'DAKO 384-9-184',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_384-9-184._1897_%D1%80%D1%96%D0%BA._%D0%9B%D0%B8%D1%81%D1%82%D0%B8_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D1%83,_%D0%A0%D0%B0%D0%B4%D0%BE%D0%BC%D0%B8%D1%81%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D0%BF%D0%BE%D0%B2%D1%96%D1%82_%D0%9A%D0%B8%D1%87%D0%BA%D0%B8%D1%80%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%B2%D0%BE%D0%BB%D0%BE%D1%81%D1%82%D1%8C_%D1%81._%D0%9A%D0%BE%D1%87%D0%B5%D1%80%D1%96%D0%B2,_7-%D0%B0_%D0%BF%D0%B5%D1%80%D0%B5%D0%BF%D0%B8%D1%81%D0%BD%D0%B0_%D0%B4%D1%96%D0%BB%D1%8C%D0%BD%D0%B8%D1%86%D1%8F,_13-%D0%B0_%D1%80%D0%B0%D1%85%D1%83%D0%BD%D0%BA%D0%BE%D0%B2%D0%B0.pdf',
        note: 'FULLY AUDITED & ANNOTATED IN GALLERY: proves Shimon Duvidov (40, Brusyliv), Dvora Berkova (35, Yuriv), and 9 children!',
      },
      {
        label: '1908 Korostyshiv Crown Rabbi Dossier (26 pp. Audited)',
        callNumber: 'DAKO 1-142-526',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf',
        note: 'Explains why 1907 Korostyshiv births were missed and names Dr. Naum Bialik as 1908 Crown Rabbi.',
      },
      {
        label: '1855–1856 Brusyliv Jewish Births (AUDITED: 0 Tesler)',
        callNumber: 'TsDIAK 1167-1-1 & 1-2',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%A6%D0%94%D0%86%D0%90%D0%9A_1167-1-2_%D0%9C%D0%B5%D1%82%D1%80%D0%B8%D1%87%D0%BD%D0%B0_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D1%94%D0%B2%D1%80%D0%B5%D0%B9%D1%81%D1%8C%D0%BA%D0%BE%D1%97_%D0%B3%D1%80%D0%BE%D0%BC%D0%B0%D0%B4%D0%B8_%D0%BC-%D0%BA%D0%B0_%D0%91%D1%80%D1%83%D1%81%D0%B8%D0%BB%D1%96%D0%B2_%D0%BF%D1%80%D0%BE_%D0%BD%D0%B0%D1%80%D0%BE%D0%B4%D0%B6%D0%B5%D0%BD%D0%BD%D1%8F_(1856).pdf',
        note: 'All 149 pp. audited (plus 1858 marriages 1167-1-5 & 1846 DAKO 280-174-1897): 0 Tesler hits — narrowing Shimon’s birth cleanly to 1857 or the 1858 Revision List.',
      },
    ],
    linkedPersonIds: ['I500036', 'I500037', 'I500102', 'I500103', 'I500043', 'I500045'],
  },
  {
    id: 'mys-strigevsky-swapped',
    title: 'Bridge 1811 Korostyshiv Strizhavsky → 1908 Shlema Signature & 1907 Kyiv Marriage',
    priority: 'high',
    branch: 'Strigevsky',
    summary:
      'FOUR PRIMARY ARCHIVE FINDS NOW IN GALLERY (Dec 2026): (1) NEW! 1811 Korostyshiv Revision List (DAZhO 527-3-12, Leaf 38, HH № 174): Gets Gershkovich Strizhavsky (44, b. ~1767), son-in-law Srul (30), & grandson Shlioma (9, b. ~1802) — annotated "Radomyshl"! (2) 1897 Radomyshl Census (DAKO 384-9-7, p. 22): Rebekka (12) & Aron (9), children of Solomon Strizhevsky from Seredy, Volhynia. (3) NEW! 1907 Kyiv Synagogue Marriage Index (TsDIAK 1164, p. 226, District I № 145): Gershko Strizhevsky & Dveyra-Rokhlya! (4) 1908 Korostyshiv Assembly (DAKO 1-142-526, pp. 8 & 13): Entry № 56 "Шлема Стрижевскій" + his ORIGINAL Russian signature "Ш. Стрижевскій" (1894–95 Korostyshiv delegate roll DAKO 1-131-1289 also audited: 0 Strigevsky signatures). One patronymic from family will lock Solomon Strigevsky (I500033)!',
    whyItMatters:
      'We now have a documented primary Korostyshiv–Radomyshl–Kyiv trail spanning 1811 to 1908! Confirming Solomon’s patronymic and Mark Strigevsky’s birth year/city will lock the 1908 signature and bridge the 1811→1880s gap.',
    hypotheses: [
      'Voter № 56 "Шлема Стрижевскій" (Korostyshiv, 1908) is the prime candidate for Solomon Strigevsky (I500033).',
      'NEW LEAD: Requesting the full 1907 Kyiv Marriage Act № 145 (TsDIAK Fond 1164, District I) for Gershko Strizhevsky will reveal his father’s name and shtetl — testing whether he is Solomon’s brother/cousin!',
      '1811 Korostyshiv HH № 174 (Gets Gershkovich Strizhavsky, b. ~1767, + grandson Shlioma b. ~1802) proves the clan’s deep Korostyshiv/Radomyshl roots five years earlier than 1816.',
    ],
    nextSteps: [
      'Obtain Solomon Strigevsky’s patronymic and Mark Strigevsky’s exact birth year/city from living family or Vladimir Strigevsky’s birth certificate.',
      'Order/inspect full 1907 Kyiv Synagogue Marriage Act № 145 (Gershko Strizhevsky, TsDIAK Fond 1164 District I) and Korostyshiv 1834/1850/1858 revision lists (DAKO 280-2-641 p. 411) to bridge 1811 → 1880s.',
      'Check German/Israeli immigration files for any Strigevsky relatives who emigrated to Germany in the 1990s.',
    ],
    elderQuestions: [
      'What was Solomon Strigevsky’s patronymic, and what was Olga Strigevsky’s maiden surname?',
      'Did Mark Strigevsky ever mention older siblings named Rebekka or Aron, an uncle Gershko/Grigory in Kyiv, or the towns Korostyshiv / Seredy / Zhytomyr?',
      'Which Strigevsky or Tesler relatives emigrated to Germany in the 1990s (and in which German cities did they settle)?',
    ],
    searchPortals: [
      { label: 'DAZhO 527-3-12 (1811 Korostyshiv)', url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%96%D0%9E_527-3-12._1811._%D0%A0%D0%B5%D0%B2%D1%96%D0%B7%D1%8C%D0%BA%D1%96_%D0%BA%D0%B0%D0%B7%D0%BA%D0%B8_%D1%94%D0%B2%D1%80%D0%B5%D1%97%D0%B2_%D0%BC%D1%96%D1%89%D0%B0%D0%BD_%D1%82%D0%B0_%D1%80%D0%B5%D0%BC%D1%96%D1%81%D0%BD%D0%B8%D0%BA%D1%96%D0%B2_%D0%BC._%D0%A7%D0%BE%D1%80%D0%BD%D0%BE%D0%B1%D0%B8%D0%BB%D1%8C,_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D0%B8%D1%88%D1%96%D0%B2.pdf' },
      { label: 'TsDIAK 1164 (1907 Kyiv Marriage Index)', url: 'https://commons.wikimedia.org/wiki/File:1863-1910%D0%B3%D0%B3._%D0%90%D0%BB%D1%84%D0%B0%D0%B2%D0%B8%D1%82%D0%BD%D0%B0%D1%8F_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D0%9A%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B9_%D1%81%D0%B8%D0%BD%D0%B0%D0%B3%D0%BE%D0%B3%D0%B8_%D0%BE_%D0%B1%D1%80%D0%B0%D0%BA%D0%B5_%D0%B8_%D1%80%D0%B0%D0%B7%D0%B2%D0%BE%D0%B4%D0%B0%D1%85.pdf' },
      { label: 'DAKO 1-142-526 (1908 Signature)', url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf' },
    ],
    archiveLinks: [
      {
        label: '1811 Korostyshiv Revision List — HH № 174 Gets Gershkovich Strizhavsky',
        callNumber: 'DAZhO 527-3-12, p. 38',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%96%D0%9E_527-3-12._1811._%D0%A0%D0%B5%D0%B2%D1%96%D0%B7%D1%8C%D0%BA%D1%96_%D0%BA%D0%B0%D0%B7%D0%BA%D0%B8_%D1%94%D0%B2%D1%80%D0%B5%D1%97%D0%B2_%D0%BC%D1%96%D1%89%D0%B0%D0%BD_%D1%82%D0%B0_%D1%80%D0%B5%D0%BC%D1%96%D1%81%D0%BD%D0%B8%D0%BA%D1%96%D0%B2_%D0%BC._%D0%A7%D0%BE%D1%80%D0%BD%D0%BE%D0%B1%D0%B8%D0%BB%D1%8C,_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D0%B8%D1%88%D1%96%D0%B2.pdf',
        note: 'ANNOTATED IN GALLERY: Earliest primary Strizhavsky record (b. ~1767), tying Korostyshiv & Radomyshl!',
      },
      {
        label: '1907 Kyiv Synagogue Marriage Index — Gershko Strizhevsky (№ 145)',
        callNumber: 'TsDIAK 1164, p. 226',
        url: 'https://commons.wikimedia.org/wiki/File:1863-1910%D0%B3%D0%B3._%D0%90%D0%BB%D1%84%D0%B0%D0%B2%D0%B8%D1%82%D0%BD%D0%B0%D1%8F_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D0%9A%D0%B8%D0%B5%D0%B2%D1%81%D0%BA%D0%BE%D0%B9_%D1%81%D0%B8%D0%BD%D0%B0%D0%B3%D0%BE%D0%B3%D0%B8_%D0%BE_%D0%B1%D1%80%D0%B0%D0%BA%D0%B5_%D0%B8_%D1%80%D0%B0%D0%B7%D0%B2%D0%BE%D0%B4%D0%B0%D1%85.pdf',
        note: 'ANNOTATED IN GALLERY: Sole Kyiv Strizhevsky marriage (1863–1910) — pull full 1907 Act № 145 for father & shtetl!',
      },
      {
        label: '1908 Korostyshiv Roll № 56 & Signature ("Ш. Стрижевскій")',
        callNumber: 'DAKO 1-142-526',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf',
        note: 'ANNOTATED IN GALLERY: inspect Entry № 56 and his original Russian signature!',
      },
    ],
    linkedPersonIds: ['I500028', 'I500033', 'I500032', 'I500038', 'I500039'],
  },
  {
    id: 'mys-1927-sister',
    title: 'SOLVED: Rozaliya (Left) & Raisa (Right) Confirmed in 1927 & 1940s Portraits! (+ Bezman Audit)',
    priority: 'solved',
    branch: 'Tesler',
    summary:
      'MYSTERY SOLVED BY FAMILY (2026): Rashel confirmed that BOTH the 1927 Radomyshl studio portrait (IMG_3104) AND the c. 1944–1946 wartime/post-war portrait with young Lilya depict the EXACT SAME two sisters — Rozaliya Tesler (I500040, on the LEFT) and Raisa (Rachel) Gutnik née Tesler (I500030, on the RIGHT)! Remaining follow-up for the Tesler sisters: confirm which two sisters were wounded in the head during the 1941 evacuation train bombardment, and verify whether any Korostyshiv Bezman Holocaust victims (#6203981–6210410) were kin of Tzila’s husband Yosif Bezman.',
    whyItMatters:
      'Preserves the true face and WWII survival story of Great-Great-Aunt Rozaliya Tesler across two decades (1927 Radomyshl → 1941–1943 Uzbekistan barak → post-war Kyiv)!',
    hypotheses: [
      'CONFIRMED: Rozaliya Tesler (left) and Raisa Tesler Gutnik (right) appear together in both V. B. Grzhibovsky’s 1927 studio portrait and the c. 1944–1946 portrait with Lilya.',
      'Open sister question: which two of Raisa’s sisters were wounded in the head during the German bombardment stop on the 1941 evacuation train?',
    ],
    nextSteps: [
      'Record any further family memories, birth/death dates, or photos of Rozaliya Tesler (I500040).',
      'Ask family elders which two sisters were wounded in the head during the 1941 train escape, and whether Tzila Bezman’s husband Yosif was related to the Korostyshiv Bezman victims.',
    ],
    elderQuestions: [
      'What more do family elders remember about Rozaliya Tesler (birth/death years, marriage, post-war life in Kyiv)?',
      'Which two of Rabbi Shimon’s daughters were wounded in the head during the 1941 train bombardment?',
      'Are there additional prints or handwritten backs of photos in family albums showing the other Tesler siblings?',
    ],
    searchPortals: [
      { label: 'YV Bezman Korostyshev (15!)', url: 'https://collections.yadvashem.org/en/names/search-results-names?page=1&gn_last_name=Bezman&gnt_last_name=yvSynonym&gn_place=Korostyshev&gnt_place=yvSynonym' },
      { label: 'YV #11729595 (Fira Beyzman)', url: 'https://collections.yadvashem.org/en/names/11729595' },
      { label: 'USHMM Radomyshl 1941 List', url: 'https://www.ushmm.org/online/hsv/source_view.php?SourceId=32423' },
    ],
    archiveLinks: [
      {
        label: 'Yad Vashem Audit — All 15 Bezman Victims in Korostyshev (1941)',
        callNumber: 'YV #6203981–6210410',
        url: 'https://collections.yadvashem.org/en/names/6210350',
        note: 'Full audit completed: 0 hits for Tzila/Boris/Manya/Raisa; Yos Bezman (#6207459, b. 1927) ruled out by age as Tzila’s husband. Adults Nukhim (1889), Brushko (1891), Basya (1900), Sura (1901) may be Yosif Bezman’s Korostyshiv kin.',
      },
      {
        label: 'Radomyshl Untold Stories (Yad Vashem)',
        callNumber: 'YV #14622188',
        url: 'https://collections.yadvashem.org/en/untold-stories/community/14622188-Radomyshl',
        note: 'Documents the Sept 6, 1941 massacre (1,107 adults + 561 children).',
      },
    ],
    linkedPersonIds: ['I500030', 'I500040', 'I500068', 'I500043', 'I500044', 'I500045', 'I500051'],
  },
  {
    id: 'mys-family-clues',
    title: 'Babi Yar Fate of the 13 Tesler Children + Interviews with Yana Bezman (Bat Yam) & Vladimir Nizovsky (LA)',
    priority: 'high',
    branch: 'Tesler',
    summary:
      'NEW BABI YAR & TASHKENT AUDIT (Dec 2026): Searching Yad Vashem AND the Kyiv Babi Yar Memorial Books (kby.kiev.ua) under BOTH Tesler (Теслер) and Teslya (Тесля) revealed: (1) PROVEN SURVIVORS IN TASHKENT (Feb 1942): Tzila Bezman (#11247758, father Shim, with children), husband Iosif Barukhovich Bezman (b. 1888, #11247509), AND sister Sofiya Semenovna Nizovskaya (b. 1904, #11380667, with children!), alongside Raisa, Rozaliya, Dvora, Lilya, and Podil neighbors P. S. & S. S. Tesler (#6522848/#6523102, ~800m from Frunze 44/2!). (2) WHY NO NAMED BABI YAR RECORDS APPEAR YET: Fewer than half of Babi Yar’s 33,771 victims were ever named, married sisters perished under husbands’ surnames, and Yad Vashem Pages of Testimony only exist if surviving relatives submit them! Note also 4 Babi Yar Bezman victims (#7601183–7601186: Yankel 53, Sofiya 46, Abram 13, Mariya 10) — possibly Yosif Bezman’s brother’s family!',
    whyItMatters:
      'Interviewing Yana Bezman (Bat Yam; son Michael & family in Australia) and Vladimir Nizovsky (Los Angeles) — plus tracing the Germany branch — can recover the exact names, married surnames, and Babi Yar fates of the Tesler siblings so the family can file official Yad Vashem Pages of Testimony!',
    hypotheses: [
      'Survivors of the 13 children now verified or strongly indicated in Uzbekistan: Raisa, Rozaliya, Tzila (Bezman), Soniya (Nizovskaya), plus Podil candidates P. S. & S. S. Tesler (Peter & Shlomo).',
      'Which of the remaining siblings (Naum b. 1879, David b. 1883, Boris b. 1887, Rebeka b. 1889, Leya b. 1893, Genya b. 1895, Sheyndlya b. 1896, Emil, Michael) perished at Babi Yar in Sept 1941 or survived to emigrate to Germany/Israel/USA?',
      'In the Feb 1942 Tashkent file, Anna Bezman (b. 1914, #11247753) & Reveka Bezman (b. 1917, #11247881), both father Iosif, may be Tzila & Yosif’s daughters (or Russian/Yiddish variants of Manya & Raisa Bezman!).',
    ],
    nextSteps: [
      'Interview Yana Bezman (Bat Yam) using the tailored questions below (and share the direct link to the highlighted 1897 Kocheriv census scan!).',
      'Interview Vladimir ("Vova") Nizovsky (Los Angeles) about his mother Sofiya (b. 1904), Tashkent evacuation, grandfather Shimon, and which aunts/uncles perished at Babi Yar.',
      'Once the Babi Yar victims’ exact full names & married surnames are confirmed by Yana & Vladimir, submit official Pages of Testimony online at Yad Vashem!',
      'Email Yad Vashem Reference Desk for the original scan of Collection 5749053 (#6522848 & #6523102, Volosskaya 31/8).',
    ],
    elderQuestions: [
      'FOR YANA BEZMAN (Bat Yam): Who were your parents/grandparents connecting you to Tzila (Tsirlya) & Iosif Barukhovich Bezman? Do you recognize Anna (b. 1914) or Reveka (b. 1917) Bezman from the 1942 Tashkent cards, or Yankel Bezman (age 53) murdered at Babi Yar?',
      'FOR VLADIMIR NIZOVSKY (Los Angeles): What do you remember from your mother Soniya/Sofiya (b. 1904) about escaping Kyiv to Tashkent in 1941–42, about grandfather Shimon Tesler (blacksmith/rabbi in Kocheriv & Korostyshiv), and about Volosskaya St. 31/8?',
      'FOR BOTH YANA & VLADIMIR: Which exact Tesler brothers and sisters perished at Babi Yar (and what were the married surnames of sisters Rebeka, Genya, Leya, Sheyndlya)? Which relatives moved to Germany in the 1990s?',
    ],
    searchPortals: [
      { label: 'YV #11247758 (Tzilya Bezman)', url: 'https://collections.yadvashem.org/en/names/11247758' },
      { label: 'YV #11380667 (Sofiya Nizovskaya)', url: 'https://collections.yadvashem.org/en/names/11380667' },
      { label: 'YV #11247509 (Iosif Bezman)', url: 'https://collections.yadvashem.org/en/names/11247509' },
      { label: 'Submit Yad Vashem Page of Testimony', url: 'https://www.yadvashem.org/archive/hall-of-names/database/submit-page-of-testimony.html' },
    ],
    archiveLinks: [
      {
        label: 'Yad Vashem #11247758 — Tzilya Bezman (Father: Shim, Kyiv → Tashkent, Feb 1942)',
        callNumber: 'YV #11247758',
        url: 'https://collections.yadvashem.org/en/names/11247758',
        note: 'Proves Tzila & her children survived via evacuation to Tashkent alongside husband Iosif (#11247509).',
      },
      {
        label: 'Yad Vashem #11380667 — Sofiya Nizovskaya (b. 1904, Father: Semen, Kyiv → Tashkent)',
        callNumber: 'YV #11380667',
        url: 'https://collections.yadvashem.org/en/names/11380667',
        note: 'Exact same Feb 1942 Tashkent evacuation card file — mother of Vladimir Nizovsky (Los Angeles)!',
      },
      {
        label: 'Yad Vashem #6522848 & #6523102 — P. S. & S. S. Tesler (Volosskaya 31/8 → Tashkent)',
        callNumber: 'YV Doc #5749053',
        url: 'https://collections.yadvashem.org/en/documents/5749053',
        note: 'Only ~800m from Frunze 44/2 — order full scan via Yad Vashem Reference Desk.',
      },
    ],
    linkedPersonIds: ['I500036', 'I500043', 'I500058', 'I500104', 'I500045', 'I500100', 'I500049', 'I500050', 'I500030'],
  },
  {
    id: 'mys-gutnik-parents',
    title: 'SOLVED: Grigory Borisovich Gutnik (1910, Kyiv) & Father Boris Gutnik Verified via TsAMO RF!',
    priority: 'solved',
    branch: 'Gutnik',
    summary:
      'MASSIVE PRIMARY ARCHIVE BREAKTHROUGH (2026): Five TsAMO RF military documents (prikaz9180236, retrieved by Rashel!) completely unlocked Great-Grandfather Grigory Gutnik: his FIRST verified officer portrait, full patronymic "Borisovich" — adding Great-Great-Grandfather BORIS GUTNIK (I500101) to Generation 4! — exact DOB 13 March 1910, exact birthplace Kyiv, Red Army unit (Chief of Ammunition Workshops, 824th Art. Regt., 297th Rifle Div.), Siberian Military District (service to May 1942), Victory over Germany Medal, pre-war Kyiv Podil home ul. Frunze 44/2 (= Kyrylivska St. 44, ~800m from Volosskaya 31/8!), wife "ТЕСЛЯ Рахиль С." (Rakhil, daughter of Shimon!), and the official 1959 MIA cancellation stamp ("Отмена пр-з № 0643-59")!',
    whyItMatters:
      'Pushes the maternal Gutnik line back to Generation 4 (Boris Gutnik, I500101), adds Grigory’s officer portrait and two original Soviet archival scans to the Gallery, and gives us an EXACT target date — 13 March 1910 in Kyiv — to pull Boris Gutnik’s full family record from Kyiv’s 1910 Jewish Birth Registers (TsDIAK Fond 1164)!',
    hypotheses: [
      'VERIFIED (TsAMO RF): Grigory Borisovich Gutnik, b. 13.03.1910 Kyiv, son of Boris Gutnik (I500101), married to Rakhil S. Teslya at ul. Frunze 44/2, Podil; MIA 6.10.1941 canceled by Order № 0643-59 (1959).',
      'AUDITED (Dec 2026): Kyiv proper’s 1910 Jewish Birth Book (TsDIAK 1164-1-489, BOTH Districts I & II, Feb 20–Apr 10, 1910 — 54 pp. audited) & Kyiv 1863–1910 Marriage Index (all G-marriages audited) contain 4 other Gutnik marriages (Shulim 1893 № 11, Zalman 1902 № 246, Khaim-Girsh 1910 № 85, Avrum 1910 № 355) & 1 birth (Srul Leybov Gutnik of Lysyanka, 7 Mar 1910), but 0 Boris/Berko Gutnik — proving Grigory was registered in a Kyiv suburb (Demievka / Kurenivka / Slobodka — right next to ul. Frunze 44!) or Kyiv Guberniya shtetl!',
      'Remaining open question on blended family: Hannah’s maiden surname and where Dmitry Dunayevsky & Larisa Litvak grew up.',
    ],
    nextSteps: [
      'Check 1910 Jewish birth registers for Kyiv suburbs (Demievka / Slobodka / Podil-Kurenivka) and Kyiv Guberniya towns (Radomyshl, Makariv, Fastiv) for Grigory Borisovich Gutnik (28 Feb O.S. / 13 Mar 1910 N.S.)!',
      'Confirm which Siberian Military District city housed the weapons factory where Grigory worked and reunited with Raisa & Lilya.',
      'Gather Hannah’s maiden name & dates from living family in the Dunayevsky/Litvak branch.',
    ],
    elderQuestions: [
      'Which city in the Siberian Military District / Russia housed the weapons factory where Grigory worked and reunited with Raisa & Lilya?',
      'Did Boris Gutnik (Grigory’s father — echoed in Lilya’s eldest son Boris Kamenetsky!) originate in a Kyiv suburb (Demievka/Kurenivka) or a shtetl like Radomyshl/Chernobyl/Lysyanka?',
      'What was Hannah’s maiden name, and where did Dmitry Dunayevsky and Larisa Litvak grow up?',
    ],
    searchPortals: [
      { label: 'Pamyat Naroda (5 Verified Docs!)', url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/' },
      { label: 'Yad Vashem — Gutnik', url: 'https://collections.yadvashem.org/en/names/search-results?lastName=Gutnik' },
      { label: 'Yad Vashem — Kamenetsky', url: 'https://collections.yadvashem.org/en/names/search-results?lastName=Kamenetsky' },
      { label: 'Yad Vashem — Litvak', url: 'https://collections.yadvashem.org/en/names/search-results?lastName=Litvak' },
    ],
    archiveLinks: [
      {
        label: 'TsAMO RF — 1941 Losses Report ("ТЕСЛЯ Рахиль С.", Frunze 44/2)',
        callNumber: 'TsAMO 58-818883-644 / № 121',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        note: 'Full scan now preserved in Artifacts Gallery! Confirms patronymic Borisovich, wife Rakhil S. Teslya, Kyiv Frunze 44/2, and margin pencil "нет".',
      },
      {
        label: 'TsAMO RF — Officer Exclusion Order & 1959 Cancellation Stamp',
        callNumber: 'TsAMO 56-12220-52 / № 76',
        url: 'https://pamyat-naroda.ru/heroes/memorial-chelovek_prikaz9180236/',
        note: 'Full scan now preserved in Artifacts Gallery! Right margin stamped "Отмена пр-з № 0643-59" revoking the 1941 MIA listing.',
      },
      {
        label: '1910 Kyiv Synagogue Births (AUDITED: 0 Boris Gutnik; Suburbs Next!)',
        callNumber: 'TsDIAK 1164-1-489',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%A4%D0%BE%D0%BD%D0%B4_1164_%D0%9E%D0%BF%D0%B8%D1%81%D1%8C_1_%D0%94%D0%B5%D0%BB%D0%BE_489._%D0%9C%D0%B5%D1%82%D1%80%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B0%D1%8F_%D0%BA%D0%BD%D0%B8%D0%B3%D0%B0_%D1%81%D0%B8%D0%BD%D0%B0%D0%B3%D0%BE%D0%B3%D0%B8_%D0%B3._%D0%9A%D0%B8%D0%B5%D0%B2%D0%B0_%D0%BE_%D1%80%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8._1910%D0%B3.pdf',
        note: 'Both Districts I & II audited (Feb 20–Apr 10, 1910) + 1863–1910 Kyiv Marriage Index audited (4 Gutnik marriages, 0 Boris) — narrowing origin to Kyiv suburbs (Demievka/Slobodka) or Kyiv Guberniya.',
      },
    ],
    linkedPersonIds: ['I500027', 'I500101', 'I500030', 'I500081', 'I500082', 'I500083', 'I500068', 'I500008'],
  },
  {
    id: 'mys-paternal-demchenko',
    title: 'Expand Paternal Side (Ukrainian / Non-Jewish Archives): Demchenko, Pismenko & Korol',
    priority: 'high',
    branch: 'Demchenko',
    summary:
      'The paternal tree currently stops at great-grandparents Maxim & Maria Demchenko (I500011/I500012) and Maxim & Marina Pismenko (I500009/I500010) — with ZERO birth years, patronymics, or villages recorded yet in the GEDCOM! Because Demchenko is one of Ukraine’s top 30 surnames and Pismenko is a classic Ukrainian non-Jewish surname ("scribe"), online searches CANNOT distinguish our Maxim Demchenko or Maxim Pismenko without at least ONE birthplace (oblast/village) or birth year from Rashel’s father Vadim! Once we have even one town/year, Ukrainian non-Jewish Orthodox metrical books (FamilySearch, pra.in.ua, Pamyat Naroda, regional archives) are actually BETTER preserved than Jewish records and often reach straight back to the 1700s!',
    whyItMatters:
      'Just 2 minutes of questions to Dad (Vadim) — getting birth years, patronymics, and villages for grandparents Vladimir Maksimovich Demchenko & Olga Maksimovna Pismenko — will immediately unlock Pamyat Naroda WWII service files, pra.in.ua (3.5M+ Ukrainian records!), and FamilySearch Orthodox church books back to the 18th century!',
    hypotheses: [
      'Demchenko & Pismenko are classic Ukrainian (-enko) surnames — research targets Ukrainian Orthodox Church metrical books (Метрические книги / Сповідні розписи), NOT Jewish databases!',
      'Maxim Demchenko & Maxim Pismenko (born roughly c. 1900–1925) almost certainly served in WWII — making Pamyat Naroda (pamyat-naroda.ru) & Podvig Naroda the #1 fastest unlock once we have their patronymic or birth year/oblast!',
      'The rarer surname Pismenko (Письменко) is geographically concentrated on ridni.org — checking where Olga Pismenko was born will narrow the exact parish immediately.',
    ],
    nextSteps: [
      'Ask Vadim (Dad) for exact birth years, patronymics, and birthplaces (city/village/oblast) of Vladimir Demchenko, Olga Pismenko, Maxim Demchenko, Maxim Pismenko, and Aunt Larisa / Yuri Korol.',
      'Search Pamyat Naroda (pamyat-naroda.ru) for Maxim Demchenko, Maxim Pismenko, and Ivan Maksimovich Pismenko as soon as we have their birth year or oblast (just like we unlocked Grigory Gutnik!).',
      'Search Ukrainian non-Jewish databases: pra.in.ua (3.5M indexed Ukrainian records 1650–1920), ridni.org (surname maps), reabit.org.ua (Soviet repression victims), and FamilySearch Ukraine Orthodox Church Books!',
    ],
    elderQuestions: [
      'FOR DAD (VADIM): What exact city, village, and oblast were your parents (Vladimir Maksimovich Demchenko & Olga Maksimovna Pismenko) and grandparents (Maxim & Maria Demchenko; Maxim & Marina Pismenko) born in?',
      'What were their birth years, death years, and Maxim Demchenko’s / Maxim Pismenko’s patronymics (middle names)?',
      'Did either Grandfather Maxim Demchenko or Grandfather Maxim Pismenko (or Uncle Ivan Pismenko) serve in the Red Army in WWII? Do you have any medals, Soviet passports, or birth certificates?',
      'Where did Aunt Larisa’s husband Yuri Korol’s family come from, and when/why did you add the surname Strigevsky?',
    ],
    searchPortals: [
      { label: 'Pamyat Naroda (WWII Red Army)', url: 'https://pamyat-naroda.ru/' },
      { label: 'PRA.in.ua (3.5M Ukraine Records)', url: 'https://pra.in.ua/en' },
      { label: 'Ridni.org (Ukraine Surname Maps)', url: 'https://ridni.org/karta' },
      { label: 'Reabit.org.ua (Repressed Ukraine)', url: 'https://www.reabit.org.ua/' },
      { label: 'FamilySearch Ukraine Church Books', url: 'https://www.familysearch.org/en/wiki/Ukraine_Genealogy' },
    ],
    archiveLinks: [
      {
        label: 'PRA.in.ua — Ukrainian Historical Population Database (1650–1920)',
        callNumber: 'PRA.in.ua',
        url: 'https://pra.in.ua/en',
        note: 'Top free database for non-Jewish Ukrainian Orthodox metrical books, censuses, and WWI lists.',
      },
      {
        label: 'Pamyat Naroda — WWII Red Army Officers & Soldiers',
        callNumber: 'TsAMO RF',
        url: 'https://pamyat-naroda.ru/',
        note: 'Exact same military archive that unlocked Grigory Gutnik — ready to search Maxim Demchenko & Maxim Pismenko once birth year/oblast is known!',
      },
      {
        label: 'DAZhO WWII Filtration Files (Letter D — Demchenko)',
        callNumber: 'DAZhO R-5013',
        url: 'https://genealogia.com.ua/en/derzhavnyy-arkhiv-zhytomyrskoyi-oblasti-filtratsiyni-spravy-na-d/',
        note: 'Wartime questionnaires listing exact villages, birth dates & parents.',
      },
    ],
    linkedPersonIds: ['I500001', 'I500004', 'I500005', 'I500011', 'I500012', 'I500009', 'I500010', 'I500006', 'I500021'],
  },
  {
    id: 'mys-badun-line',
    title: 'Trace Alexey & Elizabeth (Liza) Badun + Evacuation/Aliyah Trails',
    priority: 'lead',
    branch: 'Badun',
    summary:
      'Maria Strigevsky née Badun (wife of Mark Strigevsky) is the daughter of Alexey and Elizabeth (Liza) Badun, linked only via Geni World Family Tree with no dates or places. Separate Israeli burial and WWII evacuation leads remain unverified due to missing patronymics and Hebrew spellings.',
    whyItMatters:
      'Maria’s patronymic ("Alekseevna") and birth city unlock an entire quarter of the maternal ancestry — and confirm whether Badun intersects with northern Ukraine or Belarus.',
    hypotheses: [
      'Badun appears across Belarus, northern Ukraine (Chernihiv/Kyiv/Zhytomyr), and Poland (rare surname).',
      'Living elders may hold Soviet passports, military booklets, or Israeli burial plot cards clarifying burial towns.',
    ],
    nextSteps: [
      'Verify Maria Badun’s birthplace and patronymic from Vladimir Strigevsky’s birth record or family memory.',
      'Search Yad Vashem, BillionGraves, and Gravez using Cyrillic/Hebrew spelling variants from the List Directory matrix.',
      'Check Mandate-era Palestine / Aliyah lists only if any pre-1948 sibling emigration is confirmed by elders.',
    ],
    elderQuestions: [
      'Where were Alexey and Elizabeth (Liza) Badun from, and did Maria have siblings?',
      'Which Israeli cemeteries hold deceased Strigevsky, Gutnik, or Kamenetsky relatives (so we can pull exact Hebrew gravestone inscriptions)?',
      'Did any pre-war great-aunt or great-uncle emigrate to the United States (Ellis Island) or Mandate Palestine?',
    ],
    searchPortals: [
      { label: 'Yad Vashem Names DB', url: 'https://collections.yadvashem.org/en/names' },
      { label: 'BillionGraves', url: 'https://billiongraves.com/search' },
      { label: 'Gravez (Israel)', url: 'https://gravez.me/en/search' },
      { label: 'JewishGen Databases', url: 'https://www.jewishgen.org/databases/' },
    ],
    archiveLinks: [
      {
        label: 'Yad Vashem — Badun Search',
        callNumber: 'Yad Vashem',
        url: 'https://collections.yadvashem.org/en/names/search-results?lastName=Badun',
        note: 'Verify any Pages of Testimony mentioning Alexey, Liza, or Maria Badun.',
      },
      {
        label: 'IAJGS Ukraine Cemetery Project',
        callNumber: 'IAJGS / JewishGen',
        url: 'https://cdp.jewishgen.org/eastern-europe/ukraine/',
        note: 'Cross-reference Zhytomyr/Korostyshiv/Ovruch burial surveys.',
      },
    ],
    linkedPersonIds: ['I500029', 'I500034', 'I500035', 'I500028', 'I500007'],
  },
  {
    id: 'mys-1897-census-deepdive',
    title: 'Read Original 1897 Census PDFs (DAKO 384-9-*) to Link Ancestors',
    priority: 'high',
    branch: 'Strigevsky',
    summary:
      'Huge Wave 3 breakthrough: the digitized 1897 Russian Imperial Census for Radomysl uyezd contains EXACT surname matches for our family branches right in our core corridor — Strizhevsky (Radomyshl, Delo 7), Teslerov (Radomyshl, Delo 11), Tesler (Kocheriv, Delo 184), Kamenetsky (Radomyshl, Delo 3), Litvak (Korostyshiv, Delo 153), Bezmin (Rozhiv, Delo 61), and Korol (Chapovychi, Delo 207), plus candidates Strionevsky (147), Rozovsky (154), and Ryzhavsky (156). We have NOT yet linked individual names into the tree because handwritten patronymics must be read directly from the PDF scans.',
    whyItMatters:
      'Each 1897 census sheet lists full name, patronymic, age, birthplace, occupation, literacy, and household relationship — enough to push the tree back 2–3 documented generations to ~1815–1830!',
    hypotheses: [
      'DAKO 384-9-7 (Radomyshl) may enumerate Solomon Strigevsky’s father or uncle (linking to the 1888 Familio record).',
      'DAKO 384-9-184 (Kocheriv, 20 km east of Korostyshiv) may link to Rabbi Shimon Tesler’s brothers or cousins.',
      'DAKO 384-9-147 ("Стрионевский"), 154 ("Розовский"), and 156 ("Рыжавский") in Korostyshiv may be scribal misreadings of Стрижевский / Низовский / Стрижавский.',
    ],
    nextSteps: [
      'Open DAKO 384-9-7 (Radomyshl) via Ukrainian Wikisource and locate the household sheet for "Стрижевский".',
      'Inspect DAKO 384-9-184 (Kocheriv) for "Теслер", DAKO 384-9-11 for "Теслеров", and DAKO 384-9-3 for "Каменецкий".',
      'Check Korostyshiv sheets DAKO 384-9-147, 153 ("Литвак"), 154 ("Розовский"), and 156 ("Рыжавский") on Wikisource/FamilySearch.',
    ],
    elderQuestions: [
      'Did any elder recall hearing the village name Kocheriv (Кочерів) or Rozhiv (Рожів) alongside Korostyshiv and Radomyshl?',
      'Which ancestors were carpenters (Tesler), glassworkers/smelters (Gutnik), or rabbis/teachers?',
    ],
    searchPortals: [
      { label: 'J-Roots 1897 Index', url: 'https://forum.j-roots.info/viewtopic.php?t=4396&start=20' },
      { label: 'Wikisource DAKO 384-9-7', url: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9A%D0%9E/384/9/7' },
      { label: 'DAKO 280-2-641 (1834)', url: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9A%D0%9E/280/2/641' },
    ],
    archiveLinks: [
      {
        label: '1897 Radomyshl Census — Strizhevsky (Wikisource)',
        callNumber: 'DAKO 384-9-7',
        url: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9A%D0%9E/384/9/7',
        note: 'Direct gateway to Wikimedia Commons PDF (1st census district, 4th enumeration district).',
      },
      {
        label: '1834 Revision List (Wikisource)',
        callNumber: 'DAKO 280-2-641',
        url: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9A%D0%9E/280/2/641',
        note: '674 pp. covering Radomyshl (p. 2), Chernobyl (p. 134), Brusyliv (p. 273), Korostyshiv (p. 411), Malyn (p. 553).',
      },
      {
        label: '1850 Revision List (Wikisource)',
        callNumber: 'DAKO 280-2-1000',
        url: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9A%D0%9E/280/2/1000',
        note: '867 pp. covering Radomyshl (p. 3 Gutnik ×2) & Korostyshiv (p. 339).',
      },
    ],
    linkedPersonIds: ['I500028', 'I500033', 'I500036', 'I500027', 'I500068', 'I500083'],
  },
  {
    id: 'mys-diaspora-us-wwii',
    title: 'Trace US Landsmanshaftn, Ellis Island Siblings & WWII Jewish Fallen',
    priority: 'medium',
    branch: 'Tesler',
    summary:
      'Diaspora archives hold real, unmined collections for both ancestral towns: YIVO RG 791 (Korostishever Aid Society, Detroit/NY/Chicago/LA — 1950 directories), YIVO RG 814 (Radomysler Benevolent Society, NY 1904–1985, Mt. Zion & Beth Israel plots), JDC RG 335.7 Folder 363 (1939 Radomysler Relief Committee), and online 1919 Korostyshiv pogrom testimonies in YIVO RG 80 Folder 172.',
    whyItMatters:
      'With 13 Tesler siblings and large Radomysl uyezd families, siblings often emigrated to New York/Detroit/Chicago before 1924 (leaving ship manifests with parent names and shtetl addresses) or fought/perished in the Red Army (1941–1945).',
    hypotheses: [
      'US landsmanshaft 1950 membership directories may list surviving American cousins of the Tesler, Gutnik, or Strigevsky branches.',
      'WWII Jewish fallen databases (Zhytomyr Oblast / Israel "Имя Воина") may document brothers or uncles killed in 1941–1945.',
    ],
    nextSteps: [
      'Email YIVO Archives (archives@yivo.cjh.org) citing RG 791 (1950 anniversary directory), RG 814, and RG 335.7 Folder 363.',
      'Browse online digitized 1919 Korostyshiv pogrom testimonies in YIVO RG 80 Folder 172.',
      'Search Ellis Island / NARA passenger manifests (M237, T715, T840) via SteveMorse.org using Tesler, Strizhevsky, Gutnik, and Bezman.',
      'Search Zhytomyr WWII Jewish soldiers DB (hiborim) and Israel "Имя Воина" (2023 PDF) for enlisted relatives.',
    ],
    elderQuestions: [
      'Did any great-uncle or great-aunt ever write letters from New York, Detroit, Chicago, Los Angeles, or Argentina?',
      'Which family members fought in the Red Army in 1941–1945, and did any go missing in action?',
    ],
    searchPortals: [
      { label: 'SteveMorse / Ellis Island', url: 'https://stevemorse.org/' },
      { label: 'JewishGen Ukraine Collections', url: 'https://www.jewishgen.org/ukraine/RES_Collection.asp?id=0' },
      { label: 'ANU Museum Databases', url: 'https://dbs.anumuseum.org.il/' },
      { label: 'WWII Zhytomyr DB (Hiborim)', url: 'http://www.hiborim.freehostia.com/baza/gorod.php?oblast=%C6%E8%F2%EE%EC%E8%F0%F1%EA%E0%FF&baza=obd' },
    ],
    archiveLinks: [
      {
        label: 'YIVO RG 791 — Korostishever Aid Society (1920–1953)',
        callNumber: 'YIVO RG 791',
        url: 'https://archives.cjh.org/repositories/7/resources/21626',
        note: 'Includes 1950 anniversary journal with NY, Chicago, Detroit & LA member directories.',
      },
      {
        label: 'YIVO RG 814 — Radomysler Benevolent Society (1910–1985)',
        callNumber: 'YIVO RG 814',
        url: 'https://archives.cjh.org/repositories/7/resources/21648',
        note: 'NY landsmanshaft minutes, 1934–54 journals, Mt. Zion & Beth Israel cemetery deeds.',
      },
      {
        label: 'YIVO RG 80 Folder 172 — 1919 Korostyshiv Pogroms (ONLINE)',
        callNumber: 'YIVO RG 80 / F.172',
        url: 'https://archives.cjh.org/repositories/7/archival_objects/893934',
        note: 'Digitized and open online without restrictions — eyewitness testimonies & relief reports.',
      },
      {
        label: 'Israel WWII Book "Имя Воина" (2023 PDF)',
        callNumber: '4-Generation.org',
        url: 'https://www.4-generation.org/wp-content/uploads/2023/08/2023-%D0%9A%D0%BD%D0%B8%D0%B3%D0%B0-%D0%BF%D0%B0%D0%BC%D1%8F%D1%82%D0%B8-%D0%B0%D0%B2%D0%B3%D1%83%D1%81%D1%82-14.pdf',
        note: 'Israeli memorial list of Jewish Red Army soldiers.',
      },
    ],
    linkedPersonIds: ['I500036', 'I500030', 'I500028', 'I500027', 'I500038', 'I500039'],
  },
];
