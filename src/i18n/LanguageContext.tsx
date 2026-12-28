import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Artifact, BranchKey, MysteryItem, Person, PlaceNode, SurnameProfile, TimelineEvent } from '../types';
import { MYSTERIES_LOC, PLACES_LOC, SURNAMES_LOC, TIMELINE_LOC } from './contentAtlasTimelineMysteries';
import {
  ARTIFACTS_UPDATES,
  MYSTERIES_UPDATES,
  PEOPLE_UPDATES,
  PLACES_UPDATES,
  TIMELINE_UPDATES,
} from './contentDec2026Updates';
import { ARTIFACTS_LOC, PEOPLE_LOC } from './contentPeopleAndArtifacts';
import { Lang, translateNameToken, UI_TRANSLATIONS, UiStrings } from './uiTranslations';

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  dir: 'ltr' | 'rtl';
  ui: UiStrings;
  displayPersonName: (p: Person) => string;
  displayPersonGiven: (p: Person) => string;
  localizePerson: (p: Person) => Person;
  localizeArtifact: (a: Artifact) => Artifact;
  localizePlace: (pl: PlaceNode) => PlaceNode;
  localizeTimeline: (ev: TimelineEvent) => TimelineEvent;
  localizeMystery: (m: MysteryItem) => MysteryItem;
  localizeSurname: (sp: SurnameProfile) => SurnameProfile;
  branchLabel: (b: BranchKey | 'Both Sides') => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'strigevsky_lang_v1';

function detectInitialLang(): Lang {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'en' || q === 'he' || q === 'ru') return q;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'he' || saved === 'ru') return saved;
  } catch {
    // ignore
  }
  return 'en';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  };

  const dir: 'ltr' | 'rtl' = lang === 'he' ? 'rtl' : 'ltr';
  const ui = UI_TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = ui.pageTitle;
  }, [lang, dir, ui.pageTitle]);

  const value = useMemo<LanguageContextValue>(() => {
    const branchLabel = (b: BranchKey | 'Both Sides') => (b === 'Both Sides' ? ui.sides.both : ui.branches[b] || b);

    const displayPersonName = (p: Person): string => {
      if (lang === 'en') return p.name;
      if (lang === 'ru' && p.cyrillicName) return p.cyrillicName;
      if (lang === 'he' && p.hebrewName) return p.hebrewName;
      return translateNameToken(p.name, p.sex, lang);
    };

    const displayPersonGiven = (p: Person): string => {
      if (lang === 'en') return p.givenName;
      return translateNameToken(p.givenName, p.sex, lang);
    };

    const localizePerson = (p: Person): Person => {
      if (lang === 'en') return p;
      const base = PEOPLE_LOC[lang][p.id];
      const upd = PEOPLE_UPDATES[lang][p.id];
      const loc = upd ? { ...(base || {}), ...upd } : base;
      const bLbl = branchLabel(p.branch);
      const isGeni = p.sources.some((s) => s.type === 'geni-tree');
      const fallbackStory = isGeni ? ui.drawer.defaultGeniStory(bLbl) : ui.drawer.defaultFamilyStory(bLbl);
      return {
        ...p,
        name: displayPersonName(p),
        givenName: displayPersonGiven(p),
        surname: p.surname === '—' ? '—' : translateNameToken(p.surname, p.sex, lang),
        maidenName: p.maidenName ? translateNameToken(p.maidenName, p.sex, lang) : undefined,
        birthPlace: loc?.birthPlace || p.birthPlace,
        occupation: loc?.occupation || p.occupation,
        dataFlag: loc?.dataFlag || p.dataFlag,
        story: loc?.story || fallbackStory,
        notes: loc?.notes || p.notes,
        deathDisplay:
          p.deathDisplay === 'Deceased (year unknown)'
            ? lang === 'he'
              ? 'נפטר/ה (שנה לא ידועה)'
              : 'Ушёл(а) из жизни (год неизвестен)'
            : p.deathDisplay,
      };
    };

    const localizeArtifact = (a: Artifact): Artifact => {
      if (lang === 'en') return a;
      const base = ARTIFACTS_LOC[lang][a.id];
      const upd = ARTIFACTS_UPDATES[lang][a.id];
      const loc = upd ? { ...(base || {}), ...upd } : base;
      if (!loc) return a;
      return {
        ...a,
        title: loc.title,
        subtitle: loc.subtitle,
        location: loc.location,
        description: loc.description,
        translation: loc.translation ?? a.translation,
        caveat: loc.caveat ?? a.caveat,
        provenance: loc.provenance ?? a.provenance,
        citation: loc.citation ?? a.citation,
        annotations: a.annotations?.map((ann) => {
          const al = loc.annotations?.[ann.id];
          return al ? { ...ann, label: al.label, detail: al.detail } : ann;
        }),
      };
    };

    const localizePlace = (pl: PlaceNode): PlaceNode => {
      if (lang === 'en') return pl;
      const base = PLACES_LOC[lang][pl.id];
      const upd = PLACES_UPDATES[lang][pl.id];
      const loc = upd ? { ...(base || {}), ...upd } : base;
      if (!loc) return pl;
      return {
        ...pl,
        name: loc.name,
        country: loc.country,
        role: loc.role,
        summary: loc.summary,
        communityHistory: loc.communityHistory ?? pl.communityHistory,
      };
    };

    const localizeTimeline = (ev: TimelineEvent): TimelineEvent => {
      if (lang === 'en') return ev;
      const base = TIMELINE_LOC[lang][ev.id];
      const upd = TIMELINE_UPDATES[lang][ev.id];
      const loc = upd ? { ...(base || {}), ...upd } : base;
      if (!loc) return ev;
      return {
        ...ev,
        yearDisplay: loc.yearDisplay ?? ev.yearDisplay,
        title: loc.title,
        location: loc.location,
        summary: loc.summary,
      };
    };

    const localizeMystery = (m: MysteryItem): MysteryItem => {
      if (lang === 'en') return m;
      const base = MYSTERIES_LOC[lang][m.id];
      const upd = MYSTERIES_UPDATES[lang][m.id];
      const loc = upd ? { ...(base || {}), ...upd } : base;
      if (!loc) return m;
      return {
        ...m,
        title: loc.title,
        summary: loc.summary,
        whyItMatters: loc.whyItMatters,
        nextSteps: loc.nextSteps,
        elderQuestions: loc.elderQuestions ?? m.elderQuestions,
      };
    };

    const localizeSurname = (sp: SurnameProfile): SurnameProfile => {
      if (lang === 'en') return sp;
      const loc = SURNAMES_LOC[lang][sp.branch];
      if (!loc) return sp;
      return {
        ...sp,
        category: loc.category,
        etymology: loc.etymology,
        attestedLocations: loc.attestedLocations,
      };
    };

    return {
      lang,
      setLang,
      dir,
      ui,
      displayPersonName,
      displayPersonGiven,
      localizePerson,
      localizeArtifact,
      localizePlace,
      localizeTimeline,
      localizeMystery,
      localizeSurname,
      branchLabel,
    };
  }, [lang, dir, ui]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
