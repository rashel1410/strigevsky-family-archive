import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { PEOPLE_MAP } from '../data/familyData';
import { MYSTERIES } from '../data/mysteriesData';
import { useLang } from '../i18n/LanguageContext';

interface Props {
  onSelectPerson: (id: string) => void;
}

const STORAGE_KEY = 'strigevsky_resolved_mysteries_v1';

export const MysteriesView: React.FC<Props> = ({ onSelectPerson }) => {
  const { ui, localizeMystery, displayPersonName, branchLabel } = useLang();
  const [resolved, setResolved] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'solved' | 'high' | 'medium' | 'lead'>('all');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resolved));
    } catch {
      // ignore storage quota errors
    }
  }, [resolved]);

  const toggle = (id: string) => {
    setResolved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const items = MYSTERIES.filter((m) => priorityFilter === 'all' || m.priority === priorityFilter).map(localizeMystery);
  const solvedCount = MYSTERIES.filter((m) => m.priority === 'solved' || resolved.includes(m.id)).length;

  return (
    <div className="view-fade">
      <div className="toolbar" style={{ marginBottom: 16 }}>
        <div className="segmented">
          {(['all', 'solved', 'high', 'medium', 'lead'] as const).map((p) => (
            <button key={p} className={`seg-btn ${priorityFilter === p ? 'active' : ''}`} onClick={() => setPriorityFilter(p)}>
              {p === 'all'
                ? ui.mysteries.all(MYSTERIES.length)
                : p === 'solved'
                  ? ui.mysteries.solved
                  : p === 'high'
                    ? ui.mysteries.high
                    : p === 'medium'
                      ? ui.mysteries.medium
                      : ui.mysteries.lead}
            </button>
          ))}
        </div>
        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
          {ui.mysteries.resolvedLocally} <strong style={{ color: 'var(--verified-fg)' }}>{solvedCount}</strong> / {MYSTERIES.length}
        </div>
      </div>

      <div className="mysteries-grid">
        {items.map((m) => {
          const isSolved = m.priority === 'solved';
          const isDone = isSolved || resolved.includes(m.id);
          return (
            <article key={m.id} className={`mystery-card ${isSolved ? 'solved-verified' : isDone ? 'resolved' : ''}`}>
              <div className="mystery-head">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span
                      className={`badge ${
                        isSolved
                          ? 'badge-primary'
                          : m.priority === 'high'
                            ? 'badge-hypothesis'
                            : m.priority === 'medium'
                              ? 'badge-family'
                              : 'badge-secondary'
                      }`}
                    >
                      {isSolved && <CheckCircle2 size={12} strokeWidth={2.4} />}
                      {ui.mysteries.priorityBadge[m.priority]}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-muted)' }}>
                      {branchLabel(m.branch)}
                    </span>
                  </div>
                  <h3 className="mystery-title">{m.title}</h3>
                </div>
                <button
                  className="icon-btn"
                  onClick={() => toggle(m.id)}
                  title={isDone ? ui.mysteries.markOpen : ui.mysteries.markResolved}
                  aria-label={isDone ? ui.mysteries.markOpen : ui.mysteries.markResolved}
                >
                  {isDone ? <CheckCircle2 size={18} color="var(--verified-fg)" /> : <Circle size={18} />}
                </button>
              </div>

              <p style={{ margin: 0, fontSize: 13.2, color: 'var(--ink-secondary)' }}>{m.summary}</p>

              <div style={{ fontSize: 12.5, background: 'var(--bg-subtle)', padding: '9px 12px', borderRadius: 8 }}>
                <strong style={{ color: 'var(--ink)' }}>{ui.mysteries.whyItMatters}</strong>{' '}
                <span style={{ color: 'var(--ink-secondary)' }}>{m.whyItMatters}</span>
              </div>

              <div>
                <div className="drawer-section-title">{ui.mysteries.nextSteps}</div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  {m.nextSteps.map((s, idx) => (
                    <li key={idx} style={{ marginBottom: 4 }}>{s}</li>
                  ))}
                </ul>
              </div>

              {m.elderQuestions && m.elderQuestions.length > 0 && (
                <div className="elder-questions-box">
                  <div className="drawer-section-title" style={{ color: 'var(--brass)', marginBottom: 4 }}>
                    {ui.mysteries.elderQuestions}
                  </div>
                  <ul style={{ margin: 0, paddingLeft: 17, fontSize: 12.3, color: 'var(--ink-secondary)' }}>
                    {m.elderQuestions.map((q, idx) => (
                      <li key={idx} style={{ marginBottom: 3 }}>{q}</li>
                    ))}
                  </ul>
                </div>
              )}

              {m.searchPortals && m.searchPortals.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {m.searchPortals.map((sp) => (
                    <a key={sp.url} href={sp.url} target="_blank" rel="noreferrer" className="portal-chip">
                      <span>{sp.label}</span>
                      <ExternalLink size={10} />
                    </a>
                  ))}
                </div>
              )}

              {m.archiveLinks.length > 0 && (
                <div className="archive-link-row">
                  <div className="drawer-section-title" style={{ marginBottom: 2 }}>{ui.mysteries.directArchives}</div>
                  {m.archiveLinks.map((lk) => (
                    <a key={lk.url} href={lk.url} target="_blank" rel="noreferrer" className="archive-link-pill">
                      <div>
                        <div style={{ fontWeight: 500 }}>{lk.label}</div>
                        <div style={{ fontSize: 11, color: 'var(--ink-muted)' }}>{lk.note}</div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                        <span className="archive-call">{lk.callNumber}</span>
                        <ExternalLink size={12} />
                      </div>
                    </a>
                  ))}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 'auto', paddingTop: 6 }}>
                {m.linkedPersonIds.map((pid) => {
                  const p = PEOPLE_MAP[pid];
                  if (!p) return null;
                  return (
                    <button key={pid} className="chip" style={{ padding: '2px 9px', fontSize: 11 }} onClick={() => onSelectPerson(pid)}>
                      {displayPersonName(p)}
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
