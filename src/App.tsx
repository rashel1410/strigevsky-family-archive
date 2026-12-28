import React, { useEffect, useState } from 'react';
import {
  Clock,
  Compass,
  GitBranch,
  HelpCircle,
  Image as ImageIcon,
  List,
  Moon,
  Network,
  PieChart,
  Search,
  Sun,
} from 'lucide-react';
import { ArtifactsGallery } from './components/ArtifactsGallery';
import { FamilyView } from './components/FamilyView';
import { FanView } from './components/FanView';
import { GeographyMap } from './components/GeographyMap';
import { ListDirectory } from './components/ListDirectory';
import { MysteriesView } from './components/MysteriesView';
import { PedigreeView } from './components/PedigreeView';
import { PersonDrawer } from './components/PersonDrawer';
import { SearchModal } from './components/SearchModal';
import { TimelineView } from './components/TimelineView';
import { ARTIFACTS } from './data/artifactsData';
import { ARCHIVE_STATS, ROOT_ID } from './data/familyData';
import { MYSTERIES } from './data/mysteriesData';
import { useLang } from './i18n/LanguageContext';
import { Lang } from './i18n/uiTranslations';

type MainTab = 'tree' | 'gallery' | 'map' | 'timeline' | 'mysteries';
type TreeMode = 'family' | 'pedigree' | 'fan' | 'list';

const LANG_OPTIONS: { code: Lang; label: string; title: string }[] = [
  { code: 'en', label: 'EN', title: 'English' },
  { code: 'he', label: 'עב', title: 'עברית' },
  { code: 'ru', label: 'РУ', title: 'Русский' },
];

export default function App() {
  const { lang, setLang, ui } = useLang();
  const [tab, setTab] = useState<MainTab>(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      if (p.get('artifact')) return 'gallery';
      const t = p.get('tab');
      if (t === 'tree' || t === 'gallery' || t === 'map' || t === 'timeline' || t === 'mysteries') return t;
    } catch {
      // ignore
    }
    return 'tree';
  });
  const [treeMode, setTreeMode] = useState<TreeMode>('family');
  const [focusId, setFocusId] = useState<string>(ROOT_ID);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(() => {
    try {
      return new URLSearchParams(window.location.search).get('person');
    } catch {
      return null;
    }
  });
  const [selectedArtifactId, setSelectedArtifactId] = useState<string | null>(() => {
    try {
      return new URLSearchParams(window.location.search).get('artifact');
    } catch {
      return null;
    }
  });
  const [initialAnnotationId, setInitialAnnotationId] = useState<string | null>(() => {
    try {
      return new URLSearchParams(window.location.search).get('note');
    } catch {
      return null;
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('strigevsky_theme') === 'dark';
    } catch {
      return false;
    }
  });
  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return localStorage.getItem('strigevsky_text_size') === 'large';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    try {
      localStorage.setItem('strigevsky_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', largeText ? 'large' : 'normal');
    try {
      localStorage.setItem('strigevsky_text_size', largeText ? 'large' : 'normal');
    } catch {
      // ignore
    }
  }, [largeText]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openArtifactFromAnywhere = (id: string) => {
    setSelectedPersonId(null);
    setInitialAnnotationId(null);
    setTab('gallery');
    setSelectedArtifactId(id);
  };

  const focusPersonInTree = (id: string) => {
    setFocusId(id);
    setSelectedPersonId(null);
    setTab('tree');
  };

  const intro = ui.intro[tab];

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="header-inner">
          <button
            className="brand"
            onClick={() => {
              setTab('tree');
              setTreeMode('family');
              setFocusId(ROOT_ID);
            }}
          >
            <img src="./favicon.svg" alt="" className="brand-mark" />
            <div>
              <div className="brand-title">{ui.brandTitle}</div>
              <div className="brand-subtitle">{ui.brandSubtitle}</div>
            </div>
          </button>

          <nav className="main-nav" aria-label="Primary navigation">
            <button className={`nav-btn ${tab === 'tree' ? 'active' : ''}`} onClick={() => setTab('tree')}>
              <GitBranch size={14} /> {ui.nav.tree}
            </button>
            <button className={`nav-btn ${tab === 'gallery' ? 'active' : ''}`} onClick={() => setTab('gallery')}>
              <ImageIcon size={14} /> {ui.nav.gallery}
            </button>
            <button className={`nav-btn ${tab === 'map' ? 'active' : ''}`} onClick={() => setTab('map')}>
              <Compass size={14} /> {ui.nav.map}
            </button>
            <button className={`nav-btn ${tab === 'timeline' ? 'active' : ''}`} onClick={() => setTab('timeline')}>
              <Clock size={14} /> {ui.nav.timeline}
            </button>
            <button className={`nav-btn ${tab === 'mysteries' ? 'active' : ''}`} onClick={() => setTab('mysteries')}>
              <HelpCircle size={14} /> {ui.nav.mysteries}
            </button>
          </nav>

          <div className="header-actions">
            <div className="lang-switcher" role="group" aria-label="Language selector">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  className={`lang-btn ${lang === opt.code ? 'active' : ''}`}
                  onClick={() => setLang(opt.code)}
                  title={opt.title}
                  aria-pressed={lang === opt.code}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button className="search-trigger" onClick={() => setSearchOpen(true)} aria-label={ui.searchBtn}>
              <Search size={14} />
              <span className="label-txt">{ui.searchBtn}</span>
              <span className="kbd">⌘K</span>
            </button>
            <button
              className={`icon-btn aa-btn ${largeText ? 'active' : ''}`}
              onClick={() => setLargeText((v) => !v)}
              aria-label={ui.gallery.textSizeToggle}
              title={ui.gallery.textSizeToggle}
              aria-pressed={largeText}
            >
              Aa
            </button>
            <button
              className="icon-btn"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? ui.lightMode : ui.darkMode}
              title={darkMode ? ui.lightMode : ui.darkMode}
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        {/* Editorial Intro Header */}
        <section className="intro-strip">
          <div>
            <div className="intro-eyebrow">{intro.eyebrow}</div>
            <h1 className="intro-title">
              {intro.titleMain}
              <em>{intro.titleEm}</em>
            </h1>
            <p className="intro-lead">{intro.lead}</p>
          </div>

          <div className="stats-row">
            <div className="stat-item">
              <div className="stat-value">{ARCHIVE_STATS.totalPeople}</div>
              <div className="stat-label">{ui.stats.individuals}</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{ARCHIVE_STATS.totalBranches}</div>
              <div className="stat-label">{ui.stats.surnames}</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{ARTIFACTS.length}</div>
              <div className="stat-label">{ui.stats.artifacts}</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{MYSTERIES.length}</div>
              <div className="stat-label">{ui.stats.mysteries}</div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        {tab === 'tree' && (
          <>
            <div className="toolbar">
              <div className="segmented" role="tablist" aria-label="Tree visualization mode">
                <button
                  className={`seg-btn ${treeMode === 'family' ? 'active' : ''}`}
                  onClick={() => setTreeMode('family')}
                >
                  <Network size={14} /> {ui.treeModes.family}
                </button>
                <button
                  className={`seg-btn ${treeMode === 'pedigree' ? 'active' : ''}`}
                  onClick={() => setTreeMode('pedigree')}
                >
                  <GitBranch size={14} /> {ui.treeModes.pedigree}
                </button>
                <button
                  className={`seg-btn ${treeMode === 'fan' ? 'active' : ''}`}
                  onClick={() => setTreeMode('fan')}
                >
                  <PieChart size={14} /> {ui.treeModes.fan}
                </button>
                <button
                  className={`seg-btn ${treeMode === 'list' ? 'active' : ''}`}
                  onClick={() => setTreeMode('list')}
                >
                  <List size={14} /> {ui.treeModes.list}
                </button>
              </div>

              <button
                className="btn-outline"
                onClick={() => openArtifactFromAnywhere('art-radomyshl-portrait-1927')}
              >
                <ImageIcon size={13} /> {ui.inspect1927Btn}
              </button>
            </div>

            {treeMode === 'family' && (
              <FamilyView
                focusId={focusId}
                onSelectPerson={setSelectedPersonId}
                onFocusPerson={setFocusId}
              />
            )}
            {treeMode === 'pedigree' && (
              <PedigreeView
                focusId={focusId}
                onSelectPerson={setSelectedPersonId}
                onOpenMysteries={() => setTab('mysteries')}
              />
            )}
            {treeMode === 'fan' && (
              <FanView focusId={focusId} onSelectPerson={setSelectedPersonId} />
            )}
            {treeMode === 'list' && <ListDirectory onSelectPerson={setSelectedPersonId} />}
          </>
        )}

        {tab === 'gallery' && (
          <ArtifactsGallery
            selectedArtifactId={selectedArtifactId}
            initialAnnotationId={initialAnnotationId}
            onSelectArtifact={(id) => {
              setSelectedArtifactId(id);
              if (!id) setInitialAnnotationId(null);
            }}
            onSelectPerson={setSelectedPersonId}
          />
        )}

        {tab === 'map' && (
          <GeographyMap
            darkMode={darkMode}
            onSelectPerson={setSelectedPersonId}
            onSelectArtifact={openArtifactFromAnywhere}
          />
        )}

        {tab === 'timeline' && (
          <TimelineView
            onSelectPerson={setSelectedPersonId}
            onSelectArtifact={openArtifactFromAnywhere}
          />
        )}

        {tab === 'mysteries' && <MysteriesView onSelectPerson={setSelectedPersonId} />}
      </main>

      <footer className="site-footer">
        <div>
          <strong>{ui.footerLeftTitle}</strong> · {ui.footerLeftBody}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>{ui.footerRight}</div>
      </footer>

      <PersonDrawer
        personId={selectedPersonId}
        onClose={() => setSelectedPersonId(null)}
        onSelectPerson={setSelectedPersonId}
        onFocusInTree={focusPersonInTree}
        onSelectArtifact={openArtifactFromAnywhere}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPerson={setSelectedPersonId}
        onSelectArtifact={setSelectedArtifactId}
        onNavigateTab={setTab}
      />
    </div>
  );
}
