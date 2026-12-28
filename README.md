# Strigevsky & Demchenko — Family History Archive

An editorial-grade, interactive genealogical web archive documenting both sides of the **Strigevsky–Demchenko** family tree across **Korostyshiv**, **Stryzhivka**, **Radomyshl**, **Kocheriv**, **Brusyliv**, **Malyn**, **Zhytomyr**, **Kyiv**, and **Israel**.

- **Live Website (GitHub Pages):**
  - English: https://rashel1410.github.io/strigevsky-family-archive/?lang=en
  - עברית (RTL): https://rashel1410.github.io/strigevsky-family-archive/?lang=he
  - Русский: https://rashel1410.github.io/strigevsky-family-archive/?lang=ru
- **Genealogical Research Log:** [docs/RESEARCH_LOG.md](docs/RESEARCH_LOG.md)
- **Verification Checklist (עברית):** [docs/VERIFICATION_CHECKLIST.md](docs/VERIFICATION_CHECKLIST.md)

---

## Highlights & Features

- **Full Trilingual Interface (`EN` | `עב` | `РУ`):** Instant header switcher with `localStorage` & URL (`?lang=`) persistence, full **Hebrew RTL layout** (`Frank Ruhl Libre` + `Heebo`), and complete **Russian translations** of all stories, shtetl chronicles, timeline milestones, artifacts, open mysteries, and elder questions so Russian-speaking family members can read everything naturally.
- **Four Interactive Tree Views**
  - **Family View** — Focus person card with parents, spouses, siblings, children, aunts/uncles, and first cousins.
  - **Pedigree View** — Multi-generation ancestor chart (expandable up to 7–8 generations as primary records are verified).
  - **Radial Fan View** — Circular ancestor fan chart with curved labels and branch color-coding.
  - **Searchable List Directory & Surname Matrix** — Filter all **98 individuals** and browse the **12-branch Surname Spelling & Etymology Matrix** in English, Hebrew, Yiddish, Cyrillic, and Polish.
- **Person Details Drawer** — Biographical story, multilingual name variants, family navigation links, research notes, data-quality flags, and full source citations.
- **Artifacts Gallery & Zoomable Lightbox** — **9 historical photographs and archival scans** (including the 1927 Radomyshl studio portrait from **V. B. Grzhibovsky** — verified in *FotoTikon* since 1913 — with reverse stamp transcription, 1628 & 1683 Korostyshiv registers, Radomyshl Great Synagogue, Teteriv River 1905, and Zhytomyr Choral Synagogue) with original-language transcriptions and localized translations.
- **Geography & Migration Atlas** — Interactive Leaflet map with **14 shtetl/city profiles** and **10 historical migration arcs**, distinguishing documented links from regional archival context.
- **Historical Timeline (1602–2025)** — Interleaved family milestones and Ukrainian/Jewish regional history.
- **Open Mysteries & Research Leads** — **10 prioritized investigations** with exact Ukrainian archive call numbers (`Fond/Opis/Delo`), verified Yad Vashem audit results (15 Korostyshiv Bezmans + Kyiv Podil → Tashkent `P. S.` & `S. S. Tesler` lead), direct archive links, and specific questions for family elders.
- **Editorial Polish** — Refined serif/sans typography (`Cormorant Garamond`, `Frank Ruhl Libre`, `Inter`, `Heebo`, `JetBrains Mono`), light & dark mode, global keyboard search (`⌘K` / `Ctrl+K`), and a custom SVG tree favicon.

---

## Evidence & Provenance Standard

This archive strictly follows genealogical integrity standards (inspired by the **Genealogical Proof Standard**):

| Badge | Meaning |
| :--- | :--- |
| **Primary** | Direct physical or contemporaneous evidence (e.g., the 1927 V. Grzhibovsky Radomyshl studio portrait & reverse stamp; public-domain primary archival scans). |
| **Secondary** | Collaborative online trees (MyHeritage/Geni matches, ANU Museum trees) or indexed historical compilations pending verification against handwritten primary registers. |
| **Family** | Exported family GEDCOM records and living family memory awaiting civil/metrical confirmation. |

> **Zero-Fabrication Policy:** Parallel regional surname hits (such as 19th-century Radomysl uyezd revision lists, 1897 Census sheets, Yad Vashem testimonies, and audited ANU trees) are documented in the Atlas, Surname Matrix, and Open Mysteries rather than grafted into the direct ancestor chart until patronymics and dates prove a direct biological link.

---

## Project Structure

```text
strigevsky-family-archive/
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deployment
├── docs/
│   ├── RESEARCH_LOG.md            # Full archival research report & ANU forensic audit
│   └── VERIFICATION_CHECKLIST.md  # Actionable Hebrew verification checklist (צ׳קליסט אימות)
├── public/
│   ├── favicon.svg                # Custom tree favicon
│   └── media/                     # 9 historical JPEG scans (2.5 MB total)
├── src/
│   ├── components/                # Tree views, Leaflet Atlas, Gallery, Timeline, Mysteries, Drawer, Search
│   ├── data/
│   │   ├── gedcom_raw.json        # Cleaned GEDCOM export (98 individuals, 34 families; private email removed)
│   │   ├── familyData.ts          # Enriched biographies, Cyrillic/Hebrew names, citations & helper graph
│   │   ├── surnamesData.ts        # 12-branch multilingual spelling & etymology matrix
│   │   ├── atlasData.ts           # 14 shtetl/town profiles & 10 migration routes
│   │   ├── timelineData.ts        # 1602–2025 chronological events
│   │   ├── mysteriesData.ts       # 9 prioritized research leads & archive call numbers
│   │   └── artifactsData.ts       # 9 media records with transcriptions & translations
│   └── styles/index.css           # Editorial light/dark design system
├── server.js                      # Optional lightweight Express static server (for Cloud Run / self-hosting)
├── vite.config.ts                 # Vite build config (`base: './'` for universal hosting)
└── package.json
```

---

## Local Development & Updating the Archive

### Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (default `http://127.0.0.1:5173`).

### Build for production
```bash
npm run build
```

### How to add new verified relatives, documents, or photos
1. **People & biographies:** Update `src/data/gedcom_raw.json` (for new individuals/families) and add biographical notes, Cyrillic/Hebrew names, and `extraSources` in `src/data/familyData.ts`.
2. **Photos or document scans:** Place optimized `.jpg` / `.png` files in `public/media/` and register them in `src/data/artifactsData.ts` using relative paths (`./media/<filename>`).
3. **Towns, timeline, mysteries, or surnames:** Edit the corresponding file in `src/data/`.
4. **Deploy:** Commit and push to `main` — the `.github/workflows/deploy.yml` workflow automatically builds and publishes the updated site to GitHub Pages.

---

## Privacy & Data Cleanups Applied

- Personal email addresses present in the original GEDCOM export were removed before publishing.
- Swapped sex metadata in the imported Geni/GEDCOM records (`I500033` Solomon Strigevsky → `M`, `I500032` Olga Strigevsky → `F`) was corrected and transparently noted.
- GEDCOM surname typo `Denchenko` on `I500018` was standardized to `Demchenko`.
