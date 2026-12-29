import React, { useEffect, useState } from 'react';

const GalleryCurtain = () => {
  const [stage, setStage] = useState('enter'); // 'enter' | 'exit' | 'done'

  useEffect(() => {
    const t1 = setTimeout(() => setStage('exit'), 920);
    const t2 = setTimeout(() => setStage('done'), 1620);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (stage === 'done') return null;

  return (
    <div
      className={`gallery-curtain${stage === 'exit' ? ' is-exiting' : ''}`}
      onClick={() => setStage('done')}
      role="presentation"
    >
      <div className="curtain-inner">
        <span className="curtain-kicker">SOLO EXHIBITION · 2026</span>
        <div className="curtain-title">
          Ishu <em>Singh</em>
        </div>
        <div className="curtain-rule" />
        <span className="curtain-sub">Five Living Works</span>
      </div>
    </div>
  );
};

export default GalleryCurtain;
