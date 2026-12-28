import React, { useState } from 'react';
import { ExternalLink, Image as ImageIcon } from 'lucide-react';
import { PEOPLE_MAP } from '../data/familyData';
import { TIMELINE_EVENTS } from '../data/timelineData';
import { useLang } from '../i18n/LanguageContext';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  onSelectPerson: (id: string) => void;
  onSelectArtifact: (id: string) => void;
}

export const TimelineView: React.FC<Props> = ({ onSelectPerson, onSelectArtifact }) => {
  const { ui, localizeTimeline, displayPersonName } = useLang();
  const [filter, setFilter] = useState<'all' | 'family' | 'history'>('all');

  const events = TIMELINE_EVENTS.filter((e) => filter === 'all' || e.track === filter).map(localizeTimeline);

  return (
    <div className="view-fade">
      <div className="toolbar" style={{ marginBottom: 18 }}>
        <div className="segmented">
          <button className={`seg-btn ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>
            {ui.timeline.interleaved(TIMELINE_EVENTS.length)}
          </button>
          <button className={`seg-btn ${filter === 'family' ? 'active' : ''}`} onClick={() => setFilter('family')}>
            {ui.timeline.familyEvents}
          </button>
          <button className={`seg-btn ${filter === 'history' ? 'active' : ''}`} onClick={() => setFilter('history')}>
            {ui.timeline.regionalHistory}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 11.5, color: 'var(--ink-muted)' }}>
          <span className="legend-item">
            <span className="legend-swatch" style={{ background: 'var(--sage)' }} /> {ui.timeline.familyMilestone}
          </span>
          <span className="legend-item">
            <span className="legend-swatch" style={{ background: 'var(--slate)' }} /> {ui.timeline.historicalContext}
          </span>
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
                  {ev.track === 'family' ? ui.timeline.familyRecord : ui.timeline.historicalContext} · {ev.location}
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
                      {displayPersonName(p)}
                    </button>
                  );
                })}
                {ev.linkedArtifactId && (
                  <button
                    className="btn-outline"
                    style={{ padding: '3px 10px', fontSize: 11.5 }}
                    onClick={() => onSelectArtifact(ev.linkedArtifactId!)}
                  >
                    <ImageIcon size={12} /> {ui.timeline.openArtifact}
                  </button>
                )}
                {ev.sourceUrl && (
                  <a href={ev.sourceUrl} target="_blank" rel="noreferrer" style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {ui.timeline.archivalSource} <ExternalLink size={11} />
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
