'use client';

import * as THREE from 'three';
import { B, Cyl, Plant, Soft, Sph } from './prims';
import { M } from './materials';

type Vec3 = [number, number, number];

/* ------------------------------------------------------------------ seating */

/** Low lounge chair in houndstooth, built facing -Z and rotated into place. */
function Armchair({ pos, rotY = 0, mat = M.houndstooth }: { pos: Vec3; rotY?: number; mat?: THREE.Material }) {
  return (
    <group position={pos} rotation={[0, rotY, 0]}>
      {/* shell */}
      <B size={[0.94, 0.14, 0.9]} pos={[0, 0.4, 0]} mat={mat} cast />
      <Soft size={[0.88, 0.24, 0.84]} pos={[0, 0.55, -0.01]} mat={mat} cast />
      <B size={[0.94, 0.84, 0.16]} pos={[0, 0.84, 0.38]} mat={mat} cast />
      <Soft size={[0.82, 0.54, 0.2]} pos={[0, 0.78, 0.26]} mat={mat} />
      {/* arms with a piped top edge */}
      <B size={[0.14, 0.28, 0.88]} pos={[-0.4, 0.6, 0]} mat={mat} />
      <B size={[0.14, 0.28, 0.88]} pos={[0.4, 0.6, 0]} mat={mat} />
      <Cyl r={0.035} h={0.88} pos={[-0.4, 0.74, 0]} rot={[Math.PI / 2, 0, 0]} mat={M.fabricCream} seg={10} />
      <Cyl r={0.035} h={0.88} pos={[0.4, 0.74, 0]} rot={[Math.PI / 2, 0, 0]} mat={M.fabricCream} seg={10} />
      {/* slim blackened legs */}
      {[
        [-0.38, -0.33],
        [0.38, -0.33],
        [-0.38, 0.33],
        [0.38, 0.33],
      ].map(([x, z], i) => (
        <Cyl key={i} r={0.022} h={0.34} pos={[x, 0.17, z]} mat={M.blackMetal} seg={8} />
      ))}
      <Soft size={[0.34, 0.34, 0.14]} pos={[0.1, 0.72, 0.2]} rot={[0.2, 0, 0.1]} mat={M.fabricCream} />
    </group>
  );
}

function SectionalSofa() {
  const seat = M.fabricWhite;
  return (
    <group>
      {/* recessed plinth gives the sofa a shadow gap at the floor */}
      <B size={[0.92, 0.1, 3.8]} pos={[3.0, 0.05, 0.7]} mat={M.blackMetal} />
      <B size={[2.7, 0.1, 1.0]} pos={[2.1, 0.05, -1.45]} mat={M.blackMetal} />

      {/* long run along Z, facing the glazing */}
      <B size={[1.12, 0.26, 4.0]} pos={[3.0, 0.23, 0.7]} mat={seat} cast />
      <Cyl r={0.025} h={4.0} pos={[2.44, 0.36, 0.7]} rot={[Math.PI / 2, 0, 0]} mat={M.fabricCream} seg={8} />
      {[-0.55, 0.7, 1.95].map((z, i) => (
        <Soft key={i} size={[1.04, 0.3, 1.18]} pos={[2.96, 0.5, z]} mat={seat} cast />
      ))}
      <B size={[0.3, 0.8, 4.0]} pos={[3.42, 0.6, 0.7]} mat={seat} cast />
      {[-0.55, 0.7, 1.95].map((z, i) => (
        <Soft key={'b' + i} size={[0.3, 0.6, 1.12]} pos={[3.22, 0.8, z]} mat={seat} />
      ))}
      <B size={[1.12, 0.56, 0.28]} pos={[3.0, 0.46, 2.84]} mat={seat} cast />
      <Cyl r={0.045} h={1.12} pos={[3.0, 0.74, 2.84]} rot={[0, 0, Math.PI / 2]} mat={seat} seg={10} />

      {/* chaise return along X */}
      <B size={[2.9, 0.26, 1.2]} pos={[2.1, 0.23, -1.45]} mat={seat} cast />
      {[1.1, 2.3].map((x, i) => (
        <Soft key={'c' + i} size={[1.12, 0.3, 1.12]} pos={[x, 0.5, -1.45]} mat={seat} cast />
      ))}
      <B size={[2.9, 0.46, 0.26]} pos={[2.1, 0.44, -1.95]} mat={seat} />
      <B size={[0.26, 0.52, 1.2]} pos={[0.78, 0.46, -1.45]} mat={seat} cast />
      <Cyl r={0.045} h={1.2} pos={[0.78, 0.74, -1.45]} rot={[Math.PI / 2, 0, 0]} mat={seat} seg={10} />

      {/* cushions: linen, houndstooth, taupe */}
      <Soft size={[0.22, 0.48, 0.48]} pos={[3.14, 0.82, -0.1]} rot={[0, 0, 0.14]} mat={M.fabricBeige} />
      <Soft size={[0.2, 0.42, 0.42]} pos={[3.16, 0.78, 0.42]} rot={[0, 0, -0.1]} mat={M.houndstooth} />
      <Soft size={[0.2, 0.44, 0.44]} pos={[3.14, 0.8, 1.4]} rot={[0, 0, 0.08]} mat={M.fabricTaupe} />
      <Soft size={[0.2, 0.4, 0.4]} pos={[3.1, 0.76, 2.26]} mat={M.fabricCream} />
      <Soft size={[0.44, 0.42, 0.2]} pos={[1.6, 0.78, -1.84]} mat={M.houndstooth} />
      <Soft size={[0.4, 0.38, 0.2]} pos={[2.5, 0.76, -1.84]} mat={M.fabricBeige} />

      {/* throw draped over the chaise */}
      <B size={[1.0, 0.05, 0.9]} pos={[1.5, 0.67, -1.3]} rot={[0, 0.12, 0]} mat={M.fabricTaupe} />
      <B size={[0.22, 0.34, 0.86]} pos={[1.02, 0.5, -1.28]} rot={[0, 0.12, 0.1]} mat={M.fabricTaupe} />
    </group>
  );
}

/* -------------------------------------------------------------------- tables */

function CoffeeTable() {
  return (
    <group position={[1.15, 0, 0.75]}>
      {/* walnut drum with a marble inlay top */}
      <Cyl r={0.74} h={0.08} pos={[0, 0.42, 0]} mat={M.woodWalnut} seg={30} cast />
      <Cyl r={0.6} h={0.03} pos={[0, 0.465, 0]} mat={M.marble} seg={28} />
      <Cyl r={0.5} h={0.3} pos={[0, 0.25, 0]} mat={M.woodWalnut} seg={26} />
      <Cyl r={0.66} h={0.05} pos={[0, 0.12, 0]} mat={M.woodWarm} seg={26} />
      <Cyl r={0.6} h={0.03} pos={[0, 0.035, 0]} mat={M.blackMetal} seg={24} />

      {/* styling: book stack, bowl, candle, sprig */}
      <B size={[0.36, 0.045, 0.27]} pos={[-0.22, 0.5, 0.1]} rot={[0, 0.2, 0]} mat={M.artCanvas} />
      <B size={[0.34, 0.04, 0.25]} pos={[-0.21, 0.54, 0.08]} rot={[0, 0.08, 0]} mat={M.wallCharcoal} />
      <B size={[0.32, 0.035, 0.24]} pos={[-0.22, 0.576, 0.09]} rot={[0, 0.28, 0]} mat={M.fabricTaupe} />
      <Cyl r={0.17} rTop={0.2} h={0.1} pos={[0.26, 0.54, 0.16]} mat={M.ceramic} seg={20} />
      <Sph r={0.05} pos={[0.26, 0.58, 0.16]} mat={M.woodLight} seg={10} />
      <Sph r={0.05} pos={[0.33, 0.58, 0.12]} mat={M.woodLight} seg={10} />
      <Cyl r={0.055} h={0.14} pos={[0.1, 0.56, -0.3]} mat={M.ceramic} seg={14} />
      <Cyl r={0.04} h={0.04} pos={[0.1, 0.65, -0.3]} mat={M.cove} seg={10} />
      <Cyl r={0.08} rTop={0.06} h={0.24} pos={[-0.3, 0.6, -0.3]} mat={M.goldSoft} seg={16} />
      <Cyl r={0.012} h={0.42} pos={[-0.3, 0.84, -0.3]} rot={[0.14, 0, 0.1]} mat={M.foliageLight} seg={6} />
      <Soft size={[0.16, 0.2, 0.16]} pos={[-0.33, 1.04, -0.3]} mat={M.foliageLight} />
    </group>
  );
}

function SideTable({ pos }: { pos: Vec3 }) {
  return (
    <group position={pos}>
      <Cyl r={0.28} h={0.05} pos={[0, 0.52, 0]} mat={M.marble} seg={22} />
      <Cyl r={0.038} h={0.5} pos={[0, 0.27, 0]} mat={M.goldSoft} seg={10} />
      <Cyl r={0.22} h={0.03} pos={[0, 0.015, 0]} mat={M.blackMetal} seg={20} />
      <Cyl r={0.055} h={0.12} pos={[0.07, 0.6, 0]} mat={M.ceramic} seg={14} />
    </group>
  );
}

/** Pair of nesting tables by the chaise. */
function NestTables({ pos }: { pos: Vec3 }) {
  return (
    <group position={pos}>
      <Cyl r={0.3} h={0.045} pos={[0, 0.44, 0]} mat={M.woodWalnut} seg={22} />
      <Cyl r={0.03} h={0.44} pos={[0, 0.22, 0]} mat={M.blackMetal} seg={8} />
      <Cyl r={0.26} h={0.025} pos={[0, 0.01, 0]} mat={M.blackMetal} seg={20} />
      <Cyl r={0.25} h={0.04} pos={[0.42, 0.34, 0.14]} mat={M.marbleDark} seg={20} />
      <Cyl r={0.028} h={0.34} pos={[0.42, 0.17, 0.14]} mat={M.goldSoft} seg={8} />
      <Cyl r={0.2} h={0.025} pos={[0.42, 0.01, 0.14]} mat={M.blackMetal} seg={18} />
    </group>
  );
}

/* ------------------------------------------------------------------ joinery */

function Credenza() {
  return (
    <group position={[5.0, 0, -1.1]}>
      <B size={[0.6, 0.62, 3.4]} pos={[0, 0.5, 0]} mat={M.woodWalnut} cast />
      <B size={[0.66, 0.05, 3.48]} pos={[0, 0.84, 0]} mat={M.marbleDark} />
      {/* drawer reveals */}
      {[-1.3, -0.55, 0.9, 1.45].map((z, i) => (
        <B key={i} size={[0.02, 0.56, 0.02]} pos={[-0.31, 0.5, z]} mat={M.blackMetal} />
      ))}
      {/* lit glass-fronted centre bay */}
      <B size={[0.52, 0.5, 1.4]} pos={[0.03, 0.5, 0.18]} mat={M.woodWarm} />
      <B size={[0.04, 0.46, 1.34]} pos={[-0.29, 0.5, 0.18]} mat={M.glass} />
      <B size={[0.44, 0.02, 1.3]} pos={[0.0, 0.5, 0.18]} mat={M.goldSoft} />
      <B size={[0.4, 0.015, 1.26]} pos={[0.0, 0.52, 0.18]} mat={M.cove} />
      <Cyl r={0.06} rTop={0.045} h={0.18} pos={[0.0, 0.62, -0.2]} mat={M.goldSoft} seg={12} />
      <Cyl r={0.05} h={0.14} pos={[0.0, 0.6, 0.5]} mat={M.ceramic} seg={12} />
      <pointLight position={[0.5, 0.6, 0.18]} intensity={0.9} distance={2.4} color="#FFD79F" />
      {/* plinth */}
      <B size={[0.52, 0.2, 3.3]} pos={[0.04, 0.1, 0]} mat={M.blackMetal} />
      {/* objects on top */}
      <Cyl r={0.13} rTop={0.09} h={0.38} pos={[-0.06, 1.06, -1.15]} mat={M.ceramic} seg={18} />
      <Cyl r={0.014} h={0.6} pos={[-0.06, 1.44, -1.15]} rot={[0.1, 0, 0.12]} mat={M.woodWarm} seg={6} />
      <Soft size={[0.2, 0.26, 0.2]} pos={[-0.1, 1.72, -1.15]} mat={M.foliageLight} />
      <Cyl r={0.08} rTop={0.11} h={0.26} pos={[-0.04, 1.0, 1.25]} mat={M.goldSoft} seg={16} />
      <B size={[0.3, 0.035, 0.42]} pos={[-0.05, 0.88, 0.62]} rot={[0, 0.15, 0]} mat={M.artCanvas} />
      <B size={[0.28, 0.03, 0.4]} pos={[-0.05, 0.915, 0.6]} mat={M.wallCharcoal} />
      <Sph r={0.09} pos={[-0.04, 0.97, 0.6]} mat={M.woodLight} seg={12} scale={[1, 0.8, 1]} />
    </group>
  );
}

function Artwork() {
  return (
    <group position={[5.3, 1.95, -1.1]}>
      {/* walnut frame with a brass slip */}
      <B size={[0.1, 1.44, 2.14]} pos={[-0.02, 0, 0]} mat={M.woodWalnut} />
      <B size={[0.07, 1.34, 2.04]} pos={[-0.04, 0, 0]} mat={M.goldSoft} />
      <mesh position={[-0.09, 0, 0]} rotation={[0, -Math.PI / 2, 0]} material={M.artwork}>
        <planeGeometry args={[1.94, 1.24]} />
      </mesh>
      {/* picture light */}
      <Cyl r={0.03} h={0.9} pos={[-0.26, 0.86, 0]} rot={[Math.PI / 2, 0, 0]} mat={M.goldSoft} seg={10} />
      <B size={[0.1, 0.05, 0.86]} pos={[-0.26, 0.82, 0]} mat={M.cove} />
      <B size={[0.05, 0.3, 0.05]} pos={[-0.12, 0.92, 0]} mat={M.goldSoft} />
      <pointLight position={[-0.5, 0.6, 0]} intensity={2.6} distance={3.6} color="#FFE2BA" />
    </group>
  );
}

/** Slim line-art piece above the entry console. */
function LineArt() {
  return (
    <group position={[5.32, 1.75, 4.0]}>
      <B size={[0.07, 1.0, 0.76]} pos={[0, 0, 0]} mat={M.artCanvas} />
      <B size={[0.09, 1.08, 0.84]} pos={[0.015, 0, 0]} mat={M.blackMetal} />
      {Array.from({ length: 14 }).map((_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <B
            key={i}
            size={[0.008, 0.3, 0.012]}
            pos={[-0.04, Math.sin(a) * 0.2, Math.cos(a) * 0.2]}
            rot={[a, 0, 0]}
            mat={M.artInk}
          />
        );
      })}
    </group>
  );
}

/* ----------------------------------------------------------------- lighting */

function FloorLamp({ pos }: { pos: Vec3 }) {
  return (
    <group position={pos}>
      <Cyl r={0.19} h={0.05} pos={[0, 0.025, 0]} mat={M.marbleDark} seg={20} />
      <Cyl r={0.022} h={1.52} pos={[0, 0.8, 0]} mat={M.goldSoft} seg={10} />
      <Cyl r={0.31} rTop={0.25} h={0.36} pos={[0, 1.7, 0]} mat={M.lampShade} seg={22} />
      <Cyl r={0.245} h={0.02} pos={[0, 1.88, 0]} mat={M.cove} seg={20} />
      <pointLight position={[0, 1.6, 0]} intensity={4} distance={6} color="#FFD9A8" />
    </group>
  );
}

/* --------------------------------------------------------------------- room */

export default function LivingRoom() {
  return (
    <group>
      {/* layered rug: flat-weave base with a softer inner field */}
      <B size={[6.0, 0.022, 6.2]} pos={[1.7, 0.011, 0.6]} mat={M.rugLight} recv />
      <B size={[5.5, 0.012, 5.7]} pos={[1.7, 0.028, 0.6]} mat={M.fabricCream} recv />
      <B size={[5.1, 0.006, 5.3]} pos={[1.7, 0.035, 0.6]} mat={M.rugLight} />

      <SectionalSofa />
      <CoffeeTable />
      <NestTables pos={[0.0, 0, -0.9]} />

      <Armchair pos={[-1.95, 0, 2.5]} rotY={-Math.PI / 2 + 0.26} />
      <Armchair pos={[-1.95, 0, 0.3]} rotY={-Math.PI / 2 - 0.2} />
      <SideTable pos={[-2.35, 0, 1.42]} />

      {/* ottoman at the foot of the chaise, with a tray */}
      <group position={[0.35, 0, -2.5]}>
        <Soft size={[1.25, 0.42, 0.72]} pos={[0, 0.3, 0]} mat={M.fabricBeige} cast />
        <B size={[1.2, 0.08, 0.68]} pos={[0, 0.1, 0]} mat={M.blackMetal} />
        <B size={[0.46, 0.025, 0.34]} pos={[0.1, 0.52, 0]} rot={[0, 0.1, 0]} mat={M.woodWarm} />
        <B size={[0.1, 0.1, 0.1]} pos={[0.2, 0.57, 0.04]} mat={M.ceramic} />
        <B size={[0.26, 0.03, 0.2]} pos={[0.02, 0.55, -0.03]} mat={M.artCanvas} />
      </group>

      <Credenza />
      <Artwork />
      <LineArt />
      <FloorLamp pos={[-3.95, 0, 3.95]} />

      {/* console by the entry wall */}
      <group position={[4.95, 0, 4.0]}>
        <B size={[0.48, 0.06, 2.0]} pos={[0, 0.78, 0]} mat={M.marbleDark} />
        <B size={[0.42, 0.03, 1.9]} pos={[0, 0.5, 0]} mat={M.woodWalnut} />
        <B size={[0.06, 0.78, 0.06]} pos={[0, 0.39, -0.9]} mat={M.goldSoft} />
        <B size={[0.06, 0.78, 0.06]} pos={[0, 0.39, 0.9]} mat={M.goldSoft} />
        <Cyl r={0.1} rTop={0.07} h={0.3} pos={[0, 0.96, -0.5]} mat={M.ceramic} seg={16} />
        <Cyl r={0.07} rTop={0.1} h={0.24} pos={[0, 0.93, 0.45]} mat={M.goldSoft} seg={16} />
        <Sph r={0.1} pos={[0, 0.88, 0.02]} mat={M.woodLight} seg={12} scale={[1, 1.5, 1]} />
      </group>

      {/* tall tree against the glazing, plus smaller greenery */}
      <group position={[-4.55, 0, -2.9]}>
        <Cyl r={0.34} rTop={0.4} h={0.66} pos={[0, 0.33, 0]} mat={M.terracotta} />
        <Cyl r={0.42} h={0.06} pos={[0, 0.67, 0]} mat={M.terracotta} />
        <Cyl r={0.04} h={1.5} pos={[0, 1.4, 0]} mat={M.woodWarm} seg={8} />
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2 + i * 0.4;
          const y = 1.2 + (i % 5) * 0.28;
          const rad = 0.42 + ((i * 13) % 5) * 0.08;
          return (
            <mesh
              key={i}
              position={[Math.sin(a) * rad, y, Math.cos(a) * rad]}
              rotation={[0, a, -0.5]}
              scale={[0.12, 0.6, 0.46]}
              material={i % 3 ? M.foliage : M.foliageLight}
            >
              <sphereGeometry args={[0.5, 8, 6]} />
            </mesh>
          );
        })}
      </group>
      <Plant pos={[4.45, 0, 2.3]} scale={1.1} potMat={M.ceramic} leafMat={M.foliage} />
      <Plant pos={[-2.75, 0, -3.6]} scale={0.95} potMat={M.terracotta} leafMat={M.foliageLight} />
    </group>
  );
}
