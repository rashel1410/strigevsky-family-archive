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

type MainTab = 'tree' | 'gallery' | 'map' | 'timeline' | 'mysteries';
type TreeMode = 'family' | 'pedigree' | 'fan' | 'list';

export default function App() {
  const [tab, setTab] = useState<MainTab>('tree');
  const [treeMode, setTreeMode] = useState<TreeMode>('family');
  const [focusId, setFocusId] = useState<string>(ROOT_ID);
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);
  const [selectedArtifactId, setSelectedArtifactId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('strigevsky_theme') === 'dark';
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
    setTab('gallery');
    setSelectedArtifactId(id);
  };

  const focusPersonInTree = (id: string) => {
    setFocusId(id);
    setSelectedPersonId(null);
    setTab('tree');
  };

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
              <div className="brand-title">Strigevsky &amp; Demchenko</div>
              <div className="brand-subtitle">Family History Archive</div>
            </div>
          </button>

          <nav className="main-nav" aria-label="Primary navigation">
            <button className={`nav-btn ${tab === 'tree' ? 'active' : ''}`} onClick={() => setTab('tree')}>
              <GitBranch size={14} /> Tree
            </button>
            <button className={`nav-btn ${tab === 'gallery' ? 'active' : ''}`} onClick={() => setTab('gallery')}>
              <ImageIcon size={14} /> Gallery
            </button>
            <button className={`nav-btn ${tab === 'map' ? 'active' : ''}`} onClick={() => setTab('map')}>
              <Compass size={14} /> Atlas
            </button>
            <button className={`nav-btn ${tab === 'timeline' ? 'active' : ''}`} onClick={() => setTab('timeline')}>
              <Clock size={14} /> Timeline
            </button>
            <button className={`nav-btn ${tab === 'mysteries' ? 'active' : ''}`} onClick={() => setTab('mysteries')}>
              <HelpCircle size={14} /> Mysteries
            </button>
          </nav>

          <div className="header-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search archive">
              <Search size={14} />
              <span className="label-txt">Search archive…</span>
              <span className="kbd">⌘K</span>
            </button>
            <button
              className="icon-btn"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light mode' : 'Dark mode'}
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
            <div className="intro-eyebrow">
              {tab === 'tree'
                ? 'Korostyshiv · Radomyshl · Zhytomyr · Kyiv · Israel'
                : tab === 'gallery'
                  ? 'Primary Photographs & Archival Manuscripts'
                  : tab === 'map'
                    ? 'Geography & Historical Migration'
                    : tab === 'timeline'
                      ? 'Dual-Track Chronology · 1602–2025'
                      : 'Open Archival Questions & Primary Records'}
            </div>
            <h1 className="intro-title">
              {tab === 'tree' && (
                <>
                  Both Sides of the <em>Family Ledger</em>
                </>
              )}
              {tab === 'gallery' && (
                <>
                  Artifacts &amp; <em>Archival Gallery</em>
                </>
              )}
              {tab === 'map' && (
                <>
                  Geography &amp; <em>Migration Atlas</em>
                </>
              )}
              {tab === 'timeline' && (
                <>
                  Four Centuries of <em>Context</em>
                </>
              )}
              {tab === 'mysteries' && (
                <>
                  Open Mysteries &amp; <em>Research Roadmap</em>
                </>
              )}
            </h1>
            <p className="intro-lead">
              {tab === 'tree' &&
                'Tracing the maternal Strigevsky, Badun, Gutnik & Rabbi Shimon Tesler lines alongside the paternal Demchenko, Pismenko & Korol lines — distinguishing verified primary records from collaborative trees and family memory.'}
              {tab === 'gallery' &&
                'Including the 1927 studio portrait from V. Grzhibovsky in Radomyshl (with reverse stamp transcription), pre-war synagogues, the Teteriv River, and 1628–1683 Korostyshiv charters.'}
              {tab === 'map' &&
                'Mapping the ~22 km Teteriv River corridor between Korostyshiv and Radomyshl, the historic Radomysl uyezd archives, Kyiv, and contemporary family life in Israel.'}
              {tab === 'timeline' &&
                'Interleaving documented family milestones with pivotal historical events across Kiev Governorate, the Pale of Settlement, the 1919 pogroms, the Holocaust, and late-20th-century Aliyah.'}
              {tab === 'mysteries' &&
                'Direct links to surviving digitized Ukrainian archive books — including the 1907 Korostyshiv Jewish birth register and the 1908 Crown Rabbi dossier — ready to resolve each remaining brick wall.'}
            </p>
          </div>

          <div className="stats-row">
            <div className="stat-item">
              <div className="stat-value">{ARCHIVE_STATS.totalPeople}</div>
              <div className="stat-label">Individuals</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{ARCHIVE_STATS.totalBranches}</div>
              <div className="stat-label">Surnames</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{ARTIFACTS.length}</div>
              <div className="stat-label">Artifacts</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{MYSTERIES.length}</div>
              <div className="stat-label">Mysteries</div>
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
                  <Network size={14} /> Family View
                </button>
                <button
                  className={`seg-btn ${treeMode === 'pedigree' ? 'active' : ''}`}
                  onClick={() => setTreeMode('pedigree')}
                >
                  <GitBranch size={14} /> Pedigree (8 Gen)
                </button>
                <button
                  className={`seg-btn ${treeMode === 'fan' ? 'active' : ''}`}
                  onClick={() => setTreeMode('fan')}
                >
                  <PieChart size={14} /> Radial Fan
                </button>
                <button
                  className={`seg-btn ${treeMode === 'list' ? 'active' : ''}`}
                  onClick={() => setTreeMode('list')}
                >
                  <List size={14} /> Directory
                </button>
              </div>

              <button
                className="btn-outline"
                onClick={() => openArtifactFromAnywhere('art-radomyshl-portrait-1927')}
              >
                <ImageIcon size={13} /> Inspect 1927 Radomyshl Photo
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
            onSelectArtifact={setSelectedArtifactId}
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
          <strong>Strigevsky &amp; Demchenko Family Archive</strong> · Compiled from family GEDCOM (28 Dec 2026) &amp; public historical archives (TsDIAK, DAKO, ESJF, Wikimedia Commons).
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
          Press ⌘K / Ctrl+K to search · Evidence tiers explicitly distinguished
        </div>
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
