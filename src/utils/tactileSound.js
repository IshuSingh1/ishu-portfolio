// Whisper-soft harmonic museum ambience & sculptural tones (opt-in)
let ctx = null;

const ensureCtx = () => {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx) ctx = new AudioCtx();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
};

// Warm Lydian pentatonic museum chords (Hz)
const ROOM_CHORDS = [
  [261.63, 329.63, 392.0],   // Room I: Cmaj
  [293.66, 369.99, 440.0],   // Room II: Dmaj
  [246.94, 329.63, 493.88],  // Room III: E5/B
  [261.63, 392.0, 493.88],   // Room IV: Cmaj7
  [220.0, 329.63, 440.0],    // Room V: A open fifth
];

const HARP_NOTES = [293.66, 369.99, 440.0, 587.33]; // D4, F#4, A4, D5

export const playRoomChord = (roomIndex, enabled) => {
  if (!enabled) return;
  const ac = ensureCtx();
  if (!ac) return;
  const chord = ROOM_CHORDS[roomIndex % ROOM_CHORDS.length];
  const now = ac.currentTime;

  chord.forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.05);
    gain.gain.setValueAtTime(0.0001, now + i * 0.05);
    gain.gain.linearRampToValueAtTime(0.017, now + i * 0.05 + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 1.15);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now + i * 0.05);
    osc.stop(now + i * 0.05 + 1.2);
  });
};

export const playArtTone = (pitch = 440, enabled = false) => {
  if (!enabled) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(pitch, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.024, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.4);
};

export const playHarpPluck = (agentIndex = 0, enabled = false) => {
  if (!enabled) return;
  const ac = ensureCtx();
  if (!ac) return;
  const base = HARP_NOTES[agentIndex % HARP_NOTES.length];
  const now = ac.currentTime;

  [1, 2].forEach((mult, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = i === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(base * mult, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(i === 0 ? 0.028 : 0.011, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.76);
  });
};

export const playGlassRefract = (enabled = false) => {
  if (!enabled) return;
  const ac = ensureCtx();
  if (!ac) return;
  const now = ac.currentTime;

  [659.25, 987.77, 1318.5].forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + i * 0.045);
    gain.gain.setValueAtTime(0.0001, now + i * 0.045);
    gain.gain.linearRampToValueAtTime(0.014, now + i * 0.045 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.045 + 0.85);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now + i * 0.045);
    osc.stop(now + i * 0.045 + 0.9);
  });
};
