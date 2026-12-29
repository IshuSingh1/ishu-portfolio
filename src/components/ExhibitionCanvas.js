import React, { useEffect, useRef } from 'react';

/**
 * Full-bleed 60fps real-time interactive generative artwork canvas.
 * Morphs seamlessly across all 5 exhibition rooms:
 *   Room I   — Celestial gold-leaf astrolabe arcs, halogen dust motes & dissolving brush trail
 *   Room II  — 44 interactive silk threads that bow near cursor & carry traveling brass agent pulses
 *   Room III — Refractive SecOps glass barrier deflecting live & triggered Acunetix anomaly waves
 *   Room IV  — Mathematical orbit rings accelerating during AAAI Harmonic Solve
 *   Room V   — Horizon sun ripples + persistent drag-to-paint gold-leaf sky calligraphy
 */
const ExhibitionCanvas = ({
  activeRoom,
  lighting,
  loomAgentic,
  loomAgentIndex,
  loomPulseSignal,
  citadelPulseSignal,
  cubeSolving,
  clearSkySignal,
  onSkyStrokeCount,
}) => {
  const canvasRef = useRef(null);
  const pointerRef = useRef({
    x: 0.5,
    y: 0.5,
    vx: 0,
    vy: 0,
    down: false,
    trails: [],
  });
  const stateRef = useRef({
    activeRoom,
    lighting,
    loomAgentic,
    loomAgentIndex,
    cubeSolving,
  });

  // Live event queues inside animation loop
  const loomWavesRef = useRef([]);
  const citadelShocksRef = useRef([]);
  const skyStrokesRef = useRef([]);
  const activeSkyStrokeRef = useRef(null);

  useEffect(() => {
    stateRef.current = {
      activeRoom,
      lighting,
      loomAgentic,
      loomAgentIndex,
      cubeSolving,
    };
  }, [activeRoom, lighting, loomAgentic, loomAgentIndex, cubeSolving]);

  // Trigger a luminous harmonic ripple wave across Room II's loom threads
  useEffect(() => {
    if (loomPulseSignal === 0) return;
    loomWavesRef.current.push({
      progress: 0,
      band: loomAgentIndex,
      life: 1,
    });
  }, [loomPulseSignal, loomAgentIndex]);

  // Trigger a 360-degree Acunetix vulnerability scan burst + refractive shield ripple in Room III
  useEffect(() => {
    if (citadelPulseSignal === 0) return;
    citadelShocksRef.current.push({
      progress: 0,
      life: 1,
      shards: Array.from({ length: 28 }, (_, i) => ({
        angle: (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.14,
        offset: Math.random() * 0.16,
      })),
    });
  }, [citadelPulseSignal]);

  // Clear user-painted Room V sky strokes
  useEffect(() => {
    if (clearSkySignal === 0) return;
    skyStrokesRef.current = [];
    activeSkyStrokeRef.current = null;
    onSkyStrokeCount?.(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clearSkySignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let ctx = null;
    try {
      ctx = canvas.getContext('2d');
    } catch {
      ctx = null;
    }
    if (!ctx) return;

    let rafId = 0;
    let t = 0;

    // Gentle floating gallery halogen dust motes (subtle & refined)
    const motes = Array.from({ length: 18 }, (_, i) => ({
      x: (i * 0.173 + 0.08) % 1,
      y: (i * 0.291 + 0.11) % 1,
      r: 0.9 + (i % 3) * 0.55,
      dx: ((i % 2 === 0 ? 1 : -1) * (0.00012 + (i % 4) * 0.00005)),
      dy: -0.00014 - (i % 3) * 0.00005,
      phase: i * 0.9,
    }));

    // Ambient anomaly rays for Room III
    const rays = Array.from({ length: 24 }, (_, i) => ({
      angle: (i / 24) * Math.PI * 2,
      dist: 0.25 + (i % 5) * 0.14,
      speed: 0.0022 + (i % 4) * 0.0007,
    }));

    const onPointerDown = (e) => {
      if (stateRef.current.activeRoom !== 4) return;
      if (e.target.closest('button, a, .sheet-backdrop, .gallery-header, .floor-guide')) return;
      pointerRef.current.down = true;
      const stroke = {
        points: [{ x: e.clientX, y: e.clientY }],
        tone: skyStrokesRef.current.length % 2 === 0 ? 'gold' : 'crimson',
      };
      skyStrokesRef.current.push(stroke);
      if (skyStrokesRef.current.length > 24) {
        skyStrokesRef.current.shift();
      }
      activeSkyStrokeRef.current = stroke;
      onSkyStrokeCount?.(skyStrokesRef.current.length);
    };

    const onPointerUp = () => {
      pointerRef.current.down = false;
      activeSkyStrokeRef.current = null;
    };

    const onPointerMove = (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = e.clientX / w;
      const ny = e.clientY / h;
      const p = pointerRef.current;
      p.vx = (nx - p.x) * 28;
      p.vy = (ny - p.y) * 28;
      p.x = nx;
      p.y = ny;

      // Record persistent gold-leaf brush strokes when dragging in Room V
      if (p.down && stateRef.current.activeRoom === 4 && activeSkyStrokeRef.current) {
        const pts = activeSkyStrokeRef.current.points;
        const last = pts[pts.length - 1];
        if (!last || Math.hypot(e.clientX - last.x, e.clientY - last.y) > 4) {
          pts.push({ x: e.clientX, y: e.clientY });
          if (pts.length > 140) pts.shift();
        }
      }

      // Ephemeral calligraphic pointer ribbon in Rooms I & V
      p.trails.push({
        x: e.clientX,
        y: e.clientY,
        life: 1,
      });
      if (p.trails.length > 52) p.trails.shift();
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const render = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth || 1280;
      const h = window.innerHeight || 800;

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      const {
        activeRoom: room,
        lighting: mode,
        loomAgentic: isAgentic,
        cubeSolving: isSolving,
      } = stateRef.current;
      const isDark = mode === 'nocturne';
      const p = pointerRef.current;
      p.vx *= 0.92;
      p.vy *= 0.92;

      t += 0.008;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const gold = isDark ? '213, 166, 90' : '168, 118, 42';
      const cobalt = isDark ? '88, 162, 230' : '28, 95, 160';
      const crimson = isDark ? '201, 73, 87' : '136, 28, 44';
      const chalk = isDark ? '242, 236, 225' : '24, 26, 30';

      const px = p.x * w;
      const py = p.y * h;
      const isCompact = w <= 980;

      // Warm halogen museum spotlight tracking cursor in Nocturne mode
      if (isDark) {
        const spot = ctx.createRadialGradient(px, py, 10, px, py, Math.max(w, h) * 0.44);
        spot.addColorStop(0, 'rgba(255, 236, 198, 0.08)');
        spot.addColorStop(0.5, 'rgba(213, 166, 90, 0.025)');
        spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, w, h);
      }

      // Subtle floating museum dust motes illuminated in light
      motes.forEach((m) => {
        m.x = (m.x + m.dx + 1) % 1;
        m.y = (m.y + m.dy + 1) % 1;
        const glow = 0.25 + 0.45 * (Math.sin(t * 2.2 + m.phase) * 0.5 + 0.5);
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${gold}, ${glow * (isDark ? 0.34 : 0.24)})`;
        ctx.fill();
      });

      // ------------------------------------------------------------------
      // ROOM I (0): PRESENCE — Celestial Gold-Leaf Astrolabe Arcs
      // ------------------------------------------------------------------
      if (room === 0) {
        const cx = (isCompact ? w * 0.5 : w * 0.34) + (p.x - 0.5) * 28;
        const cy = (isCompact ? 260 : h * 0.50) + (p.y - 0.5) * 22;
        const baseR = Math.min(w, h) * (isCompact ? 0.38 : 0.34);

        for (let i = 0; i < 6; i++) {
          const r = baseR * (0.62 + i * 0.17);
          const start = t * (i % 2 === 0 ? 0.35 : -0.28) + i * 1.1;
          const span = Math.PI * (0.65 + (i % 3) * 0.28);
          ctx.beginPath();
          ctx.arc(cx, cy, r, start, start + span);
          ctx.strokeStyle =
            i % 2 === 0
              ? `rgba(${gold}, ${isDark ? 0.25 : 0.26})`
              : `rgba(${cobalt}, ${isDark ? 0.22 : 0.22})`;
          ctx.lineWidth = i === 1 ? 1.4 : 0.85;
          ctx.stroke();

          const tipX = cx + Math.cos(start + span) * r;
          const tipY = cy + Math.sin(start + span) * r;
          ctx.beginPath();
          ctx.arc(tipX, tipY, i === 1 ? 2.6 : 1.8, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${gold}, 0.68)`;
          ctx.fill();
        }
      }

      // ------------------------------------------------------------------
      // ROOM II (1): THE AGENTIC LOOM — 44 Silk Threads + Traveling Waves
      // ------------------------------------------------------------------
      if (room === 1) {
        // Advance triggered agent harmonic waves
        loomWavesRef.current.forEach((wave) => {
          wave.progress += 0.022;
          wave.life = Math.max(0, 1 - wave.progress);
        });
        loomWavesRef.current = loomWavesRef.current.filter((wItem) => wItem.life > 0.01);

        const strandCount = isAgentic ? 44 : 18;
        const speedMult = isAgentic ? 1.55 : 0.45;
        const spreadY = h * 0.72;
        const topY = h * 0.14;

        for (let i = 0; i < strandCount; i++) {
          const ratio = i / Math.max(1, strandCount - 1);
          const y0 = topY + ratio * spreadY;
          const phase = t * speedMult + ratio * Math.PI * 3.2;

          let waveBoost = 0;
          loomWavesRef.current.forEach((wave) => {
            const bandCenter = (wave.band + 0.5) / 4;
            const bandProx = Math.max(0, 1 - Math.abs(ratio - bandCenter) * 2.6);
            waveBoost = Math.max(waveBoost, bandProx * wave.life);
          });

          ctx.beginPath();
          const steps = 32;
          for (let s = 0; s <= steps; s++) {
            const sxRatio = s / steps;
            const sx = sxRatio * w;
            let waveY =
              Math.sin(s * 0.24 + phase) * (isAgentic ? 15 : 7) +
              Math.cos(s * 0.12 - phase * 0.6) * (isAgentic ? 9 : 4);

            // Traveling luminous pulse along the string when an agent pin is plucked
            loomWavesRef.current.forEach((wave) => {
              const frontDist = Math.abs(sxRatio - wave.progress);
              if (frontDist < 0.18) {
                const bandCenter = (wave.band + 0.5) / 4;
                const bandProx = Math.max(0, 1 - Math.abs(ratio - bandCenter) * 2.4);
                waveY +=
                  Math.sin((0.18 - frontDist) * 26) *
                  28 *
                  bandProx *
                  wave.life;
              }
            });

            // Cursor pluck deflection
            const dist = Math.hypot(sx - px, y0 + waveY - py);
            const pull = Math.max(0, 1 - dist / 215);
            const bend = pull * pull * (py - (y0 + waveY)) * 0.65;

            const sy = y0 + waveY + bend;
            if (s === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }

          const isGoldStrand = i % 3 === 0;
          const isCobaltStrand = i % 3 === 1;
          const baseAlpha = isAgentic
            ? isDark
              ? 0.22
              : 0.24
            : isDark
              ? 0.13
              : 0.15;
          const alpha = Math.min(0.85, baseAlpha + waveBoost * 0.52);

          ctx.strokeStyle =
            waveBoost > 0.2
              ? `rgba(${gold}, ${alpha})`
              : isGoldStrand
                ? `rgba(${gold}, ${alpha * 1.25})`
                : isCobaltStrand
                  ? `rgba(${cobalt}, ${alpha * 1.15})`
                  : `rgba(${chalk}, ${alpha * 0.6})`;
          ctx.lineWidth = waveBoost > 0.2 ? 1.85 : isGoldStrand ? 1.1 : 0.75;
          ctx.stroke();
        }
      }

      // ------------------------------------------------------------------
      // ROOM III (2): THE CITADEL — Refractive Shield & Triggered Scan Burst
      // ------------------------------------------------------------------
      if (room === 2) {
        const cx = isCompact ? w * 0.5 : w * 0.34;
        const cy = isCompact ? 225 : h * 0.50;
        const shieldR = Math.min(w, h) * (isCompact ? 0.32 : 0.26);

        [1, 1.28, 1.56].forEach((mult, idx) => {
          ctx.beginPath();
          ctx.arc(cx, cy, shieldR * mult, 0, Math.PI * 2);
          ctx.strokeStyle =
            idx === 0
              ? `rgba(${gold}, ${isDark ? 0.32 : 0.34})`
              : `rgba(${chalk}, ${isDark ? 0.08 : 0.1})`;
          ctx.lineWidth = idx === 0 ? 1.25 : 0.75;
          ctx.stroke();
        });

        // Ambient steady incoming/refracted vectors
        rays.forEach((ray, i) => {
          ray.dist -= ray.speed;
          if (ray.dist < 0.02) ray.dist = 1.05;

          const angle = ray.angle + t * 0.12 + (p.x - 0.5) * 0.45;
          const rOuter = shieldR * (1.05 + ray.dist * 1.45);
          const rInner = Math.max(shieldR * 1.02, rOuter - 74);

          const x1 = cx + Math.cos(angle) * rOuter;
          const y1 = cy + Math.sin(angle) * rOuter;
          const x2 = cx + Math.cos(angle) * rInner;
          const y2 = cy + Math.sin(angle) * rInner;

          const nearShield = rInner <= shieldR * 1.14;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = nearShield
            ? `rgba(${cobalt}, 0.62)`
            : i % 3 === 0
              ? `rgba(${crimson}, 0.34)`
              : `rgba(${gold}, 0.28)`;
          ctx.lineWidth = nearShield ? 1.65 : 1;
          ctx.stroke();
        });

        // Interactive triggered Acunetix 360 Scan Bursts shattering on shield impact!
        citadelShocksRef.current.forEach((shock) => {
          shock.progress += 0.018;
          shock.life = Math.max(0, 1 - shock.progress);

          // Phase 1 (0..0.42): Crimson anomaly burst races inward toward shield
          if (shock.progress < 0.48) {
            const inward = 1 - shock.progress / 0.48;
            shock.shards.forEach((sh) => {
              const rTip = shieldR * (1.02 + Math.max(0, inward + sh.offset) * 1.55);
              const rTail = rTip + 54;
              ctx.beginPath();
              ctx.moveTo(cx + Math.cos(sh.angle) * rTail, cy + Math.sin(sh.angle) * rTail);
              ctx.lineTo(cx + Math.cos(sh.angle) * rTip, cy + Math.sin(sh.angle) * rTip);
              ctx.strokeStyle = `rgba(${crimson}, ${0.72 * (1 - shock.progress)})`;
              ctx.lineWidth = 1.8;
              ctx.stroke();
            });
          }

          // Phase 2 (0.35..1.0): Luminous cobalt & gold refractive shockwave rings expand smoothly
          if (shock.progress >= 0.34) {
            const rippleT = (shock.progress - 0.34) / 0.66;
            const ringR = shieldR * (1.0 + rippleT * 0.95);
            ctx.beginPath();
            ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${cobalt}, ${(1 - rippleT) * 0.72})`;
            ctx.lineWidth = 2.2 * (1 - rippleT) + 0.6;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(cx, cy, shieldR * (1.0 + rippleT * 0.55), 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${gold}, ${(1 - rippleT) * 0.55})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        });
        citadelShocksRef.current = citadelShocksRef.current.filter((s) => s.life > 0.01);
      }

      // ------------------------------------------------------------------
      // ROOM IV (3): THE PERMUTATION — Accelerating Mathematical Orbits
      // ------------------------------------------------------------------
      if (room === 3) {
        const cx = isCompact ? w * 0.5 : w * 0.35;
        const cy = isCompact ? 232 : h * 0.50;
        const rx = Math.min(w, h) * (isCompact ? 0.36 : 0.32);
        const speedBoost = isSolving ? 4.2 : 1;

        for (let i = 0; i < 4; i++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(
            t * speedBoost * (0.14 + i * 0.04) * (i % 2 === 0 ? 1 : -1) +
              (p.x - 0.5) * 0.5
          );
          ctx.scale(1, 0.36 + i * 0.16);
          const orbitR = rx * (0.68 + i * 0.16);
          ctx.beginPath();
          ctx.arc(0, 0, orbitR, 0, Math.PI * 2);
          ctx.strokeStyle =
            i % 2 === 0
              ? `rgba(${cobalt}, ${isSolving ? 0.46 : 0.26})`
              : `rgba(${gold}, ${isSolving ? 0.46 : 0.26})`;
          ctx.lineWidth = isSolving ? 1.45 : 1;
          ctx.stroke();

          // Orbiting phase bead
          const beadA = t * speedBoost * (0.9 + i * 0.3);
          ctx.beginPath();
          ctx.arc(Math.cos(beadA) * orbitR, Math.sin(beadA) * orbitR, isSolving ? 3.2 : 2, 0, Math.PI * 2);
          ctx.fillStyle = i % 2 === 0 ? `rgba(${cobalt}, 0.8)` : `rgba(${gold}, 0.8)`;
          ctx.fill();
          ctx.restore();
        }
      }

      // ------------------------------------------------------------------
      // ROOM V (4): THE HORIZON — Ripples + Interactive User Sky Calligraphy
      // ------------------------------------------------------------------
      if (room === 4) {
        const cx = isCompact ? w * 0.5 : w * 0.34;
        const cy = isCompact ? 245 : h * 0.58;
        for (let i = 1; i <= 7; i++) {
          const pulse = Math.sin(t * 0.9 - i * 0.45) * 8;
          const r = i * Math.min(w, h) * 0.085 + pulse;
          ctx.beginPath();
          ctx.arc(cx, cy, Math.max(10, r), Math.PI, Math.PI * 2);
          ctx.strokeStyle =
            i % 2 === 0
              ? `rgba(${gold}, ${isDark ? 0.23 : 0.27})`
              : `rgba(${crimson}, ${isDark ? 0.18 : 0.22})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Render visitor's painted gold-leaf & terracotta sky ribbons
        skyStrokesRef.current.forEach((stroke) => {
          const pts = stroke.points;
          if (pts.length < 2) return;
          for (let i = 1; i < pts.length; i++) {
            const ratio = i / pts.length;
            const taper = Math.sin(ratio * Math.PI);
            ctx.beginPath();
            ctx.moveTo(pts[i - 1].x, pts[i - 1].y);
            ctx.lineTo(pts[i].x, pts[i].y);
            ctx.strokeStyle =
              stroke.tone === 'gold'
                ? `rgba(${gold}, ${isDark ? 0.62 : 0.52})`
                : `rgba(${crimson}, ${isDark ? 0.52 : 0.44})`;
            ctx.lineWidth = 0.8 + taper * 3.4;
            ctx.lineCap = 'round';
            ctx.stroke();
          }
        });
      }

      // Ephemeral calligraphic pointer ribbon (Rooms I & V)
      if ((room === 0 || room === 4) && p.trails.length > 2) {
        for (let i = 1; i < p.trails.length; i++) {
          const prev = p.trails[i - 1];
          const curr = p.trails[i];
          curr.life -= 0.022;
          if (curr.life <= 0) continue;

          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(${gold}, ${curr.life * (isDark ? 0.4 : 0.34)})`;
          ctx.lineWidth = Math.max(0.6, curr.life * 2.4);
          ctx.lineCap = 'round';
          ctx.stroke();
        }
        p.trails = p.trails.filter((pt) => pt.life > 0.02);
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [onSkyStrokeCount]);

  return <canvas ref={canvasRef} className="exhibition-canvas" aria-hidden="true" />;
};

export default ExhibitionCanvas;
