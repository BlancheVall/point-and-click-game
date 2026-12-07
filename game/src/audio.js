// The Lantern Keeper's Last Night — sound: small WebAudio sketches only,
// no audio files and no network. A click, a paper rustle, a pour, a gull
// cry, and a warm little chord when the lamp finally lights.

let ctx = null;
let muted = false;

export function ensureAudio() {
  if (!ctx) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
    } catch {
      ctx = null;
    }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}

function tone(freq, dur, type, gain, when = 0, slideTo = 0) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, gain, filterFreq) {
  if (!ctx || muted) return;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = filterFreq;
  const amp = ctx.createGain();
  amp.gain.value = gain;
  src.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);
  src.start();
}

// The named sounds the game plays, one small function each.

export function playSound(name) {
  ensureAudio();
  if (name === 'click') tone(660, 0.07, 'triangle', 0.12);
  else if (name === 'take') { tone(520, 0.09, 'triangle', 0.14); tone(780, 0.12, 'triangle', 0.14, 0.08); }
  else if (name === 'paper') noiseBurst(0.25, 0.1, 2400);
  else if (name === 'locked') { tone(180, 0.1, 'square', 0.08); tone(140, 0.14, 'square', 0.08, 0.11); }
  else if (name === 'unlock') { tone(440, 0.08, 'triangle', 0.13); tone(660, 0.08, 'triangle', 0.13, 0.09); tone(880, 0.16, 'triangle', 0.14, 0.18); }
  else if (name === 'pour') { tone(300, 0.5, 'sine', 0.07, 0, 180); noiseBurst(0.5, 0.05, 900); }
  else if (name === 'light') { noiseBurst(0.3, 0.12, 3200); tone(523, 0.5, 'sine', 0.1, 0.05); tone(659, 0.5, 'sine', 0.1, 0.12); tone(784, 0.8, 'sine', 0.12, 0.2); }
  else if (name === 'gull') { tone(1400, 0.12, 'sawtooth', 0.05, 0, 900); tone(1500, 0.1, 'sawtooth', 0.04, 0.16, 1000); }
  else if (name === 'sea') noiseBurst(0.9, 0.05, 500);
  else if (name === 'walk') tone(220, 0.05, 'sine', 0.04);
}
