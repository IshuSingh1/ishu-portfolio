import React, { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';

import { ASSETS, LOOM_AGENTS, PROFILE, ROOMS } from './data/portfolioData';
import {
  playArtTone,
  playGlassRefract,
  playHarpPluck,
  playRoomChord,
} from './utils/tactileSound';

import ExhibitionCanvas from './components/ExhibitionCanvas';
import SculpturalCube from './components/SculpturalCube';
import ArtifactInspector from './components/ArtifactInspector';
import QuickCVSheet from './components/QuickCVSheet';
import GalleryCursor from './components/GalleryCursor';
import GalleryCurtain from './components/GalleryCurtain';
import SignatureStroke from './components/SignatureStroke';
import FloorPlanOverlay from './components/FloorPlanOverlay';

function App() {
  const [activeRoom, setActiveRoom] = useState(0);
  const [lighting, setLighting] = useState('nocturne'); // 'nocturne' | 'daylight'
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Room II — The Agentic Loom interactive state
  const [loomAgentic, setLoomAgentic] = useState(true);
  const [loomAgentIndex, setLoomAgentIndex] = useState(0);
  const [loomPulseSignal, setLoomPulseSignal] = useState(0);

  // Room III — The Glass Citadel interactive state
  const [citadelPulseSignal, setCitadelPulseSignal] = useState(0);
  const [scanCount, setScanCount] = useState(0);

  // Room IV — Spatial Permutation 3D monolith state
  const [cubePermuteSignal, setCubePermuteSignal] = useState(0);
  const [cubeSolveSignal, setCubeSolveSignal] = useState(0);
  const [cubeNotation, setCubeNotation] = useState('DEPTH 00 · HARMONIC');
  const [cubeSolving, setCubeSolving] = useState(false);

  // Room V — Horizon sky painting state
  const [clearSkySignal, setClearSkySignal] = useState(0);
  const [skyStrokeCount, setSkyStrokeCount] = useState(0);

  // Overlays & ambient motion
  const [floorPlanOpen, setFloorPlanOpen] = useState(false);
  const [inspectKey, setInspectKey] = useState(null);
  const [cvOpen, setCvOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0, gx: 50, gy: 35 });

  const wheelLockRef = useRef(0);
  const touchStartRef = useRef(null);

  const hasOverlayOpen = Boolean(inspectKey || cvOpen || floorPlanOpen);

  const goToRoom = useCallback(
    (nextIndex) => {
      const clamped = Math.max(0, Math.min(ROOMS.length - 1, nextIndex));
      setActiveRoom((prev) => {
        if (prev !== clamped) {
          playRoomChord(clamped, soundEnabled);
        }
        return clamped;
      });
    },
    [soundEnabled]
  );

  // Preload all 5 artworks immediately so room dissolves are instant
  useEffect(() => {
    [
      ASSETS.profileImg,
      ASSETS.loomArt,
      ASSETS.secopsArt,
      ASSETS.atlantaArt,
      ASSETS.researchArt,
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-lighting', lighting);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', lighting === 'daylight' ? '#EDE7DC' : '#0A0B0D');
    }
  }, [lighting]);

  // Subtle depth parallax & museum glass glazing sheen coordinates
  useEffect(() => {
    const onMove = (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = e.clientX / w;
      const ny = e.clientY / h;
      setParallax({
        x: (nx - 0.5) * 14,
        y: (ny - 0.5) * 10,
        gx: Math.round(nx * 100),
        gy: Math.round(ny * 100),
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Smooth desktop wheel gliding between rooms
  useEffect(() => {
    const onWheel = (e) => {
      if (hasOverlayOpen || window.innerWidth <= 980) return;
      const now = Date.now();
      if (now - wheelLockRef.current < 560) return;
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 26) return;

      wheelLockRef.current = now;
      if (delta > 0) goToRoom(activeRoom + 1);
      else goToRoom(activeRoom - 1);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [activeRoom, goToRoom, hasOverlayOpen]);

  // Keyboard shortcuts: Arrows (rooms), G (Floor Plan Index), Escape (close)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setInspectKey(null);
        setCvOpen(false);
        setFloorPlanOpen(false);
        return;
      }
      if ((e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey && !e.altKey) {
        if (document.activeElement?.tagName === 'INPUT') return;
        setInspectKey(null);
        setCvOpen(false);
        setFloorPlanOpen((prev) => !prev);
        return;
      }
      if (hasOverlayOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goToRoom(activeRoom + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goToRoom(activeRoom - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeRoom, goToRoom, hasOverlayOpen]);

  const handlePluckAgent = (idx) => {
    setLoomAgentIndex(idx);
    setLoomPulseSignal((s) => s + 1);
    playHarpPluck(idx, soundEnabled);
  };

  const handleCitadelPulse = () => {
    setCitadelPulseSignal((s) => s + 1);
    setScanCount((c) => c + 1);
    playGlassRefract(soundEnabled);
  };

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {});
    }
    setCopiedEmail(true);
    playArtTone(523.25, soundEnabled);
    setTimeout(() => setCopiedEmail(false), 2200);
  }, [soundEnabled]);

  const room = ROOMS[activeRoom];
  const activeAgent = LOOM_AGENTS[loomAgentIndex];

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || hasOverlayOpen) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0) goToRoom(activeRoom + 1);
      else goToRoom(activeRoom - 1);
    }
  };

  const displayedMetrics =
    activeRoom === 1 && !loomAgentic
      ? [
          { value: '1.0×', label: 'Baseline Throughput' },
          { value: '14 days', label: 'Manual Cycle' },
          { value: '10+', label: 'Federal Engineers Led' },
        ]
      : room.metrics;

  const titleAccentClass =
    activeRoom === 0
      ? 'accent-crimson'
      : activeRoom === 3
        ? 'accent-cobalt'
        : '';

  const glazingStyle = {
    '--gx': `${parallax.gx}%`,
    '--gy': `${parallax.gy}%`,
  };

  return (
    <div
      className="gallery-root"
      data-lighting={lighting}
      data-cursor={activeRoom === 4 && !hasOverlayOpen ? 'PAINT' : undefined}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <GalleryCurtain />
      <GalleryCursor />

      <div className="gallery-atmosphere" aria-hidden="true" />
      <div className="gallery-grain" aria-hidden="true" />

      {/* Full-bleed real-time interactive generative artwork */}
      <ExhibitionCanvas
        activeRoom={activeRoom}
        lighting={lighting}
        loomAgentic={loomAgentic}
        loomAgentIndex={loomAgentIndex}
        loomPulseSignal={loomPulseSignal}
        citadelPulseSignal={citadelPulseSignal}
        cubeSolving={cubeSolving}
        clearSkySignal={clearSkySignal}
        onSkyStrokeCount={setSkyStrokeCount}
      />

      {/* Whisper-quiet Top Gallery Chrome */}
      <header className="gallery-header">
        <button
          type="button"
          className="gallery-wordmark"
          onClick={() => goToRoom(0)}
          aria-label="Return to Room I"
        >
          <span className="wordmark-name">Ishu Singh</span>
          <span className="wordmark-edition">Five Living Works · 2026</span>
        </button>

        <div className="gallery-top-actions">
          <button
            id="open-floorplan-btn"
            type="button"
            className={`hairline-action${floorPlanOpen ? ' is-active' : ''}`}
            onClick={() => {
              setInspectKey(null);
              setCvOpen(false);
              setFloorPlanOpen((prev) => !prev);
              playArtTone(392, soundEnabled);
            }}
          >
            Index
          </button>

          <button
            id="lighting-toggle-btn"
            type="button"
            className="hairline-action"
            onClick={() => {
              const next = lighting === 'nocturne' ? 'daylight' : 'nocturne';
              setLighting(next);
              playArtTone(next === 'daylight' ? 440 : 329.63, soundEnabled);
            }}
          >
            {lighting === 'nocturne' ? 'Daylight' : 'Nocturne'}
          </button>

          <button
            id="sound-toggle-btn"
            type="button"
            className={`hairline-action${soundEnabled ? ' is-active' : ''}`}
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playRoomChord(activeRoom, true);
            }}
            aria-pressed={soundEnabled}
          >
            {soundEnabled ? 'Sound On' : 'Sound'}
          </button>

          <button
            id="open-cv-btn"
            type="button"
            className="hairline-action"
            onClick={() => {
              setInspectKey(null);
              setFloorPlanOpen(false);
              setCvOpen(true);
              playArtTone(392, soundEnabled);
            }}
          >
            <span className="cv-label-full">Catalogue CV</span>
            <span className="cv-label-short">CV</span>
          </button>
        </div>
      </header>

      {/* Main Monumental Exhibition Stage */}
      <main className="exhibition-stage" aria-live="polite">
        <section className="room-spread">
          {/* Left: Pre-mounted Unboxed Fine-Art Crossfade Stack */}
          <div
            className={`artwork-zone${activeRoom === 0 ? ' is-portrait-zone' : ''}`}
          >
            <div className="artwork-stack">
              {/* Room I — Presence Portrait with 3D glass glazing sheen */}
              <div
                className={`artwork-layer${activeRoom === 0 ? ' is-visible' : ''}`}
                aria-hidden={activeRoom !== 0}
              >
                <div
                  className="museum-frame is-portrait"
                  data-cursor="OPEN"
                  onClick={() => setInspectKey('portrait')}
                  style={{
                    ...glazingStyle,
                    transform: `perspective(1200px) rotateY(${parallax.x * 0.25}deg) rotateX(${parallax.y * -0.25}deg) translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.45}px, 0)`,
                  }}
                >
                  <div className="museum-plate-wrap">
                    <img
                      src={ASSETS.profileImg}
                      alt="Monumental portrait of Prathamjeet 'Ishu' Singh"
                      className="museum-plate-img"
                    />
                    <span className="museum-glazing-sheen" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Room II — The Agentic Loom Sculpture */}
              <div
                className={`artwork-layer${activeRoom === 1 ? ' is-visible' : ''}`}
                aria-hidden={activeRoom !== 1}
              >
                <div
                  className="museum-frame is-landscape"
                  data-cursor="PLUCK"
                  onClick={() => handlePluckAgent((loomAgentIndex + 1) % LOOM_AGENTS.length)}
                  style={{
                    ...glazingStyle,
                    transform: `translate3d(${parallax.x * -0.55}px, ${parallax.y * -0.55}px, 0)`,
                  }}
                >
                  <div className="museum-plate-wrap">
                    <img
                      src={ASSETS.loomArt}
                      alt="Tensioned brass gold wire and cobalt silk kinetic loom sculpture representing PwC Agentic AI orchestration"
                      className="museum-plate-img"
                    />
                    <span className="museum-glazing-sheen" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Room III — The Glass Citadel (Click to fire Acunetix deflection burst!) */}
              <div
                className={`artwork-layer${activeRoom === 2 ? ' is-visible' : ''}`}
                aria-hidden={activeRoom !== 2}
              >
                <div
                  className="museum-frame is-landscape"
                  data-cursor="PULSE"
                  onClick={handleCitadelPulse}
                  style={{
                    ...glazingStyle,
                    transform: `translate3d(${parallax.x * -0.55}px, ${parallax.y * -0.55}px, 0)`,
                  }}
                >
                  <div className="museum-plate-wrap">
                    <img
                      src={ASSETS.secopsArt}
                      alt="Smoked optical glass and brushed steel fortress prism representing EY 10x Firewall and Acunetix SecOps"
                      className="museum-plate-img"
                    />
                    <span className="museum-glazing-sheen" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Room IV — Monumental Floating 3D Architectural Monolith */}
              <div
                className={`artwork-layer${activeRoom === 3 ? ' is-visible' : ''}`}
                aria-hidden={activeRoom !== 3}
              >
                <SculpturalCube
                  soundEnabled={soundEnabled}
                  permuteSignal={cubePermuteSignal}
                  solveSignal={cubeSolveSignal}
                  onNotationChange={setCubeNotation}
                  onSolvingChange={setCubeSolving}
                />
              </div>

              {/* Room V — Atlanta Horizon Swiss Lithograph */}
              <div
                className={`artwork-layer${activeRoom === 4 ? ' is-visible' : ''}`}
                aria-hidden={activeRoom !== 4}
              >
                <div
                  className="museum-frame is-horizon"
                  style={{
                    ...glazingStyle,
                    transform: `translate3d(${parallax.x * -0.45}px, ${parallax.y * -0.45}px, 0)`,
                  }}
                >
                  <div className="museum-plate-wrap">
                    <img
                      src={ASSETS.atlantaArt}
                      alt="Minimalist Swiss risograph lithograph of the Atlanta skyline"
                      className="museum-plate-img"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="artwork-medium-note">
              <span>{room.medium}</span>
              <span>FIG. 0{activeRoom + 1}</span>
            </div>
          </div>

          {/* Right: Curatorial Wall Typography & Sculptural Interactions */}
          <div key={room.roman} className="curatorial-wall">
            <div className="room-catalogue">{room.catalogue}</div>

            <h1 className={`exhibit-title ${titleAccentClass}`}>
              {room.titleLine1}{' '}
              <em>{room.titleAccent}</em>
              {room.titleLine2 ? (
                <>
                  <br />
                  {room.titleLine2}
                </>
              ) : null}
            </h1>

            <p className="exhibit-statement">{room.statement}</p>

            {/* Room II: Interactive 4-Agent Antique Brass Harmonic Pins */}
            {activeRoom === 1 && (
              <div className="loom-pins-wrap">
                <div className="loom-pins-row" role="tablist" aria-label="Agentic Loom nodes">
                  {LOOM_AGENTS.map((agent, idx) => (
                    <button
                      key={agent.code}
                      id={`loom-pin-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={loomAgentIndex === idx}
                      className={`loom-pin-btn${loomAgentIndex === idx ? ' is-selected' : ''}`}
                      data-cursor="PLUCK"
                      onClick={() => handlePluckAgent(idx)}
                    >
                      <span className="loom-pin-dot" aria-hidden="true" />
                      <span>{agent.code} {agent.name}</span>
                    </button>
                  ))}
                </div>
                <p className="loom-pin-whisper">{activeAgent.note}</p>
              </div>
            )}

            <div className="exhibit-figures">
              {displayedMetrics.map((m) => (
                <div key={m.label} className="figure-item">
                  <span className="figure-value">{m.value}</span>
                  <span className="figure-label">{m.label}</span>
                </div>
              ))}
            </div>

            {/* Room-specific minimal sculptural controls */}
            {activeRoom === 0 && (
              <div className="room1-footer-row">
                <div className="exhibit-actions">
                  <button
                    id="enter-exhibition-btn"
                    type="button"
                    className="gallery-cta-line"
                    onClick={() => goToRoom(1)}
                  >
                    Enter Room II · The Loom →
                  </button>
                  <button
                    id="curator-notes-btn"
                    type="button"
                    className="gallery-subtle-line"
                    onClick={() => setInspectKey(room.inspectorKey)}
                  >
                    Curator Notes
                  </button>
                </div>
                <SignatureStroke />
              </div>
            )}

            {activeRoom === 1 && (
              <div className="exhibit-actions">
                <div className="loom-balance" role="group" aria-label="Loom orchestration mode">
                  <button
                    id="loom-manual-btn"
                    type="button"
                    className={`loom-mode-btn${!loomAgentic ? ' is-active' : ''}`}
                    onClick={() => {
                      setLoomAgentic(false);
                      playArtTone(261.63, soundEnabled);
                    }}
                  >
                    Manual · 14d
                  </button>
                  <span className="loom-divider" aria-hidden="true" />
                  <button
                    id="loom-agentic-btn"
                    type="button"
                    className={`loom-mode-btn${loomAgentic ? ' is-active' : ''}`}
                    onClick={() => {
                      setLoomAgentic(true);
                      playHarpPluck(loomAgentIndex, soundEnabled);
                    }}
                  >
                    Agentic Loom · 9.5d
                  </button>
                </div>

                <button
                  id="curator-notes-btn"
                  type="button"
                  className="gallery-subtle-line"
                  onClick={() => setInspectKey(room.inspectorKey)}
                >
                  Curator Notes
                </button>
              </div>
            )}

            {activeRoom === 2 && (
              <div className="exhibit-actions">
                <button
                  id="citadel-pulse-btn"
                  type="button"
                  className="gallery-cta-line"
                  data-cursor="PULSE"
                  onClick={handleCitadelPulse}
                >
                  Send Scan Pulse {scanCount > 0 ? `(0${scanCount})` : '✦'}
                </button>
                <button
                  id="curator-notes-btn"
                  type="button"
                  className="gallery-subtle-line"
                  onClick={() => setInspectKey(room.inspectorKey)}
                >
                  SecOps Dossier
                </button>
                <button
                  type="button"
                  className="gallery-subtle-line"
                  onClick={() => goToRoom(3)}
                >
                  Next · Permutation →
                </button>
              </div>
            )}

            {activeRoom === 3 && (
              <div className="exhibit-actions">
                <button
                  id="cube-permute-btn"
                  type="button"
                  className="gallery-subtle-line"
                  onClick={() => setCubePermuteSignal((s) => s + 1)}
                >
                  Permute
                </button>
                <button
                  id="cube-solve-btn"
                  type="button"
                  className="gallery-cta-line"
                  onClick={() => setCubeSolveSignal((s) => s + 1)}
                >
                  Harmonic Solve
                </button>
                <span className="cube-state-whisper">{cubeNotation}</span>
                <a
                  href={PROFILE.rubiksRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gallery-subtle-line"
                >
                  3D Build ↗
                </a>
                <button
                  id="curator-notes-btn"
                  type="button"
                  className="gallery-subtle-line"
                  onClick={() => setInspectKey(room.inspectorKey)}
                >
                  Papers
                </button>
              </div>
            )}

            {activeRoom === 4 && (
              <div className="exhibit-actions">
                <button
                  id="horizon-copy-email-btn"
                  type="button"
                  className="gallery-cta-line"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? '✓ Email Copied' : 'Copy Email'}
                </button>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="gallery-subtle-line"
                >
                  Mail ↗
                </a>
                <a
                  href={PROFILE.ishionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gallery-subtle-line"
                >
                  Ishion ↗
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gallery-subtle-line"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gallery-subtle-line"
                >
                  GitHub ↗
                </a>
                <button
                  id="curator-notes-btn"
                  type="button"
                  className="gallery-subtle-line"
                  onClick={() => setInspectKey(room.inspectorKey)}
                >
                  Stack
                </button>
                {skyStrokeCount > 0 && (
                  <button
                    id="clear-sky-btn"
                    type="button"
                    className="gallery-subtle-line"
                    onClick={() => setClearSkySignal((s) => s + 1)}
                  >
                    Clear Sky
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Bottom Whisper-Thin Exhibition Floor Guide */}
      <nav className="floor-guide" aria-label="Exhibition rooms">
        <div className="floor-rooms">
          {ROOMS.map((r) => (
            <button
              key={r.roman}
              id={`room-nav-${r.index}`}
              type="button"
              className={`floor-room-btn${activeRoom === r.index ? ' is-active' : ''}`}
              onClick={() => goToRoom(r.index)}
              aria-current={activeRoom === r.index ? 'page' : undefined}
            >
              <span className="roman">{r.roman}</span>
              <span className="room-name-text">{r.navLabel}</span>
            </button>
          ))}
        </div>

        <div className="floor-arrows">
          <span className="scroll-whisper">Scroll · ← → · G Index</span>
          <button
            id="room-prev-btn"
            type="button"
            className="floor-arrow-btn"
            disabled={activeRoom === 0}
            onClick={() => goToRoom(activeRoom - 1)}
            aria-label="Previous exhibition room"
          >
            ←
          </button>
          <button
            id="room-next-btn"
            type="button"
            className="floor-arrow-btn"
            disabled={activeRoom === ROOMS.length - 1}
            onClick={() => goToRoom(activeRoom + 1)}
            aria-label="Next exhibition room"
          >
            →
          </button>
        </div>
      </nav>

      {/* 5-Plate Exhibition Floor Plan Contact Sheet */}
      <FloorPlanOverlay
        isOpen={floorPlanOpen}
        activeRoom={activeRoom}
        onSelectRoom={goToRoom}
        onClose={() => setFloorPlanOpen(false)}
      />

      {/* Curatorial Dossier Drawer */}
      <ArtifactInspector
        artifactId={inspectKey}
        onClose={() => setInspectKey(null)}
      />

      {/* Catalogue / Executive Resume Drawer */}
      <QuickCVSheet
        isOpen={cvOpen}
        onClose={() => setCvOpen(false)}
        copiedEmail={copiedEmail}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}

export default App;