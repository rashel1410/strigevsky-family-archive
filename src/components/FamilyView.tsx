import React, { useMemo, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, RotateCcw } from 'lucide-react';
import {
  getAuntsUncles,
  getChildren,
  getCousins,
  getParents,
  getSiblings,
  getSpouses,
  PEOPLE_MAP,
  ROOT_ID,
} from '../data/familyData';
import { Person } from '../types';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  focusId: string;
  onSelectPerson: (id: string) => void;
  onFocusPerson: (id: string) => void;
}

function initials(p: Person) {
  const parts = p.name.replace(/\(.*?\)/g, '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || '?';
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

const PersonCard: React.FC<{
  person: Person;
  isRoot?: boolean;
  subtitle?: string;
  onClick: () => void;
  onDoubleClick?: () => void;
}> = ({ person, isRoot, subtitle, onClick, onDoubleClick }) => {
  const years =
    person.birthYear || person.deathYear
      ? `${person.birthYear || '?'}–${person.deathYear || (person.deceased ? '?' : '')}`
      : person.deceased
        ? 'Deceased'
        : person.branch;

  return (
    <button
      className={`person-node ev-${person.evidence} ${isRoot ? 'is-root' : ''}`}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
      title={`${person.name} — Click for dossier, double-click to recenter`}
    >
      <div className="node-avatar">
        {person.photo ? <img src={person.photo} alt={person.name} /> : initials(person)}
      </div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div className="node-name">{person.name}</div>
        <div className="node-meta">
          <span>{subtitle || years}</span>
          {person.occupation && <span style={{ color: 'var(--brass)', fontWeight: 500 }}>· Rabbi</span>}
        </div>
      </div>
    </button>
  );
};

export const FamilyView: React.FC<Props> = ({ focusId, onSelectPerson, onFocusPerson }) => {
  const [zoom, setZoom] = useState(0.72);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const focus = PEOPLE_MAP[focusId] || PEOPLE_MAP[ROOT_ID];
  const { father, mother } = useMemo(() => getParents(focus.id), [focus.id]);
  const spouses = useMemo(() => getSpouses(focus.id), [focus.id]);
  const children = useMemo(() => getChildren(focus.id), [focus.id]);
  const siblings = useMemo(() => getSiblings(focus.id), [focus.id]);
  const auntsUncles = useMemo(() => getAuntsUncles(focus.id), [focus.id]);
  const cousins = useMemo(() => getCousins(focus.id), [focus.id]);

  // Grandparents & Great-grandparents around focus
  const patGP = useMemo(() => (father ? getParents(father.id) : { father: null, mother: null }), [father]);
  const matGP = useMemo(() => (mother ? getParents(mother.id) : { father: null, mother: null }), [mother]);

  const greatGP = useMemo(() => {
    const groups: { label: string; pair: [Person | null, Person | null] }[] = [];
    if (patGP.father) {
      const p = getParents(patGP.father.id);
      if (p.father || p.mother) groups.push({ label: 'Demchenko', pair: [p.father, p.mother] });
    }
    if (patGP.mother) {
      const p = getParents(patGP.mother.id);
      if (p.father || p.mother) groups.push({ label: 'Pismenko', pair: [p.father, p.mother] });
    }
    if (matGP.father) {
      const p = getParents(matGP.father.id);
      if (p.father || p.mother) groups.push({ label: 'Strigevsky / Badun', pair: [p.father, p.mother] });
    }
    if (matGP.mother) {
      const p = getParents(matGP.mother.id);
      if (p.father || p.mother) groups.push({ label: 'Gutnik / Tesler', pair: [p.father, p.mother] });
    }
    return groups;
  }, [patGP, matGP]);

  // Extended paternal/maternal aunts/uncles & cousins when centered on Rashel
  const extendedCollateral = useMemo(() => {
    if (focus.id !== ROOT_ID) return null;
    return {
      demchenkoUncle: PEOPLE_MAP['I500013'], // Leonid Demchenko
      demchenkoAunt: PEOPLE_MAP['I500014'],  // Larisa Demchenko
      pismenkoUncle: PEOPLE_MAP['I500023'],  // Ivan Pismenko
      teslerSibs: ['I500040', 'I500041', 'I500042', 'I500043', 'I500044', 'I500045', 'I500046', 'I500047', 'I500048', 'I500049', 'I500050', 'I500051']
        .map((id) => PEOPLE_MAP[id])
        .filter(Boolean),
      kamenetskyGreatAunt: PEOPLE_MAP['I500068'],
      strigevskyGreatUncle: PEOPLE_MAP['I500038'],
      strigevskyGreatAunt: PEOPLE_MAP['I500039'],
      gutnikStepBranch: ['I500081', 'I500082', 'I500083', 'I500085', 'I500086', 'I500094', 'I500095']
        .map((id) => PEOPLE_MAP[id])
        .filter(Boolean),
    };
  }, [focus.id]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    setPan({
      x: dragRef.current.px + (e.clientX - dragRef.current.x),
      y: dragRef.current.py + (e.clientY - dragRef.current.y),
    });
  };

  const onPointerUp = () => {
    dragRef.current = null;
  };

  const reset = () => {
    setZoom(0.72);
    setPan({ x: 0, y: 0 });
  };

  return (
    <div className="view-fade">
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          fontSize: 12.5,
          color: 'var(--ink-secondary)',
          marginBottom: 8,
        }}
      >
        <span>
          Focused on <strong style={{ color: 'var(--ink)' }}>{focus.name}</strong> · Click any card for dossier · Double-click to recenter
        </span>
        {focus.id !== ROOT_ID && (
          <button
            className="chip"
            style={{ padding: '2px 10px', fontSize: 11.5 }}
            onClick={() => onFocusPerson(ROOT_ID)}
          >
            Reset to Rashel
          </button>
        )}
      </div>

      <div className="canvas-shell">

        <div
          className="canvas-viewport"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onWheel={(e) => {
            if (e.ctrlKey || e.metaKey) {
              e.preventDefault();
              setZoom((z) => Math.min(1.5, Math.max(0.45, Number((z - e.deltaY * 0.001).toFixed(2)))));
            }
          }}
        >
          <div
            className="family-canvas"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'top center',
              transition: dragRef.current ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Great-Grandparents */}
            {greatGP.length > 0 && (
              <div className="family-band">
                <div className="band-label">Generation IV · Great-Grandparents</div>
                <div className="family-row" style={{ gap: 16 }}>
                  {greatGP.map((grp) => (
                    <div key={grp.label} className="family-side-group" style={{ padding: '10px 12px' }}>
                      <div className="side-group-title">{grp.label}</div>
                      <div className="couple-cluster">
                        {grp.pair[0] && (
                          <PersonCard
                            person={grp.pair[0]}
                            onClick={() => onSelectPerson(grp.pair[0]!.id)}
                            onDoubleClick={() => onFocusPerson(grp.pair[0]!.id)}
                          />
                        )}
                        {grp.pair[0] && grp.pair[1] && <span className="couple-link">&amp;</span>}
                        {grp.pair[1] && (
                          <PersonCard
                            person={grp.pair[1]}
                            onClick={() => onSelectPerson(grp.pair[1]!.id)}
                            onDoubleClick={() => onFocusPerson(grp.pair[1]!.id)}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Grandparents */}
            {(patGP.father || patGP.mother || matGP.father || matGP.mother) && (
              <div className="family-band">
                <div className="band-label">Generation III · Grandparents (Both Sides)</div>
                <div className="family-row" style={{ gap: 40 }}>
                  {(patGP.father || patGP.mother) && (
                    <div className="family-side-group">
                      <div className="side-group-title">Paternal Side · Demchenko &amp; Pismenko</div>
                      <div className="couple-cluster">
                        {patGP.father && (
                          <PersonCard
                            person={patGP.father}
                            onClick={() => onSelectPerson(patGP.father!.id)}
                            onDoubleClick={() => onFocusPerson(patGP.father!.id)}
                          />
                        )}
                        {patGP.father && patGP.mother && <span className="couple-link">&amp;</span>}
                        {patGP.mother && (
                          <PersonCard
                            person={patGP.mother}
                            onClick={() => onSelectPerson(patGP.mother!.id)}
                            onDoubleClick={() => onFocusPerson(patGP.mother!.id)}
                          />
                        )}
                      </div>
                    </div>
                  )}

                  {(matGP.father || matGP.mother) && (
                    <div className="family-side-group">
                      <div className="side-group-title">Maternal Side · Strigevsky &amp; Gutnik</div>
                      <div className="couple-cluster">
                        {matGP.father && (
                          <PersonCard
                            person={matGP.father}
                            onClick={() => onSelectPerson(matGP.father!.id)}
                            onDoubleClick={() => onFocusPerson(matGP.father!.id)}
                          />
                        )}
                        {matGP.father && matGP.mother && <span className="couple-link">&amp;</span>}
                        {matGP.mother && (
                          <PersonCard
                            person={matGP.mother}
                            onClick={() => onSelectPerson(matGP.mother!.id)}
                            onDoubleClick={() => onFocusPerson(matGP.mother!.id)}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Parents & Aunts/Uncles */}
            {(father || mother || auntsUncles.length > 0) && (
              <div className="family-band">
                <div className="band-label">Generation II · Parents, Aunts &amp; Uncles</div>
                <div className="family-row" style={{ gap: 20, alignItems: 'center' }}>
                  {auntsUncles
                    .filter((a) => a.side === 'paternal')
                    .map((au) => (
                      <PersonCard
                        key={au.person.id}
                        person={au.person}
                        subtitle="Paternal Aunt/Uncle"
                        onClick={() => onSelectPerson(au.person.id)}
                        onDoubleClick={() => onFocusPerson(au.person.id)}
                      />
                    ))}

                  <div className="family-side-group" style={{ borderColor: 'var(--brass)', borderStyle: 'solid' }}>
                    <div className="couple-cluster">
                      {father && (
                        <PersonCard
                          person={father}
                          subtitle="Father"
                          onClick={() => onSelectPerson(father.id)}
                          onDoubleClick={() => onFocusPerson(father.id)}
                        />
                      )}
                      {father && mother && <span className="couple-link">&amp;</span>}
                      {mother && (
                        <PersonCard
                          person={mother}
                          subtitle="Mother"
                          onClick={() => onSelectPerson(mother.id)}
                          onDoubleClick={() => onFocusPerson(mother.id)}
                        />
                      )}
                    </div>
                  </div>

                  {auntsUncles
                    .filter((a) => a.side === 'maternal')
                    .map((au) => (
                      <PersonCard
                        key={au.person.id}
                        person={au.person}
                        subtitle="Maternal Aunt/Uncle"
                        onClick={() => onSelectPerson(au.person.id)}
                        onDoubleClick={() => onFocusPerson(au.person.id)}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* Focus, Spouses, Siblings & Cousins */}
            <div className="family-band">
              <div className="band-label">Generation I · Focus, Siblings &amp; Cousins</div>
              <div className="family-row" style={{ gap: 18, alignItems: 'center', flexWrap: 'wrap' }}>
                {siblings.slice(0, 4).map((s) => (
                  <PersonCard
                    key={s.id}
                    person={s}
                    subtitle="Sibling"
                    onClick={() => onSelectPerson(s.id)}
                    onDoubleClick={() => onFocusPerson(s.id)}
                  />
                ))}

                <div className="couple-cluster">
                  <PersonCard person={focus} isRoot onClick={() => onSelectPerson(focus.id)} />
                  {spouses.map(({ spouse }) => (
                    <React.Fragment key={spouse.id}>
                      <span className="couple-link">&amp;</span>
                      <PersonCard
                        person={spouse}
                        subtitle="Spouse"
                        onClick={() => onSelectPerson(spouse.id)}
                        onDoubleClick={() => onFocusPerson(spouse.id)}
                      />
                    </React.Fragment>
                  ))}
                </div>

                {cousins.map((c) => (
                  <PersonCard
                    key={c.person.id}
                    person={c.person}
                    subtitle={`1st Cousin (${c.side})`}
                    onClick={() => onSelectPerson(c.person.id)}
                    onDoubleClick={() => onFocusPerson(c.person.id)}
                  />
                ))}
              </div>
            </div>

            {/* Children */}
            {children.length > 0 && (
              <div className="family-band">
                <div className="band-label">Children ({children.length})</div>
                <div className="collateral-grid">
                  {children.map((c) => (
                    <button key={c.id} className="mini-node" onClick={() => onSelectPerson(c.id)}>
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 14 }}>{c.name}</strong>
                      <span className="mini-role">{c.birthYear || c.branch}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Extended Collateral Explorer when focused on Rashel */}
            {extendedCollateral && (
              <div className="family-band" style={{ marginTop: 10 }}>
                <div className="band-label">Extended Branches · Great-Aunts, Great-Uncles &amp; Collateral Lines</div>
                <div className="family-side-group" style={{ maxWidth: 1120, width: '100%', gap: 12 }}>
                  <div className="side-group-title">
                    Tesler Clan — 12 Siblings of Raisa (Rachel) Tesler Gutnik (children of Rabbi Shimon Tesler of Korostyshiv)
                  </div>
                  <div className="collateral-grid">
                    {extendedCollateral.teslerSibs.map((p) => (
                      <button key={p.id} className="mini-node" onClick={() => onSelectPerson(p.id)}>
                        <span className="legend-swatch" style={{ background: 'var(--slate)' }} />
                        <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 14 }}>{p.name}</strong>
                      </button>
                    ))}
                  </div>

                  <div className="side-group-title" style={{ marginTop: 8 }}>
                    Strigevsky · Kamenetsky · Demchenko/Pismenko · Gutnik–Dunayevsky–Litvak Collateral Relatives
                  </div>
                  <div className="collateral-grid">
                    {[
                      extendedCollateral.strigevskyGreatUncle,
                      extendedCollateral.strigevskyGreatAunt,
                      extendedCollateral.kamenetskyGreatAunt,
                      extendedCollateral.demchenkoUncle,
                      extendedCollateral.demchenkoAunt,
                      extendedCollateral.pismenkoUncle,
                      ...extendedCollateral.gutnikStepBranch,
                    ]
                      .filter(Boolean)
                      .map((p) => (
                        <button key={p.id} className="mini-node" onClick={() => onSelectPerson(p.id)}>
                          <span
                            className="legend-swatch"
                            style={{
                              background:
                                p.evidence === 'primary'
                                  ? 'var(--sage)'
                                  : p.evidence === 'secondary'
                                    ? 'var(--slate)'
                                    : 'var(--ochre)',
                            }}
                          />
                          <strong style={{ fontFamily: 'var(--font-serif)', fontSize: 14 }}>{p.name}</strong>
                          <span className="mini-role">{p.branch}</span>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="canvas-hud">
          <button onClick={() => setZoom((z) => Math.max(0.45, Number((z - 0.1).toFixed(2))))} aria-label="Zoom out">
            <Minus size={14} />
          </button>
          <span className="zoom-label">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.1).toFixed(2))))} aria-label="Zoom in">
            <Plus size={14} />
          </button>
          <button onClick={reset} aria-label="Reset view" title="Reset view">
            <RotateCcw size={13} />
          </button>
          <button onClick={() => { setZoom(0.58); setPan({ x: 0, y: 0 }); }} aria-label="Fit overview" title="Fit overview">
            <Maximize2 size={13} />
          </button>
        </div>
      </div>

      <div className="legend-bar">
        <EvidenceBadge level="primary" compact />
        <EvidenceBadge level="secondary" compact />
        <EvidenceBadge level="family" compact />
        <span style={{ marginLeft: 'auto' }}>Drag canvas to pan · Ctrl/⌘ + scroll to zoom</span>
      </div>
    </div>
  );
};
