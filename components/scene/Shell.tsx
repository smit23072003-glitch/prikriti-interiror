'use client';

import * as THREE from 'three';
import { useMemo } from 'react';
import { B, Cyl, Slats } from './prims';
import { M } from './materials';
import {
  BALCONY,
  BEDROOM,
  DOOR_H,
  DOOR_W,
  GLASS_DOOR_H,
  GLASS_DOOR_W,
  KITCHEN,
  LIVING,
  PARTITION_1_Z,
  PARTITION_2_Z,
  PARTITION_3_Z,
  WALL_T,
} from './constants';

type Vec3 = [number, number, number];

/** A wall running along X at a fixed Z, with a rectangular door opening. */
function WallZ({
  z,
  xMin,
  xMax,
  h,
  openW,
  openH,
  openX = 0,
  mat,
  t = WALL_T,
}: {
  z: number;
  xMin: number;
  xMax: number;
  h: number;
  openW: number;
  openH: number;
  openX?: number;
  mat: THREE.Material;
  t?: number;
}) {
  const leftW = openX - openW / 2 - xMin;
  const rightW = xMax - (openX + openW / 2);
  return (
    <group>
      <B size={[leftW, h, t]} pos={[xMin + leftW / 2, h / 2, z]} mat={mat} recv />
      <B size={[rightW, h, t]} pos={[xMax - rightW / 2, h / 2, z]} mat={mat} recv />
      <B size={[openW, h - openH, t]} pos={[openX, openH + (h - openH) / 2, z]} mat={mat} recv />
      <B size={[0.1, openH, t + 0.06]} pos={[openX - openW / 2 - 0.05, openH / 2, z]} mat={M.woodWalnut} />
      <B size={[0.1, openH, t + 0.06]} pos={[openX + openW / 2 + 0.05, openH / 2, z]} mat={M.woodWalnut} />
      <B size={[openW + 0.2, 0.1, t + 0.06]} pos={[openX, openH + 0.05, z]} mat={M.woodWalnut} />
    </group>
  );
}

/** Recessed ceiling with a warm LED cove, built from four soffit borders. */
function CoveCeiling({
  xMin,
  xMax,
  zFront,
  zBack,
  h,
  inset = 1.0,
  drop = 0.3,
  mat = M.ceiling,
  glow = M.cove,
}: {
  xMin: number;
  xMax: number;
  zFront: number;
  zBack: number;
  h: number;
  inset?: number;
  drop?: number;
  mat?: THREE.Material;
  glow?: THREE.Material;
}) {
  const w = xMax - xMin;
  const d = zFront - zBack;
  const cx = (xMin + xMax) / 2;
  const cz = (zFront + zBack) / 2;
  return (
    <group>
      <B size={[w, 0.16, d]} pos={[cx, h + 0.08, cz]} mat={mat} />
      <B size={[w, drop, inset]} pos={[cx, h - drop / 2, zFront - inset / 2]} mat={mat} />
      <B size={[w, drop, inset]} pos={[cx, h - drop / 2, zBack + inset / 2]} mat={mat} />
      <B size={[inset, drop, d - inset * 2]} pos={[xMin + inset / 2, h - drop / 2, cz]} mat={mat} />
      <B size={[inset, drop, d - inset * 2]} pos={[xMax - inset / 2, h - drop / 2, cz]} mat={mat} />
      <B size={[w - inset * 2, 0.05, 0.06]} pos={[cx, h - drop + 0.06, zFront - inset + 0.05]} mat={glow} />
      <B size={[w - inset * 2, 0.05, 0.06]} pos={[cx, h - drop + 0.06, zBack + inset - 0.05]} mat={glow} />
      <B size={[0.06, 0.05, d - inset * 2]} pos={[xMin + inset - 0.05, h - drop + 0.06, cz]} mat={glow} />
      <B size={[0.06, 0.05, d - inset * 2]} pos={[xMax - inset + 0.05, h - drop + 0.06, cz]} mat={glow} />
    </group>
  );
}

/** A gathered sheer, built from folds rather than a flat card. */
function CurtainStack({ x, z, h, folds = 9 }: { x: number; z: number; h: number; folds?: number }) {
  return (
    <group>
      {Array.from({ length: folds }).map((_, i) => {
        const t = i / (folds - 1);
        const depth = 0.07 + Math.abs(Math.sin(i * 1.8)) * 0.1;
        return (
          <B
            key={i}
            size={[depth, h - 0.16, 0.09]}
            pos={[x + depth * 0.5 + 0.02, (h - 0.16) / 2, z + (t - 0.5) * 0.5]}
            mat={M.sheer}
            cast
          />
        );
      })}
    </group>
  );
}

/** Floor-to-ceiling glazing along the living room glazed wall. */
function WindowWall({ zFront, zBack, x, h }: { zFront: number; zBack: number; x: number; h: number }) {
  const bays = 4;
  const d = zFront - zBack;
  const bayD = d / bays;
  return (
    <group>
      {Array.from({ length: bays }).map((_, i) => (
        <mesh
          key={i}
          position={[x, h / 2, zFront - bayD * (i + 0.5)]}
          rotation={[0, Math.PI / 2, 0]}
          material={M.glassClear}
        >
          <planeGeometry args={[bayD - 0.08, h - 0.1]} />
        </mesh>
      ))}
      {Array.from({ length: bays + 1 }).map((_, i) => (
        <B key={i} size={[0.1, h, 0.09]} pos={[x, h / 2, zFront - bayD * i]} mat={M.blackMetal} />
      ))}
      <B size={[0.12, 0.1, d]} pos={[x, 0.05, (zFront + zBack) / 2]} mat={M.blackMetal} />
      <B size={[0.12, 0.12, d]} pos={[x, h - 0.06, (zFront + zBack) / 2]} mat={M.blackMetal} />
      {/* curtain track tucked into the ceiling reveal */}
      <B size={[0.14, 0.07, d - 0.2]} pos={[x + 0.3, h - 0.17, (zFront + zBack) / 2]} mat={M.blackMetal} />
      {[zFront - bayD + 0.3, zFront - bayD * 2 + 0.3, zBack + 0.45].map((z, i) => (
        <CurtainStack key={'c' + i} x={x + 0.16} z={z} h={h} />
      ))}
    </group>
  );
}

/** Painted skirting with a shadow reveal, around a rectangular room. */
function Skirting({
  xMin,
  xMax,
  zFront,
  zBack,
  mat = M.wallIvory,
  skip,
}: {
  xMin: number;
  xMax: number;
  zFront: number;
  zBack: number;
  mat?: THREE.Material;
  skip?: ('left' | 'right' | 'front' | 'back')[];
}) {
  const d = zFront - zBack;
  const w = xMax - xMin;
  const cz = (zFront + zBack) / 2;
  const cx = (xMin + xMax) / 2;
  const off = skip ?? [];
  return (
    <group>
      {!off.includes('left') && (
        <>
          <B size={[0.05, 0.1, d]} pos={[xMin + 0.025, 0.05, cz]} mat={mat} />
          <B size={[0.02, 0.02, d]} pos={[xMin + 0.01, 0.11, cz]} mat={M.blackMetal} />
        </>
      )}
      {!off.includes('right') && (
        <>
          <B size={[0.05, 0.1, d]} pos={[xMax - 0.025, 0.05, cz]} mat={mat} />
          <B size={[0.02, 0.02, d]} pos={[xMax - 0.01, 0.11, cz]} mat={M.blackMetal} />
        </>
      )}
      {!off.includes('front') && <B size={[w, 0.1, 0.05]} pos={[cx, 0.05, zFront - 0.025]} mat={mat} />}
      {!off.includes('back') && <B size={[w, 0.1, 0.05]} pos={[cx, 0.05, zBack + 0.025]} mat={mat} />}
    </group>
  );
}

/** Recessed downlights: a trim ring, a lens and a soft pool of light. */
function Downlights({
  xs,
  zs,
  y,
  intensity = 2.2,
  distance = 6,
}: {
  xs: number[];
  zs: number[];
  y: number;
  intensity?: number;
  distance?: number;
}) {
  return (
    <group>
      {zs.map((z, i) =>
        xs.map((x, j) => (
          <group key={`${i}-${j}`}>
            <Cyl r={0.075} h={0.025} pos={[x, y, z]} mat={M.steel} seg={14} />
            <Cyl r={0.055} h={0.03} pos={[x, y - 0.012, z]} mat={M.cove} seg={14} />
          </group>
        )),
      )}
      {/* one soft fill stands in for the whole array — the lens discs carry the look */}
      <pointLight
        position={[xs[Math.floor(xs.length / 2)], y - 0.4, zs[Math.floor(zs.length / 2)]]}
        intensity={intensity}
        distance={distance}
        color="#FFE3BE"
      />
    </group>
  );
}

function LivingShell() {
  const r = LIVING;
  const d = r.zFront - r.zBack;
  const cz = (r.zFront + r.zBack) / 2;
  const h = r.height;
  return (
    <group>
      <B size={[11, 0.12, d]} pos={[0, -0.06, cz]} mat={M.marbleFloor} recv />
      <CoveCeiling xMin={r.xMin} xMax={r.xMax} zFront={r.zFront} zBack={r.zBack} h={h} inset={1.1} />

      {/* timber-lined ceiling slot over the glazing, with a linear LED */}
      <B size={[1.0, 0.26, d - 0.6]} pos={[r.xMin + 0.62, h - 0.13, cz]} mat={M.woodWalnut} />
      <B size={[0.86, 0.04, d - 0.9]} pos={[r.xMin + 0.62, h - 0.27, cz]} mat={M.cove} />
      <Downlights xs={[-2.2, 1.4, 4.2]} zs={[4.4, 1.2, -2.0]} y={h - 0.33} intensity={3.2} distance={9} />

      {/* back of house wall */}
      <B size={[11, h, WALL_T]} pos={[0, h / 2, r.zFront + WALL_T / 2]} mat={M.wallWarm} recv />
      {/* right wall: stone feature + walnut slat sections */}
      <B size={[WALL_T, h, d]} pos={[r.xMax + WALL_T / 2, h / 2, cz]} mat={M.wallStone} recv />
      <B size={[0.12, h, 2.6]} pos={[r.xMax - 0.05, h / 2, 3.2]} mat={M.woodWalnut} />
      <Slats
        count={13}
        width={0.2}
        height={h - 0.1}
        depth={0.14}
        spanStart={2.05}
        axis="z"
        y={(h - 0.1) / 2}
        fixed={r.xMax - 0.13}
        mat={M.woodWarm}
      />
      <B size={[0.12, h, 2.4]} pos={[r.xMax - 0.05, h / 2, -3.9]} mat={M.woodWalnut} />
      <Slats
        count={12}
        width={0.2}
        height={h - 0.1}
        depth={0.14}
        spanStart={-4.95}
        axis="z"
        y={(h - 0.1) / 2}
        fixed={r.xMax - 0.13}
        mat={M.woodWarm}
      />
      {/* stone panel joints behind the credenza */}
      {[-0.4, 1.1].map((z, i) => (
        <B key={'j' + i} size={[0.02, h - 0.3, 0.03]} pos={[r.xMax - 0.01, h / 2, z]} mat={M.marbleDark} />
      ))}

      <WindowWall zFront={r.zFront} zBack={r.zBack} x={r.xMin} h={h} />
      <Skirting xMin={r.xMin} xMax={r.xMax} zFront={r.zFront} zBack={r.zBack} skip={['left']} />
      <WallZ z={PARTITION_1_Z} xMin={r.xMin} xMax={r.xMax} h={h} openW={DOOR_W} openH={DOOR_H} mat={M.wallWarm} />
    </group>
  );
}

function BedroomShell() {
  const r = BEDROOM;
  const d = r.zFront - r.zBack;
  const cz = (r.zFront + r.zBack) / 2;
  const h = r.height;
  return (
    <group>
      <B size={[11, 0.12, d]} pos={[0, -0.06, cz]} mat={M.marbleFloor} recv />
      <CoveCeiling xMin={r.xMin} xMax={r.xMax} zFront={r.zFront} zBack={r.zBack} h={h} inset={1.2} glow={M.coveSoft} />
      <B size={[WALL_T, h, d]} pos={[r.xMin - WALL_T / 2, h / 2, cz]} mat={M.wallCharcoal} recv />
      {Array.from({ length: 5 }).map((_, i) => (
        <B
          key={i}
          size={[0.07, h - 0.5, 1.75]}
          pos={[r.xMin + 0.04, (h - 0.5) / 2 + 0.2, -6.4 - i * 2.2]}
          mat={M.wallCharcoal}
        />
      ))}
      {[-9.3, -12.7].map((z, i) => (
        <group key={i}>
          <B size={[0.1, 2.3, 0.78]} pos={[r.xMin + 0.07, 1.6, z]} mat={M.fabricCream} />
          <Slats
            count={7}
            width={0.11}
            height={2.3}
            depth={0.07}
            spanStart={z - 0.33}
            axis="z"
            y={1.6}
            fixed={r.xMin + 0.14}
            mat={M.fabricWhite}
          />
        </group>
      ))}
      <B size={[WALL_T, h, d]} pos={[r.xMax + WALL_T / 2, h / 2, cz]} mat={M.wallWarm} recv />
      <WallZ z={PARTITION_2_Z} xMin={r.xMin} xMax={r.xMax} h={h} openW={DOOR_W} openH={DOOR_H} mat={M.wallWarm} />
    </group>
  );
}

function KitchenShell() {
  const r = KITCHEN;
  const d = r.zFront - r.zBack;
  const cz = (r.zFront + r.zBack) / 2;
  const h = r.height;
  return (
    <group>
      <B size={[11, 0.12, d]} pos={[0, -0.06, cz]} mat={M.marbleDark} recv />
      <CoveCeiling xMin={r.xMin} xMax={r.xMax} zFront={r.zFront} zBack={r.zBack} h={h} inset={1.35} drop={0.34} />
      <B size={[WALL_T, h, d]} pos={[r.xMin - WALL_T / 2, h / 2, cz]} mat={M.wallIvory} recv />
      <B size={[WALL_T, h, d]} pos={[r.xMax + WALL_T / 2, h / 2, cz]} mat={M.wallIvory} recv />
      <WallZ
        z={PARTITION_3_Z}
        xMin={r.xMin}
        xMax={r.xMax}
        h={h}
        openW={GLASS_DOOR_W}
        openH={GLASS_DOOR_H}
        mat={M.wallIvory}
      />
    </group>
  );
}

function VerticalGarden({ x, zFrom, zTo, h }: { x: number; zFrom: number; zTo: number; h: number }) {
  const tufts = useMemo(() => {
    const out: { p: Vec3; s: number; light: boolean }[] = [];
    const rows = 15;
    const cols = 24;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < cols; j++) {
        const t = (j + (i % 2) * 0.5) / cols;
        const z = zFrom + (zTo - zFrom) * t;
        const y = 0.25 + (h - 0.45) * (i / (rows - 1));
        const n = (i * 31 + j * 17) % 7;
        out.push({ p: [x - 0.04 - (n % 3) * 0.045, y, z], s: 0.14 + n / 72, light: n % 3 === 0 });
      }
    }
    return out;
  }, [x, zFrom, zTo, h]);

  return (
    <group>
      {tufts.map((t, i) => (
        <mesh
          key={i}
          position={t.p}
          scale={[t.s * 0.8, t.s, t.s * 1.6]}
          material={t.light ? M.foliageLight : M.foliage}
        >
          <sphereGeometry args={[0.5, 7, 6]} />
        </mesh>
      ))}
    </group>
  );
}

function GlassRail({ from, to }: { from: [number, number]; to: [number, number] }) {
  const dx = to[0] - from[0];
  const dz = to[1] - from[1];
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const cx = (from[0] + to[0]) / 2;
  const cz = (from[1] + to[1]) / 2;
  return (
    <group position={[cx, 0, cz]} rotation={[0, angle, 0]}>
      <mesh position={[0, 0.64, 0]} material={M.glass}>
        <boxGeometry args={[0.03, 1.12, len]} />
      </mesh>
      <Cyl r={0.035} h={len} pos={[0, 1.22, 0]} rot={[Math.PI / 2, 0, 0]} mat={M.steel} />
      <B size={[0.14, 0.09, len]} pos={[0, 0.05, 0]} mat={M.steel} />
    </group>
  );
}

function BalconyShell() {
  const r = BALCONY;
  const d = r.zFront - r.zBack;
  const cz = (r.zFront + r.zBack) / 2;
  const planks = 16;
  const w = r.xMax - r.xMin;
  return (
    <group>
      <B size={[w + 0.4, 0.14, d]} pos={[0, -0.07, cz]} mat={M.woodDeck} recv />
      {Array.from({ length: planks }).map((_, i) => (
        <B
          key={i}
          size={[w / planks - 0.03, 0.03, d - 0.1]}
          pos={[r.xMin + ((i + 0.5) * w) / planks, 0.015, cz]}
          mat={i % 2 ? M.woodDeck : M.woodWarm}
          recv
        />
      ))}
      <B size={[w + 0.5, 0.18, 5.4]} pos={[0, r.height + 0.09, -32.3]} mat={M.woodCeiling} />
      <Slats
        count={23}
        width={0.23}
        height={0.1}
        depth={w + 0.4}
        spanStart={-34.85}
        axis="z"
        y={r.height - 0.05}
        fixed={0}
        mat={M.woodWarm}
      />
      <B size={[0.22, r.height, d - 0.6]} pos={[r.xMax + 0.11, r.height / 2, cz - 0.3]} mat={M.foliage} />
      <VerticalGarden x={r.xMax} zFrom={r.zFront - 0.6} zTo={r.zBack + 0.3} h={r.height} />
      <GlassRail from={[r.xMin, r.zFront - 0.2]} to={[r.xMin, r.zBack]} />
      <GlassRail from={[r.xMin, r.zBack]} to={[r.xMax, r.zBack]} />
    </group>
  );
}

/** Sky, distant city and ground, so the glazing looks onto a real world. */
function Exterior() {
  const city = useMemo(() => {
    const out: { p: Vec3; s: Vec3 }[] = [];
    for (let i = 0; i < 44; i++) {
      const a = (i / 44) * Math.PI * 2;
      const rad = 52 + ((i * 37) % 40);
      const hgt = 7 + ((i * 53) % 26);
      out.push({
        p: [Math.sin(a) * rad, hgt / 2 - 8, Math.cos(a) * rad - 14],
        s: [5 + ((i * 19) % 8), hgt, 5 + ((i * 29) % 9)],
      });
    }
    return out;
  }, []);

  return (
    <group>
      <mesh material={M.sky}>
        <sphereGeometry args={[220, 24, 18]} />
      </mesh>
      <mesh position={[0, -8.1, -10]} rotation={[-Math.PI / 2, 0, 0]} material={M.foliage}>
        <planeGeometry args={[420, 420]} />
      </mesh>
      {city.map((c, i) => (
        <mesh key={i} position={c.p} scale={c.s} material={M.wallStone}>
          <boxGeometry args={[1, 1, 1]} />
        </mesh>
      ))}
      {[-2, 3, 7, 11].map((z, i) => (
        <mesh key={'tree' + i} position={[-13.5 - (i % 2) * 1.4, 0.6, z]} scale={[3.2, 3.6, 3.2]} material={M.foliageLight}>
          <sphereGeometry args={[0.5, 10, 8]} />
        </mesh>
      ))}
      <B size={[9, 0.2, 16]} pos={[-10, -0.1, 1]} mat={M.marbleDark} />
    </group>
  );
}

export default function Shell() {
  return (
    <group>
      <Exterior />
      <LivingShell />
      <BedroomShell />
      <KitchenShell />
      <BalconyShell />
    </group>
  );
}
