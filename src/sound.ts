import { getState } from './store';

let ctx: AudioContext | null = null;

/** Soft synthesized click. Off by default; toggled by the presenter (S). No recorded audio is used. */
export function blip(dir: 1 | -1) {
  if (!getState().sound) return;
  try {
    ctx = ctx ?? new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = dir > 0 ? 660 : 440;
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.2);
  } catch {
    /* audio not available */
  }
}
