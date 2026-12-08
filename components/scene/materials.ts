import * as THREE from 'three';
import { tex } from './textures';

/**
 * Materials are created once at module scope and reused by every mesh in the
 * house. This keeps the GPU program count low and avoids re-compiles on
 * re-render.
 */

const std = (
  color: string,
  roughness: number,
  metalness = 0,
  extra: Partial<THREE.MeshStandardMaterialParameters> = {},
) =>
  new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness,
    envMapIntensity: 0.9,
    ...extra,
  });

export const M = {
  /* --- architecture --- */
  marble: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#EFEAE1'),
    roughness: 0.26,
    metalness: 0.02,
    envMapIntensity: 1.15,
  }),
  marbleFloor: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#EFEAE1'),
    roughness: 0.22,
    metalness: 0.02,
    envMapIntensity: 1.25,
  }),
  marbleDark: std('#DBD3C6', 0.2, 0.02, { envMapIntensity: 1.2 }),
  wallWarm: std('#E7DFD1', 0.95),
  wallIvory: std('#F2EDE4', 0.92),
  wallCharcoal: std('#363B44', 0.85),
  wallStone: std('#DAD3C7', 0.88),
  ceiling: std('#F4F0E8', 0.95),
  cove: new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFD9A0') }),
  coveSoft: new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFE7C4') }),

  /* --- woods --- */
  woodWalnut: std('#4F3524', 0.55),
  woodWarm: std('#9A7049', 0.62),
  woodDeck: std('#8A6340', 0.7),
  woodCeiling: std('#5E3A22', 0.6),
  woodLight: std('#B08B64', 0.6),

  /* --- soft goods --- */
  fabricCream: std('#E8DECC', 0.95),
  fabricBeige: std('#CBB89D', 0.95),
  fabricTaupe: std('#A08A72', 0.95),
  fabricWhite: std('#F3EDE3', 0.95),
  fabricTeal: std('#2F4F57', 0.95),
  fabricRust: std('#9A5F3C', 0.95),
  rugBlue: std('#44536B', 1),
  rugLight: std('#DCD3C4', 1),

  /* --- metals --- */
  gold: std('#C9A227', 0.22, 1, { envMapIntensity: 1.8 }),
  goldSoft: std('#D9BC6A', 0.3, 1, { envMapIntensity: 1.5 }),
  steel: std('#B9BCC0', 0.25, 1, { envMapIntensity: 1.4 }),
  blackMetal: std('#17181A', 0.4, 0.85),

  /* --- glass --- */
  glass: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#DCE8EC'),
    roughness: 0.04,
    metalness: 0,
    transparent: true,
    opacity: 0.16,
    envMapIntensity: 2.4,
    side: THREE.DoubleSide,
  }),
  glassClear: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#EAF2F4'),
    roughness: 0.02,
    metalness: 0,
    transparent: true,
    opacity: 0.1,
    envMapIntensity: 2.6,
    side: THREE.DoubleSide,
  }),

  /* --- misc --- */
  foliage: std('#2C4A28', 0.95),
  foliageLight: std('#3E6B33', 0.9),
  terracotta: std('#C7B9A5', 0.85),
  ceramic: std('#F7F4EE', 0.3),
  lampShade: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#F6E7CD'),
    roughness: 0.8,
    emissive: new THREE.Color('#FFD9A0'),
    emissiveIntensity: 0.9,
  }),
  crystal: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#FFF3DC'),
    roughness: 0.05,
    metalness: 0.1,
    transparent: true,
    opacity: 0.55,
    emissive: new THREE.Color('#FFCE8A'),
    emissiveIntensity: 0.35,
    envMapIntensity: 2.2,
  }),
  canopy: new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E2D6BF'),
    roughness: 0.92,
    side: THREE.DoubleSide,
  }),
  houndstooth: std('#E9DFCD', 0.95),
  sheer: std('#F4EDE0', 0.95),
  artwork: new THREE.MeshStandardMaterial({ color: new THREE.Color('#FFFFFF'), roughness: 0.88 }),
  artCanvas: std('#F0EAE0', 0.9),
  artInk: std('#23201C', 0.8),
  sky: new THREE.MeshBasicMaterial({ color: new THREE.Color('#CFE0EA'), side: THREE.BackSide }),
};

let textured = false;

/**
 * Attaches the procedural maps. Called once from the scene, which only ever
 * mounts in the browser.
 */
export function applyTextures() {
  if (textured) return;
  textured = true;

  const set = (
    mat: THREE.MeshStandardMaterial,
    map: THREE.Texture | null,
    opts: { bump?: number } = {},
  ) => {
    if (!map) return;
    mat.map = map;
    if (opts.bump) {
      mat.bumpMap = map;
      mat.bumpScale = opts.bump;
    }
    mat.needsUpdate = true;
  };

  set(M.marbleFloor, tex.marbleSlab([3, 3]));
  set(M.marble, tex.marble([2, 2]));
  set(M.marbleDark, tex.marble([3, 3]));

  set(M.woodWalnut, tex.wood([1, 2]), { bump: 0.012 });
  set(M.woodWarm, tex.wood([1, 2]), { bump: 0.012 });
  set(M.woodDeck, tex.wood([1, 4]), { bump: 0.016 });
  set(M.woodCeiling, tex.wood([2, 2]));
  set(M.woodLight, tex.wood([1, 1]));

  set(M.rugLight, tex.weave([5, 5]), { bump: 0.02 });
  set(M.rugBlue, tex.weave([5, 5]), { bump: 0.02 });
  set(M.fabricCream, tex.linen([3, 3]), { bump: 0.008 });
  set(M.fabricWhite, tex.linen([3, 3]), { bump: 0.008 });
  set(M.fabricBeige, tex.linen([3, 3]), { bump: 0.008 });
  set(M.fabricTaupe, tex.linen([3, 3]), { bump: 0.008 });
  set(M.houndstooth, tex.houndstooth([6, 6]));
  set(M.canopy, tex.linen([4, 4]));
  set(M.artwork, tex.artwork());
}

export function setQuality(low: boolean) {
  const env = low ? 0.5 : 1;
  M.marble.envMapIntensity = 1.15 * env;
  M.marbleFloor.envMapIntensity = 1.25 * env;
  M.glass.envMapIntensity = 2.4 * env;
  M.gold.envMapIntensity = 1.8 * env;
}

/* Shared geometries for repeated elements. */
export const G = {
  box: new THREE.BoxGeometry(1, 1, 1),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 20),
  sphere: new THREE.SphereGeometry(0.5, 20, 16),
  plane: new THREE.PlaneGeometry(1, 1),
};
