import React, { useState } from 'react';
import { INSPECTOR_CONTENT, PROFILE } from '../data/portfolioData';

const INITIAL_ISHION_TASKS = [
  { id: 'k1', title: 'SpecKit federal SOM flow', lane: 0 },
  { id: 'k2', title: 'Now Assist triage skill', lane: 1 },
  { id: 'k3', title: 'Acunetix SecOps spoke', lane: 1 },
  { id: 'k4', title: 'Live Firebase sync', lane: 2 },
];

const LANES = ['Backlog', 'In Flight', 'Shipped'];

const DISPATCH_TOPICS = [
  {
    id: 'fde',
    label: 'Forward Deployed AI',
    subject: 'Opportunity: Forward Deployed / Agentic AI Engineering',
    body: 'Hi Ishu,\n\nI just walked through your Five Living Works exhibition and would love to discuss an AI / Forward Deployed Engineering role.\n\nBest,',
  },
  {
    id: 'sn',
    label: 'ServiceNow Architecture',
    subject: 'ServiceNow & Now Assist Architecture Inquiry',
    body: 'Hi Ishu,\n\nLoved your exhibition—especially The Agentic Loom and Glass Citadel. Would love to connect about ServiceNow architecture.\n\nBest,',
  },
  {
    id: 'build',
    label: 'Collaborate',
    subject: 'Let’s Build Something Together',
    body: 'Hi Ishu,\n\nJust explored your Five Living Works portfolio and wanted to connect on a creative/AI build.\n\nBest,',
  },
];

const ArtifactInspector = ({ artifactId, onClose }) => {
  const [tasks, setTasks] = useState(INITIAL_ISHION_TASKS);
  const [topicId, setTopicId] = useState(DISPATCH_TOPICS[0].id);

  if (!artifactId) return null;
  const item = INSPECTOR_CONTENT[artifactId];
  if (!item) return null;

  const advanceTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, lane: (t.lane + 1) % 3 } : t))
    );
  };

  const activeTopic =
    DISPATCH_TOPICS.find((d) => d.id === topicId) || DISPATCH_TOPICS[0];
  const mailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    activeTopic.subject
  )}&body=${encodeURIComponent(activeTopic.body)}`;

  return (
    <div
      id="artifact-inspector-backdrop"
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="inspector-drawer">
        <div className="drawer-header">
          <div>
            <div className="drawer-eyebrow">{item.eyebrow}</div>
            <h2 className="drawer-title">{item.title}</h2>
            <p className="drawer-subtitle">{item.subtitle}</p>
          </div>
          <button
            id="inspector-close-btn"
            type="button"
            className="drawer-close-btn"
            onClick={onClose}
          >
            Close ✕
          </button>
        </div>

        <div className="drawer-stats-row">
          {item.stats.map((stat) => (
            <div key={stat.label} className="drawer-stat-cell">
              <div className="drawer-stat-val">{stat.value}</div>
              <div className="drawer-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <ul className="drawer-bullets">
          {item.highlights.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>

        {/* Interactive Ishion Mini-Board & Quick Dispatch inside Room V Dossier */}
        {artifactId === 'pass' && (
          <>
            <div className="drawer-interactive-block">
              <div className="drawer-eyebrow" style={{ marginBottom: '10px' }}>
                ISHION · TAP ANY CARD TO ADVANCE LANE
              </div>
              <div className="drawer-mini-kanban">
                {LANES.map((laneTitle, laneIdx) => {
                  const laneTasks = tasks.filter((t) => t.lane === laneIdx);
                  return (
                    <div key={laneTitle} className="drawer-mini-lane">
                      <div className="drawer-mini-lane-head">
                        <span>{laneTitle}</span>
                        <span>0{laneTasks.length}</span>
                      </div>
                      {laneTasks.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className="drawer-mini-card"
                          onClick={() => advanceTask(t.id)}
                        >
                          {t.title}
                        </button>
                      ))}
                      {laneTasks.length === 0 && (
                        <span className="drawer-mini-empty">Clear</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="drawer-interactive-block">
              <div className="drawer-eyebrow" style={{ marginBottom: '10px' }}>
                QUICK NOTE COMPOSER · PICK A TOPIC
              </div>
              <div className="drawer-topic-row">
                {DISPATCH_TOPICS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={`drawer-topic-btn${topicId === d.id ? ' is-active' : ''}`}
                    onClick={() => setTopicId(d.id)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
              <a href={mailHref} className="drawer-cta" style={{ marginTop: '12px' }}>
                Draft Email: {activeTopic.label} ↗
              </a>
            </div>
          </>
        )}

        <div className="drawer-tags">
          {item.tags.map((tag) => (
            <span key={tag} className="drawer-tag">
              {tag}
            </span>
          ))}
        </div>

        {item.link && (
          <a
            href={item.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-cta"
          >
            {item.link.label}
          </a>
        )}
      </div>
    </div>
  );
};

export default ArtifactInspector;
