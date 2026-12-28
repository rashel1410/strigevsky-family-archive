import React, { useMemo, useState } from 'react';
import { buildAhnentafel, PEOPLE_MAP, ROOT_ID } from '../data/familyData';
import { Person } from '../types';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  focusId: string;
  onSelectPerson: (id: string) => void;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function wedgePath(cx: number, cy: number, rIn: number, rOut: number, startAngle: number, endAngle: number) {
  const p1 = polarToCartesian(cx, cy, rOut, endAngle);
  const p2 = polarToCartesian(cx, cy, rOut, startAngle);
  const p3 = polarToCartesian(cx, cy, rIn, startAngle);
  const p4 = polarToCartesian(cx, cy, rIn, endAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${p1.x} ${p1.y}`,
    `A ${rOut} ${rOut} 0 ${largeArc} 0 ${p2.x} ${p2.y}`,
    `L ${p3.x} ${p3.y}`,
    `A ${rIn} ${rIn} 0 ${largeArc} 1 ${p4.x} ${p4.y}`,
    'Z',
  ].join(' ');
}

function curvedTextArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const pStart = polarToCartesian(cx, cy, r, startAngle);
  const pEnd = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = Math.abs(endAngle - startAngle) <= 180 ? '0' : '1';
  return `M ${pStart.x} ${pStart.y} A ${r} ${r} 0 ${largeArc} 1 ${pEnd.x} ${pEnd.y}`;
}

export const FanView: React.FC<Props> = ({ focusId, onSelectPerson }) => {
  const [maxGen, setMaxGen] = useState(6);
  const [spanMode, setSpanMode] = useState<'semi' | 'three-quarter'>('semi');
  const [hovered, setHovered] = useState<Person | null>(null);

  const root = PEOPLE_MAP[focusId] || PEOPLE_MAP[ROOT_ID];
  const ahn = useMemo(() => buildAhnentafel(root.id, maxGen), [root.id, maxGen]);

  const size = 840;
  const cx = size / 2;
  const cy = spanMode === 'semi' ? 470 : 420;
  const startTotal = spanMode === 'semi' ? -90 : -125;
  const endTotal = spanMode === 'semi' ? 90 : 125;
  const spanDeg = endTotal - startTotal;
  const innerR = 72;
  const ringStep = spanMode === 'semi' ? Math.floor(330 / (maxGen - 1)) : Math.floor(290 / (maxGen - 1));

  const wedges = useMemo(() => {
    const out: {
      index: number;
      gen: number;
      rIn: number;
      rOut: number;
      a0: number;
      a1: number;
      person: Person | null;
      fill: string;
    }[] = [];

    for (let g = 2; g <= maxGen; g++) {
      const count = Math.pow(2, g - 1);
      const step = spanDeg / count;
      const rIn = innerR + (g - 2) * ringStep;
      const rOut = rIn + ringStep;
      for (let k = 0; k < count; k++) {
        const index = count + k;
        const a0 = startTotal + k * step;
        const a1 = a0 + step;
        const p = ahn.get(index) || null;
        let fill = 'var(--bg-subtle)';
        if (p) {
          if (p.evidence === 'primary') fill = 'color-mix(in srgb, var(--sage) 28%, var(--surface))';
          else if (p.evidence === 'secondary') fill = 'color-mix(in srgb, var(--slate) 22%, var(--surface))';
          else fill = 'color-mix(in srgb, var(--ochre) 24%, var(--surface))';
        }
        out.push({ index, gen: g, rIn, rOut, a0, a1, person: p, fill });
      }
    }
    return out;
  }, [ahn, maxGen, ringStep, spanDeg, startTotal]);

  const active = hovered || root;

  return (
    <div className="view-fade">
      <div className="toolbar" style={{ marginBottom: 12 }}>
        <div className="segmented">
          {[5, 6, 7, 8].map((g) => (
            <button key={g} className={`seg-btn ${maxGen === g ? 'active' : ''}`} onClick={() => setMaxGen(g)}>
              {g} Rings
            </button>
          ))}
        </div>
        <div className="segmented">
          <button className={`seg-btn ${spanMode === 'semi' ? 'active' : ''}`} onClick={() => setSpanMode('semi')}>
            180° Fan
          </button>
          <button
            className={`seg-btn ${spanMode === 'three-quarter' ? 'active' : ''}`}
            onClick={() => setSpanMode('three-quarter')}
          >
            250° Arc
          </button>
        </div>
      </div>

      <div className="fan-wrapper">
        <div className="fan-canvas-card">
          <svg
            viewBox={`0 0 ${size} ${spanMode === 'semi' ? 590 : 640}`}
            style={{ width: '100%', maxWidth: 880, height: 'auto' }}
            role="img"
            aria-label="Radial pedigree fan chart with curved labels"
          >
            <defs>
              {wedges.map((w) => {
                if (!w.person || w.gen > 4) return null;
                const rMid = (w.rIn + w.rOut) / 2 + 2;
                return (
                  <path
                    key={`tp-${w.index}`}
                    id={`fan-path-${w.index}`}
                    d={curvedTextArc(cx, cy, rMid, w.a0 + 2, w.a1 - 2)}
                    fill="none"
                  />
                );
              })}
            </defs>

            {/* Wedges */}
            {wedges.map((w) => (
              <path
                key={`w-${w.index}`}
                d={wedgePath(cx, cy, w.rIn, w.rOut, w.a0, w.a1)}
                fill={w.fill}
                stroke="var(--surface)"
                strokeWidth={w.gen <= 5 ? 1.8 : 0.9}
                opacity={w.person ? 1 : 0.45}
                className="fan-arc"
                onMouseEnter={() => w.person && setHovered(w.person)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => w.person && onSelectPerson(w.person.id)}
              />
            ))}

            {/* Curved labels on inner rings (Gens 2–4) */}
            {wedges.map((w) => {
              if (!w.person || w.gen > 4) return null;
              const shortFirst = w.person.givenName.replace(/\s*\(.*?\)/g, '').trim();
              const label =
                w.gen === 2
                  ? `${shortFirst} ${w.person.surname}`
                  : w.gen === 3
                    ? `${shortFirst} ${w.person.maidenName || w.person.surname}`
                    : `${shortFirst} ${w.person.maidenName || w.person.surname}`;
              const maxChars = w.gen === 4 ? 15 : 22;
              const short = label.length > maxChars ? `${label.slice(0, maxChars - 1)}…` : label;
              return (
                <text
                  key={`ct-${w.index}`}
                  fontSize={w.gen === 2 ? 12 : w.gen === 3 ? 10.5 : 9.2}
                  fontWeight={600}
                  fontFamily="var(--font-serif)"
                  fill="var(--ink)"
                  pointerEvents="none"
                >
                  <textPath href={`#fan-path-${w.index}`} startOffset="50%" textAnchor="middle">
                    {short}
                  </textPath>
                </text>
              );
            })}

            {/* Radial labels on outer rings (Gen 5+) */}
            {wedges.map((w) => {
              if (!w.person || w.gen <= 4 || w.a1 - w.a0 < 4) return null;
              const mid = (w.a0 + w.a1) / 2;
              const rMid = (w.rIn + w.rOut) / 2;
              const pos = polarToCartesian(cx, cy, rMid, mid);
              const rot = mid < 0 ? mid + 90 : mid - 90;
              const lbl = w.person.givenName.length > 10 ? `${w.person.givenName.slice(0, 9)}…` : w.person.givenName;
              return (
                <text
                  key={`rt-${w.index}`}
                  x={pos.x}
                  y={pos.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${rot}, ${pos.x}, ${pos.y})`}
                  fontSize={9}
                  fontWeight={500}
                  fontFamily="var(--font-sans)"
                  fill="var(--ink)"
                  pointerEvents="none"
                >
                  {lbl}
                </text>
              );
            })}

            {/* Center Root Circle */}
            <circle
              cx={cx}
              cy={cy}
              r={innerR}
              fill="var(--surface-elevated)"
              stroke="var(--brass)"
              strokeWidth={2}
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectPerson(root.id)}
            />
            <text
              x={cx}
              y={cy - 12}
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontSize={16}
              fontWeight={600}
              fill="var(--ink)"
              pointerEvents="none"
            >
              {root.givenName}
            </text>
            <text
              x={cx}
              y={cy + 8}
              textAnchor="middle"
              fontFamily="var(--font-serif)"
              fontSize={13.5}
              fill="var(--ink-secondary)"
              pointerEvents="none"
            >
              {root.surname}
            </text>
            {root.birthYear && (
              <text
                x={cx}
                y={cy + 26}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize={10}
                fill="var(--brass)"
                pointerEvents="none"
              >
                b. {root.birthYear}
              </text>
            )}

            {/* Side Labels */}
            <text
              x={cx - 210}
              y={cy + innerR + 28}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={10}
              letterSpacing="0.12em"
              fill="var(--ink-muted)"
            >
              ← PATERNAL (DEMCHENKO / PISMENKO)
            </text>
            <text
              x={cx + 210}
              y={cy + innerR + 28}
              textAnchor="middle"
              fontFamily="var(--font-mono)"
              fontSize={10}
              letterSpacing="0.12em"
              fill="var(--ink-muted)"
            >
              MATERNAL (STRIGEVSKY / TESLER) →
            </text>
          </svg>
        </div>

        <aside className="fan-side-panel">
          <div className="intro-eyebrow" style={{ marginBottom: 4 }}>
            {hovered ? 'Inspecting Ancestor' : 'Root Person'}
          </div>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 25, margin: '0 0 6px', lineHeight: 1.15 }}>
            {active.name}
          </h3>
          <div style={{ marginBottom: 12 }}>
            <EvidenceBadge level={active.evidence} />
          </div>
          {active.cyrillicName && (
            <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', marginBottom: 2 }}>{active.cyrillicName}</div>
          )}
          {active.hebrewName && (
            <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', direction: 'rtl', textAlign: 'left', marginBottom: 8 }}>
              {active.hebrewName}
            </div>
          )}
          <p style={{ fontSize: 13, color: 'var(--ink-secondary)', margin: '8px 0 14px' }}>{active.story}</p>
          <button className="btn-primary" onClick={() => onSelectPerson(active.id)}>
            Open Full Dossier
          </button>

          <div style={{ marginTop: 22, paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="intro-eyebrow" style={{ margin: 0 }}>Fan Legend</div>
            <div className="legend-item" style={{ fontSize: 12 }}>
              <span className="legend-swatch" style={{ background: 'var(--sage)' }} />
              Primary record / photo verified
            </div>
            <div className="legend-item" style={{ fontSize: 12 }}>
              <span className="legend-swatch" style={{ background: 'var(--slate)' }} />
              Geni World Family Tree / secondary
            </div>
            <div className="legend-item" style={{ fontSize: 12 }}>
              <span className="legend-swatch" style={{ background: 'var(--ochre)' }} />
              Family memory (awaiting vital scan)
            </div>
            <div className="legend-item" style={{ fontSize: 12 }}>
              <span className="legend-swatch" style={{ background: 'var(--border-strong)' }} />
              Open ancestral research slot
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
