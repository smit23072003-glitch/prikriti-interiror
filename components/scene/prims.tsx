'use client';

import * as THREE from 'three';
import { useMemo } from 'react';

type Vec3 = [number, number, number];

export function B({
  size,
  pos,
  rot,
  mat,
  cast = false,
  recv = false,
}: {
  size: Vec3;
  pos: Vec3;
  rot?: Vec3;
  mat: THREE.Material;
  cast?: boolean;
  recv?: boolean;
}) {
  return (
    <mesh position={pos} rotation={rot} material={mat} castShadow={cast} receiveShadow={recv}>
      <boxGeometry args={size} />
    </mesh>
  );
}

export function Cyl({
  r,
  h,
  pos,
  rot,
  mat,
  seg = 20,
  rTop,
  cast = false,
}: {
  r: number;
  h: number;
  pos: Vec3;
  rot?: Vec3;
  mat: THREE.Material;
  seg?: number;
  rTop?: number;
  cast?: boolean;
}) {
  return (
    <mesh position={pos} rotation={rot} material={mat} castShadow={cast}>
      <cylinderGeometry args={[rTop ?? r, r, h, seg]} />
    </mesh>
  );
}

export function Sph({
  r,
  pos,
  mat,
  scale,
  seg = 18,
}: {
  r: number;
  pos: Vec3;
  mat: THREE.Material;
  scale?: Vec3;
  seg?: number;
}) {
  return (
    <mesh position={pos} material={mat} scale={scale}>
      <sphereGeometry args={[r, seg, Math.round(seg * 0.75)]} />
    </mesh>
  );
}

/** A rounded, softly-shaped block — used for upholstery and cushions. */
export function Soft({
  size,
  pos,
  rot,
  mat,
  cast = false,
}: {
  size: Vec3;
  pos: Vec3;
  rot?: Vec3;
  mat: THREE.Material;
  cast?: boolean;
}) {
  const geo = useMemo(() => {
    const g = new THREE.SphereGeometry(0.5, 16, 12);
    const p = g.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i);
      // push the sphere toward a cube to create a squircle-ish cushion
      v.x = Math.sign(v.x) * Math.pow(Math.abs(v.x) * 2, 0.55) * 0.5;
      v.y = Math.sign(v.y) * Math.pow(Math.abs(v.y) * 2, 0.55) * 0.5;
      v.z = Math.sign(v.z) * Math.pow(Math.abs(v.z) * 2, 0.55) * 0.5;
      p.setXYZ(i, v.x, v.y, v.z);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <mesh geometry={geo} position={pos} rotation={rot} scale={size} material={mat} castShadow={cast} />
  );
}

/** Vertical slat panelling (wood or decorative wall fluting). */
export function Slats({
  count,
  width,
  height,
  depth,
  spanStart,
  axis = 'x',
  y,
  fixed,
  mat,
}: {
  count: number;
  width: number;
  height: number;
  depth: number;
  spanStart: number;
  axis?: 'x' | 'z';
  y: number;
  /** the constant coordinate on the other horizontal axis */
  fixed: number;
  mat: THREE.Material;
}) {
  const step = width;
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const o = spanStart + i * step;
        const pos: Vec3 = axis === 'x' ? [o, y, fixed] : [fixed, y, o];
        const size: Vec3 = axis === 'x' ? [width * 0.62, height, depth] : [depth, height, width * 0.62];
        return <B key={i} size={size} pos={pos} mat={mat} />;
      })}
    </group>
  );
}

/** A leafy indoor plant built from a few shaped ellipsoids. */
export function Plant({
  pos,
  scale = 1,
  potMat,
  leafMat,
  blades = 11,
}: {
  pos: Vec3;
  scale?: number;
  potMat: THREE.Material;
  leafMat: THREE.Material;
  blades?: number;
}) {
  const leaves = useMemo(
    () =>
      Array.from({ length: blades }).map((_, i) => ({
        a: (i / blades) * Math.PI * 2 + (i % 3) * 0.26,
        tilt: 0.3 + ((i * 29) % 11) / 22,
        len: 0.8 + ((i * 53) % 13) / 20,
        rise: ((i * 17) % 7) / 16,
      })),
    [blades],
  );
  return (
    <group position={pos} scale={scale}>
      <Cyl r={0.24} rTop={0.3} h={0.5} pos={[0, 0.25, 0]} mat={potMat} />
      <Cyl r={0.31} h={0.05} pos={[0, 0.5, 0]} mat={potMat} />
      {leaves.map((b, i) => (
        <group key={i} rotation={[0, b.a, 0]}>
          <mesh
            position={[Math.sin(b.tilt) * b.len * 0.5, 0.62 + b.rise + Math.cos(b.tilt) * b.len * 0.5, 0]}
            rotation={[0, 0, -b.tilt]}
            scale={[0.1, b.len, 0.42]}
            material={leafMat}
          >
            <sphereGeometry args={[0.5, 8, 6]} />
          </mesh>
        </group>
      ))}
      <Cyl r={0.035} h={0.5} pos={[0, 0.72, 0]} mat={leafMat} />
    </group>
  );
}
