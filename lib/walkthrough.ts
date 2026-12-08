import { roomIndexForProgress } from '@/components/scene/constants';

/**
 * A tiny external store. The raw scroll progress lives on a mutable object so
 * the render loop can read it every frame without triggering React updates;
 * only the *active room* is published to React.
 */

type Listener = () => void;

const listeners = new Set<Listener>();

export const walkthrough = {
  progress: 0,
  room: 0,
  ready: false,
  reducedMotion: false,
};

let snapshot = { room: 0, ready: false };

function emit() {
  snapshot = { room: walkthrough.room, ready: walkthrough.ready };
  listeners.forEach((l) => l());
}

export function setProgress(p: number) {
  walkthrough.progress = p;
  const room = roomIndexForProgress(p);
  if (room !== walkthrough.room) {
    walkthrough.room = room;
    emit();
  }
}

export function setReady(v: boolean) {
  if (walkthrough.ready !== v) {
    walkthrough.ready = v;
    emit();
  }
}

export function subscribe(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function getSnapshot() {
  return snapshot;
}

const SERVER_SNAPSHOT = { room: 0, ready: false };

export function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

/** Set by the scroll controller so the UI can jump to a room. */
export const scrollControls: { scrollToProgress: (p: number) => void } = {
  scrollToProgress: () => {},
};
