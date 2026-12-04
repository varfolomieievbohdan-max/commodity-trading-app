'use client';

/**
 * Small synthesized sounds (Web Audio, no files to download). Quiet by design: a soft bell for a right
 * answer that climbs in pitch as the run grows, a muted low knock for a miss, and an opening-bell
 * flourish for streak milestones and finished parts.
 */

let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx ??= new AC();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function bell(ac: AudioContext, freq: number, at: number, dur: number, gain: number) {
  const out = ac.createGain();
  out.gain.setValueAtTime(0.0001, at);
  out.gain.exponentialRampToValueAtTime(gain, at + 0.008);
  out.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  out.connect(ac.destination);
  // A bell is a fundamental plus a few slightly inharmonic partials.
  for (const [mult, g] of [
    [1, 1],
    [2.01, 0.35],
    [3.02, 0.12],
  ] as const) {
    const o = ac.createOscillator();
    const og = ac.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * mult, at);
    og.gain.value = g;
    o.connect(og).connect(out);
    o.start(at);
    o.stop(at + dur + 0.05);
  }
}

function knock(ac: AudioContext, at: number) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(190, at);
  o.frequency.exponentialRampToValueAtTime(95, at + 0.16);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(0.16, at + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
  o.connect(g).connect(ac.destination);
  o.start(at);
  o.stop(at + 0.25);
}

const semis = (base: number, n: number) => base * Math.pow(2, n / 12);
// A major pentatonic, so climbing notes always sound pleasant together.
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];

export const sfx = {
  right(run: number) {
    const ac = audio();
    if (!ac) return;
    const t = ac.currentTime + 0.01;
    const step = PENTA[Math.min(PENTA.length - 1, Math.max(0, run - 1))];
    bell(ac, semis(660, step), t, 0.45, 0.09);
  },
  wrong() {
    const ac = audio();
    if (!ac) return;
    knock(ac, ac.currentTime + 0.01);
  },
  milestone(run: number) {
    const ac = audio();
    if (!ac) return;
    const t = ac.currentTime + 0.02;
    const notes = run >= 20 ? [0, 4, 7, 12, 16] : run >= 10 ? [0, 4, 7, 12] : [0, 7, 12];
    notes.forEach((n, i) => bell(ac, semis(523, n), t + i * 0.09, 0.9, 0.08));
  },
  done() {
    const ac = audio();
    if (!ac) return;
    const t = ac.currentTime + 0.02;
    [0, 4, 7, 12].forEach((n, i) => bell(ac, semis(392, n), t + i * 0.12, 1.1, 0.07));
  },
};

export const buzz = (pattern: number | number[]) => {
  try {
    navigator.vibrate?.(pattern);
  } catch {}
};
