import React, { useEffect } from 'react';
import { Crosshair, ExternalLink, Image as ImageIcon, X } from 'lucide-react';
import { ARTIFACTS } from '../data/artifactsData';
import {
  getAuntsUncles,
  getChildren,
  getParents,
  getSiblings,
  getSpouses,
  PEOPLE_MAP,
} from '../data/familyData';
import { EvidenceBadge } from './EvidenceBadge';

interface Props {
  personId: string | null;
  onClose: () => void;
  onSelectPerson: (id: string) => void;
  onFocusInTree: (id: string) => void;
  onSelectArtifact: (id: string) => void;
}

export const PersonDrawer: React.FC<Props> = ({
  personId,
  onClose,
  onSelectPerson,
  onFocusInTree,
  onSelectArtifact,
}) => {
  const person = personId ? PEOPLE_MAP[personId] || null : null;

  useEffect(() => {
    if (!person) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [person, onClose]);

  if (!person) return null;

  const { father, mother } = getParents(person.id);
  const spouses = getSpouses(person.id);
  const siblings = getSiblings(person.id);
  const children = getChildren(person.id);
  const auntsUncles = getAuntsUncles(person.id);
  const linkedArtifacts = (person.artifactIds || [])
    .map((id) => ARTIFACTS.find((a) => a.id === id))
    .filter(Boolean);

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <aside className="drawer-panel" role="dialog" aria-label={`Dossier for ${person.name}`}>
        <div className="drawer-header">
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <EvidenceBadge level={person.evidence} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--ink-muted)' }}>
                {person.branch} · {person.id}
              </span>
            </div>
            <h2 className="drawer-name">{person.name}</h2>
            {(person.cyrillicName || person.hebrewName) && (
              <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                {[person.cyrillicName, person.hebrewName].filter(Boolean).join(' · ')}
              </div>
            )}
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close dossier">
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {person.photo && (
            <div
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                flexShrink: 0,
              }}
              onClick={() => onSelectArtifact('art-radomyshl-portrait-1927')}
            >
              <img src={person.photo} alt={person.name} style={{ width: '100%', height: 220, display: 'block', objectFit: 'cover', objectPosition: 'center 25%' }} />
              <div style={{ padding: '6px 10px', fontSize: 11, color: 'var(--ink-muted)', background: 'var(--bg-subtle)' }}>
                1927 Studio Portrait, Radomyshl · Click to inspect in Lightbox
              </div>
            </div>
          )}

          {/* Quick Vital Facts */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              padding: 12,
              background: 'var(--bg-subtle)',
              borderRadius: 10,
              border: '1px solid var(--border)',
              fontSize: 12.5,
            }}
          >
            <div>
              <div className="intro-eyebrow" style={{ marginBottom: 2 }}>Birth</div>
              <div>{person.birthDisplay || 'Unknown'}</div>
              {person.birthPlace && <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{person.birthPlace}</div>}
            </div>
            <div>
              <div className="intro-eyebrow" style={{ marginBottom: 2 }}>Death</div>
              <div>{person.deathDisplay || (person.deceased ? 'Deceased' : 'Living / unrecorded')}</div>
            </div>
            {person.occupation && (
              <div style={{ gridColumn: '1 / -1', borderTop: '1px solid var(--border)', paddingTop: 8 }}>
                <div className="intro-eyebrow" style={{ marginBottom: 2 }}>Occupation / Title</div>
                <div style={{ fontWeight: 600, color: 'var(--brass)' }}>{person.occupation}</div>
                {person.occupationOriginal && (
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', direction: 'rtl', textAlign: 'left' }}>
                    Original: {person.occupationOriginal}
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="btn-outline" onClick={() => onFocusInTree(person.id)}>
            <Crosshair size={14} /> Center Tree on {person.givenName}
          </button>

          {person.dataFlag && (
            <div className="flag-box">
              <strong>Archival Data Flag:</strong> {person.dataFlag}
            </div>
          )}

          {/* Story */}
          <div>
            <div className="drawer-section-title">Biographical Note</div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-secondary)', lineHeight: 1.62 }}>{person.story}</p>
          </div>

          {/* Family Links */}
          <div>
            <div className="drawer-section-title">Family Connections</div>
            <div className="drawer-link-grid">
              {father && (
                <button className="rel-link" onClick={() => onSelectPerson(father.id)}>
                  <span>{father.name}</span>
                  <span className="rel-role">Father</span>
                </button>
              )}
              {mother && (
                <button className="rel-link" onClick={() => onSelectPerson(mother.id)}>
                  <span>{mother.name}</span>
                  <span className="rel-role">Mother</span>
                </button>
              )}
              {spouses.map(({ spouse, fam }) => (
                <button key={spouse.id} className="rel-link" onClick={() => onSelectPerson(spouse.id)}>
                  <span>{spouse.name}</span>
                  <span className="rel-role">Spouse{fam.marriageDate ? ` · m. ${fam.marriageDate}` : ''}</span>
                </button>
              ))}
              {siblings.map((s) => (
                <button key={s.id} className="rel-link" onClick={() => onSelectPerson(s.id)}>
                  <span>{s.name}</span>
                  <span className="rel-role">Sibling</span>
                </button>
              ))}
              {children.map((c) => (
                <button key={c.id} className="rel-link" onClick={() => onSelectPerson(c.id)}>
                  <span>{c.name}</span>
                  <span className="rel-role">Child</span>
                </button>
              ))}
              {auntsUncles.slice(0, 6).map((a) => (
                <button key={a.person.id} className="rel-link" onClick={() => onSelectPerson(a.person.id)}>
                  <span>{a.person.name}</span>
                  <span className="rel-role">{a.side} Aunt/Uncle</span>
                </button>
              ))}
            </div>
          </div>

          {/* Artifacts */}
          {linkedArtifacts.length > 0 && (
            <div>
              <div className="drawer-section-title">Linked Artifacts ({linkedArtifacts.length})</div>
              <div className="drawer-link-grid">
                {linkedArtifacts.map((art) => (
                  <button key={art!.id} className="rel-link" onClick={() => onSelectArtifact(art!.id)}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <ImageIcon size={13} color="var(--brass)" />
                      {art!.title}
                    </span>
                    <span className="rel-role">{art!.yearDisplay}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Research Notes */}
          {person.notes.length > 0 && (
            <div>
              <div className="drawer-section-title">Research Notes</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.8, color: 'var(--ink-secondary)' }}>
                {person.notes.map((n, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>{n}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Sources & Translations */}
          <div>
            <div className="drawer-section-title">Sources &amp; Citations ({person.sources.length})</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {person.sources.map((src) => (
                <div key={src.id} className="source-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <strong style={{ fontSize: 12.5, color: 'var(--ink)' }}>{src.title}</strong>
                    {src.callNumber && <span className="archive-call">{src.callNumber}</span>}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
                    {src.repository}{src.date ? ` · ${src.date}` : ''}
                  </div>
                  {src.originalText && (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink)', marginTop: 3 }}>
                      Original: {src.originalText}
                    </div>
                  )}
                  {src.translation && (
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 13.5, fontStyle: 'italic', color: 'var(--brass)' }}>
                      Translation: {src.translation}
                    </div>
                  )}
                  {src.note && <div style={{ fontSize: 11.5, color: 'var(--ink-secondary)' }}>{src.note}</div>}
                  {src.url && (
                    <a href={src.url} target="_blank" rel="noreferrer" style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                      Open source <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
