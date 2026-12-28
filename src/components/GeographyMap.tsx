import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink } from 'lucide-react';
import { MIGRATION_ROUTES, PLACES } from '../data/atlasData';
import { PEOPLE_MAP } from '../data/familyData';
import { useLang } from '../i18n/LanguageContext';

interface Props {
  darkMode: boolean;
  onSelectPerson: (id: string) => void;
  onSelectArtifact: (id: string) => void;
}

function curvePoints(a: [number, number], b: [number, number], steps = 28): [number, number][] {
  const latMid = (a[0] + b[0]) / 2;
  const lngMid = (a[1] + b[1]) / 2;
  const dLat = b[0] - a[0];
  const dLng = b[1] - a[1];
  const dist = Math.hypot(dLat, dLng);
  const ctrl: [number, number] = [latMid + dLng * 0.16, lngMid - dLat * 0.16 + dist * 0.04];
  const pts: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const lat = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * ctrl[0] + t * t * b[0];
    const lng = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * ctrl[1] + t * t * b[1];
    pts.push([lat, lng]);
  }
  return pts;
}

export const GeographyMap: React.FC<Props> = ({ darkMode, onSelectPerson, onSelectArtifact }) => {
  const { ui, localizePlace, displayPersonName, lang } = useLang();
  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const [selectedId, setSelectedId] = useState<string>('korostyshiv');
  const [routeFilter, setRouteFilter] = useState<'all' | 'ukraine'>('all');

  const localizedPlaces = PLACES.map(localizePlace);
  const selected = localizedPlaces.find((p) => p.id === selectedId) || localizedPlaces[0];

  useEffect(() => {
    if (!mapElRef.current) return;
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
    const map = L.map(mapElRef.current, {
      center: [48.5, 30.2],
      zoom: 5,
      scrollWheelZoom: true,
    });
    mapRef.current = map;

    const tileUrl = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
    tileRef.current = L.tileLayer(tileUrl, {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    MIGRATION_ROUTES.forEach((rt) => {
      const from = PLACES.find((p) => p.id === rt.from);
      const to = PLACES.find((p) => p.id === rt.to);
      if (!from || !to) return;
      const pts = curvePoints(from.coords, to.coords);
      L.polyline(pts, {
        color: rt.color,
        weight: rt.confidence === 'documented' ? 3 : 2,
        opacity: 0.85,
        dashArray: rt.confidence === 'documented' ? undefined : '6 6',
      })
        .bindTooltip(`<strong>${rt.label}</strong><br/>${rt.era}`, { sticky: true })
        .addTo(map);
    });

    PLACES.map(localizePlace).forEach((pl) => {
      const color = pl.side === 'maternal' ? '#38664d' : pl.side === 'both' ? '#9a6b2f' : '#3e5874';
      const marker = L.circleMarker(pl.coords, {
        radius: pl.id === 'korostyshiv' || pl.id === 'radomyshl' ? 9 : 7.5,
        fillColor: color,
        color: '#fffdf9',
        weight: 2.5,
        fillOpacity: 0.96,
      }).addTo(map);

      marker.bindTooltip(`<strong>${pl.name}</strong><br/><span style="font-size:11px">${pl.role}</span>`, {
        direction: 'top',
        offset: [0, -8],
      });
      marker.on('click', () => {
        setSelectedId(pl.id);
      });
    });

    setTimeout(() => map.invalidateSize(), 120);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [lang, localizePlace]);

  useEffect(() => {
    if (!mapRef.current) return;
    if (routeFilter === 'ukraine') {
      mapRef.current.setView([50.48, 29.35], 8, { animate: false });
    } else {
      mapRef.current.fitBounds(
        [
          [31.5, 27.6],
          [51.7, 35.4],
        ],
        { padding: [32, 32], animate: false }
      );
    }
  }, [routeFilter, lang]);

  const focusPlace = (id: string) => {
    setSelectedId(id);
    const p = PLACES.find((x) => x.id === id);
    if (p && mapRef.current) {
      mapRef.current.setView(p.coords, id === 'israel' ? 7 : id === 'stryzhivka' ? 11 : 9, { animate: true });
    }
  };

  return (
    <div className="view-fade">
      <div className="toolbar" style={{ marginBottom: 12 }}>
        <div className="segmented">
          <button
            className={`seg-btn ${routeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setRouteFilter('all')}
          >
            {ui.map.fullArc}
          </button>
          <button
            className={`seg-btn ${routeFilter === 'ukraine' ? 'active' : ''}`}
            onClick={() => setRouteFilter('ukraine')}
          >
            {ui.map.zoomRadomysl}
          </button>
        </div>
        <div style={{ display: 'flex', gap: 14, fontSize: 11.5, color: 'var(--ink-muted)' }}>
          <span className="legend-item"><span className="legend-swatch" style={{ background: '#38664d' }} /> {ui.map.legendDoc}</span>
          <span className="legend-item"><span className="legend-swatch" style={{ background: '#9a6b2f' }} /> {ui.map.legendBoth}</span>
          <span className="legend-item"><span className="legend-swatch" style={{ background: '#3e5874' }} /> {ui.map.legendRegional}</span>
        </div>
      </div>

      <div className="map-layout">
        <div
          ref={mapElRef}
          className={`map-frame ${darkMode ? 'map-dark' : ''}`}
          aria-label="Interactive geography and migration map"
        />

        <aside className="atlas-sidebar">
          {localizedPlaces.map((pl) => {
            const isActive = pl.id === selected.id;
            return (
              <div
                key={pl.id}
                className={`place-card ${isActive ? 'active' : ''}`}
                onClick={() => focusPlace(pl.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && focusPlace(pl.id)}
              >
                <div className="intro-eyebrow" style={{ marginBottom: 2 }}>
                  {pl.era} · {pl.country}
                </div>
                <h3 className="place-card-title">{pl.name}</h3>
                <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginBottom: 6 }}>{pl.nativeNames}</div>
                <p style={{ fontSize: 12.5, color: 'var(--ink-secondary)', margin: '0 0 8px' }}>{pl.summary}</p>

                {isActive && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                    {pl.stats && pl.stats.length > 0 && (
                      <div className="town-stats-grid">
                        {pl.stats.map((st) => (
                          <div key={st.label} className="town-stat-box">
                            <div className="town-stat-val">{st.value}</div>
                            <div className="town-stat-lbl">{st.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                    {pl.communityHistory && (
                      <p style={{ fontSize: 12, color: 'var(--ink-secondary)', margin: 0, lineHeight: 1.5, background: 'var(--bg-subtle)', padding: '8px 10px', borderRadius: 6 }}>
                        {pl.communityHistory}
                      </p>
                    )}
                    {pl.linkedPersonIds.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {pl.linkedPersonIds.slice(0, 6).map((pid) => {
                          const person = PEOPLE_MAP[pid];
                          if (!person) return null;
                          return (
                            <button
                              key={pid}
                              className="chip"
                              style={{ padding: '2px 8px', fontSize: 11 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectPerson(pid);
                              }}
                            >
                              {displayPersonName(person)}
                            </button>
                          );
                        })}
                      </div>
                    )}
                    {pl.linkedArtifactIds.length > 0 && (
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                        {pl.linkedArtifactIds.map((aid) => (
                          <button
                            key={aid}
                            className="btn-outline"
                            style={{ padding: '3px 9px', fontSize: 11 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectArtifact(aid);
                            }}
                          >
                            {ui.map.viewArtifact}
                          </button>
                        ))}
                      </div>
                    )}
                    {pl.archiveLinks.map((lk) => (
                      <a
                        key={lk.url}
                        href={lk.url}
                        target="_blank"
                        rel="noreferrer"
                        className="archive-link-pill"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>{lk.label}</span>
                        <ExternalLink size={12} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </aside>
      </div>
    </div>
  );
};
