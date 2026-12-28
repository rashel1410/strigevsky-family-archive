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
    title: 'Verify Rabbi Shimon Tesler’s Tenure & Korostyshiv Synagogue Role',
    priority: 'high',
    branch: 'Tesler',
    summary:
      'The Geni/MyHeritage note states "רב בעיר קורוסטישיב" (Rabbi in Korostyshiv). Our primary visual audit of the 1907 Korostyshiv Birth Register (TsDIAK 1167-1-349) confirmed that official Crown Rabbi Grinshpun ("Раввинъ Гриншпунъ") signed 1907 civil entries (with circumcisions by Rabbi Moshko Shpigelman) — alongside published Crown Rabbis Horodetsky (1892), Bialik (1900s), and Ratner (1914). This strongly confirms Rabbi Shimon Tesler served as a spiritual community rabbi (rav), dayyan, or teacher rather than state Crown Rabbi!',
    whyItMatters:
      'Separating official "Crown Rabbi" (kazionny ravvin) from spiritual community rabbi (rav) resolves the historical gap and could push the Tesler rabbinic pedigree back into the 18th century.',
    hypotheses: [
      'Shimon Tesler served as spiritual rabbi or synagogue scholar while Bialik/Ratner handled civil state registers.',
      'He may appear in the 1908 Crown Rabbi file, 1897 Korostyshiv census (DAKO 384-9-139..159), or neighboring Kocheriv (384-9-184 — exact "Теслер"!).',
      'Also check Pirke ha-Ne’ezar (1886 prenumerantn), Ohole-Shem (1912), and the 1853–54 synagogue census (Deich, 1992).',
    ],
    nextSteps: [
      'Inspect DAKO 1-142-526 (1908 Crown Rabbi petition) for signatures or voter rolls.',
      'Check 1897 census files DAKO 384-9-184 (Kocheriv "Теслер"), 384-9-11 (Radomyshl "Теслеров"), and Korostyshiv 384-9-144..152.',
      'Check Pirke ha-Ne’ezar (1886), Ohole-Shem (1912), and ESJF cemetery surveys for surviving Tesler gravestones.',
    ],
    elderQuestions: [
      'Was Rabbi Shimon Tesler associated with the Hasidic Twersky court in Korostyshiv, or a separate Misnagdic/Litvak congregation?',
      'Did he survive into the 1930s or perish during the 1919–1921 pogroms / 1941 occupation?',
      'Do any relatives own a photograph, Hebrew bookplate, prayer book inscription, or tombstone photo of Shimon or Dvoyra?',
    ],
    searchPortals: [
      { label: 'Yad Vashem — Korostyshev', url: 'https://collections.yadvashem.org/en/places/5429238' },
      { label: 'JewishGen Podolia 1875', url: 'https://www.jewishgen.org/bessarabia/files/databases/Podolia/PodoliaOlgopol1875ForSite.htm' },
      { label: 'BillionGraves — Tesler', url: 'https://billiongraves.com/search/results?surname=Tesler' },
    ],
    archiveLinks: [
      {
        label: '1908 Korostyshiv Crown Rabbi Dossier (PDF)',
        callNumber: 'DAKO 1-142-526',
        url: 'https://commons.wikimedia.org/wiki/File:%D0%94%D0%90%D0%9A%D0%9E_1-142-526._1908_%D0%B3%D0%BE%D0%B4._%D0%9E%D0%B1_%D1%83%D1%87%D1%80%D0%B5%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B8_%D0%B2_%D0%BC._%D0%9A%D0%BE%D1%80%D0%BE%D1%81%D1%82%D1%8B%D1%88%D0%B5%D0%B2_%D0%B4%D0%BE%D0%BB%D0%B6%D0%BD%D0%BE%D1%81%D1%82%D0%B8_%D0%BA%D0%B0%D0%B7%D0%B5%D0%BD%D0%BD%D0%BE%D0%B3%D0%BE_%D1%80%D0%B0%D0%B2%D0%B2%D0%B8%D0%BD%D0%B0.pdf',
        note: '52 MB archival dossier on the Crown Rabbi office in Korostyshiv.',
      },
      {
        label: '1897 Radomysl Uyezd Census Index',
        callNumber: 'DAKO 384-10-154',
        url: 'https://www.forum.j-roots.info/viewtopic.php?t=9231',
        note: 'Open-source surname extraction including Korostyshiv sheets.',
      },
      {
        label: 'Project Zikaron — Korostyshiv Rabbinic Books',
        callNumber: 'Touro Zikaron #94557',
        url: 'https://www.zikaron.tourolib.org/town/94557',
        note: 'Lists Ohole-Shem (1912) and Pirke ha-Ne’ezar (1886) references.',
      },
    ],
    linkedPersonIds: ['I500036', 'I500037', 'I500041', 'I500042', 'I500046'],
  },
  {
    id: 'mys-strigevsky-swapped',
    title: 'Verify Strigevsky Korostyshiv Chain (1816–1901) & Audit ANU Tree 13552',
    priority: 'high',
    branch: 'Strigevsky',
    summary:
      'AUDITED RESULT: Deep inspection of ANU Tree 13552 (77,307 people; 282 Strigevsky entries) found ZERO direct matches for Solomon, Olga, Mark, Anatoly, or Maria Strigevsky — AND flagged a critical data-quality trap: Tree 13552 grafts real late-19th-century Korostyshev metrical-book births onto an unverified/conflated 1691–1820 "Kuldiga, Vitebsk, Latvia" root (anachronistic pre-1804 Jewish surname + wrong geography). We therefore did NOT import Tree 13552’s pre-1820 spine! However, its exact-date Korostyshev births (1890–1901) are genuine primary-register extractions that complement our 1816 (DAKO 280-2-353 Excel), 1834 (p. 411), 1862/1865 (TsDIAK 663-1-23/26 Excel), and 1897 Radomyshl (DAKO 384-9-7) chain.',
    whyItMatters:
      'Separating real metrical-book extracts (Idel & Ruchlya Shmulovich → Isruel Moysha 2 Sep 1897, Etel 22 Jun 1899; Meyer & Basya Ovsejad → Yakov 8 Feb 1896; Rakhmiel & Khana-Sura Lejbovitch → Rukhel 27 May 1901; Srul Yisroel → Sura 4 Nov 1901; Rafael 1835–1899 Kishinev) from speculative mega-tree glue keeps our tree 100% honest while giving us exact dates to verify in TsDIAK 1167/663.',
    hypotheses: [
      'Solomon Strigevsky (c. 1888) likely connects to one of the real Korostyshiv/Radomyshl Strigevsky households (1816–1901), NOT to Tree 13552’s unverified 1691 Kuldiga root.',
      'Cross-match the genuine Korostyshev parents in Tree 13552 (Mordko, Aron, Rafael, Idel, Meyer, Rakhmiel, Srul Yisroel) against the 1816 (DAKO 280-2-353) and 1862/1865 (TsDIAK 663-1-23/26) Excel sheets AND 1897 Radomyshl (384-9-7) via patronymics.',
      'Note archival trap: in TsDIAK 663-1, books labeled "1840", "1841", and "1848 (Delo 7)" are actually 1870, 1871, and 1878!',
    ],
    nextSteps: [
      'Obtain Solomon Strigevsky’s patronymic and Mark Strigevsky’s exact birth year/city from living family or Vladimir Strigevsky’s birth certificate.',
      'Download Korostyshiv 1816 Excel (DAKO 280-2-353, frames 172–203) and 1850–1865 births Excel (Korostyshev_births_663.xlsx) from J-Roots to verify real Korostyshiv Strigevsky patronymics.',
      'Inspect 1897 Radomyshl census (DAKO 384-9-7) and Korostyshiv birth registers (1896–1901) to cross-check the Tree 13552 households (Idel, Meyer, Rakhmiel, Srul Yisroel).',
    ],
    elderQuestions: [
      'What was Solomon Strigevsky’s patronymic, and what was Olga Strigevsky’s maiden surname?',
      'Did Mark, Anatoly, or Maria recall Korostyshev/Kishinev cousins named Rafael, Idel, Meyer, Mordko, Rakhmiel, or Pinchus Strigevsky?',
      'Were any Strigevsky relatives evacuated to Tashkent, Uzbekistan, Kazakhstan, or the Urals during WWII?',
    ],
    searchPortals: [
      { label: 'ANU Tree 13552 (Audited)', url: 'https://dbs.anumuseum.org.il/skn/he/c6/BH/Search#query=Strigevsky' },
      { label: '1816 Korostyshiv Excel', url: 'https://forum.j-roots.info/viewtopic.php?t=5951&start=40' },
      { label: '1850–1865 Births Excel', url: 'https://forum.j-roots.info/viewtopic.php?t=5951&start=20' },
      { label: 'DAKO 384-9-7 (1897 Rad.)', url: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%94%D0%90%D0%9A%D0%9E/384/9/7' },
    ],
    archiveLinks: [
      {
        label: 'ANU Tree 13552 — Idel Strigevsky (Korostyshev 1890–99 births)',
        callNumber: 'ANU #e22584571',
        url: 'https://dbs.anumuseum.org.il/skn/e22584571',
        note: 'Genuine metrical-book dates (2 Sep 1897, 22 Jun 1899); ignore Tree 13552’s unverified pre-1820 Kuldiga spine.',
      },
      {
        label: '1816 Korostyshiv Revision List Excel (Стрижевский!)',
        callNumber: 'DAKO 280-2-353',
        url: 'https://forum.j-roots.info/viewtopic.php?t=5951&start=40',
        note: 'Post #51 includes downloadable Excel transcript of frames 172–203.',
      },
      {
        label: '1850–1865 Korostyshiv Births Excel (1862 & 1865!)',
        callNumber: 'TsDIAK 663-1-23 / 26',
        url: 'https://forum.j-roots.info/viewtopic.php?t=5951&start=20',
        note: 'Post #34 consolidates 15 birth years into Korostyshev_births_663.xlsx.',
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
    title: 'Decode Family Naming Clues & the Podil Convergence (Frunze 44/2 ↔ Volosskaya 31/8)',
    priority: 'high',
    branch: 'Tesler',
    summary:
      'JAW-DROPPING PODIL CONVERGENCE (2026): Grigory’s newly archived TsAMO RF 1941 ledger proves he & Rakhil S. Teslya lived at Frunze St. 44/2 (= modern Kyrylivska St. 44) in Kyiv’s Podil — literally ~800 METERS (~10 min walk!) from Volosskaya St. 31/8 (Podil), where Yad Vashem Collection 5749053 (#6522848 "P. Tesler" & #6523102 "S. Tesler", both father initial "S.") lived before evacuating to Tashkent (Lakhuti St. 15/3, Nov 1944)! Live inspection confirmed no scan is attached online to Collection 5749053 and only those two Teslers appear at either address. Also tracks: two grandsons named Shimon, three Raisas, Rebeka & Samuil Tesler, and Lev & Issak Kamenetsky.',
    whyItMatters:
      'Proving Raisa ("Rakhil S. Teslya") lived just ~800 m away from P. S. & S. S. Tesler in Podil AND evacuated along the same Kyiv → Uzbekistan corridor makes ordering Collection 5749053 from Yad Vashem’s Reference Desk a near-certain home run for confirming brothers Peter & Shlomo Tesler!',
    hypotheses: [
      'P. S. & S. S. Tesler on Volosskaya St. 31/8 (just ~800 m from Rakhil S. Teslya at Frunze St. 44/2!) are overwhelmingly likely to be Rabbi Shimon’s sons Peter & Shlomo (or daughter Soniya) who evacuated to Tashkent.',
      'Rebeka Tesler & Samuil Tesler (F500018) may be a rabbinic cousin marriage — or two separate Tesler lines from Zhytomyr/Korostyshiv.',
      'After Lev Kamenetsky passed away, Lilya married Issak Kamenetsky — possibly a brother/relative of Lev, or a MyHeritage surname default.',
    ],
    nextSteps: [
      'Email Yad Vashem Reference Desk requesting the original ledger page from Document Collection 5749053 for Item IDs #6522848 (P. Tesler) & #6523102 (S. Tesler) — online scan is not yet uploaded.',
      'Ask family elders whether Great-Uncles Peter or Shlomo lived on Volosskaya St. (Kyiv Podil, 10 min from Frunze 44/2) or evacuated to Tashkent.',
      'Contact descendants of Vova Nizovsky (I500100 — manually added in Sep 2025!) to collect living memories of Rabbi Shimon’s 13 children.',
    ],
    elderQuestions: [
      'Did Great-Uncle Peter or Shlomo Tesler live on Volosskaya Street in Kyiv (Podil, just ~10 minutes from Raisa & Grigory at Frunze 44/2)?',
      'Was Samuil Tesler (Rebeka’s husband) a Tesler cousin, and how were Lev & Issak Kamenetsky related?',
      'Were nieces Raisa Tesler (Boris’s daughter) and Raisa Bezman (Tzila’s daughter) named after Raisa (1907–1961), or after an earlier grandmother Rachel/Raizl?',
    ],
    searchPortals: [
      { label: 'YV Collection 5749053', url: 'https://collections.yadvashem.org/en/documents/5749053' },
      { label: 'YV #6522848 (P. S. Tesler)', url: 'https://collections.yadvashem.org/en/names/6522848' },
      { label: 'YV #6523102 (S. S. Tesler)', url: 'https://collections.yadvashem.org/en/names/6523102' },
    ],
    archiveLinks: [
      {
        label: 'Yad Vashem Collection 5749053 (Audited: No Online Scan)',
        callNumber: 'YV Doc #5749053',
        url: 'https://collections.yadvashem.org/en/documents/5749053',
        note: 'Soviet Extraordinary State Commission Tashkent evacuation reports (11/1944) — order scan via Yad Vashem Reference Desk citing #6522848 & #6523102.',
      },
      {
        label: 'Yad Vashem #6522848 — P. Tesler (Father: S., Volosskaya 31/8 → Tashkent)',
        callNumber: 'YV #6522848',
        url: 'https://collections.yadvashem.org/en/names/6522848',
        note: 'Address: Volosskaya St. 31/8 (~800m from Frunze 44/2!) → Lakhuti St. 15/3, Tashkent (Nov 1944).',
      },
      {
        label: 'Yad Vashem #6523102 — S. Tesler (Father: S., Volosskaya 31/8 → Tashkent)',
        callNumber: 'YV #6523102',
        url: 'https://collections.yadvashem.org/en/names/6523102',
        note: 'Exact same Kyiv Podil & Tashkent addresses as P. Tesler (#6522848); no other Teslers listed at either address.',
      },
    ],
    linkedPersonIds: ['I500036', 'I500049', 'I500050', 'I500030', 'I500027', 'I500044', 'I500062', 'I500068', 'I500100'],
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
      'Next step for Generation 5: Kyiv 1910 Jewish Birth Book (TsDIAK Fond 1164, March 1910 / Old Style 28 Feb 1910) will list Boris Gutnik’s patronymic, wife’s name, and town of registration (possibly Radomyshl/Chernobyl!).',
      'Remaining open question on blended family: Hannah’s maiden surname and where Dmitry Dunayevsky & Larisa Litvak grew up.',
    ],
    nextSteps: [
      'Search Kyiv 1910 Jewish Birth Register (TsDIAK Fond 1164, Op. 1, March 1910 / 28 Feb Old Style) for Grigory Borisovich Gutnik (13.03.1910) to unlock Boris Gutnik’s parents & wife!',
      'Confirm which Siberian Military District city housed the weapons factory where Grigory worked and reunited with Raisa & Lilya.',
      'Gather Hannah’s maiden name & dates from living family in the Dunayevsky/Litvak branch.',
    ],
    elderQuestions: [
      'Which city in the Siberian Military District / Russia housed the weapons factory where Grigory worked and reunited with Raisa & Lilya?',
      'Did Boris Gutnik (Grigory’s father — echoed in Lilya’s eldest son Boris Kamenetsky!) originate in Kyiv or move there from Radomyshl/Chernobyl?',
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
        label: '1834 & 1850 Radomysl Uyezd Lists (Regional Gutnik Context)',
        callNumber: 'DAKO 280-2-641 / 1000',
        url: 'https://forum.j-roots.info/viewtopic.php?t=4396',
        note: 'Cross-check once Kyiv 1910 birth register reveals Boris Gutnik’s town of registration.',
      },
    ],
    linkedPersonIds: ['I500027', 'I500101', 'I500030', 'I500081', 'I500082', 'I500083', 'I500068', 'I500008'],
  },
  {
    id: 'mys-paternal-demchenko',
    title: 'Expand Paternal Side: Demchenko, Pismenko & Korol Origins',
    priority: 'high',
    branch: 'Demchenko',
    summary:
      'The paternal tree currently stops at great-grandparents Maxim & Maria Demchenko and Maxim & Marina Pismenko — with zero dates or towns recorded yet in the GEDCOM. Note also the interesting Korol namesake: post-war Korostyshiv shochet Aron Moiseyevich Korol (1882–c.1971, arrested 1953) — not proven related to paternal Yuri Korol.',
    whyItMatters:
      'Demchenko and Pismenko are classic Ukrainian surnames (-enko suffix). Gathering birthplaces and patronymics from living family or Soviet-era certificates unlocks 19th-century Orthodox metrical books and pushes this half back to the 1700s.',
    hypotheses: [
      'Likely rooted in central or northern Ukraine (Kyiv, Zhytomyr, Cherkasy, or Poltava regions).',
      'Vadim Strigevsky (Demchenko) appears with both surnames in the GEDCOM — confirm the adoption/marriage surname transition.',
    ],
    nextSteps: [
      'Collect birth years, patronymics, and villages for Vladimir Demchenko, Olga Pismenko, Leonid Demchenko, and Ivan Pismenko.',
      'Search DAZhO filtration files (R-5013) and Pamyat Naroda once patronymics are known.',
      'Standardize any remaining GEDCOM spellings ("Denchenko" -> Demchenko).',
    ],
    elderQuestions: [
      'What exact village, city, or oblast were Maxim & Maria Demchenko and Maxim & Marina Pismenko born in?',
      'What were the patronymics and birth years of Vladimir Demchenko and Olga Pismenko?',
      'Where did Yuri Korol’s family originate — any known connection to Zhytomyr/Korostyshiv, or a separate Ukrainian Korol line?',
      'When and why did Vadim take the surname Strigevsky (at marriage to Raisa)?',
    ],
    searchPortals: [
      { label: 'DAZhO Filtration (Letter D)', url: 'https://genealogia.com.ua/en/derzhavnyy-arkhiv-zhytomyrskoyi-oblasti-filtratsiyni-spravy-na-d/' },
      { label: 'Yad Vashem — Korol', url: 'https://collections.yadvashem.org/en/names/search-results?lastName=Korol' },
    ],
    archiveLinks: [
      {
        label: 'DAZhO WWII Filtration Files (Letter D)',
        callNumber: 'DAZhO R-5013',
        url: 'https://genealogia.com.ua/en/derzhavnyy-arkhiv-zhytomyrskoyi-oblasti-filtratsiyni-spravy-na-d/',
        note: 'Wartime labor/returnee questionnaires containing exact birthplaces & families.',
      },
      {
        label: 'Kiev Governorate WWI Lists (Letter P)',
        callNumber: 'SVRT 1914 Index',
        url: 'https://svrt.ru/1914/kiev/1914-kiev-p.pdf',
        note: 'Useful once Pismenko village/uyezd is confirmed.',
      },
      {
        label: 'DAZhO 1922 Civil Marriage Register',
        callNumber: 'DAZhO R-5069/1/47',
        url: 'https://uk.wikisource.org/wiki/%D0%90%D1%80%D1%85%D1%96%D0%B2:%D0%84%D0%B2%D1%80%D0%B5%D0%B9%D1%81%D1%8C%D0%BA%D0%B5_%D0%BC%D1%96%D1%81%D1%82%D0%B5%D1%87%D0%BA%D0%BE/%D0%9A%D0%B8%D1%97%D0%B2%D1%81%D1%8C%D0%BA%D0%B0_%D0%B3%D1%83%D0%B1%D0%B5%D1%80%D0%BD%D1%96%D1%8F',
        note: 'Ukrainian Wikisource gateway to Kiev/Zhytomyr civil registers.',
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
