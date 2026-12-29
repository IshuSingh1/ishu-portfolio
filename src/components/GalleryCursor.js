import React, { useEffect, useRef, useState } from 'react';

/**
 * Whisper-thin antique-gold museum ring cursor for fine pointer devices.
 * Smoothly trails pointer movement and reveals subtle single-word prompts
 * (`ORBIT`, `PULSE`, `PLUCK`, `PAINT`, `OPEN`) over interactive gallery elements.
 */
const GalleryCursor = () => {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    let rafId = 0;
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { x: target.x, y: target.y };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      const isControl = e.target?.closest?.(
        'button:not([data-cursor]), a:not([data-cursor]), .gallery-header, .floor-guide, .sheet-backdrop, .floorplan-backdrop:not([data-cursor])'
      );
      const zone = e.target?.closest?.('[data-cursor]');
      const rawLabel = zone ? zone.getAttribute('data-cursor') || '' : '';
      const nextLabel = isControl && rawLabel === 'PAINT' ? '' : rawLabel;
      setLabel(nextLabel);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      current.x += (target.x - current.x) * 0.19;
      current.y += (target.y - current.y) * 0.19;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className={`museum-cursor-ring${visible ? ' is-visible' : ''}${label ? ' has-label' : ''}`}
        aria-hidden="true"
      >
        {label && <span className="museum-cursor-label">{label}</span>}
      </div>
      <div
        ref={dotRef}
        className={`museum-cursor-dot${visible && !label ? ' is-visible' : ''}`}
        aria-hidden="true"
      />
    </>
  );
};

export default GalleryCursor;
