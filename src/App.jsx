import React, { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import { ARTIFACTS } from './data/artifacts';
import ThreeArtifactViewer from './components/ThreeArtifactViewer';
import { ArtifactShowcase, SHOWCASE_DURATION } from './remotion/ArtifactShowcase';

export default function App() {
  const [selectedId, setSelectedId] = useState('ART-07');
  const [activeSectionKey, setActiveSectionKey] = useState('latar_belakang');
  const [autoRotate, setAutoRotate] = useState(true);
  const [isCardCollapsed, setIsCardCollapsed] = useState(false);
  const [cardOpen, setCardOpen] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);
  const [inspectMedia, setInspectMedia] = useState(null);
  const [showRemotionModal, setShowRemotionModal] = useState(false);

  const activeArtifact = useMemo(() => {
    return ARTIFACTS.find((a) => a.id === selectedId) || ARTIFACTS[0];
  }, [selectedId]);

  const activeSection = activeArtifact.sections[activeSectionKey] || activeArtifact.sections.latar_belakang;

  const handleSelectArtifact = (id) => {
    setSelectedId(id);
    setActiveSectionKey('latar_belakang');
    setCardOpen(0);
    setIsCardCollapsed(false);
    setResetSignal((n) => n + 1);
  };

  const handleSelectSection = (key) => {
    setActiveSectionKey(key);
    setIsCardCollapsed(false);
    if (activeArtifact.modelType === 'wedding-card') {
      if (key === 'kegunaan') setCardOpen(1);
      else if (key === 'latar_belakang') setCardOpen(0);
    }
  };

  const handleReset = () => {
    setActiveSectionKey('latar_belakang');
    setCardOpen(0);
    setResetSignal((n) => n + 1);
  };

  return (
    <div className="museum-viewport">
      {/* Full-Screen 3D Canvas + 3D Hotspot Pins */}
      <ThreeArtifactViewer
        artifact={activeArtifact}
        activeSectionKey={activeSectionKey}
        onSelectSection={handleSelectSection}
        autoRotate={autoRotate}
        cardOpen={cardOpen}
        resetSignal={resetSignal}
      />

      {/* Top Header Overlay */}
      <header className="museum-header">
        <div className="header-left">
          <div className="origin-badge">
            <span className="origin-dot" />
            {activeArtifact.originBadge}
          </div>
          <h1 className="artifact-heading gold-gradient-text">{activeArtifact.name}</h1>
          <p className="artifact-sub">{activeArtifact.subtitle}</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="glass-btn"
            onClick={() => setAutoRotate((v) => !v)}
          >
            <svg className="btn-svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            <span>{autoRotate ? 'Putar Auto: Hidup' : 'Putar Auto: Mati'}</span>
          </button>

          <button type="button" className="glass-btn" onClick={handleReset}>
            <svg className="btn-svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"
              />
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v5h5" />
            </svg>
            <span>Set Semula</span>
          </button>

          <button
            type="button"
            className="glass-btn glass-btn-accent"
            onClick={() => setShowRemotionModal(true)}
          >
            <span>▶ Video Remotion</span>
          </button>
        </div>
      </header>

      {/* Artifact Switcher Bar (All 7 Sorted Artifacts) */}
      <div className="artifact-switcher-wrap">
        <div className="artifact-switcher glass-panel">
          {ARTIFACTS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`artifact-chip ${item.id === activeArtifact.id ? 'active' : ''}`}
              onClick={() => handleSelectArtifact(item.id)}
              title={item.name}
            >
              <img src={encodeURI(item.primaryTexture)} alt={item.shortName} />
              <div className="chip-text">
                <span className="chip-id">{item.id}</span>
                <span className="chip-name">{item.shortName}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Bar: 4 Section Navigation Tabs + Glassmorphic Info Card */}
      <div className="museum-bottom">
        <div className="bottom-left-col">
          {activeArtifact.modelType === 'wedding-card' && (
            <div className="card-flap-bar glass-panel">
              <span className="flap-label">Lipatan Kad 3D ({Math.round(cardOpen * 100)}%)</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={cardOpen}
                onChange={(e) => setCardOpen(parseFloat(e.target.value))}
                aria-label="Buka atau tutup kad jemputan 3D"
              />
              <button
                type="button"
                className="flap-toggle-btn"
                onClick={() => setCardOpen((v) => (v > 0.5 ? 0 : 1))}
              >
                {cardOpen > 0.5 ? 'Tutup Kad' : 'Buka Kad'}
              </button>
            </div>
          )}

          <nav aria-label="Bahagian Artifak" className="section-nav glass-panel">
            {Object.values(activeArtifact.sections).map((sec) => {
              const isMatch = sec.id === activeSectionKey;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`tab-btn ${isMatch ? 'active' : ''}`}
                  onClick={() => handleSelectSection(sec.id)}
                >
                  <span className={`tab-num ${isMatch ? 'active' : ''}`}>{sec.number}</span>
                  <span>{sec.title}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Floating Museum Information Card */}
        <aside id="info-card" className="info-card glass-panel">
          <div className="info-card-head">
            <div>
              <div className="info-card-meta">
                <span className="card-badge">{activeSection.badge}</span>
                <span className="card-zone">• {activeSection.zone}</span>
              </div>
              <h2 className="card-title">{activeSection.title}</h2>
            </div>

            <button
              type="button"
              className="collapse-btn"
              title="Kecilkan / Besarkan Kad"
              onClick={() => setIsCardCollapsed((v) => !v)}
            >
              <svg
                className={`chevron-svg ${isCardCollapsed ? 'rotated' : ''}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {!isCardCollapsed && (
            <div className="info-card-body custom-scrollbar">
              {activeSection.items.map((item, idx) => (
                <div key={idx} className="info-item">
                  <div className="info-item-label">{item.label}</div>
                  <p className="info-item-text">{item.text}</p>
                </div>
              ))}

              {/* Original 2D Media Strip */}
              <div className="media-strip-box">
                <div className="media-strip-title">
                  Gambar &amp; Video 2D Asli ({activeArtifact.media.length})
                </div>
                <div className="media-strip-list">
                  {activeArtifact.media.map((m, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="media-thumb-pill"
                      onClick={() => setInspectMedia(m)}
                      title={m.label}
                    >
                      {m.type === 'video' ? (
                        <span className="thumb-vid">▶</span>
                      ) : (
                        <img src={encodeURI(m.src)} alt={m.label} />
                      )}
                      <span>{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Original 2D Media Lightbox */}
      {inspectMedia && (
        <div className="modal-backdrop" onClick={() => setInspectMedia(null)}>
          <div className="modal-box glass-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setInspectMedia(null)}
              aria-label="Tutup"
            >
              ✕
            </button>
            <div className="modal-title-bar">
              <strong>{activeArtifact.name}</strong> — {inspectMedia.label}
            </div>
            {inspectMedia.type === 'video' ? (
              <video src={encodeURI(inspectMedia.src)} controls autoPlay playsInline />
            ) : (
              <img src={encodeURI(inspectMedia.src)} alt={inspectMedia.label} />
            )}
          </div>
        </div>
      )}

      {/* Remotion Documentary Modal */}
      {showRemotionModal && (
        <div className="modal-backdrop" onClick={() => setShowRemotionModal(false)}>
          <div className="modal-box modal-box-wide glass-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setShowRemotionModal(false)}
              aria-label="Tutup"
            >
              ✕
            </button>
            <div className="modal-title-bar">
              <strong>Dokumentari Artifak Remotion</strong> — Kesemua 7 Artifak Warisan
            </div>
            <Player
              component={ArtifactShowcase}
              durationInFrames={SHOWCASE_DURATION}
              compositionWidth={1280}
              compositionHeight={720}
              fps={30}
              controls
              loop
              style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
