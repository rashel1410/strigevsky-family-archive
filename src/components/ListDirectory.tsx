import React, { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import { ALL_BRANCHES, PEOPLE } from '../data/familyData';
import { SURNAME_PROFILES } from '../data/surnamesData';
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
  const [query, setQuery] = useState('');
  const [branch, setBranch] = useState<BranchKey | 'ALL'>('ALL');
  const [evidence, setEvidence] = useState<EvidenceLevel | 'ALL'>('ALL');
  const [sortBy, setSortBy] = useState<'gen' | 'name' | 'branch'>('gen');
  const [showMatrix, setShowMatrix] = useState(true);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PEOPLE.filter((p) => {
      if (branch !== 'ALL' && p.branch !== branch) return false;
      if (evidence !== 'ALL' && p.evidence !== evidence) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.maidenName,
        p.cyrillicName,
        p.hebrewName,
        p.branch,
        p.occupation,
        p.birthPlace,
        p.id,
        SURNAME_SEARCH_INDEX[p.branch] || '',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'branch') return a.branch.localeCompare(b.branch) || a.name.localeCompare(b.name);
      return b.generationFromRoot - a.generationFromRoot || a.name.localeCompare(b.name);
    });
  }, [query, branch, evidence, sortBy]);

  const visibleProfiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SURNAME_PROFILES.filter((sp) => {
      if (branch !== 'ALL' && sp.branch !== branch) return false;
      if (!q) return true;
      const hay = [
        SURNAME_SEARCH_INDEX[sp.branch] || '',
        sp.etymology,
        sp.category,
        sp.keyArchives.join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, branch]);

  return (
    <div className="view-fade">
      <div className="filter-bar">
        <div className="dir-input-wrap">
          <Search size={15} className="dir-input-icon" />
          <input
            className="dir-input"
            placeholder="Search English, Cyrillic, Hebrew (טסלר), Polish…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <label className="control-pill">
          Evidence:
          <select value={evidence} onChange={(e) => setEvidence(e.target.value as EvidenceLevel | 'ALL')}>
            <option value="ALL">All levels</option>
            <option value="primary">Primary Record</option>
            <option value="secondary">Secondary / Geni</option>
            <option value="family">Family Memory</option>
          </select>
        </label>

        <label className="control-pill">
          Sort:
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'gen' | 'name' | 'branch')}>
            <option value="gen">Generation (Oldest → Youngest)</option>
            <option value="name">Alphabetical</option>
            <option value="branch">Surname Branch</option>
          </select>
        </label>

        <span style={{ fontSize: 12, color: 'var(--ink-muted)', marginLeft: 'auto' }}>
          Showing <strong style={{ color: 'var(--ink)' }}>{filtered.length}</strong> of {PEOPLE.length} people
        </span>
      </div>

      <div className="filter-bar" style={{ gap: 6 }}>
        <button className={`chip ${branch === 'ALL' ? 'active' : ''}`} onClick={() => setBranch('ALL')}>
          All Branches
        </button>
        {ALL_BRANCHES.map((b) => (
          <button key={b} className={`chip ${branch === b ? 'active' : ''}`} onClick={() => setBranch(b)}>
            {b}
          </button>
        ))}
      </div>

      <section className="matrix-panel">
        <button
          className="matrix-toggle"
          onClick={() => setShowMatrix((v) => !v)}
          aria-expanded={showMatrix}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <BookOpen size={16} color="var(--brass)" />
            <span className="matrix-heading">Surname Spelling &amp; Etymology Matrix</span>
            <span className="matrix-sub">Hebrew · Yiddish · Cyrillic · Polish · Latin ({visibleProfiles.length} branches)</span>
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
                      <h4 className="surname-card-title">{sp.branch}</h4>
                      <span className="surname-cat">{sp.category} · {sp.side}</span>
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
                        ? 'Records'
                        : sp.connectionStatus === 'Regional Cluster Only'
                          ? 'Regional Lead'
                          : 'Family Only'}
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
                    {sp.etymologySource && (
                      <span className="surname-src"> — {sp.etymologySource}</span>
                    )}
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
              <th>Person</th>
              <th>Branch</th>
              <th>Side</th>
              <th>Dates</th>
              <th>Role / Notes</th>
              <th>Evidence</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} onClick={() => onSelectPerson(p.id)}>
                <td>
                  <div className="dir-name">{p.name}</div>
                  {(p.cyrillicName || p.hebrewName) && (
                    <div className="dir-sub">{[p.cyrillicName, p.hebrewName].filter(Boolean).join(' · ')}</div>
                  )}
                </td>
                <td>
                  <span style={{ fontWeight: 500 }}>{p.branch}</span>
                </td>
                <td style={{ textTransform: 'capitalize', color: 'var(--ink-secondary)' }}>{p.side}</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink-secondary)' }}>
                  {p.birthDisplay || p.deathDisplay
                    ? `${p.birthDisplay || '?'} — ${p.deathDisplay || (p.deceased ? '?' : '')}`
                    : p.deceased
                      ? 'Deceased'
                      : '—'}
                </td>
                <td style={{ maxWidth: 260, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  {p.occupation ? (
                    <strong style={{ color: 'var(--brass)' }}>{p.occupation}</strong>
                  ) : p.dataFlag ? (
                    <span style={{ color: 'var(--crimson)' }}>Data flag noted</span>
                  ) : p.artifactIds?.length ? (
                    <span>{p.artifactIds.length} artifact{p.artifactIds.length > 1 ? 's' : ''} linked</span>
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
