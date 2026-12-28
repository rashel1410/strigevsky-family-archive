import React, { useState } from 'react';
import { ExternalLink, Image as ImageIcon } from 'lucide-react';
import { PEOPLE_MAP } from '../data/familyData';
import { TIMELINE_EVENTS } from '../data/timelineData';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  onSelectPerson: (id: string) => void;
  onSelectArtifact: (id: string) => void;
}

export const TimelineView: React.FC<Props> = ({ onSelectPerson, onSelectArtifact }) => {
  const [filter, setFilter] = useState<'all' | 'family' | 'history'>('all');

  const events = TIMELINE_EVENTS.filter((e) => filter === 'all' || e.track === filter);

  return (
    <div className="view-fade">
      <div className="toolbar" style={{ marginBottom: 18 }}>
        <div className="segmented">
          <button className={`seg-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            Interleaved ({TIMELINE_EVENTS.length})
          </button>
          <button className={`seg-btn ${filter === 'family' ? 'active' : ''}`} onClick={() => setFilter('family')}>
            Family Events
          </button>
          <button className={`seg-btn ${filter === 'history' ? 'active' : ''}`} onClick={() => setFilter('history')}>
            Regional History
          </button>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 11.5, color: 'var(--ink-muted)' }}>
          <span className="legend-item"><span className="legend-swatch" style={{ background: 'var(--sage)' }} /> Family Milestone</span>
          <span className="legend-item"><span className="legend-swatch" style={{ background: 'var(--slate)' }} /> Historical Context</span>
        </div>
      </div>

      <div className="timeline-wrap">
        {events.map((ev) => (
          <div key={ev.id} className="tl-item">
            <div className="tl-year">{ev.yearDisplay}</div>
            <div className={`tl-dot ${ev.track}`} />
            <div className="tl-card">
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                <span className="intro-eyebrow" style={{ margin: 0, color: ev.track === 'family' ? 'var(--sage)' : 'var(--slate)' }}>
                  {ev.track === 'family' ? 'Family Record' : 'Historical Context'} · {ev.location}
                </span>
                {ev.evidence && <EvidenceBadge level={ev.evidence} compact />}
              </div>
              <h3 className="tl-title">{ev.title}</h3>
              <p style={{ margin: '0 0 10px', fontSize: 13, color: 'var(--ink-secondary)' }}>{ev.summary}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, alignItems: 'center' }}>
                {ev.linkedPersonIds?.map((pid) => {
                  const p = PEOPLE_MAP[pid];
                  if (!p) return null;
                  return (
                    <button key={pid} className="chip" style={{ padding: '2px 9px', fontSize: 11.5 }} onClick={() => onSelectPerson(pid)}>
                      {p.name}
                    </button>
                  );
                })}
                {ev.linkedArtifactId && (
                  <button
                    className="btn-outline"
                    style={{ padding: '3px 10px', fontSize: 11.5 }}
                    onClick={() => onSelectArtifact(ev.linkedArtifactId!)}
                  >
                    <ImageIcon size={12} /> Open Artifact
                  </button>
                )}
                {ev.sourceUrl && (
                  <a href={ev.sourceUrl} target="_blank" rel="noreferrer" style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    Archival Source <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
