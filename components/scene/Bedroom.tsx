'use client';

import { B, Cyl, Plant, Soft, Sph } from './prims';
import { M } from './materials';

type Vec3 = [number, number, number];

const BED_X = -4.05;
const BED_Z = -11.0;

function Bed() {
  return (
    <group>
      {/* upholstered headboard against the charcoal wall */}
      <B size={[0.26, 1.15, 2.9]} pos={[-5.22, 0.92, BED_Z]} mat={M.fabricTaupe} cast />
      <Soft size={[0.22, 0.95, 1.3]} pos={[-5.08, 1.0, BED_Z - 0.68]} mat={M.fabricBeige} />
      <Soft size={[0.22, 0.95, 1.3]} pos={[-5.08, 1.0, BED_Z + 0.68]} mat={M.fabricBeige} />
      <B size={[0.05, 0.16, 0.3]} pos={[-5.0, 1.42, BED_Z - 0.68]} mat={M.woodLight} />
      <B size={[0.05, 0.16, 0.3]} pos={[-5.0, 1.42, BED_Z + 0.68]} mat={M.woodLight} />

      {/* base + mattress */}
      <B size={[2.25, 0.4, 2.3]} pos={[BED_X, 0.2, BED_Z]} mat={M.fabricTaupe} cast />
      <B size={[2.3, 0.3, 2.36]} pos={[BED_X, 0.55, BED_Z]} mat={M.fabricWhite} cast />

      {/* bedding */}
      <B size={[1.62, 0.1, 2.3]} pos={[BED_X + 0.3, 0.74, BED_Z]} mat={M.fabricCream} />
      <B size={[0.62, 0.11, 2.34]} pos={[BED_X + 0.72, 0.76, BED_Z]} mat={M.fabricBeige} />
      <B size={[0.44, 0.09, 2.34]} pos={[BED_X - 0.1, 0.76, BED_Z]} mat={M.fabricWhite} />

      {/* pillows */}
      {[-0.52, 0.52].map((z, i) => (
        <Soft key={i} size={[0.42, 0.22, 0.74]} pos={[BED_X - 0.84, 0.84, BED_Z + z]} mat={M.fabricWhite} />
      ))}
      <Soft size={[0.3, 0.3, 0.42]} pos={[BED_X - 0.55, 0.88, BED_Z - 0.6]} mat={M.fabricTeal} />
      <Soft size={[0.3, 0.3, 0.42]} pos={[BED_X - 0.55, 0.88, BED_Z - 0.16]} mat={M.fabricRust} />
      <Soft size={[0.3, 0.3, 0.42]} pos={[BED_X - 0.55, 0.88, BED_Z + 0.28]} mat={M.fabricCream} />
      <Soft size={[0.3, 0.3, 0.42]} pos={[BED_X - 0.55, 0.88, BED_Z + 0.68]} mat={M.fabricTeal} />
    </group>
  );
}

function Nightstand({ z }: { z: number }) {
  return (
    <group position={[-4.85, 0, z]}>
      <B size={[0.56, 0.42, 0.62]} pos={[0, 0.42, 0]} mat={M.woodWalnut} cast />
      <B size={[0.6, 0.04, 0.66]} pos={[0, 0.65, 0]} mat={M.woodWarm} />
      <B size={[0.03, 0.03, 0.2]} pos={[0.3, 0.42, 0]} mat={M.goldSoft} />
      {[-0.22, 0.22].map((dz, i) => (
        <B key={i} size={[0.05, 0.2, 0.05]} pos={[0, 0.1, dz]} mat={M.blackMetal} />
      ))}
      {/* table lamp */}
      <Cyl r={0.08} h={0.26} pos={[0, 0.8, 0]} mat={M.ceramic} seg={16} />
      <Cyl r={0.16} rTop={0.13} h={0.26} pos={[0, 1.06, 0]} mat={M.lampShade} seg={18} />
      <pointLight position={[0, 1.02, 0]} intensity={2.6} distance={4.5} color="#FFD6A0" />
    </group>
  );
}

function Chandelier() {
  const drops: Vec3[] = [];
  for (let ring = 0; ring < 3; ring++) {
    const count = 10 - ring * 2;
    const r = 0.46 - ring * 0.13;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + ring * 0.4;
      drops.push([Math.sin(a) * r, -0.12 - ring * 0.16, Math.cos(a) * r]);
    }
  }
  return (
    <group position={[-2.7, 2.72, BED_Z]}>
      <Cyl r={0.03} h={0.5} pos={[0, 0.3, 0]} mat={M.goldSoft} seg={8} />
      <Cyl r={0.2} h={0.05} pos={[0, 0.02, 0]} mat={M.goldSoft} seg={20} />
      {drops.map((p, i) => (
        <Sph key={i} r={0.075} pos={p} mat={M.crystal} seg={10} />
      ))}
      <Sph r={0.1} pos={[0, -0.62, 0]} mat={M.crystal} seg={12} />
      <pointLight position={[0, -0.2, 0]} intensity={7} distance={8} color="#FFE0B0" />
    </group>
  );
}

function Bench() {
  return (
    <group position={[4.7, 0, -8.6]}>
      <B size={[0.62, 0.08, 2.4]} pos={[0, 0.42, 0]} mat={M.blackMetal} />
      <B size={[0.58, 0.14, 2.3]} pos={[0, 0.53, 0]} mat={M.fabricTaupe} />
      <B size={[0.06, 0.42, 0.06]} pos={[0, 0.21, -1.05]} mat={M.blackMetal} />
      <B size={[0.06, 0.42, 0.06]} pos={[0, 0.21, 1.05]} mat={M.blackMetal} />
      <Soft size={[0.2, 0.4, 0.44]} pos={[-0.12, 0.76, -0.75]} mat={M.fabricRust} />
      <Soft size={[0.2, 0.4, 0.44]} pos={[-0.12, 0.76, -0.2]} mat={M.fabricCream} />
      <Soft size={[0.2, 0.38, 0.4]} pos={[-0.12, 0.74, 0.35]} mat={M.fabricTeal} />
      <B size={[0.3, 0.12, 0.4]} pos={[0.02, 0.66, 0.95]} mat={M.foliageLight} />
    </group>
  );
}

function Mirror() {
  return (
    <group position={[5.3, 1.85, -8.6]}>
      {[
        [-0.52, 0.5, 0.86, 0.66],
        [0.26, -0.3, 1.0, 0.8],
        [0.78, 0.46, 0.7, 0.56],
      ].map(([y, z, h, w], i) => (
        <group key={i}>
          <B size={[0.1, h, w]} pos={[-0.02, y, z]} mat={M.woodWalnut} />
          <B size={[0.05, h - 0.16, w - 0.16]} pos={[0.04, y, z]} mat={M.glass} />
        </group>
      ))}
    </group>
  );
}

export default function Bedroom() {
  return (
    <group>
      {/* rug */}
      <B size={[4.4, 0.025, 5.0]} pos={[-2.4, 0.012, BED_Z]} mat={M.rugBlue} recv />
      <B size={[4.0, 0.012, 4.6]} pos={[-2.4, 0.026, BED_Z]} mat={M.fabricTeal} />

      <Bed />
      <Nightstand z={BED_Z - 1.75} />
      <Nightstand z={BED_Z + 1.75} />
      <Chandelier />
      <Bench />
      <Mirror />

      {/* tan leather pouf */}
      <group position={[0.5, 0, -13.6]}>
        <Cyl r={0.52} h={0.42} pos={[0, 0.22, 0]} mat={M.woodLight} seg={26} cast />
        <Cyl r={0.5} h={0.12} pos={[0, 0.46, 0]} mat={M.woodLight} seg={26} />
      </group>

      {/* slim wall sconces on the feature wall */}
      {[BED_Z - 2.5, BED_Z + 2.5].map((z, i) => (
        <group key={i}>
          <B size={[0.06, 1.1, 0.06]} pos={[-5.3, 1.7, z]} mat={M.blackMetal} />
          <B size={[0.05, 0.3, 0.05]} pos={[-5.26, 1.3, z]} mat={M.cove} />
          <pointLight position={[-5.0, 1.5, z]} intensity={1.6} distance={3.4} color="#FFD6A0" />
        </group>
      ))}

      <Plant pos={[-4.3, 0, -8.5]} scale={1.45} potMat={M.terracotta} leafMat={M.foliageLight} />
      <Plant pos={[-4.3, 0, -13.5]} scale={1.5} potMat={M.terracotta} leafMat={M.foliage} />
      <Plant pos={[4.55, 0, -16.6]} scale={1.05} potMat={M.ceramic} leafMat={M.foliageLight} />

      {/* dresser and artwork on the warm wall, facing the walk line */}
      <group position={[5.02, 0, -15.1]}>
        <B size={[0.52, 0.72, 2.3]} pos={[0, 0.44, 0]} mat={M.woodWalnut} cast />
        <B size={[0.58, 0.05, 2.36]} pos={[0, 0.82, 0]} mat={M.marbleDark} />
        <B size={[0.5, 0.1, 2.3]} pos={[0, 0.06, 0]} mat={M.blackMetal} />
        {[-0.72, 0, 0.72].map((z, i) => (
          <B key={i} size={[0.03, 0.03, 0.42]} pos={[-0.27, 0.44, z]} mat={M.goldSoft} />
        ))}
        <Cyl r={0.11} rTop={0.08} h={0.3} pos={[-0.04, 0.97, -0.7]} mat={M.ceramic} seg={16} />
        <Cyl r={0.07} rTop={0.1} h={0.24} pos={[-0.04, 0.94, 0.62]} mat={M.goldSoft} seg={16} />
        <B size={[0.3, 0.03, 0.42]} pos={[-0.04, 0.86, 0.02]} mat={M.artCanvas} />
        {/* framed artwork above */}
        <B size={[0.09, 1.1, 1.7]} pos={[0.4, 1.95, 0]} mat={M.woodWalnut} />
        <B size={[0.05, 0.98, 1.56]} pos={[0.36, 1.95, 0]} mat={M.artCanvas} />
        <B size={[0.01, 0.46, 0.5]} pos={[0.33, 1.86, -0.3]} mat={M.fabricTaupe} />
        <B size={[0.01, 0.3, 0.34]} pos={[0.33, 2.12, 0.34]} mat={M.artInk} />
        <pointLight position={[-0.6, 2.3, 0]} intensity={2.2} distance={4} color="#FFE0B4" />
      </group>
    </group>
  );
}
