import React from 'react';
import { ASSETS, ROOMS } from '../data/portfolioData';

const ROOM_THUMBS = [
  { type: 'img', src: ASSETS.profileImg, alt: 'Room I — Presence portrait', pos: 'center 16%' },
  { type: 'img', src: ASSETS.loomArt, alt: 'Room II — The Agentic Loom sculpture', pos: 'center' },
  { type: 'img', src: ASSETS.secopsArt, alt: 'Room III — The Glass Citadel fortress', pos: 'center' },
  { type: 'cube', alt: 'Room IV — 3D Rubik’s Monolith' },
  { type: 'img', src: ASSETS.atlantaArt, alt: 'Room V — Atlanta Horizon lithograph', pos: 'center' },
];

const FloorPlanOverlay = ({ isOpen, activeRoom, onSelectRoom, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      id="floor-plan-overlay"
      className="floorplan-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Exhibition Floor Plan — Five Living Works"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="floorplan-shell">
        <div className="floorplan-top">
          <div>
            <div className="drawer-eyebrow">EXHIBITION CONTACT SHEET · PRESS G TO TOGGLE</div>
            <h2 className="floorplan-heading">
              Five Living <em>Works</em>
            </h2>
          </div>
          <button
            id="floorplan-close-btn"
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
          >
            Close ✕
          </button>
        </div>

        <div className="floorplan-grid">
          {ROOMS.map((r, idx) => {
            const thumb = ROOM_THUMBS[idx];
            const isActive = idx === activeRoom;
            return (
              <button
                key={r.roman}
                id={`floorplan-room-${idx}`}
                type="button"
                className={`floorplan-plate${isActive ? ' is-current' : ''}`}
                data-cursor="OPEN"
                onClick={() => {
                  onSelectRoom(idx);
                  onClose();
                }}
              >
                <div className="floorplan-media">
                  {thumb.type === 'img' ? (
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      style={{ objectPosition: thumb.pos }}
                    />
                  ) : (
                    <div className="floorplan-cube-preview" aria-hidden="true">
                      <div className="fp-cube-grid">
                        <span style={{ background: '#1C5FA0' }} />
                        <span style={{ background: '#C98A36' }} />
                        <span style={{ background: '#ECE4D6' }} />
                        <span style={{ background: '#8E1E2E' }} />
                        <span style={{ background: '#286E65' }} />
                        <span style={{ background: '#1C5FA0' }} />
                        <span style={{ background: '#ECE4D6' }} />
                        <span style={{ background: '#8E1E2E' }} />
                        <span style={{ background: '#C98A36' }} />
                      </div>
                    </div>
                  )}
                  <span className="floorplan-roman">{r.roman}</span>
                </div>

                <div className="floorplan-meta">
                  <div className="floorplan-title">
                    {r.titleLine1} <em>{r.titleAccent}</em> {r.titleLine2}
                  </div>
                  <div className="floorplan-metric">
                    {r.metrics[0].value} · {r.metrics[0].label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FloorPlanOverlay;
