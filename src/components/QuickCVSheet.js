import React from 'react';
import { PROFILE, RESUME_SUMMARY } from '../data/portfolioData';

const QuickCVSheet = ({ isOpen, onClose, copiedEmail, onCopyEmail }) => {
  if (!isOpen) return null;

  return (
    <div
      id="quick-cv-backdrop"
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Ishu Singh Executive Resume"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="inspector-drawer cv-drawer">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow">10-SECOND EXECUTIVE RESUME · 2026</div>
            <h2 className="drawer-title">{PROFILE.formalName}</h2>
            <p className="drawer-subtitle">
              {PROFILE.location} · {PROFILE.citizenship}
            </p>
          </div>
          <button
            id="cv-close-btn"
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
          >
            Close ✕
          </button>
        </div>

        <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--ink-soft)' }}>
          {PROFILE.bioShort}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <button
            type="button"
            className="drawer-cta"
            onClick={onCopyEmail}
          >
            {copiedEmail ? '✓ Email Copied' : `Copy ${PROFILE.email}`}
          </button>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-close-btn"
            style={{ padding: '10px 14px' }}
          >
            LinkedIn ↗
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-close-btn"
            style={{ padding: '10px 14px' }}
          >
            GitHub ↗
          </a>
          <button
            type="button"
            className="drawer-close-btn"
            style={{ padding: '10px 14px' }}
            onClick={() => window.print()}
          >
            Print / PDF
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {RESUME_SUMMARY.experience.map((job) => (
            <div key={job.company} className="cv-role-block">
              <div className="cv-role-top">
                <span className="cv-company">{job.company}</span>
                <span className="cv-dates">{job.dates}</span>
              </div>
              <div className="cv-role-title">{job.role}</div>
              <ul className="drawer-bullets">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          {Object.entries(RESUME_SUMMARY.skills).map(([key, val]) => (
            <div key={key} className="cv-skill-row">
              <span className="cv-skill-key">{key}</span>
              <span style={{ color: 'var(--ink)', lineHeight: 1.5 }}>{val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickCVSheet;
