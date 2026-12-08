'use client';

import { Environment, Lightformer, PerspectiveCamera } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import Shell from './Shell';
import LivingRoom from './LivingRoom';
import Bedroom from './Bedroom';
import Kitchen from './Kitchen';
import Balcony from './Balcony';
import Doors from './Doors';
import CameraRig from './CameraRig';
import { applyTextures } from './materials';

/**
 * Keeps the horizontal field of view roughly constant so portrait phones do
 * not end up looking down a straw.
 */
function useAdaptiveFov() {
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  const vertical = 2 * THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(40.5)) / aspect));
  return THREE.MathUtils.clamp(vertical, 50, 74);
}

export default function Scene({ low }: { low: boolean }) {
  applyTextures();
  const fov = useAdaptiveFov();
  return (
    <>
      <PerspectiveCamera makeDefault fov={fov} near={0.08} far={420} position={[1.35, 1.64, 6.9]} />
      <CameraRig />

      <color attach="background" args={['#0E0D0C']} />
      <fog attach="fog" args={['#D9D2C6', 46, 150]} />

      {/* reflections for marble, glass and gold */}
      <Environment resolution={low ? 64 : 160} frames={1}>
        <Lightformer form="rect" intensity={2.6} color="#FFF3E2" scale={[12, 8, 1]} position={[-12, 5, 2]} rotation={[0, Math.PI / 2, 0]} />
        <Lightformer form="rect" intensity={1.2} color="#E9F1F6" scale={[14, 10, 1]} position={[0, 10, -18]} rotation={[-Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color="#FFE6C4" scale={[8, 6, 1]} position={[6, 4, -24]} rotation={[0, -Math.PI / 2, 0]} />
        <Lightformer form="ring" intensity={1.4} color="#FFFFFF" scale={6} position={[0, 6, -34]} />
      </Environment>

      {/* daylight through the living room glazing */}
      <directionalLight
        position={[-16, 11, 7]}
        intensity={low ? 2.4 : 2.9}
        color="#FFE9CC"
        castShadow={!low}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0008}
        shadow-camera-near={1}
        shadow-camera-far={48}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={14}
        shadow-camera-bottom={-10}
      />
      {/* outdoor daylight over the balcony */}
      <directionalLight
        position={[-10, 10, -42]}
        intensity={low ? 1.9 : 2.3}
        color="#FFF2DD"
        castShadow={!low}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0009}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={8}
        shadow-camera-bottom={-6}
      />
      <hemisphereLight args={['#FFF4E4', '#44403A', 0.85]} />
      <ambientLight intensity={0.28} color="#FFF0DC" />

      {/* ambient fills, one per room, so no space ever goes black */}
      <pointLight position={[0.5, 2.9, 1.5]} intensity={7} distance={16} color="#FFE2BC" />
      <pointLight position={[-1.5, 2.8, -10.5]} intensity={5} distance={15} color="#FFDDB4" />
      <pointLight position={[0.5, 2.8, -22.5]} intensity={7} distance={16} color="#FFE6C6" />
      <pointLight position={[0, 2.7, -27.5]} intensity={4} distance={12} color="#FFEFD6" />

      <Shell />
      <LivingRoom />
      <Bedroom />
      <Kitchen />
      <Balcony />
      <Doors />
    </>
  );
}
