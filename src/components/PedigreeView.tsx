import React, { useMemo, useRef, useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
import { buildAhnentafel, PEOPLE_MAP, ROOT_ID } from '../data/familyData';
import { Person } from '../types';

interface Props {
  focusId: string;
  onSelectPerson: (id: string) => void;
  onOpenMysteries: () => void;
}

const ARCHIVE_HINT = (ahn: number): string => {
  // Determine which quadrant the ancestor slot falls in (for Gens 6–8 research targets)
  let x = ahn;
  while (x >= 16) x = Math.floor(x / 2);
  if (x === 8 || x === 9) return 'Target: Demchenko church/civil';
  if (x === 10 || x === 11) return 'Target: Pismenko records';
  if (x === 12 || x === 13) return 'Target: DAKO 280-2-641 / Badun';
  return 'Target: TsDIAK 1167 / DAKO 280';
};

export const PedigreeView: React.FC<Props> = ({ focusId, onSelectPerson, onOpenMysteries }) => {
  const [generations, setGenerations] = useState<number>(6);
  const [zoom, setZoom] = useState<number>(0.85);
  const [pan, setPan] = useState({ x: 20, y: 20 });
  const dragRef = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const root = PEOPLE_MAP[focusId] || PEOPLE_MAP[ROOT_ID];
  const ahn = useMemo(() => buildAhnentafel(root.id, generations), [root.id, generations]);

  const colWidth = 224;
  const colGap = 42;
  const leafCount = Math.pow(2, generations - 1);
  const nodeH = generations <= 5 ? 62 : generations === 6 ? 44 : generations === 7 ? 26 : 16;
  const leafGap = generations <= 5 ? 16 : generations === 6 ? 10 : generations === 7 ? 6 : 4;
  const totalH = Math.max(600, leafCount * (nodeH + leafGap) + 60);
  const totalW = generations * (colWidth + colGap) + 40;

  const nodes = useMemo(() => {
    const list: {
      index: number;
      gen: number;
      x: number;
      y: number;
      h: number;
      person: Person | null;
    }[] = [];
    for (let g = 1; g <= generations; g++) {
      const count = Math.pow(2, g - 1);
      const bandH = (totalH - 60) / count;
      const startIdx = count;
      for (let k = 0; k < count; k++) {
        const index = startIdx + k;
        const y = 30 + k * bandH + bandH / 2;
        const x = 20 + (g - 1) * (colWidth + colGap);
        list.push({ index, gen: g, x, y, h: Math.min(54, Math.max(14, bandH - 4)), person: ahn.get(index) || null });
      }
    }
    return list;
  }, [ahn, generations, totalH]);

  const nodeByIdx = useMemo(() => {
    const m = new Map<number, (typeof nodes)[number]>();
    nodes.forEach((n) => m.set(n.index, n));
    return m;
  }, [nodes]);

  const showEmpty = generations <= 6;

  return (
    <div className="view-fade">
      <div className="toolbar" style={{ marginBottom: 10 }}>
        <div className="segmented">
          {[5, 6, 7, 8].map((g) => (
            <button
              key={g}
              className={`seg-btn ${generations === g ? 'active' : ''}`}
              onClick={() => {
                setGenerations(g);
                setZoom(g >= 8 ? 0.54 : g === 7 ? 0.62 : 0.8);
                setPan({ x: 8, y: 10 });
              }}
            >
              {g} Generations
            </button>
          ))}
        </div>
        <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
          Known ancestors: <strong style={{ color: 'var(--ink)' }}>{ahn.size}</strong> · Dashed slots indicate unresearched lines pointing to target Ukrainian archives
        </div>
      </div>

      <div className="canvas-shell">
        <div
          className="canvas-viewport"
          onPointerDown={(e) => {
            dragRef.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!dragRef.current) return;
            setPan({ x: dragRef.current.px + (e.clientX - dragRef.current.x), y: dragRef.current.py + (e.clientY - dragRef.current.y) });
          }}
          onPointerUp={() => (dragRef.current = null)}
          onPointerLeave={() => (dragRef.current = null)}
        >
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'top left',
              transition: dragRef.current ? 'none' : 'transform 200ms ease',
            }}
          >
            <svg width={totalW} height={totalH} className="pedigree-svg">
              {/* Connectors */}
              {nodes.map((n) => {
                const f = nodeByIdx.get(n.index * 2);
                const m = nodeByIdx.get(n.index * 2 + 1);
                if (!f && !m) return null;
                if (!showEmpty && !n.person) return null;
                const x1 = n.x + colWidth;
                return (
                  <g key={`links-${n.index}`}>
                    {[f, m].map((par) => {
                      if (!par) return null;
                      if (!showEmpty && !par.person && !n.person) return null;
                      const mx = x1 + colGap / 2;
                      return (
                        <path
                          key={`l-${n.index}-${par.index}`}
                          d={`M ${x1} ${n.y} C ${mx} ${n.y}, ${mx} ${par.y}, ${par.x} ${par.y}`}
                          fill="none"
                          stroke={par.person ? 'var(--brass)' : 'var(--border)'}
                          strokeOpacity={par.person ? 0.55 : 0.6}
                          strokeWidth={par.person ? 1.4 : 0.9}
                          strokeDasharray={par.person ? undefined : '3 3'}
                        />
                      );
                    })}
                  </g>
                );
              })}

              {/* Generation Headers */}
              {Array.from({ length: generations }).map((_, idx) => (
                <text
                  key={`gh-${idx}`}
                  x={20 + idx * (colWidth + colGap) + colWidth / 2}
                  y={18}
                  textAnchor="middle"
                  fill="var(--ink-muted)"
                  fontSize={10}
                  fontFamily="var(--font-mono)"
                  letterSpacing="0.12em"
                >
                  {`GEN ${idx + 1}`}
                </text>
              ))}

              {/* Nodes */}
              {nodes.map((n) => {
                const p = n.person;
                const parentExists = Boolean(nodeByIdx.get(Math.floor(n.index / 2))?.person);
                if (!p && !showEmpty && !parentExists) return null;
                const boxY = n.y - n.h / 2;
                const compact = n.h < 28;

                if (!p) {
                  return (
                    <g
                      key={`empty-${n.index}`}
                      className="ped-node-group"
                      onClick={onOpenMysteries}
                      style={{ cursor: 'pointer' }}
                    >
                      <rect x={n.x} y={boxY} width={colWidth} height={n.h} rx={compact ? 4 : 8} className="ped-node-empty" />
                      {!compact && (
                        <text
                          x={n.x + 10}
                          y={n.y + 3}
                          fontSize={10.5}
                          fill="var(--ink-muted)"
                          fontFamily="var(--font-sans)"
                        >
                          {ARCHIVE_HINT(n.index)}
                        </text>
                      )}
                    </g>
                  );
                }

                const strokeColor =
                  p.evidence === 'primary'
                    ? 'var(--sage)'
                    : p.evidence === 'secondary'
                      ? 'var(--slate)'
                      : 'var(--ochre)';

                return (
                  <g key={`node-${n.index}`} className="ped-node-group" onClick={() => onSelectPerson(p.id)}>
                    <rect x={n.x} y={boxY} width={colWidth} height={n.h} rx={compact ? 4 : 9} className="ped-node-rect" />
                    <rect x={n.x} y={boxY} width={4} height={n.h} rx={2} fill={strokeColor} />
                    <text
                      x={n.x + 12}
                      y={compact ? n.y + 3.5 : n.y - 3}
                      fontSize={compact ? 10 : 13.5}
                      fontWeight={600}
                      fill="var(--ink)"
                      fontFamily="var(--font-serif)"
                    >
                      {p.name.length > 26 ? `${p.name.slice(0, 24)}…` : p.name}
                    </text>
                    {!compact && (
                      <text
                        x={n.x + 12}
                        y={n.y + 13}
                        fontSize={10.2}
                        fill="var(--ink-muted)"
                        fontFamily="var(--font-sans)"
                      >
                        {[
                          p.birthYear || p.deathYear ? `${p.birthYear || '?'}–${p.deathYear || ''}` : p.branch,
                          p.occupation ? 'Rabbi' : '',
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        <div className="canvas-hud">
          <button onClick={() => setZoom((z) => Math.max(0.35, Number((z - 0.1).toFixed(2))))} aria-label="Zoom out">
            <Minus size={14} />
          </button>
          <span className="zoom-label">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.1).toFixed(2))))} aria-label="Zoom in">
            <Plus size={14} />
          </button>
          <button
            onClick={() => {
              setZoom(generations >= 7 ? 0.65 : 0.85);
              setPan({ x: 10, y: 10 });
            }}
            aria-label="Reset view"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
    </div>
  );
};
