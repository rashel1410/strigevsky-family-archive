import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Link2,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { ARTIFACTS } from '../data/artifactsData';
import { PEOPLE_MAP } from '../data/familyData';
import { useLang } from '../i18n/LanguageContext';
import { Artifact, ArtifactAnnotation } from '../types';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  selectedArtifactId: string | null;
  initialAnnotationId?: string | null;
  onSelectArtifact: (id: string | null) => void;
  onSelectPerson: (id: string) => void;
}

const CATEGORIES: Array<Artifact['category'] | 'All'> = [
  'All',
  'Archival Document',
  'Family Photograph',
  'Studio Stamp',
  'Synagogue & Town',
  'Landscape',
];

export const ArtifactsGallery: React.FC<Props> = ({
  selectedArtifactId,
  initialAnnotationId,
  onSelectArtifact,
  onSelectPerson,
}) => {
  const { lang, ui, localizeArtifact, displayPersonName } = useLang();
  const [cat, setCat] = useState<Artifact['category'] | 'All'>('All');
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showHighlights, setShowHighlights] = useState(true);
  const [activeAnnId, setActiveAnnId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const rawActive = selectedArtifactId ? ARTIFACTS.find((a) => a.id === selectedArtifactId) || null : null;
  const active = rawActive ? localizeArtifact(rawActive) : null;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setShowHighlights(true);
    setCopied(false);
    if (rawActive?.annotations?.length) {
      const target = initialAnnotationId && rawActive.annotations.some((a) => a.id === initialAnnotationId)
        ? initialAnnotationId
        : rawActive.annotations[0].id;
      setActiveAnnId(target);
    } else {
      setActiveAnnId(null);
    }
  }, [selectedArtifactId, initialAnnotationId]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectArtifact(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, onSelectArtifact]);

  const allLocalized = useMemo(() => ARTIFACTS.map(localizeArtifact), [localizeArtifact]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allLocalized.filter((art) => {
      if (cat !== 'All' && art.category !== cat) return false;
      if (!q) return true;
      const hay = [
        art.title,
        art.subtitle,
        art.location,
        art.yearDisplay,
        art.description,
        art.transcription || '',
        art.translation || '',
        art.citation,
        ...(art.annotations?.flatMap((a) => [a.label, a.originalText || '', a.detail]) || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [allLocalized, cat, query]);

  const focusAnnotation = (ann: ArtifactAnnotation, shouldZoom = true) => {
    setActiveAnnId(ann.id);
    setShowHighlights(true);
    if (!shouldZoom || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const targetZoom = ann.kind === 'face' ? 1.45 : 1.75;
    // Center viewport on the annotation center (x + w/2, y + h/2)
    const cx = (ann.x + ann.w / 2) / 100 - 0.5;
    const cy = (ann.y + ann.h / 2) / 100 - 0.5;
    const maxPanX = (rect.width * (targetZoom - 1)) / 2;
    const maxPanY = (rect.height * (targetZoom - 1)) / 2;
    const px = Math.max(-maxPanX, Math.min(maxPanX, -cx * rect.width * 0.72 * targetZoom));
    const py = Math.max(-maxPanY, Math.min(maxPanY, -cy * rect.height * 0.72 * targetZoom));
    setZoom(targetZoom);
    setPan({ x: Math.round(px), y: Math.round(py) });
  };

  const stepAnnotation = (delta: number) => {
    if (!active?.annotations?.length) return;
    const idx = active.annotations.findIndex((a) => a.id === activeAnnId);
    const nextIdx = (idx + delta + active.annotations.length) % active.annotations.length;
    focusAnnotation(active.annotations[nextIdx], true);
  };

  const copyShareUrl = () => {
    if (!active) return;
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      url.searchParams.set('artifact', active.id);
      if (activeAnnId) url.searchParams.set('note', activeAnnId);
      else url.searchParams.delete('note');
      url.searchParams.delete('person');
      navigator.clipboard?.writeText(url.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const activeAnnIndex = active?.annotations?.findIndex((a) => a.id === activeAnnId) ?? -1;
  const activeAnn = activeAnnIndex >= 0 && active?.annotations ? active.annotations[activeAnnIndex] : null;
  const isFaceOnly = Boolean(active?.annotations?.length && active.annotations.every((a) => a.kind === 'face'));

  return (
    <div className="view-fade">
      <div className="gallery-toolbar">
        <div className="filter-bar" style={{ marginBottom: 0 }}>
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              {c === 'All' ? ui.gallery.all : ui.gallery.categories[c]}
            </button>
          ))}
        </div>
        <div className="gallery-search-wrap">
          <Search size={14} className="gallery-search-ico" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.gallery.searchPlaceholder}
            className="gallery-search-input"
          />
          {query && (
            <button className="gallery-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="card" style={{ padding: 32, textAlign: 'center', color: 'var(--ink-muted)' }}>
          {ui.gallery.noMatches}
        </div>
      ) : (
        <div className="gallery-grid">
          {items.map((art) => (
            <button key={art.id} className="artifact-card" onClick={() => onSelectArtifact(art.id)}>
              <div className="artifact-img-wrap">
                <img src={art.image} alt={art.title} loading="lazy" />
                <span className="artifact-year-tag">{art.yearDisplay}</span>
                {art.annotations && art.annotations.length > 0 && (
                  <span className="artifact-marked-tag">
                    <Sparkles size={10} /> {ui.gallery.markedFindings(art.annotations.length)}
                  </span>
                )}
              </div>
              <div className="artifact-body">
                <div className="artifact-cat">{ui.gallery.categories[art.category]}</div>
                <h3 className="artifact-title">{art.title}</h3>
                <p className="artifact-desc">{art.description}</p>
                <div className="artifact-foot">
                  <span>{art.location}</span>
                  <EvidenceBadge level={art.evidence} compact />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {active && (
        <div className="modal-backdrop" onClick={() => onSelectArtifact(null)}>
          <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
            <div
              ref={stageRef}
              className="lightbox-stage"
              dir="ltr"
              onWheel={(e) => {
                e.preventDefault();
                setZoom((z) => Math.min(4, Math.max(1, Number((z - e.deltaY * 0.002).toFixed(2)))));
              }}
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('.ann-box, .lightbox-controls, .ann-floating-banner')) return;
                if (zoom <= 1) return;
                dragRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragRef.current) return;
                setPan({
                  x: dragRef.current.px + (e.clientX - dragRef.current.x),
                  y: dragRef.current.py + (e.clientY - dragRef.current.y),
                });
              }}
              onPointerUp={() => (dragRef.current = null)}
              onPointerLeave={() => (dragRef.current = null)}
            >
              {/* Floating in-place callout banner for the active highlight */}
              {showHighlights && activeAnn && (
                <div className="ann-floating-banner" dir={lang === 'he' ? 'rtl' : 'ltr'}>
                  <div className="ann-floating-head">
                    <span className={`ann-num-dot ${activeAnn.kind === 'face' ? 'face' : activeAnn.status || 'verified'}`}>
                      {activeAnnIndex + 1}
                    </span>
                    <strong className="ann-floating-title">{activeAnn.label}</strong>
                    {activeAnn.personId && PEOPLE_MAP[activeAnn.personId] && (
                      <button
                        className="ann-floating-link"
                        onClick={() => {
                          onSelectArtifact(null);
                          onSelectPerson(activeAnn.personId!);
                        }}
                      >
                        <User size={11} /> {ui.gallery.viewProfile}
                      </button>
                    )}
                  </div>
                  {activeAnn.originalText && (
                    <div className="ann-floating-orig" dir="auto">{activeAnn.originalText}</div>
                  )}
                  <div className="ann-floating-detail">{activeAnn.detail}</div>
                </div>
              )}

              {/* Image + locked highlight box canvas */}
              <div
                className="lightbox-canvas"
                style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
              >
                <img src={active.image} alt={active.title} draggable={false} />
                {showHighlights && active.annotations && active.annotations.length > 0 && (
                  <div className="ann-layer">
                    {active.annotations.map((ann, idx) => {
                      const isSel = ann.id === activeAnnId;
                      const variant = ann.kind === 'face' ? 'face' : ann.status === 'candidate' ? 'candidate' : 'verified';
                      return (
                        <button
                          key={ann.id}
                          type="button"
                          className={`ann-box ${variant} ${isSel ? 'active' : ''}`}
                          style={{
                            left: `${ann.x}%`,
                            top: `${ann.y}%`,
                            width: `${ann.w}%`,
                            height: `${ann.h}%`,
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            focusAnnotation(ann, false);
                          }}
                          title={ann.label}
                          aria-label={`${idx + 1}. ${ann.label}`}
                        >
                          <span className="ann-box-badge">{idx + 1}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="lightbox-controls">
                {active.annotations && active.annotations.length > 0 && (
                  <>
                    <button
                      className={`ctrl-pill ${showHighlights ? 'active' : ''}`}
                      onClick={() => setShowHighlights((s) => !s)}
                      title={showHighlights ? ui.gallery.highlightsOn : ui.gallery.highlightsOff}
                    >
                      {showHighlights ? <Eye size={13} /> : <EyeOff size={13} />}
                      <span>{showHighlights ? ui.gallery.highlightsOn : ui.gallery.highlightsOff}</span>
                    </button>
                    <span className="ctrl-sep" />
                    <button onClick={() => stepAnnotation(-1)} aria-label="Previous finding">
                      <ChevronLeft size={14} />
                    </button>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, padding: '0 4px' }}>
                      {activeAnnIndex >= 0 ? activeAnnIndex + 1 : 1}/{active.annotations.length}
                    </span>
                    <button onClick={() => stepAnnotation(1)} aria-label="Next finding">
                      <ChevronRight size={14} />
                    </button>
                    <span className="ctrl-sep" />
                  </>
                )}
                <button onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(2))))} aria-label="Zoom out">
                  <Minus size={14} />
                </button>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, padding: '0 6px' }}>
                  {Math.round(zoom * 100)}%
                </span>
                <button onClick={() => setZoom((z) => Math.min(4, Number((z + 0.5).toFixed(2))))} aria-label="Zoom in">
                  <Plus size={14} />
                </button>
                <button
                  onClick={() => {
                    setZoom(1);
                    setPan({ x: 0, y: 0 });
                  }}
                  aria-label="Reset zoom"
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            <div className="lightbox-info">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                <div>
                  <div className="artifact-cat">
                    {ui.gallery.categories[active.category]} · {active.yearDisplay}
                  </div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 24, lineHeight: 1.18, margin: '4px 0 8px' }}>
                    {active.title}
                  </h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                    <EvidenceBadge level={active.evidence} />
                    <button className="share-mini-btn" onClick={copyShareUrl}>
                      {copied ? <Check size={12} /> : <Link2 size={12} />}
                      {copied ? ui.gallery.copiedLink : ui.gallery.shareLink}
                    </button>
                  </div>
                </div>
                <button className="icon-btn" onClick={() => onSelectArtifact(null)} aria-label="Close lightbox">
                  <X size={16} />
                </button>
              </div>

              {/* Interactive synchronized findings / face-tags list */}
              {active.annotations && active.annotations.length > 0 && (
                <div className="ann-panel">
                  <div className="drawer-section-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Sparkles size={13} />
                    {isFaceOnly ? ui.gallery.facesHeading : ui.gallery.findingsHeading} ({active.annotations.length})
                  </div>
                  <div className="ann-list">
                    {active.annotations.map((ann, idx) => {
                      const isSel = ann.id === activeAnnId;
                      const variant = ann.kind === 'face' ? 'face' : ann.status === 'candidate' ? 'candidate' : 'verified';
                      return (
                        <div
                          key={ann.id}
                          className={`ann-card ${variant} ${isSel ? 'active' : ''}`}
                          onClick={() => focusAnnotation(ann, true)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              focusAnnotation(ann, true);
                            }
                          }}
                        >
                          <div className="ann-card-top">
                            <span className={`ann-num-dot ${variant}`}>{idx + 1}</span>
                            <span className="ann-card-label">{ann.label}</span>
                            {ann.kind !== 'face' && (
                              <span className={`ann-status-pill ${ann.status === 'candidate' ? 'candidate' : 'verified'}`}>
                                {ann.status === 'candidate' ? ui.gallery.candidateTag : ui.gallery.verifiedTag}
                              </span>
                            )}
                          </div>
                          {ann.originalText && (
                            <div className="ann-card-orig" dir="auto">{ann.originalText}</div>
                          )}
                          <div className="ann-card-detail">{ann.detail}</div>
                          {ann.personId && PEOPLE_MAP[ann.personId] && (
                            <button
                              type="button"
                              className="ann-card-profile-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectArtifact(null);
                                onSelectPerson(ann.personId!);
                              }}
                            >
                              <User size={11} /> {displayPersonName(PEOPLE_MAP[ann.personId])} · {ui.gallery.viewProfile}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <p style={{ fontSize: 13.5, color: 'var(--ink-secondary)', margin: 0 }}>{active.description}</p>

              {active.caveat && <div className="flag-box">{active.caveat}</div>}

              {active.transcription && (
                <div className="transcription-box">
                  <div className="intro-eyebrow" style={{ marginBottom: 4 }}>
                    {ui.gallery.originalTranscription}
                  </div>
                  <pre className="transcription-pre" dir="auto">{active.transcription}</pre>
                  {active.translation && (
                    <>
                      <div className="intro-eyebrow" style={{ margin: '10px 0 4px' }}>{ui.gallery.translationHeading}</div>
                      <pre className="transcription-pre" style={{ fontFamily: 'var(--font-serif)', fontSize: 14, fontStyle: 'italic' }}>
                        {active.translation}
                      </pre>
                    </>
                  )}
                </div>
              )}

              <div>
                <div className="drawer-section-title">{ui.gallery.citationHeading}</div>
                <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)', marginBottom: 6 }}>
                  {active.citation}
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{active.provenance}</div>
                {active.sourceUrl && (
                  <a
                    href={active.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline"
                    style={{ marginTop: 10 }}
                  >
                    {ui.gallery.viewRecord} <ExternalLink size={12} />
                  </a>
                )}
              </div>

              {active.linkedPersonIds.length > 0 && (
                <div>
                  <div className="drawer-section-title">{ui.gallery.linkedPeople}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {active.linkedPersonIds.map((pid) => {
                      const p = PEOPLE_MAP[pid];
                      if (!p) return null;
                      return (
                        <button
                          key={pid}
                          className="chip"
                          onClick={() => {
                            onSelectArtifact(null);
                            onSelectPerson(pid);
                          }}
                        >
                          {displayPersonName(p)}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
