import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import { ALL_BRANCHES, PEOPLE } from '../data/familyData';
import { SURNAME_PROFILES } from '../data/surnamesData';
import { useLang } from '../i18n/LanguageContext';
import { BranchKey, EvidenceLevel } from '../types';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  onSelectPerson: (id: string) => void;
}

const SURNAME_SEARCH_INDEX: Record<string, string> = Object.fromEntries(
  SURNAME_PROFILES.map((sp) => [
    sp.branch,
    [
      sp.branch,
      ...sp.cyrillic,
      ...sp.hebrew,
      ...(sp.yiddish || []),
      ...(sp.polish || []),
      ...sp.latinVariants,
      sp.attestedLocations,
    ]
      .join(' ')
      .toLowerCase(),
  ])
);

export const ListDirectory: React.FC<Props> = ({ onSelectPerson }) => {
  const { ui, localizePerson, localizeSurname, branchLabel } = useLang();
  const [query, setQuery] = useState('');
  const [branch, setBranch] = useState<BranchKey | 'ALL'>('ALL');
  const [evidence, setEvidence] = useState<EvidenceLevel | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<'gen' | 'name' | 'branch'>('gen');
  const [showMatrix, setShowMatrix] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PEOPLE.map((raw) => ({ raw, loc: localizePerson(raw) }))
      .filter(({ raw, loc }) => {
        if (branch !== 'ALL' && raw.branch !== branch) return false;
        if (evidence !== 'ALL' && raw.evidence !== evidence) return false;
        if (!q) return true;
        const hay = [
          raw.name,
          loc.name,
          raw.maidenName,
          raw.cyrillicName,
          raw.hebrewName,
          raw.branch,
          branchLabel(raw.branch),
          loc.occupation,
          loc.birthPlace,
          raw.id,
          SURNAME_SEARCH_INDEX[raw.branch] || '',
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.loc.name.localeCompare(b.loc.name);
        if (sortBy === 'branch') return branchLabel(a.raw.branch).localeCompare(branchLabel(b.raw.branch)) || a.loc.name.localeCompare(b.loc.name);
        return b.raw.generationFromRoot - a.raw.generationFromRoot || a.loc.name.localeCompare(b.loc.name);
      });
  }, [query, branch, evidence, sortBy, localizePerson, branchLabel]);

  const visibleProfiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SURNAME_PROFILES.map(localizeSurname).filter((sp) => {
      if (branch !== 'ALL' && sp.branch !== branch) return false;
      if (!q) return true;
      const hay = [
        SURNAME_SEARCH_INDEX[sp.branch] || '',
        branchLabel(sp.branch),
        sp.etymology,
        sp.category,
        sp.keyArchives.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, branch, localizeSurname, branchLabel]);

  return (
    <div className="view-fade">
      <div className="filter-bar">
        <div className="dir-input-wrap">
          <Search size={15} className="dir-input-icon" />
          <input
            className="dir-input"
            placeholder={ui.dirSearchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <label className="control-pill">
          {ui.directory.evidenceLabel}
          <select value={evidence} onChange={(e) => setEvidence(e.target.value as EvidenceLevel | 'ALL')}>
            <option value="ALL">{ui.directory.allLevels}</option>
            <option value="primary">{ui.evidenceFull.primary}</option>
            <option value="secondary">{ui.evidenceFull.secondary}</option>
            <option value="family">{ui.evidenceFull.family}</option>
          </select>
        </label>

        <label className="control-pill">
          {ui.directory.sortLabel}
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'gen' | 'name' | 'branch')}>
            <option value="gen">{ui.directory.sortGen}</option>
            <option value="name">{ui.directory.sortName}</option>
            <option value="branch">{ui.directory.sortBranch}</option>
          </select>
        </label>

        <span style={{ fontSize: 12, color: 'var(--ink-muted)', marginInlineStart: 'auto' }}>
          {ui.directory.showing(filtered.length, PEOPLE.length)}
        </span>
      </div>

      <div className="filter-bar" style={{ gap: 6 }}>
        <button className={`chip ${branch === 'ALL' ? 'active' : ''}`} onClick={() => setBranch('ALL')}>
          {ui.directory.allBranches}
        </button>
        {ALL_BRANCHES.map((b) => (
          <button key={b} className={`chip ${branch === b ? 'active' : ''}`} onClick={() => setBranch(b)}>
            {branchLabel(b)}
          </button>
        ))}
      </div>

      <section className="matrix-panel">
        <button
          className="matrix-toggle"
          onClick={() => setShowMatrix((v) => !v)}
          aria-expanded={showMatrix}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
            <BookOpen size={16} color="var(--brass)" />
            <span className="matrix-heading">{ui.directory.matrixTitle}</span>
            <span className="matrix-sub">{ui.directory.matrixSub(visibleProfiles.length)}</span>
          </div>
          {showMatrix ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>

        {showMatrix && (
          <div className="matrix-grid">
            {visibleProfiles.map((sp) => {
              const isSelected = branch === sp.branch;
              return (
                <article
                  key={sp.branch}
                  className={`surname-card ${isSelected ? 'active' : ''}`}
                  onClick={() => setBranch((prev) => (prev === sp.branch ? 'ALL' : sp.branch))}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === 'Enter' && setBranch((prev) => (prev === sp.branch ? 'ALL' : sp.branch))
                  }
                >
                  <div className="surname-card-head">
                    <div>
                      <h4 className="surname-card-title">{branchLabel(sp.branch)}</h4>
                      <span className="surname-cat">{sp.category} · {ui.sides[sp.side]}</span>
                    </div>
                    <span
                      className={`badge ${
                        sp.connectionStatus === 'Direct & Regional Records'
                          ? 'badge-primary'
                          : sp.connectionStatus === 'Regional Cluster Only'
                            ? 'badge-secondary'
                            : 'badge-family'
                      }`}
                    >
                      {sp.connectionStatus === 'Direct & Regional Records'
                        ? ui.directory.statusRecords
                        : sp.connectionStatus === 'Regional Cluster Only'
                          ? ui.directory.statusRegional
                          : ui.directory.statusFamily}
                    </span>
                  </div>

                  <div className="variant-rows">
                    <div className="variant-row">
                      <span className="var-lbl">RU / UK</span>
                      <span className="var-val">{sp.cyrillic.join(' · ')}</span>
                    </div>
                    <div className="variant-row">
                      <span className="var-lbl">HE / YI</span>
                      <span className="var-val" dir="rtl">
                        {[...sp.hebrew, ...(sp.yiddish || [])].join(' · ')}
                      </span>
                    </div>
                    {sp.polish && (
                      <div className="variant-row">
                        <span className="var-lbl">PL / EN</span>
                        <span className="var-val">{[...sp.polish, ...sp.latinVariants.filter((v) => !sp.polish?.includes(v))].slice(0, 5).join(' · ')}</span>
                      </div>
                    )}
                  </div>

                  <p className="surname-etym">
                    {sp.etymology}
                    {sp.etymologySource && <span className="surname-src"> — {sp.etymologySource}</span>}
                  </p>

                  <div className="surname-archives">
                    {sp.keyArchives.map((a) => (
                      <span key={a} className="archive-call-chip">{a}</span>
                    ))}
                  </div>

                  <div className="surname-links" onClick={(e) => e.stopPropagation()}>
                    {sp.searchLinks.map((lk) => (
                      <a key={lk.url} href={lk.url} target="_blank" rel="noreferrer" className="portal-chip">
                        <span>{lk.label}</span>
                        <ExternalLink size={9} />
                      </a>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <div className="table-card">
        <table className="dir-table">
          <thead>
            <tr>
              <th>{ui.directory.colPerson}</th>
              <th>{ui.directory.colBranch}</th>
              <th>{ui.directory.colSide}</th>
              <th>{ui.directory.colDates}</th>
              <th>{ui.directory.colRole}</th>
              <th>{ui.directory.colEvidence}</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(({ raw, loc: p }) => (
              <tr key={p.id} onClick={() => onSelectPerson(p.id)}>
                <td>
                  <div className="dir-name">{p.name}</div>
                  {(raw.name !== p.name || p.cyrillicName || p.hebrewName) && (
                    <div className="dir-sub">
                      {Array.from(new Set([raw.name, p.cyrillicName, p.hebrewName].filter((x) => x && x !== p.name))).join(' · ')}
                    </div>
                  )}
                </td>
                <td>
                  <span style={{ fontWeight: 500 }}>{branchLabel(p.branch)}</span>
                </td>
                <td style={{ color: 'var(--ink-secondary)' }}>{ui.sides[p.side]}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-secondary)' }}>
                  {p.birthDisplay || p.deathDisplay
                    ? `${p.birthDisplay || '?'} — ${p.deathDisplay || (p.deceased ? '?' : '')}`
                    : p.deceased
                      ? ui.drawer.deceased
                      : '—'}
                </td>
                <td style={{ maxWidth: 260, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  {p.occupation ? (
                    <strong style={{ color: 'var(--brass)' }}>{p.occupation}</strong>
                  ) : p.dataFlag ? (
                    <span style={{ color: 'var(--crimson)' }}>{ui.directory.dataFlagNoted}</span>
                  ) : p.artifactIds?.length ? (
                    <span>{ui.directory.artifactsLinked(p.artifactIds.length)}</span>
                  ) : (
                    '—'
                  )}
                </td>
                <td>
                  <EvidenceBadge level={p.evidence} compact />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
