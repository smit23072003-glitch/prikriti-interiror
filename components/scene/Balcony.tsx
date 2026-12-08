'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { B, Cyl, Plant, Soft } from './prims';
import { M } from './materials';

type Vec3 = [number, number, number];

const BED_POS: Vec3 = [2.15, 0, -33.9];

/** Hooded canopy shell, open toward the arriving camera. */
function Canopy() {
  const geo = useMemo(
    () => new THREE.SphereGeometry(1.62, 30, 16, 1.78, Math.PI * 1.22, 0, Math.PI / 2.05),
    [],
  );
  return (
    <group position={[BED_POS[0], 0.52, BED_POS[2]]}>
      <mesh geometry={geo} material={M.canopy} castShadow />
      <mesh geometry={geo} scale={0.97} material={M.fabricCream} />
    </group>
  );
}

function Daybed() {
  const backs = useMemo(() => {
    const out: { p: Vec3; r: number }[] = [];
    for (let i = 0; i < 5; i++) {
      const a = 2.03 + (i - 2) * 0.42;
      out.push({ p: [Math.sin(a) * 1.18, 0.95, Math.cos(a) * 1.18], r: a });
    }
    return out;
  }, []);

  return (
    <group position={BED_POS}>
      {/* woven base */}
      <Cyl r={1.52} h={0.42} pos={[0, 0.21, 0]} mat={M.fabricWhite} seg={34} cast />
      {Array.from({ length: 28 }).map((_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return (
          <B
            key={i}
            size={[0.05, 0.38, 0.12]}
            pos={[Math.sin(a) * 1.53, 0.21, Math.cos(a) * 1.53]}
            rot={[0, a, 0]}
            mat={M.rugLight}
          />
        );
      })}
      <Cyl r={1.56} h={0.06} pos={[0, 0.45, 0]} mat={M.fabricWhite} seg={34} />
      {/* seat */}
      <Cyl r={1.42} h={0.26} pos={[0, 0.6, 0]} mat={M.fabricCream} seg={30} cast />
      {/* back bolsters following the hood */}
      {backs.map((b, i) => (
        <Soft key={i} size={[0.5, 0.56, 0.42]} pos={b.p} rot={[0, b.r, 0]} mat={M.fabricBeige} />
      ))}
      {/* throw cushions */}
      <Soft size={[0.42, 0.4, 0.2]} pos={[-0.5, 0.88, 0.16]} rot={[0, 0.5, 0.1]} mat={M.fabricTaupe} />
      <Soft size={[0.4, 0.38, 0.2]} pos={[0.05, 0.86, 0.5]} rot={[0, -0.3, -0.08]} mat={M.fabricRust} />
      <Soft size={[0.38, 0.36, 0.2]} pos={[0.5, 0.84, 0.02]} rot={[0, 0.9, 0.06]} mat={M.fabricCream} />
      <Soft size={[0.46, 0.2, 0.46]} pos={[-0.35, 0.78, -0.45]} mat={M.fabricWhite} />
    </group>
  );
}

function WovenTable({ pos, r, h, top }: { pos: Vec3; r: number; h: number; top: THREE.Material }) {
  return (
    <group position={pos}>
      <Cyl r={r} h={h} pos={[0, h / 2, 0]} mat={M.fabricWhite} seg={28} cast />
      {Array.from({ length: 18 }).map((_, i) => {
        const a = (i / 18) * Math.PI * 2;
        return (
          <B
            key={i}
            size={[0.04, h * 0.9, 0.1]}
            pos={[Math.sin(a) * (r + 0.01), h / 2, Math.cos(a) * (r + 0.01)]}
            rot={[0, a, 0]}
            mat={M.rugLight}
          />
        );
      })}
      <Cyl r={r + 0.05} h={0.05} pos={[0, h + 0.02, 0]} mat={top} seg={28} />
    </group>
  );
}

function Lantern({ pos, scale = 1 }: { pos: Vec3; scale?: number }) {
  return (
    <group position={pos} scale={scale}>
      <Cyl r={0.12} h={0.04} pos={[0, 0.02, 0]} mat={M.blackMetal} seg={14} />
      <Cyl r={0.11} h={0.3} pos={[0, 0.2, 0]} mat={M.glass} seg={14} />
      <Cyl r={0.05} h={0.14} pos={[0, 0.14, 0]} mat={M.cove} seg={10} />
      <Cyl r={0.12} h={0.03} pos={[0, 0.37, 0]} mat={M.blackMetal} seg={14} />
      <pointLight position={[0, 0.2, 0]} intensity={1.1} distance={2.6} color="#FFC98A" />
    </group>
  );
}

export default function Balcony() {
  return (
    <group>
      <Canopy />
      <Daybed />

      <WovenTable pos={[0.55, 0, -33.1]} r={0.58} h={0.36} top={M.marble} />
      <WovenTable pos={[1.55, 0, -32.0]} r={0.44} h={0.3} top={M.woodWarm} />

      {/* styling on the tables */}
      <Cyl r={0.1} rTop={0.07} h={0.2} pos={[0.55, 0.5, -33.1]} mat={M.ceramic} seg={14} />
      <Soft size={[0.26, 0.2, 0.26]} pos={[0.55, 0.66, -33.1]} mat={M.foliageLight} />
      <Lantern pos={[1.55, 0.34, -31.95]} scale={0.9} />
      <Lantern pos={[-1.45, 0, -34.9]} />
      <Lantern pos={[-1.05, 0, -35.4]} scale={0.8} />

      {/* floor cushion + folded throw */}
      <Soft size={[0.7, 0.24, 0.7]} pos={[0.1, 0.14, -34.9]} mat={M.fabricBeige} />
      <B size={[0.5, 0.08, 0.36]} pos={[0.05, 0.3, -34.9]} mat={M.fabricTaupe} />

      {/* planters along the balustrade */}
      <Plant pos={[-3.3, 0, -30.9]} scale={1.15} potMat={M.terracotta} leafMat={M.foliageLight} />
      <Plant pos={[-3.5, 0, -32.2]} scale={0.85} potMat={M.ceramic} leafMat={M.foliage} />
      <Plant pos={[-3.3, 0, -35.5]} scale={1.0} potMat={M.terracotta} leafMat={M.foliageLight} />
      <Plant pos={[3.4, 0, -30.6]} scale={0.9} potMat={M.ceramic} leafMat={M.foliageLight} />

      {/* low planter box with trailing greenery */}
      <group position={[-3.4, 0, -33.8]}>
        <B size={[0.5, 0.42, 1.5]} pos={[0, 0.21, 0]} mat={M.woodWarm} />
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh
            key={i}
            position={[(i % 2) * 0.16 - 0.08, 0.5 + ((i * 7) % 4) * 0.06, -0.6 + i * 0.135]}
            scale={[0.22, 0.3, 0.22]}
            material={i % 3 ? M.foliage : M.foliageLight}
          >
            <sphereGeometry args={[0.5, 8, 6]} />
          </mesh>
        ))}
      </group>

      {/* warm pool of light under the timber soffit */}
      <pointLight position={[1.2, 2.5, -33.2]} intensity={5} distance={9} color="#FFE3BE" />
      <pointLight position={[-1.6, 2.4, -31.2]} intensity={2.4} distance={7} color="#FFF0D8" />
    </group>
  );
}
