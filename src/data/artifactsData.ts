import { Artifact } from '../types';

export const ARTIFACTS: Artifact[] = [
  {
    id: 'art-radomyshl-portrait-1927',
    title: 'Portrait of Two Women — Radomyshl Studio (1927)',
    subtitle: 'Primary family photograph attached to Raisa (Rachel) Gutnik née Tesler',
    category: 'Family Photograph',
    yearDisplay: '1927',
    sortYear: 1927,
    image: './media/img_3104.jpg',
    location: 'Radomyshl, Zhytomyr Oblast, Ukraine',
    evidence: 'primary',
    provenance: 'Imported from Strigevsky Family Tree GEDCOM (MH:P500003 / IMG_3104)',
    citation:
      'Studio of V. B. Grzhibovsky, Radomyshl (studio documented since 1913 in FotoTikon), negative no. 5, 1927. Family archive photograph digitized via MyHeritage Strigevsky Family Tree.',
    originalLanguage: 'Visual primary source (reverse stamped in Russian)',
    description:
      'An original silver-gelatin studio portrait of two young women sharing strong facial resemblance — consistent with sisters — preserved in the family archive and attached to Raisa (Rachel) Gutnik née Tesler (1907–1961), who would have been 20 years old in 1927. Archival research in FotoTikon (Kiev Governorate Photo Studios, 1840–1917) reveals that photographer V. B. Grzhibovsky was one of only two studios operating in Radomyshl in 1913 — meaning this atelier survived WWI, the 1917 Revolution, the 1919 Sokolovsky pogroms, and the 1921 synagogue fire before Raisa sat for negative № 5.',
    linkedPersonIds: ['I500030', 'I500040', 'I500043', 'I500044', 'I500045', 'I500051'],
    caveat:
      'The photograph is linked to Raisa (Rachel) Tesler Gutnik in the family tree, but the exact assignment of left vs. right woman — and which of her five sisters appears beside her — awaits family confirmation.',
  },
  {
    id: 'art-radomyshl-stamp-1927',
    title: 'Reverse Studio Stamp — V. B. Grzhibovsky, Radomyshl',
    subtitle: 'Ink studio mark verified in FotoTikon (1913) establishing exact place and year',
    category: 'Studio Stamp',
    yearDisplay: '1927',
    sortYear: 1927,
    image: './media/raisa_gutnik_full.jpg',
    location: 'Radomyshl, Zhytomyr Oblast, Ukraine',
    evidence: 'primary',
    provenance: 'Imported from Strigevsky Family Tree GEDCOM (MH:P500001) + FotoTikon Directory',
    citation:
      'Reverse of family portrait (MH:P500001), stamped "Фотография В. Гржибовского, г. Радомысль", handwritten "№ 5" and "1927 г.". Photographer V. B. Grzhibovsky attested in Radomyshl in 1913 (FotoTikon, Kiev Governorate).',
    sourceUrl: 'http://fototikon.blogspot.com/2016/04/kievskaya-gubernia-vse-fotatelie-1840-1917.html',
    originalLanguage: 'Russian (pre-war orthography)',
    transcription:
      'ФОТОГРАФИЯ\nВ. ГРЖИБОВСКОГО\nГ. РАДОМЫСЛЬ.\n№ 5\n____________ 1927 г.',
    translation:
      'PHOTOGRAPHY STUDIO\nof V. Grzhibovsky\nCity of Radomyshl\nNo. 5\nYear 1927',
    description:
      'Crucial physical evidence anchoring the Tesler–Gutnik branch geographically to Radomyshl (~22 km north of Korostyshiv). Confirmed in the Kiev Governorate directory of pre-revolutionary photographers: "Гржибовский В. Б. | 1913" operated alongside Avr.-Moishe Borukh Kaminsky as one of only two ateliers in the entire uyezd capital (succeeding N. S. Dubrovsky, 1900–1912). Remarkably, Grzhibovsky’s shop remained open 14 years later under Soviet rule when 20-year-old Raisa Tesler visited.',
    linkedPersonIds: ['I500030', 'I500027', 'I500036'],
  },
  {
    id: 'art-radomyshl-synagogue',
    title: 'The Great Synagogue of Radomyshl (c. 1900)',
    subtitle: 'Monumental brick synagogue photographed before the 1921 fire',
    category: 'Synagogue & Town',
    yearDisplay: 'c. 1900',
    sortYear: 1900,
    image: './media/radomyshl_great_synagogue.jpg',
    location: 'Radomyshl, Kiev Governorate (now Zhytomyr Oblast)',
    evidence: 'primary',
    provenance: 'Public domain archival photograph via Wikimedia Commons',
    citation:
      'Wikimedia Commons, "File:Radomyshl Great Synagogue.jpg" (public domain, c. 1900). Destroyed by fire in 1921.',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Radomyshl_Great_Synagogue.jpg',
    description:
      'Built to serve a booming Jewish community that numbered 7,502 people in 1897 (69% of Radomyshl’s population), the Great Synagogue stood near the town center until a catastrophic fire destroyed it in 1921 — just six years before the 1927 family portrait was taken in the same city.',
    linkedPersonIds: ['I500036', 'I500030', 'I500027', 'I500028'],
  },
  {
    id: 'art-radomyshl-street',
    title: 'Rugalovskaya Street, Radomyshl (c. 1906–1917)',
    subtitle: 'Colorized imperial postcard looking toward the Great Synagogue',
    category: 'Synagogue & Town',
    yearDisplay: '1906–1917',
    sortYear: 1912,
    image: './media/radomyshl_view_synagogue.jpg',
    location: 'Radomyshl, Kiev Governorate',
    evidence: 'primary',
    provenance: 'Public domain historical postcard via Wikimedia Commons',
    citation:
      'Wikimedia Commons, "File:Radomyshl. View with Great Synagogue.jpg" (public domain postcard, between 1906 and 1917).',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Radomyshl._View_with_Great_Synagogue.jpg',
    originalLanguage: 'Russian postcard caption',
    transcription: 'г. Радомысль.    Ругаловская улица.',
    translation: 'City of Radomyshl. Rugalovskaya Street.',
    description:
      'Street-level view of Radomyshl in the final decade of the Russian Empire — the very decade Raisa (Rachel) Tesler was born (1907) and her father Rabbi Shimon Tesler served the neighboring community of Korostyshiv. The domed Great Synagogue rises directly behind the shops and townspeople.',
    linkedPersonIds: ['I500030', 'I500036', 'I500037'],
  },
  {
    id: 'art-korostyshiv-1628',
    title: 'Korostyshiv in the 1628 Tax Register (Rejestr Poborowy)',
    subtitle: 'Early Polish archival entry naming Old & New Korostyshiv',
    category: 'Archival Document',
    yearDisplay: '1628',
    sortYear: 1628,
    image: './media/korostyshiv_register_1628.jpg',
    location: 'Korostyshiv, Kiev Voivodeship (Polish–Lithuanian Commonwealth)',
    evidence: 'primary',
    provenance: 'Public domain archival scan via Wikimedia Commons',
    citation:
      'Wikimedia Commons, "File:Карастышаў у пабаровым рэестры 1628 г.jpg" (1628 Polish-Lithuanian tax register, Kiev Voivodeship, fol. 242).',
    sourceUrl: 'https://commons.wikimedia.org/wiki/Category:History_of_Korostyshiv',
    originalLanguage: 'Early Modern Polish',
    transcription:
      'Jego Mość Pan Ludwik Olizar Wołczkiewicz z majętności swoich dziedzicznych starego y nowego Korosteszowa...',
    translation:
      'His Lordship Ludwik Olizar Wołczkiewicz, from his hereditary estates of Old and New Korostyshiv, renders tax assessments from settled households (dymy), cottagers, craftsmen, and mill holdings...',
    description:
      'Establishes the deep multi-century archival record of Korostyshiv (already known to have a synagogue in 1602). This right-hand folio records both Old and New Korostyshiv "starego y nowego Korosteszowa" — setting the historical backdrop for Rabbi Shimon Tesler’s community three centuries later.',
    linkedPersonIds: ['I500036', 'I500037'],
  },
  {
    id: 'art-korostyshiv-1683',
    title: '1683 Estate Lustration Naming Korostyshiv',
    subtitle: 'High-resolution archival ledger documenting the Teteriv River town',
    category: 'Archival Document',
    yearDisplay: '1683',
    sortYear: 1683,
    image: './media/korostyshiv_lustration_1683.jpg',
    location: 'Korostyshiv, Kiev Voivodeship',
    evidence: 'primary',
    provenance: 'Public domain archival scan via Wikimedia Commons',
    citation:
      'Wikimedia Commons, "File:Коростишів в люстрації 1683 р.jpg" (1683 Lustration of Korostyshiv estates, Kiev Voivodeship).',
    sourceUrl: 'https://commons.wikimedia.org/wiki/Category:History_of_Korostyshiv',
    originalLanguage: 'Polish / Latin administrative hand',
    description:
      'A 1683 administrative survey (lustracja) documenting households and tax obligations of Korostyshiv following the turbulent mid-17th-century uprisings, prior to the 1793 annexation into the Russian Empire and the creation of the Pale of Settlement.',
    linkedPersonIds: ['I500036'],
  },
  {
    id: 'art-teteriv-1905',
    title: 'The Teteriv River Valley (c. 1905)',
    subtitle: 'Hand-tinted postcard along the waterway connecting Zhytomyr, Korostyshiv & Radomyshl',
    category: 'Landscape',
    yearDisplay: 'c. 1905',
    sortYear: 1905,
    image: './media/teteriv_river_1905.jpg',
    location: 'Teteriv River, Zhytomyr–Korostyshiv–Radomyshl Corridor',
    evidence: 'primary',
    provenance: 'Public domain postcard via Wikimedia Commons',
    citation:
      'Wikimedia Commons, "File:Teteriv-river-1905.jpg" (public domain hand-tinted postcard, c. 1905).',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Teteriv-river-1905.jpg',
    description:
      'The granite cliffs and timber millhouses along the Teteriv River defined the physical geography of our maternal lines. Zhytomyr, Korostyshiv, and Radomyshl all sit directly along this single river corridor — the route traveled by Rabbis, merchants, glassworkers (gutniki), and young women heading to V. Grzhibovsky’s photo studio.',
    linkedPersonIds: ['I500030', 'I500036', 'I500028', 'I500027'],
  },
  {
    id: 'art-market-square',
    title: 'Regional Shtetl Market Square (An-sky Era, c. 1912–1914)',
    subtitle: 'Archival glass-plate negative from the Volhynian–Zhytomyr borderlands',
    category: 'Synagogue & Town',
    yearDisplay: 'c. 1912–1914',
    sortYear: 1913,
    image: './media/korostyshiv_market_1.jpg',
    location: 'Volhynia / Zhytomyr region, Ukraine',
    evidence: 'secondary',
    provenance: 'Public domain glass-plate negative via Wikimedia Commons',
    citation:
      'Wikimedia Commons, "File:Рыночная площадь в Коростышев.jpg" (EXIF caption: "20. Волынская губерния, Новоград-Волынский уезд. Торговая площадь").',
    sourceUrl: 'https://commons.wikimedia.org/wiki/Category:History_of_Korostyshiv',
    originalLanguage: 'Russian EXIF metadata',
    transcription: '20. Волынская губерния, Новоград-Волынский уезд. Торговая площадь.',
    translation: '20. Volhynia Governorate, Novohrad-Volynsky District. Market Square.',
    description:
      'An evocative glass-plate photograph of horse carts, wooden storefronts, and Jewish residents crossing a muddy market square in the exact era of Rabbi Shimon Tesler’s generation.',
    caveat:
      'Archival flag: Wikimedia Commons catalogs this glass-plate inside "Category:History of Korostyshiv," but its embedded Russian EXIF caption identifies the neighboring Novohrad-Volynsky uyezd (Volhynia Governorate). Included strictly as regional visual context until the negative number is verified.',
    linkedPersonIds: ['I500036', 'I500037'],
  },
  {
    id: 'art-zhytomyr-synagogue',
    title: 'Choral Synagogue of Zhytomyr (1934)',
    subtitle: 'Regional center of Jewish communal life near Korostyshiv (28 versts west)',
    category: 'Synagogue & Town',
    yearDisplay: '1934',
    sortYear: 1934,
    image: './media/zhytomyr_choral_synagogue.jpg',
    location: 'Zhytomyr, Ukraine',
    evidence: 'primary',
    provenance: 'Public domain archival photograph via Wikimedia Commons',
    citation:
      'Wikimedia Commons, "File:Zhitomir,Choral Synagogue.jpg" (public domain, photographed 1934).',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Zhitomir,Choral_Synagogue.jpg',
    description:
      'Just 28 versts (~30 km) west of Korostyshiv, Zhytomyr was the regional administrative and spiritual hub where rabbinic families, civil registries, and later Oblast archives (`DAZhO`) converged. The 1934 photograph captures the building three years before Lilya Gutnik (Kamenetsky) was born in 1937.',
    linkedPersonIds: ['I500068', 'I500008', 'I500027'],
  },
];
