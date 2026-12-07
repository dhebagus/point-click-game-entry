// Small synthesised sounds for The Night Archivist, made with WebAudio at the moment they
// are played: no audio files, no network. A match strike is a burst of filtered noise, the
// lamp a soft hum under a strike, the vault a low creak and a clunk, and the ending a short
// warm chime. Browsers only allow sound after a gesture, so the context wakes on the first
// use; staged screenshots pass silent=true and never touch any of this.

let context = null;
let silenced = false;

/** Staged screenshots call this so staging never makes a sound. */
export function silenceSounds() {
  silenced = true;
}

function audio() {
  if (silenced) return null;
  try {
    if (context === null) context = new (window.AudioContext || window.webkitAudioContext)();
    if (context.state === 'suspended') void context.resume();
    return context;
  } catch {
    return null;
  }
}

/** One oscillator note with a quick envelope. */
function tone(freqFrom, freqTo, seconds, type, gainPeak, when = 0) {
  const ctx = audio();
  if (ctx === null) return;
  const start = ctx.currentTime + when;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqFrom, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(1, freqTo), start + seconds);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start + seconds + 0.05);
}

/** A burst of white noise through a band-pass: paper, a match head, a book's spine. */
function noise(seconds, centreFreq, gainPeak, when = 0) {
  const ctx = audio();
  if (ctx === null) return;
  const start = ctx.currentTime + when;
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length);
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = centreFreq;
  filter.Q.value = 0.9;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(gainPeak, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
  source.connect(filter).connect(gain).connect(ctx.destination);
  source.start(start);
}

/** Play the named sound: 'click', 'take', 'paper', 'lamp', 'book', 'locked', 'vault'. */
export function playSound(name) {
  if (audio() === null) return;
  switch (name) {
    case 'take':
      noise(0.09, 2400, 0.12);
      tone(660, 520, 0.08, 'triangle', 0.05, 0.02);
      break;
    case 'paper':
      noise(0.16, 1200, 0.07);
      break;
    case 'lamp':
      noise(0.22, 3400, 0.16); // the match strikes
      tone(196, 196, 0.5, 'sine', 0.035, 0.18); // the flame settles into a hum
      tone(392, 392, 0.4, 'sine', 0.02, 0.18);
      break;
    case 'book':
      noise(0.2, 700, 0.14); // wood and leather sliding
      tone(146, 110, 0.16, 'triangle', 0.08, 0.05);
      tone(880, 990, 0.12, 'sine', 0.05, 0.22); // the key chimes on its hook
      break;
    case 'locked':
      tone(120, 90, 0.12, 'square', 0.06);
      tone(120, 85, 0.12, 'square', 0.06, 0.16);
      break;
    case 'vault':
      tone(82, 55, 0.9, 'sawtooth', 0.07); // the door creaks on its hinge
      tone(64, 48, 0.5, 'square', 0.05, 0.55); // and lands with a clunk
      tone(523, 523, 0.35, 'sine', 0.06, 0.8); // the ledger chime
      tone(659, 659, 0.35, 'sine', 0.06, 0.95);
      tone(784, 784, 0.6, 'sine', 0.07, 1.1);
      break;
    default:
      tone(440, 415, 0.06, 'triangle', 0.04);
  }
}
