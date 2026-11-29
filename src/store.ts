import { useSyncExternalStore } from 'react';

export type ActivityKey = 'sleep' | 'uni' | 'study' | 'care' | 'social' | 'exercise' | 'gaming';

export interface Interactions {
  alloc: Record<ActivityKey, number>;
  notifChoice: 'A' | 'B' | null;
  votesA: number;
  votesB: number;
  settings: Record<string, boolean>;
  selectedSkill: string | null;
  selectedFile: number | null;
  selectedSetting: string | null;
}

export interface DeckState {
  scene: number;
  step: number;
  emergency: boolean;
  reduced: boolean;
  sound: boolean;
  overview: boolean;
  timerStart: number | null;
  interactions: Interactions;
}

export const BASE_DAY: Record<ActivityKey, number> = {
  sleep: 8,
  uni: 5,
  study: 3,
  care: 3,
  social: 3,
  exercise: 1,
  gaming: 1,
};

export const freshInteractions = (): Interactions => ({
  alloc: { ...BASE_DAY },
  notifChoice: null,
  votesA: 0,
  votesB: 0,
  settings: {},
  selectedSkill: null,
  selectedFile: null,
  selectedSetting: null,
});

const prefersReduced =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

let state: DeckState = {
  scene: 0,
  step: 0,
  emergency: false,
  reduced: !!prefersReduced,
  sound: false,
  overview: false,
  timerStart: null,
  interactions: freshInteractions(),
};

const listeners = new Set<() => void>();
const selfId = Math.random().toString(36).slice(2);
const KEY = 'gob-sync-v1';
let channel: BroadcastChannel | null = null;
try {
  channel = new BroadcastChannel('gob-sync-v1');
} catch {
  channel = null;
}

function emit() {
  listeners.forEach((l) => l());
}

function broadcast(kind: 'state' | 'hello') {
  const msg = { from: selfId, kind, state, t: Date.now() };
  try {
    channel?.postMessage(msg);
  } catch {
    /* ignore */
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(msg));
  } catch {
    /* storage may be unavailable */
  }
}

function receive(msg: { from: string; kind: string; state: DeckState } | null) {
  if (!msg || msg.from === selfId) return;
  if (msg.kind === 'hello') {
    // A new window joined: answer with our state.
    broadcast('state');
    return;
  }
  state = msg.state;
  emit();
}

if (channel) channel.onmessage = (e) => receive(e.data);
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY || !e.newValue) return;
    try {
      receive(JSON.parse(e.newValue));
    } catch {
      /* ignore */
    }
  });
}

export function getState() {
  return state;
}

export function setState(patch: Partial<DeckState> | ((s: DeckState) => Partial<DeckState>), sync = true) {
  const p = typeof patch === 'function' ? patch(state) : patch;
  state = { ...state, ...p };
  emit();
  if (sync) broadcast('state');
}

export function setInteractions(patch: Partial<Interactions> | ((i: Interactions) => Partial<Interactions>)) {
  setState((s) => ({
    interactions: { ...s.interactions, ...(typeof patch === 'function' ? patch(s.interactions) : patch) },
  }));
}

/** Ask other open windows (presenter/audience) for their current state. */
export function announce() {
  const msg = { from: selfId, kind: 'hello', state, t: Date.now() };
  try {
    channel?.postMessage(msg);
  } catch {
    /* ignore */
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(msg));
  } catch {
    /* storage may be unavailable */
  }
}

export function useDeck(): DeckState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

// Read-only hook for the automated interaction test (scripts/test-interactions.mjs).
if (typeof window !== 'undefined') (window as unknown as { __gobState: () => DeckState }).__gobState = getState;
