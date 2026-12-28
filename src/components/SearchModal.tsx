import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Compass, HelpCircle, Image as ImageIcon, Search, User } from 'lucide-react';
import { ARTIFACTS } from '../data/artifactsData';
import { PLACES } from '../data/atlasData';
import { PEOPLE } from '../data/familyData';
import { MYSTERIES } from '../data/mysteriesData';
import { useLang } from '../i18n/LanguageContext';

interface ResultItem {
  id: string;
  group: 'People' | 'Artifacts' | 'Places' | 'Mysteries';
  title: string;
  subtitle: string;
  action: () => void;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSelectPerson: (id: string) => void;
  onSelectArtifact: (id: string) => void;
  onNavigateTab: (tab: 'tree' | 'gallery' | 'map' | 'timeline' | 'mysteries') => void;
}

export const SearchModal: React.FC<Props> = ({
  open,
  onClose,
  onSelectPerson,
  onSelectArtifact,
  onNavigateTab,
}) => {
  const { ui, localizePerson, localizeArtifact, localizePlace, localizeMystery, branchLabel } = useLang();
  const [query, setQuery] = useState('');
  const [idx, setIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo<ResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    const out: ResultItem[] = [];

    for (const rawP of PEOPLE) {
      const p = localizePerson(rawP);
      const hay = [
        rawP.name,
        p.name,
        rawP.maidenName,
        rawP.cyrillicName,
        rawP.hebrewName,
        rawP.branch,
        branchLabel(rawP.branch),
        p.occupation,
        rawP.id,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!q || hay.includes(q)) {
        out.push({
          id: `p-${p.id}`,
          group: 'People',
          title: p.name,
          subtitle: `${branchLabel(p.branch)}${p.occupation ? ` · ${p.occupation}` : ''}${p.birthYear ? ` · ${ui.fanView.bornShort} ${p.birthYear}` : ''}`,
          action: () => {
            onSelectPerson(p.id);
            onClose();
          },
        });
      }
      if (out.length >= 14 && q) break;
    }

    for (const rawA of ARTIFACTS) {
      const a = localizeArtifact(rawA);
      if (!q || `${rawA.title} ${a.title} ${rawA.location} ${a.location} ${a.transcription || ''}`.toLowerCase().includes(q)) {
        out.push({
          id: `a-${a.id}`,
          group: 'Artifacts',
          title: a.title,
          subtitle: `${ui.gallery.categories[a.category]} · ${a.yearDisplay}`,
          action: () => {
            onNavigateTab('gallery');
            onSelectArtifact(a.id);
            onClose();
          },
        });
      }
    }

    for (const rawPl of PLACES) {
      const pl = localizePlace(rawPl);
      if (!q || `${rawPl.name} ${pl.name} ${pl.nativeNames} ${pl.summary}`.toLowerCase().includes(q)) {
        out.push({
          id: `pl-${pl.id}`,
          group: 'Places',
          title: pl.name,
          subtitle: pl.role,
          action: () => {
            onNavigateTab('map');
            onClose();
          },
        });
      }
    }

    for (const rawM of MYSTERIES) {
      const m = localizeMystery(rawM);
      if (!q || `${rawM.title} ${m.title} ${m.branch} ${branchLabel(m.branch)} ${m.summary}`.toLowerCase().includes(q)) {
        out.push({
          id: `m-${m.id}`,
          group: 'Mysteries',
          title: m.title,
          subtitle: `${branchLabel(m.branch)} · ${ui.mysteries.priorityBadge[m.priority]}`,
          action: () => {
            onNavigateTab('mysteries');
            onClose();
          },
        });
      }
    }

    return q ? out.slice(0, 20) : out.slice(0, 12);
  }, [query, onSelectPerson, onSelectArtifact, onNavigateTab, onClose, ui, localizePerson, localizeArtifact, localizePlace, localizeMystery, branchLabel]);

  useEffect(() => {
    setIdx(0);
  }, [query]);

  if (!open) return null;

  const iconFor = (g: ResultItem['group']) =>
    g === 'People' ? <User size={14} /> : g === 'Artifacts' ? <ImageIcon size={14} /> : g === 'Places' ? <Compass size={14} /> : <HelpCircle size={14} />;

  return (
    <div className="cmd-backdrop" onClick={onClose}>
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={ui.searchBtn}>
        <div className="cmd-input-row">
          <Search size={17} color="var(--ink-muted)" />
          <input
            ref={inputRef}
            className="cmd-input"
            placeholder={ui.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose();
              else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setIdx((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && results[idx]) {
                results[idx].action();
              }
            }}
          />
          <span className="kbd">ESC</span>
        </div>

        <div className="cmd-list">
          {results.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center', color: 'var(--ink-muted)', fontSize: 13 }}>
              {ui.noSearchResults(query)}
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={r.id}
                className={`cmd-item ${i === idx ? 'selected' : ''}`}
                onMouseEnter={() => setIdx(i)}
                onClick={r.action}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span style={{ color: 'var(--brass)', flexShrink: 0 }}>{iconFor(r.group)}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 500, fontSize: 13.5, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {r.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{r.subtitle}</div>
                  </div>
                </div>
                <span className="rel-role">{ui.searchGroups[r.group]}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
