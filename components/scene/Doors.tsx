'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { B, Cyl } from './prims';
import { M } from './materials';
import {
  DOOR_H,
  DOOR_W,
  GLASS_DOOR_H,
  GLASS_DOOR_W,
  PARTITION_1_Z,
  PARTITION_2_Z,
  PARTITION_3_Z,
} from './constants';
import { walkthrough } from '@/lib/walkthrough';

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/** Door leaf hinged on its left jamb, swinging away from the approach. */
function HingedDoor({ z, openFrom, openTo }: { z: number; openFrom: number; openTo: number }) {
  const pivot = useRef<THREE.Group>(null);
  const leafW = DOOR_W - 0.04;

  useFrame((_, delta) => {
    if (!pivot.current) return;
    const target = smoothstep(openFrom, openTo, walkthrough.progress) * 1.92;
    const k = 1 - Math.pow(0.0015, delta);
    pivot.current.rotation.y += (target - pivot.current.rotation.y) * k;
  });

  return (
    <group ref={pivot} position={[-DOOR_W / 2 + 0.02, 0, z]}>
      <B size={[leafW, DOOR_H - 0.04, 0.06]} pos={[leafW / 2, (DOOR_H - 0.04) / 2, 0]} mat={M.woodWalnut} cast />
      <B size={[leafW - 0.22, DOOR_H - 0.46, 0.015]} pos={[leafW / 2, (DOOR_H - 0.04) / 2, 0.04]} mat={M.woodWarm} />
      <B size={[leafW - 0.22, DOOR_H - 0.46, 0.015]} pos={[leafW / 2, (DOOR_H - 0.04) / 2, -0.04]} mat={M.woodWarm} />
      <Cyl
        r={0.016}
        h={0.22}
        pos={[leafW - 0.14, 1.05, 0.07]}
        rot={[Math.PI / 2, 0, 0]}
        mat={M.goldSoft}
        seg={10}
      />
      <Cyl r={0.016} h={0.22} pos={[leafW - 0.14, 1.05, -0.07]} rot={[Math.PI / 2, 0, 0]} mat={M.goldSoft} seg={10} />
    </group>
  );
}

function GlassLeaf({ w }: { w: number }) {
  return (
    <group>
      <mesh position={[0, GLASS_DOOR_H / 2, 0]} material={M.glassClear}>
        <boxGeometry args={[w - 0.08, GLASS_DOOR_H - 0.12, 0.02]} />
      </mesh>
      <B size={[0.06, GLASS_DOOR_H, 0.07]} pos={[-w / 2 + 0.03, GLASS_DOOR_H / 2, 0]} mat={M.blackMetal} />
      <B size={[0.06, GLASS_DOOR_H, 0.07]} pos={[w / 2 - 0.03, GLASS_DOOR_H / 2, 0]} mat={M.blackMetal} />
      <B size={[w, 0.06, 0.07]} pos={[0, 0.03, 0]} mat={M.blackMetal} />
      <B size={[w, 0.06, 0.07]} pos={[0, GLASS_DOOR_H - 0.03, 0]} mat={M.blackMetal} />
      <Cyl r={0.014} h={0.5} pos={[w / 2 - 0.1, 1.1, 0.06]} mat={M.goldSoft} seg={8} />
    </group>
  );
}

/** Two-leaf sliding glass door onto the balcony. */
function SlidingGlassDoor({ z, openFrom, openTo }: { z: number; openFrom: number; openTo: number }) {
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const leafW = GLASS_DOOR_W / 2 - 0.02;

  useFrame((_, delta) => {
    const t = smoothstep(openFrom, openTo, walkthrough.progress);
    const travel = t * (leafW - 0.05);
    const k = 1 - Math.pow(0.0015, delta);
    if (left.current) left.current.position.x += (-GLASS_DOOR_W / 4 - travel - left.current.position.x) * k;
    if (right.current) right.current.position.x += (GLASS_DOOR_W / 4 + travel - right.current.position.x) * k;
  });

  return (
    <group position={[0, 0, z]}>
      <group ref={left} position={[-GLASS_DOOR_W / 4, 0, -0.05]}>
        <GlassLeaf w={leafW} />
      </group>
      <group ref={right} position={[GLASS_DOOR_W / 4, 0, 0.05]}>
        <GlassLeaf w={leafW} />
      </group>
      <B size={[GLASS_DOOR_W + 0.3, 0.07, 0.22]} pos={[0, 0.03, 0]} mat={M.steel} />
      <B size={[GLASS_DOOR_W + 0.3, 0.08, 0.22]} pos={[0, GLASS_DOOR_H + 0.02, 0]} mat={M.steel} />
    </group>
  );
}

export default function Doors() {
  return (
    <group>
      <HingedDoor z={PARTITION_1_Z} openFrom={0.15} openTo={0.25} />
      <HingedDoor z={PARTITION_2_Z} openFrom={0.4} openTo={0.51} />
      <SlidingGlassDoor z={PARTITION_3_Z} openFrom={0.64} openTo={0.75} />
    </group>
  );
}
