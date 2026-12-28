import React, { useEffect, useRef, useState } from 'react';
import { ExternalLink, Minus, Plus, RotateCcw, X } from 'lucide-react';
import { ARTIFACTS } from '../data/artifactsData';
import { PEOPLE_MAP } from '../data/familyData';
import { useLang } from '../i18n/LanguageContext';
import { Artifact } from '../types';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  selectedArtifactId: string | null;
  onSelectArtifact: (id: string | null) => void;
  onSelectPerson: (id: string) => void;
}

const CATEGORIES: Array<Artifact['category'] | 'All'> = [
  'All',
  'Family Photograph',
  'Studio Stamp',
  'Archival Document',
  'Synagogue & Town',
  'Landscape',
];

export const ArtifactsGallery: React.FC<Props> = ({
  selectedArtifactId,
  onSelectArtifact,
  onSelectPerson,
}) => {
  const { ui, localizeArtifact, displayPersonName } = useLang();
  const [cat, setCat] = useState<Artifact['category'] | 'All'>('All');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const rawActive = selectedArtifactId ? ARTIFACTS.find((a) => a.id === selectedArtifactId) || null : null;
  const active = rawActive ? localizeArtifact(rawActive) : null;

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [selectedArtifactId]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectArtifact(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, onSelectArtifact]);

  const items = (cat === 'All' ? ARTIFACTS : ARTIFACTS.filter((a) => a.category === cat)).map(localizeArtifact);

  return (
    <div className="view-fade">
      <div className="filter-bar">
        {CATEGORIES.map((c) => (
          <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
            {c === 'All' ? ui.gallery.all : ui.gallery.categories[c]}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {items.map((art) => (
          <button key={art.id} className="artifact-card" onClick={() => onSelectArtifact(art.id)}>
            <div className="artifact-img-wrap">
              <img src={art.image} alt={art.title} loading="lazy" />
              <span className="artifact-year-tag">{art.yearDisplay}</span>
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

      {active && (
        <div className="modal-backdrop" onClick={() => onSelectArtifact(null)}>
          <div className="lightbox-shell" onClick={(e) => e.stopPropagation()}>
            <div
              className="lightbox-stage"
              dir="ltr"
              onWheel={(e) => {
                e.preventDefault();
                setZoom((z) => Math.min(4, Math.max(1, Number((z - e.deltaY * 0.002).toFixed(2)))));
              }}
              onPointerDown={(e) => {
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
              <img
                src={active.image}
                alt={active.title}
                style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
              />
              <div className="lightbox-controls">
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <div>
                  <div className="artifact-cat">{ui.gallery.categories[active.category]} · {active.yearDisplay}</div>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 26, lineHeight: 1.15, margin: '4px 0 8px' }}>
                    {active.title}
                  </h2>
                  <EvidenceBadge level={active.evidence} />
                </div>
                <button className="icon-btn" onClick={() => onSelectArtifact(null)} aria-label="Close lightbox">
                  <X size={16} />
                </button>
              </div>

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
