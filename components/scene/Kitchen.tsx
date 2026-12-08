'use client';

import { B, Cyl, Plant, Soft } from './prims';
import { M } from './materials';

type Vec3 = [number, number, number];

const RUN_X = -5.08; // cabinetry face line
const ISLAND_X = -2.6;
const ISLAND_Z = -23.2;

function FlutedFront({
  count,
  z0,
  step,
  x,
  y,
  h,
  depth = 0.05,
}: {
  count: number;
  z0: number;
  step: number;
  x: number;
  y: number;
  h: number;
  depth?: number;
}) {
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => (
        <B key={i} size={[depth, h, step * 0.55]} pos={[x, y, z0 + i * step]} mat={M.ceramic} />
      ))}
    </group>
  );
}

function BaseRun() {
  return (
    <group>
      <B size={[0.68, 0.84, 8.2]} pos={[RUN_X, 0.5, -23.4]} mat={M.ceramic} cast />
      <B size={[0.7, 0.08, 8.2]} pos={[RUN_X, 0.04, -23.4]} mat={M.goldSoft} />
      <FlutedFront count={38} z0={-27.4} step={0.21} x={RUN_X + 0.35} y={0.5} h={0.8} />
      {/* marble worktop with a short upstand */}
      <B size={[0.76, 0.07, 8.4]} pos={[RUN_X - 0.02, 0.95, -23.4]} mat={M.marble} />
      <B size={[0.06, 1.25, 8.4]} pos={[RUN_X - 0.37, 1.6, -23.4]} mat={M.marble} />
      {/* sink + tap */}
      <B size={[0.5, 0.03, 0.9]} pos={[RUN_X, 0.99, -20.6]} mat={M.steel} />
      <Cyl r={0.025} h={0.42} pos={[RUN_X - 0.26, 1.2, -20.6]} mat={M.goldSoft} seg={10} />
      <Cyl r={0.022} h={0.26} pos={[RUN_X - 0.13, 1.4, -20.6]} rot={[0, 0, Math.PI / 2]} mat={M.goldSoft} seg={10} />
      {/* hob */}
      <B size={[0.56, 0.02, 0.9]} pos={[RUN_X, 1.0, -23.4]} mat={M.blackMetal} />
    </group>
  );
}

function UpperRun() {
  return (
    <group>
      {/* glazed display cabinets with warm interior light */}
      {[-26.1, -20.7].map((z, i) => (
        <group key={i}>
          <B size={[0.44, 1.05, 2.3]} pos={[RUN_X + 0.1, 2.3, z]} mat={M.ceramic} />
          <B size={[0.47, 1.1, 2.36]} pos={[RUN_X + 0.09, 2.3, z]} mat={M.goldSoft} />
          <B size={[0.42, 0.98, 2.24]} pos={[RUN_X + 0.13, 2.3, z]} mat={M.wallIvory} />
          <B size={[0.06, 0.96, 2.2]} pos={[RUN_X - 0.14, 2.3, z]} mat={M.glass} />
          <B size={[0.4, 0.04, 2.2]} pos={[RUN_X + 0.1, 2.3, z]} mat={M.goldSoft} />
          <B size={[0.36, 0.03, 2.1]} pos={[RUN_X + 0.12, 2.76, z]} mat={M.cove} />
          <B size={[0.36, 0.03, 2.1]} pos={[RUN_X + 0.12, 1.83, z]} mat={M.cove} />
          <pointLight position={[RUN_X + 0.5, 2.3, z]} intensity={2.4} distance={3.6} color="#FFD79F" />
          {/* styling inside the niche */}
          {[-0.7, 0, 0.72].map((dz, j) => (
            <Cyl key={j} r={0.07} rTop={0.05} h={0.22} pos={[RUN_X + 0.1, 2.44, z + dz]} mat={M.goldSoft} seg={12} />
          ))}
          {[-0.5, 0.4].map((dz, j) => (
            <Cyl key={'c' + j} r={0.06} h={0.18} pos={[RUN_X + 0.1, 1.97, z + dz]} mat={M.ceramic} seg={12} />
          ))}
        </group>
      ))}
      {/* extractor hood */}
      <group position={[RUN_X + 0.02, 0, -23.4]}>
        <B size={[0.62, 0.3, 1.2]} pos={[0, 1.78, 0]} mat={M.steel} />
        <B size={[0.44, 0.9, 0.8]} pos={[0.04, 2.4, 0]} mat={M.steel} />
        <B size={[0.64, 0.04, 1.22]} pos={[0, 1.62, 0]} mat={M.blackMetal} />
        <B size={[0.5, 0.02, 1.0]} pos={[0, 1.6, 0]} mat={M.cove} />
      </group>
      {/* tall integrated units at the room end */}
      <B size={[0.68, 2.6, 1.6]} pos={[RUN_X, 1.3, -28.3]} mat={M.ceramic} cast />
      <FlutedFront count={7} z0={-29.0} step={0.21} x={RUN_X + 0.35} y={1.3} h={2.5} />
      <B size={[0.05, 0.9, 0.05]} pos={[RUN_X + 0.37, 1.5, -28.9]} mat={M.goldSoft} />
      <B size={[0.68, 2.6, 1.4]} pos={[RUN_X, 1.3, -18.5]} mat={M.ceramic} cast />
      <B size={[0.06, 1.5, 0.9]} pos={[RUN_X + 0.36, 1.5, -18.5]} mat={M.blackMetal} />
    </group>
  );
}

function IslandTable() {
  return (
    <group>
      {/* fluted island base with a gold plinth */}
      <B size={[1.5, 0.82, 4.3]} pos={[ISLAND_X, 0.46, ISLAND_Z]} mat={M.ceramic} cast />
      <B size={[1.56, 0.1, 4.36]} pos={[ISLAND_X, 0.05, ISLAND_Z]} mat={M.gold} />
      <FlutedFront count={20} z0={ISLAND_Z - 2.0} step={0.21} x={ISLAND_X + 0.76} y={0.46} h={0.78} />
      <FlutedFront count={20} z0={ISLAND_Z - 2.0} step={0.21} x={ISLAND_X - 0.76} y={0.46} h={0.78} />
      <B size={[1.76, 0.1, 4.6]} pos={[ISLAND_X, 0.92, ISLAND_Z]} mat={M.marble} />
      <B size={[1.68, 0.02, 4.5]} pos={[ISLAND_X, 0.98, ISLAND_Z]} mat={M.marbleDark} />
      {/* table runner + settings */}
      <B size={[0.5, 0.012, 4.2]} pos={[ISLAND_X, 1.0, ISLAND_Z]} mat={M.fabricBeige} />
      {[-1.5, -0.5, 0.5, 1.5].map((dz, i) => (
        <group key={i}>
          <Cyl r={0.17} h={0.02} pos={[ISLAND_X - 0.5, 1.0, ISLAND_Z + dz]} mat={M.ceramic} seg={18} />
          <Cyl r={0.12} h={0.025} pos={[ISLAND_X - 0.5, 1.02, ISLAND_Z + dz]} mat={M.goldSoft} seg={16} />
          <Cyl r={0.17} h={0.02} pos={[ISLAND_X + 0.5, 1.0, ISLAND_Z + dz]} mat={M.ceramic} seg={18} />
          <Cyl r={0.12} h={0.025} pos={[ISLAND_X + 0.5, 1.02, ISLAND_Z + dz]} mat={M.goldSoft} seg={16} />
        </group>
      ))}
      {/* centrepiece */}
      <Cyl r={0.13} rTop={0.1} h={0.26} pos={[ISLAND_X, 1.12, ISLAND_Z]} mat={M.goldSoft} seg={18} />
      <Soft size={[0.4, 0.3, 0.4]} pos={[ISLAND_X, 1.36, ISLAND_Z]} mat={M.fabricWhite} />
    </group>
  );
}

function DiningChair({ pos, rotY }: { pos: Vec3; rotY: number }) {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      <B size={[0.5, 0.1, 0.5]} pos={[0, 0.46, 0]} mat={M.fabricCream} cast />
      <Soft size={[0.48, 0.14, 0.48]} pos={[0, 0.55, 0]} mat={M.fabricCream} />
      <B size={[0.5, 0.74, 0.12]} pos={[0, 0.85, 0.22]} mat={M.fabricCream} cast />
      {[
        [-0.2, -0.2],
        [0.2, -0.2],
        [-0.2, 0.2],
        [0.2, 0.2],
      ].map(([x, z], i) => (
        <Cyl key={i} r={0.018} h={0.46} pos={[x, 0.23, z]} mat={M.goldSoft} seg={8} />
      ))}
    </group>
  );
}

function Pendants() {
  const drops = [
    [-0.26, 2.52, -0.5],
    [0.0, 2.3, 0.0],
    [0.26, 2.6, 0.45],
    [-0.1, 2.42, 0.9],
    [0.18, 2.34, -0.95],
  ] as Vec3[];
  return (
    <group position={[ISLAND_X, 0, ISLAND_Z]}>
      <Cyl r={0.42} h={0.05} pos={[0, 3.0, 0]} mat={M.gold} seg={24} />
      {drops.map((d, i) => (
        <group key={i}>
          <Cyl r={0.006} h={3.0 - d[1]} pos={[d[0], (3.0 + d[1]) / 2, d[2]]} mat={M.goldSoft} seg={6} />
          <Cyl r={0.055} h={0.42} pos={[d[0], d[1] - 0.2, d[2]]} mat={M.gold} seg={14} />
          <Cyl r={0.05} h={0.08} pos={[d[0], d[1] - 0.43, d[2]]} mat={M.cove} seg={14} />
        </group>
      ))}
      <pointLight position={[0, 2.1, 0]} intensity={9} distance={9} color="#FFDCAC" />
    </group>
  );
}

function Niche({ z }: { z: number }) {
  const shelves = [0.95, 1.52, 2.09];
  return (
    <group>
      {/* recess: back panel set into the wall */}
      <B size={[0.08, 1.95, 1.75]} pos={[5.42, 1.62, z]} mat={M.woodWarm} />
      <B size={[0.34, 1.95, 0.08]} pos={[5.25, 1.62, z - 0.87]} mat={M.ceramic} />
      <B size={[0.34, 1.95, 0.08]} pos={[5.25, 1.62, z + 0.87]} mat={M.ceramic} />
      <B size={[0.34, 0.08, 1.75]} pos={[5.25, 2.6, z]} mat={M.ceramic} />
      <B size={[0.34, 0.08, 1.75]} pos={[5.25, 0.63, z]} mat={M.marble} />
      {/* gold surround on the room face */}
      <B size={[0.05, 2.1, 0.09]} pos={[5.1, 1.62, z - 0.92]} mat={M.gold} />
      <B size={[0.05, 2.1, 0.09]} pos={[5.1, 1.62, z + 0.92]} mat={M.gold} />
      <B size={[0.05, 0.09, 1.93]} pos={[5.1, 2.67, z]} mat={M.gold} />
      <B size={[0.05, 0.09, 1.93]} pos={[5.1, 0.57, z]} mat={M.gold} />
      {shelves.map((y, j) => (
        <group key={j}>
          <B size={[0.32, 0.05, 1.7]} pos={[5.26, y, z]} mat={M.goldSoft} />
          <B size={[0.26, 0.015, 1.6]} pos={[5.26, y + 0.04, z]} mat={M.cove} />
          <Cyl r={0.085} rTop={0.055} h={0.3} pos={[5.24, y + 0.2, z - 0.48]} mat={M.goldSoft} seg={14} />
          <Cyl r={0.07} h={0.22} pos={[5.26, y + 0.16, z - 0.1]} mat={M.ceramic} seg={14} />
          <Soft size={[0.18, 0.2, 0.2]} pos={[5.24, y + 0.3, z - 0.1]} mat={M.foliageLight} />
          <B size={[0.16, 0.26, 0.05]} pos={[5.3, y + 0.18, z + 0.42]} mat={M.artCanvas} />
          <B size={[0.14, 0.24, 0.04]} pos={[5.3, y + 0.17, z + 0.5]} mat={M.woodWalnut} />
        </group>
      ))}
      <pointLight position={[4.85, 1.7, z]} intensity={1.5} distance={3.2} color="#FFD79F" />
    </group>
  );
}

function DisplayWall() {
  return (
    <group>
      {[-19.6, -22.0, -24.4, -26.8].map((z, i) => (
        <Niche key={i} z={z} />
      ))}
    </group>
  );
}

export default function Kitchen() {
  return (
    <group>
      <BaseRun />
      <UpperRun />
      <IslandTable />
      {[-1.6, -0.55, 0.5, 1.55].map((dz, i) => (
        <DiningChair key={i} pos={[ISLAND_X + 1.18, 0, ISLAND_Z + dz]} rotY={Math.PI / 2} />
      ))}
      {[-1.6, -0.55, 0.5, 1.55].map((dz, i) => (
        <DiningChair key={'l' + i} pos={[ISLAND_X - 1.18, 0, ISLAND_Z + dz]} rotY={-Math.PI / 2} />
      ))}
      <Pendants />
      <DisplayWall />

      {/* soft rug under the dining end */}
      <B size={[3.4, 0.02, 5.4]} pos={[ISLAND_X, 0.01, ISLAND_Z]} mat={M.rugLight} recv />

      <Plant pos={[4.4, 0, -27.8]} scale={1.2} potMat={M.ceramic} leafMat={M.foliageLight} />
      <Plant pos={[-4.3, 0, -26.9]} scale={0.8} potMat={M.goldSoft} leafMat={M.foliage} />
      <Plant pos={[3.9, 0, -18.6]} scale={1.0} potMat={M.ceramic} leafMat={M.foliage} />
    </group>
  );
}
