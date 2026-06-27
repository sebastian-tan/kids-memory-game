import { Platform } from 'react-native';

let audioContext = null;

function getContext() {
  if (Platform.OS === 'web') {
    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContext;
  }
  return null;
}

function playTone(frequency, duration, type = 'sine', volume = 0.3) {
  const ctx = getContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

export function playFlipSound() {
  playTone(600, 0.1, 'sine', 0.2);
}

export function playMatchSound() {
  const ctx = getContext();
  if (!ctx) return;
  setTimeout(() => playTone(523, 0.15, 'sine', 0.3), 0);
  setTimeout(() => playTone(659, 0.15, 'sine', 0.3), 100);
  setTimeout(() => playTone(784, 0.2, 'sine', 0.3), 200);
}

export function playMismatchSound() {
  playTone(200, 0.3, 'square', 0.15);
}

export function playWinSound() {
  const ctx = getContext();
  if (!ctx) return;
  const notes = [523, 587, 659, 698, 784, 880, 988, 1047];
  notes.forEach((freq, i) => {
    setTimeout(() => playTone(freq, 0.2, 'sine', 0.25), i * 100);
  });
}
