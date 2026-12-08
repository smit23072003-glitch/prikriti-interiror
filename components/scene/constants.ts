import * as THREE from 'three';

/**
 * One continuous architectural volume.
 * Walk direction is -Z. X is right, Y is up.
 * All units are metres.
 */

export const WALL_T = 0.25;

export type RoomBox = {
  id: string;
  zFront: number;
  zBack: number;
  xMin: number;
  xMax: number;
  height: number;
};

export const LIVING: RoomBox = { id: 'living', zFront: 7, zBack: -5, xMin: -5.5, xMax: 5.5, height: 3.4 };
export const BEDROOM: RoomBox = { id: 'bedroom', zFront: -5.25, zBack: -17.25, xMin: -5.5, xMax: 5.5, height: 3.3 };
export const KITCHEN: RoomBox = { id: 'kitchen', zFront: -17.5, zBack: -29.5, xMin: -5.5, xMax: 5.5, height: 3.2 };
export const BALCONY: RoomBox = { id: 'balcony', zFront: -29.75, zBack: -36.5, xMin: -4.2, xMax: 4.2, height: 3.0 };

export const PARTITION_1_Z = -5.125; // living <-> bedroom
export const PARTITION_2_Z = -17.375; // bedroom <-> kitchen
export const PARTITION_3_Z = -29.625; // kitchen <-> balcony

export const DOOR_W = 1.9;
export const DOOR_H = 2.6;
export const GLASS_DOOR_W = 3.4;
export const GLASS_DOOR_H = 2.75;

/** Progress at which the camera physically crosses each threshold. */
export const CROSS_1 = 0.28;
export const CROSS_2 = 0.532;
export const CROSS_3 = 0.784;

export type RoomMeta = {
  index: string;
  id: string;
  label: string;
  title: string;
  description: string;
  start: number;
  end: number;
};

export const ROOMS: RoomMeta[] = [
  {
    index: '01',
    id: 'living',
    label: 'Living',
    title: 'Living Spaces',
    description: 'Spaces designed for the art of living.',
    start: 0,
    end: CROSS_1,
  },
  {
    index: '02',
    id: 'bedroom',
    label: 'Bedroom',
    title: 'Private Retreats',
    description: 'Thoughtfully designed spaces for comfort, calm and relaxation.',
    start: CROSS_1,
    end: CROSS_2,
  },
  {
    index: '03',
    id: 'kitchen',
    label: 'Kitchen',
    title: 'Culinary Spaces',
    description: 'Where functionality meets timeless luxury.',
    start: CROSS_2,
    end: CROSS_3,
  },
  {
    index: '04',
    id: 'balcony',
    label: 'Balcony',
    title: 'Outdoor Living',
    description: 'Beautifully designed moments, beyond the walls.',
    start: CROSS_3,
    end: 1,
  },
];

export function roomIndexForProgress(p: number): number {
  if (p < CROSS_1) return 0;
  if (p < CROSS_2) return 1;
  if (p < CROSS_3) return 2;
  return 3;
}

/** Scroll progress at which each room's "hero" view sits — used by room nav clicks. */
export const ROOM_ANCHORS = [0.05, 0.38, 0.64, 0.93];

type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };

export const CAMERA_KEYS: Key[] = [
  // --- 01 living room ---
  { p: 0.0, pos: [1.35, 1.64, 6.9], look: [-1.5, 1.3, 1.0] },
  { p: 0.07, pos: [0.9, 1.6, 4.6], look: [2.8, 1.15, 0.6] },
  { p: 0.14, pos: [0.45, 1.58, 2.0], look: [-3.4, 1.3, -1.2] },
  { p: 0.2, pos: [0.1, 1.57, -0.6], look: [-0.2, 1.45, -6.0] },
  { p: 0.25, pos: [0.0, 1.56, -3.4], look: [0.0, 1.45, -9.0] },
  // --- 02 bedroom ---
  { p: 0.3, pos: [0.0, 1.56, -6.3], look: [-1.4, 1.4, -9.6] },
  { p: 0.36, pos: [0.85, 1.58, -8.3], look: [-4.4, 1.2, -10.4] },
  { p: 0.42, pos: [0.85, 1.58, -10.7], look: [-4.6, 1.3, -12.2] },
  { p: 0.47, pos: [0.45, 1.57, -13.0], look: [4.5, 1.5, -15.4] },
  { p: 0.51, pos: [0.0, 1.56, -15.8], look: [0.0, 1.45, -20.0] },
  // --- 03 kitchen ---
  { p: 0.55, pos: [0.0, 1.56, -18.7], look: [-1.8, 1.4, -21.4] },
  { p: 0.61, pos: [1.15, 1.6, -20.5], look: [-4.6, 1.5, -22.6] },
  { p: 0.67, pos: [1.0, 1.6, -22.8], look: [-2.6, 1.15, -24.2] },
  { p: 0.7, pos: [0.8, 1.58, -24.0], look: [4.6, 1.45, -26.4] },
  { p: 0.75, pos: [0.0, 1.56, -27.9], look: [0.0, 1.45, -32.0] },
  // --- 04 balcony ---
  { p: 0.8, pos: [0.0, 1.56, -30.6], look: [1.9, 1.3, -33.4] },
  { p: 0.86, pos: [-1.2, 1.62, -30.9], look: [2.2, 1.2, -34.0] },
  { p: 0.93, pos: [-2.4, 1.66, -31.0], look: [2.2, 1.15, -34.2] },
  { p: 1.0, pos: [-3.0, 1.8, -30.5], look: [1.8, 1.0, -34.6] },
];

function buildCurve(points: [number, number, number][]) {
  return new THREE.CatmullRomCurve3(
    points.map((p) => new THREE.Vector3(...p)),
    false,
    'catmullrom',
    0.4,
  );
}

export const POS_CURVE = buildCurve(CAMERA_KEYS.map((k) => k.pos));
export const LOOK_CURVE = buildCurve(CAMERA_KEYS.map((k) => k.look));

/** Maps global scroll progress to a normalised curve parameter honouring keyframe timing. */
export function progressToU(p: number): number {
  const n = CAMERA_KEYS.length;
  const clamped = Math.min(0.999999, Math.max(0, p));
  for (let i = 0; i < n - 1; i++) {
    const a = CAMERA_KEYS[i].p;
    const b = CAMERA_KEYS[i + 1].p;
    if (clamped >= a && clamped <= b) {
      const local = b === a ? 0 : (clamped - a) / (b - a);
      return (i + local) / (n - 1);
    }
  }
  return 1;
}
