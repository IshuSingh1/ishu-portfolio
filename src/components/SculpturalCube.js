import React, { useEffect, useRef, useState } from 'react';
import { playArtTone } from '../utils/tactileSound';

// Curated Bauhaus / Museum pigment palette matching the exhibition
const FACE_PIGMENTS = {
  front: '#1C5FA0',  // Royal Cerulean
  right: '#8E1E2E',  // Velvet Oxblood
  back: '#286E65',   // Patina Verdigris
  left: '#C98A36',   // Burnished Ochre
  top: '#ECE4D6',    // Archival Gesso Ivory
  bottom: '#1C283C', // Deep Prussian Navy
};

const FACES = ['front', 'right', 'back', 'left', 'top', 'bottom'];
const PALETTE = Object.values(FACE_PIGMENTS);

const solvedState = () =>
  FACES.reduce((acc, k) => {
    acc[k] = Array(9).fill(FACE_PIGMENTS[k]);
    return acc;
  }, {});

const permutedState = () =>
  FACES.reduce((acc, k) => {
    acc[k] = Array.from({ length: 9 }, (_, i) =>
      i === 4 ? FACE_PIGMENTS[k] : PALETTE[Math.floor(Math.random() * PALETTE.length)]
    );
    return acc;
  }, {});

// Rotate a single face's outer ring & cycle adjacent strip for tactile face-click turns
const applyQuarterTurn = (prev, faceKey) => {
  const next = {};
  FACES.forEach((f) => {
    next[f] = [...prev[f]];
  });
  const f = prev[faceKey];
  next[faceKey] = [f[6], f[3], f[0], f[7], f[4], f[1], f[8], f[5], f[2]];

  const ringOrder = ['front', 'right', 'back', 'left'];
  const idx = ringOrder.indexOf(faceKey);
  if (idx !== -1) {
    const a = ringOrder[(idx + 1) % 4];
    const b = ringOrder[(idx + 2) % 4];
    const c = ringOrder[(idx + 3) % 4];
    [0, 3, 6].forEach((pos) => {
      const tmp = next[a][pos];
      next[a][pos] = next[b][pos];
      next[b][pos] = next[c][pos];
      next[c][pos] = prev.top[pos];
      next.top[pos] = tmp;
    });
  } else {
    [0, 1, 2].forEach((pos) => {
      const tmp = next.front[pos];
      next.front[pos] = next.right[pos];
      next.right[pos] = next.back[pos];
      next.back[pos] = next.left[pos];
      next.left[pos] = tmp;
    });
  }
  return next;
};

const HARMONIC_STEPS = [
  { notation: 'DEPTH 04 · R', dx: -16, dy: 48, pitch: 329.63 },
  { notation: "DEPTH 03 · U'", dx: 22, dy: -64, pitch: 392.0 },
  { notation: 'DEPTH 02 · F2', dx: -26, dy: 82, pitch: 440.0 },
  { notation: "DEPTH 01 · L'", dx: 18, dy: -56, pitch: 493.88 },
  { notation: 'DEPTH 00 · HARMONIC', dx: -24, dy: -36, pitch: 523.25 },
];

const SculpturalCube = ({
  soundEnabled,
  permuteSignal,
  solveSignal,
  onNotationChange,
  onSolvingChange,
}) => {
  const [tiles, setTiles] = useState(solvedState);
  const [rot, setRot] = useState({ x: -24, y: -36 });
  const [isGliding, setIsGliding] = useState(false);

  const timersRef = useRef([]);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    originX: -24,
    originY: -36,
  });

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  // Gentle ambient sculptural levitation drift when idle
  useEffect(() => {
    const id = setInterval(() => {
      if (!dragRef.current.active) {
        setRot((prev) => ({ x: prev.x, y: prev.y + 0.16 }));
      }
    }, 32);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (permuteSignal === 0) return;
    clearTimers();
    onSolvingChange?.(false);
    setIsGliding(true);
    setTiles(permutedState());
    setRot((prev) => ({ x: -28 + (Math.random() * 26 - 13), y: prev.y + 125 }));
    onNotationChange?.('DEPTH 05 · PERMUTED');
    playArtTone(293.66, soundEnabled);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [permuteSignal]);

  useEffect(() => {
    if (solveSignal === 0) return;
    clearTimers();
    onSolvingChange?.(true);
    setIsGliding(true);
    HARMONIC_STEPS.forEach((step, idx) => {
      const id = setTimeout(() => {
        onNotationChange?.(step.notation);
        playArtTone(step.pitch, soundEnabled);
        if (idx === HARMONIC_STEPS.length - 1) {
          setTiles(solvedState());
          setRot({ x: step.dx, y: step.dy });
          onSolvingChange?.(false);
        } else {
          setRot((prev) => ({
            x: Math.max(-68, Math.min(68, prev.x + step.dx * 0.45)),
            y: prev.y + step.dy,
          }));
          setTiles((prev) => {
            const next = {};
            FACES.forEach((fk) => {
              next[fk] = prev[fk].map((col, ti) =>
                ti <= idx * 2 + 1 ? FACE_PIGMENTS[fk] : col
              );
            });
            return next;
          });
        }
      }, idx * 270);
      timersRef.current.push(id);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solveSignal]);

  const handlePointerDown = (e) => {
    clearTimers();
    onSolvingChange?.(false);
    setIsGliding(false);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      originX: rot.x,
      originY: rot.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
      dragRef.current.moved = true;
    }
    setRot({
      x: Math.max(-145, Math.min(145, dragRef.current.originX - dy * 0.6)),
      y: dragRef.current.originY + dx * 0.72,
    });
  };

  const handlePointerUp = (e) => {
    dragRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handleFaceTwist = (faceKey) => {
    if (dragRef.current.moved) return;
    setIsGliding(true);
    setTiles((prev) => applyQuarterTurn(prev, faceKey));
    setRot((prev) => ({ x: prev.x + 8, y: prev.y + 34 }));
    onNotationChange?.(`TURN · ${faceKey.toUpperCase()} 90°`);
    playArtTone(369.99, soundEnabled);
  };

  return (
    <div
      className="sculpture-cube-stage"
      data-cursor="ORBIT"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="region"
      aria-label="Interactive 3D architectural Rubik's sculpture — drag to orbit or tap any face to turn"
    >
      <div className="sculpture-floor-glow" aria-hidden="true" />
      <div
        className={`sculpture-cube${isGliding ? ' is-gliding' : ''}`}
        style={{
          transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
        }}
      >
        {FACES.map((faceKey) => (
          <div
            key={faceKey}
            className={`sc-face sc-${faceKey}`}
            onClick={() => handleFaceTwist(faceKey)}
          >
            {tiles[faceKey].map((color, idx) => (
              <span
                key={idx}
                className="sc-tile"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SculpturalCube;
